/* Three Lives — voice callouts.
   Engine 1 ("studio"): pre-recorded neural voice clips in /audio (Kokoro, warm & sultry blend).
   Engine 2 ("device"): the phone's built-in speech, used as a fallback for any line without a clip. */
(function () {
  'use strict';
  const KEY = 'threeLives.voice.v2';
  const synth = window.speechSynthesis || null;

  const defaults = { on: true, engine: 'studio', read: 'title', voiceURI: '', rate: 0.95, volume: 1, sfx: true };
  let settings = { ...defaults };
  try {
    const old = JSON.parse(localStorage.getItem('threeLives.voice.v1') || 'null') || {};
    settings = { ...defaults, ...old, engine: 'studio', ...(JSON.parse(localStorage.getItem(KEY)) || {}) };
  } catch (e) { /* ignore */ }
  const saveSettings = () => { try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { /* ignore */ } };

  /* ---------- text helpers (shared with the clip generator) ---------- */
  function clean(text) {
    return String(text)
      .replace(/<[^>]+>/g, '')
      .replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '')
      .replace(/½/g, ' and a half')
      .replace(/&amp;|&/g, ' and ')
      .replace(/[“”"]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  const split = t => (t.match(/[^.!?]+[.!?]*/g) || [t]).map(s => s.trim()).filter(Boolean);
  const keyOf = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

  /* ---------- studio clips (Web Audio) ---------- */
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null, gain = null;
  let manifest = null;
  const bytes = new Map();      // file -> ArrayBuffer (mp3)
  const decoded = new Map();    // file -> AudioBuffer (small LRU)
  const missing = new Set();
  let playing = [];             // active sources
  let queueEnd = 0;             // ctx time when queued speech ends
  let token = 0;                // bumps on priority/stop to cancel pending plays

  fetch('audio/manifest.json').then(r => r.ok ? r.json() : null).then(m => { manifest = m; }).catch(() => {});

  function ensureCtx() {
    if (!AC) return null;
    if (!ctx) {
      try {
        // iOS 17+: let audio play even with the silent switch on
        if (navigator.audioSession) navigator.audioSession.type = 'playback';
      } catch (e) { /* ignore */ }
      ctx = new AC();
      gain = ctx.createGain();
      gain.gain.value = settings.volume;
      gain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  async function getBytes(file) {
    if (bytes.has(file)) return bytes.get(file);
    const r = await fetch('audio/' + file);
    if (!r.ok) throw new Error('clip ' + file);
    const b = await r.arrayBuffer();
    bytes.set(file, b);
    return b;
  }

  async function getBuffer(file) {
    if (decoded.has(file)) { const b = decoded.get(file); decoded.delete(file); decoded.set(file, b); return b; }
    const raw = await getBytes(file);
    const buf = await new Promise((res, rej) => ctx.decodeAudioData(raw.slice(0), res, rej));
    decoded.set(file, buf);
    if (decoded.size > 40) decoded.delete(decoded.keys().next().value);
    return buf;
  }

  let preloading = false;
  async function preload() {
    if (preloading || !manifest) return;
    preloading = true;
    const files = [...new Set(Object.values(manifest.clips))];
    let i = 0;
    const worker = async () => { while (i < files.length) { const f = files[i++]; try { await getBytes(f); } catch (e) { /* ignore */ } } };
    await Promise.all([worker(), worker(), worker(), worker()]);
  }

  function clipsFor(parts) {
    if (!manifest) return null;
    const files = [];
    for (const p of parts) {
      const f = manifest.clips[keyOf(p)];
      if (!f) { missing.add(p); return null; }
      files.push(f);
    }
    return files;
  }

  function stopClips() {
    token++;
    playing.forEach(s => { try { s.stop(); } catch (e) { /* ignore */ } });
    playing = [];
    queueEnd = 0;
  }

  async function playClips(files, priority) {
    const c = ensureCtx();
    if (!c) return false;
    if (priority) stopClips();
    const my = token;
    let bufs;
    try { bufs = await Promise.all(files.map(getBuffer)); } catch (e) { return false; }
    if (my !== token) return true; // cancelled by a newer priority line
    let t = Math.max(c.currentTime + 0.03, queueEnd);
    bufs.forEach((b, i) => {
      const src = c.createBufferSource();
      src.buffer = b;
      src.connect(gain);
      src.start(t);
      src.onended = () => { playing = playing.filter(x => x !== src); };
      playing.push(src);
      t += b.duration + (i < bufs.length - 1 ? 0.14 : 0);
    });
    queueEnd = t;
    return true;
  }

  /* ---------- device speech (fallback) ---------- */
  let voices = [], chosen = null, unlocked = false;
  const BAD = /(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|junior|organ|superstar|trinoids|whisper|wobble|zarvox|ralph|fred|kathy|princess|grandma|grandpa|rocko|shelley|flo|eddy|reed|sandy)/i;
  const GOOD = /(ava|zoe|allison|samantha|serena|susan|joelle|nicky|evan|nathan|noelle|jenny|aria|sonia|libby|michelle|emma|natasha|clara|karen|moira|tessa|kate|daniel|google us english|google uk english female)/i;
  function score(v) {
    if (!/^en([-_]|$)/i.test(v.lang)) return -1000;
    const n = v.name.toLowerCase(); let s = 0;
    if (BAD.test(n)) s -= 200;
    if (/premium/.test(n)) s += 70;
    if (/enhanced/.test(n)) s += 55;
    if (/neural|natural/.test(n)) s += 50;
    if (/online/.test(n)) s += 35;
    if (/siri/.test(n)) s += 40;
    if (GOOD.test(n)) s += 25;
    if (/google/.test(n)) s += 20;
    if (/en[-_]us/i.test(v.lang)) s += 6; else if (/en[-_](gb|au|ie|ca)/i.test(v.lang)) s += 4;
    if (v.localService) s += 3;
    return s;
  }
  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => score(b) - score(a));
    chosen = (settings.voiceURI && voices.find(v => v.voiceURI === settings.voiceURI)) || voices[0] || null;
  }
  if (synth) {
    loadVoices();
    if ('onvoiceschanged' in synth) synth.onvoiceschanged = loadVoices;
    setTimeout(loadVoices, 500); setTimeout(loadVoices, 2000);
  }
  function deviceSay(parts, priority) {
    if (!synth) return;
    const go = () => {
      try { synth.resume(); } catch (e) { /* ignore */ }
      parts.forEach(p => {
        const u = new SpeechSynthesisUtterance(p);
        if (chosen) { u.voice = chosen; u.lang = chosen.lang; } else u.lang = 'en-US';
        u.rate = settings.rate; u.pitch = 1; u.volume = settings.volume;
        synth.speak(u);
      });
    };
    if (priority && (synth.speaking || synth.pending)) { synth.cancel(); setTimeout(go, 60); } else go();
  }

  /* ---------- public API ---------- */
  function say(text, opts = {}) {
    if (!settings.on) return;
    const t = clean(text);
    if (!t) return;
    const parts = split(t);
    if (settings.engine === 'studio') {
      const files = clipsFor(parts);
      if (files) {
        if (opts.priority && synth) try { synth.cancel(); } catch (e) { /* ignore */ }
        playClips(files, !!opts.priority).then(ok => { if (!ok) deviceSay(parts, opts.priority); });
        return;
      }
    }
    if (opts.priority) stopClips();
    deviceSay(parts, opts.priority);
  }

  function stop() {
    stopClips();
    if (synth) try { synth.cancel(); } catch (e) { /* ignore */ }
  }

  /* Call inside a tap: unlocks audio on iPhone and starts downloading clips. */
  function unlock() {
    const c = ensureCtx();
    if (c && !unlock.done) {
      try { const b = c.createBuffer(1, 1, 22050); const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) { /* ignore */ }
      unlock.done = true;
    }
    if (synth && !unlocked) {
      try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); unlocked = true; } catch (e) { /* ignore */ }
    }
    if (settings.engine === 'studio') preload();
  }

  function set(k, v) {
    settings[k] = v; saveSettings();
    if (k === 'on' && !v) stop();
    if (k === 'volume' && gain) gain.gain.value = v;
    if (k === 'engine' && v === 'studio') preload();
  }
  function setVoice(uri) { settings.voiceURI = uri || ''; loadVoices(); saveSettings(); }

  window.Voice = {
    supported: !!(synth || AC),
    get settings() { return settings; },
    get voices() { return voices; },
    get current() { return chosen; },
    get studio() { return manifest; },
    get missing() { return [...missing]; },
    score, say, stop, unlock, set, setVoice, loadVoices,
    _clean: clean, _split: split, _key: keyOf
  };
})();
