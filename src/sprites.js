// Crisp blocky pixel-art SVG sprites for Hero and Biome Monsters

export function renderHeroSVG(swordColor = '#b07d4f', armorColor = '#2ea8c9', helmetColor = null) {
  return `
    <svg viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
      <!-- Shadow -->
      <rect x="16" y="57" width="28" height="5" fill="rgba(0,0,0,0.35)" />
      <!-- Legs -->
      <rect x="20" y="42" width="9" height="16" fill="#2c3e75" />
      <rect x="31" y="42" width="9" height="16" fill="#243361" />
      <!-- Boots -->
      <rect x="20" y="53" width="9" height="5" fill="#4b5563" />
      <rect x="31" y="53" width="9" height="5" fill="#374151" />
      <!-- Torso / Armor -->
      <rect x="19" y="24" width="22" height="19" fill="${armorColor}" />
      <rect x="21" y="26" width="18" height="4" fill="rgba(255,255,255,0.2)" />
      <rect x="27" y="32" width="6" height="6" fill="#fde047" />
      <!-- Left Arm -->
      <rect x="12" y="24" width="7" height="16" fill="${armorColor}" />
      <rect x="12" y="36" width="7" height="5" fill="#f1c29b" />
      <!-- Right Arm -->
      <rect x="41" y="24" width="7" height="15" fill="${armorColor}" />
      <rect x="41" y="35" width="7" height="5" fill="#f1c29b" />
      <!-- Sword -->
      <rect x="47" y="31" width="5" height="5" fill="#7c4a21" />
      <rect x="45" y="27" width="9" height="4" fill="#fbbf24" />
      <rect x="48" y="8" width="5" height="19" fill="${swordColor}" />
      <rect x="49" y="8" width="2" height="18" fill="rgba(255,255,255,0.45)" />
      <rect x="49" y="5" width="3" height="3" fill="${swordColor}" />
      <!-- Head -->
      <rect x="20" y="7" width="20" height="17" fill="#f1c29b" />
      <!-- Hair or Helmet -->
      ${
        helmetColor
          ? `<rect x="19" y="5" width="22" height="8" fill="${helmetColor}" />
             <rect x="19" y="13" width="4" height="7" fill="${helmetColor}" />
             <rect x="37" y="13" width="4" height="7" fill="${helmetColor}" />
             <rect x="27" y="9" width="6" height="5" fill="rgba(255,255,255,0.35)" />`
          : `<rect x="20" y="6" width="20" height="6" fill="#4a2e1b" />
             <rect x="20" y="11" width="3" height="4" fill="#4a2e1b" />
             <rect x="37" y="11" width="3" height="4" fill="#4a2e1b" />`
      }
      <!-- Eyes -->
      <rect x="24" y="15" width="4" height="4" fill="#ffffff" />
      <rect x="26" y="16" width="2" height="3" fill="#1e3a8a" />
      <rect x="33" y="15" width="4" height="4" fill="#ffffff" />
      <rect x="35" y="16" width="2" height="3" fill="#1e3a8a" />
      <!-- Smile -->
      <rect x="27" y="21" width="6" height="2" fill="#8b4d32" />
    </svg>
  `;
}

export function renderMonsterSVG(monster) {
  const { primary, secondary, accent, eye, boss } = monster.colors;
  const crown = boss
    ? `<rect x="18" y="3" width="28" height="7" fill="#facc15" />
       <rect x="18" y="0" width="5" height="4" fill="#facc15" />
       <rect x="29" y="0" width="6" height="4" fill="#facc15" />
       <rect x="41" y="0" width="5" height="4" fill="#facc15" />
       <rect x="30" y="5" width="4" height="3" fill="#ef4444" />`
    : '';

  if (monster.shape === 'slime') {
    return `
      <svg viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
        <rect x="12" y="56" width="40" height="5" fill="rgba(0,0,0,0.35)" />
        ${crown}
        <rect x="12" y="20" width="40" height="36" fill="${primary}" />
        <rect x="16" y="24" width="32" height="28" fill="${secondary}" />
        <rect x="15" y="22" width="10" height="5" fill="rgba(255,255,255,0.35)" />
        <!-- Eyes -->
        <rect x="20" y="32" width="7" height="7" fill="${eye}" />
        <rect x="37" y="32" width="7" height="7" fill="${eye}" />
        <rect x="22" y="34" width="3" height="3" fill="#fff" />
        <rect x="39" y="34" width="3" height="3" fill="#fff" />
        <!-- Mouth -->
        <rect x="27" y="44" width="10" height="4" fill="${accent}" />
      </svg>
    `;
  }

  if (monster.shape === 'golem') {
    return `
      <svg viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
        <rect x="10" y="57" width="44" height="5" fill="rgba(0,0,0,0.4)" />
        ${crown}
        <!-- Legs -->
        <rect x="18" y="44" width="11" height="14" fill="${secondary}" />
        <rect x="35" y="44" width="11" height="14" fill="${secondary}" />
        <!-- Big Torso -->
        <rect x="14" y="20" width="36" height="26" fill="${primary}" />
        <rect x="22" y="26" width="20" height="12" fill="${accent}" />
        <!-- Heavy Arms -->
        <rect x="4" y="22" width="10" height="26" fill="${secondary}" />
        <rect x="50" y="22" width="10" height="26" fill="${secondary}" />
        <!-- Head -->
        <rect x="21" y="9" width="22" height="14" fill="${primary}" />
        <rect x="24" y="13" width="5" height="4" fill="${eye}" />
        <rect x="35" y="13" width="5" height="4" fill="${eye}" />
        <rect x="29" y="18" width="6" height="4" fill="${secondary}" />
      </svg>
    `;
  }

  if (monster.shape === 'dino') {
    return `
      <svg viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
        <rect x="12" y="57" width="40" height="5" fill="rgba(0,0,0,0.4)" />
        ${crown}
        <!-- Tail -->
        <rect x="44" y="36" width="14" height="8" fill="${secondary}" />
        <rect x="52" y="32" width="8" height="6" fill="${accent}" />
        <!-- Legs -->
        <rect x="22" y="45" width="8" height="13" fill="${secondary}" />
        <rect x="34" y="45" width="8" height="13" fill="${secondary}" />
        <!-- Body -->
        <rect x="20" y="26" width="26" height="21" fill="${primary}" />
        <rect x="20" y="32" width="10" height="12" fill="${accent}" />
        <!-- Head / Jaw -->
        <rect x="10" y="10" width="24" height="16" fill="${primary}" />
        <rect x="8" y="19" width="14" height="6" fill="${secondary}" />
        <!-- Teeth -->
        <rect x="10" y="19" width="3" height="3" fill="#fff" />
        <rect x="15" y="19" width="3" height="3" fill="#fff" />
        <!-- Eye -->
        <rect x="17" y="13" width="5" height="4" fill="${eye}" />
        <!-- Tiny T-Rex Arm -->
        <rect x="14" y="31" width="7" height="4" fill="${secondary}" />
      </svg>
    `;
  }

  // Default: Flying / Dragon / Cosmic Creature
  return `
    <svg viewBox="0 0 64 64" width="100%" height="100%" shape-rendering="crispEdges">
      <rect x="16" y="57" width="32" height="4" fill="rgba(0,0,0,0.35)" />
      ${crown}
      <!-- Wings -->
      <rect x="4" y="18" width="16" height="14" fill="${secondary}" />
      <rect x="8" y="14" width="10" height="6" fill="${accent}" />
      <rect x="44" y="18" width="16" height="14" fill="${secondary}" />
      <rect x="46" y="14" width="10" height="6" fill="${accent}" />
      <!-- Body -->
      <rect x="20" y="20" width="24" height="24" fill="${primary}" />
      <rect x="25" y="26" width="14" height="12" fill="${accent}" />
      <!-- Head -->
      <rect x="21" y="9" width="22" height="14" fill="${primary}" />
      <rect x="24" y="14" width="5" height="4" fill="${eye}" />
      <rect x="35" y="14" width="5" height="4" fill="${eye}" />
      <!-- Feet / Claws -->
      <rect x="22" y="44" width="6" height="8" fill="${secondary}" />
      <rect x="36" y="44" width="6" height="8" fill="${secondary}" />
    </svg>
  `;
}
