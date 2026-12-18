# Three Lives 🖤❤️

A foreplay card game for two switches. Take turns drawing. Whoever draws is Dom for the round. Lose all three lives and you lose. The winner picks whether they Dom or Sub for the rest of the night.

Plain HTML/CSS/JS with no build step and no dependencies. Works great on a phone.

## Features

- 23-card deck with original clip-art illustrations and a 3D flip animation
- Player names drop right into each card ("**Kayla** keeps a hand on **Brian**…")
- Built-in round timer with beeps, a countdown, and vibration on phones
- **Voice callouts** in a warm, sultry studio voice (pre-recorded with the open-source Kokoro neural TTS, works offline). Falls back to the phone's built-in voice for any line without a recording: card announcements, live calls (Body Roulette, Obey, Vibe Check, Slow Burn, Power Shift), time warnings, spoken countdown, mid-round cues, and life updates. Pick the voice, speed, and volume under Menu → Voice & sound
- Life tracking, with a max of one life per person per round and undo for misclicks
- Safeword button: ends the round and gives back any lives lost that round
- Optional 20/30/45-minute game limit with a Sudden Death tiebreaker
- Special cards handled automatically: Mercy, Wildcard (replay a discarded card), Confession
- Saves your game automatically, so a refresh won't wipe it
- Keeps the screen awake during a game (on supported browsers)
- 18+ gate, and `noindex` so search engines skip it

## Deploy to GitHub Pages

1. Create a new repo on GitHub (for example `three-lives`). Don't add a README.
2. From this folder:
   ```bash
   git remote add origin https://github.com/<your-username>/three-lives.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**. Set **Source** to *Deploy from a branch*, then pick **main** and **/ (root)**. Save.
4. After a minute it's live at `https://<your-username>.github.io/three-lives/`.

> **Privacy:** A GitHub Pages site can be opened by anyone who has the link, even if the repo is private. The site has `noindex` and an age gate, but give it a name that doesn't stand out.

## Install it as an app on your phone

Once the site is live, open it on your phone:

- **iPhone:** In **Safari**, tap **Share** → **Add to Home Screen** → **Add**.
- **Android:** In **Chrome**, tap **⋮** → **Install app** (or **Add to Home screen**).

It opens full-screen with its own icon and works offline after the first visit.

> **After you edit files:** bump `VERSION` in `sw.js` (for example `v1` → `v2`) so installed copies pick up the change.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Editing the deck

All cards live in `js/cards.js`. Each card looks like this:

```js
{ id: 'zone', title: 'One Zone', type: 'rule', time: 90, art: 'target',
  setup: '{sub} names one body zone. {dom} only touches there.',
  lose: [{ who: 'dom', text: 'Touches outside the zone' },
         { who: 'sub', text: 'Guides {dom} somewhere else' }] }
```

- `type`: `rule` (🔒), `contest` (⚔️), or `special` (✨)
- `time`: timer length in seconds, or `null` with a `timeLabel` like `'3 touches'`
- Placeholders: `{dom}`, `{sub}`, `{drawer}`, `{partner}`
- `art`: any illustration key from `js/art.js`

## Files

```
index.html        page shell
css/style.css     dark/red theme
js/art.js         SVG clip-art illustrations
js/cards.js       the deck
js/voice.js       voice callouts
audio/            pre-recorded voice clips + manifest.json
js/app.js         game logic
assets/favicon.svg
```

## Re-recording the voice

The studio clips are recorded for the player names **Brian** and **Kylie**. Lines with other names, or new cards, use the phone voice until the clips are regenerated with the Kokoro TTS model (voice blend: 60% `af_bella` + 40% `af_nicole`, speed 0.88).
