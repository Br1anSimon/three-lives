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

  { id: 'hands', title: 'Hands Behind Back', type: 'rule', time: 120, art: 'bow',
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

  { id: 'stare', title: 'Staring Contest', type: 'contest', time: 90, art: 'eye',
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

  { id: 'statue', title: 'Statue', type: 'rule', time: 90, art: 'lock',
    setup: '{sub} plants their hands and feet. Sound is encouraged.',
    lose: [{ who: 'sub', text: 'Lifts a hand or foot' }, { who: 'dom', text: 'Covers {sub}’s mouth or tells them to be quiet' }] },

  { id: 'poker', title: 'Poker Face', type: 'contest', time: 60, art: 'cards',
    setup: '{dom} tries to get any reaction out of {sub}: a smile, gasp, or moan. {sub}’s body can move.',
    lose: [{ who: 'sub', text: 'Reacts' }, { who: 'dom', text: '{sub} stays blank the whole time' }] },

  { id: 'show', title: 'Show Me', type: 'rule', time: 120, art: 'hand',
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

  { id: 'undress', title: 'Undress', type: 'contest', time: 90, art: 'heel', special: 'undress',
    setup: '{dom} takes off one piece of {sub}’s clothing using only their mouth.',
    lose: [{ who: 'dom', text: 'Uses hands or doesn’t finish in time' }, { who: 'sub', text: 'Helps' }] },

  { id: 'service', title: 'Service', type: 'rule', time: 120, art: 'bell',
    setup: '{sub} gives the instructions. {dom} does exactly what they’re told and nothing else.',
    lose: [{ who: 'dom', text: 'Does anything they weren’t asked to do' }, { who: 'sub', text: 'Hands control back (“whatever you want”)' }] },

  { id: 'edge', title: 'Edge', type: 'rule', time: 120, art: 'bolt',
    setup: '{dom} brings {sub} close as many times as they can. {sub} says “close,” and {dom} stops until {sub} says “go.”',
    lose: [{ who: 'sub', text: 'Goes over without saying “close”' }, { who: 'dom', text: 'Doesn’t stop when told' }] },

  { id: 'kiss', title: 'No Hands Kiss', type: 'contest', time: 60, art: 'kiss',
    setup: 'You both kiss without using your hands at all.',
    lose: [{ who: 'both', text: 'First to use their hands' }] },

  { id: 'hunt', title: 'Treasure Hunt', type: 'contest', time: 90, art: 'thermo',
    setup: '{dom} secretly types a spot on their own body into their phone. {sub} kisses around to find it while {dom} says “warmer” or “colder.” Show the phone at the end.',
    lose: [{ who: 'sub', text: 'Doesn’t find it in time' }, { who: 'dom', text: '{sub} finds it' }] },

  { id: 'findice', title: 'Find the Ice', type: 'contest', time: 60, art: 'icefind',
    setup: '{dom} hides a small ice cube somewhere on their own body. {sub} is blindfolded and searches using only their mouth.',
    lose: [{ who: 'sub', text: 'Doesn’t find it in time' }, { who: 'dom', text: '{sub} finds it' }] },

  { id: 'freeze', title: 'Freeze', type: 'rule', time: 120, art: 'snowflake',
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

  { id: 'handsup', title: 'Hands Up', type: 'rule', time: 120, art: 'handsup',
    setup: '{sub} is cuffed and rests their hands above their head on the pillow. Nothing holds them there. {dom} teases freely.',
    lose: [{ who: 'sub', text: 'Hands come down' }, { who: 'dom', text: 'Stops touching {sub}' }],
    note: 'Double-lock the cuffs and keep the key within reach. They come off the moment either of you asks.' },

  { id: 'linked', title: 'Linked', type: 'contest', time: 120, art: 'linked',
    setup: 'Cuff one of {dom}’s wrists to one of {sub}’s. You both tease each other with your free hand.',
    lose: [{ who: 'both', text: 'First to stop or pull away' }],
    note: 'Double-lock the cuffs and keep the key within reach. They come off the moment either of you asks.' },

  { id: 'confession', title: 'Confession', type: 'special', special: 'confession', time: null, timeLabel: 'No lives', art: 'candle',
    setup: '{drawer} asks one question about a fantasy or desire. {partner} answers, then {drawer} answers the same question. Either of you can skip, no penalty.',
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
