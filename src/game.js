import { BIOMES, SWORDS, ARMORS, CONSUMABLES } from './questions.js';
import { renderHeroSVG, renderMonsterSVG } from './sprites.js';
import { audio } from './audio.js';

const SAVE_KEY = 'blockquest_science_v1';

const DEFAULT_STATE = {
  level: 1,
  xp: 0,
  emeralds: 10,
  swordId: 'wood',
  ownedSwords: ['wood'],
  armorId: 'tunic',
  ownedArmors: ['tunic'],
  potions: 1,
  torches: 2,
  completedBiomes: [],
  discoveredFacts: [], // { biome, fact }
};

let state = loadState();

// Active battle state
let battle = null;

// DOM helpers
const $ = (id) => document.getElementById(id);

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function getSword() {
  return SWORDS.find((s) => s.id === state.swordId) || SWORDS[0];
}

function getArmor() {
  return ARMORS.find((a) => a.id === state.armorId) || ARMORS[0];
}

function xpForNextLevel(lvl) {
  return lvl * 50;
}

function addXP(amount) {
  state.xp += amount;
  let leveledUp = false;
  while (state.xp >= xpForNextLevel(state.level)) {
    state.xp -= xpForNextLevel(state.level);
    state.level += 1;
    state.emeralds += 15;
    leveledUp = true;
  }
  return leveledUp;
}

function recordFact(biomeName, fact) {
  if (!state.discoveredFacts.some((f) => f.fact === fact)) {
    state.discoveredFacts.unshift({ biome: biomeName, fact });
  }
}

// ==========================================
// RENDER HUD & WORLD MAP
// ==========================================
function renderHUD() {
  const needed = xpForNextLevel(state.level);
  const pct = Math.min(100, Math.round((state.xp / needed) * 100));
  $('hud-level').textContent = state.level;
  $('hud-xp-fill').style.width = `${pct}%`;
  $('hud-xp-text').textContent = `${state.xp} / ${needed} XP`;
  $('hud-emeralds').textContent = state.emeralds;
}

function renderMap() {
  const sword = getSword();
  const armor = getArmor();

  $('map-hero-sprite').innerHTML = renderHeroSVG(sword.color, armor.color, armor.helmet);
  $('map-sword-label').textContent = `${sword.emoji} ${sword.name} (${sword.dmg} DMG)`;
  $('map-armor-label').textContent = `${armor.emoji} ${armor.name} (${armor.maxHp} HP)`;
  $('map-potions-label').textContent = `🧪 ${state.potions} Potion${state.potions === 1 ? '' : 's'}`;
  $('map-torches-label').textContent = `🔥 ${state.torches} Torch Hint${state.torches === 1 ? '' : 's'}`;

  const grid = $('biome-grid');
  grid.innerHTML = '';

  BIOMES.forEach((biome) => {
    const unlocked = !biome.unlockReq || state.completedBiomes.includes(biome.unlockReq);
    const completed = state.completedBiomes.includes(biome.id);

    const card = document.createElement('div');
    card.className = `biome-card${unlocked ? '' : ' locked'}`;
    card.style.background = biome.cardBg;

    const statusBadge = completed
      ? '⭐ Cleared'
      : unlocked
        ? '⚔️ Play!'
        : '🔒 Locked';

    card.innerHTML = `
      <div class="biome-header">
        <div class="biome-title">${biome.icon} ${biome.name}</div>
        <div class="biome-badge">${statusBadge}</div>
      </div>
      <div class="biome-topic">Science Topic: ${biome.topic}</div>
      <div class="biome-footer">
        <span>Boss: ${biome.monsters[biome.monsters.length - 1].name}</span>
        <span>💎 +${biome.rewardEmeralds}</span>
      </div>
    `;

    card.addEventListener('click', () => {
      if (!unlocked) {
        audio.playHurt();
        return;
      }
      audio.playClick();
      startBiome(biome.id);
    });

    grid.appendChild(card);
  });
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
  $(screenId).classList.add('active');
}

// ==========================================
// BATTLE ENGINE
// ==========================================
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startBiome(biomeId) {
  const biome = BIOMES.find((b) => b.id === biomeId);
  if (!biome) return;

  const armor = getArmor();
  battle = {
    biome,
    stageIndex: 0,
    heroHp: armor.maxHp,
    heroMaxHp: armor.maxHp,
    monsterHp: biome.monsters[0].hp,
    monsterMaxHp: biome.monsters[0].hp,
    streak: 0,
    questionQueue: shuffle(biome.questions),
    currentQuestion: null,
    answered: false,
    usedTorchThisTurn: false,
    earnedEmeralds: 0,
    earnedXP: 0,
    correctCount: 0,
  };

  // Style arena for biome
  const arena = $('battle-arena');
  arena.querySelector('.arena-sky').style.background = biome.skyBg;
  arena.querySelector('.arena-ground').style.background = biome.groundBg;

  showScreen('screen-battle');
  loadStage();
}

function loadStage() {
  const monster = battle.biome.monsters[battle.stageIndex];
  battle.monsterHp = monster.hp;
  battle.monsterMaxHp = monster.hp;

  const sword = getSword();
  const armor = getArmor();

  $('battle-stage-label').textContent = `${battle.biome.icon} ${battle.biome.name} — Stage ${battle.stageIndex + 1} / ${battle.biome.monsters.length}${monster.isBoss ? ' (BOSS!)' : ''}`;
  $('battle-hero-sprite').innerHTML = renderHeroSVG(sword.color, armor.color, armor.helmet);
  $('battle-hero-name').textContent = `Hero (Lv ${state.level})`;

  $('battle-monster-sprite').innerHTML = renderMonsterSVG(monster);
  $('battle-monster-name').textContent = monster.isBoss ? `👑 ${monster.name}` : monster.name;

  $('battle-callout').textContent = monster.isBoss ? 'BOSS BATTLE!' : 'FIGHT!';
  updateBattleStats();
  nextQuestion();
}

function updateBattleStats() {
  // Hearts
  const heartsEl = $('hero-hearts');
  let heartsHTML = '';
  for (let i = 0; i < battle.heroMaxHp; i++) {
    heartsHTML += i < battle.heroHp ? '❤️' : '🖤';
  }
  heartsEl.textContent = heartsHTML;

  // Monster HP
  const pct = Math.max(0, Math.round((battle.monsterHp / battle.monsterMaxHp) * 100));
  $('monster-hp-fill').style.width = `${pct}%`;
  $('monster-hp-text').textContent = `${Math.max(0, battle.monsterHp)} / ${battle.monsterMaxHp} HP`;

  // Streak
  const combo = $('combo-pill');
  combo.textContent = battle.streak >= 2
    ? `🔥 Streak: ${battle.streak} (CRIT READY!)`
    : `🔥 Streak: ${battle.streak}`;
  combo.classList.toggle('hot', battle.streak >= 2);

  // Tools
  $('battle-potion-count').textContent = state.potions;
  $('battle-torch-count').textContent = state.torches;
  $('btn-use-potion').disabled = state.potions <= 0 || battle.heroHp >= battle.heroMaxHp || battle.answered;
  $('btn-use-torch').disabled = state.torches <= 0 || battle.usedTorchThisTurn || battle.answered;
}

function nextQuestion() {
  if (battle.questionQueue.length === 0) {
    battle.questionQueue = shuffle(battle.biome.questions);
  }
  battle.currentQuestion = battle.questionQueue.pop();
  battle.answered = false;
  battle.usedTorchThisTurn = false;

  $('fact-panel').classList.add('hidden');
  $('question-panel').classList.remove('hidden');
  $('question-topic').textContent = `${battle.biome.icon} ${battle.biome.topic}`;
  $('question-text').textContent = battle.currentQuestion.q;

  const grid = $('answers-grid');
  grid.innerHTML = '';

  const letters = ['1', '2', '3', '4'];
  battle.currentQuestion.choices.forEach((choice, idx) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.dataset.index = idx;
    btn.innerHTML = `<span class="answer-key">${letters[idx]}</span><span>${choice}</span>`;
    btn.addEventListener('click', () => handleAnswer(idx));
    grid.appendChild(btn);
  });

  updateBattleStats();
}

function spawnParticles(side, color, count = 10) {
  const fx = $('fx-layer');
  const startX = side === 'monster' ? 75 : 22;
  const startY = 48;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'pixel-particle';
    p.style.left = `${startX}%`;
    p.style.top = `${startY}%`;
    p.style.background = color;
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 35 + Math.random() * 55;
    p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    p.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    fx.appendChild(p);
    setTimeout(() => p.remove(), 680);
  }
}

function spawnFloatingText(side, text, cls = '') {
  const fx = $('fx-layer');
  const el = document.createElement('div');
  el.className = `floating-dmg ${cls}`;
  el.textContent = text;
  el.style.left = side === 'monster' ? '68%' : '18%';
  el.style.top = '34%';
  fx.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function triggerAnim(el, className) {
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
  setTimeout(() => el.classList.remove(className), 450);
}

function handleAnswer(selectedIndex) {
  if (!battle || battle.answered) return;
  battle.answered = true;

  const q = battle.currentQuestion;
  const isCorrect = selectedIndex === q.answer;
  const buttons = $('answers-grid').querySelectorAll('.answer-btn');

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) btn.classList.add('correct');
    else if (idx === selectedIndex && !isCorrect) btn.classList.add('wrong');
  });

  recordFact(battle.biome.name, q.fact);

  const heroSprite = $('battle-hero-sprite');
  const monsterSprite = $('battle-monster-sprite');
  const arena = $('battle-arena');
  const factPanel = $('fact-panel');

  if (isCorrect) {
    battle.streak += 1;
    battle.correctCount += 1;
    const sword = getSword();
    const isCrit = battle.streak >= 3;
    const dmg = isCrit ? sword.dmg * 2 : sword.dmg;

    battle.monsterHp -= dmg;
    battle.earnedEmeralds += isCrit ? 6 : 4;
    battle.earnedXP += isCrit ? 14 : 10;

    triggerAnim(heroSprite, 'anim-attack-right');
    triggerAnim(monsterSprite, 'anim-hit');
    if (isCrit) {
      audio.playCrit();
      triggerAnim(arena, 'anim-arena-shake');
      spawnParticles('monster', '#facc15', 14);
      spawnFloatingText('monster', `CRIT -${dmg}!`, 'crit');
      $('battle-callout').textContent = '💥 CRITICAL HIT!';
    } else {
      audio.playHit();
      spawnParticles('monster', '#4ade80', 10);
      spawnFloatingText('monster', `-${dmg} HP`);
      $('battle-callout').textContent = '⚔️ NICE HIT!';
    }

    factPanel.classList.remove('wrong-fact');
    $('fact-header').textContent = isCrit
      ? `💥 CRITICAL HIT (-${dmg} HP)! Science Fact:`
      : `⚔️ DIRECT HIT (-${dmg} HP)! Science Fact:`;
  } else {
    battle.streak = 0;
    const monster = battle.biome.monsters[battle.stageIndex];
    const dmg = monster.isBoss ? 2 : 1;
    battle.heroHp = Math.max(0, battle.heroHp - dmg);

    audio.playHurt();
    triggerAnim(monsterSprite, 'anim-attack-left');
    triggerAnim(heroSprite, 'anim-hit');
    triggerAnim(arena, 'anim-arena-shake');
    spawnParticles('hero', '#ef4444', 10);
    spawnFloatingText('hero', `-${dmg} ❤️`, 'hero-hurt');
    $('battle-callout').textContent = '💥 OUCH!';

    factPanel.classList.add('wrong-fact');
    $('fact-header').textContent = `🛡️ Oops! The answer was "${q.choices[q.answer]}". Science Fact:`;
  }

  $('fact-text').textContent = q.fact;
  factPanel.classList.remove('hidden');

  // Update Next button label based on outcome
  const nextBtn = $('btn-next-turn');
  if (battle.heroHp <= 0) {
    nextBtn.textContent = 'See Battle Result ➜';
  } else if (battle.monsterHp <= 0) {
    const isLast = battle.stageIndex >= battle.biome.monsters.length - 1;
    nextBtn.textContent = isLast ? '🏆 Claim Victory!' : '⚔️ Next Monster!';
  } else {
    nextBtn.textContent = 'Next Question ➜';
  }

  updateBattleStats();
  saveState();
}

function advanceTurn() {
  if (!battle) return;
  audio.playClick();

  if (battle.heroHp <= 0) {
    finishBattle(false);
    return;
  }

  if (battle.monsterHp <= 0) {
    const isLast = battle.stageIndex >= battle.biome.monsters.length - 1;
    if (isLast) {
      finishBattle(true);
      return;
    }
    battle.stageIndex += 1;
    loadStage();
    return;
  }

  nextQuestion();
}

function finishBattle(victory) {
  const biome = battle.biome;
  let totalEmeralds = battle.earnedEmeralds;
  let totalXP = battle.earnedXP;
  let firstClearBonus = false;

  if (victory) {
    audio.playVictory();
    totalEmeralds += biome.rewardEmeralds;
    totalXP += biome.rewardXP;
    if (!state.completedBiomes.includes(biome.id)) {
      state.completedBiomes.push(biome.id);
      firstClearBonus = true;
    }
  } else {
    audio.playDefeat();
  }

  state.emeralds += totalEmeralds;
  const leveledUp = addXP(totalXP);
  saveState();
  renderHUD();

  $('result-icon').textContent = victory ? '🏆' : '🛡️';
  $('result-title').textContent = victory ? `${biome.name} Conquered!` : 'Hero Needs a Break!';
  $('result-subtitle').textContent = victory
    ? `You defeated ${biome.monsters[biome.monsters.length - 1].name} with science power!`
    : 'Tip: Visit the Crafting Forge to upgrade your sword & armor, then try again!';

  $('result-rewards').innerHTML = `
    <div>💎 Emeralds Earned: <strong>+${totalEmeralds}</strong></div>
    <div>⭐ XP Earned: <strong>+${totalXP}</strong></div>
    <div>✅ Correct Answers: <strong>${battle.correctCount}</strong></div>
    ${firstClearBonus ? '<div>🗺️ <strong>New World Unlocked!</strong></div>' : ''}
    ${leveledUp ? `<div>🎉 <strong>LEVEL UP! Now Level ${state.level} (+15 💎)</strong></div>` : ''}
  `;

  $('modal-result').classList.remove('hidden');
}

// ==========================================
// BATTLE ITEMS
// ==========================================
function usePotion() {
  if (!battle || battle.answered || state.potions <= 0 || battle.heroHp >= battle.heroMaxHp) return;
  state.potions -= 1;
  battle.heroHp = Math.min(battle.heroMaxHp, battle.heroHp + 3);
  audio.playHeal();
  spawnParticles('hero', '#4ade80', 12);
  spawnFloatingText('hero', '+3 ❤️');
  saveState();
  updateBattleStats();
}

function useTorchHint() {
  if (!battle || battle.answered || battle.usedTorchThisTurn || state.torches <= 0) return;
  state.torches -= 1;
  battle.usedTorchThisTurn = true;
  audio.playCraft();

  const correctIdx = battle.currentQuestion.answer;
  const wrongIndices = [0, 1, 2, 3].filter((i) => i !== correctIdx);
  const toEliminate = shuffle(wrongIndices).slice(0, 2);

  const buttons = $('answers-grid').querySelectorAll('.answer-btn');
  toEliminate.forEach((idx) => {
    buttons[idx].disabled = true;
    buttons[idx].classList.add('eliminated');
  });

  saveState();
  updateBattleStats();
}

// ==========================================
// CRAFTING FORGE MODAL
// ==========================================
function renderForge() {
  $('forge-emeralds').textContent = state.emeralds;
  const container = $('forge-sections');
  container.innerHTML = '';

  // Swords
  container.appendChild(createForgeGroup('⚔️ Swords (More Attack Power)', SWORDS, (item) => {
    const owned = state.ownedSwords.includes(item.id);
    const equipped = state.swordId === item.id;
    return {
      owned,
      stat: `Attack: ${item.dmg} DMG`,
      btnLabel: equipped ? 'Equipped' : owned ? 'Equip' : `Craft (💎 ${item.cost})`,
      disabled: equipped || (!owned && state.emeralds < item.cost),
      onClick: () => {
        if (!owned) {
          if (state.emeralds < item.cost) return;
          state.emeralds -= item.cost;
          state.ownedSwords.push(item.id);
        }
        state.swordId = item.id;
        audio.playCraft();
        saveState();
        renderHUD();
        renderMap();
        renderForge();
      },
    };
  }));

  // Armors
  container.appendChild(createForgeGroup('🛡️ Armor (More Max Hearts)', ARMORS, (item) => {
    const owned = state.ownedArmors.includes(item.id);
    const equipped = state.armorId === item.id;
    return {
      owned,
      stat: `Max Health: ${item.maxHp} ❤️`,
      btnLabel: equipped ? 'Equipped' : owned ? 'Equip' : `Craft (💎 ${item.cost})`,
      disabled: equipped || (!owned && state.emeralds < item.cost),
      onClick: () => {
        if (!owned) {
          if (state.emeralds < item.cost) return;
          state.emeralds -= item.cost;
          state.ownedArmors.push(item.id);
        }
        state.armorId = item.id;
        audio.playCraft();
        saveState();
        renderHUD();
        renderMap();
        renderForge();
      },
    };
  }));

  // Consumables
  container.appendChild(createForgeGroup('🧪 Battle Supplies', CONSUMABLES, (item) => {
    const count = item.id === 'potion' ? state.potions : state.torches;
    return {
      owned: false,
      stat: `${item.desc} (Owned: ${count})`,
      btnLabel: `Buy (💎 ${item.cost})`,
      disabled: state.emeralds < item.cost,
      onClick: () => {
        if (state.emeralds < item.cost) return;
        state.emeralds -= item.cost;
        if (item.id === 'potion') state.potions += 1;
        else state.torches += 1;
        audio.playCraft();
        saveState();
        renderHUD();
        renderMap();
        renderForge();
        if (battle) updateBattleStats();
      },
    };
  }));
}

function createForgeGroup(title, items, mapItem) {
  const wrap = document.createElement('div');
  const h = document.createElement('div');
  h.className = 'forge-group-title';
  h.textContent = title;
  wrap.appendChild(h);

  const grid = document.createElement('div');
  grid.className = 'forge-grid';

  items.forEach((item) => {
    const info = mapItem(item);
    const card = document.createElement('div');
    card.className = `forge-item${info.owned ? ' owned' : ''}`;
    card.innerHTML = `
      <div class="forge-item-name">${item.emoji} ${item.name}</div>
      <div class="forge-item-stat">${info.stat}</div>
    `;
    const btn = document.createElement('button');
    btn.className = `pixel-btn small-btn ${info.owned ? 'green-btn' : 'amber-btn'}`;
    btn.textContent = info.btnLabel;
    btn.disabled = info.disabled;
    btn.addEventListener('click', info.onClick);
    card.appendChild(btn);
    grid.appendChild(card);
  });

  wrap.appendChild(grid);
  return wrap;
}

// ==========================================
// SCIENCE FACT JOURNAL MODAL
// ==========================================
function renderJournal() {
  $('journal-count').textContent = `${state.discoveredFacts.length} Discovered`;
  const list = $('journal-list');
  list.innerHTML = '';

  if (state.discoveredFacts.length === 0) {
    list.innerHTML = '<p style="color:#94a3b8;">Battle monsters to unlock awesome science facts here!</p>';
    return;
  }

  state.discoveredFacts.forEach((entry) => {
    const div = document.createElement('div');
    div.className = 'journal-entry';
    div.innerHTML = `
      <div class="journal-entry-biome">${entry.biome}</div>
      <div>${entry.fact}</div>
    `;
    list.appendChild(div);
  });
}

// ==========================================
// WIRE UP EVENTS
// ==========================================
function init() {
  renderHUD();
  renderMap();

  $('btn-home').addEventListener('click', () => {
    audio.playClick();
    battle = null;
    renderMap();
    showScreen('screen-map');
  });

  $('btn-retreat').addEventListener('click', () => {
    audio.playClick();
    battle = null;
    renderMap();
    showScreen('screen-map');
  });

  $('btn-next-turn').addEventListener('click', advanceTurn);
  $('btn-use-potion').addEventListener('click', usePotion);
  $('btn-use-torch').addEventListener('click', useTorchHint);

  // Sound toggle
  $('btn-sound').addEventListener('click', () => {
    audio.muted = !audio.muted;
    $('btn-sound').textContent = audio.muted ? '🔇' : '🔊';
  });

  // Forge modal
  $('btn-forge').addEventListener('click', () => {
    audio.playClick();
    renderForge();
    $('modal-forge').classList.remove('hidden');
  });
  $('close-forge').addEventListener('click', () => $('modal-forge').classList.add('hidden'));

  // Journal modal
  $('btn-journal').addEventListener('click', () => {
    audio.playClick();
    renderJournal();
    $('modal-journal').classList.remove('hidden');
  });
  $('close-journal').addEventListener('click', () => $('modal-journal').classList.add('hidden'));

  $('btn-reset-save').addEventListener('click', () => {
    if (!confirm('Start a brand new adventure? This will reset your level, gear, and emeralds.')) return;
    state = structuredClone(DEFAULT_STATE);
    battle = null;
    saveState();
    $('modal-journal').classList.add('hidden');
    renderHUD();
    renderMap();
    showScreen('screen-map');
  });

  // Result modal
  $('btn-result-map').addEventListener('click', () => {
    $('modal-result').classList.add('hidden');
    battle = null;
    renderMap();
    showScreen('screen-map');
  });

  $('btn-result-retry').addEventListener('click', () => {
    const biomeId = battle ? battle.biome.id : 'forest';
    $('modal-result').classList.add('hidden');
    startBiome(biomeId);
  });

  // Keyboard shortcuts (1-4 to answer, Enter/Space for Next)
  window.addEventListener('keydown', (e) => {
    if (!battle) return;
    if (!$('modal-forge').classList.contains('hidden') || !$('modal-journal').classList.contains('hidden') || !$('modal-result').classList.contains('hidden')) {
      return;
    }
    if (!battle.answered && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const btn = $('answers-grid').querySelectorAll('.answer-btn')[idx];
      if (btn && !btn.disabled) handleAnswer(idx);
    } else if (battle.answered && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      advanceTurn();
    }
  });
}

init();
