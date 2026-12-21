import { BIOMES, SWORDS, ARMORS, CONSUMABLES } from './questions.js?v=2.5';
import { STUDY_SET_2 } from './questionPacks.js?v=2.5';
import { renderHeroSVG, renderMonsterSVG } from './sprites.js?v=2.5';
import { audio } from './audio.js?v=2.5';

const SAVE_KEY = 'blockquest_science_v1';

const STUDY_SET_INFO = {
  set2: {
    label: 'Fresh Set 2',
    titleSuffix: '128 Fresh Quizzes',
    desc: 'Fresh Set 2: 128 brand-new quizzes (16 per world) with zero overlap from Set 1!',
  },
  all: {
    label: 'All Sets',
    titleSuffix: '224 Total Quizzes',
    desc: 'All Sets: Combines Classic Set 1 (96) + Fresh Set 2 (128) for a mega 224-quiz bank!',
  },
  set1: {
    label: 'Classic Set 1',
    titleSuffix: '96 Classic Quizzes',
    desc: 'Classic Set 1: The original 96 Inkwell science & coding quizzes.',
  },
};

const DIFFICULTY_INFO = {
  easy: {
    label: '🌱 Explorer',
    desc: 'Explorer Mode: +2 bonus Hearts and bosses deal gentler damage — great for relaxed learning!',
    bonusHp: 2,
    monsterHpMult: 1,
    bossDmg: 1,
    rewardMult: 1,
  },
  normal: {
    label: '⚔️ Normal',
    desc: 'Normal Mode: Classic balanced CupQuest adventure!',
    bonusHp: 0,
    monsterHpMult: 1,
    bossDmg: 2,
    rewardMult: 1,
  },
  expert: {
    label: '🔥 Expert',
    desc: 'Expert Mode: Tougher bosses (+25% HP), but +50% bonus Gold Coins & XP!',
    bonusHp: 0,
    monsterHpMult: 1.25,
    bossDmg: 2,
    rewardMult: 1.5,
  },
};

const DEFAULT_STATE = {
  level: 1,
  xp: 0,
  emeralds: 10,
  heroCharacter: 'cuphead', // 'cuphead' | 'mugman'
  difficulty: 'normal', // 'easy' | 'normal' | 'expert'
  studySet: 'set2', // 'set2' | 'all' | 'set1'
  unlockAll: false,
  swordId: 'wood',
  ownedSwords: ['wood'],
  armorId: 'tunic',
  ownedArmors: ['tunic'],
  potions: 1,
  torches: 2,
  completedBiomes: [],
  bestRunGrades: {}, // { [biomeId]: 'A+' | 'A' | 'B' | 'C' | 'D' }
  discoveredFacts: [], // { biome, fact }
  questionStats: {}, // { [key]: { seen, correct, wrong, streak, lastSeen } }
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

function isShotEffective(sword, biomeId) {
  return Array.isArray(sword.bonusBiomes) && sword.bonusBiomes.includes(biomeId);
}

function getShotDamageForBiome(sword, biomeId) {
  if (isShotEffective(sword, biomeId)) {
    return sword.matchDmg || sword.dmg + 2;
  }
  return sword.dmg;
}

function getArmor() {
  return ARMORS.find((a) => a.id === state.armorId) || ARMORS[0];
}

function getDiff() {
  return DIFFICULTY_INFO[state.difficulty] || DIFFICULTY_INFO.normal;
}

function getStudySetInfo() {
  return STUDY_SET_INFO[state.studySet] || STUDY_SET_INFO.set2;
}

function getActiveQuestions(biome) {
  const set1 = biome.questions || [];
  const set2 = STUDY_SET_2[biome.id] || [];
  if (state.studySet === 'set1') return set1;
  if (state.studySet === 'all') return [...set2, ...set1];
  return set2.length ? set2 : set1;
}

function encodeSaveCode(data) {
  const json = JSON.stringify(data);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return 'CQ1:' + btoa(bin);
}

function decodeSaveCode(code) {
  const trimmed = code.trim();
  if (!trimmed.startsWith('CQ1:')) throw new Error('Save code must start with CQ1:');
  const bin = atob(trimmed.slice(4));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  const parsed = JSON.parse(new TextDecoder().decode(bytes));
  if (!parsed || typeof parsed.level !== 'number' || typeof parsed.emeralds !== 'number') {
    throw new Error('Invalid save data format.');
  }
  return { ...structuredClone(DEFAULT_STATE), ...parsed };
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
// SMART SPACED REPETITION TRACKING
// ==========================================
function getQuestionKey(biomeId, qObj) {
  return `${biomeId}::${qObj.q}`;
}

function getQuestionStat(biomeId, qObj) {
  return state.questionStats[getQuestionKey(biomeId, qObj)] || {
    seen: 0,
    correct: 0,
    wrong: 0,
    streak: 0,
    lastSeen: 0,
  };
}

function getQuestionStatus(biomeId, qObj) {
  const s = getQuestionStat(biomeId, qObj);
  if (s.seen === 0) return 'new';
  if (s.wrong > 0 && s.streak === 0) return 'rematch';
  if (s.streak >= 2) return 'mastered';
  return 'learning';
}

function recordQuestionAttempt(biomeId, qObj, isCorrect) {
  const key = getQuestionKey(biomeId, qObj);
  const prev = getQuestionStat(biomeId, qObj);
  state.questionStats[key] = {
    seen: prev.seen + 1,
    correct: prev.correct + (isCorrect ? 1 : 0),
    wrong: prev.wrong + (isCorrect ? 0 : 1),
    streak: isCorrect ? prev.streak + 1 : 0,
    lastSeen: Date.now(),
  };
}

const GRADE_ORDER = { 'A+': 5, A: 4, B: 3, C: 2, D: 1 };

function gradeClass(grade) {
  if (grade === 'A+') return 'grade-aplus';
  if (grade === 'A') return 'grade-a';
  if (grade === 'B') return 'grade-b';
  if (grade === 'C') return 'grade-c';
  return 'grade-d';
}

function getBiomeMastery(biome) {
  const qs = getActiveQuestions(biome);
  let mastered = 0;
  let learning = 0;
  let rematch = 0;
  let seen = 0;
  qs.forEach((q) => {
    const status = getQuestionStatus(biome.id, q);
    if (status !== 'new') seen += 1;
    if (status === 'mastered') mastered += 1;
    else if (status === 'learning') learning += 1;
    else if (status === 'rematch') rematch += 1;
  });
  const total = qs.length;
  const scorePct = total > 0 ? Math.round(((mastered + learning * 0.5) / total) * 100) : 0;
  const masteredPct = total > 0 ? Math.round((mastered / total) * 100) : 0;
  let grade = null;
  if (seen > 0 || state.completedBiomes.includes(biome.id)) {
    if (total > 0 && mastered === total) grade = 'A+';
    else if (scorePct >= 85) grade = 'A';
    else if (scorePct >= 65) grade = 'B';
    else if (scorePct >= 40) grade = 'C';
    else grade = 'D';
  }
  return { total, mastered, learning, rematch, seen, scorePct, masteredPct, grade };
}

function computeRunGrade(victory, correctCount, totalAnswered, hintsUsed) {
  if (!victory) return 'D';
  const acc = totalAnswered > 0 ? correctCount / totalAnswered : 0;
  if (acc >= 1 && hintsUsed === 0) return 'A+';
  if (acc >= 0.85) return 'A';
  if (acc >= 0.7) return 'B';
  if (acc >= 0.5) return 'C';
  return 'D';
}

function buildSmartQueue(biome, excludeKey = null) {
  const qs = getActiveQuestions(biome);
  const rematch = [];
  const unseen = [];
  const learning = [];
  const mastered = [];

  qs.forEach((q) => {
    const status = getQuestionStatus(biome.id, q);
    if (status === 'rematch') rematch.push(q);
    else if (status === 'new') unseen.push(q);
    else if (status === 'learning') learning.push(q);
    else mastered.push(q);
  });

  // Sort mastered by oldest reviewed first so spaced repetition resurfaces older facts
  mastered.sort((a, b) => getQuestionStat(biome.id, a).lastSeen - getQuestionStat(biome.id, b).lastSeen);

  const ordered = [
    ...shuffle(rematch),
    ...shuffle(unseen),
    ...shuffle(learning),
    ...mastered,
  ];

  // Avoid immediately repeating the exact same question when refilling the queue
  if (excludeKey && ordered.length > 1 && getQuestionKey(biome.id, ordered[0]) === excludeKey) {
    const first = ordered.shift();
    ordered.push(first);
  }
  return ordered;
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
  const diff = getDiff();
  const isMugman = state.heroCharacter === 'mugman';

  $('map-hero-sprite').innerHTML = renderHeroSVG(sword.color, armor.color, isMugman);
  const toggleBtn = $('btn-switch-hero');
  toggleBtn.textContent = isMugman ? 'Switch to Cuphead 🔴' : 'Switch to Mugman 🔵';
  toggleBtn.classList.toggle('is-mugman', isMugman);

  $('map-sword-label').textContent = `${sword.emoji} ${sword.name} (${sword.dmg} DMG • ${sword.matchDmg}★ vs ${sword.matchLabel})`;
  $('map-armor-label').textContent = `${armor.emoji} ${armor.name} (${armor.maxHp + diff.bonusHp} HP)`;
  $('map-potions-label').textContent = `🥛 ${state.potions} Milk Refill${state.potions === 1 ? '' : 's'}`;
  $('map-torches-label').textContent = `🩷 ${state.torches} Parry Hint${state.torches === 1 ? '' : 's'}`;

  // Sync difficulty chips, Study Set chips & Free-Play toggle
  document.querySelectorAll('#map-difficulty-bar .diff-chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.diff === state.difficulty);
  });
  document.querySelectorAll('#map-studyset-bar .diff-chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.set === state.studySet);
  });
  const setInfo = getStudySetInfo();
  $('worlds-section-title').textContent = `Choose Your Inkwell World (${BIOMES.length} Worlds • ${setInfo.titleSuffix})`;
  const unlockBtn = $('btn-unlock-all-quick');
  unlockBtn.textContent = state.unlockAll ? '🔓 Free-Play: ON' : '🔒 Free-Play: OFF';
  unlockBtn.className = `pixel-btn small-btn ${state.unlockAll ? 'green-btn' : 'gray-btn'}`;

  const grid = $('biome-grid');
  grid.innerHTML = '';

  BIOMES.forEach((biome) => {
    const unlocked = state.unlockAll || !biome.unlockReq || state.completedBiomes.includes(biome.unlockReq);
    const mastery = getBiomeMastery(biome);

    const card = document.createElement('div');
    card.className = `biome-card${unlocked ? '' : ' locked'}`;
    card.style.backgroundImage = `url('assets/bg/${biome.id}.jpg'), ${biome.cardBg}`;

    const badgeClass = mastery.grade ? ` grade-badge ${gradeClass(mastery.grade)}` : '';
    const statusBadge = !unlocked
      ? '🔒 Locked'
      : mastery.grade
        ? `${mastery.grade === 'A+' ? '🏆' : '📝'} ${mastery.grade}`
        : '⚔️ Play!';

    const masteredBarPct = mastery.total > 0 ? Math.round((mastery.mastered / mastery.total) * 100) : 0;
    const learningBarPct = mastery.total > 0 ? Math.round((mastery.learning / mastery.total) * 100) : 0;

    const statusTags = [];
    if (mastery.learning > 0) statusTags.push(`⚡ ${mastery.learning} Learning`);
    if (mastery.rematch > 0) statusTags.push(`🔄 ${mastery.rematch} Rematch`);
    const rightStat = statusTags.length > 0
      ? statusTags.join(' • ')
      : mastery.grade === 'A+'
        ? '🏆 100%'
        : `${mastery.scorePct}%`;

    const bestRun = state.bestRunGrades[biome.id];
    const bestRunTag = bestRun ? ` • Best Run: ${bestRun}` : '';

    card.innerHTML = `
      <div class="biome-header">
        <div class="biome-title">${biome.icon} ${biome.name}</div>
        <div class="biome-badge${badgeClass}">${statusBadge}</div>
      </div>
      <div class="biome-topic">Science Topic: ${biome.topic}</div>
      <div class="biome-mastery">
        <span>🧠 ${mastery.mastered}/${mastery.total} Mastered</span>
        <span>${rightStat}</span>
      </div>
      <div class="biome-mastery-bar" title="Green: Mastered • Yellow: Learning">
        <div class="biome-mastery-fill mastered-seg" style="width: ${masteredBarPct}%"></div>
        <div class="biome-mastery-fill learning-seg" style="width: ${learningBarPct}%"></div>
      </div>
      <div class="biome-footer">
        <span>Boss: ${biome.monsters[biome.monsters.length - 1].name}${bestRunTag}</span>
        <span>🪙 +${biome.rewardEmeralds}</span>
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
  const diff = getDiff();
  const maxHp = armor.maxHp + diff.bonusHp;
  const firstHp = Math.ceil(biome.monsters[0].hp * diff.monsterHpMult);

  battle = {
    biome,
    stageIndex: 0,
    heroHp: maxHp,
    heroMaxHp: maxHp,
    monsterHp: firstHp,
    monsterMaxHp: firstHp,
    streak: 0,
    questionQueue: buildSmartQueue(biome),
    currentQuestion: null,
    currentStatus: 'new',
    answered: false,
    usedTorchThisTurn: false,
    earnedEmeralds: 0,
    earnedXP: 0,
    correctCount: 0,
    totalAnswered: 0,
    hintsUsed: 0,
  };

  // Apply hand-painted 1930s Inkwell background for this world
  $('arena-bg-img').style.backgroundImage = `url('assets/bg/${biome.id}.jpg'), ${biome.skyBg}`;
  $('ko-stamp').classList.add('hidden');

  showScreen('screen-battle');
  loadStage();
}

function loadStage() {
  const monster = battle.biome.monsters[battle.stageIndex];
  const diff = getDiff();
  const scaledHp = Math.ceil(monster.hp * diff.monsterHpMult);
  battle.monsterHp = scaledHp;
  battle.monsterMaxHp = scaledHp;
  $('ko-stamp').classList.add('hidden');

  const sword = getSword();
  const armor = getArmor();
  const isMugman = state.heroCharacter === 'mugman';
  const heroLabel = isMugman ? 'Mugman' : 'Cuphead';

  $('battle-stage-label').textContent = `${battle.biome.icon} ${battle.biome.name} — Stage ${battle.stageIndex + 1} / ${battle.biome.monsters.length}${monster.isBoss ? ' (BOSS!)' : ''}`;
  $('battle-hero-sprite').innerHTML = renderHeroSVG(sword.color, armor.color, isMugman);
  $('battle-hero-name').textContent = `${heroLabel} (Lv ${state.level})`;

  $('battle-monster-sprite').innerHTML = renderMonsterSVG(monster);
  $('battle-monster-name').textContent = monster.isBoss ? `👑 ${monster.name}` : monster.name;

  $('battle-callout').textContent = monster.isBoss ? 'BOSS! WALLOP!' : 'READY? WALLOP!';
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

  renderBattleShotBar();
}

function renderBattleShotBar() {
  const bar = $('battle-shot-bar');
  if (!bar || !battle) return;
  bar.innerHTML = '';

  const ownedShots = SWORDS.filter((s) => state.ownedSwords.includes(s.id));
  ownedShots.forEach((shot) => {
    const isMatch = isShotEffective(shot, battle.biome.id);
    const dmg = getShotDamageForBiome(shot, battle.biome.id);
    const isActive = shot.id === state.swordId;
    const btn = document.createElement('button');
    btn.className = `shot-chip${isActive ? ' active' : ''}${isMatch ? ' is-match' : ''}`;
    btn.textContent = `${shot.emoji} ${shot.name} (${dmg}${isMatch ? '★' : ''})`;
    btn.title = isMatch
      ? `Topic Match! ${dmg} DMG in ${battle.biome.name}`
      : `${dmg} DMG (Best for ${shot.matchLabel})`;
    btn.addEventListener('click', () => {
      if (state.swordId === shot.id) return;
      state.swordId = shot.id;
      audio.playClick();
      saveState();
      renderMap();
      renderBattleShotBar();
    });
    bar.appendChild(btn);
  });
}

function nextQuestion() {
  if (battle.questionQueue.length === 0) {
    const prevKey = battle.currentQuestion
      ? getQuestionKey(battle.biome.id, battle.currentQuestion)
      : null;
    battle.questionQueue = buildSmartQueue(battle.biome, prevKey);
  }
  battle.currentQuestion = battle.questionQueue.shift();
  battle.currentStatus = getQuestionStatus(battle.biome.id, battle.currentQuestion);
  battle.answered = false;
  battle.usedTorchThisTurn = false;

  $('fact-panel').classList.add('hidden');
  $('question-panel').classList.remove('hidden');
  $('question-topic').textContent = `${battle.biome.icon} ${battle.biome.topic}`;

  const statusEl = $('question-status');
  statusEl.className = 'question-status-pill';
  if (battle.currentStatus === 'rematch') {
    statusEl.textContent = '🔄 REMATCH (+2 🪙)';
    statusEl.classList.add('status-rematch');
  } else if (battle.currentStatus === 'learning') {
    statusEl.textContent = '⚡ 1 MORE TO MASTER';
    statusEl.classList.add('status-learning');
  } else if (battle.currentStatus === 'mastered') {
    statusEl.textContent = '⭐ MASTERED REVIEW';
    statusEl.classList.add('status-mastered');
  } else {
    statusEl.textContent = '✨ NEW QUESTION';
  }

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

function spawnProjectile(color, isCrit = false) {
  const fx = $('fx-layer');
  const blast = document.createElement('div');
  blast.className = `shot-blast${isCrit ? ' ex-blast' : ''}`;
  blast.style.background = color;
  blast.style.color = color;
  fx.appendChild(blast);
  setTimeout(() => blast.remove(), 380);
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

  const wasRematch = battle.currentStatus === 'rematch';
  battle.totalAnswered += 1;
  recordQuestionAttempt(battle.biome.id, q, isCorrect);
  const justMastered = isCorrect && getQuestionStatus(battle.biome.id, q) === 'mastered' && battle.currentStatus !== 'mastered';
  recordFact(battle.biome.name, q.fact);

  const heroSprite = $('battle-hero-sprite');
  const monsterSprite = $('battle-monster-sprite');
  const arena = $('battle-arena');
  const factPanel = $('fact-panel');

  if (isCorrect) {
    battle.streak += 1;
    battle.correctCount += 1;
    const sword = getSword();
    const isMatch = isShotEffective(sword, battle.biome.id);
    const baseDmg = getShotDamageForBiome(sword, battle.biome.id);
    const isCrit = battle.streak >= 3;
    const dmg = baseDmg + (isCrit ? 1 : 0);

    battle.monsterHp -= dmg;
    const rematchBonus = wasRematch ? 2 : 0;
    battle.earnedEmeralds += (isCrit ? 6 : 4) + rematchBonus;
    battle.earnedXP += isCrit ? 14 : 10;

    triggerAnim(heroSprite, 'anim-attack-right');
    spawnProjectile(sword.color, isCrit || isMatch);
    triggerAnim(monsterSprite, 'anim-hit');
    if (isCrit) {
      audio.playCrit();
      triggerAnim(arena, 'anim-arena-shake');
      spawnParticles('monster', sword.color, 14);
      spawnFloatingText('monster', isMatch ? `MATCH EX -${dmg}!` : `EX -${dmg}!`, 'crit');
      $('battle-callout').textContent = battle.monsterHp <= 0 ? '🏆 A KNOCKOUT!' : isMatch ? '🎯 MATCH + EX!' : '💥 EX SHOT!';
    } else {
      audio.playHit();
      spawnParticles('monster', sword.color, 10);
      spawnFloatingText('monster', isMatch ? `MATCH -${dmg}!` : `-${dmg} HP`, isMatch ? 'crit' : '');
      $('battle-callout').textContent = battle.monsterHp <= 0
        ? '🏆 A KNOCKOUT!'
        : isMatch
          ? '🎯 TOPIC MATCH!'
          : wasRematch
            ? '🔄 REMATCH WON!'
            : '💥 WALLOP!';
    }

    if (battle.monsterHp <= 0) {
      const ko = $('ko-stamp');
      ko.textContent = battle.biome.monsters[battle.stageIndex].isBoss ? 'A KNOCKOUT!' : 'WALLOPED!';
      ko.classList.remove('hidden');
      spawnParticles('monster', '#fde047', 18);
    }

    factPanel.classList.remove('wrong-fact');
    const tags = [];
    if (isMatch) tags.push(`🎯 TOPIC MATCH (${baseDmg} DMG)`);
    if (justMastered) tags.push('⭐ MASTERED!');
    if (wasRematch) tags.push('🔄 REMATCH BONUS +2 🪙!');
    const extraTag = tags.length ? ` • ${tags.join(' • ')}` : '';
    $('fact-header').textContent = isCrit
      ? `💥 EX SHOT (-${dmg} HP)${extraTag}`
      : `👉 BULLSEYE (-${dmg} HP)${extraTag}`;
  } else {
    battle.streak = 0;
    const monster = battle.biome.monsters[battle.stageIndex];
    const diff = getDiff();
    const dmg = monster.isBoss ? diff.bossDmg : 1;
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
  const diff = getDiff();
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

  const runGrade = computeRunGrade(victory, battle.correctCount, battle.totalAnswered, battle.hintsUsed);
  const runAccPct = battle.totalAnswered > 0
    ? Math.round((battle.correctCount / battle.totalAnswered) * 100)
    : 0;
  let newBestRun = false;
  if (victory) {
    const prevBest = state.bestRunGrades[biome.id];
    if (!prevBest || (GRADE_ORDER[runGrade] || 0) > (GRADE_ORDER[prevBest] || 0)) {
      state.bestRunGrades[biome.id] = runGrade;
      newBestRun = true;
    }
  }
  const mastery = getBiomeMastery(biome);

  totalEmeralds = Math.round(totalEmeralds * diff.rewardMult);
  totalXP = Math.round(totalXP * diff.rewardMult);

  state.emeralds += totalEmeralds;
  const leveledUp = addXP(totalXP);
  saveState();
  renderHUD();

  $('result-icon').innerHTML = `<span class="result-grade-stamp ${gradeClass(runGrade)}">${runGrade}</span>`;
  $('result-title').textContent = victory ? `A KNOCKOUT! ${biome.name}` : 'You Got Walloped!';
  $('result-subtitle').textContent = victory
    ? `Run Grade: ${runGrade} (${runAccPct}% accuracy)${newBestRun ? ' — NEW BEST!' : ''}`
    : "Tip: Visit Porkrind's Shop to buy stronger Finger-Gun Shots & Heart Charms, then try again!";

  $('result-rewards').innerHTML = `
    <div>📝 Mastery Grade: <strong class="inline-grade ${gradeClass(mastery.grade || 'D')}">${mastery.grade || 'D'}</strong> (${mastery.mastered}/${mastery.total} Mastered • ${mastery.learning} Learning)</div>
    <div>✅ Accuracy: <strong>${battle.correctCount} / ${battle.totalAnswered} (${runAccPct}%)</strong></div>
    <div>🪙 Gold Coins Earned: <strong>+${totalEmeralds}</strong></div>
    <div>⭐ XP Earned: <strong>+${totalXP}</strong></div>
    ${firstClearBonus ? '<div>🗺️ <strong>New Inkwell World Unlocked!</strong></div>' : ''}
    ${leveledUp ? `<div>🎉 <strong>LEVEL UP! Now Level ${state.level} (+15 🪙)</strong></div>` : ''}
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
  battle.hintsUsed += 1;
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

  // Finger-Gun Shots (Topic Match!)
  container.appendChild(createForgeGroup('👉 Finger-Gun Shots (Pick the Best Shot for Each Topic!)', SWORDS, (item) => {
    const owned = state.ownedSwords.includes(item.id);
    const equipped = state.swordId === item.id;
    return {
      owned,
      stat: `Base: ${item.dmg} DMG`,
      matchInfo: `★ ${item.matchDmg} DMG vs ${item.matchLabel}`,
      btnLabel: equipped ? 'Equipped' : owned ? 'Equip' : `Buy (🪙 ${item.cost})`,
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
        if (battle) renderBattleShotBar();
      },
    };
  }));

  // Charms
  container.appendChild(createForgeGroup('💖 Charms (More Max Hearts)', ARMORS, (item) => {
    const owned = state.ownedArmors.includes(item.id);
    const equipped = state.armorId === item.id;
    return {
      owned,
      stat: `Max Health: ${item.maxHp} ❤️`,
      btnLabel: equipped ? 'Equipped' : owned ? 'Equip' : `Buy (🪙 ${item.cost})`,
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
  container.appendChild(createForgeGroup('🥛 Battle Supplies', CONSUMABLES, (item) => {
    const count = item.id === 'potion' ? state.potions : state.torches;
    return {
      owned: false,
      stat: `${item.desc} (Owned: ${count})`,
      btnLabel: `Buy (🪙 ${item.cost})`,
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
      ${info.matchInfo ? `<div class="forge-item-match">${info.matchInfo}</div>` : ''}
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
  const totalQuestions = BIOMES.reduce((sum, b) => sum + getActiveQuestions(b).length, 0);
  const totalMastered = BIOMES.reduce((sum, b) => sum + getBiomeMastery(b).mastered, 0);
  const setInfo = getStudySetInfo();
  $('journal-count').textContent = `🧠 ${totalMastered}/${totalQuestions} (${setInfo.label}) • ${state.discoveredFacts.length} Facts`;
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
// SETTINGS & SAVE CODE MODAL
// ==========================================
function setDifficulty(newDiff) {
  if (!DIFFICULTY_INFO[newDiff]) return;
  state.difficulty = newDiff;
  saveState();
  renderMap();
  renderSettings();
}

function setStudySet(newSet) {
  if (!STUDY_SET_INFO[newSet]) return;
  state.studySet = newSet;
  saveState();
  renderMap();
  renderSettings();
}

function refreshActiveStudySet() {
  const setInfo = getStudySetInfo();
  if (!confirm(`Refresh quiz mastery for "${setInfo.label}"? You will KEEP all your Gold Coins, Level, Shots, Charms, and Unlocked Worlds — only quiz mastery will reset so you can replay fresh!`)) {
    return;
  }
  BIOMES.forEach((b) => {
    getActiveQuestions(b).forEach((q) => {
      delete state.questionStats[getQuestionKey(b.id, q)];
    });
  });
  saveState();
  renderMap();
  renderSettings();
  audio.playCraft();
}

function renderSettings() {
  const diff = getDiff();
  $('settings-diff-desc').textContent = diff.desc;
  document.querySelectorAll('#settings-diff-btns button').forEach((btn) => {
    btn.style.outline = btn.dataset.diff === state.difficulty ? '3px solid #fde047' : 'none';
  });
  const setInfo = getStudySetInfo();
  $('settings-set-desc').textContent = setInfo.desc;
  document.querySelectorAll('#settings-set-btns button').forEach((btn) => {
    btn.style.outline = btn.dataset.set === state.studySet ? '3px solid #fde047' : 'none';
  });
  $('chk-unlock-all').checked = !!state.unlockAll;
}

function resetAllProgress() {
  if (!confirm('Start a brand new adventure? This will reset your level, coins, gear, and mastery.')) return;
  state = structuredClone(DEFAULT_STATE);
  battle = null;
  saveState();
  $('modal-journal').classList.add('hidden');
  $('modal-settings').classList.add('hidden');
  renderHUD();
  renderMap();
  showScreen('screen-map');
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

  $('btn-switch-hero').addEventListener('click', () => {
    audio.playCraft();
    state.heroCharacter = state.heroCharacter === 'cuphead' ? 'mugman' : 'cuphead';
    saveState();
    renderMap();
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

  // Difficulty chips on World Map
  document.querySelectorAll('#map-difficulty-bar .diff-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      audio.playClick();
      setDifficulty(chip.dataset.diff);
    });
  });

  // Study Set chips on World Map
  document.querySelectorAll('#map-studyset-bar .diff-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      audio.playCraft();
      setStudySet(chip.dataset.set);
    });
  });

  // Study Set buttons & Refresh button in Settings modal
  document.querySelectorAll('#settings-set-btns button').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playCraft();
      setStudySet(btn.dataset.set);
    });
  });
  $('btn-refresh-set').addEventListener('click', refreshActiveStudySet);

  // Free-Play quick toggle on World Map
  $('btn-unlock-all-quick').addEventListener('click', () => {
    audio.playCraft();
    state.unlockAll = !state.unlockAll;
    saveState();
    renderMap();
  });

  // Settings & Save Code modal
  $('btn-settings').addEventListener('click', () => {
    audio.playClick();
    $('save-code-status').textContent = '';
    $('save-code-status').classList.remove('error');
    renderSettings();
    $('modal-settings').classList.remove('hidden');
  });
  $('close-settings').addEventListener('click', () => $('modal-settings').classList.add('hidden'));

  document.querySelectorAll('#settings-diff-btns button').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playClick();
      setDifficulty(btn.dataset.diff);
    });
  });

  $('chk-unlock-all').addEventListener('change', (e) => {
    audio.playCraft();
    state.unlockAll = e.target.checked;
    saveState();
    renderMap();
  });

  $('btn-export-save').addEventListener('click', async () => {
    const code = encodeSaveCode(state);
    $('save-code-box').value = code;
    $('save-code-box').select();
    const status = $('save-code-status');
    status.classList.remove('error');
    try {
      await navigator.clipboard.writeText(code);
      status.textContent = '✅ Save code generated and copied to clipboard!';
    } catch {
      status.textContent = '✅ Save code generated! Select & copy the text above.';
    }
    audio.playCraft();
  });

  $('btn-import-save').addEventListener('click', () => {
    const status = $('save-code-status');
    try {
      const imported = decodeSaveCode($('save-code-box').value);
      state = imported;
      battle = null;
      saveState();
      renderHUD();
      renderMap();
      renderSettings();
      showScreen('screen-map');
      status.classList.remove('error');
      status.textContent = `🎉 Loaded save! Level ${state.level}, 🪙 ${state.emeralds} coins restored.`;
      audio.playVictory();
    } catch (err) {
      status.classList.add('error');
      status.textContent = `❌ Could not load code: ${err.message}`;
      audio.playHurt();
    }
  });

  $('btn-reset-save').addEventListener('click', resetAllProgress);
  $('btn-reset-save-settings').addEventListener('click', resetAllProgress);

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
    if (
      !$('modal-forge').classList.contains('hidden') ||
      !$('modal-journal').classList.contains('hidden') ||
      !$('modal-settings').classList.contains('hidden') ||
      !$('modal-result').classList.contains('hidden')
    ) {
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
