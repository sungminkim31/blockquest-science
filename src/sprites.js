// 1930s Rubber-Hose Cartoon SVG Sprites for Cuphead, Mugman, and Inkwell Bosses

export function renderHeroSVG(shotColor = '#38bdf8', charmColor = '#ef4444', isMugman = false) {
  const accent = isMugman ? '#2563eb' : '#dc2626';
  const accentLight = isMugman ? '#60a5fa' : '#f87171';
  const noseColor = isMugman ? '#2563eb' : '#ef4444';
  const noseRx = isMugman ? 4.5 : 3.2;

  const straw = isMugman
    ? `<!-- Mugman straight blue-striped straw -->
       <rect x="29" y="4" width="6" height="14" rx="2" fill="#fff" stroke="#111" stroke-width="2.2" />
       <line x1="29" y1="8" x2="35" y2="6" stroke="${accent}" stroke-width="2.5" />
       <line x1="29" y1="13" x2="35" y2="11" stroke="${accent}" stroke-width="2.5" />`
    : `<!-- Cuphead bendy red-striped straw -->
       <path d="M 30 18 L 28 8 L 20 5" fill="none" stroke="#111" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
       <path d="M 30 18 L 28 8 L 20 5" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" />
       <path d="M 29 14 L 28 11 M 26 7 L 23 6" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round" />`;

  return `
    <svg viewBox="0 0 80 80" width="100%" height="100%">
      <!-- Ground Shadow -->
      <ellipse cx="38" cy="74" rx="22" ry="4.5" fill="rgba(0,0,0,0.35)" />

      <!-- Rubber-hose Legs -->
      <path d="M 30 58 Q 27 65 29 70" fill="none" stroke="#111" stroke-width="4.5" stroke-linecap="round" />
      <path d="M 43 58 Q 46 65 45 70" fill="none" stroke="#111" stroke-width="4.5" stroke-linecap="round" />
      <!-- Vintage Brown Shoes -->
      <ellipse cx="27" cy="71" rx="7" ry="4" fill="#92400e" stroke="#111" stroke-width="2.2" />
      <ellipse cx="47" cy="71" rx="7" ry="4" fill="#92400e" stroke="#111" stroke-width="2.2" />

      <!-- Black Cartoon Torso -->
      <rect x="27" y="42" width="20" height="12" rx="5" fill="#18181b" stroke="#111" stroke-width="2.2" />
      <!-- Shorts (Red for Cuphead, Blue for Mugman) -->
      <path d="M 25 50 L 49 50 L 47 61 L 39 61 L 37 56 L 35 61 L 27 61 Z" fill="${accent}" stroke="#111" stroke-width="2.2" stroke-linejoin="round" />
      <!-- Charm Glow Badge on Belt -->
      <circle cx="37" cy="52" r="3" fill="${charmColor}" stroke="#111" stroke-width="1.5" />

      <!-- Back Arm -->
      <path d="M 28 45 Q 17 47 18 54" fill="none" stroke="#111" stroke-width="4.2" stroke-linecap="round" />
      <circle cx="18" cy="55" r="4.5" fill="#fff" stroke="#111" stroke-width="2" />

      <!-- Front Finger-Gun Arm -->
      <path d="M 45 45 Q 54 45 60 41" fill="none" stroke="#111" stroke-width="4.5" stroke-linecap="round" />
      <!-- White Glove Pointing -->
      <ellipse cx="62" cy="40" rx="6" ry="4.5" fill="#fff" stroke="#111" stroke-width="2" />
      <rect x="65" y="38" width="6" height="3.2" rx="1.5" fill="#fff" stroke="#111" stroke-width="1.8" />
      <!-- Glowing Shot Energy Spark at Fingertip -->
      <circle cx="74" cy="39.5" r="4.5" fill="${shotColor}" opacity="0.9" />
      <circle cx="74" cy="39.5" r="2.2" fill="#fff" />

      <!-- Cup Handle -->
      <path d="M 22 25 C 12 25, 12 39, 23 39" fill="none" stroke="#111" stroke-width="6.5" stroke-linecap="round" />
      <path d="M 22 25 C 14 25, 14 39, 23 39" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" />

      <!-- Straw -->
      ${straw}

      <!-- Cup Head -->
      <path d="M 20 18 L 54 18 L 51 39 C 50 44, 24 44, 23 39 Z" fill="#fff" stroke="#111" stroke-width="2.6" stroke-linejoin="round" />
      <!-- Cup Rim / Liquid Top -->
      <ellipse cx="37" cy="18" rx="17" ry="4.2" fill="#e2e8f0" stroke="#111" stroke-width="2.4" />
      <ellipse cx="37" cy="18.5" rx="13" ry="2.2" fill="${accentLight}" opacity="0.55" />

      <!-- Giant Pie-Cut Cartoon Eyes -->
      <ellipse cx="34" cy="29" rx="6.5" ry="7.8" fill="#fff" stroke="#111" stroke-width="2" />
      <ellipse cx="45" cy="29" rx="6.2" ry="7.6" fill="#fff" stroke="#111" stroke-width="2" />
      <!-- Pupils with classic pie-cut notch -->
      <path d="M 36 29 m -3 0 a 3 4 0 1 0 6 0 a 3 4 0 1 0 -6 0" fill="#111" />
      <polygon points="36,29 39.5,26.5 39.5,31" fill="#fff" />
      <path d="M 46.5 29 m -3 0 a 3 4 0 1 0 6 0 a 3 4 0 1 0 -6 0" fill="#111" />
      <polygon points="46.5,29 50,26.5 50,31" fill="#fff" />

      <!-- Nose -->
      <ellipse cx="41" cy="34.5" rx="${noseRx}" ry="2.7" fill="${noseColor}" stroke="#111" stroke-width="1.8" />

      <!-- Big Cartoon Grin -->
      <path d="M 31 37 Q 39 43 48 37" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round" />
    </svg>
  `;
}

export function renderMonsterSVG(monster) {
  const c = monster.colors || {};
  const primary = c.primary || '#22c55e';
  const secondary = c.secondary || '#15803d';
  const accent = c.accent || '#facc15';
  const eye = c.eye || '#111';
  const isBoss = !!monster.isBoss;

  const bossHalo = isBoss
    ? `<ellipse cx="40" cy="40" rx="35" ry="35" fill="none" stroke="#facc15" stroke-width="2" stroke-dasharray="6 4" opacity="0.55" />`
    : '';

  const wrap = (inner) => `
    <svg viewBox="0 0 80 80" width="100%" height="100%">
      ${bossHalo}
      <ellipse cx="40" cy="74" rx="26" ry="4.5" fill="rgba(0,0,0,0.35)" />
      ${inner}
    </svg>
  `;

  switch (monster.shape) {
    // WORLD 1: THE ROOT PACK + CAGNEY CARNATION
    case 'potato': // Sal Spudder
      return wrap(`
        <path d="M 18 68 C 12 48, 16 20, 40 16 C 64 20, 68 48, 62 68 Z" fill="${primary}" stroke="#111" stroke-width="2.8" />
        <ellipse cx="28" cy="26" rx="4" ry="2.5" fill="${secondary}" />
        <ellipse cx="53" cy="54" rx="4.5" ry="3" fill="${secondary}" />
        <!-- Angry cartoon eyes -->
        <ellipse cx="32" cy="38" rx="6" ry="7" fill="#fff" stroke="#111" stroke-width="2" />
        <ellipse cx="48" cy="38" rx="6" ry="7" fill="#fff" stroke="#111" stroke-width="2" />
        <circle cx="31" cy="39" r="3" fill="${eye}" />
        <circle cx="47" cy="39" r="3" fill="${eye}" />
        <path d="M 24 30 L 38 34 M 56 30 L 42 34" stroke="#111" stroke-width="3" stroke-linecap="round" />
        <!-- Big Nose & Spit Mouth -->
        <ellipse cx="40" cy="46" rx="6" ry="4" fill="${accent}" stroke="#111" stroke-width="2" />
        <ellipse cx="40" cy="57" rx="9" ry="6" fill="#7f1d1d" stroke="#111" stroke-width="2.2" />
      `);

    case 'onion': // Ollie Bulb
      return wrap(`
        <!-- Green Onion Sprouts -->
        <path d="M 38 18 Q 30 6 24 10 M 40 18 Q 40 4 42 6 M 42 18 Q 52 6 56 12" fill="none" stroke="#22c55e" stroke-width="4.5" stroke-linecap="round" />
        <!-- Round Onion Body -->
        <ellipse cx="40" cy="46" rx="25" ry="24" fill="${primary}" stroke="#111" stroke-width="2.8" />
        <ellipse cx="40" cy="46" rx="18" ry="22" fill="${secondary}" opacity="0.45" />
        <!-- Big Teary Eyes -->
        <ellipse cx="31" cy="42" rx="7" ry="8" fill="#fff" stroke="#111" stroke-width="2" />
        <ellipse cx="49" cy="42" rx="7" ry="8" fill="#fff" stroke="#111" stroke-width="2" />
        <circle cx="31" cy="43" r="3.2" fill="#111" />
        <circle cx="49" cy="43" r="3.2" fill="#111" />
        <!-- Tears -->
        <ellipse cx="22" cy="50" rx="3" ry="5" fill="#38bdf8" stroke="#111" stroke-width="1.5" />
        <ellipse cx="58" cy="50" rx="3" ry="5" fill="#38bdf8" stroke="#111" stroke-width="1.5" />
        <!-- Wobbly Sad Mouth -->
        <path d="M 30 57 Q 40 50 50 57" fill="none" stroke="#111" stroke-width="2.8" stroke-linecap="round" />
      `);

    case 'carrot': // Chauncey Chantenay
      return wrap(`
        <!-- Leafy Hair -->
        <path d="M 36 18 L 24 6 L 34 12 L 40 4 L 46 12 L 56 6 L 44 18 Z" fill="#16a34a" stroke="#111" stroke-width="2.2" stroke-linejoin="round" />
        <!-- Carrot Body -->
        <path d="M 20 20 Q 40 14 60 20 L 44 70 Q 40 74 36 70 Z" fill="${primary}" stroke="#111" stroke-width="2.8" />
        <!-- Psychic Third Eye on Forehead -->
        <ellipse cx="40" cy="27" rx="6" ry="4" fill="#fde047" stroke="#111" stroke-width="2" />
        <circle cx="40" cy="27" r="2.2" fill="#dc2626" />
        <!-- Eyes -->
        <ellipse cx="32" cy="39" rx="5.5" ry="6.5" fill="#fff" stroke="#111" stroke-width="2" />
        <ellipse cx="48" cy="39" rx="5.5" ry="6.5" fill="#fff" stroke="#111" stroke-width="2" />
        <circle cx="32" cy="40" r="2.8" fill="#111" />
        <circle cx="48" cy="40" r="2.8" fill="#111" />
        <!-- Grin -->
        <path d="M 30 51 Q 40 57 50 51" fill="none" stroke="#111" stroke-width="2.6" stroke-linecap="round" />
      `);

    case 'flower': // Cagney Carnation (Boss)
      return wrap(`
        <!-- Stem & Leaf Arms -->
        <path d="M 40 48 Q 36 60 40 72" fill="none" stroke="#15803d" stroke-width="7" stroke-linecap="round" />
        <path d="M 38 58 Q 20 52 16 44" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round" />
        <path d="M 42 58 Q 60 52 64 44" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round" />
        <circle cx="15" cy="43" r="5" fill="#fff" stroke="#111" stroke-width="2" />
        <circle cx="65" cy="43" r="5" fill="#fff" stroke="#111" stroke-width="2" />
        <!-- Giant Orange/Yellow Petals -->
        <g fill="${primary}" stroke="#111" stroke-width="2.2">
          <ellipse cx="40" cy="14" rx="8" ry="11" />
          <ellipse cx="56" cy="20" rx="9" ry="8" transform="rotate(35 56 20)" />
          <ellipse cx="62" cy="34" rx="10" ry="7" />
          <ellipse cx="54" cy="47" rx="9" ry="7" transform="rotate(-30 54 47)" />
          <ellipse cx="26" cy="47" rx="9" ry="7" transform="rotate(30 26 47)" />
          <ellipse cx="18" cy="34" rx="10" ry="7" />
          <ellipse cx="24" cy="20" rx="9" ry="8" transform="rotate(-35 24 20)" />
        </g>
        <!-- Flower Face -->
        <circle cx="40" cy="32" r="16" fill="${accent}" stroke="#111" stroke-width="2.5" />
        <ellipse cx="34" cy="29" rx="4.5" ry="6" fill="#fff" stroke="#111" stroke-width="1.8" />
        <ellipse cx="46" cy="29" rx="4.5" ry="6" fill="#fff" stroke="#111" stroke-width="1.8" />
        <circle cx="34" cy="30" r="2.2" fill="#111" />
        <circle cx="46" cy="30" r="2.2" fill="#111" />
        <!-- Wild Tooth Grin -->
        <path d="M 29 37 Q 40 46 51 37 Z" fill="#fff" stroke="#111" stroke-width="2" />
        <line x1="35" y1="38" x2="35" y2="42" stroke="#111" stroke-width="1.5" />
        <line x1="40" y1="38" x2="40" y2="43" stroke="#111" stroke-width="1.5" />
        <line x1="45" y1="38" x2="45" y2="42" stroke="#111" stroke-width="1.5" />
      `);

    // WORLD 2: GOOPY, RIBBY, CROAKS, GRIM MATCHSTICK
    case 'slime_blob': // Goopy Le Grande
      return wrap(`
        <path d="M 14 66 C 12 32, 22 16, 40 16 C 58 16, 68 32, 66 66 Q 40 72 14 66 Z" fill="${primary}" stroke="#111" stroke-width="2.8" />
        <ellipse cx="30" cy="26" rx="8" ry="4" fill="#bae6fd" opacity="0.65" />
        <!-- Eyes + Eyebrows -->
        <ellipse cx="31" cy="38" rx="6.5" ry="7.5" fill="#fff" stroke="#111" stroke-width="2" />
        <ellipse cx="49" cy="38" rx="6.5" ry="7.5" fill="#fff" stroke="#111" stroke-width="2" />
        <circle cx="30" cy="39" r="3" fill="#111" />
        <circle cx="48" cy="39" r="3" fill="#111" />
        <path d="M 22 29 Q 31 25 38 31 M 58 29 Q 49 25 42 31" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" />
        <!-- Red Nose & Big Smile -->
        <ellipse cx="40" cy="46" rx="5.5" ry="3.8" fill="${accent}" stroke="#111" stroke-width="2" />
        <path d="M 26 53 Q 40 64 54 53 Z" fill="#fff" stroke="#111" stroke-width="2.2" />
      `);

    case 'frog_boxer': // Ribby & Croaks
      return wrap(`
        <!-- Legs -->
        <rect x="26" y="56" width="8" height="14" rx="3" fill="${secondary}" stroke="#111" stroke-width="2.2" />
        <rect x="46" y="56" width="8" height="14" rx="3" fill="${secondary}" stroke="#111" stroke-width="2.2" />
        <!-- Torso + Shorts -->
        <ellipse cx="40" cy="44" rx="18" ry="18" fill="${primary}" stroke="#111" stroke-width="2.6" />
        <ellipse cx="40" cy="46" rx="11" ry="11" fill="#fef08a" />
        <rect x="24" y="52" width="32" height="10" rx="3" fill="${accent}" stroke="#111" stroke-width="2.2" />
        <!-- Big Frog Eyes on Top -->
        <circle cx="30" cy="24" r="8" fill="${primary}" stroke="#111" stroke-width="2.4" />
        <circle cx="50" cy="24" r="8" fill="${primary}" stroke="#111" stroke-width="2.4" />
        <circle cx="30" cy="24" r="5" fill="#fff" stroke="#111" stroke-width="1.8" />
        <circle cx="50" cy="24" r="5" fill="#fff" stroke="#111" stroke-width="1.8" />
        <circle cx="29" cy="24" r="2.4" fill="#111" />
        <circle cx="49" cy="24" r="2.4" fill="#111" />
        <!-- Boxing Gloves -->
        <circle cx="15" cy="42" r="8" fill="#dc2626" stroke="#111" stroke-width="2.4" />
        <circle cx="65" cy="42" r="8" fill="#dc2626" stroke="#111" stroke-width="2.4" />
        <!-- Wide Frog Mouth -->
        <path d="M 27 36 Q 40 42 53 36" fill="none" stroke="#111" stroke-width="2.6" stroke-linecap="round" />
      `);

    case 'dragon': // Grim Matchstick (Boss)
      return wrap(`
        <!-- Bat-like Dragon Wings -->
        <path d="M 38 36 L 68 18 L 64 42 L 50 44 Z" fill="${secondary}" stroke="#111" stroke-width="2.4" stroke-linejoin="round" />
        <!-- Long Green Dragon Body -->
        <path d="M 24 68 C 20 48, 28 32, 42 32 C 56 32, 58 50, 52 68 Z" fill="${primary}" stroke="#111" stroke-width="2.6" />
        <ellipse cx="38" cy="52" rx="9" ry="14" fill="#fde047" stroke="#111" stroke-width="1.8" />
        <!-- Dragon Head & Snout -->
        <ellipse cx="34" cy="24" rx="16" ry="12" fill="${primary}" stroke="#111" stroke-width="2.6" />
        <ellipse cx="20" cy="26" rx="10" ry="7" fill="${primary}" stroke="#111" stroke-width="2.4" />
        <!-- Horns -->
        <polygon points="36,13 42,4 44,14" fill="#fef08a" stroke="#111" stroke-width="2" />
        <polygon points="44,15 52,8 50,18" fill="#fef08a" stroke="#111" stroke-width="2" />
        <!-- Eyes -->
        <ellipse cx="31" cy="21" rx="4.5" ry="5.5" fill="#fff" stroke="#111" stroke-width="1.8" />
        <circle cx="30" cy="22" r="2.2" fill="#111" />
        <!-- Flame Breath! -->
        <path d="M 10 26 Q 2 22 6 30 Q 1 34 11 32 Z" fill="#f97316" stroke="#dc2626" stroke-width="1.5" />
      `);

    // WORLD 3: WALLY WARBLES, BEPPI, DJIMMI, CALA MARIA
    case 'bird_house': // Wally Warbles
      return wrap(`
        <!-- Wooden Birdhouse Shell -->
        <polygon points="40,10 66,28 60,64 20,64 14,28" fill="#b45309" stroke="#111" stroke-width="2.6" stroke-linejoin="round" />
        <polygon points="40,6 70,28 64,32 40,14 16,32 10,28" fill="#78350f" stroke="#111" stroke-width="2.4" />
        <!-- Bird Head Popping Out -->
        <circle cx="40" cy="40" r="14" fill="${primary}" stroke="#111" stroke-width="2.4" />
        <polygon points="40,22 34,29 46,29" fill="#ef4444" stroke="#111" stroke-width="1.8" />
        <ellipse cx="35" cy="38" rx="4.5" ry="5.5" fill="#fff" stroke="#111" stroke-width="1.8" />
        <ellipse cx="45" cy="38" rx="4.5" ry="5.5" fill="#fff" stroke="#111" stroke-width="1.8" />
        <circle cx="35" cy="39" r="2.2" fill="#111" />
        <circle cx="45" cy="39" r="2.2" fill="#111" />
        <!-- Yellow Beak -->
        <polygon points="32,45 48,45 40,55" fill="#facc15" stroke="#111" stroke-width="2" />
      `);

    case 'clown': // Beppi the Clown
      return wrap(`
        <!-- Clown Collar -->
        <polygon points="22,50 40,66 58,50 48,46 40,54 32,46" fill="#fef08a" stroke="#111" stroke-width="2.2" />
        <!-- Clown Body -->
        <ellipse cx="40" cy="60" rx="16" ry="12" fill="${primary}" stroke="#111" stroke-width="2.4" />
        <!-- Clown Head -->
        <circle cx="40" cy="34" r="17" fill="#fff" stroke="#111" stroke-width="2.6" />
        <!-- Red/Blue Party Hat -->
        <polygon points="26,22 40,4 54,22" fill="${secondary}" stroke="#111" stroke-width="2.4" />
        <circle cx="40" cy="5" r="4" fill="#facc15" stroke="#111" stroke-width="1.8" />
        <!-- Eyes -->
        <ellipse cx="33" cy="31" rx="4.5" ry="5.5" fill="#fff" stroke="#111" stroke-width="1.8" />
        <ellipse cx="47" cy="31" rx="4.5" ry="5.5" fill="#fff" stroke="#111" stroke-width="1.8" />
        <circle cx="33" cy="32" r="2.2" fill="#111" />
        <circle cx="47" cy="32" r="2.2" fill="#111" />
        <!-- Giant Red Nose -->
        <circle cx="40" cy="37" r="5" fill="#ef4444" stroke="#111" stroke-width="2" />
        <path d="M 30 43 Q 40 50 50 43" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" />
      `);

    case 'genie': // Djimmi the Great
      return wrap(`
        <!-- Magical Smoke Tail -->
        <path d="M 40 72 Q 26 62 34 52 Q 46 46 40 72 Z" fill="#a855f7" stroke="#111" stroke-width="2.2" />
        <!-- Muscular Genie Torso -->
        <path d="M 20 38 L 60 38 L 52 56 L 28 56 Z" fill="${primary}" stroke="#111" stroke-width="2.6" stroke-linejoin="round" />
        <!-- Head -->
        <circle cx="40" cy="28" r="13" fill="${primary}" stroke="#111" stroke-width="2.4" />
        <!-- Giant White Turban + Gem -->
        <ellipse cx="40" cy="15" rx="18" ry="10" fill="#f8fafc" stroke="#111" stroke-width="2.4" />
        <circle cx="40" cy="16" r="4.5" fill="#ef4444" stroke="#facc15" stroke-width="2" />
        <!-- Eyes & Goatee -->
        <ellipse cx="35" cy="27" rx="3.8" ry="4.5" fill="#fff" stroke="#111" stroke-width="1.6" />
        <ellipse cx="45" cy="27" rx="3.8" ry="4.5" fill="#fff" stroke="#111" stroke-width="1.6" />
        <circle cx="35" cy="27" r="1.8" fill="#111" />
        <circle cx="45" cy="27" r="1.8" fill="#111" />
        <polygon points="36,37 44,37 40,45" fill="#111" />
      `);

    case 'sea_monster': // Cala Maria (Boss)
      return wrap(`
        <!-- Octopus Hair Tentacles -->
        <path d="M 22 24 C 10 16, 8 34, 16 42 M 58 24 C 70 16, 72 34, 64 42" fill="none" stroke="${secondary}" stroke-width="8" stroke-linecap="round" />
        <ellipse cx="40" cy="18" rx="18" ry="12" fill="${secondary}" stroke="#111" stroke-width="2.4" />
        <!-- Sea Queen Body & Tail -->
        <path d="M 24 44 L 56 44 L 62 68 Q 40 74 18 68 Z" fill="#0d9488" stroke="#111" stroke-width="2.6" />
        <!-- Face -->
        <circle cx="40" cy="34" r="15" fill="${primary}" stroke="#111" stroke-width="2.5" />
        <ellipse cx="34" cy="32" rx="4.5" ry="5.5" fill="#fff" stroke="#111" stroke-width="1.8" />
        <ellipse cx="46" cy="32" rx="4.5" ry="5.5" fill="#fff" stroke="#111" stroke-width="1.8" />
        <circle cx="34" cy="33" r="2.2" fill="#111" />
        <circle cx="46" cy="33" r="2.2" fill="#111" />
        <path d="M 32 41 Q 40 46 48 41" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round" />
      `);

    // WORLD 4: HILDA BERG, WERNER WERMAN, DR. KAHL'S ROBOT, PHANTOM EXPRESS
    case 'zeppelin': // Hilda Berg
      return wrap(`
        <!-- Blimp Fins -->
        <polygon points="58,28 72,18 68,38" fill="${secondary}" stroke="#111" stroke-width="2.2" />
        <polygon points="58,48 72,58 68,40" fill="${secondary}" stroke="#111" stroke-width="2.2" />
        <!-- Blimp Body -->
        <ellipse cx="38" cy="38" rx="28" ry="19" fill="${primary}" stroke="#111" stroke-width="2.8" />
        <path d="M 14 38 Q 38 30 62 38" fill="none" stroke="${accent}" stroke-width="4" />
        <!-- Nose Propeller -->
        <rect x="6" y="34" width="6" height="8" rx="2" fill="#facc15" stroke="#111" stroke-width="2" />
        <line x1="7" y1="22" x2="7" y2="54" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round" />
        <!-- Cartoon Face on Blimp -->
        <ellipse cx="26" cy="34" rx="5" ry="6" fill="#fff" stroke="#111" stroke-width="1.8" />
        <ellipse cx="38" cy="34" rx="5" ry="6" fill="#fff" stroke="#111" stroke-width="1.8" />
        <circle cx="25" cy="35" r="2.3" fill="#111" />
        <circle cx="37" cy="35" r="2.3" fill="#111" />
        <path d="M 22 44 Q 32 51 42 44" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round" />
      `);

    case 'rat_tank': // Werner Werman
      return wrap(`
        <!-- Mouse Pilot Popping Out Top -->
        <circle cx="30" cy="20" r="7" fill="#9ca3af" stroke="#111" stroke-width="2" />
        <circle cx="50" cy="20" r="7" fill="#9ca3af" stroke="#111" stroke-width="2" />
        <circle cx="40" cy="26" r="11" fill="#d1d5db" stroke="#111" stroke-width="2.2" />
        <!-- Pilot Goggles -->
        <rect x="30" y="21" width="9" height="6" rx="2" fill="#38bdf8" stroke="#111" stroke-width="1.8" />
        <rect x="41" y="21" width="9" height="6" rx="2" fill="#38bdf8" stroke="#111" stroke-width="1.8" />
        <!-- Tin Can Tank Body -->
        <rect x="16" y="34" width="48" height="28" rx="6" fill="${primary}" stroke="#111" stroke-width="2.8" />
        <rect x="20" y="40" width="40" height="12" fill="${accent}" stroke="#111" stroke-width="1.8" />
        <!-- Cannon Barrel -->
        <rect x="4" y="42" width="14" height="8" rx="2" fill="#475569" stroke="#111" stroke-width="2.2" />
        <!-- Tank Wheels -->
        <circle cx="24" cy="64" r="7" fill="#334155" stroke="#111" stroke-width="2.4" />
        <circle cx="40" cy="64" r="7" fill="#334155" stroke="#111" stroke-width="2.4" />
        <circle cx="56" cy="64" r="7" fill="#334155" stroke="#111" stroke-width="2.4" />
      `);

    case 'giant_robot': // Dr. Kahl's Robot
      return wrap(`
        <!-- Antenna -->
        <line x1="40" y1="4" x2="40" y2="14" stroke="#111" stroke-width="3" />
        <circle cx="40" cy="5" r="4" fill="#ef4444" stroke="#111" stroke-width="1.8" />
        <!-- Robot Head -->
        <rect x="22" y="13" width="36" height="22" rx="5" fill="${primary}" stroke="#111" stroke-width="2.6" />
        <!-- Glowing Visor Eyes -->
        <rect x="27" y="19" width="10" height="7" rx="2" fill="#facc15" stroke="#111" stroke-width="1.8" />
        <rect x="43" y="19" width="10" height="7" rx="2" fill="#facc15" stroke="#111" stroke-width="1.8" />
        <!-- Metal Chest + Glowing Core -->
        <rect x="16" y="37" width="48" height="28" rx="4" fill="${secondary}" stroke="#111" stroke-width="2.8" />
        <circle cx="40" cy="51" r="9" fill="#38bdf8" stroke="#111" stroke-width="2.2" />
        <circle cx="40" cy="51" r="4" fill="#fff" />
        <!-- Robot Claws -->
        <rect x="6" y="40" width="10" height="18" rx="3" fill="${primary}" stroke="#111" stroke-width="2.2" />
        <rect x="64" y="40" width="10" height="18" rx="3" fill="${primary}" stroke="#111" stroke-width="2.2" />
      `);

    case 'ghost_train': // Phantom Express (Boss)
      return wrap(`
        <!-- Spooky Smoke Stack -->
        <rect x="20" y="12" width="12" height="16" fill="#4c1d95" stroke="#111" stroke-width="2.4" />
        <circle cx="26" cy="8" r="6" fill="#c084fc" opacity="0.8" />
        <!-- Locomotive Body -->
        <rect x="14" y="26" width="52" height="32" rx="6" fill="${primary}" stroke="#111" stroke-width="2.8" />
        <rect x="44" y="16" width="22" height="16" rx="3" fill="${secondary}" stroke="#111" stroke-width="2.4" />
        <!-- Cowcatcher Teeth -->
        <polygon points="6,58 16,44 16,58" fill="#fde047" stroke="#111" stroke-width="2.2" />
        <!-- Glowing Ghost Eyes -->
        <ellipse cx="26" cy="39" rx="6" ry="7" fill="#fef08a" stroke="#111" stroke-width="2" />
        <ellipse cx="40" cy="39" rx="6" ry="7" fill="#fef08a" stroke="#111" stroke-width="2" />
        <circle cx="25" cy="40" r="2.6" fill="#111" />
        <circle cx="39" cy="40" r="2.6" fill="#111" />
        <!-- Ghostly Wheels -->
        <circle cx="24" cy="62" r="7" fill="#a855f7" stroke="#111" stroke-width="2.4" />
        <circle cx="42" cy="62" r="7" fill="#a855f7" stroke="#111" stroke-width="2.4" />
        <circle cx="58" cy="62" r="7" fill="#a855f7" stroke="#111" stroke-width="2.4" />
      `);

    // WORLD 5: PIP & DOT, CHIPS BETTIGAN, KING DICE, THE DEVIL
    case 'domino': // Pip & Dot
      return wrap(`
        <rect x="20" y="12" width="40" height="56" rx="6" fill="#f8fafc" stroke="#111" stroke-width="3" />
        <line x1="20" y1="40" x2="60" y2="40" stroke="#111" stroke-width="3" />
        <!-- Top Face -->
        <ellipse cx="32" cy="24" rx="5" ry="6" fill="#fff" stroke="#111" stroke-width="2" />
        <ellipse cx="48" cy="24" rx="5" ry="6" fill="#fff" stroke="#111" stroke-width="2" />
        <circle cx="32" cy="25" r="2.4" fill="#111" />
        <circle cx="48" cy="25" r="2.4" fill="#111" />
        <path d="M 32 34 Q 40 38 48 34" fill="none" stroke="#111" stroke-width="2.2" />
        <!-- Bottom Domino Pips -->
        <circle cx="30" cy="50" r="4" fill="#dc2626" />
        <circle cx="50" cy="50" r="4" fill="#dc2626" />
        <circle cx="30" cy="60" r="4" fill="#111" />
        <circle cx="50" cy="60" r="4" fill="#111" />
      `);

    case 'poker_chips': // Chips Bettigan
      return wrap(`
        <!-- Stacked Casino Chips -->
        <ellipse cx="40" cy="62" rx="22" ry="8" fill="#2563eb" stroke="#111" stroke-width="2.4" />
        <ellipse cx="40" cy="51" rx="22" ry="8" fill="#f8fafc" stroke="#111" stroke-width="2.4" />
        <ellipse cx="40" cy="40" rx="22" ry="8" fill="#dc2626" stroke="#111" stroke-width="2.4" />
        <!-- Face Chip -->
        <ellipse cx="40" cy="29" rx="20" ry="11" fill="#facc15" stroke="#111" stroke-width="2.6" />
        <circle cx="33" cy="28" r="3.2" fill="#111" />
        <circle cx="47" cy="28" r="3.2" fill="#111" />
        <path d="M 32 34 Q 40 38 48 34" fill="none" stroke="#111" stroke-width="2.2" />
        <!-- Cowboy Hat -->
        <ellipse cx="40" cy="17" rx="24" ry="5" fill="#92400e" stroke="#111" stroke-width="2.2" />
        <path d="M 28 17 L 32 6 L 48 6 L 52 17 Z" fill="#b45309" stroke="#111" stroke-width="2.2" />
      `);

    case 'dice_boss': // King Dice
      return wrap(`
        <!-- Purple Tuxedo Body -->
        <path d="M 20 44 L 60 44 L 56 70 L 24 70 Z" fill="#6b21a8" stroke="#111" stroke-width="2.6" />
        <polygon points="34,44 46,44 40,56" fill="#fff" stroke="#111" stroke-width="1.8" />
        <polygon points="32,45 48,45 40,51" fill="#c084fc" stroke="#111" stroke-width="1.6" />
        <!-- Giant Die Head -->
        <rect x="20" y="10" width="40" height="36" rx="6" fill="#f8fafc" stroke="#111" stroke-width="2.8" />
        <!-- Green Sleek Eyes -->
        <ellipse cx="32" cy="24" rx="5.5" ry="6.5" fill="#4ade80" stroke="#111" stroke-width="2" />
        <ellipse cx="48" cy="24" rx="5.5" ry="6.5" fill="#4ade80" stroke="#111" stroke-width="2" />
        <circle cx="32" cy="24" r="2.4" fill="#111" />
        <circle cx="48" cy="24" r="2.4" fill="#111" />
        <!-- Slick Mustache & Wide Grin -->
        <path d="M 28 33 Q 40 29 52 33" fill="none" stroke="#6b21a8" stroke-width="3" stroke-linecap="round" />
        <path d="M 26 36 Q 40 45 54 36 Z" fill="#fff" stroke="#111" stroke-width="2" />
      `);

    case 'devil': // The Devil (Final Boss)
    default:
      return wrap(`
        <!-- Giant Curved Horns -->
        <path d="M 26 22 Q 10 10 18 4 Q 24 12 32 16 Z" fill="#e2e8f0" stroke="#111" stroke-width="2.4" />
        <path d="M 54 22 Q 70 10 62 4 Q 56 12 48 16 Z" fill="#e2e8f0" stroke="#111" stroke-width="2.4" />
        <!-- Pitchfork -->
        <line x1="68" y1="16" x2="68" y2="68" stroke="#facc15" stroke-width="3.5" />
        <path d="M 61 12 L 61 22 L 75 22 L 75 12 M 68 10 L 68 22" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round" />
        <!-- Dark Furry Body -->
        <ellipse cx="38" cy="54" rx="20" ry="18" fill="#18181b" stroke="#111" stroke-width="2.6" />
        <ellipse cx="38" cy="54" rx="11" ry="12" fill="#4b5563" />
        <!-- Head -->
        <circle cx="38" cy="30" r="16" fill="#18181b" stroke="#111" stroke-width="2.6" />
        <!-- Glowing Yellow Eyes -->
        <ellipse cx="32" cy="28" rx="5.5" ry="6.5" fill="#facc15" stroke="#111" stroke-width="2" />
        <ellipse cx="44" cy="28" rx="5.5" ry="6.5" fill="#facc15" stroke="#111" stroke-width="2" />
        <circle cx="32" cy="29" r="2.3" fill="#dc2626" />
        <circle cx="44" cy="29" r="2.3" fill="#dc2626" />
        <!-- Mischievous Grin -->
        <path d="M 27 38 Q 38 46 49 38 Z" fill="#fff" stroke="#111" stroke-width="2" />
      `);
  }
}
