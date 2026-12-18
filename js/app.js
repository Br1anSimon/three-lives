/* Three Lives — game logic */
(function () {
  'use strict';

  const APP_VERSION = 'v13';
  const STORE = 'threeLives.game.v1';
  const PREFS = 'threeLives.prefs.v1';
  const AGE = 'threeLives.age.v1';

  const app = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const toastEl = document.getElementById('toast');

  const byId = Object.fromEntries(CARDS.map(c => [c.id, c]));
  const DECK_IDS = CARDS.filter(c => !c.excluded).map(c => c.id);

  let S = null;            // game state
  let timer = blankTimer();
  let tickHandle = null;
  let justDrew = false;
  let lastLost = null;     // {p, idx} for heart-break animation
  let pendingConfirm = null;
  let audioCtx = null;
  let wakeLock = null;
  let lastBeepSec = null;

  /* ---------- storage ---------- */
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };

  function save() {
    if (!S) { store.del(STORE); return; }
    const t = { ...timer };
    if (t.running) { t.remaining = Math.max(0, t.endsAt - Date.now()); t.running = false; }
    store.set(STORE, { S, timer: t });
  }

  function loadSaved() {
    const d = store.get(STORE);
    if (d && d.S && d.S.players && d.S.phase && d.S.phase !== 'over') {
      S = d.S;
      timer = d.timer ? { ...blankTimer(), ...d.timer, running: false } : blankTimer();
    }
  }

  /* ---------- helpers ---------- */
  function blankTimer() { return { duration: 0, remaining: 0, running: false, endsAt: 0, done: false }; }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const name = i => esc(S.players[i].name);
  const raw = i => S.players[i].name;

  /* ---------- voice helpers ---------- */
  const voiceOn = () => !!(window.Voice && Voice.supported && Voice.settings.on);
  function speak(text, opts) { if (window.Voice) Voice.say(text, opts); }
  function fillPlain(text, ctx) {
    ctx = ctx || roleCtx();
    return text.replace(/\{(dom|sub|drawer|partner)\}/g, (_, k) => raw(ctx[k]));
  }
  const livesWord = n => n === 0 ? 'No lives left!' : n === 1 ? 'One life left.' : `${n === 2 ? 'Two' : 'Three'} lives left.`;
  let spokenMarks = new Set();
  let cuesFired = new Set();

  function announceCard(card, isReplay) {
    if (!voiceOn()) return;
    const mode = Voice.settings.read;
    if (mode === 'off') return;
    const ctx = roleCtx();
    let t = `${isReplay ? 'Replay. ' : ''}${card.title}.`;
    // "X, your draw" already says who's up; only name the Dom when it isn't the drawer (Mercy/Wildcard picks)
    if (card.type !== 'special' && ctx.dom !== S.drawer) t += ` ${raw(ctx.dom)} is Dom.`;
    if (card.boss) t = `Boss round! ${t} Two lives on the line.`;
    if (mode === 'full') {
      t += ' ' + fillPlain(card.setup, ctx);
      card.lose.forEach(l => {
        const who = l.who === 'both' ? 'Either of you' : raw(ctx[l.who]);
        const txt = fillPlain(l.text, ctx);
        t += ` ${who} loses ${card.boss ? 'two lives' : 'a life'} if: ${txt.charAt(0).toLowerCase() + txt.slice(1)}.`;
      });
    }
    speak(t, { priority: true });
  }

  function spokenCall(type, c, first) {
    if (type === 'ladder') return `Level ${c + 1}. ${CALLERS.ladder[c][1]}.`;
    if (type === 'shift') return first ? `${raw(c)} starts as Dom.` : `Switch! ${raw(c)} is Dom.`;
    if (type === 'obey') return `${raw(1 - S.current.dom)}. ${CALLERS.obey[c][1]}.`;
    if (type === 'vibe') return `${CALLERS.vibe.settings[c[0]][1]}. ${CALLERS.vibe.spots[c[1]]}.`;
    return `${ROULETTE.moves[c[1]][1]}. ${ROULETTE.spots[c[0]]}.`;
  }

  function timeWarnings(card, sec) {
    if (!voiceOn() || card.caller || (card.cues && card.cues.length)) return;
    const marks = [[60, 'One minute left.'], [30, 'Thirty seconds.']];
    for (const [m, line] of marks) {
      if (sec <= m && !spokenMarks.has(m) && timer.duration >= m * 2) {
        spokenMarks.add(m);
        if (sec > m - 3) speak(line, { priority: true });
      }
    }
  }

  function runCues(card) {
    if (!card.cues) return;
    const el = (timer.duration * 1000 - timer.remaining) / 1000;
    card.cues.forEach((cue, i) => {
      if (!cuesFired.has(i) && el >= cue.at) {
        cuesFired.add(i);
        if (el - cue.at > 3) return; // passed while paused/reloaded
        beep(880, 0.12, 0, 0.16); beep(1175, 0.18, 0.13, 0.16);
        try { navigator.vibrate && navigator.vibrate([120, 60, 120]); } catch (e) { /* ignore */ }
        const line = fillPlain(cue.say);
        toast(`🔔 ${esc(line)}`);
        setTimeout(() => speak(line, { priority: true }), 300);
      }
    });
  }

  function roleCtx() {
    const c = S.current;
    const dom = c ? c.dom : S.drawer;
    return { dom, sub: 1 - dom, drawer: S.drawer, partner: 1 - S.drawer };
  }

  function fill(text, ctx) {
    return text.replace(/\{(dom|sub|drawer|partner)\}/g, (_, k) => {
      const i = ctx[k];
      const cls = k === 'dom' || k === 'sub' ? k : (i === ctx.dom ? 'dom' : 'sub');
      return `<b class="n ${cls}">${name(i)}</b>`;
    });
  }

  function fmt(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function toast(msg) {
    toastEl.innerHTML = msg;
    toastEl.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  function heartsHTML(p) {
    const lives = S.players[p].lives;
    let out = '';
    for (let i = 0; i < 3; i++) {
      const full = i < lives;
      const breaking = lastLost && lastLost.p === p && lastLost.idx === i;
      out += `<span class="h ${full ? 'full' : 'empty'} ${breaking ? 'breaking' : ''}">${HEART_ICON}</span>`;
    }
    return `<div class="hearts" aria-label="${lives} lives">${out}</div>`;
  }

  /* ---------- audio / haptics / wake lock ---------- */
  function ensureAudio() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) { audioCtx = null; }
  }

  function beep(freq = 880, dur = 0.12, delay = 0, vol = 0.18) {
    if (!audioCtx || (window.Voice && !Voice.settings.sfx)) return;
    try {
      const t = audioCtx.currentTime + delay;
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(audioCtx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch (e) { /* ignore */ }
  }

  function alarm() {
    beep(988, 0.18, 0); beep(988, 0.18, 0.28); beep(1318, 0.45, 0.56, 0.22);
    try { navigator.vibrate && navigator.vibrate([200, 100, 200, 100, 400]); } catch (e) { /* ignore */ }
  }

  async function requestWake() {
    try {
      if ('wakeLock' in navigator && !wakeLock && document.visibilityState === 'visible') {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      }
    } catch (e) { wakeLock = null; }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && S && S.phase === 'play') requestWake();
  });

  /* ---------- timer ---------- */
  function setupTimer(card) {
    stopTick();
    timer = blankTimer();
    lastCallIdx = null;
    tdCurrent = null;
    spokenMarks = new Set();
    cuesFired = new Set();
    if (card && card.time) { timer.duration = card.time; timer.remaining = card.time * 1000; }
    if (card && card.hidden) {
      const { min, max } = card.hidden;
      timer.duration = min + Math.floor(Math.random() * (max - min + 1));
      timer.remaining = timer.duration * 1000;
      timer.hidden = true;
    }
    if (card && card.caller && S && S.current) S.current.calls = makeCalls(card);
  }

  /* ---------- live callers (Body Roulette, Obey, Vibe Check, Slow Burn, Power Shift) ---------- */
  let lastCallIdx = null;
  const rand = n => Math.floor(Math.random() * n);

  function makeCalls(card) {
    const { type, step } = card.caller;
    const n = Math.ceil(card.time / step);
    const calls = [];
    let prev = null;
    for (let i = 0; i < n; i++) {
      let c;
      if (type === 'ladder') c = Math.min(i, CALLERS.ladder.length - 1);
      else if (type === 'shift') c = i % 2 === 0 ? S.current.dom : 1 - S.current.dom;
      else if (type === 'obey') { do { c = rand(CALLERS.obey.length); } while (c === prev); }
      else if (type === 'vibe') {
        do { c = [rand(CALLERS.vibe.settings.length), rand(CALLERS.vibe.spots.length)]; }
        while (prev && (c[0] === prev[0] || c[1] === prev[1]));
      } else { // roulette
        do { c = [rand(ROULETTE.spots.length), rand(ROULETTE.moves.length)]; }
        while (prev && (c[0] === prev[0] || c[1] === prev[1]));
      }
      calls.push(c);
      prev = c;
    }
    return calls;
  }

  function describeCall(type, c) {
    if (type === 'ladder') {
      const [icon, text] = CALLERS.ladder[c];
      return { icon, big: text, small: `Heat level ${c + 1} of ${CALLERS.ladder.length}` };
    }
    if (type === 'shift') return { icon: '⚡', big: `${name(c)} is Dom`, small: `${name(1 - c)} is Sub` };
    if (type === 'obey') { const [icon, text] = CALLERS.obey[c]; return { icon, big: text, small: 'Command' }; }
    if (type === 'vibe') {
      const [icon, setting] = CALLERS.vibe.settings[c[0]];
      return { icon, big: setting, small: CALLERS.vibe.spots[c[1]] };
    }
    const [icon, move] = ROULETTE.moves[c[1]];
    return { icon, big: move, small: ROULETTE.spots[c[0]] };
  }

  function updateCaller() {
    const box = document.getElementById('caller');
    if (!box || !S.current || !S.current.calls) return;
    const card = byId[S.current.id];
    const { type, step, idle } = card.caller;
    const stepMs = step * 1000;
    const calls = S.current.calls;
    const total = timer.duration * 1000;
    const started = timer.running || timer.done || timer.remaining < total;
    if (!started) {
      if (box.dataset.idx !== 'idle') {
        box.innerHTML = `<div class="r-idle">${idle || '🎰 Tap <b>Start</b> to begin'}</div>`;
        box.dataset.idx = 'idle';
      }
      lastCallIdx = null;
      return;
    }
    const elapsedMs = total - timer.remaining;
    const idx = Math.min(calls.length - 1, Math.floor(elapsedMs / stepMs));
    const changed = idx !== lastCallIdx;

    if (box.dataset.idx !== String(idx)) {
      const d = describeCall(type, calls[idx]);
      box.innerHTML = `
        <div class="r-call ${changed && timer.running ? 'spin' : ''}">
          <span class="r-icon">${d.icon}</span>
          <span class="r-text"><span class="r-move">${d.big}</span><span class="r-spot">${d.small}</span></span>
        </div>
        <div class="r-meta"></div>`;
      box.dataset.idx = String(idx);
    }
    const nextIn = timer.done || idx === calls.length - 1 ? null : Math.ceil((stepMs - (elapsedMs % stepMs)) / 1000);
    box.querySelector('.r-meta').textContent =
      `${timer.done ? 'Time’s up' : nextIn ? `Next call in ${nextIn}s` : 'Last call'} · ${idx + 1}/${calls.length}`;

    if (changed && timer.running) {
      const first = lastCallIdx === null;
      if (!first) {
        beep(1046, 0.12, 0, 0.16); beep(1318, 0.16, 0.12, 0.16);
        try { navigator.vibrate && navigator.vibrate(type === 'shift' ? [80, 60, 80] : 60); } catch (e) { /* ignore */ }
      }
      const line = spokenCall(type, calls[idx], first);
      if (first) speak(line, { priority: true });
      else setTimeout(() => speak(line, { priority: true }), 280);
    }
    lastCallIdx = idx;
  }

  /* ---------- Truth or Dare ---------- */
  let tdCurrent = null;
  const tdUsed = { truth: new Set(), dare: new Set() };

  function dealTD(kind) {
    const list = TRUTH_OR_DARE[kind];
    if (tdUsed[kind].size >= list.length) tdUsed[kind].clear();
    let i;
    do { i = Math.floor(Math.random() * list.length); } while (tdUsed[kind].has(i));
    tdUsed[kind].add(i);
    tdCurrent = { kind, text: list[i] };
  }

  function startTimer() {
    if (!timer.duration) return;
    ensureAudio();
    if (window.Voice) Voice.unlock();
    if (timer.done || timer.remaining <= 0) {
      timer.remaining = timer.duration * 1000; timer.done = false;
      lastCallIdx = null; spokenMarks = new Set(); cuesFired = new Set();
    }
    const fresh = timer.remaining >= timer.duration * 1000;
    const card = S.current && byId[S.current.id];
    if (fresh && card && !card.caller) speak(timer.hidden ? 'Go. The clock is secret.' : 'Go.', { priority: true });
    timer.running = true;
    timer.endsAt = Date.now() + timer.remaining;
    lastBeepSec = null;
    stopTick();
    tickHandle = setInterval(tick, 200);
    updateTimerUI();
  }

  function pauseTimer() {
    if (!timer.running) return;
    timer.remaining = Math.max(0, timer.endsAt - Date.now());
    timer.running = false;
    stopTick();
    if (window.Voice) Voice.stop();
    updateTimerUI();
    save();
  }

  function resetTimer() {
    stopTick();
    if (window.Voice) Voice.stop();
    timer.running = false;
    timer.done = false;
    timer.remaining = timer.duration * 1000;
    lastCallIdx = null; spokenMarks = new Set(); cuesFired = new Set();
    updateTimerUI();
    save();
  }

  function stopTick() { if (tickHandle) { clearInterval(tickHandle); tickHandle = null; } }

  function tick() {
    const rem = timer.endsAt - Date.now();
    if (rem <= 0) {
      timer.remaining = 0;
      timer.running = false;
      timer.done = true;
      stopTick();
      alarm();
      const card = document.querySelector('.face.front .card');
      if (card) { card.classList.remove('times-up'); void card.offsetWidth; card.classList.add('times-up'); }
      toast('⏰ Time’s up!');
      const endCard = S.current && byId[S.current.id];
      const endLine = endCard && endCard.endSay ? fillPlain(endCard.endSay) : 'Time’s up.';
      setTimeout(() => speak(endLine, { priority: true }), 1000);
      save();
    } else {
      timer.remaining = rem;
      const sec = Math.ceil(rem / 1000);
      const card = S.current && byId[S.current.id];
      if (!timer.hidden && sec <= 5 && sec !== lastBeepSec) {
        lastBeepSec = sec;
        if (voiceOn()) speak(String(sec), { priority: true }); else beep(660, 0.07, 0, 0.1);
      }
      if (card && !timer.hidden) timeWarnings(card, sec);
      if (card) runCues(card);
    }
    updateTimerUI();
  }

  function updateTimerUI() {
    const box = document.querySelector('.timer');
    if (!box) return;
    const t = box.querySelector('.time');
    const btn = box.querySelector('[data-action="timer-toggle"]');
    t.textContent = timer.hidden && !timer.done ? '?:??' : fmt(timer.remaining);
    box.classList.toggle('running', timer.running);
    box.classList.toggle('done', timer.done);
    box.classList.toggle('low', !timer.hidden && timer.running && timer.remaining <= 10000);
    btn.textContent = timer.running ? 'Pause' : timer.done ? 'Restart' : (timer.remaining < timer.duration * 1000 ? 'Resume' : 'Start');
    updateCaller();
  }

  /* ---------- game clock ---------- */
  function elapsed() { return Date.now() - S.startedAt; }
  function timeUp() { return S.cap > 0 && elapsed() >= S.cap * 60000; }

  function updateClock() {
    const el = document.getElementById('clock');
    if (!el || !S) return;
    if (S.cap > 0) {
      const left = S.cap * 60000 - elapsed();
      el.textContent = left > 0 ? `${fmt(left)} left` : 'Time’s up: finish this round';
      el.classList.toggle('over', left <= 0);
    } else {
      el.textContent = fmt(elapsed());
    }
  }
  setInterval(updateClock, 1000);

  /* ---------- game flow ---------- */
  function newGame(opts) {
    const first = opts.first === 'coin' ? (Math.random() < 0.5 ? 0 : 1) : Number(opts.first);
    S = {
      players: [{ name: opts.p1, lives: 3 }, { name: opts.p2, lives: 3 }],
      drawer: first,
      deck: shuffle(DECK_IDS),
      discard: [],
      current: null,
      nextDom: null,
      safeword: opts.safeword,
      cap: opts.cap,
      startedAt: Date.now(),
      phase: 'play',
      winner: null,
      role: null
    };
    timer = blankTimer();
    store.set(PREFS, { p1: opts.p1, p2: opts.p2, safeword: opts.safeword, cap: opts.cap });
    save();
    requestWake();
    render();
    if (opts.first === 'coin') toast(`🪙 Coin flip: <b>${name(first)}</b> draws first`);
    speak(`${raw(first)}, your draw.`);
  }

  function draw() {
    if (!S || S.current) return;
    ensureAudio();
    if (timeUp()) { resolveTime(); return; }
    if (!S.deck.length) {
      S.deck = shuffle(S.discard);
      S.discard = [];
      toast('Deck reshuffled');
    }
    const id = S.deck.pop();
    const dom = S.nextDom !== null && S.nextDom !== undefined ? S.nextDom : S.drawer;
    S.nextDom = null;
    S.current = { id, dom, lost: [false, false] };
    setupTimer(byId[id]);
    justDrew = true;
    save();
    render();
    if (window.Voice) Voice.unlock();
    announceCard(byId[id]);
  }

  function finishRound(sameDrawer = false) {
    if (window.__pendingReload) { window.__pendingReload = false; setTimeout(() => location.reload(), 1500); }
    stopTick();
    timer = blankTimer();
    if (S.current) S.discard.push(S.current.id);
    S.current = null;
    lastLost = null;

    const out = S.players.map(p => p.lives <= 0);
    if (out[0] && out[1]) { S.phase = 'sudden'; speak('Tied! Sudden death. Staring contest, no hands. First to look away loses.', { priority: true }); }
    else if (out[0]) { gameOver(1); return; }
    else if (out[1]) { gameOver(0); return; }
    else if (timeUp()) { resolveTime(); return; }
    else if (!sameDrawer) { S.drawer = 1 - S.drawer; speak(`${raw(S.drawer)}, your draw.`); }

    save();
    render();
  }

  function resolveTime() {
    const [a, b] = S.players.map(p => p.lives);
    if (a > b) gameOver(0);
    else if (b > a) gameOver(1);
    else { S.phase = 'sudden'; speak('Time limit! You’re tied. Sudden death. Staring contest, no hands. First to look away loses.', { priority: true }); save(); render(); }
  }

  function gameOver(winner) {
    stopTick();
    toastEl.classList.remove('show');
    S.phase = 'over';
    S.winner = winner;
    S.current = null;
    speak(`${raw(winner)} wins! ${raw(winner)}, Dom or Sub?`, { priority: true });
    save();
    render();
  }

  function loseLife(p) {
    const c = S.current;
    if (!c) return;
    const pl = S.players[p];
    if (!c.amt) c.amt = [0, 0];
    if (c.lost[p]) {
      c.lost[p] = false;
      pl.lives = Math.min(3, pl.lives + (c.amt[p] || 1));
      c.amt[p] = 0;
      lastLost = null;
      speak(`Undone. ${raw(p)} has ${pl.lives === 1 ? 'one life' : pl.lives + ' lives'}.`, { priority: true });
    } else {
      const stake = byId[c.id].boss ? 2 : 1;
      c.lost[p] = true;
      c.amt[p] = Math.min(stake, pl.lives);
      pl.lives = Math.max(0, pl.lives - stake);
      lastLost = { p, idx: pl.lives };
      try { navigator.vibrate && navigator.vibrate(80); } catch (e) { /* ignore */ }
      beep(220, 0.25, 0, 0.15);
      speak(`${raw(p)} loses ${stake === 2 ? 'two lives' : 'a life'}. ${livesWord(pl.lives)}`, { priority: true });
      if (pl.lives === 0) toast(`💔 <b>${name(p)}</b> is out of lives. Finish the round, then end it.`);
    }
    save();
    render();
  }

  /* ---------- views ---------- */
  function cardBack() {
    return `
      <div class="card-back">
        <div class="cb-inner">
          <div class="cb-medal">${ART.lips}</div>
          <div class="cb-logo">Three <span>Lives</span></div>
          <div class="cb-hearts">${HEART_ICON}${HEART_ICON}${HEART_ICON}</div>
        </div>
      </div>`;
  }

  function cardFront(card, ctx, opts = {}) {
    const typeLabel = card.boss ? '👑 Boss · 2 lives' : card.type === 'rule' ? '🔒 Rule' : card.type === 'contest' ? '⚔️ Contest' : '✨ Bonus';
    const timeLabel = card.time ? `${fmt(card.time * 1000)}` : (card.timeLabel || '');
    const showRoles = ctx && card.type !== 'special' && card.id !== 'sudden';
    const whoLabel = w => w === 'both' ? 'Either' : name(ctx[w]);
    const loseList = card.lose.length ? `
      <div class="lose">
        <div class="lose-head"><span>${card.boss ? 'Lose 2 lives if' : 'Lose a life if'}</span></div>
        <ul>${card.lose.map(l => `<li><span class="who ${l.who}">${whoLabel(l.who)}</span><span>${fill(l.text, ctx)}</span></li>`).join('')}</ul>
      </div>` : '';
    return `
      <article class="card ${card.type}">
        <span class="corner tl">${HEART_ICON}</span><span class="corner tr">${HEART_ICON}</span>
        <span class="corner bl">${HEART_ICON}</span><span class="corner br">${HEART_ICON}</span>
        <div class="card-top">
          <span class="badge ${card.boss ? 'boss' : card.type}">${typeLabel}</span>
          ${timeLabel ? `<span class="pill-time">${card.time ? '⏱ ' : ''}${timeLabel}</span>` : ''}
        </div>
        <div class="medal">${ART[card.art]}</div>
        <div class="num">${opts.replay ? 'Replay · ' : ''}No. ${card.excluded ? '∞' : card.n}</div>
        <h2 class="card-title">${card.title}</h2>
        ${showRoles ? `<div class="roles"><span class="chip dom">Dom · ${name(ctx.dom)}</span><span class="chip sub">Sub · ${name(ctx.sub)}</span></div>` : ''}
        <p class="setup-text">${fill(card.setup, ctx)}</p>
        ${loseList}
        ${card.note ? `<p class="note">${card.note}</p>` : ''}
      </article>`;
  }

  function renderGate() {
    app.innerHTML = `
      <main class="screen gate">
        <div class="brand">
          <div class="brand-art">${ART.lips}</div>
          <h1 class="logo">Three <span>Lives</span></h1>
          <p class="tag">An adult game for two consenting partners.</p>
        </div>
        <div class="panel gate-panel">
          <p>You must be 18 or older to enter.</p>
          <button class="btn primary big" data-action="age-yes">I’m 18+, let me in</button>
          <a class="btn ghost big" href="https://www.google.com" rel="noreferrer">Leave</a>
        </div>
      </main>`;
  }

  function renderSetup() {
    const pr = store.get(PREFS) || {};
    const cap = pr.cap !== undefined ? pr.cap : 30;
    const capOpt = (v, label) => `<label class="pill"><input type="radio" name="cap" value="${v}" ${cap === v ? 'checked' : ''}><span>${label}</span></label>`;
    const resume = S && S.phase !== 'over' ? `
      <div class="panel resume">
        <div><b>Game in progress</b><br><span class="muted">${name(0)} ${S.players[0].lives}♥ · ${name(1)} ${S.players[1].lives}♥</span></div>
        <button class="btn primary" data-action="resume">Resume</button>
      </div>` : '';
    app.innerHTML = `
      <main class="screen setup">
        <div class="brand">
          <div class="brand-art">${ART.lips}</div>
          <h1 class="logo">Three <span>Lives</span></h1>
          <p class="tag">A foreplay card game for two switches</p>
        </div>
        ${resume}
        <form id="setup-form" class="panel form" autocomplete="off">
          <div class="field-row">
            <label class="field"><span class="label">Player 1</span><input name="p1" maxlength="16" placeholder="Name" value="${esc(pr.p1 || '')}"></label>
            <label class="field"><span class="label">Player 2</span><input name="p2" maxlength="16" placeholder="Name" value="${esc(pr.p2 || '')}"></label>
          </div>
          <label class="field"><span class="label">Safeword</span><input name="safeword" maxlength="20" placeholder="e.g. red" value="${esc(pr.safeword || '')}"></label>
          <div class="field"><span class="label">Time limit</span>
            <div class="pills">${capOpt(0, 'Off')}${capOpt(20, '20 min')}${capOpt(30, '30 min')}${capOpt(45, '45 min')}</div>
          </div>
          <div class="field"><span class="label">Who draws first?</span>
            <div class="pills">
              <label class="pill"><input type="radio" name="first" value="0"><span>Player 1</span></label>
              <label class="pill"><input type="radio" name="first" value="1"><span>Player 2</span></label>
              <label class="pill"><input type="radio" name="first" value="coin" checked><span>🪙 Coin flip</span></label>
            </div>
          </div>
          <p class="muted small">Before you start: agree on hard limits and whether marks are OK. Have ice and a blindfold ready.</p>
          <button class="btn primary big" type="submit">Start the game</button>
          <button class="btn ghost big" type="button" data-action="rules">How to play</button>
        </form>
      </main>`;
  }

  function controlsHTML(card) {
    const c = S.current;
    const d = S.drawer;
    if (card.special === 'confession') {
      return `<button class="btn primary big" data-action="special-done">Done. ${name(d)} draws again</button>`;
    }
    if (card.special === 'truthdare') {
      const ctx = roleCtx();
      if (!tdCurrent) {
        return `
          <p class="ctrl-label">${name(d)}, pick one for ${name(1 - d)}:</p>
          <div class="row big-choice">
            <button class="btn primary big" data-action="td" data-kind="truth">Truth</button>
            <button class="btn big td-dare" data-action="td" data-kind="dare">Dare</button>
          </div>`;
      }
      const other = tdCurrent.kind === 'truth' ? 'dare' : 'truth';
      return `
        <div class="td-card panel ${tdCurrent.kind}">
          <div class="td-kind">${tdCurrent.kind === 'truth' ? 'Truth' : 'Dare'} for ${name(1 - d)}</div>
          <p class="td-text">${fill(tdCurrent.text, ctx)}</p>
        </div>
        <div class="row">
          <button class="btn" data-action="td" data-kind="${tdCurrent.kind}">↻ Another one</button>
          <button class="btn ghost" data-action="td" data-kind="${other}">Switch to ${other === 'truth' ? 'Truth' : 'Dare'}</button>
        </div>
        <button class="btn primary big" data-action="special-done">Done. ${name(d)} draws again</button>`;
    }
    if (card.special === 'mercy') {
      if (S.players[d].lives < 3) {
        return `<button class="btn primary big" data-action="mercy-life">♥ Give ${name(d)} a life back</button>`;
      }
      return `
        <p class="ctrl-label">${name(d)} has all 3 lives. Who plays Dom on the next card?</p>
        <div class="row">
          <button class="btn primary" data-action="mercy-dom" data-p="0">${name(0)}</button>
          <button class="btn primary" data-action="mercy-dom" data-p="1">${name(1)}</button>
        </div>`;
    }
    if (card.special === 'wildcard') {
      const pool = [...new Set(S.discard)].filter(id => byId[id].type !== 'special');
      if (!pool.length) {
        return `<p class="ctrl-label">Nothing to replay yet.</p>
          <button class="btn primary big" data-action="special-done">${name(d)} draws again</button>`;
      }
      return `
        <div class="panel wild">
          <p class="ctrl-label">Who plays Dom?</p>
          <div class="pills center">
            <label class="pill"><input type="radio" name="wild-dom" value="0" ${d === 0 ? 'checked' : ''}><span>${name(0)}</span></label>
            <label class="pill"><input type="radio" name="wild-dom" value="1" ${d === 1 ? 'checked' : ''}><span>${name(1)}</span></label>
          </div>
          <p class="ctrl-label">Pick a card to replay</p>
          <div class="replay-list">${pool.map(id => `<button class="btn small" data-action="replay" data-id="${id}">${byId[id].title}</button>`).join('')}</div>
        </div>`;
    }

    const timerBlock = card.time || card.hidden ? `
      <div class="timer panel">
        <div class="time">${fmt(timer.remaining)}</div>
        <div class="timer-btns">
          <button class="btn primary" data-action="timer-toggle">Start</button>
          <button class="btn ghost" data-action="timer-reset" aria-label="Reset timer">↺</button>
        </div>
      </div>` : `<div class="no-timer">No timer: play it out</div>`;

    const lifeBtn = p => c.lost[p]
      ? `<button class="btn life undo" data-action="life" data-p="${p}">↺ Undo ${name(p)}</button>`
      : `<button class="btn life" data-action="life" data-p="${p}"><span class="lb-icon">${HEART_ICON}</span>${name(p)} lost ${card.boss ? '2 lives' : 'a life'}</button>`;

    const ideasBtn = card.ideas
      ? `<button class="btn ideas-btn" data-action="ideas" data-id="${card.id}">💡 ${card.ideas.button}</button>` : '';

    const callerBox = card.caller ? `<div class="roulette panel" id="caller"></div>` : '';

    return `
      ${ideasBtn}
      ${callerBox}
      ${timerBlock}
      <div class="life-btns">${lifeBtn(c.dom)}${lifeBtn(1 - c.dom)}</div>
      <div class="row">
        <button class="btn safeword" data-action="safeword">${S.safeword ? `Safeword: “${esc(S.safeword)}”` : 'Safeword'}</button>
        <button class="btn primary" data-action="end">End round →</button>
      </div>
      <button class="btn link skip-btn" data-action="skip">⤼ Skip this card (${name(c.dom)} stays Dom)</button>`;
  }

  function renderGame() {
    const c = S.current;
    const ctx = roleCtx();
    const playerPanel = i => {
      const tag = c ? (c.dom === i ? 'Dom' : 'Sub') : (S.drawer === i ? 'Your draw' : '');
      const cls = c ? (c.dom === i ? 'dom' : 'sub') : (S.drawer === i ? 'next' : '');
      return `
        <div class="player panel ${S.drawer === i ? 'active' : ''} ${cls}">
          <div class="pname">${name(i)}</div>
          <div class="role-tag">${tag}</div>
          ${heartsHTML(i)}
        </div>`;
    };

    let table;
    if (c) {
      const card = byId[c.id];
      table = `
        <div class="flip ${justDrew ? '' : 'flipped no-anim'}" id="flip">
          <div class="flip-inner">
            <div class="face back">${cardBack()}</div>
            <div class="face front">${cardFront(card, ctx, { replay: c.replay })}</div>
          </div>
        </div>
        <section class="controls">${controlsHTML(card)}</section>`;
    } else {
      const override = S.nextDom !== null && S.nextDom !== undefined
        ? `<p class="deck-note">${name(S.nextDom)} plays Dom on this card</p>` : '';
      table = `
        <div class="deck-area">
          <button class="deck" data-action="draw" aria-label="Draw a card">${cardBack()}</button>
          <p class="deck-hint"><b class="n">${name(S.drawer)}</b>, tap the deck to draw</p>
          ${override}
          <p class="deck-count">${S.deck.length} card${S.deck.length === 1 ? '' : 's'} left</p>
        </div>`;
    }

    app.innerHTML = `
      <main class="screen game">
        <div class="topbar">
          <button class="icon-btn" data-action="menu" aria-label="Menu">☰</button>
          <div class="clock" id="clock"></div>
          <div class="top-right">
            <button class="icon-btn" data-action="voice-toggle" aria-label="Voice callouts">${voiceOn() ? '🔊' : '🔇'}</button>
            <button class="icon-btn" data-action="rules" aria-label="How to play">?</button>
          </div>
        </div>
        <section class="players">${playerPanel(0)}${playerPanel(1)}</section>
        <section class="table">${table}</section>
      </main>`;

    updateClock();
    if (c) updateTimerUI();

    if (justDrew) {
      justDrew = false;
      const flip = document.getElementById('flip');
      requestAnimationFrame(() => requestAnimationFrame(() => flip && flip.classList.add('flipped')));
    }
    lastLost = null;
  }

  function renderSudden() {
    const card = byId.sudden;
    app.innerHTML = `
      <main class="screen sudden">
        <h1 class="logo small">Tied <span>up</span></h1>
        <p class="tag">You’re even. One staring contest decides it.</p>
        <div class="flip flipped no-anim"><div class="flip-inner"><div class="face front">${cardFront(card, null)}</div></div></div>
        <section class="controls">
          <p class="ctrl-label">Who looked away first?</p>
          <div class="row">
            <button class="btn primary" data-action="sudden" data-p="0">${name(0)}</button>
            <button class="btn primary" data-action="sudden" data-p="1">${name(1)}</button>
          </div>
        </section>
      </main>`;
  }

  function renderOver() {
    const w = S.winner;
    const chooser = !S.role ? `
      <p class="tag">${name(w)}, your call for the rest of the night:</p>
      <div class="row big-choice">
        <button class="btn primary big" data-action="role" data-r="Dom">😈 Dom</button>
        <button class="btn big" data-action="role" data-r="Sub">😇 Sub</button>
      </div>` : `
      <div class="verdict panel">
        <div class="v-name">${name(w)}</div>
        <div class="v-role">is <span>${S.role}</span> tonight</div>
        <div class="v-sub">${name(1 - w)}, you’re ${S.role === 'Dom' ? 'Sub' : 'Dom'}. Have fun.</div>
      </div>`;
    app.innerHTML = `
      <main class="screen over">
        <div class="brand">
          <div class="brand-art big">${ART.kiss}</div>
          <h1 class="logo">${name(w)} <span>wins</span></h1>
          <p class="muted">${name(0)} ${S.players[0].lives}♥ · ${name(1)} ${S.players[1].lives}♥</p>
        </div>
        ${chooser}
        <div class="row">
          <button class="btn" data-action="again">Rematch</button>
          <button class="btn ghost" data-action="new">New game</button>
        </div>
      </main>`;
  }

  function render() {
    if (!store.get(AGE)) { renderGate(); return; }
    if (!S || S.phase === 'setup' || renderSetup.forced) { renderSetup(); return; }
    if (S.phase === 'play') renderGame();
    else if (S.phase === 'sudden') renderSudden();
    else if (S.phase === 'over') renderOver();
  }

  /* ---------- modals ---------- */
  function openModal(html) {
    modalRoot.innerHTML = `<div class="modal-backdrop"><div class="modal panel" role="dialog" aria-modal="true">${html}</div></div>`;
  }
  function closeModal() { modalRoot.innerHTML = ''; pendingConfirm = null; }

  function confirmModal({ title, body, ok, cancel = 'Cancel', danger = false, onOk }) {
    pendingConfirm = onOk;
    openModal(`
      <h3>${title}</h3>
      <p>${body}</p>
      <div class="row">
        <button class="btn ghost" data-action="close-modal">${cancel}</button>
        <button class="btn ${danger ? 'safeword-solid' : 'primary'}" data-action="confirm-ok">${ok}</button>
      </div>`);
  }

  function rulesModal() {
    openModal(`
      <h3>How to play</h3>
      <ul class="rules">
        <li><b>Roles:</b> Whoever draws is Dom for that round.</li>
        <li><b>Timer:</b> The Sub starts it. The app beeps when time’s up.</li>
        <li><b>🔒 Rule cards:</b> you only lose a life if you break your rule. <b>⚔️ Contest cards:</b> someone usually loses one.</li>
        <li><b>One per round:</b> Each person can lose at most one life per round. The round keeps going after a slip-up.</li>
        <li><b>Calling it:</b> Either of you can call it. If it’s obvious, it counts. If you’d have to argue, it doesn’t.</li>
        <li><b>Safeword:</b> Ends the round, and any lives lost that round come back. Saying no or stop never costs a life.</li>
        <li><b>Winning:</b> First to lose all 3 lives loses. If the time limit runs out, whoever has more lives wins. Tied? Sudden Death.</li>
        <li><b>The prize:</b> The winner picks whether they Dom or Sub for the rest of the night.</li>
      </ul>
      <button class="btn primary big" data-action="close-modal">Got it</button>`);
  }

  function voiceModal() {
    if (!window.Voice || !Voice.supported) {
      openModal(`<h3>Voice & sound</h3><p>This browser doesn’t support voice callouts. Try Safari on iPhone or Chrome on Android.</p>
        <button class="btn primary big" data-action="close-modal">OK</button>`);
      return;
    }
    Voice.loadVoices();
    const st = Voice.settings;
    const best = Voice.voices[0];
    const opts = Voice.voices.map(v => {
      const star = Voice.score(v) >= 40 ? '★ ' : '';
      return `<option value="${esc(v.voiceURI)}" ${st.voiceURI === v.voiceURI ? 'selected' : ''}>${star}${esc(v.name)} (${esc(v.lang)})</option>`;
    }).join('');
    const studio = Voice.studio;
    const names = studio && studio.names ? studio.names : [];
    const nameNote = studio && S && !S.players.every(pl => names.includes(pl.name))
      ? `<p class="warn small">The studio voice is recorded for ${names.map(esc).join(' &amp; ')}. Lines with other names use the phone voice.</p>` : '';
    const engOpt = (v, label) => `<label class="pill"><input type="radio" name="v-engine" value="${v}" ${st.engine === v ? 'checked' : ''}><span>${label}</span></label>`;
    const readOpt = (v, label) => `<label class="pill"><input type="radio" name="v-read" value="${v}" ${st.read === v ? 'checked' : ''}><span>${label}</span></label>`;
    openModal(`
      <h3>Voice & sound</h3>
      <div class="vs">
        <label class="switch-row"><span><b>Voice callouts</b><br><span class="muted small">Calls, countdowns, cues, and lives out loud</span></span>
          <input type="checkbox" class="switch" data-setting="on" ${st.on ? 'checked' : ''}></label>
        <div class="field"><span class="label">Voice style</span>
          <div class="pills">${engOpt('studio', '🎙️ Studio (sultry)')}${engOpt('device', '📱 Phone voice')}</div>
          ${studio ? '' : '<p class="muted small">Studio voice is loading…</p>'}
          ${nameNote}
        </div>
        <div class="field"><span class="label">Read cards aloud when drawn</span>
          <div class="pills">${readOpt('off', 'Off')}${readOpt('title', 'Title only')}${readOpt('full', 'Whole card')}</div>
        </div>
        <label class="field device-only ${st.engine === 'studio' ? 'dim' : ''}"><span class="label">Phone voice <span class="muted">(fallback)</span></span>
          <select id="v-voice" class="select">
            <option value="" ${!st.voiceURI ? 'selected' : ''}>Auto${best ? ` (${esc(best.name)})` : ''}</option>
            ${opts}
          </select>
        </label>
        <label class="field device-only ${st.engine === 'studio' ? 'dim' : ''}"><span class="label">Phone voice speed · <span id="v-rate-val">${st.rate.toFixed(2)}×</span></span>
          <input type="range" id="v-rate" min="0.7" max="1.3" step="0.05" value="${st.rate}"></label>
        <label class="field"><span class="label">Voice volume</span>
          <input type="range" id="v-vol" min="0.2" max="1" step="0.05" value="${st.volume}"></label>
        <label class="switch-row"><span><b>Beeps & chimes</b></span>
          <input type="checkbox" class="switch" data-setting="sfx" ${st.sfx ? 'checked' : ''}></label>
        <button class="btn big" data-action="voice-test">▶ Test voice</button>
        <p class="muted small">If you hear nothing, turn the volume up. If it’s still silent, flip the silent switch off.</p>
      </div>
      <button class="btn primary big" data-action="close-modal">Done</button>`);
  }

  function onSettingChange(e) {
    if (!window.Voice) return;
    const t = e.target;
    if (t.dataset && t.dataset.setting) { Voice.set(t.dataset.setting, t.checked); if (t.dataset.setting === 'on') render(); }
    else if (t.name === 'v-read') Voice.set('read', t.value);
    else if (t.name === 'v-engine') { Voice.set('engine', t.value); Voice.unlock(); voiceModal(); speak('This voice?', { priority: true }); }
    else if (t.id === 'v-voice') { Voice.setVoice(t.value); Voice.unlock(); speak('This voice?', { priority: true }); }
    else if (t.id === 'v-rate') { Voice.set('rate', Number(t.value)); const l = document.getElementById('v-rate-val'); if (l) l.textContent = Number(t.value).toFixed(2) + '×'; }
    else if (t.id === 'v-vol') Voice.set('volume', Number(t.value));
  }
  modalRoot.addEventListener('change', onSettingChange);
  modalRoot.addEventListener('input', e => { if (e.target.id === 'v-rate' || e.target.id === 'v-vol') onSettingChange(e); });

  function menuModal() {
    openModal(`
      <h3>Menu</h3>
      <div class="menu-list">
        <button class="btn big" data-action="rules">How to play</button>
        <button class="btn big" data-action="voice-settings">🔊 Voice & sound</button>
        <button class="btn big" data-action="restart">Restart with the same players</button>
        <button class="btn big ghost" data-action="quit">Quit to setup</button>
        <button class="btn big ghost" data-action="close-modal">Close</button>
      </div>
      <p class="muted small center">Three Lives ${APP_VERSION}</p>`);
  }

  /* ---------- actions ---------- */
  const actions = {
    'age-yes'() { store.set(AGE, true); render(); },
    resume() { renderSetup.forced = false; render(); requestWake(); },
    rules() { rulesModal(); },
    td(b) {
      dealTD(b.dataset.kind);
      render();
      speak(`${tdCurrent.kind === 'truth' ? 'Truth' : 'Dare'} for ${raw(1 - S.drawer)}. ${fillPlain(tdCurrent.text)}`, { priority: true });
    },
    'voice-toggle'() {
      if (!window.Voice || !Voice.supported) { toast('Voice isn’t supported in this browser'); return; }
      Voice.unlock();
      Voice.set('on', !Voice.settings.on);
      render();
      toast(Voice.settings.on ? '🔊 Voice on' : '🔇 Voice off');
      if (Voice.settings.on) speak('Voice on.', { priority: true });
    },
    'voice-settings'() { voiceModal(); },
    'voice-test'() {
      Voice.unlock();
      const who = S ? raw(0) : 'there';
      speak(`Hi ${who}. This is how I’ll sound. Kiss. Neck. Thirty seconds. Three. Two. One.`, { priority: true });
    },
    ideas(b) {
      const card = byId[b.dataset.id];
      if (!card || !card.ideas) return;
      const ideas = card.ideas;
      openModal(`
        <h3>💡 ${ideas.title}</h3>
        ${ideas.groups.map(g => `
          <div class="idea-group">
            <div class="label">${g.name}</div>
            <div class="idea-grid">${g.items.map(([icon, label]) =>
              `<div class="idea"><span class="idea-icon">${icon}</span><span class="idea-label">${label}</span></div>`).join('')}</div>
          </div>`).join('')}
        ${ideas.tip ? `<p class="idea-tip">${ideas.tip}</p>` : ''}
        <button class="btn primary big" data-action="close-modal">Got it</button>`);
    },
    menu() { menuModal(); },
    'close-modal'() { closeModal(); },
    'confirm-ok'() { const fn = pendingConfirm; closeModal(); fn && fn(); },
    draw() { draw(); },
    'timer-toggle'() { timer.running ? pauseTimer() : startTimer(); },
    'timer-reset'() { resetTimer(); },
    life(b) { loseLife(Number(b.dataset.p)); },
    end() { finishRound(); },
    safeword() {
      pauseTimer();
      if (window.Voice) Voice.stop();
      confirmModal({
        title: 'Safeword',
        body: 'The round ends now, and any lives lost this round come back. Take a breath and check in with each other.',
        ok: 'End the round', cancel: 'Back', danger: true,
        onOk() {
          const c = S.current;
          if (c) c.lost.forEach((l, p) => { if (l) S.players[p].lives = Math.min(3, S.players[p].lives + ((c.amt && c.amt[p]) || 1)); });
          finishRound();
          toast('Round ended. No lives lost.');
          speak('Round over. Nobody loses a life. Take a breath and check in with each other.', { priority: true });
        }
      });
    },
    redraw() {
      stopTick();
      const id = S.current.id;
      S.deck.splice(Math.floor(Math.random() * (S.deck.length + 1)), 0, id);
      S.current = null;
      timer = blankTimer();
      save(); render();
      toast(`${name(S.drawer)}, draw again`);
    },
    'special-done'() { finishRound(true); },
    skip() {
      const c = S.current;
      if (!c) return;
      // give back anything lost this round, keep the same Dom for the next card
      c.lost.forEach((l, p) => { if (l) S.players[p].lives = Math.min(3, S.players[p].lives + ((c.amt && c.amt[p]) || 1)); });
      const dom = c.dom;
      S.nextDom = dom;
      finishRound(true);
      if (S.phase === 'play') {
        toast(`Skipped. ${name(S.drawer)}, draw again (${name(dom)} stays Dom)`);
        speak(`Skipped. ${raw(S.drawer)}, draw again.`, { priority: true });
      }
    },
    'mercy-life'() {
      const d = S.drawer;
      S.players[d].lives = Math.min(3, S.players[d].lives + 1);
      toast(`♥ ${name(d)} got a life back`);
      speak(`${raw(d)} gets a life back.`, { priority: true });
      finishRound(true);
    },
    'mercy-dom'(b) {
      const p = Number(b.dataset.p);
      S.nextDom = p;
      finishRound(true);
      toast(`${name(p)} plays Dom on the next card`);
    },
    replay(b) {
      const id = b.dataset.id;
      const picked = document.querySelector('input[name="wild-dom"]:checked');
      const dom = picked ? Number(picked.value) : S.drawer;
      S.discard.push(S.current.id);
      const idx = S.discard.indexOf(id);
      if (idx > -1) S.discard.splice(idx, 1);
      S.current = { id, dom, lost: [false, false], replay: true };
      setupTimer(byId[id]);
      justDrew = true;
      save(); render();
      announceCard(byId[id], true);
    },
    sudden(b) { gameOver(1 - Number(b.dataset.p)); },
    role(b) {
      S.role = b.dataset.r; save(); render();
      speak(`${raw(S.winner)} is ${S.role} tonight. Have fun.`, { priority: true });
    },
    again() {
      const pr = { p1: S.players[0].name, p2: S.players[1].name, safeword: S.safeword, cap: S.cap, first: String(1 - S.winner) };
      newGame(pr);
    },
    new() { S = null; save(); render(); },
    restart() {
      confirmModal({
        title: 'Restart?', body: 'Everyone goes back to 3 lives with a fresh deck.', ok: 'Restart',
        onOk() { newGame({ p1: S.players[0].name, p2: S.players[1].name, safeword: S.safeword, cap: S.cap, first: 'coin' }); }
      });
    },
    quit() {
      confirmModal({
        title: 'Quit this game?', body: 'Your progress will be cleared.', ok: 'Quit', danger: true,
        onOk() { stopTick(); S = null; save(); render(); }
      });
    }
  };

  function handleClick(e) {
    if (e.target.classList && e.target.classList.contains('modal-backdrop')) { closeModal(); return; }
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const fn = actions[b.dataset.action];
    if (fn) {
      if (b.closest('#modal-root') && !['confirm-ok', 'close-modal', 'voice-test'].includes(b.dataset.action)) closeModal();
      fn(b);
    }
  }
  app.addEventListener('click', handleClick);
  modalRoot.addEventListener('click', handleClick);

  app.addEventListener('submit', e => {
    if (e.target.id !== 'setup-form') return;
    e.preventDefault();
    if (window.Voice) Voice.unlock();
    ensureAudio();
    const f = new FormData(e.target);
    const p1 = (f.get('p1') || '').trim() || 'Player 1';
    const p2 = (f.get('p2') || '').trim() || 'Player 2';
    newGame({
      p1, p2,
      safeword: (f.get('safeword') || '').trim(),
      cap: Number(f.get('cap') || 0),
      first: f.get('first') || 'coin'
    });
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ---------- installable app (offline support) ---------- */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {});
    });
    // When a new version takes over, reload so the new code runs (waits until the current round is over)
    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloading) return;
      if (S && S.current) { window.__pendingReload = true; return; }
      reloading = true; location.reload();
    });
  }

  /* ---------- boot ---------- */
  loadSaved();
  if (S) renderSetup.forced = true; // show resume prompt first
  render();
  // starting a new game from setup clears the resume prompt
  app.addEventListener('submit', () => { renderSetup.forced = false; }, true);
})();
