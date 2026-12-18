/*
  Three Lives — the deck.
  Edit cards here. Placeholders: {dom} {sub} {drawer} {partner}
  type: 'rule' | 'contest' | 'special'
  time: seconds for the built-in timer, or null for no timer (timeLabel shows instead)
  lose: who → 'dom' | 'sub' | 'both'
*/
window.CARDS = [
  { id: 'stump', title: 'Stump Me', type: 'contest', time: null, timeLabel: '5 touches', art: 'mask',
    setup: '{sub} is blindfolded. {dom} uses 5 different sensations, and {sub} guesses each one.',
    lose: [{ who: 'sub', text: 'Gets 2 or more wrong' }, { who: 'dom', text: '{sub} gets all 5 right' }],
    ideas: {
      button: 'Sensation ideas',
      title: 'Sensation ideas',
      groups: [
        { name: 'Body', items: [['👆', 'Fingertips'], ['💅', 'Fingernails'], ['💋', 'Lips'], ['👅', 'Tongue'], ['🦷', 'Light bite'], ['🌬️', 'Breath'], ['💇', 'Hair'], ['✋', 'Back of hand'], ['👁️', 'Eyelash flutter']] },
        { name: 'Temperature', items: [['🧊', 'Ice cube'], ['🥄', 'Cold spoon'], ['☕', 'Warm mug']] },
        { name: 'Texture', items: [['🪶', 'Feather'], ['🖌️', 'Makeup brush'], ['🎀', 'Silk tie or scarf'], ['🧦', 'Fuzzy sock'], ['🪥', 'Soft toothbrush'], ['💍', 'Metal ring']] },
        { name: 'Pressure', items: [['🖊️', 'Pen cap'], ['🍴', 'Fork (gentle)'], ['😘', 'Still kiss']] }
      ],
      tip: 'Make it harder: use two similar ones back to back (fingertip → lips, feather → brush), or put one somewhere unexpected.'
    } },

  { id: 'hands', endSay: 'Time. {sub}, hands free.', title: 'Hands Behind Back', type: 'rule', time: 120, art: 'bow',
    setup: '{sub} keeps their hands behind their back.',
    lose: [{ who: 'sub', text: 'Hands come forward' }, { who: 'dom', text: 'Stops touching {sub} at any point' }] },

  { id: 'zone', title: 'One Zone', type: 'rule', time: 90, art: 'target',
    setup: '{sub} names one body zone. {dom} only touches there.',
    lose: [{ who: 'dom', text: 'Touches outside the zone' }, { who: 'sub', text: 'Guides {dom} somewhere else' }] },

  { id: 'narrate', title: 'Narrate', type: 'rule', time: 120, art: 'bubble',
    setup: '{dom} says each new touch out loud before doing it.',
    lose: [{ who: 'dom', text: 'Makes a new touch without saying it first' }, { who: 'sub', text: 'Says any words' }] },

  { id: 'countdown', title: 'Countdown', type: 'contest', time: null, timeLabel: 'Until zero', art: 'stopwatch',
    setup: '{sub} counts down out loud, slowly, from 40 while {dom} teases. If {dom} says “slower,” {sub} slows down.',
    lose: [{ who: 'sub', text: 'Skips a number, repeats one, or loses their place' }, { who: 'dom', text: '{sub} reaches zero without a mistake' }] },

  { id: 'hotcold', title: 'Hot & Cold', type: 'rule', time: 90, art: 'flameice',
    setup: '{dom} switches between warm (mouth, hands, bites) and cold (ice, breath) with every touch.',
    lose: [{ who: 'dom', text: 'Does two warm or two cold touches in a row' }, { who: 'sub', text: 'Grabs the ice or pushes {dom} away' }] },

  { id: 'stare', endSay: 'Time! If nobody looked away, nobody loses one.', title: 'Staring Contest', type: 'contest', time: 90, art: 'eye',
    setup: '{dom} keeps a hand on {sub} the whole time. You both hold eye contact.',
    lose: [{ who: 'both', text: 'First to look away (if nobody does, nobody loses one)' }, { who: 'dom', text: 'Hand stops' }] },

  { id: 'bite', title: 'Bite Path', type: 'rule', time: 90, art: 'bite',
    setup: '{sub} picks two points. {dom} bites a slow path from one to the other. {sub} can say “softer” any time.',
    lose: [{ who: 'dom', text: 'Ignores “softer” or skips ahead' }, { who: 'sub', text: 'Twists away or blocks' }] },

  { id: 'qa', title: 'Q&A', type: 'rule', time: 120, art: 'question',
    setup: '{dom} touches {sub} and asks questions. {sub} answers every one but gets one pass.',
    lose: [{ who: 'sub', text: 'Doesn’t answer after using their pass' }, { who: 'dom', text: 'Asks the same question twice' }] },

  { id: 'mouth', title: 'Mouth Only', type: 'rule', time: 120, art: 'lips',
    setup: '{dom} can only use their mouth.',
    lose: [{ who: 'dom', text: 'Touches {sub} with their hands' }, { who: 'sub', text: 'Grabs {dom}’s head or hair' }] },

  { id: 'statue', endSay: 'Time. {sub}, you can move.', title: 'Statue', type: 'rule', time: 90, art: 'lock',
    setup: '{sub} plants their hands and feet. Sound is encouraged.',
    lose: [{ who: 'sub', text: 'Lifts a hand or foot' }, { who: 'dom', text: 'Covers {sub}’s mouth or tells them to be quiet' }] },

  { id: 'poker', endSay: 'Time! Did {sub} keep a straight face?', title: 'Poker Face', type: 'contest', time: 60, art: 'cards',
    setup: '{dom} tries to get any reaction out of {sub}: a smile, gasp, or moan. {sub}’s body can move.',
    lose: [{ who: 'sub', text: 'Reacts' }, { who: 'dom', text: '{sub} stays blank the whole time' }] },

  { id: 'show', cues: [{ at: 30, say: 'Thirty seconds. Hands off, {sub}. {dom}, you’re on your own now.' }], title: 'Show Me', type: 'rule', time: 120, art: 'hand',
    setup: 'For the first 30 seconds, {sub} guides {dom}’s hand to show exactly how they like it. After that, {dom} does it on their own.',
    lose: [{ who: 'dom', text: '{sub} says “that’s not it” twice' }, { who: 'sub', text: 'Guides {dom} after the first 30 seconds' }] },

  { id: 'copycat', title: 'Copycat', type: 'contest', time: null, timeLabel: '3 touches', art: 'mirror',
    setup: '{dom} does 3 different touches in order. Then swap: {sub} repeats all 3 on {dom} in the same order.',
    lose: [{ who: 'sub', text: 'Misses one or gets the order wrong' }, { who: 'dom', text: '{sub} gets all 3 right' }] },

  { id: 'write', title: 'Write on Me', type: 'contest', time: null, timeLabel: '3 words', art: 'feather',
    setup: '{dom} traces 3 short words on {sub}’s skin with a finger or tongue. {sub} guesses each one.',
    lose: [{ who: 'sub', text: 'Gets 2 or more wrong' }, { who: 'dom', text: '{sub} gets all 3 right' }] },

  { id: 'almost', title: 'Almost', type: 'rule', time: 120, art: 'almost',
    setup: '{dom} teases all around {sub}’s most sensitive spot without touching it. {sub} can beg.',
    lose: [{ who: 'dom', text: 'Touches the spot' }, { who: 'sub', text: 'Shifts toward it' }] },

  { id: 'undress', endSay: 'Time! Is it off?', title: 'Undress', type: 'contest', time: 90, art: 'heel',
    setup: '{dom} takes off one piece of {sub}’s clothing using only their mouth.',
    lose: [{ who: 'dom', text: 'Uses hands or doesn’t finish in time' }, { who: 'sub', text: 'Helps' }] },

  { id: 'service', title: 'Service', type: 'rule', time: 120, art: 'bell',
    setup: '{sub} gives the instructions. {dom} does exactly what they’re told and nothing else.',
    lose: [{ who: 'dom', text: 'Does anything they weren’t asked to do' }, { who: 'sub', text: 'Hands control back (“whatever you want”)' }] },

  { id: 'edge', title: 'Edge', type: 'rule', time: 120, art: 'bolt',
    setup: '{dom} brings {sub} close as many times as they can. {sub} says “close,” and {dom} stops until {sub} says “go.”',
    lose: [{ who: 'sub', text: 'Goes over without saying “close”' }, { who: 'dom', text: 'Doesn’t stop when told' }] },

  { id: 'kiss', endSay: 'Time! Hands are free.', title: 'No Hands Kiss', type: 'contest', time: 60, art: 'kiss',
    setup: 'You both kiss without using your hands at all.',
    lose: [{ who: 'both', text: 'First to use their hands' }] },

  { id: 'hunt', endSay: 'Time! {dom}, show the phone.', title: 'Treasure Hunt', type: 'contest', time: 90, art: 'thermo',
    setup: '{dom} secretly types a spot on their own body into their phone. {sub} kisses around to find it while {dom} says “warmer” or “colder.” Show the phone at the end.',
    lose: [{ who: 'sub', text: 'Doesn’t find it in time' }, { who: 'dom', text: '{sub} finds it' }] },

  { id: 'findice', endSay: 'Time! Did {sub} find it?', title: 'Find the Ice', type: 'contest', time: 60, art: 'icefind',
    setup: '{dom} hides a small ice cube somewhere on their own body. {sub} is blindfolded and searches using only their mouth.',
    lose: [{ who: 'sub', text: 'Doesn’t find it in time' }, { who: 'dom', text: '{sub} finds it' }] },

  { id: 'freeze', endSay: 'Time. Everyone can move.', title: 'Freeze', type: 'rule', time: 120, art: 'snowflake',
    setup: '{dom} can say “freeze” at any time. {sub} holds completely still until {dom} says “go,” while {dom} keeps teasing.',
    lose: [{ who: 'sub', text: 'Moves while frozen' }, { who: 'dom', text: 'Stops touching during a freeze' }] },

  { id: 'massage', title: 'Massage', type: 'rule', time: 120, art: 'oil',
    setup: '{dom} massages {sub}’s back, shoulders, and legs only. Lotion or oil makes it better.',
    lose: [{ who: 'dom', text: 'Touches anywhere else' }, { who: 'sub', text: 'Rolls over or reaches back' }] },

  { id: 'cuffed', title: 'Cuffed', type: 'rule', time: 120, art: 'cuffs',
    setup: '{sub} is cuffed in front. {sub} gets one request, and {dom} has to grant it.',
    lose: [{ who: 'sub', text: 'Pulls {dom} in with cuffed hands' }, { who: 'dom', text: 'Ignores the request' }],
    note: 'Double-lock the cuffs and keep the key within reach. They come off the moment either of you asks.' },

  { id: 'keyholder', title: 'Key Holder', type: 'contest', time: 90, art: 'key',
    setup: '{sub} is cuffed in front. {dom} tucks the key somewhere on their own body (waistband, strap, pocket). {sub} has to get it using only their mouth.',
    lose: [{ who: 'sub', text: 'Doesn’t get the key in time' }, { who: 'dom', text: '{sub} gets the key' }],
    note: 'Double-lock the cuffs and keep a spare key within reach. They come off the moment either of you asks.' },

  { id: 'handsup', endSay: 'Time. {sub}, hands down.', title: 'Hands Up', type: 'rule', time: 120, art: 'handsup',
    setup: '{sub} is cuffed and rests their hands above their head on the pillow. Nothing holds them there. {dom} teases freely.',
    lose: [{ who: 'sub', text: 'Hands come down' }, { who: 'dom', text: 'Stops touching {sub}' }],
    note: 'Double-lock the cuffs and keep the key within reach. They come off the moment either of you asks.' },

  { id: 'linked', title: 'Linked', type: 'contest', time: 120, art: 'linked',
    setup: 'Cuff one of {dom}’s wrists to one of {sub}’s. You both tease each other with your free hand.',
    lose: [{ who: 'both', text: 'First to stop or pull away' }],
    note: 'Double-lock the cuffs and keep the key within reach. They come off the moment either of you asks.' },

  { id: 'taste', title: 'Taste Test', type: 'contest', time: null, timeLabel: '3 tastes', art: 'strawberry',
    setup: '{sub} is blindfolded. {dom} tastes something, then kisses {sub}, who guesses what it was. Do 3 tastes.',
    lose: [{ who: 'sub', text: 'Gets 2 or more wrong' }, { who: 'dom', text: '{sub} gets all 3 right' }],
    ideas: {
      button: 'Taste ideas',
      title: 'Taste ideas',
      groups: [
        { name: 'Sweet', items: [['🍫', 'Chocolate'], ['🍓', 'Strawberry'], ['🍯', 'Honey'], ['🍒', 'Cherry'], ['🍦', 'Whipped cream'], ['🍍', 'Pineapple']] },
        { name: 'Fresh & sharp', items: [['🌿', 'Mint'], ['🍋', 'Lemon'], ['🍬', 'Cinnamon candy']] },
        { name: 'Drinks', items: [['🍷', 'Wine'], ['☕', 'Coffee'], ['🥤', 'Soda']] }
      ],
      tip: 'Make it harder: pick tastes from the same family, like strawberry then cherry.'
    } },

  { id: 'icepass', title: 'Ice Pass', type: 'contest', time: null, timeLabel: '10 passes', art: 'icepass',
    setup: 'Pass an ice cube back and forth, mouth to mouth, 10 times. No hands.',
    lose: [{ who: 'both', text: 'Whoever drops it' }] },

  { id: 'countkiss', endSay: 'Time! {sub}, how many kisses?', title: 'Count the Kisses', type: 'contest', time: 60, art: 'kisscount',
    setup: '{sub} is blindfolded and silently counts every kiss {dom} gives them. {dom} keeps count too. At the buzzer, {sub} says the number.',
    lose: [{ who: 'sub', text: 'Off by more than 2' }, { who: 'dom', text: '{sub} is within 2' }] },

  { id: 'roulette', title: 'Body Roulette', type: 'rule', time: 90, art: 'roulette', caller: { type: 'roulette', step: 15, idle: '🎰 Tap <b>Start</b> to spin' },
    setup: 'Start the timer and the app calls out a spot and a move every 15 seconds. {dom} switches right away.',
    lose: [{ who: 'dom', text: 'Lags or skips a call' }, { who: 'sub', text: 'Guides {dom} anywhere else' }] },

  { id: 'remote', title: 'Remote Control', type: 'rule', time: 120, art: 'remote',
    setup: '{sub} holds an imaginary remote: “pause,” “rewind” (do that again), “slow-mo,” and “play.” {dom} obeys instantly.',
    lose: [{ who: 'dom', text: 'Doesn’t obey right away' }, { who: 'sub', text: 'Uses the same command twice in a row' }] },

  { id: 'simon', title: 'Simon Says', type: 'contest', time: null, timeLabel: '8 commands', art: 'crown',
    setup: '{dom} gives {sub} commands. {sub} only obeys the ones that start with “Simon says.”',
    lose: [{ who: 'sub', text: 'Obeys one without “Simon says,” or ignores one with it' }, { who: 'dom', text: '{sub} gets through 8 commands clean' }] },

  { id: 'slowburn', endSay: 'Time’s up. Boss round over.', title: 'Slow Burn', type: 'rule', boss: true, time: 300, art: 'flame',
    caller: { type: 'ladder', step: 60, idle: '🔥 Tap <b>Start</b> to light it' },
    setup: 'Start the timer. Every minute the app turns up the heat and tells {dom} what’s allowed now.',
    lose: [{ who: 'dom', text: 'Jumps ahead of the current level' }, { who: 'sub', text: 'Moves toward more' }] },

  { id: 'holdout', endSay: 'Time! {sub}, you can move.', title: 'Hold Out', type: 'rule', time: null, timeLabel: 'Secret', hidden: { min: 60, max: 150 }, art: 'hourglass',
    setup: 'The app picks a secret length between 1 and 2½ minutes. {sub} stays still while {dom} teases until it buzzes.',
    lose: [{ who: 'sub', text: 'Moves' }, { who: 'dom', text: 'Stops touching {sub}' }] },

  { id: 'obey', title: 'Obey', type: 'rule', time: 120, art: 'megaphone',
    caller: { type: 'obey', step: 20, idle: '📣 Tap <b>Start</b> for the first command' },
    setup: 'Start the timer. Every 20 seconds the app deals a new command. {dom} gives it, and {sub} obeys until the next one.',
    lose: [{ who: 'sub', text: 'Disobeys a command' }, { who: 'dom', text: 'Doesn’t give the command' }] },

  { id: 'shift', endSay: 'Time! Power Shift over.', title: 'Power Shift', type: 'contest', time: 180, art: 'swap',
    caller: { type: 'shift', step: 30, idle: '⚡ Tap <b>Start</b>. Roles flip every 30 seconds' },
    setup: 'Start the timer. Every 30 seconds the app buzzes and you swap: whoever was Sub takes over as Dom without pausing.',
    lose: [{ who: 'both', text: 'Doesn’t take over (or stops) when it’s their turn' }] },

  { id: 'crown', cues: [{ at: 60, say: 'One minute! If {sub} held still, switch. {sub} is Dom now.' }], title: 'Earn the Crown', type: 'rule', time: 120, art: 'trophy',
    setup: 'For the first minute, {sub} stays perfectly still while {dom} teases. Make it, and you swap: {sub} is Dom for the second minute.',
    lose: [{ who: 'sub', text: 'Moves in the first minute ({dom} keeps control)' }, { who: 'dom', text: 'Stops teasing in the first minute' }] },

  { id: 'countthem', title: 'Count Them', type: 'rule', time: null, timeLabel: '5 spanks', art: 'paddle',
    setup: '{dom} gives {sub} 5 light spanks. {sub} counts each one out loud and says “thank you.” {sub} can say “softer” any time.',
    lose: [{ who: 'sub', text: 'Miscounts or forgets “thank you”' }, { who: 'dom', text: 'Ignores “softer”' }] },

  { id: 'featheronly', title: 'Feather Only', type: 'rule', time: 90, art: 'plume',
    setup: '{sub} is blindfolded. {dom} can only use the feather.',
    lose: [{ who: 'dom', text: 'Touches with anything else' }, { who: 'sub', text: 'Pulls away' }] },

  { id: 'puppet', title: 'Puppet', type: 'rule', time: 120, art: 'puppet',
    setup: '{sub} uses the toy on themselves, but only exactly how {dom} says: where, how, and how fast.',
    lose: [{ who: 'sub', text: 'Goes off-script' }, { who: 'dom', text: 'Stops giving directions' }] },

  { id: 'vibe', title: 'Vibe Check', type: 'rule', time: 120, art: 'vibe',
    caller: { type: 'vibe', step: 20, idle: '📳 Tap <b>Start</b> for the first setting' },
    setup: 'Start the timer. Every 20 seconds the app calls a toy setting and a spot. {dom} switches right away.',
    lose: [{ who: 'dom', text: 'Lags or skips a call' }, { who: 'sub', text: 'Moves away' }] },

  { id: 'confession', title: 'Confession', type: 'special', special: 'confession', time: null, timeLabel: 'No lives', art: 'candle',
    setup: '{drawer} asks one question about a fantasy or desire. {partner} answers, then {drawer} answers the same question. Either of you can skip, no penalty.',
    lose: [], note: 'No lives at stake. Draw again after.' },

  { id: 'truthdare', title: 'Truth or Dare', type: 'special', special: 'truthdare', time: null, timeLabel: 'No lives', art: 'bottle',
    setup: '{drawer} picks Truth or Dare for {partner}, and the app deals a prompt. {partner} can skip anytime, no penalty.',
    lose: [], note: 'No lives at stake. Draw again after.' },

  { id: 'mercy', title: 'Mercy', type: 'special', special: 'mercy', time: null, timeLabel: 'Bonus', art: 'bandage',
    setup: '{drawer} gets back one lost life (up to 3). Already at 3? Pick who plays Dom on the next card.',
    lose: [], note: 'Then draw again.' },

  { id: 'wildcard', title: 'Wildcard', type: 'special', special: 'wildcard', time: null, timeLabel: 'Bonus', art: 'dice',
    setup: '{drawer} picks any discarded card to replay and decides who plays Dom.',
    lose: [] },

  { id: 'sudden', title: 'Sudden Death', type: 'contest', time: null, timeLabel: 'Tiebreaker', art: 'broken', excluded: true,
    setup: 'Staring contest, no hands. First to look away loses the game.',
    lose: [] }
];
window.CARDS.forEach((c, i) => { c.n = i + 1; });

/* Live callers */
window.CALLERS = {
  ladder: [
    ['🌬️', 'Breath & fingertips'],
    ['💋', 'Lips only'],
    ['👅', 'Mouth & light bites'],
    ['✋', 'Hands anywhere'],
    ['🔥', 'Anything goes']
  ],
  obey: [
    ['👀', 'Look at me'], ['🙏', 'Say “please”'], ['🙌', 'Hands above your head'], ['🤫', 'Not a sound'],
    ['🗣️', 'Tell me what you want'], ['🧊', 'Don’t move'], ['💋', 'Kiss me'], ['😮‍💨', 'Breathe slowly'],
    ['😳', 'Bite your lip'], ['🫵', 'Say my name'], ['🖐️', 'Hands flat on the bed'], ['😌', 'Close your eyes'],
    ['💬', 'Beg for more'], ['🔁', 'Thank me'], ['👂', 'Whisper what you want next'], ['🙇', 'Ask permission to move']
  ],
  vibe: {
    settings: [['🟢', 'Low'], ['🟡', 'Medium'], ['🔴', 'High']],
    spots: ['Inner thighs', 'Hips', 'Stomach', 'Chest', 'Neck', 'Lower back', 'Wrists', 'Your choice']
  }
};

/* Body Roulette calls */
window.ROULETTE = {
  spots: ['Neck', 'Ear', 'Collarbone', 'Chest', 'Stomach', 'Hips', 'Inner thighs', 'Lower back', 'Shoulders', 'Wrists', 'Lips', 'Jawline'],
  moves: [['💋', 'Kiss'], ['👅', 'Lick'], ['🦷', 'Light bite'], ['🌬️', 'Breathe on'], ['✋', 'Stroke'], ['👆', 'Fingertips']]
};

/* Truth or Dare prompts. {drawer} picks, {partner} answers or does it. */
window.TRUTH_OR_DARE = {
  truth: [
    'What was your first thought when you saw {drawer}?',
    'What’s something {drawer} does that drives you crazy in a good way?',
    'Where’s your favorite place to be kissed?',
    'Which outfit of {drawer}’s is your favorite?',
    'What’s a fantasy you’ve never told {drawer}?',
    'What’s the best night you’ve had together, and why?',
    'What’s one thing you want {drawer} to do more of?',
    'When did you first want to kiss {drawer}?',
    'What’s your favorite thing about {drawer}’s body?',
    'What’s something new you’d like to try together?',
    'What’s the most attractive thing {drawer} has ever said to you?',
    'Would you rather be Dom or Sub tonight? Why?',
    'What song puts you in the mood?',
    'What was your last daydream about {drawer}?',
    'What’s one word for how {drawer} kisses?',
    'What’s a compliment for {drawer} you’ve never said out loud?',
    'How would your perfect date night end?',
    'What’s one thing that instantly turns you on?',
    'What’s something you’ve always wanted {drawer} to say to you?',
    'What’s the most unexpected moment you’ve wanted {drawer}?'
  ],
  dare: [
    'Kiss {drawer} anywhere they choose.',
    'Give {drawer} a 30-second neck massage.',
    'Whisper what you want to do to {drawer} later.',
    'Take off one piece of clothing.',
    'Kiss {drawer} slowly for 20 seconds without using your hands.',
    'Trace a heart on {drawer}’s back with your fingertip.',
    'Look {drawer} in the eyes and describe your favorite thing about them.',
    'Sit in {drawer}’s lap until the next card is done.',
    'Leave a trail of five kisses from {drawer}’s wrist to their shoulder.',
    'Give {drawer} a slow kiss on the neck.',
    'Gently bite {drawer}’s lower lip.',
    'Pick a song and slow dance with {drawer} for one minute.',
    'Run an ice cube along {drawer}’s collarbone.',
    'Kiss {drawer}’s hand, then work your way up their arm.',
    'Breathe slowly along {drawer}’s neck without touching.',
    'Tug at {drawer}’s collar or strap with your teeth.',
    'Tell {drawer} exactly how you want to be kissed, then let them try.',
    'Send {drawer} a flirty text, even though they’re right next to you.',
    'Let {drawer} pick one spot, and kiss it for 15 seconds.',
    'Blow a slow breath from {drawer}’s ear down to their shoulder.'
  ]
};
