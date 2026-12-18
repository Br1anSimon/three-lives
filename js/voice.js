/* Three Lives — voice callouts (Web Speech API, works offline on most phones) */
(function () {
  'use strict';
  const KEY = 'threeLives.voice.v1';
  const synth = window.speechSynthesis || null;

  const defaults = { on: true, read: 'title', voiceURI: '', rate: 0.95, volume: 1, sfx: true };
  let settings = { ...defaults };
  try { settings = { ...defaults, ...(JSON.parse(localStorage.getItem(KEY)) || {}) }; } catch (e) { /* ignore */ }

  let voices = [];
  let chosen = null;
  let unlocked = false;

  // Novelty / robotic system voices that sound bad for this
  const BAD = /(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|junior|organ|superstar|trinoids|whisper|wobble|zarvox|ralph|fred|kathy|princess|grandma|grandpa|rocko|shelley|flo|eddy|reed|sandy)/i;
  const GOOD_NAMES = /(ava|zoe|allison|samantha|serena|susan|joelle|nicky|evan|nathan|tom|noelle|jenny|aria|sonia|libby|michelle|emma|ana|natasha|clara|karen|moira|tessa|kate|daniel|google us english|google uk english female)/i;

  function score(v) {
    if (!/^en([-_]|$)/i.test(v.lang)) return -1000;
    const n = v.name.toLowerCase();
    let s = 0;
    if (BAD.test(n)) s -= 200;
    if (/premium/.test(n)) s += 70;
    if (/enhanced/.test(n)) s += 55;
    if (/neural|natural/.test(n)) s += 50;
    if (/online/.test(n)) s += 35;
    if (/siri/.test(n)) s += 40;
    if (GOOD_NAMES.test(n)) s += 25;
    if (/google/.test(n)) s += 20;
    if (/en[-_]us/i.test(v.lang)) s += 6;
    else if (/en[-_](gb|au|ie|ca)/i.test(v.lang)) s += 4;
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
    setTimeout(loadVoices, 500);
    setTimeout(loadVoices, 2000);
  }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { /* ignore */ } }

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

  function utter(text) {
    const u = new SpeechSynthesisUtterance(text);
    if (chosen) { u.voice = chosen; u.lang = chosen.lang; } else u.lang = 'en-US';
    u.rate = settings.rate;
    u.pitch = 1;
    u.volume = settings.volume;
    return u;
  }

  /* Speak. priority=true cuts off anything still talking so time-critical calls land on time. */
  function say(text, opts = {}) {
    if (!synth || !settings.on) return;
    const t = clean(text);
    if (!t) return;
    // Short sentences avoid the Chrome bug that stops long utterances.
    const parts = t.match(/[^.!?]+[.!?]*/g) || [t];
    const go = () => {
      try { synth.resume(); } catch (e) { /* ignore */ }
      parts.forEach(p => { const s = p.trim(); if (s) synth.speak(utter(s)); });
    };
    if (opts.priority && (synth.speaking || synth.pending)) {
      synth.cancel();
      setTimeout(go, 60); // iOS drops speech issued in the same tick as cancel()
    } else go();
  }

  function stop() { if (synth) try { synth.cancel(); } catch (e) { /* ignore */ } }

  /* Must run inside a tap on iOS before speech will play. */
  function unlock() {
    if (!synth || unlocked) return;
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      synth.speak(u);
      unlocked = true;
    } catch (e) { /* ignore */ }
  }

  function setVoice(uri) {
    settings.voiceURI = uri || '';
    loadVoices();
    save();
  }

  function set(key, value) { settings[key] = value; save(); if (key === 'on' && !value) stop(); }

  window.Voice = {
    supported: !!synth,
    get settings() { return settings; },
    get voices() { return voices; },
    get current() { return chosen; },
    score, say, stop, unlock, set, setVoice, loadVoices
  };
})();
