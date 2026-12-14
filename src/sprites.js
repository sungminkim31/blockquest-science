// High-Detail 1930s Rubber-Hose Cartoon Artwork (Hand-Inked PNGs + 200x200 SVG Fallbacks)
// Cuphead, Mugman, and all 20 Inkwell Bosses

const BOSS_PNG_SHAPES = new Set([
  // World 1: Inkwell Garden
  'potato', 'onion', 'carrot', 'flower',
  // World 2: Fiery Isle
  'slime_blob', 'frog_ribby', 'frog_croaks', 'dragon',
  // World 3: Carnival Cove
  'bird_house', 'clown', 'genie', 'sea_monster',
  // World 4: Skyline Express
  'zeppelin', 'rat_tank', 'giant_robot', 'ghost_train',
  // World 5: Inkwell Casino
  'domino', 'poker_chips', 'dice_boss', 'devil',
  // World 6: Sugarland Harbor
  'pirate_shark', 'barrel_pirate', 'candy_waffle', 'pirate_boss',
  // World 7: Honeybee Lab
  'bee_cop', 'candy_gumball', 'theater_star', 'queen_bee',
  // World 8: Clockwork Peak
  'ice_wizard', 'snow_giant', 'moonshine_spider', 'chef_salt',
]);

export function renderHeroSVG(shotColor = '#38bdf8', charmColor = '#ef4444', isMugman = false) {
  const file = isMugman ? 'hero-mugman.png' : 'hero-cuphead.png';
  const label = isMugman ? 'Mugman' : 'Cuphead';
  return `
    <div class="sprite-img-wrap" style="--shot-glow: ${shotColor}">
      <img class="sprite-img hero-sprite-img" src="assets/sprites/${file}" alt="${label}" draggable="false" />
    </div>
  `;
}

export function renderHeroFallbackSVG(shotColor = '#38bdf8', charmColor = '#ef4444', isMugman = false) {
  const accent = isMugman ? '#1d4ed8' : '#dc2626';
  const accentBright = isMugman ? '#3b82f6' : '#ef4444';
  const liquidTint = isMugman ? '#93c5fd' : '#fca5a5';
  const uid = isMugman ? 'mug' : 'cup';

  const straw = isMugman
    ? `<!-- Mugman straight blue-striped straw -->
       <g transform="rotate(-10 82 35)">
         <rect x="75" y="10" width="15" height="44" rx="4" fill="#ffffff" stroke="#111" stroke-width="4" />
         <path d="M 76 20 L 89 15 M 76 31 L 89 26 M 76 42 L 89 37" stroke="${accent}" stroke-width="5" />
         <ellipse cx="82.5" cy="11" rx="7.5" ry="3" fill="#dbeafe" stroke="#111" stroke-width="3" />
       </g>`
    : `<!-- Cuphead iconic accordion bendy red-striped straw -->
       <path d="M 80 50 L 74 22 L 45 14" fill="none" stroke="#111" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" />
       <path d="M 80 50 L 74 22 L 45 14" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
       <path d="M 78 41 L 76 33 M 72 22 L 64 19 M 56 17 L 48 15" fill="none" stroke="${accent}" stroke-width="10.5" stroke-linecap="butt" />
       <!-- Bend accordion ridges -->
       <path d="M 69 27 L 78 19 M 66 24 L 74 16" stroke="#111" stroke-width="2" />
       <ellipse cx="45" cy="14" rx="4" ry="5.5" transform="rotate(15 45 14)" fill="#fee2e2" stroke="#111" stroke-width="2.5" />`;

  const nose = isMugman
    ? `<!-- Mugman's signature big blue oval nose -->
       <ellipse cx="111" cy="84" rx="13" ry="9.5" fill="${accentBright}" stroke="#111" stroke-width="3.5" />
       <ellipse cx="107" cy="81" rx="4.5" ry="2.5" fill="#93c5fd" opacity="0.8" />`
    : `<!-- Cuphead's small button red nose -->
       <ellipse cx="108" cy="85" rx="8" ry="5.5" fill="${accentBright}" stroke="#111" stroke-width="3.5" />
       <ellipse cx="106" cy="83" rx="3" ry="1.5" fill="#fca5a5" opacity="0.85" />`;

  return `
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      <defs>
        <linearGradient id="${uid}-cupGrad" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stop-color="#e2e8f0" />
          <stop offset="30%" stop-color="#ffffff" />
          <stop offset="78%" stop-color="#f8fafc" />
          <stop offset="100%" stop-color="#cbd5e1" />
        </linearGradient>
        <radialGradient id="${uid}-blast" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="55%" stop-color="${shotColor}" />
          <stop offset="100%" stop-color="${shotColor}" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Ground shadow -->
      <ellipse cx="94" cy="186" rx="52" ry="10" fill="rgba(0,0,0,0.38)" />

      <!-- Back leg + vintage brown shoe -->
      <path d="M 78 148 Q 70 164 74 176" fill="none" stroke="#111" stroke-width="11" stroke-linecap="round" />
      <rect x="65" y="164" width="18" height="8" rx="3" fill="#ffffff" stroke="#111" stroke-width="3" />
      <path d="M 55 182 C 53 170, 68 167, 84 172 C 92 175, 92 184, 80 185 L 58 185 Z" fill="#9a4b1c" stroke="#111" stroke-width="4" stroke-linejoin="round" />
      <ellipse cx="66" cy="176" rx="6" ry="2.5" fill="#d97706" opacity="0.65" />

      <!-- Front leg + vintage brown shoe -->
      <path d="M 106 148 Q 112 164 110 176" fill="none" stroke="#111" stroke-width="11" stroke-linecap="round" />
      <rect x="100" y="164" width="18" height="8" rx="3" fill="#ffffff" stroke="#111" stroke-width="3" />
      <path d="M 98 184 C 98 172, 114 168, 130 173 C 138 176, 137 185, 126 186 L 101 186 Z" fill="#b45309" stroke="#111" stroke-width="4" stroke-linejoin="round" />
      <ellipse cx="116" cy="176" rx="7" ry="2.5" fill="#f59e0b" opacity="0.6" />

      <!-- Back rubber-hose arm (hand on hip) -->
      <path d="M 74 114 Q 44 118 52 136 Q 57 143 68 140" fill="none" stroke="#111" stroke-width="10.5" stroke-linecap="round" />
      <!-- Back cartoon white glove -->
      <ellipse cx="64" cy="140" rx="12" ry="10" fill="#ffffff" stroke="#111" stroke-width="3.5" />
      <path d="M 59 136 L 63 141 M 64 135 L 67 140" stroke="#111" stroke-width="2" stroke-linecap="round" />

      <!-- Slim black cartoon torso -->
      <path d="M 72 104 L 114 104 L 112 130 L 74 130 Z" fill="#18181b" stroke="#111" stroke-width="4" stroke-linejoin="round" />
      <!-- Iconic Shorts -->
      <path d="M 67 124 L 119 124 L 116 152 Q 104 156 96 146 L 92 146 Q 84 156 70 152 Z" fill="${accent}" stroke="#111" stroke-width="4" stroke-linejoin="round" />
      <path d="M 73 128 L 112 128" stroke="${accentBright}" stroke-width="4" opacity="0.7" />
      <!-- Equipped Charm Pin -->
      <circle cx="93" cy="133" r="6" fill="${charmColor}" stroke="#111" stroke-width="2.5" />
      <circle cx="91.5" cy="131.5" r="2" fill="#fff" opacity="0.85" />

      <!-- Front Finger-Gun Arm -->
      <path d="M 110 113 Q 132 115 147 104" fill="none" stroke="#111" stroke-width="11" stroke-linecap="round" />
      <!-- Glove Cuff -->
      <ellipse cx="144" cy="105" rx="7" ry="10" transform="rotate(-25 144 105)" fill="#ffffff" stroke="#111" stroke-width="3.5" />
      <!-- Finger-Gun White Glove -->
      <path d="M 145 96 C 154 91, 164 95, 168 95 L 176 95 C 180 95, 180 103, 174 103 L 164 104 C 168 109, 163 116, 154 116 C 147 116, 143 110, 145 96 Z" fill="#ffffff" stroke="#111" stroke-width="3.5" stroke-linejoin="round" />
      <!-- Thumb up! -->
      <path d="M 152 96 C 152 86, 160 85, 161 94" fill="#ffffff" stroke="#111" stroke-width="3.5" stroke-linecap="round" />
      <path d="M 150 103 L 157 105 M 149 108 L 156 110" stroke="#111" stroke-width="2" stroke-linecap="round" />
      <!-- Glowing Shot Spark -->
      <circle cx="185" cy="99" r="14" fill="url(#${uid}-blast)" />
      <polygon points="185,87 188,96 197,99 188,102 185,111 182,102 173,99 182,96" fill="#ffffff" stroke="${shotColor}" stroke-width="2" />

      <!-- Porcelain Cup Handle -->
      <path d="M 59 62 C 26 60, 26 98, 62 98" fill="none" stroke="#111" stroke-width="18" stroke-linecap="round" />
      <path d="M 59 62 C 33 61, 33 97, 62 97" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" />

      <!-- Straw -->
      ${straw}

      <!-- Cup Head -->
      <path d="M 52 48 L 136 48 L 128 96 C 125 112, 63 112, 60 96 Z" fill="url(#${uid}-cupGrad)" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
      <!-- Cup Rim + Milk Inside -->
      <ellipse cx="94" cy="48" rx="42" ry="11" fill="#e2e8f0" stroke="#111" stroke-width="4.2" />
      <ellipse cx="94" cy="49" rx="34" ry="6.5" fill="#ffffff" stroke="#94a3b8" stroke-width="2" />
      <ellipse cx="94" cy="50" rx="28" ry="4" fill="${liquidTint}" opacity="0.45" />

      <!-- HUGE Overlapping Classic Cartoon Eyes -->
      <path d="M 73 74 C 73 53, 102 51, 104 71 C 107 51, 133 53, 131 74 C 130 92, 108 92, 104 82 C 99 93, 74 93, 73 74 Z" fill="#ffffff" stroke="#111" stroke-width="3.8" stroke-linejoin="round" />
      <!-- Center Eye Line -->
      <path d="M 104 64 L 104 82" stroke="#111" stroke-width="3.2" stroke-linecap="round" />
      <!-- Left Pie-Cut Pupil -->
      <ellipse cx="94" cy="73" rx="7.5" ry="11" fill="#111" />
      <polygon points="94,73 103,65 103,77" fill="#ffffff" />
      <!-- Right Pie-Cut Pupil -->
      <ellipse cx="118" cy="73" rx="7" ry="10.5" fill="#111" />
      <polygon points="118,73 126,65 126,77" fill="#ffffff" />

      <!-- Nose -->
      ${nose}

      <!-- Confident 1930s Grin -->
      <path d="M 74 91 Q 96 108 121 91" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" />
      <path d="M 80 95 Q 96 105 114 95 Q 98 111 80 95 Z" fill="#991b1b" stroke="#111" stroke-width="2.5" />
      <ellipse cx="97" cy="103" rx="7" ry="3.5" fill="#f87171" />
    </svg>
  `;
}

export function renderMonsterSVG(monster) {
  if (BOSS_PNG_SHAPES.has(monster.shape)) {
    const bossClass = monster.isBoss ? ' boss-sprite-img' : '';
    return `
      <div class="sprite-img-wrap">
        <img class="sprite-img${bossClass}" src="assets/sprites/${monster.shape}.png" alt="${monster.name}" draggable="false" />
      </div>
    `;
  }

  const isBoss = !!monster.isBoss;
  const bossAura = isBoss
    ? `<circle cx="100" cy="100" r="90" fill="none" stroke="#facc15" stroke-width="3.5" stroke-dasharray="12 8" opacity="0.55" />`
    : '';

  const wrap = (inner) => `
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      ${bossAura}
      <ellipse cx="100" cy="185" rx="68" ry="11" fill="rgba(0,0,0,0.4)" />
      ${inner}
    </svg>
  `;

  switch (monster.shape) {
    // =========================================================================
    // WORLD 1: INKWELL GARDEN — THE ROOT PACK & CAGNEY CARNATION
    // =========================================================================
    case 'potato': // Sal Spudder
      return wrap(`
        <defs>
          <radialGradient id="salGrad" cx="38%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#d49b63" />
            <stop offset="65%" stop-color="#a66d3b" />
            <stop offset="100%" stop-color="#6e421d" />
          </radialGradient>
        </defs>
        <!-- Lumpy Potato Body -->
        <path d="M 42 172 C 26 125, 38 42, 98 30 C 156 22, 174 118, 160 172 Z" fill="url(#salGrad)" stroke="#111" stroke-width="5" stroke-linejoin="round" />
        <!-- Spud Dimples -->
        <ellipse cx="66" cy="58" rx="9" ry="5" fill="#7c4a21" opacity="0.65" />
        <ellipse cx="144" cy="96" rx="8" ry="5" fill="#7c4a21" opacity="0.65" />
        <ellipse cx="58" cy="136" rx="10" ry="6" fill="#7c4a21" opacity="0.65" />
        <!-- Angry Thick Eyebrows & Yellowish Eyes -->
        <ellipse cx="78" cy="86" rx="17" ry="20" fill="#fef9c3" stroke="#111" stroke-width="4" />
        <ellipse cx="120" cy="86" rx="17" ry="20" fill="#fef9c3" stroke="#111" stroke-width="4" />
        <ellipse cx="76" cy="88" rx="6.5" ry="9" fill="#111" />
        <ellipse cx="118" cy="88" rx="6.5" ry="9" fill="#111" />
        <polygon points="76,88 83,82 83,90" fill="#fff" />
        <polygon points="118,88 125,82 125,90" fill="#fff" />
        <path d="M 52 64 L 94 74 L 90 66 L 56 56 Z" fill="#5c3314" stroke="#111" stroke-width="3.5" />
        <path d="M 148 64 L 106 74 L 110 66 L 144 56 Z" fill="#5c3314" stroke="#111" stroke-width="3.5" />
        <!-- Big Bulbous Potato Nose -->
        <ellipse cx="98" cy="108" rx="18" ry="12" fill="#c98552" stroke="#111" stroke-width="4" />
        <ellipse cx="92" cy="104" rx="6" ry="3" fill="#f3c69f" opacity="0.7" />
        <!-- Huge Spitting Mouth -->
        <ellipse cx="98" cy="140" rx="28" ry="20" fill="#581212" stroke="#111" stroke-width="4.5" />
        <path d="M 78 148 Q 98 136 118 148 Q 98 160 78 148 Z" fill="#ef4444" stroke="#111" stroke-width="2.5" />
        <rect x="84" y="121" width="12" height="9" rx="2" fill="#fef9c3" stroke="#111" stroke-width="2.5" />
        <rect x="98" y="121" width="12" height="9" rx="2" fill="#fef9c3" stroke="#111" stroke-width="2.5" />
        <!-- Dirt Mound Base -->
        <path d="M 22 178 Q 45 156 76 168 Q 105 152 135 168 Q 164 156 180 178 Z" fill="#5c3a21" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
      `);

    case 'onion': // Ollie Bulb
      return wrap(`
        <defs>
          <radialGradient id="ollieGrad" cx="42%" cy="38%" r="62%">
            <stop offset="0%" stop-color="#fef3c7" />
            <stop offset="60%" stop-color="#e3b778" />
            <stop offset="100%" stop-color="#b47b3c" />
          </radialGradient>
        </defs>
        <!-- Wavy Green Onion Shoots -->
        <path d="M 94 48 Q 74 14 54 22 Q 72 34 86 52 Z" fill="#22c55e" stroke="#111" stroke-width="4" />
        <path d="M 100 46 Q 100 6 112 10 Q 112 30 105 48 Z" fill="#16a34a" stroke="#111" stroke-width="4" />
        <path d="M 108 50 Q 130 16 150 26 Q 130 38 114 54 Z" fill="#4ade80" stroke="#111" stroke-width="4" />
        <!-- Plump Teardrop Onion Body -->
        <path d="M 100 42 C 122 58, 166 78, 164 128 C 162 162, 136 178, 100 178 C 64 178, 38 162, 36 128 C 34 78, 78 58, 100 42 Z" fill="url(#ollieGrad)" stroke="#111" stroke-width="5" />
        <!-- Papery Onion Ribs -->
        <path d="M 100 45 C 72 78, 66 135, 80 175 M 100 45 C 128 78, 134 135, 120 175" fill="none" stroke="#a16207" stroke-width="2.5" opacity="0.45" />
        <!-- Huge Watery Eyes -->
        <ellipse cx="75" cy="108" rx="20" ry="24" fill="#ffffff" stroke="#111" stroke-width="4" />
        <ellipse cx="125" cy="108" rx="20" ry="24" fill="#ffffff" stroke="#111" stroke-width="4" />
        <!-- Shimmering Blue Tear Pools -->
        <path d="M 57 118 Q 75 110 93 118 Q 75 134 57 118 Z" fill="#7dd3fc" />
        <path d="M 107 118 Q 125 110 143 118 Q 125 134 107 118 Z" fill="#7dd3fc" />
        <ellipse cx="77" cy="108" rx="7" ry="9.5" fill="#111" />
        <ellipse cx="123" cy="108" rx="7" ry="9.5" fill="#111" />
        <circle cx="74" cy="103" r="3.5" fill="#fff" />
        <circle cx="120" cy="103" r="3.5" fill="#fff" />
        <!-- Streaming Giant Cartoon Tears -->
        <path d="M 55 118 C 30 122, 22 146, 36 154 C 48 160, 56 144, 58 128 Z" fill="#38bdf8" stroke="#111" stroke-width="3.5" />
        <path d="M 145 118 C 170 122, 178 146, 164 154 C 152 160, 144 144, 142 128 Z" fill="#38bdf8" stroke="#111" stroke-width="3.5" />
        <!-- Sad Worried Brows & Quivering Mouth -->
        <path d="M 56 84 Q 74 74 88 82 M 144 84 Q 126 74 112 82" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" />
        <ellipse cx="100" cy="126" rx="9" ry="6" fill="#d97706" stroke="#111" stroke-width="3" />
        <path d="M 76 154 Q 100 134 124 154 Q 100 148 76 154 Z" fill="#7f1d1d" stroke="#111" stroke-width="3.5" />
      `);

    case 'carrot': // Chauncey Chantenay
      return wrap(`
        <defs>
          <linearGradient id="carrotGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#ea580c" />
            <stop offset="45%" stop-color="#fb923c" />
            <stop offset="100%" stop-color="#c2410c" />
          </linearGradient>
        </defs>
        <!-- Psychic Energy Rings behind head -->
        <circle cx="100" cy="70" r="56" fill="none" stroke="#facc15" stroke-width="3" stroke-dasharray="8 6" opacity="0.7" />
        <!-- Big Leafy Green Crown -->
        <path d="M 90 48 C 68 18, 42 16, 48 34 C 60 36, 74 42, 84 52 Z" fill="#16a34a" stroke="#111" stroke-width="4" />
        <path d="M 96 46 C 88 8, 112 6, 108 46 Z" fill="#22c55e" stroke="#111" stroke-width="4" />
        <path d="M 110 48 C 132 18, 158 16, 152 34 C 140 36, 126 42, 116 52 Z" fill="#15803d" stroke="#111" stroke-width="4" />
        <!-- Sleek Tapered Carrot Body -->
        <path d="M 52 54 C 54 38, 146 38, 148 54 L 122 174 C 118 184, 82 184, 78 174 Z" fill="url(#carrotGrad)" stroke="#111" stroke-width="5" stroke-linejoin="round" />
        <!-- Carrot Horizontal Grooves -->
        <path d="M 65 132 L 88 134 M 114 146 L 130 144 M 74 158 L 96 160" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
        <!-- Psychic Third Eye on Forehead! -->
        <ellipse cx="100" cy="68" rx="18" ry="11" fill="#fef08a" stroke="#111" stroke-width="3.8" />
        <circle cx="100" cy="68" r="7" fill="#dc2626" stroke="#111" stroke-width="2.5" />
        <circle cx="100" cy="68" r="2.8" fill="#fef08a" />
        <!-- Intense Cartoon Eyes -->
        <ellipse cx="78" cy="102" rx="14" ry="16" fill="#ffffff" stroke="#111" stroke-width="3.8" />
        <ellipse cx="122" cy="102" rx="14" ry="16" fill="#ffffff" stroke="#111" stroke-width="3.8" />
        <circle cx="79" cy="103" r="6" fill="#111" />
        <circle cx="121" cy="103" r="6" fill="#111" />
        <path d="M 62 90 L 94 96 M 138 90 L 106 96" stroke="#111" stroke-width="4.5" stroke-linecap="round" />
        <!-- Smug Grin -->
        <path d="M 78 128 Q 100 142 122 128" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" />
        <!-- White Gloved Hands Pressed to Temples (Psychic Pose!) -->
        <path d="M 52 100 C 32 100, 30 74, 48 66 C 58 62, 62 78, 55 86 Z" fill="#ffffff" stroke="#111" stroke-width="4" />
        <path d="M 148 100 C 168 100, 170 74, 152 66 C 142 62, 138 78, 145 86 Z" fill="#ffffff" stroke="#111" stroke-width="4" />
      `);

    case 'flower': // Cagney Carnation (World 1 Boss)
      return wrap(`
        <!-- Leafy Stem Body & Vine Arms -->
        <path d="M 100 112 Q 86 146 102 180" fill="none" stroke="#111" stroke-width="22" stroke-linecap="round" />
        <path d="M 100 112 Q 86 146 102 180" fill="none" stroke="#16a34a" stroke-width="14" stroke-linecap="round" />
        <!-- Jagged Leaf Arms + White Cartoon Hands -->
        <path d="M 94 136 Q 52 146 38 118" fill="none" stroke="#111" stroke-width="13" stroke-linecap="round" />
        <path d="M 94 136 Q 52 146 38 118" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round" />
        <path d="M 104 136 Q 148 146 162 118" fill="none" stroke="#111" stroke-width="13" stroke-linecap="round" />
        <path d="M 104 136 Q 148 146 162 118" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round" />
        <!-- Spiky Leaf Gloves -->
        <circle cx="34" cy="112" r="14" fill="#4ade80" stroke="#111" stroke-width="4" />
        <circle cx="166" cy="112" r="14" fill="#4ade80" stroke="#111" stroke-width="4" />
        <!-- Base Leaves -->
        <path d="M 60 182 Q 80 162 100 176 Q 120 162 142 182 Z" fill="#15803d" stroke="#111" stroke-width="4" />

        <!-- Iconic 12-Petal Fiery Orange Sunburst Head -->
        <g transform="translate(100 76)">
          ${Array.from({ length: 12 }, (_, i) => {
            const deg = i * 30;
            const col = i % 2 === 0 ? '#f97316' : '#fb923c';
            return `<path d="M -13 -32 Q 0 -68 13 -32 Z" fill="${col}" stroke="#111" stroke-width="4" stroke-linejoin="round" transform="rotate(${deg})" />`;
          }).join('')}
        </g>

        <!-- Expressive Yellow Flower Face -->
        <ellipse cx="100" cy="78" rx="38" ry="34" fill="#fde047" stroke="#111" stroke-width="4.5" />
        <!-- Manic Pie-Cut Eyes -->
        <ellipse cx="86" cy="68" rx="12" ry="15" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <ellipse cx="114" cy="68" rx="12" ry="15" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <ellipse cx="88" cy="69" rx="5" ry="7.5" fill="#111" />
        <ellipse cx="112" cy="69" rx="5" ry="7.5" fill="#111" />
        <polygon points="88,69 94,64 94,72" fill="#fff" />
        <polygon points="112,69 118,64 118,72" fill="#fff" />
        <!-- Wild Furrowed Brows -->
        <path d="M 70 53 L 96 60 M 130 53 L 104 60" stroke="#111" stroke-width="4.5" stroke-linecap="round" />
        <!-- Signature Long Pointy Nose! -->
        <path d="M 96 76 L 60 83 L 96 89 Z" fill="#f59e0b" stroke="#111" stroke-width="3.8" stroke-linejoin="round" />
        <!-- Giant Jagged Tooth Grin -->
        <path d="M 72 90 Q 100 116 128 90 Q 100 98 72 90 Z" fill="#ffffff" stroke="#111" stroke-width="3.8" stroke-linejoin="round" />
        <path d="M 82 94 L 84 103 M 92 96 L 93 106 M 102 96 L 102 106 M 112 95 L 111 104 M 120 93 L 118 100" stroke="#111" stroke-width="2.5" />
      `);

    // =========================================================================
    // WORLD 2: FIERY ISLE — GOOPY, RIBBY, CROAKS & GRIM MATCHSTICK
    // =========================================================================
    case 'slime_blob': // Goopy Le Grande
      return wrap(`
        <defs>
          <radialGradient id="goopyGrad" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#93c5fd" />
            <stop offset="50%" stop-color="#3b82f6" />
            <stop offset="100%" stop-color="#1d4ed8" />
          </radialGradient>
        </defs>
        <!-- Bouncy Glossy Blue Dome Body -->
        <path d="M 32 170 C 26 90, 48 40, 100 38 C 152 40, 174 90, 168 170 Q 100 184 32 170 Z" fill="url(#goopyGrad)" stroke="#111" stroke-width="5" />
        <!-- Glossy Gelatin Highlights -->
        <ellipse cx="68" cy="64" rx="18" ry="9" transform="rotate(-24 68 64)" fill="#dbeafe" opacity="0.7" />
        <circle cx="52" cy="84" r="6" fill="#dbeafe" opacity="0.6" />
        <!-- Giant Expressive Eyes -->
        <ellipse cx="78" cy="94" rx="17" ry="20" fill="#ffffff" stroke="#111" stroke-width="4" />
        <ellipse cx="122" cy="94" rx="17" ry="20" fill="#ffffff" stroke="#111" stroke-width="4" />
        <ellipse cx="76" cy="96" rx="6.5" ry="9" fill="#111" />
        <ellipse cx="120" cy="96" rx="6.5" ry="9" fill="#111" />
        <polygon points="76,96 83,90 83,98" fill="#fff" />
        <polygon points="120,96 127,90 127,98" fill="#fff" />
        <!-- Thick Cocky Eyebrows -->
        <path d="M 55 72 Q 78 60 95 76 M 145 72 Q 122 60 105 76" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round" />
        <!-- Red Button Nose -->
        <ellipse cx="100" cy="116" rx="13" ry="9" fill="#ef4444" stroke="#111" stroke-width="3.8" />
        <!-- Wide Goofy Toothy Grin -->
        <path d="M 62 132 Q 100 166 138 132 Q 100 144 62 132 Z" fill="#ffffff" stroke="#111" stroke-width="4" stroke-linejoin="round" />
        <path d="M 80 138 L 80 150 M 100 140 L 100 153 M 120 138 L 120 150" stroke="#111" stroke-width="2.5" />
        <!-- Iconic Giant Red Boxing Glove Winding Up! -->
        <circle cx="32" cy="126" r="24" fill="#dc2626" stroke="#111" stroke-width="4.5" />
        <ellipse cx="42" cy="116" rx="10" ry="8" fill="#ef4444" stroke="#111" stroke-width="3.5" />
        <ellipse cx="24" cy="118" rx="7" ry="4" fill="#fca5a5" opacity="0.65" />
      `);

    case 'frog_ribby': // Ribby (Short & Stocky Red-Trunks Boxer Frog)
      return wrap(`
        <!-- Stocky Frog Legs -->
        <path d="M 66 150 L 58 176 L 44 178 L 76 180 Z" fill="#15803d" stroke="#111" stroke-width="4" stroke-linejoin="round" />
        <path d="M 134 150 L 142 176 L 156 178 L 124 180 Z" fill="#15803d" stroke="#111" stroke-width="4" stroke-linejoin="round" />
        <!-- Round Green Body -->
        <ellipse cx="100" cy="116" rx="48" ry="44" fill="#22c55e" stroke="#111" stroke-width="5" />
        <ellipse cx="100" cy="120" rx="30" ry="28" fill="#fef08a" stroke="#111" stroke-width="3" />
        <!-- Red Boxing Trunks + White Waistband -->
        <path d="M 54 134 L 146 134 L 140 164 L 106 164 L 100 154 L 94 164 L 60 164 Z" fill="#dc2626" stroke="#111" stroke-width="4.2" stroke-linejoin="round" />
        <rect x="55" y="128" width="90" height="10" rx="3" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <!-- Bulging Frog Head + Eyes -->
        <ellipse cx="100" cy="78" rx="42" ry="26" fill="#22c55e" stroke="#111" stroke-width="4.5" />
        <circle cx="76" cy="52" r="20" fill="#22c55e" stroke="#111" stroke-width="4.5" />
        <circle cx="124" cy="52" r="20" fill="#22c55e" stroke="#111" stroke-width="4.5" />
        <ellipse cx="76" cy="54" rx="12" ry="14" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <ellipse cx="124" cy="54" rx="12" ry="14" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <circle cx="74" cy="55" r="5.5" fill="#111" />
        <circle cx="122" cy="55" r="5.5" fill="#111" />
        <!-- Determined Boxing Grimace -->
        <path d="M 66 84 Q 100 98 134 84" fill="none" stroke="#111" stroke-width="4.5" stroke-linecap="round" />
        <path d="M 78 88 L 122 88 L 118 96 L 82 96 Z" fill="#ffffff" stroke="#111" stroke-width="2.5" />
        <!-- Giant Red Boxing Gloves -->
        <circle cx="34" cy="108" r="22" fill="#dc2626" stroke="#111" stroke-width="4.5" />
        <ellipse cx="26" cy="100" rx="6" ry="3.5" fill="#fca5a5" opacity="0.7" />
        <circle cx="166" cy="108" r="22" fill="#dc2626" stroke="#111" stroke-width="4.5" />
        <ellipse cx="158" cy="100" rx="6" ry="3.5" fill="#fca5a5" opacity="0.7" />
      `);

    case 'frog_croaks': // Croaks (Tall & Broad Gold-Trunks Boxer Frog)
      return wrap(`
        <!-- Long Frog Legs -->
        <rect x="68" y="142" width="16" height="38" rx="6" fill="#15803d" stroke="#111" stroke-width="4" />
        <rect x="116" y="142" width="16" height="38" rx="6" fill="#15803d" stroke="#111" stroke-width="4" />
        <ellipse cx="70" cy="180" rx="16" ry="7" fill="#166534" stroke="#111" stroke-width="3.5" />
        <ellipse cx="130" cy="180" rx="16" ry="7" fill="#166534" stroke="#111" stroke-width="3.5" />
        <!-- Tall Broad Torso -->
        <path d="M 56 64 L 144 64 L 136 146 L 64 146 Z" fill="#16a34a" stroke="#111" stroke-width="5" stroke-linejoin="round" />
        <ellipse cx="100" cy="106" rx="28" ry="32" fill="#fde68a" stroke="#111" stroke-width="3" />
        <!-- Gold/Black Striped Boxing Shorts -->
        <path d="M 60 124 L 140 124 L 136 156 L 106 156 L 100 144 L 94 156 L 64 156 Z" fill="#eab308" stroke="#111" stroke-width="4.2" />
        <rect x="60" y="118" width="80" height="10" rx="3" fill="#18181b" stroke="#111" stroke-width="3.5" />
        <!-- Tall Head + Tough Eyes -->
        <circle cx="78" cy="40" r="18" fill="#16a34a" stroke="#111" stroke-width="4.5" />
        <circle cx="122" cy="40" r="18" fill="#16a34a" stroke="#111" stroke-width="4.5" />
        <ellipse cx="78" cy="42" rx="11" ry="12" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <ellipse cx="122" cy="42" rx="11" ry="12" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <circle cx="76" cy="43" r="5" fill="#111" />
        <circle cx="120" cy="43" r="5" fill="#111" />
        <path d="M 62 32 L 92 38 M 138 32 L 108 38" stroke="#111" stroke-width="5" stroke-linecap="round" />
        <!-- Wide Jaw + Tough Cigar-less Grin -->
        <path d="M 64 70 Q 100 84 136 70" fill="none" stroke="#111" stroke-width="4.5" stroke-linecap="round" />
        <!-- Huge Raised Red Boxing Gloves -->
        <circle cx="34" cy="88" r="23" fill="#b91c1c" stroke="#111" stroke-width="4.5" />
        <circle cx="166" cy="88" r="23" fill="#b91c1c" stroke="#111" stroke-width="4.5" />
        <ellipse cx="26" cy="80" rx="6" ry="3.5" fill="#fca5a5" opacity="0.7" />
        <ellipse cx="158" cy="80" rx="6" ry="3.5" fill="#fca5a5" opacity="0.7" />
      `);

    case 'dragon': // Grim Matchstick (World 2 Boss)
      return wrap(`
        <defs>
          <linearGradient id="grimGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#4ade80" />
            <stop offset="100%" stop-color="#15803d" />
          </linearGradient>
        </defs>
        <!-- Giant Scalloped Teal/Green Bat Wings -->
        <path d="M 102 88 L 182 32 Q 186 74 166 96 Q 152 84 140 102 Q 124 90 110 106 Z" fill="#0d9488" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
        <!-- Spiky Yellow Back Ridges -->
        <polygon points="116,74 134,62 128,84" fill="#facc15" stroke="#111" stroke-width="3.5" />
        <polygon points="124,96 144,88 136,110" fill="#facc15" stroke="#111" stroke-width="3.5" />
        <polygon points="130,120 150,116 138,136" fill="#facc15" stroke="#111" stroke-width="3.5" />
        <!-- Curvy Dragon Body & Tail -->
        <path d="M 62 170 C 48 130, 62 82, 102 74 C 138 68, 150 116, 134 166 C 150 172, 174 162, 184 144" fill="none" stroke="#111" stroke-width="16" stroke-linecap="round" />
        <path d="M 62 170 C 48 130, 62 82, 102 74 C 138 68, 150 116, 134 166 Z" fill="url(#grimGrad)" stroke="#111" stroke-width="5" />
        <!-- Scaly Yellow Belly -->
        <path d="M 74 96 C 68 124, 72 152, 86 168 L 116 168 C 122 146, 118 112, 104 94 Z" fill="#fef08a" stroke="#111" stroke-width="3.5" />
        <path d="M 76 116 L 112 116 M 74 134 L 114 134 M 78 152 L 114 152" stroke="#ca8a04" stroke-width="3" />
        <!-- Dragon Neck & Goofy Iconic Head -->
        <ellipse cx="86" cy="56" rx="34" ry="26" fill="url(#grimGrad)" stroke="#111" stroke-width="4.5" />
        <!-- Snout -->
        <ellipse cx="52" cy="64" rx="28" ry="18" fill="#4ade80" stroke="#111" stroke-width="4.5" />
        <circle cx="38" cy="58" r="4" fill="#14532d" />
        <circle cx="50" cy="58" r="3.5" fill="#14532d" />
        <!-- Horns & Ears -->
        <path d="M 96 34 L 112 10 L 114 36 Z" fill="#fef08a" stroke="#111" stroke-width="3.8" />
        <path d="M 110 40 L 132 22 L 122 48 Z" fill="#fef08a" stroke="#111" stroke-width="3.8" />
        <!-- Big Cartoon Eyes -->
        <ellipse cx="78" cy="48" rx="12" ry="15" fill="#ffffff" stroke="#111" stroke-width="3.8" />
        <ellipse cx="98" cy="48" rx="11" ry="14" fill="#ffffff" stroke="#111" stroke-width="3.8" />
        <circle cx="75" cy="50" r="5" fill="#111" />
        <circle cx="95" cy="50" r="5" fill="#111" />
        <!-- Big Fire Breath Puff! -->
        <path d="M 28 70 Q 4 56 14 78 Q 2 90 26 86 Q 16 98 34 84 Z" fill="#f97316" stroke="#dc2626" stroke-width="3" />
        <path d="M 26 74 Q 14 72 18 82 Q 24 82 28 78 Z" fill="#fef08a" />
        <!-- Storm Cloud Perch -->
        <path d="M 30 176 Q 48 158 74 166 Q 100 152 126 166 Q 154 158 170 176 Z" fill="#e2e8f0" stroke="#111" stroke-width="4" />
      `);

    // =========================================================================
    // WORLD 3: CARNIVAL COVE — WALLY, BEPPI, DJIMMI & CALA MARIA
    // =========================================================================
    case 'bird_house': // Wally Warbles
      return wrap(`
        <!-- Flapping Red Bird Wings Outside House -->
        <path d="M 46 98 Q 10 72 16 112 Q 26 124 46 118 Z" fill="#dc2626" stroke="#111" stroke-width="4.2" />
        <path d="M 154 98 Q 190 72 184 112 Q 174 124 154 118 Z" fill="#dc2626" stroke="#111" stroke-width="4.2" />
        <!-- Cuckoo Pendulum Bottom -->
        <line x1="100" y1="158" x2="100" y2="180" stroke="#111" stroke-width="4.5" />
        <circle cx="100" cy="180" r="9" fill="#facc15" stroke="#111" stroke-width="3.5" />
        <!-- Wooden Birdhouse Body -->
        <polygon points="100,26 160,68 148,162 52,162 40,68" fill="#d97706" stroke="#111" stroke-width="5" stroke-linejoin="round" />
        <!-- Wood Planks -->
        <line x1="56" y1="126" x2="144" y2="126" stroke="#92400e" stroke-width="3" />
        <line x1="54" y1="144" x2="146" y2="144" stroke="#92400e" stroke-width="3" />
        <!-- Shingled Roof -->
        <polygon points="100,14 176,68 164,80 100,34 36,80 24,68" fill="#92400e" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
        <!-- Dark Birdhouse Hole -->
        <circle cx="100" cy="100" r="38" fill="#1e1b4b" stroke="#111" stroke-width="4" />
        <!-- Wally's Frantic Red Bird Head -->
        <circle cx="100" cy="100" r="31" fill="#ef4444" stroke="#111" stroke-width="4.2" />
        <!-- Spiky Red Feather Crest -->
        <polygon points="84,72 92,48 100,66 108,46 116,72" fill="#dc2626" stroke="#111" stroke-width="3.5" stroke-linejoin="round" />
        <!-- Wide Panicked Eyes -->
        <ellipse cx="86" cy="92" rx="12" ry="15" fill="#fef08a" stroke="#111" stroke-width="3.5" />
        <ellipse cx="114" cy="92" rx="12" ry="15" fill="#fef08a" stroke="#111" stroke-width="3.5" />
        <circle cx="86" cy="93" r="5" fill="#111" />
        <circle cx="114" cy="93" r="5" fill="#111" />
        <!-- Open Yellow Beak -->
        <polygon points="78,108 122,108 100,136" fill="#facc15" stroke="#111" stroke-width="4" stroke-linejoin="round" />
        <line x1="82" y1="112" x2="118" y2="112" stroke="#111" stroke-width="3" />
      `);

    case 'clown': // Beppi the Clown
      return wrap(`
        <!-- Balloon Dog in Left Hand -->
        <g transform="translate(148 108)">
          <ellipse cx="18" cy="16" rx="14" ry="8" fill="#ec4899" stroke="#111" stroke-width="3.2" />
          <ellipse cx="8" cy="4" rx="9" ry="6" fill="#ec4899" stroke="#111" stroke-width="3.2" />
          <ellipse cx="10" cy="28" rx="5" ry="9" fill="#f472b6" stroke="#111" stroke-width="3" />
          <ellipse cx="26" cy="28" rx="5" ry="9" fill="#f472b6" stroke="#111" stroke-width="3" />
        </g>
        <!-- Polka-Dot Clown Body -->
        <path d="M 60 120 L 140 120 L 148 176 L 52 176 Z" fill="#2563eb" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
        <circle cx="76" cy="152" r="8" fill="#facc15" />
        <circle cx="122" cy="146" r="8" fill="#ef4444" />
        <circle cx="100" cy="164" r="7" fill="#4ade80" />
        <!-- Ruffled Yellow Collar -->
        <path d="M 48 118 Q 66 138 82 122 Q 100 142 118 122 Q 134 138 152 118 L 136 106 L 64 106 Z" fill="#fde047" stroke="#111" stroke-width="4" stroke-linejoin="round" />
        <!-- Split Red & Blue Jester Hood -->
        <path d="M 60 66 Q 30 22 24 44 Q 44 62 56 80 Z" fill="#dc2626" stroke="#111" stroke-width="4" />
        <path d="M 140 66 Q 170 22 176 44 Q 156 62 144 80 Z" fill="#2563eb" stroke="#111" stroke-width="4" />
        <circle cx="24" cy="44" r="9" fill="#facc15" stroke="#111" stroke-width="3.5" />
        <circle cx="176" cy="44" r="9" fill="#facc15" stroke="#111" stroke-width="3.5" />
        <!-- Clown White Face -->
        <circle cx="100" cy="78" r="42" fill="#ffffff" stroke="#111" stroke-width="4.8" />
        <!-- Red/Blue Hood Cap -->
        <path d="M 60 66 A 42 42 0 0 1 100 36 L 100 58 Z" fill="#dc2626" stroke="#111" stroke-width="3.5" />
        <path d="M 140 66 A 42 42 0 0 0 100 36 L 100 58 Z" fill="#2563eb" stroke="#111" stroke-width="3.5" />
        <!-- Pie-Cut Eyes -->
        <ellipse cx="84" cy="70" rx="11" ry="14" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <ellipse cx="116" cy="70" rx="11" ry="14" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <ellipse cx="85" cy="71" rx="5" ry="7.5" fill="#111" />
        <ellipse cx="115" cy="71" rx="5" ry="7.5" fill="#111" />
        <polygon points="85,71 91,66 91,74" fill="#fff" />
        <polygon points="115,71 121,66 121,74" fill="#fff" />
        <!-- Giant Glossy Red Clown Nose -->
        <circle cx="100" cy="84" r="12" fill="#ef4444" stroke="#111" stroke-width="3.8" />
        <circle cx="96" cy="80" r="3.5" fill="#fca5a5" />
        <!-- Massive Mischievous Smile -->
        <path d="M 70 94 Q 100 120 130 94 Q 100 104 70 94 Z" fill="#dc2626" stroke="#111" stroke-width="3.8" />
        <path d="M 78 97 Q 100 108 122 97" fill="none" stroke="#ffffff" stroke-width="5" />
      `);

    case 'genie': // Djimmi the Great
      return wrap(`
        <!-- Golden Magic Lamp Base -->
        <path d="M 68 176 Q 100 184 132 176 L 146 164 L 122 164 Q 100 154 78 164 L 54 164 Z" fill="#f59e0b" stroke="#111" stroke-width="4" stroke-linejoin="round" />
        <!-- Swirling Turquoise Magic Smoke -->
        <path d="M 96 162 C 74 146, 128 134, 100 116 C 72 104, 124 96, 100 162 Z" fill="#2dd4bf" stroke="#111" stroke-width="4" />
        <!-- Muscular Red Genie Torso & Crossed Arms -->
        <path d="M 46 84 L 154 84 L 130 134 L 70 134 Z" fill="#dc2626" stroke="#111" stroke-width="4.8" stroke-linejoin="round" />
        <!-- Crossed Muscular Arms + Golden Wrist Cuffs -->
        <path d="M 44 90 Q 34 116 74 118 L 126 118 Q 166 116 156 90" fill="none" stroke="#b91c1c" stroke-width="20" stroke-linecap="round" />
        <path d="M 44 90 Q 34 116 74 118 L 126 118 Q 166 116 156 90" fill="none" stroke="#111" stroke-width="4.5" stroke-linecap="round" />
        <rect x="64" y="106" width="14" height="22" rx="4" fill="#facc15" stroke="#111" stroke-width="3.5" />
        <rect x="122" y="106" width="14" height="22" rx="4" fill="#facc15" stroke="#111" stroke-width="3.5" />
        <!-- Genie Head -->
        <circle cx="100" cy="68" r="28" fill="#ef4444" stroke="#111" stroke-width="4.5" />
        <!-- Huge Coiled Sultan Turban + Feather + Ruby -->
        <path d="M 100 26 Q 112 4 128 10 Q 118 28 104 34 Z" fill="#facc15" stroke="#111" stroke-width="3.5" />
        <ellipse cx="100" cy="38" rx="42" ry="22" fill="#f8fafc" stroke="#111" stroke-width="4.5" />
        <path d="M 68 38 Q 100 22 132 38" fill="none" stroke="#cbd5e1" stroke-width="4" />
        <circle cx="100" cy="40" r="10" fill="#dc2626" stroke="#facc15" stroke-width="4" />
        <!-- Slick Eyes, Curled Mustache & Pointed Goatee -->
        <ellipse cx="88" cy="65" rx="8.5" ry="10" fill="#fef08a" stroke="#111" stroke-width="3" />
        <ellipse cx="112" cy="65" rx="8.5" ry="10" fill="#fef08a" stroke="#111" stroke-width="3" />
        <circle cx="88" cy="65" r="3.8" fill="#111" />
        <circle cx="112" cy="65" r="3.8" fill="#111" />
        <path d="M 72 78 Q 86 72 100 78 Q 114 72 128 78" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" />
        <polygon points="88,88 112,88 100,108" fill="#111" />
      `);

    case 'sea_monster': // Cala Maria (World 3 Boss)
      return wrap(`
        <!-- Giant Purple Octopus Tentacles (Hair!) -->
        <path d="M 56 64 C 20 48, 16 92, 34 112 C 44 122, 54 114, 52 102" fill="none" stroke="#111" stroke-width="24" stroke-linecap="round" />
        <path d="M 56 64 C 20 48, 16 92, 34 112 C 44 122, 54 114, 52 102" fill="none" stroke="#7c3aed" stroke-width="15" stroke-linecap="round" />
        <path d="M 144 64 C 180 48, 184 92, 166 112 C 156 122, 146 114, 148 102" fill="none" stroke="#111" stroke-width="24" stroke-linecap="round" />
        <path d="M 144 64 C 180 48, 184 92, 166 112 C 156 122, 146 114, 148 102" fill="none" stroke="#7c3aed" stroke-width="15" stroke-linecap="round" />
        <!-- Octopus Head on Top of Her Head -->
        <ellipse cx="100" cy="40" rx="46" ry="28" fill="#8b5cf6" stroke="#111" stroke-width="4.5" />
        <!-- Goofy Octopus Eyes! -->
        <circle cx="84" cy="36" r="8" fill="#fef08a" stroke="#111" stroke-width="3" />
        <circle cx="116" cy="36" r="8" fill="#fef08a" stroke="#111" stroke-width="3" />
        <circle cx="84" cy="36" r="3" fill="#111" />
        <circle cx="116" cy="36" r="3" fill="#111" />

        <!-- Mermaid Torso & Shimmering Teal Tail -->
        <path d="M 62 114 L 138 114 L 146 172 L 54 172 Z" fill="#14b8a6" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
        <!-- Seashell Top -->
        <ellipse cx="82" cy="128" rx="16" ry="12" fill="#f472b6" stroke="#111" stroke-width="3.5" />
        <ellipse cx="118" cy="128" rx="16" ry="12" fill="#f472b6" stroke="#111" stroke-width="3.5" />
        <!-- Lavender Siren Head -->
        <circle cx="100" cy="84" r="34" fill="#ddd6fe" stroke="#111" stroke-width="4.5" />
        <!-- Big Cartoon Eyes + Eyelashes -->
        <ellipse cx="86" cy="80" rx="10" ry="13" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <ellipse cx="114" cy="80" rx="10" ry="13" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <circle cx="87" cy="81" r="4.5" fill="#111" />
        <circle cx="113" cy="81" r="4.5" fill="#111" />
        <path d="M 73 72 L 66 66 M 127 72 L 134 66" stroke="#111" stroke-width="3.5" stroke-linecap="round" />
        <path d="M 84 99 Q 100 112 116 99" fill="none" stroke="#be185d" stroke-width="4" stroke-linecap="round" />
        <!-- Ocean Waves Base -->
        <path d="M 20 176 Q 48 156 76 172 Q 102 154 128 172 Q 156 156 182 176 Z" fill="#0284c7" stroke="#111" stroke-width="4" />
      `);

    // =========================================================================
    // WORLD 4: SKYLINE EXPRESS — HILDA, WERNER, DR. KAHL'S ROBOT & PHANTOM EXPRESS
    // =========================================================================
    case 'zeppelin': // Hilda Berg
      return wrap(`
        <defs>
          <linearGradient id="hildaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fb7185" />
            <stop offset="55%" stop-color="#e11d48" />
            <stop offset="100%" stop-color="#9f1239" />
          </linearGradient>
        </defs>
        <!-- Blimp Tail Fins -->
        <polygon points="146,72 184,42 176,94" fill="#be123c" stroke="#111" stroke-width="4.2" stroke-linejoin="round" />
        <polygon points="146,124 184,154 176,102" fill="#be123c" stroke="#111" stroke-width="4.2" stroke-linejoin="round" />
        <!-- Gondola Underneath -->
        <rect x="76" y="138" width="52" height="22" rx="6" fill="#475569" stroke="#111" stroke-width="4" />
        <!-- Giant Sleek Zeppelin Body -->
        <ellipse cx="102" cy="98" rx="70" ry="48" fill="url(#hildaGrad)" stroke="#111" stroke-width="5" />
        <!-- Gold & Cream Racing Stripe -->
        <path d="M 38 98 Q 102 80 168 98" fill="none" stroke="#fde047" stroke-width="9" />
        <path d="M 38 98 Q 102 80 168 98" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="6 6" />
        <!-- Spinning Nose Propeller -->
        <rect x="18" y="88" width="16" height="20" rx="4" fill="#facc15" stroke="#111" stroke-width="3.8" />
        <ellipse cx="20" cy="98" rx="5" ry="42" fill="rgba(226,232,240,0.85)" stroke="#111" stroke-width="3.5" />
        <!-- Hilda's Mischievous Cartoon Face -->
        <ellipse cx="72" cy="86" rx="13" ry="16" fill="#ffffff" stroke="#111" stroke-width="3.8" />
        <ellipse cx="104" cy="86" rx="13" ry="16" fill="#ffffff" stroke="#111" stroke-width="3.8" />
        <circle cx="69" cy="87" r="5.5" fill="#111" />
        <circle cx="101" cy="87" r="5.5" fill="#111" />
        <path d="M 56 70 Q 72 62 86 72 M 90 72 Q 104 62 120 70" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" />
        <!-- Cheeky Grin + Crescent Moon Badge -->
        <path d="M 62 110 Q 86 128 112 110" fill="none" stroke="#111" stroke-width="4.2" stroke-linecap="round" />
        <path d="M 142 82 A 14 14 0 1 0 142 114 A 10 10 0 1 1 142 82 Z" fill="#fef08a" stroke="#111" stroke-width="2.5" />
      `);

    case 'rat_tank': // Werner Werman
      return wrap(`
        <!-- Werner Mouse Pilot Popping Out Top -->
        <circle cx="72" cy="54" r="18" fill="#9ca3af" stroke="#111" stroke-width="4" />
        <circle cx="72" cy="54" r="10" fill="#fca5a5" />
        <circle cx="128" cy="54" r="18" fill="#9ca3af" stroke="#111" stroke-width="4" />
        <circle cx="128" cy="54" r="10" fill="#fca5a5" />
        <circle cx="100" cy="68" r="26" fill="#d1d5db" stroke="#111" stroke-width="4.5" />
        <!-- Vintage Pickelhaube Helmet + Spike -->
        <path d="M 74 58 C 76 34, 124 34, 126 58 Z" fill="#475569" stroke="#111" stroke-width="4" />
        <polygon points="94,38 100,14 106,38" fill="#facc15" stroke="#111" stroke-width="3.5" />
        <!-- Aviator Goggles -->
        <rect x="76" y="58" width="21" height="14" rx="4" fill="#38bdf8" stroke="#111" stroke-width="3.5" />
        <rect x="103" y="58" width="21" height="14" rx="4" fill="#38bdf8" stroke="#111" stroke-width="3.5" />
        <!-- Mouse Whiskers & Smirk -->
        <circle cx="100" cy="78" r="5" fill="#111" />
        <path d="M 86 84 Q 100 92 114 84" fill="none" stroke="#111" stroke-width="3.5" />

        <!-- Heavy Iron Cannon Barrel -->
        <rect x="10" y="106" width="38" height="22" rx="4" fill="#334155" stroke="#111" stroke-width="4.5" />
        <ellipse cx="14" cy="117" rx="6" ry="11" fill="#0f172a" stroke="#111" stroke-width="3.5" />
        <!-- Vintage Red & Cream Tin Soup Can Tank! -->
        <rect x="42" y="88" width="124" height="72" rx="10" fill="#dc2626" stroke="#111" stroke-width="5" />
        <rect x="46" y="116" width="116" height="32" fill="#fef3c7" stroke="#111" stroke-width="3.5" />
        <ellipse cx="104" cy="132" rx="22" ry="11" fill="#facc15" stroke="#111" stroke-width="3" />
        <!-- Open Tin Can Lid -->
        <ellipse cx="104" cy="88" rx="62" ry="10" fill="#cbd5e1" stroke="#111" stroke-width="4" />
        <!-- Armored Tank Wheels -->
        <circle cx="62" cy="166" r="18" fill="#475569" stroke="#111" stroke-width="4.5" />
        <circle cx="62" cy="166" r="7" fill="#facc15" stroke="#111" stroke-width="3" />
        <circle cx="104" cy="166" r="18" fill="#475569" stroke="#111" stroke-width="4.5" />
        <circle cx="104" cy="166" r="7" fill="#facc15" stroke="#111" stroke-width="3" />
        <circle cx="146" cy="166" r="18" fill="#475569" stroke="#111" stroke-width="4.5" />
        <circle cx="146" cy="166" r="7" fill="#facc15" stroke="#111" stroke-width="3" />
      `);

    case 'giant_robot': // Dr. Kahl's Robot
      return wrap(`
        <defs>
          <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#64748b" />
            <stop offset="45%" stop-color="#cbd5e1" />
            <stop offset="100%" stop-color="#475569" />
          </linearGradient>
        </defs>
        <!-- Laser Antenna -->
        <line x1="100" y1="12" x2="100" y2="34" stroke="#111" stroke-width="6" />
        <circle cx="100" cy="12" r="10" fill="#ef4444" stroke="#111" stroke-width="3.8" />
        <!-- Giant Steel Robot Arms -->
        <rect x="16" y="96" width="26" height="58" rx="8" fill="url(#metalGrad)" stroke="#111" stroke-width="4.5" />
        <rect x="158" y="96" width="26" height="58" rx="8" fill="url(#metalGrad)" stroke="#111" stroke-width="4.5" />
        <!-- Massive Robot Chest -->
        <rect x="42" y="92" width="116" height="84" rx="10" fill="url(#metalGrad)" stroke="#111" stroke-width="5" />
        <!-- Open Chest Hatch with Glowing Heart Core! -->
        <rect x="66" y="108" width="68" height="50" rx="6" fill="#0f172a" stroke="#111" stroke-width="4" />
        <path d="M 100 150 C 78 134, 78 116, 92 116 C 97 116, 100 122, 100 122 C 100 122, 103 116, 108 116 C 122 116, 122 134, 100 150 Z" fill="#ec4899" stroke="#f9a8d4" stroke-width="3" />
        <!-- Retro Tin Robot Head -->
        <path d="M 52 54 C 52 28, 148 28, 148 54 L 148 92 L 52 92 Z" fill="url(#metalGrad)" stroke="#111" stroke-width="5" />
        <!-- Glowing Yellow Laser Eyes -->
        <rect x="64" y="48" width="28" height="20" rx="4" fill="#facc15" stroke="#111" stroke-width="3.8" />
        <rect x="108" y="48" width="28" height="20" rx="4" fill="#facc15" stroke="#111" stroke-width="3.8" />
        <circle cx="78" cy="58" r="4.5" fill="#dc2626" />
        <circle cx="122" cy="58" r="4.5" fill="#dc2626" />
        <!-- Grated Metal Jaw -->
        <rect x="66" y="74" width="68" height="14" rx="3" fill="#fef08a" stroke="#111" stroke-width="3.5" />
        <path d="M 80 74 L 80 88 M 94 74 L 94 88 M 108 74 L 108 88 M 122 74 L 122 88" stroke="#111" stroke-width="3" />
      `);

    case 'ghost_train': // Phantom Express (World 4 Boss)
      return wrap(`
        <!-- Eerie Ectoplasm Steam Cloud -->
        <path d="M 48 54 C 24 38, 36 12, 64 18 C 78 4, 114 10, 112 32 C 128 36, 122 58, 96 54 Z" fill="#a855f7" stroke="#111" stroke-width="4" opacity="0.9" />
        <circle cx="74" cy="28" r="8" fill="#5eead4" opacity="0.7" />
        <!-- Tall Smokestack -->
        <polygon points="52,48 86,48 78,80 60,80" fill="#4c1d95" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
        <!-- Conductor Cab -->
        <rect x="116" y="48" width="58" height="54" rx="6" fill="#581c87" stroke="#111" stroke-width="4.5" />
        <rect x="128" y="60" width="34" height="26" rx="4" fill="#fef08a" stroke="#111" stroke-width="3.5" />
        <!-- Main Haunted Boiler Body -->
        <rect x="34" y="74" width="140" height="76" rx="12" fill="#7e22ce" stroke="#111" stroke-width="5" />
        <!-- Glowing Haunted Eyes on Front -->
        <ellipse cx="64" cy="104" rx="15" ry="18" fill="#fef08a" stroke="#111" stroke-width="4" />
        <ellipse cx="100" cy="104" rx="15" ry="18" fill="#fef08a" stroke="#111" stroke-width="4" />
        <circle cx="61" cy="106" r="6" fill="#111" />
        <circle cx="97" cy="106" r="6" fill="#111" />
        <!-- Wicked Cowcatcher Iron-Tooth Jaw -->
        <polygon points="10,152 38,118 42,152" fill="#facc15" stroke="#111" stroke-width="4.2" stroke-linejoin="round" />
        <path d="M 52 132 Q 82 148 112 132 Z" fill="#fef08a" stroke="#111" stroke-width="3.5" />
        <!-- Ghostly Glowing Wheels -->
        <circle cx="60" cy="160" r="18" fill="#2dd4bf" stroke="#111" stroke-width="4.5" />
        <circle cx="104" cy="160" r="18" fill="#2dd4bf" stroke="#111" stroke-width="4.5" />
        <circle cx="148" cy="160" r="18" fill="#2dd4bf" stroke="#111" stroke-width="4.5" />
        <line x1="60" y1="160" x2="148" y2="160" stroke="#facc15" stroke-width="6" stroke-linecap="round" />
      `);

    // =========================================================================
    // WORLD 5: INKWELL CASINO — PIP & DOT, CHIPS BETTIGAN, KING DICE & THE DEVIL
    // =========================================================================
    case 'domino': // Pip & Dot
      return wrap(`
        <!-- Classic White Cartoon Gloves -->
        <circle cx="34" cy="104" r="15" fill="#ffffff" stroke="#111" stroke-width="4" />
        <circle cx="166" cy="104" r="15" fill="#ffffff" stroke="#111" stroke-width="4" />
        <!-- Ivory Double Domino Slab -->
        <rect x="48" y="24" width="104" height="152" rx="14" fill="#f8fafc" stroke="#111" stroke-width="5.5" />
        <line x1="48" y1="100" x2="152" y2="100" stroke="#111" stroke-width="6" />
        <!-- Top Half: Pip (Smug Bowtie Gent) -->
        <ellipse cx="82" cy="54" rx="12" ry="15" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <ellipse cx="118" cy="54" rx="12" ry="15" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <circle cx="82" cy="55" r="5.5" fill="#111" />
        <circle cx="118" cy="55" r="5.5" fill="#111" />
        <path d="M 78 78 Q 100 90 122 78" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" />
        <!-- Red Bowtie -->
        <polygon points="84,88 100,96 84,104" fill="#dc2626" stroke="#111" stroke-width="2.5" />
        <polygon points="116,88 100,96 116,104" fill="#dc2626" stroke="#111" stroke-width="2.5" />
        <!-- Bottom Half: Dot (Glamorous Pips & Eyes) -->
        <circle cx="68" cy="120" r="8" fill="#dc2626" />
        <circle cx="132" cy="120" r="8" fill="#dc2626" />
        <ellipse cx="86" cy="138" rx="10" ry="12" fill="#ffffff" stroke="#111" stroke-width="3.2" />
        <ellipse cx="114" cy="138" rx="10" ry="12" fill="#ffffff" stroke="#111" stroke-width="3.2" />
        <circle cx="86" cy="139" r="4.5" fill="#111" />
        <circle cx="114" cy="139" r="4.5" fill="#111" />
        <path d="M 88 160 Q 100 168 112 160" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round" />
      `);

    case 'poker_chips': // Chips Bettigan
      return wrap(`
        <!-- Tall Stack of Striped Casino Poker Chips -->
        <ellipse cx="100" cy="162" rx="58" ry="20" fill="#1d4ed8" stroke="#111" stroke-width="4.5" />
        <ellipse cx="100" cy="138" rx="58" ry="20" fill="#f8fafc" stroke="#111" stroke-width="4.5" />
        <ellipse cx="100" cy="114" rx="58" ry="20" fill="#dc2626" stroke="#111" stroke-width="4.5" />
        <!-- Red Cowboy Bandana -->
        <polygon points="62,98 138,98 100,126" fill="#b91c1c" stroke="#111" stroke-width="4" stroke-linejoin="round" />
        <!-- Gold Face Chip -->
        <ellipse cx="100" cy="78" rx="52" ry="28" fill="#facc15" stroke="#111" stroke-width="4.8" />
        <!-- Grizzled Cowboy Eyes & Mustache -->
        <ellipse cx="82" cy="72" rx="10" ry="12" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <ellipse cx="118" cy="72" rx="10" ry="12" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <circle cx="82" cy="73" r="4.5" fill="#111" />
        <circle cx="118" cy="73" r="4.5" fill="#111" />
        <path d="M 68 88 Q 84 78 100 88 Q 116 78 132 88 Q 116 98 100 92 Q 84 98 68 88 Z" fill="#78350f" stroke="#111" stroke-width="3" />
        <!-- Ten-Gallon Cowboy Hat! -->
        <ellipse cx="100" cy="48" rx="68" ry="14" fill="#92400e" stroke="#111" stroke-width="4.5" />
        <path d="M 64 46 L 74 16 Q 100 26 126 16 L 136 46 Z" fill="#b45309" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
        <path d="M 66 40 L 134 40" stroke="#facc15" stroke-width="6" />
      `);

    case 'dice_boss': // King Dice
      return wrap(`
        <!-- Royal Purple Tuxedo & Lavish Lapels -->
        <path d="M 48 112 L 152 112 L 140 180 L 60 180 Z" fill="#6b21a8" stroke="#111" stroke-width="5" stroke-linejoin="round" />
        <polygon points="80,112 120,112 100,152" fill="#ffffff" stroke="#111" stroke-width="3.5" />
        <polygon points="62,112 86,112 96,144 74,140" fill="#a855f7" stroke="#111" stroke-width="3.5" />
        <polygon points="138,112 114,112 104,144 126,140" fill="#a855f7" stroke="#111" stroke-width="3.5" />
        <!-- Purple Bow Tie -->
        <polygon points="82,112 100,122 82,132" fill="#c084fc" stroke="#111" stroke-width="3" />
        <polygon points="118,112 100,122 118,132" fill="#c084fc" stroke="#111" stroke-width="3" />
        <!-- White Gloved Presenting Hands -->
        <circle cx="34" cy="144" r="16" fill="#ffffff" stroke="#111" stroke-width="4" />
        <circle cx="166" cy="144" r="16" fill="#ffffff" stroke="#111" stroke-width="4" />

        <!-- Iconic Giant 3D Die Head! -->
        <polygon points="148,26 168,38 168,108 148,116" fill="#cbd5e1" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
        <circle cx="158" cy="54" r="4.5" fill="#111" />
        <circle cx="158" cy="74" r="4.5" fill="#111" />
        <circle cx="158" cy="94" r="4.5" fill="#111" />
        <rect x="46" y="24" width="104" height="92" rx="12" fill="#ffffff" stroke="#111" stroke-width="5" />
        <!-- Hypnotic Bright-Green Catlike Eyes -->
        <ellipse cx="78" cy="58" rx="14" ry="17" fill="#4ade80" stroke="#111" stroke-width="3.8" />
        <ellipse cx="118" cy="58" rx="14" ry="17" fill="#4ade80" stroke="#111" stroke-width="3.8" />
        <ellipse cx="78" cy="59" rx="5" ry="9" fill="#111" />
        <ellipse cx="118" cy="59" rx="5" ry="9" fill="#111" />
        <!-- Smooth Thick Eyebrows & Thin Slick Purple Mustache -->
        <path d="M 58 40 Q 78 30 94 42 M 138 40 Q 118 30 102 42" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round" />
        <path d="M 68 82 Q 98 70 128 82" fill="none" stroke="#6b21a8" stroke-width="5.5" stroke-linecap="round" />
        <!-- Dazzling Wide Grin -->
        <path d="M 64 88 Q 98 114 132 88 Z" fill="#ffffff" stroke="#111" stroke-width="3.8" stroke-linejoin="round" />
        <path d="M 78 90 L 78 100 M 92 91 L 92 102 M 106 91 L 106 102 M 120 90 L 120 99" stroke="#111" stroke-width="2.5" />
      `);

    case 'devil': // The Devil (Final Boss!)
    default:
      return wrap(`
        <!-- Flickering Inkwell Flames Behind -->
        <path d="M 28 176 Q 16 144 38 128 Q 30 150 48 156 Q 50 126 70 144 L 68 176 Z" fill="#f97316" stroke="#dc2626" stroke-width="3" />
        <path d="M 172 176 Q 184 144 162 128 Q 170 150 152 156 Q 150 126 130 144 L 132 176 Z" fill="#f97316" stroke="#dc2626" stroke-width="3" />

        <!-- Golden Pitchfork / Trident -->
        <line x1="170" y1="36" x2="170" y2="178" stroke="#111" stroke-width="11" stroke-linecap="round" />
        <line x1="170" y1="36" x2="170" y2="178" stroke="#facc15" stroke-width="6" stroke-linecap="round" />
        <path d="M 150 22 L 150 52 L 190 52 L 190 22 M 170 14 L 170 52" fill="none" stroke="#111" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 150 22 L 150 52 L 190 52 L 190 22 M 170 14 L 170 52" fill="none" stroke="#facc15" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Towering Shaggy Charcoal-Black Furry Body -->
        <path d="M 46 176 C 38 134, 54 102, 96 100 C 138 102, 154 134, 146 176 Z" fill="#18181b" stroke="#111" stroke-width="5" />
        <!-- Fluffy Gray Fur Chest Tuft -->
        <path d="M 74 114 Q 96 104 118 114 L 110 156 Q 96 168 82 156 Z" fill="#4b5563" stroke="#111" stroke-width="3.5" />

        <!-- Massive Sweeping Ivory Demon Horns -->
        <path d="M 68 58 C 30 42, 20 14, 42 10 C 52 24, 62 36, 78 44 Z" fill="#f1f5f9" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
        <path d="M 124 58 C 162 42, 172 14, 150 10 C 140 24, 130 36, 114 44 Z" fill="#f1f5f9" stroke="#111" stroke-width="4.5" stroke-linejoin="round" />
        <!-- Pointed Bat Ears -->
        <polygon points="56,64 26,60 52,82" fill="#18181b" stroke="#111" stroke-width="4" />
        <polygon points="136,64 166,60 140,82" fill="#18181b" stroke="#111" stroke-width="4" />

        <!-- Devil's Furry Head -->
        <ellipse cx="96" cy="76" rx="40" ry="36" fill="#18181b" stroke="#111" stroke-width="5" />
        <!-- Glowing Yellow Eyes + Red Slit Pupils -->
        <ellipse cx="80" cy="70" rx="14" ry="17" fill="#facc15" stroke="#111" stroke-width="3.8" />
        <ellipse cx="112" cy="70" rx="14" ry="17" fill="#facc15" stroke="#111" stroke-width="3.8" />
        <ellipse cx="80" cy="71" rx="4.5" ry="10" fill="#dc2626" />
        <ellipse cx="112" cy="71" rx="4.5" ry="10" fill="#dc2626" />
        <path d="M 62 52 L 92 62 M 130 52 L 100 62" stroke="#111" stroke-width="5" stroke-linecap="round" />
        <!-- Wicked Fang Grin -->
        <path d="M 68 92 Q 96 116 124 92 Q 96 100 68 92 Z" fill="#ffffff" stroke="#111" stroke-width="3.8" stroke-linejoin="round" />
        <polygon points="78,94 84,104 90,95" fill="#ffffff" stroke="#111" stroke-width="2" />
        <polygon points="102,95 108,104 114,94" fill="#ffffff" stroke="#111" stroke-width="2" />
      `);
  }
}
