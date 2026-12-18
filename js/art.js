/* Three Lives — original clip-art illustrations (inline SVG, 120x120). */
(function () {
  const R = '#e5162b', R2 = '#ff4a5c', PINK = '#ff9fb0', W = '#fff7f8', D = '#1c0407',
        ICE = '#cfefff', GOLD = '#ffc94d', ORANGE = '#ff8a3d', SKIN = '#ffc7cf';

  const HEART = 'M60 96 C 20 70, 12 46, 28 32 C 40 22, 55 27, 60 40 C 65 27, 80 22, 92 32 C 108 46, 100 70, 60 96 Z';
  const heart = (x, y, s, fill, extra = '') =>
    `<path d="${HEART}" transform="translate(${x} ${y}) scale(${s}) translate(-60 -61)" fill="${fill}" vector-effect="non-scaling-stroke" ${extra}/>`;
  const svg = inner =>
    `<svg viewBox="0 0 120 120" class="art" aria-hidden="true"><g stroke="${D}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`;
  const shine = (cx, cy, rx, ry, rot = 0) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="#fff" opacity=".75" stroke="none"/>`;
  const sparkle = (x, y, s = 1, fill = W) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4 Z" fill="${fill}" stroke-width="2"/>`;

  const LIPS_UP = 'M12 62 C 24 48, 38 38, 50 42 C 55 44, 58 46, 60 46 C 62 46, 65 44, 70 42 C 82 38, 96 48, 108 62 C 92 64, 76 63, 60 64 C 44 63, 28 64, 12 62 Z';
  const LIPS_LO = 'M12 62 C 28 64, 44 63, 60 64 C 76 63, 92 64, 108 62 C 98 82, 80 94, 60 94 C 40 94, 22 82, 12 62 Z';
  const lips = (fill = R) =>
    `<path d="${LIPS_LO}" fill="${fill}"/><path d="${LIPS_UP}" fill="${fill}"/>` +
    shine(70, 78, 13, 4, -4) + shine(44, 50, 6, 2.5, -20);

  const ART = {
    mask: svg(`
      <path d="M16 56 C 6 62, 12 78, 2 88" fill="none" stroke="${R}" stroke-width="5"/>
      <path d="M104 56 C 114 62, 108 78, 118 88" fill="none" stroke="${R}" stroke-width="5"/>
      <path d="M14 52 C 14 40, 30 36, 44 42 C 52 45, 56 48, 60 48 C 64 48, 68 45, 76 42 C 90 36, 106 40, 106 52 C 106 68, 92 76, 78 72 C 70 70, 66 62, 60 62 C 54 62, 50 70, 42 72 C 28 76, 14 68, 14 52 Z" fill="${R}"/>
      <ellipse cx="38" cy="55" rx="10" ry="7" fill="${D}"/>
      <ellipse cx="82" cy="55" rx="10" ry="7" fill="${D}"/>
      ${heart(60, 34, 0.16, PINK)}
      ${shine(28, 47, 7, 2.5, -25)}`),

    cuffs: svg(`
      <circle cx="42" cy="76" r="21" fill="none" stroke="${D}" stroke-width="18"/>
      <circle cx="42" cy="76" r="21" fill="none" stroke="${R2}" stroke-width="11"/>
      <circle cx="42" cy="76" r="21" fill="none" stroke="${PINK}" stroke-width="11" stroke-dasharray="2 5" opacity=".7"/>
      <circle cx="80" cy="44" r="21" fill="none" stroke="${D}" stroke-width="18"/>
      <circle cx="80" cy="44" r="21" fill="none" stroke="${R2}" stroke-width="11"/>
      <circle cx="80" cy="44" r="21" fill="none" stroke="${PINK}" stroke-width="11" stroke-dasharray="2 5" opacity=".7"/>
      <ellipse cx="57" cy="63" rx="6" ry="4" transform="rotate(-40 57 63)" fill="none" stroke="${D}" stroke-width="6"/>
      <ellipse cx="57" cy="63" rx="6" ry="4" transform="rotate(-40 57 63)" fill="none" stroke="#d9dde3" stroke-width="2.5"/>
      <ellipse cx="65" cy="57" rx="6" ry="4" transform="rotate(-40 65 57)" fill="none" stroke="${D}" stroke-width="6"/>
      <ellipse cx="65" cy="57" rx="6" ry="4" transform="rotate(-40 65 57)" fill="none" stroke="#d9dde3" stroke-width="2.5"/>
      ${sparkle(104, 86, 0.9)}`),

    target: svg(`
      <circle cx="60" cy="60" r="44" fill="${R}"/>
      <circle cx="60" cy="60" r="32" fill="${W}"/>
      <circle cx="60" cy="60" r="20" fill="${R}"/>
      ${heart(60, 60, 0.2, W)}
      <path d="M28 34 A38 38 0 0 1 46 21" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>`),

    bubble: svg(`
      <path d="M18 30 Q18 16 32 16 H88 Q102 16 102 30 V64 Q102 78 88 78 H54 L34 100 L38 78 H32 Q18 78 18 64 Z" fill="${W}"/>
      ${heart(60, 48, 0.42, R)}
      ${shine(52, 38, 5, 2.5, -30)}
      ${sparkle(100, 96, 0.8, PINK)}`),

    stopwatch: svg(`
      <rect x="84" y="22" width="13" height="9" rx="3" transform="rotate(40 90 26)" fill="${R}"/>
      <rect x="56" y="20" width="8" height="10" fill="#bfc3cc"/>
      <rect x="51" y="11" width="18" height="11" rx="3" fill="${R}"/>
      <circle cx="60" cy="68" r="39" fill="${R}"/>
      <circle cx="60" cy="68" r="30" fill="${W}"/>
      <path d="M60 68 L60 38 A30 30 0 0 1 86 53 Z" fill="${PINK}" stroke="none"/>
      <path d="M60 41 V47 M87 68 H81 M60 95 V89 M33 68 H39" fill="none"/>
      <path d="M60 68 L76 52" fill="none" stroke-width="4.5"/>
      <circle cx="60" cy="68" r="4" fill="${D}"/>
      ${shine(36, 48, 6, 3, -40)}`),

    flameice: svg(`
      <path d="M42 100 C 20 96, 16 74, 28 60 C 32 70, 38 70, 38 64 C 36 50, 44 36, 56 26 C 54 44, 68 50, 66 72 C 72 68, 72 62, 70 56 C 80 68, 76 98, 42 100 Z" fill="${R}"/>
      <path d="M44 94 C 33 92, 31 80, 37 71 C 40 77, 44 77, 44 72 C 44 64, 48 58, 54 53 C 54 64, 62 68, 60 79 C 60 88, 54 94, 44 94 Z" fill="${ORANGE}" stroke-width="2.5"/>
      <path d="M46 90 C 41 89, 40 83, 43 79 C 46 82, 50 80, 50 76 C 54 80, 54 89, 46 90 Z" fill="${GOLD}" stroke="none"/>
      <g transform="rotate(14 86 76)">
        <rect x="68" y="58" width="36" height="36" rx="7" fill="${ICE}"/>
        <rect x="74" y="64" width="24" height="24" rx="4" fill="#ecf9ff" stroke="none"/>
        <path d="M76 68 L84 68" stroke="#fff" stroke-width="3"/>
      </g>
      ${sparkle(100, 36, 1, W)}
      ${sparkle(110, 54, 0.55, ICE)}`),

    eye: svg(`
      <path d="M30 44 L23 33 M45 36 L42 24 M60 33 V20 M75 36 L78 24 M90 44 L97 33" fill="none" stroke-width="4"/>
      <path d="M12 60 Q60 18 108 60 Q60 102 12 60 Z" fill="${W}"/>
      <circle cx="60" cy="60" r="19" fill="${R}"/>
      <circle cx="60" cy="60" r="8" fill="${D}"/>
      <circle cx="67" cy="52" r="4.5" fill="#fff" stroke="none"/>
      ${heart(98, 92, 0.14, PINK)}`),

    bite: svg(`
      <path d="M12 60 C 36 60, 84 60, 108 60 C 90 82, 30 82, 12 60 Z" fill="${D}"/>
      <path d="M22 60 L98 60 L94 68 C 74 71, 46 71, 26 68 Z" fill="${W}" stroke-width="2.5"/>
      <path d="M38 61 V69 M50 61 V70 M60 61 V70.5 M70 61 V70 M82 61 V69" stroke="#c9b9bc" stroke-width="1.5"/>
      <path d="M12 64 C 34 76, 86 76, 108 64 C 98 88, 80 100, 60 100 C 40 100, 22 88, 12 64 Z" fill="${R}"/>
      <path d="M10 58 C 22 44, 38 34, 50 38 C 55 40, 58 42, 60 42 C 62 42, 65 40, 70 38 C 82 34, 98 44, 110 58 C 92 61, 76 60, 60 61 C 44 60, 28 61, 10 58 Z" fill="${R}"/>
      ${shine(70, 86, 12, 3.5, -4)}
      ${shine(42, 46, 6, 2.5, -20)}`),

    question: svg(`
      <path d="M38 42 Q38 18 60 18 Q84 18 84 40 Q84 56 66 62 Q60 64 60 74" fill="none" stroke="${D}" stroke-width="22"/>
      <path d="M38 42 Q38 18 60 18 Q84 18 84 40 Q84 56 66 62 Q60 64 60 74" fill="none" stroke="${R}" stroke-width="14"/>
      <path d="M46 34 Q48 26 58 25" fill="none" stroke="#fff" stroke-width="3" opacity=".75"/>
      ${heart(60, 98, 0.24, R)}
      ${sparkle(98, 80, 0.8, PINK)}`),

    lips: svg(lips(R) + `<path d="M12 62 C 30 66, 90 66, 108 62" fill="none" stroke-width="2.5"/>`),

    lock: svg(`
      <path d="M36 56 V40 Q36 16 60 16 Q84 16 84 40 V56" fill="none" stroke="${D}" stroke-width="16"/>
      <path d="M36 56 V40 Q36 16 60 16 Q84 16 84 40 V56" fill="none" stroke="#d7d9df" stroke-width="9"/>
      <rect x="24" y="52" width="72" height="54" rx="12" fill="${R}"/>
      ${heart(60, 78, 0.27, D)}
      <rect x="32" y="58" width="5" height="22" rx="2.5" fill="#fff" opacity=".6" stroke="none"/>`),

    cards: svg(`
      <g transform="rotate(-14 49 60)">
        <rect x="22" y="22" width="54" height="76" rx="7" fill="${W}"/>
        ${heart(49, 60, 0.22, PINK)}
      </g>
      <g transform="rotate(10 69 63)">
        <rect x="42" y="25" width="54" height="76" rx="7" fill="${W}"/>
        ${heart(69, 64, 0.3, R)}
        <text x="49" y="41" font-family="Georgia, serif" font-size="13" font-weight="700" fill="${R}" stroke="none">A</text>
        <text x="89" y="95" font-family="Georgia, serif" font-size="13" font-weight="700" fill="${R}" stroke="none" transform="rotate(180 89 91)">A</text>
      </g>`),

    hand: svg(`
      <rect x="14" y="60" width="14" height="32" rx="7" transform="rotate(-40 21 76)" fill="${SKIN}"/>
      <rect x="34" y="32" width="13" height="40" rx="6.5" fill="${SKIN}"/>
      <rect x="48" y="22" width="13" height="48" rx="6.5" fill="${SKIN}"/>
      <rect x="62" y="26" width="13" height="46" rx="6.5" fill="${SKIN}"/>
      <rect x="76" y="38" width="12" height="36" rx="6" fill="${SKIN}"/>
      <rect x="32" y="56" width="58" height="48" rx="12" fill="${SKIN}"/>
      <rect x="41" y="57.5" width="41" height="8" fill="${SKIN}" stroke="none"/>
      ${heart(61, 82, 0.3, R)}
      <path d="M51 26 V36" stroke="#fff" stroke-width="2.5" opacity=".7"/>`),

    mirror: svg(`
      <rect x="53" y="74" width="14" height="40" rx="6" fill="${R}"/>
      <circle cx="60" cy="46" r="35" fill="${R}"/>
      <circle cx="60" cy="46" r="25" fill="${ICE}"/>
      ${heart(60, 48, 0.24, PINK, 'opacity=".85"')}
      <path d="M44 36 Q48 28 56 26" fill="none" stroke="#fff" stroke-width="4"/>
      ${sparkle(98, 18, 0.8)}`),

    feather: svg(`
      <path d="M96 12 C 66 14, 38 42, 30 86 C 52 78, 84 52, 96 12 Z" fill="${W}"/>
      <path d="M96 12 C 74 30, 50 56, 32 84" fill="none" stroke="${R}" stroke-width="3"/>
      <path d="M58 40 L66 44 M48 54 L56 58 M70 52 L76 46 M60 66 L66 60" fill="none" stroke-width="2"/>
      <path d="M31 86 L21 104" fill="none" stroke-width="4"/>
      <path d="M26 106 C 36 98, 42 112, 54 105 C 62 100, 68 109, 78 104" fill="none" stroke="${R}" stroke-width="3.5"/>
      ${heart(92, 96, 0.17, R)}`),

    almost: svg(`
      ${heart(88, 60, 0.5, R)}
      ${shine(78, 48, 5, 2.5, -30)}
      <path d="M10 62 H48" fill="none" stroke-width="6"/>
      <path d="M10 62 H48" fill="none" stroke="${GOLD}" stroke-width="2"/>
      <path d="M46 54 L58 62 L46 70 Z" fill="${R}"/>
      <path d="M12 62 L4 53 L18 53 Z M12 62 L4 71 L18 71 Z" fill="${PINK}"/>
      <path d="M62 50 L60 54 M62 74 L60 70 M63 62 H61" fill="none" stroke="${GOLD}" stroke-width="2.5"/>`),

    heel: svg(`
      <path d="M92 74 L98 110 L103 110 L100 74 Z" fill="${D}"/>
      <path d="M14 104 C 14 96, 26 92, 40 90 C 54 88, 62 80, 70 68 C 76 58, 82 52, 92 50 C 100 49, 104 54, 104 62 L102 74 C 98 76, 92 76, 88 74 C 80 86, 66 100, 48 106 C 36 109, 20 110, 14 104 Z" fill="${R}"/>
      <path d="M68 76 C 74 64, 82 57, 94 56" fill="none" stroke-width="2.5"/>
      ${heart(32, 96, 0.13, PINK)}
      ${shine(52, 94, 9, 2.5, -24)}
      ${sparkle(104, 30, 0.9)}`),

    bell: svg(`
      <path d="M40 26 L46 32 M80 26 L74 32 M60 12 V21" fill="none" stroke="${GOLD}" stroke-width="3.5"/>
      <rect x="56" y="40" width="8" height="10" fill="#bfc3cc"/>
      <circle cx="60" cy="38" r="6" fill="${R}"/>
      <path d="M22 86 A38 38 0 0 1 98 86 Z" fill="${GOLD}"/>
      <path d="M34 70 A28 28 0 0 1 48 56" fill="none" stroke="#fff" stroke-width="4" opacity=".75"/>
      <rect x="12" y="86" width="96" height="13" rx="4" fill="${R}"/>`),

    bolt: svg(`
      <path d="M68 8 L28 66 H56 L44 112 L94 46 H66 L80 8 Z" fill="${R}"/>
      <path d="M70 16 L42 58" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
      ${heart(24, 30, 0.16, PINK)}
      ${sparkle(100, 92, 0.9, GOLD)}`),

    kiss: svg(`
      <g transform="translate(6 10) rotate(-14 60 64) scale(.82)">
        ${lips(R2)}
        <path d="M30 72 L32 80 M44 74 L45 84 M60 76 V86 M76 74 L75 84 M90 72 L88 80 M38 52 L40 58 M80 52 L78 58" fill="none" stroke="${R}" stroke-width="2"/>
      </g>
      ${heart(94, 24, 0.2, R)}
      ${heart(108, 44, 0.12, PINK)}`),

    candle: svg(`
      <circle cx="60" cy="34" r="24" fill="${GOLD}" opacity=".25" stroke="none"/>
      <ellipse cx="60" cy="106" rx="32" ry="7" fill="${GOLD}"/>
      <rect x="44" y="52" width="32" height="54" rx="4" fill="${R}"/>
      <path d="M44 56 Q44 52 50 52 H70 Q76 52 76 56 V62 Q73 70 70 62 Q67 58 64 66 Q60 76 56 64 Q52 58 48 66 Q45 70 44 62 Z" fill="${R2}"/>
      <path d="M60 52 V44" fill="none"/>
      <path d="M60 16 C 70 30, 70 40, 60 45 C 50 40, 50 30, 60 16 Z" fill="${GOLD}"/>
      <path d="M60 27 C 65 34, 64 41, 60 42 C 56 41, 55 34, 60 27 Z" fill="${ORANGE}" stroke="none"/>
      <rect x="49" y="70" width="4" height="28" rx="2" fill="#fff" opacity=".45" stroke="none"/>`),

    bandage: svg(`
      ${heart(60, 60, 0.85, R)}
      <g transform="rotate(-35 60 58)">
        <rect x="22" y="47" width="76" height="22" rx="11" fill="#ffd7b5"/>
        <rect x="48" y="47" width="24" height="22" fill="#f3b996"/>
        <circle cx="54" cy="53" r="1.6" fill="#c98a66" stroke="none"/><circle cx="60" cy="53" r="1.6" fill="#c98a66" stroke="none"/><circle cx="66" cy="53" r="1.6" fill="#c98a66" stroke="none"/>
        <circle cx="54" cy="63" r="1.6" fill="#c98a66" stroke="none"/><circle cx="60" cy="63" r="1.6" fill="#c98a66" stroke="none"/><circle cx="66" cy="63" r="1.6" fill="#c98a66" stroke="none"/>
      </g>
      ${shine(34, 40, 7, 3, -40)}`),

    dice: svg(`
      <g transform="rotate(16 80 44)">
        <rect x="59" y="23" width="42" height="42" rx="8" fill="${R}"/>
        ${heart(70, 34, 0.09, W)}${heart(90, 54, 0.09, W)}
      </g>
      <g transform="rotate(-12 42 72)">
        <rect x="18" y="48" width="48" height="48" rx="9" fill="${W}"/>
        ${heart(30, 60, 0.1, R)}${heart(42, 72, 0.1, R)}${heart(54, 84, 0.1, R)}
      </g>
      ${sparkle(104, 92, 0.8, GOLD)}`),

    thermo: svg(`
      <path d="M78 34 H86 M78 46 H86 M78 58 H86 M78 70 H84" fill="none" stroke-width="3"/>
      <rect x="49" y="12" width="22" height="80" rx="11" fill="${W}"/>
      <rect x="55" y="38" width="10" height="56" rx="5" fill="${R}" stroke="none"/>
      <circle cx="60" cy="94" r="17" fill="${R}"/>
      <path d="M60 79 V90" stroke="${R}" stroke-width="10"/>
      ${shine(54, 90, 4, 6, 0)}
      <path d="M54 20 V36" stroke="#fff" stroke-width="3" opacity=".8"/>
      ${heart(28, 36, 0.2, R)}
      ${sparkle(26, 80, 0.9, ICE)}`),

    icefind: svg(`
      <g transform="rotate(-12 46 52)">
        <rect x="24" y="30" width="44" height="44" rx="8" fill="${ICE}"/>
        <rect x="31" y="37" width="30" height="30" rx="5" fill="#ecf9ff" stroke="none"/>
        <path d="M34 41 L44 41" stroke="#fff" stroke-width="3"/>
      </g>
      <path d="M90 90 L108 108" stroke="${D}" stroke-width="14"/>
      <path d="M90 90 L108 108" stroke="${R}" stroke-width="8"/>
      <circle cx="76" cy="76" r="22" fill="${W}" fill-opacity=".35" stroke-width="7" stroke="${D}"/>
      <circle cx="76" cy="76" r="22" fill="none" stroke="${R}" stroke-width="3.5"/>
      <path d="M64 68 Q68 60 76 59" fill="none" stroke="#fff" stroke-width="3"/>
      ${sparkle(100, 30, 0.9)}
      ${heart(22, 96, 0.14, PINK)}`),

    snowflake: svg(`
      <g fill="none" stroke="${D}" stroke-width="10">
        ${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a} 60 60)" d="M60 60 V14 M60 28 L50 20 M60 28 L70 20 M60 42 L51 35 M60 42 L69 35"/>`).join('')}
      </g>
      <g fill="none" stroke="${ICE}" stroke-width="5">
        ${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a} 60 60)" d="M60 60 V14 M60 28 L50 20 M60 28 L70 20 M60 42 L51 35 M60 42 L69 35"/>`).join('')}
      </g>
      <circle cx="60" cy="60" r="15" fill="${W}"/>
      ${heart(60, 60, 0.17, R)}`),

    oil: svg(`
      <rect x="49" y="12" width="22" height="16" rx="4" fill="${R}"/>
      <rect x="52" y="27" width="16" height="16" fill="${W}"/>
      <path d="M52 42 Q36 48 36 64 V96 Q36 106 46 106 H74 Q84 106 84 96 V64 Q84 48 68 42 Z" fill="${GOLD}"/>
      <rect x="42" y="62" width="36" height="28" rx="6" fill="${W}"/>
      ${heart(60, 76, 0.2, R)}
      <rect x="42" y="50" width="4" height="10" rx="2" fill="#fff" opacity=".7" stroke="none"/>
      <path d="M98 50 C 106 62, 106 70, 98 74 C 90 70, 90 62, 98 50 Z" fill="${GOLD}"/>
      ${shine(96, 66, 1.8, 3, 0)}
      ${sparkle(22, 30, 0.8, PINK)}`),

    bow: svg(`
      <path d="M56 62 C 40 40, 14 36, 12 52 C 10 68, 36 74, 56 64 Z" fill="${R}"/>
      <path d="M64 62 C 80 40, 106 36, 108 52 C 110 68, 84 74, 64 64 Z" fill="${R}"/>
      <path d="M54 66 C 46 80, 40 96, 34 108 L 46 104 L 52 112 C 56 96, 60 82, 60 70 Z" fill="${R2}"/>
      <path d="M66 66 C 74 80, 80 96, 86 108 L 74 104 L 68 112 C 64 96, 60 82, 60 70 Z" fill="${R2}"/>
      <rect x="50" y="52" width="20" height="20" rx="6" fill="${R2}"/>
      <path d="M22 50 Q30 44 40 48" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
      <path d="M80 48 Q90 44 98 50" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
      ${sparkle(100, 20, 0.8, GOLD)}`),

    key: svg(`
      ${heart(36, 46, 0.42, GOLD)}
      ${heart(36, 46, 0.18, R)}
      <path d="M52 58 L104 98" stroke="${D}" stroke-width="13"/>
      <path d="M52 58 L104 98" stroke="${GOLD}" stroke-width="7"/>
      <path d="M86 84 L80 94 M96 92 L90 102" stroke="${D}" stroke-width="10"/>
      <path d="M86 84 L80 94 M96 92 L90 102" stroke="${GOLD}" stroke-width="5"/>
      ${shine(26, 36, 4, 2, -40)}
      ${sparkle(96, 26, 0.9)}`),

    handsup: svg(`
      <path d="M14 70 C 10 56, 18 48, 30 50 C 50 44, 70 44, 90 50 C 102 48, 110 56, 106 70 C 110 84, 102 92, 90 90 C 70 96, 50 96, 30 90 C 18 92, 10 84, 14 70 Z" fill="${W}"/>
      <path d="M30 58 C 50 54, 70 54, 90 58" fill="none" stroke="#f1d6da" stroke-width="3"/>
      <circle cx="46" cy="40" r="14" fill="none" stroke="${D}" stroke-width="12"/>
      <circle cx="46" cy="40" r="14" fill="none" stroke="${R2}" stroke-width="7"/>
      <circle cx="74" cy="40" r="14" fill="none" stroke="${D}" stroke-width="12"/>
      <circle cx="74" cy="40" r="14" fill="none" stroke="${R2}" stroke-width="7"/>
      <path d="M58 32 H62" stroke="${D}" stroke-width="6"/>
      <path d="M58 32 H62" stroke="#d9dde3" stroke-width="2.5"/>
      ${heart(60, 76, 0.16, R)}
      ${sparkle(102, 22, 0.8, GOLD)}`),

    linked: svg(`
      ${heart(34, 62, 0.42, R)}
      ${heart(86, 62, 0.42, PINK)}
      <ellipse cx="54" cy="62" rx="7" ry="5" fill="none" stroke="${D}" stroke-width="7"/>
      <ellipse cx="54" cy="62" rx="7" ry="5" fill="none" stroke="#d9dde3" stroke-width="3"/>
      <ellipse cx="66" cy="62" rx="7" ry="5" fill="none" stroke="${D}" stroke-width="7"/>
      <ellipse cx="66" cy="62" rx="7" ry="5" fill="none" stroke="#d9dde3" stroke-width="3"/>
      ${shine(26, 54, 4, 2, -40)}
      ${shine(78, 54, 4, 2, -40)}
      ${sparkle(60, 26, 0.9, GOLD)}`),

    strawberry: svg(`
      <path d="M60 110 C 30 98, 20 68, 28 52 C 36 40, 50 42, 60 46 C 70 42, 84 40, 92 52 C 100 68, 90 98, 60 110 Z" fill="${R}"/>
      ${[[44, 62], [60, 58], [76, 62], [38, 78], [54, 76], [70, 76], [84, 78], [48, 92], [64, 92], [76, 92], [58, 102]]
        .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.8" ry="2.8" fill="${GOLD}" stroke="none"/>`).join('')}
      <path d="M60 48 L40 34 L54 36 L50 22 L60 32 L70 22 L66 36 L80 34 Z" fill="#46c46a"/>
      <path d="M60 32 Q62 20 70 14" fill="none" stroke-width="4"/>
      ${shine(40, 66, 4, 8, 20)}
      ${sparkle(100, 26, 0.8)}`),

    icepass: svg(`
      <g transform="rotate(10 60 60)">
        <rect x="40" y="40" width="40" height="40" rx="8" fill="${ICE}"/>
        <rect x="46" y="46" width="28" height="28" rx="5" fill="#ecf9ff" stroke="none"/>
        <path d="M49 50 L58 50" stroke="#fff" stroke-width="3"/>
      </g>
      <path d="M22 44 Q60 6 98 44" fill="none" stroke="${R}" stroke-width="5"/>
      <path d="M92 32 L100 46 L86 46 Z" fill="${R}" stroke-width="2.5"/>
      <path d="M98 78 Q60 116 22 78" fill="none" stroke="${R}" stroke-width="5"/>
      <path d="M28 90 L20 76 L34 76 Z" fill="${R}" stroke-width="2.5"/>
      ${heart(18, 22, 0.13, PINK)}${heart(102, 100, 0.13, PINK)}`),

    kisscount: svg(`
      <g transform="translate(36 40) rotate(-18) scale(.42) translate(-60 -66)">${lips(R2)}</g>
      <g transform="translate(78 64) rotate(12) scale(.42) translate(-60 -66)">${lips(R)}</g>
      <g transform="translate(40 90) rotate(-6) scale(.38) translate(-60 -66)">${lips(R2)}</g>
      <circle cx="92" cy="28" r="17" fill="${W}"/>
      <text x="92" y="35" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="${R}" stroke="none">5</text>
      ${sparkle(90, 100, 0.8, GOLD)}`),

    roulette: svg(`
      <circle cx="60" cy="62" r="46" fill="${GOLD}"/>
      <circle cx="60" cy="62" r="38" fill="${R}"/>
      ${[0, 2, 4, 6].map(i => {
        const a1 = (i * 45 - 90) * Math.PI / 180, a2 = ((i + 1) * 45 - 90) * Math.PI / 180;
        const x1 = (60 + 38 * Math.cos(a1)).toFixed(1), y1 = (62 + 38 * Math.sin(a1)).toFixed(1);
        const x2 = (60 + 38 * Math.cos(a2)).toFixed(1), y2 = (62 + 38 * Math.sin(a2)).toFixed(1);
        return `<path d="M60 62 L${x1} ${y1} A38 38 0 0 1 ${x2} ${y2} Z" fill="${W}" stroke-width="2"/>`;
      }).join('')}
      <circle cx="60" cy="62" r="11" fill="${GOLD}"/>
      ${heart(60, 62, 0.1, R)}
      <path d="M52 8 L68 8 L60 22 Z" fill="${R}"/>`),

    remote: svg(`
      <rect x="38" y="10" width="44" height="100" rx="16" fill="#3a1a20"/>
      <circle cx="60" cy="26" r="6" fill="${R}"/>
      <circle cx="60" cy="54" r="15" fill="${W}"/>
      <path d="M56 47 L67 54 L56 61 Z" fill="${R}" stroke-width="2"/>
      <rect x="47" y="78" width="10" height="8" rx="3" fill="${PINK}" stroke-width="2"/>
      <rect x="63" y="78" width="10" height="8" rx="3" fill="${PINK}" stroke-width="2"/>
      <rect x="47" y="92" width="10" height="8" rx="3" fill="${PINK}" stroke-width="2"/>
      <rect x="63" y="92" width="10" height="8" rx="3" fill="${PINK}" stroke-width="2"/>
      <path d="M44 22 V44" stroke="#fff" stroke-width="2.5" opacity=".4"/>
      ${heart(98, 30, 0.16, R)}
      <path d="M92 52 Q100 60 92 68 M98 46 Q110 60 98 74" fill="none" stroke="${GOLD}" stroke-width="3"/>`),

    crown: svg(`
      <path d="M16 86 L22 36 L44 60 L60 26 L76 60 L98 36 L104 86 Z" fill="${GOLD}"/>
      <rect x="14" y="84" width="92" height="16" rx="5" fill="#f2a93b"/>
      <circle cx="22" cy="34" r="6" fill="${PINK}"/>
      <circle cx="60" cy="24" r="6" fill="${PINK}"/>
      <circle cx="98" cy="34" r="6" fill="${PINK}"/>
      ${heart(60, 66, 0.2, R)}
      <circle cx="34" cy="92" r="3" fill="${R}" stroke-width="2"/><circle cx="86" cy="92" r="3" fill="${R}" stroke-width="2"/>
      <path d="M30 76 L34 50" stroke="#fff" stroke-width="3" opacity=".7"/>`),

    bottle: svg(`
      <path d="M14 74 A48 48 0 0 1 28 28" fill="none" stroke="${GOLD}" stroke-width="3.5" stroke-dasharray="6 6"/>
      <path d="M106 46 A48 48 0 0 1 92 92" fill="none" stroke="${GOLD}" stroke-width="3.5" stroke-dasharray="6 6"/>
      <g transform="rotate(-35 60 60)">
        <rect x="54" y="10" width="12" height="28" rx="3" fill="${R2}"/>
        <rect x="52" y="8" width="16" height="7" rx="2" fill="${D}"/>
        <path d="M54 36 Q42 44 42 58 V100 Q42 110 52 110 H68 Q78 110 78 100 V58 Q78 44 66 36 Z" fill="${R2}"/>
        <rect x="46" y="66" width="28" height="22" rx="5" fill="${W}"/>
        ${heart(60, 77, 0.15, R)}
        <path d="M48 52 V62" stroke="#fff" stroke-width="3" opacity=".7"/>
      </g>`),

    flame: svg(`
      <path d="M60 112 C 26 108, 18 78, 32 58 C 36 70, 44 72, 44 64 C 42 46, 52 28, 66 14 C 64 36, 84 44, 84 70 C 90 64, 90 56, 88 50 C 102 66, 98 108, 60 112 Z" fill="${R}"/>
      <path d="M60 104 C 42 102, 38 86, 46 74 C 50 82, 56 82, 56 76 C 56 64, 62 56, 70 50 C 70 64, 80 70, 78 84 C 78 96, 70 104, 60 104 Z" fill="${ORANGE}" stroke-width="2.5"/>
      <path d="M60 98 C 52 97, 50 89, 54 83 C 58 87, 62 84, 62 79 C 68 84, 68 97, 60 98 Z" fill="${GOLD}" stroke="none"/>
      ${heart(60, 90, 0.1, R, 'stroke="none"')}
      ${sparkle(22, 30, 0.8, GOLD)}${sparkle(100, 26, 0.6, GOLD)}`),

    hourglass: svg(`
      <rect x="26" y="10" width="68" height="12" rx="4" fill="${R}"/>
      <rect x="26" y="98" width="68" height="12" rx="4" fill="${R}"/>
      <path d="M34 22 H86 C 86 44, 66 52, 66 60 C 66 68, 86 76, 86 98 H34 C 34 76, 54 68, 54 60 C 54 52, 34 44, 34 22 Z" fill="${W}" fill-opacity=".9"/>
      <path d="M42 34 H78 C 74 44, 64 50, 60 56 C 56 50, 46 44, 42 34 Z" fill="${PINK}" stroke="none"/>
      <path d="M60 58 V84" stroke="${PINK}" stroke-width="2"/>
      <path d="M38 96 C 44 84, 54 82, 60 82 C 66 82, 76 84, 82 96 Z" fill="${PINK}" stroke="none"/>
      ${heart(60, 90, 0.12, R, 'stroke="none"')}
      <path d="M40 28 C 42 38, 46 44, 50 48" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
      <text x="100" y="54" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${R}" stroke="none">?</text>`),

    megaphone: svg(`
      <path d="M22 50 L70 26 V94 L22 70 Z" fill="${R}"/>
      <rect x="12" y="48" width="14" height="24" rx="4" fill="${R2}"/>
      <path d="M34 74 L40 100 H52 L46 78" fill="${D}"/>
      <ellipse cx="70" cy="60" rx="8" ry="34" fill="${W}"/>
      <path d="M86 44 Q94 60 86 76 M96 36 Q108 60 96 84" fill="none" stroke="${GOLD}" stroke-width="4"/>
      ${heart(48, 58, 0.14, W, 'stroke="none"')}
      <path d="M30 54 L60 38" stroke="#fff" stroke-width="3" opacity=".6"/>`),

    swap: svg(`
      <path d="M26 54 A36 36 0 0 1 88 34" fill="none" stroke="${D}" stroke-width="13"/>
      <path d="M26 54 A36 36 0 0 1 88 34" fill="none" stroke="${R}" stroke-width="7"/>
      <path d="M78 22 L98 32 L84 48 Z" fill="${R}"/>
      <path d="M94 66 A36 36 0 0 1 32 86" fill="none" stroke="${D}" stroke-width="13"/>
      <path d="M94 66 A36 36 0 0 1 32 86" fill="none" stroke="${PINK}" stroke-width="7"/>
      <path d="M42 98 L22 88 L36 72 Z" fill="${PINK}"/>
      <path d="M64 40 L48 64 H60 L54 82 L74 56 H62 Z" fill="${GOLD}"/>`),

    trophy: svg(`
      <path d="M36 20 H84 V48 C 84 64, 74 74, 60 74 C 46 74, 36 64, 36 48 Z" fill="${GOLD}"/>
      <path d="M36 28 H22 C 20 46, 28 56, 40 58" fill="none" stroke-width="6" stroke="${D}"/>
      <path d="M36 28 H22 C 20 46, 28 56, 40 58" fill="none" stroke-width="2.5" stroke="${GOLD}"/>
      <path d="M84 28 H98 C 100 46, 92 56, 80 58" fill="none" stroke-width="6" stroke="${D}"/>
      <path d="M84 28 H98 C 100 46, 92 56, 80 58" fill="none" stroke-width="2.5" stroke="${GOLD}"/>
      <rect x="54" y="74" width="12" height="14" fill="#f2a93b"/>
      <rect x="38" y="88" width="44" height="18" rx="4" fill="${R}"/>
      ${heart(60, 44, 0.2, R)}
      <path d="M44 26 V46" stroke="#fff" stroke-width="3" opacity=".7"/>
      ${sparkle(102, 92, 0.8)}`),

    paddle: svg(`
      <g transform="rotate(-30 60 60)">
        <rect x="53" y="70" width="14" height="42" rx="6" fill="#3a1a20"/>
        <rect x="40" y="10" width="40" height="66" rx="18" fill="${R}"/>
        ${heart(60, 40, 0.2, D, 'stroke="none"')}
        <path d="M48 22 V50" stroke="#fff" stroke-width="3" opacity=".6"/>
      </g>
      <path d="M92 70 L102 64 M94 82 L106 82 M90 94 L100 102" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`),

    plume: svg(`
      <path d="M30 104 C 40 70, 62 36, 100 14 C 100 50, 76 84, 30 104 Z" fill="${PINK}"/>
      <path d="M30 104 C 50 80, 70 52, 96 20" fill="none" stroke="${W}" stroke-width="3"/>
      <path d="M50 76 L44 66 M60 64 L56 52 M72 50 L70 38 M58 82 L68 82 M70 70 L80 68 M82 54 L90 50" fill="none" stroke="${R}" stroke-width="2"/>
      <path d="M30 104 L22 112" stroke-width="4"/>
      ${sparkle(26, 32, 0.9)}${heart(96, 92, 0.15, R)}`),

    puppet: svg(`
      <rect x="22" y="14" width="76" height="12" rx="5" fill="${R}"/>
      <rect x="54" y="6" width="12" height="32" rx="5" fill="${R}"/>
      <path d="M30 26 L42 74 M90 26 L78 74 M60 38 L60 56" fill="none" stroke="${D}" stroke-width="2" stroke-dasharray="3 3"/>
      ${heart(60, 80, 0.42, R2)}
      <circle cx="42" cy="76" r="4" fill="${W}"/><circle cx="78" cy="76" r="4" fill="${W}"/>
      ${shine(50, 72, 4, 2, -40)}`),

    vibe: svg(`
      <path d="M24 44 Q16 60 24 76 M14 36 Q2 60 14 84" fill="none" stroke="${GOLD}" stroke-width="4"/>
      <path d="M96 44 Q104 60 96 76 M106 36 Q118 60 106 84" fill="none" stroke="${GOLD}" stroke-width="4"/>
      ${heart(60, 62, 0.58, R)}
      <path d="M38 62 L46 54 L54 70 L62 50 L70 70 L78 58 L84 62" fill="none" stroke="${W}" stroke-width="4"/>
      ${shine(42, 46, 5, 2.5, -35)}`),

    broken: svg(`
      <path d="M60 96 C 20 70, 12 46, 28 32 C 40 22, 55 27, 60 40 L 53 52 L 64 62 L 55 74 L 62 84 Z" fill="${R}"/>
      <g transform="translate(7 3) rotate(9 60 60)">
        <path d="M60 40 C 65 27, 80 22, 92 32 C 108 46, 100 70, 60 96 L 62 84 L 55 74 L 64 62 L 53 52 Z" fill="${R}"/>
      </g>
      ${shine(32, 42, 6, 3, -40)}
      ${sparkle(102, 100, 0.8, GOLD)}`)
  };

  window.ART = ART;
  window.HEART_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.6.8-1.4 2.3-2.6 4.4-2.6 3.6 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z"/></svg>';
})();
