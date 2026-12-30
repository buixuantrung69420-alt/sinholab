/* ==========================================================================
   SinHoLab v2.2 — Core Engine, POE Pedagogy, A4 Lab Report & KHKT Telemetry
   Zero getBoundingClientRect() in rAF · Zero redundant innerHTML churn
   ========================================================================== */

const VW = 1000, VH = 580;
let canvas, ctx;
let view = { w: 1000, h: 580, left: 0, top: 0, scale: 1, ox: 0, oy: 0, dpr: 1, isMobile: false };

const DEFAULT_LIQUID_CFG = { blur: 4, sat: 195, alpha: 36, spec: 0, radius: 38, refract: 0, jelly: true };
// Background music UI & toggle in Settings (default OFF)
const BGM_FEATURE_ENABLED = true;

function createDefaultUnlocked() {
  return {
    k6_oxyGlow: false, k6_kmno4: false, k6_evapSalt: false,
    k7_ionicLed: false, k7_magnetFe: false, k7_seedCo2: false,
    k8_fes: false, k8_mno2: false, k8_indicator: false,
    b23_waterMist: false, b23_co2Turbid: false,
    b24_burn: false, b24_bromine: false,
    b26_blueFlame: false, b26_exothermic: false, b26_naReaction: false, b26_h2Pop: false,
    b27_litmus: false, b27_mg: false, b27_cuo: false, b27_naoh: false, b27_caco3: false, b27_ester: false,
    b29_tollens: false, b29_silver: false, b29_compare: false,
    b18_naCl2: false, b18_feCl2: false,
    b19_water: false, b19_acid: false, b19_salt: false,
    b30_iodine: false, b30_hydrolysis: false,
    b31_protein: false,
    vl7_b18_compass: false, vl7_b19_oersted: false, vl7_b19_spectrum: false, vl7_b19_lines: false,
    vl8_b22_circuit: false, vl8_b23_heat: false, vl8_b23_led: false, vl8_b23_chem: false,
    vl8_b24_current: false, vl8_b24_voltage: false,
    vl9_b11_resistor: false, vl9_b11_ohm: false, vl9_b12_series: false, vl9_b12_parallel: false,
    // 58 new experiments from docs/TONG_HOP_KHTN_6_9_KNTT.md
    k6_b3_tn1: false, k6_b3_tn2: false,
    k6_b8_tn1: false, k6_b8_tn2: false,
    k6_b11_kk_tn1: false, k6_b11_kk_tn2: false,
    k6_b12_tn1: false, k6_b12_tn2: false,
    k6_b13_tn1: false,
    k6_b15_tn1: false, k6_b15_tn2: false,
    vl6_b5_8_tn1: false, vl6_b5_8_tn2: false, vl6_b5_8_tn3: false, vl6_b5_8_tn4: false,
    vl6_b40_tn1: false, vl6_b42_tn1: false, vl6_b43_tn1: false, vl6_b45_tn1: false,
    k7_b20_tn1: false,
    k7_b23_tn1: false, k7_b23_tn2: false,
    k7_b28_tn1: false, k7_b28_tn2: false,
    vl7_b9_tn1: false, vl7_b12_tn1: false, vl7_b13_tn1: false, vl7_b14_tn1: false,
    vl7_b15_tn1: false, vl7_b16_tn1: false, vl7_b17_tn1: false,
    k8_b1_ph_tn1: false, k8_b4_tn1: false,
    k8_b8_kl_tn1: false, k8_b8_kl_tn2: false,
    k8_b10_tn1: false,
    k8_b11_tn1: false, k8_b11_tn2: false,
    k8_b12_tn1: false, k8_b12_tn2: false, k8_b12_tn3: false, k8_b12_tn4: false,
    vl8_b13_14_tn1: false, vl8_b15_tn1: false, vl8_b16_tn1: false, vl8_b17_tn1: false,
    vl8_b18_19_tn1: false, vl8_b20_tn1: false, vl8_b27_tn1: false,
    vl8_b28_29_tn1: false, vl8_b28_29_tn2: false,
    vl9_b5_tn1: false, vl9_b6_tn1: false, vl9_b7_tn1: false,
    vl9_b8_9_tn1: false, vl9_b8_9_tn2: false,
    vl9_b14_tn1: false, vl9_b14_tn2: false
  };
}

function createDefaultTelemetry() {
  return {
    studentName: '',
    studentClass: '',
    activeSeconds: 0,
    safetyWarnings: 0,
    resetsCount: 0,
    poe: {},        // { [poeKey]: { selected: number, correct: boolean } }
    quizStats: {}   // { [quizKey]: { firstScore: number, bestScore: number, total: number, attempts: number } }
  };
}

const app = {
  theme: 'dark',
  fontSize: 'md',
  glassMode: 'liquid',
  minigameEnabled: true,
  strictGuidedMode: true,
  lockHk2Lessons: true,
  liquidCfg: { ...DEFAULT_LIQUID_CFG },
  inputMode: 'mouse',
  incidentLocked: false,
  creditsTaps: 0,
  creditsUnlocked: false,
  activeSubject: 'chem',
  activeGrade: 9,
  introShown: {},
  activeWipLessonId: null,
  activeLessonId: 'bai26',
  activeExp: 'tn1',
  knowledgeLessonId: 'bai26',
  reportState: {
    tab: 'worksheet',
    scope: 'done',
    subject: 'all',
    grade: 'all',
    includeAnswers: true
  },
  notebook: {
    subject: 'chem',
    grade: 'all',
    filter: 'all',
    query: '',
    reviewMode: false,
    tocOpen: false,
    bookmarks: {},
    notes: {}
  },
  periodicFilter: 'all',
  helpMode: true,
  guidanceGlowUntil: 0,
  checklistOpen: false,
  checklistSeen: false,
  autoDemo: { active: false, phase: 0, t: 0 },
  stuckHint: { expKey: '', elapsed: 0, shown: false, dismissed: false, timer: null },
  drag: { target: null, offX: 0, offY: 0, startX: 0, startY: 0, moved: false, isTouch: false },
  hoverLabel: null,
  shake: 0,
  easterCooldown: 0,
  timeAccum: 0,

  unlocked: createDefaultUnlocked(),
  achievements: {},
  telemetry: createDefaultTelemetry(),

  quiz: {
    open: false,
    key: 'bai26_tn1',
    index: 0,
    score: 0,
    answered: false,
    selected: -1,
    completed: {},
    notifiedReady: {}
  }
};

let particles = [];
const MAX_PARTICLES = 160;
let toastTimer = null, toastHideTimer = null;
const bannerTimers = {};
const modalTimers = {};
const popoverTimers = {};
let sidebarBackdropTimer = null;
let sidebarIntroTimer = null;
let achievementBackdropTimer = null;
let quizAutoOpenTimer = null;
let saveSettingsTimer = null;
let saveProgressTimer = null;
let arModeReqId = 0;
let startMenuStaticDrawn = false;
let lastChecklistKey = '';
let lastHintText = '';
let lastHintBadgeKey = '';
let lastRenderedBgmIdx = -1;
let lastQuizDockState = '';
let isInitialized = false;
const _domCache = {};

function getCachedEl(id) {
  let el = _domCache[id];
  if (!el) {
    el = document.getElementById(id);
    if (el) _domCache[id] = el;
  }
  return el;
}

// =========================================================================
// 1. LESSON & EXPERIMENT ROUTER HELPERS
// =========================================================================
function getActiveLessonMeta() {
  const readyFallback = CURRICULUM.labLessons.find(l => l.id === 'bai26') || CURRICULUM.labLessons[0];
  return CURRICULUM.labLessons.find(l => l.id === app.activeLessonId && l.status === 'ready') || readyFallback;
}

function getActiveExpMeta() {
  const meta = getActiveLessonMeta();
  return (meta.experiments || []).find(e => e.id === app.activeExp) || meta.experiments[0];
}

function getLabModuleByLessonId(lessonId) {
  if (!lessonId) return LabBai26;
  if (lessonId === 'k6_oxy' || lessonId === 'k6_dd' || lessonId === 'k6_tach') return LabK6;
  if (lessonId.startsWith('k6_')) return LabK6Extra;
  if (lessonId.startsWith('vl6_')) return LabPhys6;
  if (lessonId === 'k7_ion' || lessonId === 'k7_namcham' || lessonId === 'k7_hohap') return LabK7;
  if (lessonId === 'k7_b23' || lessonId === 'k7_b28') return LabK7Extra;
  if (lessonId === 'k7_b20') return LabPhys7Extra;
  if (lessonId === 'k8_puhh' || lessonId === 'k8_xuctac' || lessonId === 'k8_acidbase') return LabK8;
  if (lessonId.startsWith('k8_')) return LabK8Extra;
  switch (lessonId) {
    case 'bai18': return LabBai18;
    case 'bai19': return LabBai19;
    case 'bai23': return LabBai23;
    case 'bai24': return LabBai24;
    case 'bai26': return LabBai26;
    case 'bai27': return LabBai27;
    case 'bai29': return LabBai29;
    case 'bai30': return LabBai30;
    case 'bai31': return LabBai31;
    case 'vl7_b18': return LabVL7B18;
    case 'vl7_b19': return LabVL7B19;
    case 'vl8_b22': return LabVL8B22;
    case 'vl8_b23': return LabVL8B23;
    case 'vl8_b24': return LabVL8B24;
    case 'vl9_b11': return LabVL9B11;
    case 'vl9_b12': return LabVL9B12;
    default:
      if (lessonId.startsWith('vl7_')) return LabPhys7Extra;
      if (lessonId.startsWith('vl8_')) return LabPhys8Extra;
      if (lessonId.startsWith('vl9_')) return LabPhys9Extra;
      return LabBai26;
  }
}

function initAllLabModules() {
  const mods = [
    LabK6, LabK6Extra, LabPhys6,
    LabK7, LabK7Extra, LabK8, LabK8Extra,
    LabBai18, LabBai19, LabBai23, LabBai24, LabBai26, LabBai27, LabBai29, LabBai30, LabBai31,
    LabVL7B18, LabVL7B19, LabPhys7Extra,
    LabVL8B22, LabVL8B23, LabVL8B24, LabPhys8Extra,
    LabVL9B11, LabVL9B12, LabPhys9Extra
  ];
  for (let i = 0; i < mods.length; i++) mods[i].init();
}

function getActiveLabModule() {
  return getLabModuleByLessonId(app.activeLessonId);
}

function getActiveQuizKey() {
  return getActiveExpMeta()?.quizKey || 'bai26_tn1';
}

function getActivePoeKey() {
  return getActiveExpMeta()?.poeKey || `${app.activeLessonId}_${app.activeExp}`;
}

function isLessonHk2Locked(lessonId) {
  return !!(app.lockHk2Lessons && typeof HK2_LOCKED_LESSON_IDS !== 'undefined' && HK2_LOCKED_LESSON_IDS.has(lessonId));
}

function isExperimentUnlocked(lessonId, expId) {
  if (isLessonHk2Locked(lessonId)) return false;
  if (!app.strictGuidedMode) return true;
  const lesson = CURRICULUM.labLessons.find(l => l.id === lessonId);
  const exps = lesson?.experiments || [];
  const idx = exps.findIndex(e => e.id === expId);
  if (idx <= 0) return true;
  const prev = exps[idx - 1];
  return isExpDoneById(lessonId, prev.id);
}

function getPrerequisiteExperiment(lessonId, expId) {
  const lesson = CURRICULUM.labLessons.find(l => l.id === lessonId);
  if (!lesson || lesson.status !== 'ready' || !Array.isArray(lesson.experiments) || !lesson.experiments.length) {
    return null;
  }
  const idx = lesson.experiments.findIndex(e => e.id === expId);
  if (idx <= 0) return null;
  for (let i = 0; i < idx; i++) {
    if (!isExpDoneById(lessonId, lesson.experiments[i].id)) {
      return lesson.experiments[i];
    }
  }
  return lesson.experiments[idx - 1];
}

function getLockedExpMessage(lessonId, expId) {
  const lesson = CURRICULUM.labLessons.find(l => l.id === lessonId);
  const exps = lesson?.experiments || [];
  const idx = exps.findIndex(e => e.id === expId);
  const prev = idx > 0 ? exps[idx - 1] : null;
  if (prev) return `Hãy làm xong "${prev.shortLabel}" trước khi chuyển sang thí nghiệm này!`;
  return 'Hãy hoàn thành thí nghiệm trước để mở khóa!';
}

function isExpDoneById(lessonId, expId) {
  if (!lessonId) return false;
  if (lessonId === 'bai27') return LabBai27.isTabDone(expId, app.unlocked);
  const mod = getLabModuleByLessonId(lessonId);
  return mod ? mod.isCompleted(expId, app.unlocked, lessonId) : false;
}

function isCurrentExpCompleted() {
  return isExpDoneById(app.activeLessonId, app.activeExp);
}

function getCompletedExperimentsCount() {
  let done = 0, total = 0;
  CURRICULUM.labLessons.forEach(l => {
    (l.experiments || []).forEach(e => {
      total++;
      if (isExpDoneById(l.id, e.id)) done++;
    });
  });
  return { done, total };
}

// =========================================================================
// 2. SINGLE-SLOT TOP NOTIFICATION COORDINATOR & SMOOTH UI TRANSITIONS
// =========================================================================
const TopNoticeManager = {
  IDS: ['hintPill', 'dangerBanner', 'easterBanner', 'toast', 'stuckHintBanner'],
  dangerActive: false,
  transientId: null,
  transientTimer: null,
  exitTimers: {},

  _getEl(id) {
    return getCachedEl(id) || document.getElementById(id);
  },

  _hideImmediate(id) {
    clearTimeout(this.exitTimers[id]);
    delete this.exitTimers[id];
    clearTimeout(bannerTimers[id]);
    delete bannerTimers[id];
    if (id === 'toast') {
      clearTimeout(toastTimer);
      toastTimer = null;
      clearTimeout(toastHideTimer);
      toastHideTimer = null;
    }
    const el = this._getEl(id);
    if (!el) return;
    el.classList.remove(
      'anim-banner-in', 'anim-banner-out',
      'anim-toast-in', 'anim-toast-out',
      'anim-pop-in', 'anim-pop-out',
      'has-timer', 'stuck-highlight'
    );
    el.classList.add('hidden');
  },

  _hideAllExcept(keepId) {
    for (let i = 0; i < this.IDS.length; i++) {
      const id = this.IDS[i];
      if (id !== keepId) this._hideImmediate(id);
    }
  },

  _showImmediate(id, autoDismissMs = 0, enterClass = 'anim-banner-in') {
    this._hideAllExcept(id);
    clearTimeout(this.exitTimers[id]);
    delete this.exitTimers[id];
    const el = this._getEl(id);
    if (!el) return;
    el.classList.remove(
      'hidden',
      'anim-banner-out', 'anim-toast-out', 'anim-pop-out',
      'anim-banner-in', 'anim-toast-in', 'anim-pop-in'
    );
    el.classList.toggle('has-timer', autoDismissMs > 0);
    if (autoDismissMs > 0) el.style.setProperty('--notice-ms', `${autoDismissMs}ms`);
    void el.offsetWidth;
    el.classList.add(enterClass);
  },

  _hideNotice(id, instant = false, restoreIdle = true) {
    const el = this._getEl(id);
    if (!el || el.classList.contains('hidden')) {
      this._hideImmediate(id);
      if (restoreIdle) this.syncIdle(true);
      return;
    }
    if (instant) {
      this._hideImmediate(id);
      if (restoreIdle) this.syncIdle(true);
      return;
    }
    clearTimeout(this.exitTimers[id]);
    const outCls = id === 'toast' ? 'anim-toast-out' : 'anim-banner-out';
    el.classList.remove('anim-banner-in', 'anim-toast-in', 'anim-pop-in');
    el.classList.add(outCls);
    this.exitTimers[id] = setTimeout(() => {
      delete this.exitTimers[id];
      el.classList.remove(outCls, 'has-timer', 'stuck-highlight');
      el.classList.add('hidden');
      if (restoreIdle) this.syncIdle(true);
    }, 220);
  },

  syncIdle(instant = false) {
    if (this.dangerActive) {
      const db = this._getEl('dangerBanner');
      if (!db || db.classList.contains('hidden')) {
        this._showImmediate('dangerBanner', 0, 'anim-banner-in');
      } else {
        this._hideAllExcept('dangerBanner');
      }
      return;
    }
    if (this.transientId) {
      this._hideAllExcept(this.transientId);
      return;
    }
    const showHint = !!(app.helpMode && !app.activeWipLessonId);
    if (showHint) {
      updateHintText(true);
      const hp = this._getEl('hintPill');
      const alreadyVisible = hp && !hp.classList.contains('hidden') && !hp.classList.contains('anim-banner-out');
      if (!alreadyVisible) {
        this._showImmediate('hintPill', 0, 'anim-banner-in');
      } else {
        this._hideAllExcept('hintPill');
      }
    } else {
      this._hideNotice('hintPill', instant, false);
    }
  },

  showCritical(id = 'dangerBanner') {
    clearTimeout(this.transientTimer);
    this.transientTimer = null;
    this.transientId = null;
    app.stuckHint.shown = false;
    this.dangerActive = true;
    this._showImmediate(id, 0, 'anim-banner-in');
  },

  showTransient(id, durationMs = 4000, enterClass = 'anim-banner-in') {
    if (this.dangerActive) return;
    clearTimeout(this.transientTimer);
    this.transientTimer = null;
    if (this.transientId && this.transientId !== id) {
      if (this.transientId === 'stuckHintBanner') app.stuckHint.shown = false;
      this._hideImmediate(this.transientId);
    }
    this.transientId = id;
    this._showImmediate(id, durationMs, enterClass);
    if (durationMs > 0) {
      this.transientTimer = setTimeout(() => {
        this.transientTimer = null;
        if (this.transientId === id) {
          if (id === 'stuckHintBanner') {
            app.stuckHint.shown = false;
            app.stuckHint.elapsed = 0;
          }
          this.dismiss(id, false);
        }
      }, durationMs);
    }
  },

  dismiss(id, instant = false) {
    if (id === 'dangerBanner') {
      this.dangerActive = false;
    } else if (this.transientId === id) {
      clearTimeout(this.transientTimer);
      this.transientTimer = null;
      this.transientId = null;
      if (id === 'stuckHintBanner') app.stuckHint.shown = false;
    }
    this._hideNotice(id, instant, true);
  },

  clearAll(instant = true) {
    this.dangerActive = false;
    clearTimeout(this.transientTimer);
    this.transientTimer = null;
    this.transientId = null;
    app.stuckHint.shown = false;
    for (let i = 0; i < this.IDS.length; i++) this._hideImmediate(this.IDS[i]);
    this.syncIdle(instant);
  }
};

function presentTopBanner(id, autoDismissMs = 0) {
  if (id === 'dangerBanner') {
    TopNoticeManager.showCritical('dangerBanner');
  } else if (id === 'easterBanner') {
    TopNoticeManager.showTransient('easterBanner', autoDismissMs || 6000, 'anim-banner-in');
  } else if (id === 'stuckHintBanner') {
    TopNoticeManager.showTransient('stuckHintBanner', autoDismissMs || 12000, 'anim-banner-in');
  } else if (id === 'toast') {
    TopNoticeManager.showTransient('toast', autoDismissMs || 3500, 'anim-toast-in');
  } else if (id === 'hintPill') {
    TopNoticeManager.syncIdle();
  } else {
    const el = document.getElementById(id);
    if (!el) return;
    clearTimeout(bannerTimers[id]);
    el.classList.remove('hidden', 'anim-banner-out', 'anim-banner-in');
    el.classList.toggle('has-timer', autoDismissMs > 0);
    if (autoDismissMs > 0) el.style.setProperty('--notice-ms', `${autoDismissMs}ms`);
    void el.offsetWidth;
    el.classList.add('anim-banner-in');
    if (autoDismissMs > 0) {
      bannerTimers[id] = setTimeout(() => dismissTopBanner(id), autoDismissMs);
    }
  }
}

function dismissTopBanner(id, instant = false) {
  if (TopNoticeManager.IDS.includes(id)) {
    TopNoticeManager.dismiss(id, instant);
    return;
  }
  const el = document.getElementById(id);
  if (!el || el.classList.contains('hidden')) return;
  clearTimeout(bannerTimers[id]);
  if (instant) {
    el.classList.remove('anim-banner-in', 'anim-banner-out');
    el.classList.add('hidden');
    return;
  }
  el.classList.remove('anim-banner-in');
  el.classList.add('anim-banner-out');
  bannerTimers[id] = setTimeout(() => {
    el.classList.remove('anim-banner-out');
    el.classList.add('hidden');
  }, 240);
}

function presentModal(backdropId, modalId) {
  const bd = document.getElementById(backdropId);
  const md = document.getElementById(modalId);
  if (!bd || !md) return;
  clearTimeout(modalTimers[modalId]);
  delete modalTimers[modalId];
  bd.classList.remove('hidden', 'anim-fade-out', 'anim-fade-in');
  md.classList.remove('hidden', 'anim-modal-out', 'anim-modal-in', 'anim-modal-shake');
  void md.offsetWidth;
  bd.classList.add('anim-fade-in');
  md.classList.add('anim-modal-in');
}

function dismissModal(backdropId, modalId, onDone) {
  const bd = document.getElementById(backdropId);
  const md = document.getElementById(modalId);
  clearTimeout(modalTimers[modalId]);
  delete modalTimers[modalId];
  if (!bd || !md || md.classList.contains('hidden')) {
    if (onDone) onDone();
    return;
  }
  bd.classList.remove('anim-fade-in');
  md.classList.remove('anim-modal-in', 'anim-modal-shake');
  bd.classList.add('anim-fade-out');
  md.classList.add('anim-modal-out');
  modalTimers[modalId] = setTimeout(() => {
    delete modalTimers[modalId];
    bd.classList.remove('anim-fade-out');
    md.classList.remove('anim-modal-out');
    bd.classList.add('hidden');
    md.classList.add('hidden');
    if (onDone) onDone();
  }, 220);
}

function closeAllAuxiliaryOverlays() {
  if (LabMinigame.active) LabMinigame.close(true);
  toggleDockMoreMenu(false);
  toggleArMoreMenu(false);
  toggleChecklistPopover(false);
  toggleKnowledgeSheet(false);
  toggleAchievementSheet(false);
}

// =========================================================================
// 3. SETTINGS & LEARNING PROGRESS PERSISTENCE
// =========================================================================
function loadSettings() {
  LabAudio.bgmEnabled = false;
  try {
    const raw = localStorage.getItem('sinholab_settings_v2') || localStorage.getItem('sinholab_settings_v1');
    if (raw) {
      const p = JSON.parse(raw);
      if (p.presetV4) {
        if (p.theme === 'dark' || p.theme === 'light') app.theme = p.theme;
        if (['sm', 'md', 'lg'].includes(p.fontSize)) app.fontSize = p.fontSize;
        if (['off', 'on', 'liquid'].includes(p.glassMode)) app.glassMode = p.glassMode;
        else if (typeof p.glassEnabled === 'boolean') app.glassMode = p.glassEnabled ? 'on' : 'off';
        if (p.liquidCfg && typeof p.liquidCfg === 'object') {
          app.liquidCfg = { ...DEFAULT_LIQUID_CFG, ...p.liquidCfg };
        }
      }
      if (typeof p.minigameEnabled === 'boolean') app.minigameEnabled = p.minigameEnabled;
      if (typeof p.strictGuidedMode === 'boolean') app.strictGuidedMode = p.strictGuidedMode;
      if (typeof p.lockHk2Lessons === 'boolean') app.lockHk2Lessons = p.lockHk2Lessons;
      if (typeof p.soundEnabled === 'boolean') LabAudio.enabled = p.soundEnabled;
      if (BGM_FEATURE_ENABLED && p.bgmDefaultOffV3 === true && typeof p.bgmEnabled === 'boolean') {
        LabAudio.bgmEnabled = p.bgmEnabled;
      } else {
        LabAudio.bgmEnabled = false;
      }
      if (typeof p.bgmIndex === 'number' && p.bgmIndex >= 0 && p.bgmDefaultV2) {
        LabAudio.bgmIndex = p.bgmIndex % LabAudio.bgmTracks.length;
      }
      if (typeof p.bgmVolume === 'number' && !Number.isNaN(p.bgmVolume) && p.bgmV3) {
        LabAudio.bgmVolume = Math.max(0, Math.min(1, p.bgmVolume));
      }
    }
  } catch (e) {}
  document.documentElement.setAttribute('data-theme', app.theme);
  document.documentElement.setAttribute('data-font', app.fontSize);
  document.documentElement.setAttribute('data-glass', app.glassMode);
  applyLiquidConfig();
}

function saveSettings() {
  try {
    localStorage.setItem('sinholab_settings_v2', JSON.stringify({
      theme: app.theme,
      fontSize: app.fontSize,
      glassMode: app.glassMode,
      minigameEnabled: app.minigameEnabled,
      strictGuidedMode: app.strictGuidedMode,
      lockHk2Lessons: app.lockHk2Lessons,
      liquidCfg: app.liquidCfg,
      soundEnabled: LabAudio.enabled,
      bgmEnabled: LabAudio.bgmEnabled,
      bgmIndex: LabAudio.bgmIndex,
      bgmDefaultV2: true,
      bgmDefaultOffV3: true,
      bgmVolume: LabAudio.bgmVolume,
      bgmV3: true,
      presetV4: true
    }));
  } catch (e) {}
}

function loadLearningProgress() {
  try {
    const rawAch = localStorage.getItem('sinholab_achievements_v2');
    if (rawAch) app.achievements = JSON.parse(rawAch) || {};
  } catch (e) { app.achievements = {}; }

  try {
    const rawProg = localStorage.getItem('sinholab_progress_v2');
    if (rawProg) {
      const p = JSON.parse(rawProg);
      if (p.unlocked && typeof p.unlocked === 'object') {
        app.unlocked = { ...createDefaultUnlocked(), ...p.unlocked };
      }
      if (p.quizCompleted && typeof p.quizCompleted === 'object') {
        app.quiz.completed = { ...p.quizCompleted };
      }
      if (p.telemetry && typeof p.telemetry === 'object') {
        app.telemetry = {
          ...createDefaultTelemetry(),
          ...p.telemetry,
          poe: p.telemetry.poe || {},
          quizStats: p.telemetry.quizStats || {}
        };
      }
    }
  } catch (e) {}

  try {
    const rawNb = localStorage.getItem('sinholab_notebook_v1');
    if (rawNb) {
      const nb = JSON.parse(rawNb);
      if (nb && typeof nb === 'object') {
        if (nb.bookmarks && typeof nb.bookmarks === 'object') app.notebook.bookmarks = nb.bookmarks;
        if (nb.notes && typeof nb.notes === 'object') app.notebook.notes = nb.notes;
      }
    }
  } catch (e) {}
}

let saveNotebookTimer = null;
function saveNotebookData() {
  try {
    localStorage.setItem('sinholab_notebook_v1', JSON.stringify({
      bookmarks: app.notebook.bookmarks || {},
      notes: app.notebook.notes || {}
    }));
  } catch (e) {}
}

function scheduleSaveNotebookData() {
  clearTimeout(saveNotebookTimer);
  saveNotebookTimer = setTimeout(() => {
    saveNotebookTimer = null;
    saveNotebookData();
  }, 350);
}

function saveLearningProgress() {
  try {
    localStorage.setItem('sinholab_achievements_v2', JSON.stringify(app.achievements));
    localStorage.setItem('sinholab_progress_v2', JSON.stringify({
      unlocked: app.unlocked,
      quizCompleted: app.quiz.completed,
      telemetry: app.telemetry
    }));
  } catch (e) {}
}

function scheduleSaveSettings() {
  clearTimeout(saveSettingsTimer);
  saveSettingsTimer = setTimeout(() => {
    saveSettingsTimer = null;
    saveSettings();
  }, 180);
}

function scheduleSaveLearningProgress() {
  clearTimeout(saveProgressTimer);
  saveProgressTimer = setTimeout(() => {
    saveProgressTimer = null;
    saveLearningProgress();
  }, 400);
}

function resetAllLearningData() {
  LabAudio.playGlassClick();
  clearTimeout(quizAutoOpenTimer);
  quizAutoOpenTimer = null;
  LabMinigame.close(true);
  clearInteractionState();
  stopAutoDemo();
  LabAudio.stopLoops();
  particles = [];
  app.drag.target = null;
  app.introShown = {};
  app.guidanceGlowUntil = 0;
  TopNoticeManager.clearAll(true);

  app.unlocked = createDefaultUnlocked();
  app.achievements = {};
  app.telemetry = createDefaultTelemetry();
  app.quiz.completed = {};
  app.quiz.notifiedReady = {};
  app.quiz.open = false;
  app.quiz.index = 0;
  app.quiz.score = 0;
  app.quiz.answered = false;
  app.quiz.selected = -1;
  app.incidentLocked = false;
  app.notebook.bookmarks = {};
  app.notebook.notes = {};
  try {
    localStorage.removeItem('sinholab_achievements_v1');
    localStorage.removeItem('sinholab_achievements_v2');
    localStorage.removeItem('sinholab_progress_v2');
    localStorage.removeItem('sinholab_notebook_v1');
  } catch (e) {}

  initAllLabModules();
  if (!isExperimentUnlocked(app.activeLessonId, app.activeExp)) {
    const firstExp = getActiveLessonMeta()?.experiments?.[0];
    if (firstExp) app.activeExp = firstExp.id;
  }
  lastChecklistKey = '';
  lastHintText = '';
  lastHintBadgeKey = '';
  renderTopChrome();
  renderSidebar();
  renderKnowledgeSheet();
  renderAchievementSheet();
  renderChecklist(true);
  updateQuizDockBadge();
  updatePoeTopPill();
  updateReportBadges();
  resetStuckHintTimer();
  if (app.helpMode) updateHintText(true);
  showToast('Đã đặt lại phiên học tập mới hoàn toàn', 'check');
}

function setThemeMode(mode) {
  LabAudio.playGlassClick();
  app.theme = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', app.theme);
  startMenuStaticDrawn = false;
  saveSettings();
  updateSettingsUI();
}

function setFontSize(size) {
  LabAudio.playGlassClick();
  app.fontSize = size;
  document.documentElement.setAttribute('data-font', size);
  saveSettings();
  updateSettingsUI();
  scheduleResize();
  updateExpScrollArrows();
  showToast('Đã cập nhật cỡ chữ hiển thị', 'info');
}

function toggleSound() {
  LabAudio.enabled = !LabAudio.enabled;
  if (!LabAudio.enabled) LabAudio.stopLoops();
  else LabAudio.playGlassClick();
  saveSettings();
  updateSettingsUI();
  showToast(LabAudio.enabled ? 'Đã bật âm thanh phòng thí nghiệm' : 'Đã tắt âm thanh phòng thí nghiệm', 'info');
}

function getBgmDisplayInfo(track, idx = LabAudio.bgmIndex) {
  const titleMap = {
    'Border of a Wood': 'Giai điệu 1',
    'Time Flies': 'Giai điệu 2'
  };
  const rawTitle = track && track.title ? track.title : '';
  return {
    title: titleMap[rawTitle] || `Giai điệu ${(idx || 0) + 1}`,
    artist: 'Nhạc nền nhẹ'
  };
}

function toggleBgm() {
  LabAudio.playGlassClick();
  LabAudio.setBgmEnabled(!LabAudio.bgmEnabled);
  saveSettings();
  updateSettingsUI();
  const info = getBgmDisplayInfo(LabAudio.getCurrentTrack(), LabAudio.bgmIndex);
  showToast(LabAudio.bgmEnabled ? `Đang phát nhạc nền: ${info.title}` : 'Đã tắt nhạc nền', 'info');
}

function nextBgmTrack() {
  LabAudio.playGlassClick();
  if (!LabAudio.bgmEnabled) LabAudio.bgmEnabled = true;
  LabAudio.nextTrack(true);
  saveSettings();
  updateSettingsUI();
  const info = getBgmDisplayInfo(LabAudio.getCurrentTrack(), LabAudio.bgmIndex);
  showToast(`Đang phát: ${info.title}`, 'info');
}

function prevBgmTrack() {
  LabAudio.playGlassClick();
  if (!LabAudio.bgmEnabled) LabAudio.bgmEnabled = true;
  LabAudio.prevTrack(true);
  saveSettings();
  updateSettingsUI();
  const info = getBgmDisplayInfo(LabAudio.getCurrentTrack(), LabAudio.bgmIndex);
  showToast(`Đang phát: ${info.title}`, 'info');
}

function updateMiniPlayerUI() {
  const box = document.getElementById('miniPlayer');
  const titleEl = document.getElementById('miniBgmTitle');
  const subEl = document.getElementById('miniBgmSub');
  const icPlay = document.getElementById('miniBgmIconPlay');
  const icPause = document.getElementById('miniBgmIconPause');
  if (!box) return;

  const track = LabAudio.getCurrentTrack();
  const info = getBgmDisplayInfo(track, LabAudio.bgmIndex);
  const playing = LabAudio.bgmEnabled && (LabAudio.isBgmPlaying() || !LabAudio.bgmAudio);
  box.classList.toggle('is-muted', !LabAudio.bgmEnabled);
  if (titleEl && track) titleEl.textContent = info.title;
  if (subEl && track) {
    subEl.textContent = LabAudio.bgmEnabled
      ? `${LabAudio.bgmIndex + 1}/${LabAudio.bgmTracks.length} · ${info.artist}`
      : 'Đã tắt nhạc';
  }
  if (icPlay && icPause) {
    icPlay.classList.toggle('hidden', playing);
    icPause.classList.toggle('hidden', !playing);
  }
  renderMusicPlayerModal();
}

function openMusicPlayerModal() {
  LabAudio.playGlassClick();
  closeAllAuxiliaryOverlays();
  presentModal('musicBackdrop', 'musicModal');
  renderMusicPlayerModal();
}

function closeMusicPlayerModal() {
  dismissModal('musicBackdrop', 'musicModal');
}

function selectBgmTrack(idx) {
  LabAudio.playGlassClick();
  LabAudio.bgmEnabled = true;
  LabAudio.playTrack(idx, true);
  saveSettings();
  updateSettingsUI();
}

function renderMusicPlayerModal() {
  const modal = getCachedEl('musicModal');
  if (modal && modal.classList.contains('hidden')) return;
  const list = document.getElementById('musicPlaylistList');
  if (!list) return;
  const track = LabAudio.getCurrentTrack();
  const info = getBgmDisplayInfo(track, LabAudio.bgmIndex);
  const titleEl = document.getElementById('musicModalTitle');
  const artistEl = document.getElementById('musicModalArtist');
  const licEl = document.getElementById('musicModalLicenseBadge');
  const playBtn = document.getElementById('musicModalPlayBtn');
  const volRange = document.getElementById('musicModalVolRange');
  const volVal = document.getElementById('musicModalVolVal');

  if (titleEl && track) titleEl.textContent = info.title;
  if (artistEl && track) artistEl.textContent = info.artist;
  if (licEl && track) {
    licEl.textContent = 'Nhạc nền';
    licEl.className = 'badge-pill badge-sky';
  }
  if (playBtn) {
    playBtn.textContent = LabAudio.bgmEnabled ? 'Tạm dừng' : 'Phát nhạc';
  }
  const pct = Math.round((LabAudio.bgmVolume || 0) * 100);
  if (volRange && Number(volRange.value) !== pct) volRange.value = String(pct);
  if (volVal) volVal.textContent = `${pct}%`;

  syncMusicTimeUI(LabAudio.bgmAudio ? LabAudio.bgmAudio.currentTime : 0, LabAudio.bgmAudio ? LabAudio.bgmAudio.duration : 0);

  if (lastRenderedBgmIdx !== LabAudio.bgmIndex || !list.childElementCount) {
    lastRenderedBgmIdx = LabAudio.bgmIndex;
    list.innerHTML = LabAudio.bgmTracks.map((t, i) => {
      const active = i === LabAudio.bgmIndex;
      const tInfo = getBgmDisplayInfo(t, i);
      return `
        <button onclick="selectBgmTrack(${i})" class="music-track-row btn-press ${active ? 'is-active' : ''}">
          <div style="min-width:0;flex:1;">
            <div style="font-size:0.84rem;font-weight:700;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${i + 1}. ${tInfo.title}</div>
            <div style="font-size:0.72rem;color:var(--text-muted);">${tInfo.artist}</div>
          </div>
          <span class="badge-pill ${active ? 'badge-sky' : 'badge-dev'}" style="flex-shrink:0;">
            ${active ? 'Đang chọn' : 'Nhạc'}
          </span>
        </button>`;
    }).join('');
  }
}

function formatTimeMMSS(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function seekBgmProgress(pct) {
  const a = LabAudio.bgmAudio;
  if (!a || !Number.isFinite(a.duration) || a.duration <= 0) return;
  LabAudio.seekBgm((Number(pct) / 100) * a.duration);
}

function syncMusicTimeUI(cur, dur) {
  const modal = getCachedEl('musicModal');
  if (modal && modal.classList.contains('hidden')) return;
  const curEl = getCachedEl('musicTimeCur');
  const durEl = getCachedEl('musicTimeDur');
  const seekEl = getCachedEl('musicSeekRange');
  if (curEl) curEl.textContent = formatTimeMMSS(cur);
  if (durEl) durEl.textContent = formatTimeMMSS(dur);
  if (seekEl && dur > 0) {
    seekEl.value = String(Math.round((cur / dur) * 100));
  }
}

function setBgmVolume(pct) {
  const rounded = Math.round(Math.max(0, Math.min(100, Number(pct) || 0)));
  const v = rounded / 100;
  LabAudio.setBgmVolume(v);
  if (BGM_FEATURE_ENABLED && v > 0 && LabAudio.bgmEnabled) LabAudio.ensureBgmStarted();
  scheduleSaveSettings();
  const bgmRange = getCachedEl('bgmVolRange');
  const bgmLbl = getCachedEl('bgmVolVal');
  if (bgmRange && Number(bgmRange.value) !== rounded) bgmRange.value = String(rounded);
  if (bgmLbl) bgmLbl.textContent = `${rounded}%`;
  const mRange = getCachedEl('musicModalVolRange');
  const mLbl = getCachedEl('musicModalVolVal');
  if (mRange && Number(mRange.value) !== rounded) mRange.value = String(rounded);
  if (mLbl) mLbl.textContent = `${rounded}%`;
}

function toggleMinigameSetting() {
  LabAudio.playGlassClick();
  app.minigameEnabled = !app.minigameEnabled;
  if (!app.minigameEnabled && LabMinigame.active) LabMinigame.close(true);
  saveSettings();
  updateSettingsUI();
  showToast(
    app.minigameEnabled
      ? 'Đã bật phóng to khi nhỏ giọt'
      : 'Đã tắt phóng to khi nhỏ giọt (làm nhanh)',
    'info'
  );
}

function toggleStrictGuidedMode() {
  LabAudio.playGlassClick();
  app.strictGuidedMode = !app.strictGuidedMode;
  saveSettings();
  updateSettingsUI();
  renderTopChrome();
  renderSidebar();
  showToast(
    app.strictGuidedMode
      ? 'Đã bật hướng dẫn từng bước (làm lần lượt từng thí nghiệm)'
      : 'Đã bật chế độ tự do (mở tất cả thí nghiệm)',
    'info'
  );
}

function toggleHk2LockMode() {
  LabAudio.playGlassClick();
  app.lockHk2Lessons = !app.lockHk2Lessons;
  saveSettings();
  updateSettingsUI();
  if (app.lockHk2Lessons && isLessonHk2Locked(app.activeLessonId)) {
    const firstOpen = CURRICULUM.labLessons.find(l => (l.subject || 'chem') === app.activeSubject && (l.grade || 9) === app.activeGrade && l.status === 'ready' && !isLessonHk2Locked(l.id))
      || CURRICULUM.labLessons.find(l => l.status === 'ready' && !isLessonHk2Locked(l.id));
    if (firstOpen && firstOpen.experiments?.[0]) {
      switchExperiment(firstOpen.id, firstOpen.experiments[0].id);
    }
  }
  renderTopChrome();
  renderSidebar();
  showToast(
    app.lockHk2Lessons
      ? 'Đã tạm khóa các bài Học kì 2 theo chương trình hiện tại'
      : 'Đã mở khóa tất cả các bài Học kì 2 để xem trước',
    'info'
  );
}

function applyLiquidConfig() {
  const root = document.documentElement;
  const c = app.liquidCfg;
  root.style.setProperty('--lg-blur', `${c.blur}px`);
  root.style.setProperty('--lg-sat', `${c.sat}%`);
  root.style.setProperty('--lg-alpha', (c.alpha / 100).toFixed(2));
  root.style.setProperty('--lg-spec', (c.spec / 100).toFixed(2));
  root.style.setProperty('--lg-radius', `${c.radius}px`);
  root.setAttribute('data-lg-refract', c.refract > 0 ? 'on' : 'off');
  root.setAttribute('data-lg-jelly', c.jelly ? 'on' : 'off');
  const disp = document.getElementById('lgDispMap');
  if (disp) disp.setAttribute('scale', String(c.refract));
}

function updateLiquidParam(key, rawVal) {
  const val = Number(rawVal);
  if (Number.isNaN(val)) return;
  app.liquidCfg[key] = val;
  applyLiquidConfig();
  scheduleSaveSettings();
  const map = {
    blur: ['lgValBlur', 'px'],
    alpha: ['lgValAlpha', '%'],
    sat: ['lgValSat', '%'],
    spec: ['lgValSpec', '%'],
    radius: ['lgValRadius', 'px'],
    refract: ['lgValRefract', '']
  };
  const info = map[key];
  if (info) {
    const lbl = getCachedEl(info[0]);
    if (lbl) lbl.textContent = `${val}${info[1]}`;
  }
}

function toggleLiquidJelly() {
  LabAudio.playGlassClick();
  app.liquidCfg.jelly = !app.liquidCfg.jelly;
  applyLiquidConfig();
  saveSettings();
  updateSettingsUI();
}

function resetLiquidConfig() {
  LabAudio.playGlassClick();
  app.liquidCfg = { ...DEFAULT_LIQUID_CFG };
  applyLiquidConfig();
  saveSettings();
  updateSettingsUI();
  showToast('Đã đặt lại hiệu ứng nền về mặc định', 'info');
}

function setGlassMode(mode) {
  LabAudio.playGlassClick();
  app.glassMode = ['off', 'on', 'liquid'].includes(mode) ? mode : 'on';
  document.documentElement.setAttribute('data-glass', app.glassMode);
  applyLiquidConfig();
  saveSettings();
  updateSettingsUI();
  const labels = {
    off: 'Đã chuyển sang nền Đơn giản (Mượt nhất)',
    on: 'Đã chuyển sang nền Mờ nhẹ',
    liquid: 'Đã chuyển sang nền Trong suốt'
  };
  showToast(labels[app.glassMode], 'info');
}

function openSettingsModal() {
  LabAudio.playGlassClick();
  closeAllAuxiliaryOverlays();
  updateSettingsUI();
  presentModal('settingsBackdrop', 'settingsModal');
}

function closeSettingsModal() {
  dismissModal('settingsBackdrop', 'settingsModal');
}

function handleCreditsIconTap() {
  LabAudio.playGlassClick();
  const box = document.getElementById('creditsRevealBox');
  if (!box) return;
  const opening = box.classList.contains('hidden');
  box.classList.toggle('hidden');
  app.creditsUnlocked = true;
  if (opening) {
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function updateSettingsUI() {
  const mmBtn = document.getElementById('setModeMouse');
  const maBtn = document.getElementById('setModeAr');
  if (mmBtn && maBtn) {
    mmBtn.classList.toggle('active', app.inputMode !== 'ar');
    maBtn.classList.toggle('active', app.inputMode === 'ar');
  }
  const lBtn = document.getElementById('setThemeLight');
  const dBtn = document.getElementById('setThemeDark');
  if (lBtn && dBtn) {
    lBtn.classList.toggle('active', app.theme === 'light');
    dBtn.classList.toggle('active', app.theme === 'dark');
  }
  ['sm', 'md', 'lg'].forEach(sz => {
    const btn = document.getElementById('setFont' + sz.charAt(0).toUpperCase() + sz.slice(1));
    if (btn) btn.classList.toggle('active', app.fontSize === sz);
  });
  const sBtn = document.getElementById('setSoundToggle');
  if (sBtn) {
    sBtn.textContent = LabAudio.enabled ? 'Đang bật' : 'Đang tắt';
    sBtn.classList.toggle('on', LabAudio.enabled);
  }
  const bgmBtn = document.getElementById('setBgmToggle');
  if (bgmBtn) {
    bgmBtn.textContent = LabAudio.bgmEnabled ? 'Đang bật' : 'Đang tắt';
    bgmBtn.classList.toggle('on', LabAudio.bgmEnabled);
  }
  const bgmMenuBadge = document.getElementById('bgmMenuBadge');
  if (bgmMenuBadge) {
    bgmMenuBadge.textContent = LabAudio.bgmEnabled ? 'Đang bật' : 'Đang tắt';
    bgmMenuBadge.className = 'badge-pill ' + (LabAudio.bgmEnabled ? 'badge-ready' : 'badge-dev');
  }
  const bgmPct = Math.round((LabAudio.bgmVolume || 0) * 100);
  const bgmRange = document.getElementById('bgmVolRange');
  const bgmLbl = document.getElementById('bgmVolVal');
  if (bgmRange && Number(bgmRange.value) !== bgmPct) bgmRange.value = String(bgmPct);
  if (bgmLbl) bgmLbl.textContent = `${bgmPct}%`;
  updateMiniPlayerUI();
  const mgBtn = document.getElementById('setMinigameToggle');
  if (mgBtn) {
    mgBtn.textContent = app.minigameEnabled ? 'Đang bật' : 'Đang tắt';
    mgBtn.classList.toggle('on', app.minigameEnabled);
  }
  const sgBtn = document.getElementById('setStrictGuidedToggle');
  if (sgBtn) {
    sgBtn.textContent = app.strictGuidedMode ? 'Đang bật' : 'Đang tắt';
    sgBtn.classList.toggle('on', app.strictGuidedMode);
  }
  const hk2Btn = document.getElementById('setHk2LockToggle');
  if (hk2Btn) {
    hk2Btn.textContent = app.lockHk2Lessons ? 'Đang khóa' : 'Đã mở';
    hk2Btn.classList.toggle('on', app.lockHk2Lessons);
  }
  ['off', 'on', 'liquid'].forEach(gm => {
    const btn = document.getElementById('setGlass' + gm.charAt(0).toUpperCase() + gm.slice(1));
    if (btn) btn.classList.toggle('active', app.glassMode === gm);
  });

  const devBox = document.getElementById('liquidDevBox');
  if (devBox) devBox.classList.toggle('hidden', app.glassMode !== 'liquid');

  const c = app.liquidCfg;
  const syncSlider = (inId, valId, val, suffix = '') => {
    const inp = document.getElementById(inId);
    const lbl = document.getElementById(valId);
    if (inp && Number(inp.value) !== val) inp.value = String(val);
    if (lbl) lbl.textContent = `${val}${suffix}`;
  };
  syncSlider('lgInBlur', 'lgValBlur', c.blur, 'px');
  syncSlider('lgInAlpha', 'lgValAlpha', c.alpha, '%');
  syncSlider('lgInSat', 'lgValSat', c.sat, '%');
  syncSlider('lgInSpec', 'lgValSpec', c.spec, '%');
  syncSlider('lgInRadius', 'lgValRadius', c.radius, 'px');
  syncSlider('lgInRefract', 'lgValRefract', c.refract, '');

  const jellyBtn = document.getElementById('lgJellyToggle');
  if (jellyBtn) {
    jellyBtn.textContent = c.jelly ? 'Đang bật' : 'Đang tắt';
    jellyBtn.classList.toggle('on', c.jelly);
  }
}

function toggleArMode() {
  const isArOrStarting = app.inputMode === 'ar' || (typeof LabARCamera !== 'undefined' && LabARCamera.starting);
  if (isArOrStarting) {
    setInputMode('mouse');
  } else {
    openArGuideModal();
  }
}

function openArGuideModal() {
  LabAudio.playGlassClick();
  closeAllAuxiliaryOverlays();
  const startBtn = document.getElementById('arGuideStartBtn');
  if (startBtn) {
    startBtn.textContent = app.inputMode === 'ar' ? 'Đã hiểu, tiếp tục' : 'Bật Camera ngay';
  }
  presentModal('arGuideBackdrop', 'arGuideModal');
}

function closeArGuideModal() {
  dismissModal('arGuideBackdrop', 'arGuideModal');
}

function confirmStartArMode() {
  closeArGuideModal();
  if (app.inputMode !== 'ar') {
    setInputMode('ar');
  }
}

function toggleArMoreMenu(force) {
  const menu = document.getElementById('arMoreMenu');
  if (!menu) return;
  const isClosed = menu.classList.contains('hidden') || menu.classList.contains('anim-pop-out');
  const next = typeof force === 'boolean' ? force : isClosed;
  if (next === isClosed) LabAudio.playGlassClick();
  clearTimeout(popoverTimers.arMoreMenu);
  delete popoverTimers.arMoreMenu;
  const btn = document.getElementById('arMoreBtn');
  if (btn) btn.setAttribute('aria-expanded', next ? 'true' : 'false');
  if (next) {
    menu.classList.remove('hidden', 'anim-pop-out', 'anim-pop-in');
    void menu.offsetWidth;
    menu.classList.add('anim-pop-in');
  } else if (!menu.classList.contains('hidden')) {
    menu.classList.remove('anim-pop-in');
    menu.classList.add('anim-pop-out');
    popoverTimers.arMoreMenu = setTimeout(() => {
      delete popoverTimers.arMoreMenu;
      menu.classList.remove('anim-pop-out');
      menu.classList.add('hidden');
    }, 200);
  }
}

function updateInputModeUI() {
  const isAr = app.inputMode === 'ar';
  document.body.classList.toggle('ar-mode-active', isAr);
  const aBtn = document.getElementById('modeArBtn');
  const hud = document.getElementById('arHudBar');
  if (aBtn) {
    aBtn.classList.toggle('active', isAr);
    aBtn.classList.toggle('ar-active', isAr);
  }
  if (hud) hud.classList.toggle('hidden', !isAr);
  if (!isAr) toggleArMoreMenu(false);
  updateSettingsUI();
}

async function setInputMode(mode, silent = false) {
  const next = mode === 'ar' ? 'ar' : 'mouse';
  const arRunningOrStarting = typeof LabARCamera !== 'undefined' && (LabARCamera.active || LabARCamera.starting);
  if (next === 'ar' && typeof LabARCamera !== 'undefined' && LabARCamera.starting) {
    return;
  }
  if (next === app.inputMode && ((next === 'mouse' && !arRunningOrStarting) || (next === 'ar' && arRunningOrStarting))) {
    updateInputModeUI();
    return;
  }
  const reqId = ++arModeReqId;
  if (!silent) LabAudio.playGlassClick();

  if (next === 'ar') {
    if (typeof LabARCamera === 'undefined') {
      showToast('Trình duyệt chưa hỗ trợ điều khiển bằng Camera.', 'warn');
      return;
    }
    const hud = document.getElementById('arHudBar');
    if (hud) hud.classList.remove('hidden');
    document.body.classList.add('ar-mode-active');
    const ok = await LabARCamera.start();
    if (reqId !== arModeReqId) {
      if (LabARCamera.active) LabARCamera.stop();
      return;
    }
    if (ok && LabARCamera.active) {
      app.inputMode = 'ar';
      updateInputModeUI();
    } else {
      app.inputMode = 'mouse';
      updateInputModeUI();
    }
    return;
  }

  const wasAr = app.inputMode === 'ar' || arRunningOrStarting;
  app.inputMode = 'mouse';
  if (typeof LabARCamera !== 'undefined') LabARCamera.stop();
  updateInputModeUI();
  if (!silent && wasAr) {
    showToast('Đã quay về điều khiển bằng chuột / chạm tay', 'info');
  }
}

// =========================================================================
// 4. RESPONSIVE CANVAS & IMPROVED PORTRAIT MOBILE FRAMING
// =========================================================================
let resizeRaf = 0;
function scheduleResize() {
  if (resizeRaf) return;
  resizeRaf = requestAnimationFrame(() => {
    resizeRaf = 0;
    resizeCanvas();
    updateExpScrollArrows();
  });
}

function resizeCanvas() {
  const wrap = document.getElementById('canvasWrapper');
  if (!wrap || !canvas) return;
  const rect = wrap.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  view.isMobile = rect.width < 768;
  const dprCap = view.isMobile ? 1.85 : 2;
  const dpr = Math.min(window.devicePixelRatio || 1, dprCap);

  view.w = rect.width;
  view.h = rect.height;
  view.left = rect.left;
  view.top = rect.top;
  view.dpr = dpr;

  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const isPortrait = rect.height > rect.width * 1.05;
  // Tighter horizontal crop on portrait phones so lab apparatus renders ~12% larger & clearer
  const effectiveVW = isPortrait ? 840 : VW;
  const topSafe = view.isMobile ? 98 : 66;
  const botSafe = view.isMobile ? 118 : 74;
  const availH = Math.max(240, rect.height - topSafe - botSafe);

  const scaleX = rect.width / effectiveVW;
  const scaleY = availH / (VH - 48);
  view.scale = Math.min(scaleX, scaleY);
  view.ox = rect.width * 0.5 - (VW * 0.5) * view.scale;
  view.oy = topSafe + (availH - VH * view.scale) * 0.5 + (isPortrait ? 18 : 6);
  startMenuStaticDrawn = false;
}

function screenToVirtual(clientX, clientY) {
  return {
    x: (clientX - view.left - view.ox) / view.scale,
    y: (clientY - view.top - view.oy) / view.scale
  };
}

// =========================================================================
// 5. NAVIGATION, TOP BAR WITH SCROLL ARROWS, SIDEBAR & POPOVERS
// =========================================================================
function scrollExpBar(delta) {
  const bar = document.getElementById('expSegmentedBar');
  if (!bar) return;
  LabAudio.playGlassClick();
  bar.scrollBy({ left: delta, behavior: 'smooth' });
  setTimeout(updateExpScrollArrows, 220);
}

function updateExpScrollArrows() {
  const bar = document.getElementById('expSegmentedBar');
  const lBtn = document.getElementById('expScrollLeftBtn');
  const rBtn = document.getElementById('expScrollRightBtn');
  if (!bar || !lBtn || !rBtn) return;
  const canScroll = bar.scrollWidth > bar.clientWidth + 6;
  if (!canScroll) {
    lBtn.classList.add('hidden');
    rBtn.classList.add('hidden');
    return;
  }
  lBtn.classList.toggle('hidden', bar.scrollLeft <= 4);
  rBtn.classList.toggle('hidden', bar.scrollLeft + bar.clientWidth >= bar.scrollWidth - 4);
}

function renderTopChrome() {
  const codeEl = document.getElementById('topLessonCode');
  const titleEl = document.getElementById('topLessonTitle');

  if (app.activeWipLessonId) {
    const wipL = CURRICULUM.labLessons.find(l => l.id === app.activeWipLessonId)
      || CURRICULUM.theoryLessons.find(l => l.id === app.activeWipLessonId);
    if (codeEl) codeEl.textContent = wipL ? wipL.code : `KHTN ${app.activeGrade}`;
    if (titleEl) titleEl.textContent = wipL ? wipL.title : 'Đang phát triển';
    updateStageVisibility();
    return;
  }

  const meta = getActiveLessonMeta();
  if (codeEl) codeEl.textContent = meta.code;
  if (titleEl) titleEl.textContent = meta.title;
  updateStageVisibility();

  const bar = document.getElementById('expSegmentedBar');
  if (!bar) return;

  bar.innerHTML = (meta.experiments || []).map(exp => {
    const active = app.activeExp === exp.id;
    const locked = !isExperimentUnlocked(app.activeLessonId, exp.id);
    const done = isExpDoneById(app.activeLessonId, exp.id);
    const tipTitle = escapeHtml(locked ? getLockedExpMessage(app.activeLessonId, exp.id) : exp.fullLabel);
    return `
      <button role="tab" aria-selected="${active}" onclick="switchExperiment('${app.activeLessonId}', '${exp.id}', this)"
        class="seg-btn ${active ? 'active' : ''} ${locked ? 'is-locked' : ''} ${done && !locked ? 'is-done' : ''}"
        title="${tipTitle}">
        ${locked ? SVG_ICONS.lockSm : ''}
        <span>${exp.shortLabel}</span>
      </button>`;
  }).join('');

  requestAnimationFrame(() => {
    const activeTab = bar.querySelector('.seg-btn.active');
    if (activeTab && bar.scrollWidth > bar.clientWidth + 6) {
      activeTab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
    updateExpScrollArrows();
  });
}

function updateStageVisibility() {
  const isBlueprint = !!app.activeWipLessonId;
  const cw = document.getElementById('canvasWrapper');
  const bw = document.getElementById('blueprintWrapper');
  const dock = document.getElementById('bottomDock');
  const expShell = document.getElementById('expBarShell');
  const arBtn = document.getElementById('modeArBtn');

  if (cw) cw.classList.toggle('hidden', isBlueprint);
  if (bw) bw.classList.toggle('hidden', !isBlueprint);
  if (dock) dock.classList.toggle('hidden', isBlueprint);
  if (expShell) expShell.classList.toggle('hidden', isBlueprint);
  if (arBtn) arBtn.classList.toggle('hidden', isBlueprint);
  TopNoticeManager.syncIdle(true);

  if (isBlueprint) {
    renderBlueprintView();
  }
}

function renderSubjectSwitcher() {
  const cBtn = document.getElementById('subChemBtn');
  const pBtn = document.getElementById('subPhysBtn');
  if (cBtn) {
    cBtn.classList.toggle('active', app.activeSubject === 'chem');
    cBtn.setAttribute('aria-selected', app.activeSubject === 'chem' ? 'true' : 'false');
  }
  if (pBtn) {
    pBtn.classList.toggle('active', app.activeSubject === 'phys');
    pBtn.setAttribute('aria-selected', app.activeSubject === 'phys' ? 'true' : 'false');
  }
}

function selectSubject(subject) {
  if (subject !== 'chem' && subject !== 'phys') return;
  LabAudio.playGlassClick();
  app.activeSubject = subject;
  app.activeWipLessonId = null;

  const firstReady = CURRICULUM.labLessons.find(l => (l.subject || 'chem') === subject && (l.grade || 9) === app.activeGrade && l.status === 'ready' && !isLessonHk2Locked(l.id))
    || CURRICULUM.labLessons.find(l => (l.subject || 'chem') === subject && l.status === 'ready' && !isLessonHk2Locked(l.id))
    || CURRICULUM.labLessons.find(l => (l.subject || 'chem') === subject && (l.grade || 9) === app.activeGrade && l.status === 'ready')
    || CURRICULUM.labLessons.find(l => (l.subject || 'chem') === subject && l.status === 'ready');
  if (firstReady && firstReady.experiments && firstReady.experiments[0]) {
    app.activeGrade = firstReady.grade || 9;
    switchExperiment(firstReady.id, firstReady.experiments[0].id, null, true);
    return;
  }
  renderSubjectSwitcher();
  renderGradeSwitcher();
  renderSidebar();
  renderTopChrome();
}

function selectGrade(grade) {
  LabAudio.playGlassClick();
  app.activeGrade = grade;
  app.activeWipLessonId = null;

  // Only refresh the sidebar list so students can calmly browse and pick a lesson
  renderSubjectSwitcher();
  renderGradeSwitcher();
  renderSidebar();
  scheduleResize();
}

function clearInteractionState() {
  app.drag.target = null;
  app.hoverLabel = null;
  app.shake = 0;
  if (canvas) canvas.style.cursor = 'default';
  stopSpeechGuide();
  if (typeof LabARCamera !== 'undefined' && LabARCamera.clearGrab) LabARCamera.clearGrab();
}

function triggerStageTransition() {
  const el = app.activeWipLessonId
    ? document.getElementById('blueprintWrapper')
    : document.getElementById('canvasWrapper');
  if (!el) return;
  el.classList.remove('stage-enter');
  void el.offsetWidth;
  el.classList.add('stage-enter');
}

function openWipLesson(lessonId) {
  LabAudio.playGlassClick();
  clearTimeout(quizAutoOpenTimer);
  quizAutoOpenTimer = null;
  LabMinigame.close(true);
  clearInteractionState();
  const item = CURRICULUM.labLessons.find(l => l.id === lessonId)
    || CURRICULUM.theoryLessons.find(l => l.id === lessonId);
  app.activeGrade = item ? (item.grade || 9) : app.activeGrade;
  app.activeWipLessonId = lessonId;
  stopAutoDemo();
  LabAudio.stopLoops();
  setInputMode('mouse', true);
  app.guidanceGlowUntil = 0;
  TopNoticeManager.clearAll(true);
  resetStuckHintTimer();
  toggleSidebar(false, true);
  renderGradeSwitcher();
  renderSidebar();
  renderTopChrome();
  triggerStageTransition();
}

function returnToReadyLab() {
  LabAudio.playGlassClick();
  app.activeWipLessonId = null;
  const cur = CURRICULUM.labLessons.find(l => l.id === app.activeLessonId);
  if (!cur || (cur.grade || 9) !== app.activeGrade || (cur.subject || 'chem') !== app.activeSubject || cur.status !== 'ready') {
    const firstReady = CURRICULUM.labLessons.find(l => (l.subject || 'chem') === app.activeSubject && (l.grade || 9) === app.activeGrade && l.status === 'ready')
      || CURRICULUM.labLessons.find(l => (l.subject || 'chem') === app.activeSubject && l.status === 'ready');
    if (firstReady && firstReady.experiments && firstReady.experiments[0]) {
      switchExperiment(firstReady.id, firstReady.experiments[0].id);
      return;
    }
  }
  resetStuckHintTimer();
  renderGradeSwitcher();
  renderSidebar();
  renderTopChrome();
  triggerStageTransition();
  renderChecklist(true);
  updatePoeTopPill();
  if (app.helpMode) updateHintText(true);
  scheduleResize();
  maybeShowExpIntro();
}

function renderGradeSwitcher() {
  renderSubjectSwitcher();
  const el = document.getElementById('gradeSwitcher');
  if (!el) return;
  const grades = CURRICULUM.grades;
  el.style.gridTemplateColumns = `repeat(${grades.length}, 1fr)`;
  el.innerHTML = grades.map(g => `
    <button role="tab" aria-selected="${app.activeGrade === g.grade}" onclick="selectGrade(${g.grade})"
      class="seg-choice btn-press ${app.activeGrade === g.grade ? 'active' : ''}"
      style="padding:7px 4px;font-size:0.78rem;">
      ${g.label}
    </button>`).join('');
}

function renderBlueprintView() {
  const bw = document.getElementById('blueprintWrapper');
  if (!bw) return;

  const wipLab = CURRICULUM.labLessons.find(l => l.id === app.activeWipLessonId);
  const theory = CURRICULUM.theoryLessons.find(l => l.id === app.activeWipLessonId);
  const item = wipLab || theory;
  const isTheory = !!theory;
  const gNum = item ? (item.grade || 9) : app.activeGrade;

  bw.innerHTML = `
    <div class="glass-strong squircle" style="max-width:620px;margin:0 auto;padding:28px 24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:16px;">
      ${getCryingCharacterSketchSVG()}
      <div>
        <span class="badge-pill ${isTheory ? 'badge-indigo' : 'badge-amber'}">
          ${isTheory ? 'Bài lý thuyết · Không có thí nghiệm thực hành' : `Đang hoàn thiện · ${wipLab ? wipLab.expCount : ''}`}
        </span>
        <h2 style="margin:10px 0 6px;font-size:1.28rem;font-weight:800;">${item ? `${item.code}: ${item.title}` : 'Bài học đang hoàn thiện'}</h2>
        <p style="margin:0;font-size:0.87rem;line-height:1.55;color:var(--text-secondary);">
          ${isTheory
            ? `Theo chương trình Khoa học tự nhiên ${gNum} – Kết nối tri thức, bài này thuộc phần kiến thức lý thuyết (không có thí nghiệm thực hành mô phỏng).`
            : (wipLab && wipLab.wipNote ? wipLab.wipNote : 'Thí nghiệm mô phỏng cho bài học này đang được hoàn thiện.')}
        </p>
      </div>
      ${isTheory && item && item.summary ? `
        <div class="glass-card" style="width:100%;padding:14px 16px;text-align:left;">
          <div style="font-size:0.78rem;font-weight:800;color:var(--indigo-text);margin-bottom:6px;">Tóm tắt kiến thức trọng tâm (SGK KHTN ${gNum} KNTT):</div>
          <p style="margin:0;font-size:0.86rem;line-height:1.55;color:var(--text-secondary);">${item.summary}</p>
        </div>` : ''}
      ${wipLab && wipLab.wipExperiments ? `
        <div class="glass-card" style="width:100%;padding:14px 16px;text-align:left;">
          <div style="font-size:0.78rem;font-weight:800;color:var(--accent);margin-bottom:8px;">${wipLab.sgkRef || `Thí nghiệm theo SGK KHTN ${gNum} KNTT`}:</div>
          <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:7px;font-size:0.84rem;line-height:1.48;color:var(--text-secondary);">
            ${wipLab.wipExperiments.map(e => `<li>${e}</li>`).join('')}
          </ul>
        </div>` : ''}
      ${wipLab && wipLab.wipKnowledge ? `
        <div class="glass-card" style="width:100%;padding:14px 16px;text-align:left;">
          <div style="font-size:0.78rem;font-weight:800;color:var(--emerald);margin-bottom:8px;">Kiến thức &amp; Phương trình trọng tâm (SGK KHTN ${gNum} KNTT):</div>
          <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:7px;font-size:0.84rem;line-height:1.48;color:var(--text-secondary);">
            ${wipLab.wipKnowledge.map(k => `<li>${k}</li>`).join('')}
          </ul>
        </div>` : ''}
      <button onclick="returnToReadyLab()" class="primary-cta btn-press" style="padding:11px 20px;font-size:0.88rem;">
        <span>Quay lại thí nghiệm đang có (Lớp ${gNum})</span>
        ${SVG_ICONS.arrowRight}
      </button>
    </div>`;
}

function switchExperiment(lessonId, expId, triggerEl, keepSidebar = false) {
  let targetLessonId = lessonId;
  let targetExpId = expId;
  let redirectToastMsg = '';

  if (isLessonHk2Locked(lessonId)) {
    const lesson = CURRICULUM.labLessons.find(l => l.id === lessonId);
    LabAudio.playLockBump();
    if (triggerEl) {
      triggerEl.classList.remove('anim-shake');
      void triggerEl.offsetWidth;
      triggerEl.classList.add('anim-shake');
    }
    showToast(`"${lesson?.title || lessonId}" hiện chưa mở trong chương trình học kì này.`, 'warn');
    return;
  }

  if (!isExperimentUnlocked(lessonId, expId)) {
    const lesson = CURRICULUM.labLessons.find(l => l.id === lessonId);
    const prereq = getPrerequisiteExperiment(lessonId, expId);
    const targetExp = (lesson?.experiments || []).find(e => e.id === expId);
    LabAudio.playLockBump();

    if (prereq && isExperimentUnlocked(lessonId, prereq.id)) {
      if (app.activeLessonId === lessonId && app.activeExp === prereq.id && !app.activeWipLessonId) {
        toggleSidebar(false, true);
        if (triggerEl) {
          triggerEl.classList.remove('anim-shake');
          void triggerEl.offsetWidth;
          triggerEl.classList.add('anim-shake');
        }
        const hp = getCachedEl('hintPill');
        if (!app.helpMode) {
          app.helpMode = true;
          syncHelpDockBtn();
          updateHintText(true);
          presentTopBanner('hintPill');
        }
        if (hp) pulseAttention(hp, 'warn');
        showToast(`"${targetExp?.shortLabel || expId}" chưa mở khóa — hãy hoàn thành "${prereq.shortLabel}" trước!`, 'warn');
        return;
      }
      targetExpId = prereq.id;
      redirectToastMsg = `"${targetExp?.shortLabel || expId}" chưa mở khóa — đã chuyển tới "${prereq.shortLabel}" cần hoàn thành trước!`;
    } else {
      toggleSidebar(false, true);
      if (triggerEl) {
        triggerEl.classList.remove('anim-shake');
        void triggerEl.offsetWidth;
        triggerEl.classList.add('anim-shake');
      }
      showToast(getLockedExpMessage(lessonId, expId), 'warn');
      return;
    }
  } else {
    LabAudio.playGlassClick();
  }

  clearTimeout(sidebarIntroTimer);
  sidebarIntroTimer = null;
  clearTimeout(quizAutoOpenTimer);
  quizAutoOpenTimer = null;
  LabMinigame.close(true);
  clearInteractionState();
  toggleDockMoreMenu(false);
  toggleChecklistPopover(false);
  stopAutoDemo();
  LabAudio.stopLoops();
  closeQuizModal();
  app.guidanceGlowUntil = 0;
  TopNoticeManager.clearAll(true);
  particles = [];

  const targetLesson = CURRICULUM.labLessons.find(l => l.id === targetLessonId);
  app.activeSubject = targetLesson ? (targetLesson.subject || 'chem') : 'chem';
  app.activeGrade = targetLesson ? (targetLesson.grade || 9) : 9;
  app.activeWipLessonId = null;
  app.activeLessonId = targetLessonId;
  app.activeExp = targetExpId;
  resetStuckHintTimer();

  lastChecklistKey = '';
  lastHintText = '';
  lastHintBadgeKey = '';
  renderGradeSwitcher();
  renderTopChrome();
  triggerStageTransition();
  renderSidebar();
  if (!keepSidebar) toggleSidebar(false, true);
  renderKnowledgeSheet();
  renderChecklist(true);
  updateQuizDockBadge();
  updatePoeTopPill();
  if (app.helpMode) updateHintText(true);
  scheduleResize();
  if (!keepSidebar) maybeShowExpIntro();
  if (redirectToastMsg) {
    showToast(redirectToastMsg, 'warn');
  }
}

function resetExperiment() {
  LabAudio.playGlassClick();
  clearTimeout(quizAutoOpenTimer);
  quizAutoOpenTimer = null;
  LabMinigame.close(true);
  clearInteractionState();
  stopAutoDemo();
  LabAudio.stopLoops();
  particles = [];
  app.guidanceGlowUntil = 0;
  TopNoticeManager.clearAll(true);
  app.telemetry.resetsCount = (app.telemetry.resetsCount || 0) + 1;
  saveLearningProgress();

  getActiveLabModule().init(app.activeExp);
  resetStuckHintTimer();
  lastChecklistKey = '';
  renderChecklist(true);
  if (app.helpMode) updateHintText(true);
  showToast('Đã đặt lại dụng cụ cho lượt thực hành mới', 'info');
}

function toggleSidebar(force, skipIntro = false) {
  const sb = document.getElementById('leftSidebar');
  const bd = document.getElementById('sidebarBackdrop');
  if (!sb || !bd) return;
  const wasOpen = sb.classList.contains('open');
  const open = typeof force === 'boolean' ? force : !wasOpen;
  if (open !== wasOpen) LabAudio.playGlassClick();
  clearTimeout(sidebarBackdropTimer);
  sidebarBackdropTimer = null;
  clearTimeout(sidebarIntroTimer);
  sidebarIntroTimer = null;
  if (open) {
    sb.classList.add('open');
    const introModal = document.getElementById('expIntroModal');
    if (introModal && !introModal.classList.contains('hidden')) closeExpIntroModal();
    toggleDockMoreMenu(false);
    toggleChecklistPopover(false);
    bd.classList.remove('hidden', 'anim-fade-out', 'anim-fade-in');
    void bd.offsetWidth;
    bd.classList.add('anim-fade-in');
  } else {
    sb.classList.remove('open');
    if (!bd.classList.contains('hidden')) {
      bd.classList.remove('anim-fade-in');
      bd.classList.add('anim-fade-out');
      sidebarBackdropTimer = setTimeout(() => {
        sidebarBackdropTimer = null;
        bd.classList.remove('anim-fade-out');
        bd.classList.add('hidden');
      }, 240);
    }
    if (wasOpen && !skipIntro) {
      sidebarIntroTimer = setTimeout(() => {
        sidebarIntroTimer = null;
        maybeShowExpIntro();
      }, 80);
    }
  }
}

function toggleChecklistPopover(force) {
  const panel = document.getElementById('checklistPanel');
  if (!panel) return;
  const isClosed = panel.classList.contains('hidden') || panel.classList.contains('anim-pop-out');
  const open = typeof force === 'boolean' ? force : isClosed;
  if (open === isClosed) LabAudio.playGlassClick();
  clearTimeout(popoverTimers.checklistPanel);
  delete popoverTimers.checklistPanel;
  app.checklistOpen = open;
  if (open) {
    toggleDockMoreMenu(false);
    app.checklistSeen = true;
    renderChecklist(true);
    panel.classList.remove('hidden', 'anim-pop-out', 'anim-pop-in');
    void panel.offsetWidth;
    panel.classList.add('anim-pop-in');
  } else if (!panel.classList.contains('hidden')) {
    panel.classList.remove('anim-pop-in');
    panel.classList.add('anim-pop-out');
    popoverTimers.checklistPanel = setTimeout(() => {
      delete popoverTimers.checklistPanel;
      panel.classList.remove('anim-pop-out');
      panel.classList.add('hidden');
    }, 200);
  }
}

function toggleDockMoreMenu(force) {
  const menu = document.getElementById('dockMoreMenu');
  if (!menu) return;
  const isClosed = menu.classList.contains('hidden') || menu.classList.contains('anim-pop-out');
  const open = typeof force === 'boolean' ? force : isClosed;
  if (open === isClosed) LabAudio.playGlassClick();
  clearTimeout(popoverTimers.dockMoreMenu);
  delete popoverTimers.dockMoreMenu;
  if (open) {
    toggleChecklistPopover(false);
    updateReportBadges();
    menu.classList.remove('hidden', 'anim-pop-out', 'anim-pop-in');
    void menu.offsetWidth;
    menu.classList.add('anim-pop-in');
  } else if (!menu.classList.contains('hidden')) {
    menu.classList.remove('anim-pop-in');
    menu.classList.add('anim-pop-out');
    popoverTimers.dockMoreMenu = setTimeout(() => {
      delete popoverTimers.dockMoreMenu;
      menu.classList.remove('anim-pop-out');
      menu.classList.add('hidden');
    }, 200);
  }
}

function triggerLockedFeedback(el, customMsg) {
  LabAudio.playLockBump();
  if (el) {
    el.classList.remove('anim-shake');
    void el.offsetWidth;
    el.classList.add('anim-shake');
  }
  showToast(customMsg || 'Hãy thực hiện xong thí nghiệm hiện tại để mở khóa mục này', 'warn');
}

function showToast(msg, kind = 'info') {
  const t = document.getElementById('toast');
  const ic = document.getElementById('toastIcon');
  const tx = document.getElementById('toastText');
  if (!t || !ic || !tx) return;
  const map = { info: SVG_ICONS.info, warn: SVG_ICONS.warn, check: SVG_ICONS.check, trophy: SVG_ICONS.trophy };
  const safeKind = map[kind] ? kind : 'info';
  ic.innerHTML = map[safeKind];
  tx.textContent = msg;
  const baseMs = safeKind === 'warn' ? 4200 : 3200;
  const durationMs = Math.min(7000, Math.max(baseMs, 1600 + msg.length * 55));
  t.classList.remove('toast-info', 'toast-warn', 'toast-check', 'toast-trophy');
  t.classList.add(`toast-${safeKind}`);
  TopNoticeManager.showTransient('toast', durationMs, 'anim-toast-in');
}

// Brief ~1 Hz pulse ring (3 cycles) to re-capture attention on an element (spatial cueing)
const _attnTimers = new WeakMap();
function pulseAttention(el, kind = 'info') {
  if (!el) return;
  clearTimeout(_attnTimers.get(el));
  el.classList.remove('attn-pulse', 'attn-warn', 'attn-check');
  void el.offsetWidth;
  el.classList.add('attn-pulse');
  if (kind === 'warn') el.classList.add('attn-warn');
  else if (kind === 'check') el.classList.add('attn-check');
  _attnTimers.set(el, setTimeout(() => {
    el.classList.remove('attn-pulse', 'attn-warn', 'attn-check');
  }, 3000));
}

function showEasterBanner(title, desc) {
  document.getElementById('easterTitle').textContent = title;
  document.getElementById('easterDesc').textContent = desc;
  TopNoticeManager.showTransient('easterBanner', 6000, 'anim-banner-in');
}

function recordSafetyWarn() {
  app.telemetry.safetyWarnings = (app.telemetry.safetyWarnings || 0) + 1;
  saveLearningProgress();
}

function triggerCriticalIncident(title, desc) {
  app.incidentLocked = true;
  app.drag.target = null;
  recordSafetyWarn();
  if (typeof LabARCamera !== 'undefined') LabARCamera.clearGrab();
  stopAutoDemo();
  LabAudio.stopLoops();
  document.getElementById('incidentTitle').textContent = title;
  document.getElementById('incidentDesc').textContent = desc;
  presentModal('incidentBackdrop', 'incidentModal');
}

function closeIncidentModalAndReset() {
  dismissModal('incidentBackdrop', 'incidentModal', () => {
    app.incidentLocked = false;
    resetExperiment();
  });
}

// =========================================================================
// 6. FOCUSED SIDEBAR, CHECKLIST, KNOWLEDGE SHEET & SAFETY ACHIEVEMENTS
// =========================================================================
let sidebarSearchQuery = '';

function normalizeViSearch(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .trim();
}

function onLessonSearchInput(val) {
  sidebarSearchQuery = String(val || '');
  const clearBtn = document.getElementById('lessonSearchClear');
  if (clearBtn) clearBtn.classList.toggle('hidden', !sidebarSearchQuery.trim());
  renderSidebar();
}

function clearLessonSearch() {
  sidebarSearchQuery = '';
  const inp = document.getElementById('lessonSearchInput');
  if (inp) {
    inp.value = '';
    inp.focus();
  }
  const clearBtn = document.getElementById('lessonSearchClear');
  if (clearBtn) clearBtn.classList.add('hidden');
  renderSidebar();
}

function renderSidebar() {
  const list = document.getElementById('sidebarList');
  if (!list) return;

  const qNorm = normalizeViSearch(sidebarSearchQuery);
  const isSearching = qNorm.length > 0;

  const subjectLabel = app.activeSubject === 'phys' ? 'Vật lí' : 'Hóa học';
  const matchLesson = (l) => {
    const subjTxt = (l.subject || 'chem') === 'phys' ? 'vat li' : 'hoa hoc';
    const expsTxt = (l.experiments || []).map(e => `${e.shortLabel || ''} ${e.fullLabel || ''}`).join(' ');
    const hay = normalizeViSearch(`${l.code || ''} ${l.title || ''} lop ${l.grade || 9} ${subjTxt} ${expsTxt}`);
    return hay.includes(qNorm);
  };

  let allReadyLessons, wipLessons;
  if (isSearching) {
    const matched = CURRICULUM.labLessons.filter(matchLesson);
    allReadyLessons = matched.filter(l => l.status === 'ready');
    wipLessons = matched.filter(l => l.status !== 'ready');
  } else {
    const gradeLessons = CURRICULUM.labLessons.filter(l => (l.subject || 'chem') === app.activeSubject && (l.grade || 9) === app.activeGrade);
    allReadyLessons = gradeLessons.filter(l => l.status === 'ready');
    wipLessons = gradeLessons.filter(l => l.status !== 'ready');
  }
  const readyLessons = allReadyLessons.filter(l => !isLessonHk2Locked(l.id));

  let html = '';
  if (isSearching) {
    const totalFound = readyLessons.length + wipLessons.length;
    html += `
      <div class="glass-card" style="padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <div style="min-width:0;">
          <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--accent);">Kết quả tìm kiếm</div>
          <div style="font-size:0.9rem;font-weight:800;margin-top:1px;">Tìm thấy ${totalFound} bài phù hợp</div>
        </div>
        <button onclick="clearLessonSearch()" class="badge-pill badge-sky btn-press" style="cursor:pointer;flex-shrink:0;">Xóa</button>
      </div>`;
    if (totalFound === 0) {
      html += `
        <div class="glass-card" style="padding:22px 16px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;">
          <div style="font-size:1.8rem;" aria-hidden="true">🔍</div>
          <div style="font-size:0.9rem;font-weight:800;">Chưa tìm thấy bài học phù hợp</div>
          <div style="font-size:0.8rem;color:var(--text-muted);line-height:1.45;">Thử gõ từ khóa khác như <strong>cồn</strong>, <strong>acetic</strong>, <strong>nam châm</strong>, <strong>Ohm</strong> hoặc <strong>lớp 9</strong>.</div>
          <button onclick="clearLessonSearch()" class="secondary-cta btn-press" style="padding:7px 14px;font-size:0.8rem;">Xóa từ khóa tìm kiếm</button>
        </div>`;
      list.innerHTML = html;
      return;
    }
  } else {
    let gradeDone = 0, gradeTotal = 0;
    readyLessons.forEach(l => {
      (l.experiments || []).forEach(e => {
        gradeTotal++;
        if (isExpDoneById(l.id, e.id)) gradeDone++;
      });
    });
    const pct = gradeTotal > 0 ? Math.round((gradeDone / gradeTotal) * 100) : 0;

    html += `
      <div class="glass-card" style="padding:12px 14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--text-muted);">Tiến độ Lớp ${app.activeGrade}</div>
            <div style="font-size:1rem;font-weight:800;margin-top:2px;">${gradeDone} / ${gradeTotal} thí nghiệm</div>
          </div>
          <button onclick="toggleSidebar(false); openReportModal();" class="badge-pill badge-indigo btn-press" style="padding:6px 11px;cursor:pointer;">
            Phiếu bài làm
          </button>
        </div>
        <div class="grade-prog-track"><div class="grade-prog-fill" style="width:${pct}%"></div></div>
      </div>`;
  }

  if (readyLessons.length > 0) {
    html += `
      <div>
        <p class="sidebar-section-label">${isSearching ? `Thí nghiệm sẵn sàng (${readyLessons.length} bài)` : `Thí nghiệm ${subjectLabel} (${readyLessons.length} bài · Lớp ${app.activeGrade})`}</p>
        <div style="display:flex;flex-direction:column;gap:9px;">`;

    readyLessons.forEach(l => {
      const active = !app.activeWipLessonId && app.activeLessonId === l.id;
      const doneInLesson = l.experiments.filter(e => isExpDoneById(l.id, e.id)).length;
      const allDone = doneInLesson === l.experiments.length;
      const firstExpId = l.experiments[0].id;
      const subjTag = (l.subject || 'chem') === 'phys' ? 'Vật lí' : 'Hóa học';
      html += `
        <div class="glass-card lesson-card is-ready ${active ? 'active-ring' : ''}">
          <div onclick="toggleSidebar(false); switchExperiment('${l.id}','${firstExpId}');" style="cursor:pointer;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="badge-pill badge-sky" style="font-size:0.71rem;">${isSearching ? `${subjTag} · ${l.code}` : l.code}</span>
              <span class="badge-pill ${allDone ? 'badge-ready' : 'badge-dev'}">${allDone ? '✓ Hoàn thành' : `${doneInLesson}/${l.experiments.length} xong`}</span>
            </div>
            <div style="font-size:0.95rem;font-weight:800;margin-top:2px;">${l.title}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;margin-top:2px;">
            ${l.experiments.map(exp => {
              const isCur = active && app.activeExp === exp.id;
              const locked = !isExperimentUnlocked(l.id, exp.id);
              const isDone = isExpDoneById(l.id, exp.id);
              if (locked) {
                return `<button onclick="switchExperiment('${l.id}','${exp.id}',this)" class="lesson-sub-btn locked-surface">
                  <span class="lesson-sub-left">${SVG_ICONS.lockSm}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${exp.shortLabel}</span></span>
                  <span style="font-size:0.72rem;flex-shrink:0;">Khóa</span>
                </button>`;
              }
              const leadIcon = isCur ? SVG_ICONS.play : (isDone ? SVG_ICONS.check : SVG_ICONS.play);
              return `<button onclick="toggleSidebar(false); switchExperiment('${l.id}','${exp.id}',this);" class="lesson-sub-btn ${isCur ? 'active' : ''}">
                <span class="lesson-sub-left">
                  <span style="display:inline-flex;align-items:center;color:${isCur ? '#ffffff' : (isDone ? 'var(--emerald)' : 'var(--accent)')};flex-shrink:0;">${leadIcon}</span>
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${exp.shortLabel}</span>
                </span>
                <span style="font-size:0.71rem;font-weight:700;opacity:${isCur ? '0.95' : '0.75'};flex-shrink:0;">${isCur ? 'Đang mở' : (isDone ? 'Xong' : 'Mở')}</span>
              </button>`;
            }).join('')}
          </div>
        </div>`;
    });

    html += `</div></div>`;
  }

  // Unfinished / WIP lessons grouped cleanly at the bottom
  if (wipLessons.length > 0) {
    html += `
      <details class="glass-card" style="padding:12px 13px;" ${isSearching ? 'open' : ''}>
        <summary style="cursor:pointer;font-size:0.78rem;font-weight:800;color:var(--text-secondary);user-select:none;display:flex;align-items:center;justify-content:space-between;">
          <span>Bài đang hoàn thiện (${wipLessons.length} bài)</span>
          <span class="badge-pill badge-dev" style="font-size:0.68rem;">Xem</span>
        </summary>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;padding-top:8px;border-top:1px solid var(--divider);">
          ${wipLessons.map(l => {
            const isViewingWip = app.activeWipLessonId === l.id;
            return `
              <button onclick="openWipLesson('${l.id}')" class="glass-card lesson-wip-row ${isViewingWip ? 'active-ring' : ''}">
                <div style="min-width:0;flex:1;">
                  <div style="font-size:0.7rem;font-weight:800;color:var(--text-muted);">${l.code} · ${l.expCount}</div>
                  <div style="font-size:0.83rem;font-weight:700;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${l.title}</div>
                </div>
                <span class="badge-pill badge-dev" style="flex-shrink:0;">Đang làm</span>
              </button>`;
          }).join('')}
        </div>
      </details>`;
  }

  const gradeTheory = isSearching
    ? CURRICULUM.theoryLessons.filter(item => {
        const subjTxt = (item.subject || 'chem') === 'phys' ? 'vat li' : 'hoa hoc';
        const hay = normalizeViSearch(`${item.code || ''} ${item.title || ''} ${item.summary || ''} lop ${item.grade || 9} ${subjTxt}`);
        return hay.includes(qNorm);
      })
    : CURRICULUM.theoryLessons.filter(item => (item.subject || 'chem') === app.activeSubject && (item.grade || 9) === app.activeGrade);
  if (gradeTheory.length > 0) {
    html += `
      <details class="glass-card" style="padding:12px 13px;" ${isSearching ? 'open' : ''}>
        <summary style="cursor:pointer;font-size:0.78rem;font-weight:800;color:var(--text-secondary);user-select:none;">
          Bài học lý thuyết (${gradeTheory.length} bài không có thí nghiệm)
        </summary>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:10px;padding-top:8px;border-top:1px solid var(--divider);">
          ${gradeTheory.map(item => `
            <button onclick="openWipLesson('${item.id}')" class="lesson-sub-btn" style="padding:6px 8px;font-size:0.78rem;">
              <span style="text-align:left;line-height:1.35;"><strong>${item.code}:</strong> ${item.title}</span>
            </button>
          `).join('')}
        </div>
      </details>`;
  }

  list.innerHTML = html;
}

function renderChecklist(force = false) {
  const steps = getActiveLabModule().getChecklist(app.activeExp);
  const allStepsDone = steps.every(s => s.done);
  const expUnlocked = isCurrentExpCompleted();
  const key = app.activeLessonId + '|' + app.activeExp + '|' + steps.map(s => (s.done ? '1' : '0')).join('') + '|' + (expUnlocked ? '1' : '0');
  if (!force && key === lastChecklistKey) return;
  lastChecklistKey = key;

  const doneCount = steps.filter(s => s.done).length;
  const body = document.getElementById('checklistBody');
  if (!body) return;
  const pk = getActivePoeKey();
  const poeSaved = app.telemetry.poe[pk];
  let html = `
    <button onclick="toggleChecklistPopover(false); openPoeModal();" class="cc-tile btn-press" style="width:100%;flex-direction:row;align-items:center;justify-content:space-between;padding:9px 11px;">
      <span style="display:inline-flex;align-items:center;gap:8px;font-size:0.82rem;font-weight:700;">
        ${SVG_ICONS.bulb}
        <span>Đoán trước kết quả</span>
      </span>
      <span class="badge-pill ${poeSaved ? (expUnlocked ? (poeSaved.correct ? 'badge-ready' : 'badge-amber') : 'badge-sky') : 'badge-dev'}">
        ${poeSaved ? (expUnlocked ? (poeSaved.correct ? 'Đúng' : 'Xem lại') : 'Đã chọn') : 'Chưa chọn'}
      </span>
    </button>
    <div style="height:1px;background:var(--divider);margin:2px 0;"></div>` +
    steps.map(st => `
    <div class="checklist-step ${st.done ? 'done' : ''}">
      <span style="margin-top:1px;">${st.done ? SVG_ICONS.check : SVG_ICONS.circlePending}</span>
      <span class="step-text">${st.label}</span>
    </div>`).join('');

  if (expUnlocked) {
    html += `
      <div style="padding-top:10px;border-top:1px solid var(--divider);display:flex;flex-direction:column;gap:7px;">
        <button onclick="toggleChecklistPopover(false); openQuizModal(true);" class="primary-cta emerald-cta btn-press" style="width:100%;padding:9px 14px;font-size:0.84rem;">
          <span>Làm câu hỏi rút ra kiến thức</span>
          ${SVG_ICONS.arrowRight}
        </button>
      </div>`;
  }
  body.innerHTML = html;
}

function unlockDiscovery(key, label) {
  if (app.unlocked[key]) return;
  const lessonMeta = getActiveLessonMeta();
  const exps = lessonMeta?.experiments || [];
  const curIdx = exps.findIndex(e => e.id === app.activeExp);
  const nextExp = curIdx >= 0 && curIdx + 1 < exps.length ? exps[curIdx + 1] : null;
  const wasNextUnlocked = nextExp ? isExperimentUnlocked(app.activeLessonId, nextExp.id) : true;

  app.unlocked[key] = true;
  saveLearningProgress();

  document.getElementById('knowledgeDot')?.classList.remove('hidden');
  renderKnowledgeSheet();
  renderChecklist(true);
  renderTopChrome();
  renderSidebar();
  updatePoeTopPill();
  updateReportBadges();

  if (nextExp && !wasNextUnlocked && isExperimentUnlocked(app.activeLessonId, nextExp.id)) {
    showToast(`Hoàn thành! Đã mở khóa "${nextExp.shortLabel}"`, 'check');
  } else {
    showToast('Đã ghi vào Sổ kiến thức & Phiếu bài làm: ' + label, 'check');
  }
  if (isCurrentExpCompleted()) {
    resetStuckHintTimer();
  }
  checkExperimentSuccess();
}

function unlockEasterEgg(eggId) {
  const egg = EASTER_EGGS.find(e => e.id === eggId);
  if (!egg) return;
  if (egg.isHazard) recordSafetyWarn();
  if (app.achievements[eggId]) return;
  app.achievements[eggId] = true;
  saveLearningProgress();
  document.getElementById('achDot')?.classList.remove('hidden');
  document.getElementById('achMenuDot')?.classList.remove('hidden');
  renderAchievementSheet();
  updateReportBadges();
  showToast('Ghi nhận tình huống thực nghiệm: ' + egg.title, 'trophy');
}

// ==================== TWO-PAGE PHYSICAL STUDY NOTEBOOK ====================
const NOTEBOOK_FORMULA_MAP = {
  // KHTN 6 Chem
  k6_b3: { eq: 'Độ phóng đại kính hiển vi = Bội giác thị kính × Bội giác vật kính', tip: 'Khi soi luôn chỉnh ốc sơ cấp trước để thấy ảnh mờ, rồi mới xoay nhẹ ốc vi cấp cho nét căng.' },
  k6_b8_tn1: { eq: 'Nóng chảy (rắn → lỏng): t° tăng > 55 °C · Đông đặc (lỏng → rắn): t° giảm', tip: 'Nóng chảy và đông đặc đều chỉ đổi thể của chất, không tạo chất mới (biến đổi vật lí).' },
  k6_b8_tn2: { eq: 't° sôi của nước tinh khiết = 100 °C (ổn định suốt quá trình sôi)', tip: 'Nước sôi vẫn tiếp tục nhận nhiệt nhưng nhiệt độ không tăng thêm cho tới khi bay hơi hết.' },
  k6_b11_kk_tn1: { eq: 'Hơi nước (khí) gặp lạnh → ngưng tụ thành giọt nước (lỏng)', tip: 'Thành cốc đá bên ngoài "đổ mồ hôi" chính là hơi nước trong không khí ngưng tụ.' },
  k6_b11_kk_tn2: { eq: 'V(O₂) ≈ 1/5 V(không khí) ≈ 21% · V(N₂) ≈ 78%', tip: 'Khi nến đốt hết Oxygen trong cốc úp, nước dâng lên khoảng 1/5 thể tích cốc.' },
  k6_b12_tn1: { eq: 'Dẫn nhiệt: Kim loại > Sứ > Nhựa > Gỗ', tip: 'Tay cầm nồi thường bọc nhựa hoặc gỗ vì chúng dẫn nhiệt kém, giúp tránh bị bỏng.' },
  k6_b12_tn2: { eq: 'Dẫn điện: Kim loại (Đồng) · Cách điện: Nhựa, Gỗ, Cao su', tip: 'Vỏ dây điện bằng nhựa/cao su để đảm bảo an toàn khi sử dụng điện.' },
  k6_b13: { eq: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑', tip: 'Đá vôi vừa bị đinh sắt vạch xước, vừa sủi bọt khí CO₂ khi gặp dung dịch acid.' },
  k6_b15_tn1: { eq: 'Lọc: Tách chất rắn không tan khỏi chất lỏng (cát + nước)', tip: 'Chất rắn nằm lại trên giấy lọc (bã lọc); chất lỏng chảy xuống cốc (nước lọc).' },
  k6_b15_tn2: { eq: 'Chiết: Tách 2 chất lỏng không tan vào nhau (dầu ăn + nước)', tip: 'Chất lỏng nặng hơn (nước) ở dưới chảy ra trước; đóng khóa đúng lúc giữ lại dầu ở trên.' },
  // KHTN 6 Phys
  vl6_b5_8_tn1: { eq: 'Đọc kết quả theo ĐCNN của thước, mắt nhìn vuông góc với vạch chia', tip: 'Luôn căn đầu vật đúng vạch 0 trước khi đọc độ dài ở đầu còn lại.' },
  vl6_b5_8_tn2: { eq: 'Đơn vị khối lượng: kg (1 kg = 1000 g)', tip: 'Luôn bấm "Về 0" trước khi đặt vật lên cân điện tử để tránh sai số.' },
  vl6_b5_8_tn3: { eq: 'Đơn vị thời gian: s (1 phút = 60 s)', tip: 'Bấm Bắt đầu / Dừng dứt khoát đúng lúc vật đi qua vạch mốc.' },
  vl6_b5_8_tn4: { eq: 'Thang Celsius (°C): Nước đá tan 0 °C · Nước sôi 100 °C', tip: 'Cảm giác tay mang tính chủ quan — muốn đo đúng phải dùng nhiệt kế.' },
  vl6_b40: { eq: 'Tác dụng của lực: làm biến dạng hoặc biến đổi chuyển động của vật', tip: 'Lực tiếp xúc (đẩy xe, ép lò xo) và lực không tiếp xúc (nam châm hút sắt).' },
  vl6_b42: { eq: 'Δl = l − l₀ (độ dãn lò xo tỉ lệ thuận với khối lượng m vật treo)', tip: 'Đo chiều dài tự nhiên l₀ trước, sau đó cứ thêm 50 g thì Δl tăng đều như nhau.' },
  vl6_b43: { eq: 'P = 10 · m (P: trọng lượng N, m: khối lượng kg)', tip: 'Nhớ hiệu chỉnh lực kế về vạch 0 N trước khi móc vật đo.' },
  vl6_b45: { eq: 'Lực cản phụ thuộc môi trường (nước > khí) & diện tích mặt cản S', tip: 'Cá và tàu ngầm có hình thuôn nhọn để giảm diện tích mặt cản của nước.' },
  // KHTN 7
  vl7_b9: { eq: 'v = s / t (m/s hoặc km/h; 1 m/s = 3,6 km/h)', tip: 'Đo 3 lần rồi lấy giá trị thời gian trung bình t̄ giúp giảm sai số.' },
  vl7_b12: { eq: 'Tốc độ truyền âm: v(rắn) > v(lỏng) > v(khí) · Chân không: không truyền âm', tip: 'Sóng âm cần môi trường vật chất đàn hồi để lan truyền.' },
  vl7_b13: { eq: 'Biên độ ↔ Độ to (dB) · Tần số f ↔ Độ cao (Hz)', tip: 'Thước càng ngắn dao động càng nhanh → tần số lớn → âm phát ra càng bổng.' },
  vl7_b14: { eq: 'Vật cứng, nhẵn: phản xạ âm tốt · Vật mềm, xốp: hấp thụ âm tốt', tip: 'Phòng thu âm và rạp chiếu phim dùng mút xốp, rèm nhung để chống vang dội.' },
  vl7_b15: { eq: 'Ánh sáng truyền thẳng trong môi trường trong suốt, đồng tính', tip: 'Vật cản sáng tạo vùng tối phía sau; pin mặt trời chuyển quang năng → điện năng.' },
  vl7_b16: { eq: 'Định luật phản xạ ánh sáng: i′ = i', tip: 'Tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến tại điểm tới.' },
  vl7_b17: { eq: 'Ảnh qua gương phẳng: ảnh ảo · cao bằng vật · d′ = d', tip: 'Ảnh ảo không hứng được trên màn chắn, đối xứng với vật qua mặt gương.' },
  k7_b20: { eq: 'Lực từ tăng khi tăng cường độ dòng điện I hoặc số vòng dây N', tip: 'Ngắt công tắc K thì nam châm điện mất từ tính ngay — rất tiện trong cần cẩu sắt.' },
  k7_b23_tn1: { eq: 'Quang hợp: CO₂ + H₂O —(ánh sáng, diệp lục)→ Tinh bột + O₂↑', tip: 'Phần lá nhận ánh sáng tạo tinh bột nên hóa xanh tím với dung dịch Iodine.' },
  k7_b23_tn2: { eq: 'Khí O₂ duy trì sự cháy → làm bùng que đóm tàn đỏ', tip: 'Cây thủy sinh giúp cung cấp Oxygen hòa tan cho cá trong bể.' },
  k7_b28_tn1: { eq: 'Vận chuyển nước ở thân: từ rễ lên lá qua bó mạch gỗ', tip: 'Màu thực phẩm thấm lên cánh hoa trắng vẽ rõ đường đi của mạch gỗ.' },
  k7_b28_tn2: { eq: 'Thoát hơi nước chủ yếu qua khí khổng ở lá', tip: 'Quá trình thoát hơi nước vừa làm mát lá vừa tạo động lực hút nước từ rễ.' },
  // KHTN 8
  k8_b1_ph: { eq: 'Thang pH 1–14: Acid (pH < 7) · Trung tính (pH = 7) · Base (pH > 7)', tip: 'pH càng xa 7 thì tính acid (càng nhỏ) hoặc tính base (càng lớn) càng mạnh.' },
  k8_b4: { eq: 'ĐLBTKL: m_chất tham gia = m_sản phẩm (BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl)', tip: 'Dù đổi màu hay tạo kết tủa trắng, tổng khối lượng trước và sau vẫn không đổi (185,0 g).' },
  k8_b8_kl_tn1: { eq: 'Zn + 2HCl → ZnCl₂ + H₂↑', tip: 'Kẽm phản ứng với acid HCl mạnh hơn sắt nên sủi bọt khí H₂ dày hơn.' },
  k8_b8_kl_tn2: { eq: 'Fe + 2HCl → FeCl₂ + H₂↑', tip: 'Tạo muối Iron(II) chloride làm dung dịch chuyển màu lục nhạt.' },
  k8_b10: { eq: 'pH < 7: Acid · pH = 7: Trung tính · pH > 7: Base', tip: 'Chanh, giấm có tính acid; nước lọc trung tính; baking soda, nước rửa bát có tính base.' },
  k8_b11_tn1: { eq: 'CO₂ + Ca(OH)₂ → CaCO₃↓ (trắng) + H₂O', tip: 'Oxide acid (CO₂) tác dụng với dung dịch base tạo muối và nước.' },
  k8_b11_tn2: { eq: 'CuO (đen) + H₂SO₄ → CuSO₄ (xanh lam) + H₂O', tip: 'Oxide base (CuO) tan dần trong dung dịch acid tạo dung dịch muối màu xanh lam.' },
  k8_b12_tn1: { eq: 'Fe + CuSO₄ → FeSO₄ + Cu↓ (đỏ)', tip: 'Kim loại mạnh hơn (Fe) đẩy kim loại yếu hơn (Cu) ra khỏi dung dịch muối.' },
  k8_b12_tn2: { eq: 'BaCl₂ + H₂SO₄ → BaSO₄↓ (trắng) + 2HCl', tip: 'Phản ứng trao đổi sinh kết tủa trắng BaSO₄ không tan trong acid.' },
  k8_b12_tn3: { eq: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ (trắng) + 2NaCl', tip: 'Muối + Muối → 2 muối mới (có ít nhất 1 chất kết tủa).' },
  k8_b12_tn4: { eq: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ (xanh lam) + Na₂SO₄', tip: 'Dấu hiệu nhận biết ion Cu²⁺ là tạo kết tủa xanh lam Cu(OH)₂.' },
  vl8_b13_14: { eq: 'D = m / V (kg/m³ hoặc g/cm³; 1 g/cm³ = 1000 kg/m³)', tip: 'Nhôm có khối lượng riêng D = 270 / 100 = 2,7 g/cm³.' },
  vl8_b15: { eq: 'p = F / S (N/m² hay Pa)', tip: 'Muốn tăng áp suất (mũi đinh, lưỡi dao): tăng áp lực F hoặc giảm diện tích S.' },
  vl8_b16: { eq: 'p = d · h (áp suất chất lỏng tăng theo độ sâu h)', tip: 'Đáy đập thủy điện luôn được xây dày hơn đỉnh đập để chịu áp suất lớn.' },
  vl8_b17: { eq: 'Fₐ = P₁ − P₂ = d · V (Lực đẩy Archimedes)', tip: 'Fₐ luôn hướng thẳng đứng từ dưới lên và bằng trọng lượng phần chất lỏng bị chiếm chỗ.' },
  vl8_b18_19: { eq: 'Điều kiện cân bằng đòn bẩy: F₁ · d₁ = F₂ · d₂', tip: 'Tay đòn d càng dài thì lực cần dùng F càng nhỏ (lợi về lực).' },
  vl8_b20: { eq: 'Cùng dấu đẩy nhau · Trái dấu hút nhau', tip: 'Vật sau khi cọ xát bị nhiễm điện nên hút được các vụn giấy nhẹ.' },
  vl8_b27: { eq: 'Q = m · c · Δt (đo trực tiếp năng lượng nhiệt bằng joulemeter)', tip: 'Nhớ giữ khuấy đều nước khi đun để nhiệt kế đọc chính xác Δt.' },
  vl8_b28_29_tn1: { eq: 'Dẫn nhiệt chủ yếu xảy ra ở chất rắn (từ nơi nóng → nơi lạnh)', tip: 'Kim loại dẫn nhiệt rất nhanh nên các đinh sắt rơi lần lượt từ gần đèn tới xa đèn.' },
  vl8_b28_29_tn2: { eq: 'Nóng lên → nở ra (V tăng) · Lạnh đi → co lại (V giảm)', tip: 'Chính nguyên tắc này được dùng để chế tạo nhiệt kế chất lỏng.' },
  // KHTN 9 Phys
  vl9_b5: { eq: 'Định luật khúc xạ: sin i / sin r = n₂ / n₁', tip: 'Tia sáng truyền từ không khí vào thủy tinh bị lệch lại gần pháp tuyến (r < i).' },
  vl9_b6: { eq: 'Phản xạ toàn phần khi n₁ > n₂ và i ≥ iₜₕ (sin iₜₕ = n₂ / n₁)', tip: 'Nguyên lí phản xạ toàn phần được ứng dụng trong cáp quang truyền Internet.' },
  vl9_b7: { eq: 'Ánh sáng trắng qua lăng kính tách thành dải 7 màu: Đỏ → Tím', tip: 'Tia đỏ bị lệch ít nhất, tia tím bị lệch nhiều nhất.' },
  vl9_b8_9_tn1: { eq: 'TKHT (rìa mỏng): hội tụ tại F · TKPK (rìa dày): phân kì chùm tia', tip: 'Quan sát độ dày rìa và đường truyền tia ló song song trục chính.' },
  vl9_b8_9_tn2: { eq: 'Silbermann: khi h′ = h thì d = d′ = 2f → f = (d + d′) / 4', tip: 'Đây là cách đo nhanh tiêu cự thấu kính hội tụ trong phòng thí nghiệm.' },
  vl9_b14_tn1: { eq: 'Dòng điện cảm ứng xuất hiện khi số đường sức từ xuyên qua cuộn dây biến thiên', tip: 'Nam châm đứng yên trong cuộn dây thì KHÔNG có dòng điện cảm ứng!' },
  vl9_b14_tn2: { eq: 'Dòng điện xoay chiều (AC): đổi chiều liên tục theo thời gian', tip: 'Quay nam châm trước cuộn dây làm 2 đèn LED mắc ngược chiều sáng luân phiên.' }
};

function getAllReadyNotebookLessons() {
  return CURRICULUM.labLessons.filter(l => l.status === 'ready');
}

function getFilteredNotebookLessons() {
  const nb = app.notebook;
  const qNorm = normalizeViSearch(nb.query || '');
  return getAllReadyNotebookLessons().filter(l => {
    if ((l.subject || 'chem') !== nb.subject) return false;
    if (nb.grade !== 'all' && (l.grade || 9) !== nb.grade) return false;
    if (qNorm) {
      const hay = normalizeViSearch(`${l.code || ''} ${l.title || ''} lop ${l.grade || 9} ${(l.experiments || []).map(e => e.shortLabel).join(' ')}`);
      if (!hay.includes(qNorm)) return false;
    }
    if (nb.filter === 'done') {
      const exps = l.experiments || [];
      if (!exps.some(e => isExpDoneById(l.id, e.id))) return false;
    } else if (nb.filter === 'starred') {
      if (!nb.bookmarks[l.id]) return false;
    }
    return true;
  });
}

function syncNotebookTopbar(lid, pageIdx, totalPages) {
  const allReady = getAllReadyNotebookLessons();
  let totalExp = 0, doneExp = 0;
  allReady.forEach(l => {
    (l.experiments || []).forEach(e => {
      totalExp++;
      if (isExpDoneById(l.id, e.id)) doneExp++;
    });
  });
  const collEl = document.getElementById('knowledgeCollectionBadge');
  if (collEl) collEl.textContent = `${doneExp}/${totalExp} mục`;

  const pageCounterEl = document.getElementById('knowledgePageCounter');
  if (pageCounterEl) {
    const subjLabel = app.notebook.subject === 'phys' ? 'Vật lí' : 'Hóa học';
    pageCounterEl.textContent = totalPages > 0 ? `${subjLabel} · ${pageIdx + 1}/${totalPages}` : `${subjLabel} · 0 bài`;
  }

  const revBtn = document.getElementById('nbReviewBtn');
  if (revBtn) {
    const on = !!app.notebook.reviewMode;
    revBtn.classList.toggle('is-active', on);
    revBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    revBtn.innerHTML = `<span aria-hidden="true">${on ? '🙈' : '👁️'}</span><span class="nb-tool-label">${on ? 'Đang che đáp án' : 'Che đáp án'}</span>`;
  }

  const starBtn = document.getElementById('nbStarBtn');
  if (starBtn) {
    const starred = !!app.notebook.bookmarks[lid];
    starBtn.classList.toggle('is-starred', starred);
    starBtn.setAttribute('aria-pressed', starred ? 'true' : 'false');
    starBtn.innerHTML = `<span aria-hidden="true">${starred ? '★' : '☆'}</span><span class="nb-tool-label">${starred ? 'Đã đánh dấu' : 'Đánh dấu'}</span>`;
  }
}

let knowledgeSheetTimer = null;
function toggleKnowledgeSheet(force) {
  const page = document.getElementById('knowledgePage');
  if (!page) return;
  const isClosed = page.classList.contains('hidden');
  const open = typeof force === 'boolean' ? force : isClosed;
  if (open !== !isClosed) LabAudio.playGlassClick();
  clearTimeout(knowledgeSheetTimer);
  knowledgeSheetTimer = null;
  if (open) {
    if (LabMinigame.active) LabMinigame.close(true);
    toggleAchievementSheet(false);
    toggleDockMoreMenu(false);
    toggleChecklistPopover(false);
    const activeId = app.activeLessonId || 'bai26';
    const meta = CURRICULUM.labLessons.find(l => l.id === activeId && l.status === 'ready');
    app.knowledgeLessonId = meta ? meta.id : 'bai26';
    if (meta) {
      app.notebook.subject = meta.subject || 'chem';
      app.notebook.grade = meta.grade || 'all';
    }
    app.notebook.filter = 'all';
    app.notebook.tocOpen = false;
    page.classList.remove('hidden', 'anim-fade-out', 'anim-fade-in');
    void page.offsetWidth;
    page.classList.add('anim-fade-in');
    document.getElementById('knowledgeDot')?.classList.add('hidden');
    const frame = document.getElementById('knowledgeFrame');
    if (frame) {
      const dark = document.documentElement.classList.contains('dark') || document.body.classList.contains('dark-mode') || app.theme === 'dark';
      try {
        if (frame.contentWindow && typeof frame.contentWindow.postMessage === 'function') {
          frame.contentWindow.postMessage({ type: 'sinholab-theme', dark }, '*');
        }
      } catch (e) {}
    } else {
      renderKnowledgeSheet(app.knowledgeLessonId);
    }
  } else if (!isClosed) {
    app.notebook.tocOpen = false;
    page.classList.remove('anim-fade-in');
    page.classList.add('anim-fade-out');
    knowledgeSheetTimer = setTimeout(() => {
      knowledgeSheetTimer = null;
      page.classList.remove('anim-fade-out');
      page.classList.add('hidden');
    }, 240);
  }
}

function switchKnowledgeLesson(lessonId) {
  LabAudio.playGlassClick();
  app.knowledgeLessonId = lessonId;
  app.notebook.tocOpen = false;
  const meta = CURRICULUM.labLessons.find(l => l.id === lessonId);
  if (meta) app.notebook.subject = meta.subject || 'chem';
  renderKnowledgeSheet(lessonId);
  const studyPage = document.querySelector('.nb-study-page');
  if (studyPage) {
    studyPage.scrollTop = 0;
    studyPage.classList.remove('nb-page-turn');
    void studyPage.offsetWidth;
    studyPage.classList.add('nb-page-turn');
  }
}

function setNotebookSubject(subj) {
  LabAudio.playGlassClick();
  app.notebook.subject = subj === 'phys' ? 'phys' : 'chem';
  app.notebook.grade = 'all';
  app.notebook.filter = 'all';
  app.notebook.query = '';
  const list = getFilteredNotebookLessons();
  if (list.length && !list.some(l => l.id === app.knowledgeLessonId)) {
    app.knowledgeLessonId = list[0].id;
  }
  renderKnowledgeSheet(app.knowledgeLessonId);
}

function setNotebookGrade(grade) {
  LabAudio.playGlassClick();
  app.notebook.grade = grade === 'all' ? 'all' : Number(grade);
  const list = getFilteredNotebookLessons();
  if (list.length && !list.some(l => l.id === app.knowledgeLessonId)) {
    app.knowledgeLessonId = list[0].id;
  }
  renderKnowledgeSheet(app.knowledgeLessonId);
}

function setNotebookFilter(filter) {
  LabAudio.playGlassClick();
  app.notebook.filter = filter;
  const list = getFilteredNotebookLessons();
  if (list.length && !list.some(l => l.id === app.knowledgeLessonId)) {
    app.knowledgeLessonId = list[0].id;
  }
  renderKnowledgeSheet(app.knowledgeLessonId);
}

function onNotebookSearchInput(val) {
  app.notebook.query = val || '';
  const clr = document.getElementById('nbSearchClearBtn');
  if (clr) clr.classList.toggle('hidden', !app.notebook.query);
  renderNotebookTocListOnly();
}

function clearNotebookSearch() {
  app.notebook.query = '';
  const inp = document.getElementById('nbSearchInput');
  if (inp) { inp.value = ''; inp.focus(); }
  const clr = document.getElementById('nbSearchClearBtn');
  if (clr) clr.classList.add('hidden');
  renderNotebookTocListOnly();
}

function toggleNotebookToc(force) {
  app.notebook.tocOpen = typeof force === 'boolean' ? force : !app.notebook.tocOpen;
  const spread = document.querySelector('.nb-spread');
  const backdrop = document.getElementById('nbTocBackdrop');
  if (spread) spread.classList.toggle('toc-open', app.notebook.tocOpen);
  if (backdrop) backdrop.classList.toggle('hidden', !app.notebook.tocOpen);
}

function toggleNotebookReviewMode() {
  LabAudio.playGlassClick();
  app.notebook.reviewMode = !app.notebook.reviewMode;
  renderKnowledgeSheet(app.knowledgeLessonId);
  showToast(
    app.notebook.reviewMode
      ? 'Đã bật chế độ ôn bài — chạm vào từng thẻ để lật xem đáp án!'
      : 'Đã hiển thị lại toàn bộ nội dung sổ tay.',
    'info'
  );
}

function revealNotebookCard(el) {
  if (!app.notebook.reviewMode || !el) return;
  el.classList.toggle('is-revealed');
  LabAudio.playGlassClick();
}

function toggleNotebookBookmark(lessonId) {
  const id = lessonId || app.knowledgeLessonId;
  if (!id) return;
  LabAudio.playGlassClick();
  if (app.notebook.bookmarks[id]) delete app.notebook.bookmarks[id];
  else app.notebook.bookmarks[id] = true;
  saveNotebookData();
  const list = getFilteredNotebookLessons();
  const idx = Math.max(0, list.findIndex(l => l.id === id));
  syncNotebookTopbar(id, idx, list.length);
  renderNotebookTocListOnly();
  showToast(app.notebook.bookmarks[id] ? 'Đã đánh dấu ★ bài này để ôn thi' : 'Đã bỏ đánh dấu bài học', 'info');
}

function onNotebookUserNoteInput(lessonId, val) {
  if (!lessonId) return;
  app.notebook.notes[lessonId] = val;
  const st = document.getElementById('nbNoteSaveStatus');
  if (st) st.textContent = 'Đang lưu...';
  clearTimeout(saveNotebookTimer);
  saveNotebookTimer = setTimeout(() => {
    saveNotebookTimer = null;
    saveNotebookData();
    const s2 = document.getElementById('nbNoteSaveStatus');
    if (s2) s2.textContent = 'Đã lưu tự động ✓';
    renderNotebookTocListOnly();
  }, 350);
}

function insertNotebookNoteTag(lessonId, prefix) {
  const ta = document.getElementById('nbUserNoteInput');
  if (!ta) return;
  const cur = ta.value;
  const next = cur ? (cur.endsWith('\n') ? `${cur}${prefix}` : `${cur}\n${prefix}`) : prefix;
  ta.value = next;
  ta.focus();
  ta.setSelectionRange(next.length, next.length);
  onNotebookUserNoteInput(lessonId, next);
}

function flipNotebookPage(delta) {
  const list = getFilteredNotebookLessons();
  if (!list.length) return;
  const idx = list.findIndex(l => l.id === app.knowledgeLessonId);
  const nextIdx = (idx < 0 ? 0 : idx) + delta;
  if (nextIdx >= 0 && nextIdx < list.length) {
    switchKnowledgeLesson(list[nextIdx].id);
  }
}

function jumpFromNotebookToLab(lessonId, expId) {
  let targetLesson = CURRICULUM.labLessons.find(l => l.id === lessonId && l.status === 'ready');
  if (!targetLesson) {
    if (lessonId === 'k6') targetLesson = CURRICULUM.labLessons.find(l => l.id === 'k6_oxy');
    else if (lessonId === 'k7') targetLesson = CURRICULUM.labLessons.find(l => l.id === 'k7_ion');
    else if (lessonId === 'k8') targetLesson = CURRICULUM.labLessons.find(l => l.id === 'k8_puhh');
  }
  if (!targetLesson || !targetLesson.experiments?.length) return;
  const targetExp = (expId && targetLesson.experiments.find(e => e.id === expId)?.id) || targetLesson.experiments[0].id;
  toggleKnowledgeSheet(false);
  switchExperiment(targetLesson.id, targetExp);
}

function buildNotebookTocItemsHtml(lessons, activeLid) {
  if (!lessons.length) {
    return `<div class="nb-toc-empty">
      <div style="font-size:1.3rem;" aria-hidden="true">📭</div>
      <div>Chưa có bài học phù hợp bộ lọc.</div>
      ${app.notebook.filter === 'starred' ? `<div style="font-size:0.75rem;opacity:0.8;">Nhấn nút <strong>☆ Đánh dấu</strong> ở góc trên để lưu bài ôn thi.</div>` : ''}
    </div>`;
  }
  return lessons.map((l, idx) => {
    const exps = l.experiments || [];
    const doneCnt = exps.filter(e => isExpDoneById(l.id, e.id)).length;
    const isAllDone = exps.length > 0 && doneCnt === exps.length;
    const isPartial = doneCnt > 0 && !isAllDone;
    const isCur = l.id === activeLid;
    const starred = !!app.notebook.bookmarks[l.id];
    const hasNote = !!(app.notebook.notes[l.id] && app.notebook.notes[l.id].trim());
    const dotCls = isAllDone ? 'is-done' : (isPartial ? 'is-wip' : 'is-empty');
    return `
      <button type="button" onclick="switchKnowledgeLesson('${l.id}')" class="nb-toc-item ${isCur ? 'is-active' : ''}">
        <span class="nb-toc-dot ${dotCls}" aria-hidden="true">${isAllDone ? '✓' : idx + 1}</span>
        <span class="nb-toc-meta">
          <span class="nb-toc-code-row">
            <span class="nb-toc-code">${l.code || l.id}</span>
            <span class="nb-toc-icons">
              ${starred ? '<span title="Đã đánh dấu ôn thi" class="nb-toc-star">★</span>' : ''}
              ${hasNote ? '<span title="Có ghi chú của em" class="nb-toc-note">✎</span>' : ''}
            </span>
          </span>
          <span class="nb-toc-title">${l.title}</span>
        </span>
        <span class="nb-toc-count ${dotCls}">${doneCnt}/${exps.length}</span>
      </button>`;
  }).join('');
}

function renderNotebookTocListOnly() {
  const box = document.getElementById('nbTocList');
  if (!box) return;
  const lessons = getFilteredNotebookLessons();
  box.innerHTML = buildNotebookTocItemsHtml(lessons, app.knowledgeLessonId);
}

function buildNotebookLessonData(lid) {
  const u = app.unlocked;
  const recallAttr = app.notebook.reviewMode
    ? ` onclick="revealNotebookCard(this)" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();revealNotebookCard(this);}"`
    : '';
  const recallCls = app.notebook.reviewMode ? ' nb-recall-card' : '';

  const lockedItem = (title, hint, targetLesson = '', targetExp = '') => `
    <div onclick="triggerLockedFeedback(this)" class="nb-locked-entry">
      <div class="nb-locked-main">
        <div class="nb-locked-title">${SVG_ICONS.lockSm} <span>${title}</span></div>
        <div class="nb-locked-hint">${hint}</div>
      </div>
      ${targetLesson ? `<button type="button" onclick="event.stopPropagation(); jumpFromNotebookToLab('${targetLesson}','${targetExp}')" class="nb-try-btn btn-press">Làm thí nghiệm ngay →</button>` : `<span class="nb-locked-tag">Chưa mở</span>`}
    </div>`;

  const rxCard = (title, obs, eq = '') => `
    <article class="nb-entry${recallCls}"${recallAttr}>
      <div class="nb-entry-head">
        <span class="nb-entry-check" aria-hidden="true">✓</span>
        <span class="nb-entry-title">${title}</span>
      </div>
      <div class="nb-recall-body">
        <div class="nb-entry-obs">${obs}</div>
        ${eq ? `<div class="nb-formula-box"><span class="nb-formula-tag">Công thức / PTHH</span><div class="chem-eq nb-chem-eq">${eq}</div></div>` : ''}
      </div>
      ${app.notebook.reviewMode ? `<div class="nb-recall-flap"><span>👁️ Chạm để lật xem đáp án</span></div>` : ''}
    </article>`;

  const CURATED = {
    k6_oxy: {
      isPhys: false, badge: 'SGK KHTN 6 · Bài 11', title: 'Oxygen và không khí',
      count: u.k6_oxyGlow ? 1 : 0, total: 1,
      prep: ['Bình thu khí O₂ có nắp kính, que đóm gỗ dài còn tàn đỏ.'],
      reactions: [
        u.k6_oxyGlow
          ? rxCard('1. Oxygen duy trì sự cháy', 'Đưa que đóm còn tàn đỏ vào bình chứa khí Oxygen (O₂) thấy que đóm bùng cháy sáng rực.', 'O₂ chiếm ≈ 21% thể tích không khí')
          : lockedItem('1. Thử tính chất của khí Oxygen', 'Mở nắp bình O₂ và đưa que đóm tàn đỏ vào ở Bài 11.', 'k6_oxy', 'tn1')
      ],
      notes: ['<strong>Mẹo nhớ:</strong> Oxygen không màu, không mùi, ít tan trong nước và duy trì sự cháy cũng như sự hô hấp của sinh vật.']
    },
    k6_dd: {
      isPhys: false, badge: 'SGK KHTN 6 · Bài 16', title: 'Hỗn hợp các chất & Dung dịch',
      count: u.k6_kmno4 ? 1 : 0, total: 1,
      prep: ['Nước cất (dung môi), tinh thể thuốc tím KMnO₄ (chất tan), ống nghiệm, thìa thủy tinh.'],
      reactions: [
        u.k6_kmno4
          ? rxCard('1. Hòa tan tạo dung dịch đồng nhất', 'Thuốc tím KMnO₄ (chất tan) khuếch tán và tan đều trong nước (dung môi) tạo thành dung dịch màu tím hồng đồng nhất.', 'Dung dịch = Chất tan + Dung môi')
          : lockedItem('1. Pha dung dịch thuốc tím KMnO₄', 'Rót 3 mL nước cất và thả tinh thể thuốc tím ở Bài 16.', 'k6_dd', 'tn1')
      ],
      notes: ['<strong>Ghi nhớ nhanh:</strong> Dung dịch là hỗn hợp đồng nhất của chất tan và dung môi (trong suốt, không lắng cặn).']
    },
    k6_tach: {
      isPhys: false, badge: 'SGK KHTN 6 · Bài 17', title: 'Tách chất khỏi hỗn hợp (Cô cạn)',
      count: u.k6_evapSalt ? 1 : 0, total: 1,
      prep: ['Dung dịch muối ăn NaCl, bát sứ chịu nhiệt, đèn cồn, kiềng đun.'],
      reactions: [
        u.k6_evapSalt
          ? rxCard('1. Cô cạn tách muối ăn khỏi nước', 'Đun nóng làm nước bay hơi hết, để lại các hạt tinh thể muối ăn NaCl màu trắng không bay hơi ở đáy bát sứ.', 'Cô cạn: tách chất rắn tan không bay hơi')
          : lockedItem('1. Cô cạn dung dịch muối ăn NaCl', 'Rót 2 mL nước muối vào bát sứ và đun trên đèn cồn ở Bài 17.', 'k6_tach', 'tn1')
      ],
      notes: ['<strong>Ứng dụng đời sống:</strong> Diêm dân phơi nước biển trên ruộng muối để nước bay hơi và thu lấy muối ăn sạch.']
    },
    k7_ion: {
      isPhys: false, badge: 'SGK KHTN 7 · Bài 6 (Mở rộng)', title: 'Liên kết Ion & Cộng hóa trị',
      count: u.k7_ionicLed ? 1 : 0, total: 1,
      prep: ['Cốc nước đường (cộng hóa trị), cốc nước muối NaCl (ion), bộ thử độ dẫn điện gắn đèn LED.'],
      reactions: [
        u.k7_ionicLed
          ? rxCard('1. Độ dẫn điện hợp chất Ion vs Cộng hóa trị', 'Nước muối NaCl chứa các ion Na⁺, Cl⁻ tự do nên dẫn điện làm sáng đèn LED; nước đường không có ion tự do nên không dẫn điện.')
          : lockedItem('1. So sánh tính dẫn điện Đường & Muối', 'Nhúng đầu đo đèn LED vào cốc nước đường và cốc nước muối ở Bài 6.', 'k7_ion', 'tn1')
      ],
      notes: ['<strong>Mẹo nhớ:</strong> Hợp chất ion thường tan trong nước tạo dung dịch dẫn điện và có nhiệt độ nóng chảy cao.']
    },
    k7_namcham: {
      isPhys: false, badge: 'SGK KHTN 7 · Bài 18', title: 'Nam châm & Từ tính kim loại',
      count: u.k7_magnetFe ? 1 : 0, total: 1,
      prep: ['Hỗn hợp bột sắt (Fe) và lưu huỳnh (S), thanh nam châm bọc nilon, đĩa thu.'],
      reactions: [
        u.k7_magnetFe
          ? rxCard('1. Dùng nam châm tách Sắt khỏi Lưu huỳnh', 'Sắt (Fe) có từ tính bị nam châm hút sạch, tách riêng khỏi bột lưu huỳnh (S) màu vàng không có từ tính.')
          : lockedItem('1. Tách bột Sắt bằng nam châm', 'Kéo thanh nam châm hút sắt khỏi đĩa hỗn hợp ở Bài 18.', 'k7_namcham', 'tn1')
      ],
      notes: ['<strong>Lưu ý an toàn:</strong> Luôn bọc nilon ngoài thanh nam châm để dễ gỡ sạch bột sắt sau khi tách.']
    },
    k7_hohap: {
      isPhys: false, badge: 'SGK KHTN 7 · Bài 27', title: 'Hô hấp tế bào thải khí CO₂',
      count: u.k7_seedCo2 ? 1 : 0, total: 1,
      prep: ['Bình hạt đậu nảy mầm có van khóa, ống nghiệm đựng nước vôi trong Ca(OH)₂.'],
      reactions: [
        u.k7_seedCo2
          ? rxCard('1. Hạt nảy mầm hô hấp thải khí CO₂', 'Khí thoát ra từ bình hạt nảy mầm làm nước vôi trong Ca(OH)₂ vẩn đục trắng do tạo kết tủa CaCO₃.', 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O')
          : lockedItem('1. Nhận biết khí CO₂ từ hạt nảy mầm', 'Rót 3 mL nước vôi trong và mở khóa van bình hạt nảy mầm.', 'k7_hohap', 'tn1')
      ],
      notes: ['<strong>Phương trình chữ:</strong> Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng (ATP + nhiệt).']
    },
    k8_puhh: {
      isPhys: false, badge: 'SGK KHTN 8 · Bài 2', title: 'Phản ứng hóa học (Fe + S)',
      count: u.k8_fes ? 1 : 0, total: 1,
      prep: ['Ống nghiệm chứa hỗn hợp bột Fe + S, đèn cồn, thanh nam châm kiểm tra.'],
      reactions: [
        u.k8_fes
          ? rxCard('1. Phản ứng tạo chất mới FeS', 'Đun nóng bột Fe + S tạo khối rắn xám đen Iron(II) sulfide (FeS) không còn bị nam châm hút.', 'Fe + S <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> FeS')
          : lockedItem('1. Đun nóng hỗn hợp Fe + S', 'Đun ống nghiệm Fe + S rồi đưa nam châm kiểm tra ở Bài 2.', 'k8_puhh', 'tn1')
      ],
      notes: ['<strong>Dấu hiệu PƯHH:</strong> Có chất mới tạo thành (đổi màu sắc, trạng thái, tạo kết tủa/khí, mất từ tính ban đầu).']
    },
    k8_xuctac: {
      isPhys: false, badge: 'SGK KHTN 8 · Bài 7', title: 'Tốc độ phản ứng & Chất xúc tác',
      count: u.k8_mno2 ? 1 : 0, total: 1,
      prep: ['Dung dịch H₂O₂ 5% (oxy già), bột đen MnO₂, que đóm tàn đỏ, ống nghiệm.'],
      reactions: [
        u.k8_mno2
          ? rxCard('1. Xúc tác MnO₂ phân hủy H₂O₂', 'Thêm bột MnO₂ làm H₂O₂ sủi bọt khí O₂ mãnh liệt, thổi bùng que đóm tàn đỏ.', '2H₂O₂ <span class="chem-arrow"><span class="cond">MnO₂</span><span>→</span></span> 2H₂O + O₂↑')
          : lockedItem('1. Thử vai trò xúc tác của MnO₂', 'Cho bột MnO₂ vào 3 mL H₂O₂ và thử bằng que đóm tàn đỏ.', 'k8_xuctac', 'tn1')
      ],
      notes: ['<strong>Vai trò chất xúc tác:</strong> Làm tăng tốc độ phản ứng nhưng giữ nguyên khối lượng & bản chất hóa học sau phản ứng.']
    },
    k8_acidbase: {
      isPhys: false, badge: 'SGK KHTN 8 · Bài 8–9', title: 'Acid – Base & Chất chỉ thị',
      count: u.k8_indicator ? 1 : 0, total: 1,
      prep: ['Dung dịch HCl, dung dịch NaOH, giấy quỳ tím, dung dịch Phenolphthalein.'],
      reactions: [
        u.k8_indicator
          ? rxCard('1. Nhận biết Acid & Base bằng chỉ thị', 'Acid HCl làm quỳ tím hóa đỏ; Base NaOH làm quỳ tím hóa xanh và Phenolphthalein chuyển màu hồng tươi.', 'Acid: quỳ đỏ · Base: quỳ xanh, PP hồng')
          : lockedItem('1. Thử chỉ thị màu với HCl và NaOH', 'Thử quỳ tím và Phenolphthalein trên 2 ống HCl & NaOH.', 'k8_acidbase', 'tn1')
      ],
      notes: ['<strong>Mẹo nhớ nhanh:</strong> "Acid đỏ mặt — Base xanh lòng" (quỳ tím gặp acid hóa đỏ, gặp base hóa xanh).']
    },
    bai23: {
      isPhys: false, badge: 'SGK KHTN 9 · Hoạt động tr.109', title: 'Bài 23: Alkane (CₙH₂ₙ₊₂)',
      count: [u.b23_waterMist, u.b23_co2Turbid].filter(Boolean).length, total: 2,
      prep: ['<strong>TN 1 (tr.109):</strong> Bật lửa gas (butane C₄H₁₀), bình tam giác chịu nhiệt 250 mL, nước vôi trong Ca(OH)₂ (~5 mL).'],
      reactions: [
        u.b23_waterMist
          ? rxCard('1. Tạo hơi nước (H₂O) khi đốt cháy', 'Khi đốt khí butane dưới bình tam giác úp ngược, thành bình mờ đi do hơi nước ngưng tụ.', '2C₄H₁₀ + 13O₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 8CO₂ + 10H₂O')
          : lockedItem('1. Đốt cháy butane thu hơi nước', 'Đưa bật lửa đang cháy vào dưới miệng bình tam giác úp ngược.', 'bai23', 'tn1'),
        u.b23_co2Turbid
          ? rxCard('2. Tạo khí CO₂ làm đục nước vôi trong', 'Quay xuôi bình, rót 5 mL nước vôi trong Ca(OH)₂ đậy nút và lắc đều thấy xuất hiện vẩn đục trắng CaCO₃.', 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O')
          : lockedItem('2. Nhận biết khí CO₂ bằng nước vôi trong', 'Quay xuôi bình, rót 5 mL Ca(OH)₂ rồi lắc nhẹ bình.', 'bai23', 'tn1')
      ],
      notes: [
        '<strong>Khái niệm:</strong> Alkane là hydrocarbon mạch hở chỉ chứa liên kết đơn (CₙH₂ₙ₊₂, n ≥ 1): CH₄, C₂H₆, C₃H₈, C₄H₁₀.',
        '<strong>Nhiệt lượng:</strong> 1 mol propane tỏa <strong>2220 kJ</strong>, 1 mol butane tỏa <strong>2878 kJ</strong>; xét trên 1 g chất đốt thì <strong>CH₄ tỏa nhiều nhiệt nhất</strong>.',
        '<strong>Ứng dụng:</strong> Làm nhiên liệu (gas, xăng, dầu), nến và dung môi hữu cơ.'
      ]
    },
    bai24: {
      isPhys: false, badge: 'SGK KHTN 9 · Hoạt động tr.112', title: 'Bài 24: Alkene — Ethylene (C₂H₄)',
      count: [u.b24_burn, u.b24_bromine].filter(Boolean).length, total: 2,
      prep: ['<strong>TN 1 &amp; TN 2 (tr.112):</strong> Bình cầu có nhánh 250 mL (cồn 96° + H₂SO₄ đặc), ống vuốt nhọn, ống dẫn chữ L, que đóm, nước bromine (Br₂) da cam.'],
      reactions: [
        u.b24_burn
          ? rxCard('1. Phản ứng cháy của Ethylene', 'Đốt khí C₂H₄ ở đầu ống vuốt nhọn cho ngọn lửa sáng vàng, tỏa nhiệt.', 'C₂H₄ + 3O₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2CO₂ + 2H₂O')
          : lockedItem('1. Đốt cháy khí Ethylene (C₂H₄)', 'Đun nóng bình cầu và đưa que đóm cháy lại đầu ống vuốt nhọn ở TN 1.', 'bai24', 'tn1'),
        u.b24_bromine
          ? rxCard('2. Phản ứng cộng làm mất màu nước Bromine', 'Khí ethylene sục qua 2 mL nước Br₂ màu da cam thấy nhạt màu dần rồi mất màu hoàn toàn.', 'CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br')
          : lockedItem('2. Làm mất màu nước Bromine (Br₂)', 'Rót 2 mL nước Br₂ và đun bình cầu sục khí C₂H₄ ở TN 2.', 'bai24', 'tn2')
      ],
      notes: [
        '<strong>Nhận biết:</strong> Alkene có liên kết đôi C=C (CₙH₂ₙ, n ≥ 2), làm mất màu nước bromine.',
        '<strong>Phản ứng khác:</strong> Cộng nước tổng hợp ethylic alcohol và trùng hợp tạo nhựa PE.',
        '<strong>Ứng dụng:</strong> Sản xuất nhựa PE/PVC và là <strong>hormone dạng khí kích thích quả xanh mau chín</strong>.'
      ]
    },
    bai26: {
      isPhys: false, badge: 'SGK KHTN 9 · Hoạt động tr.119–120', title: 'Bài 26: Ethylic alcohol (C₂H₅OH)',
      count: [u.b26_blueFlame, u.b26_exothermic, u.b26_naReaction, u.b26_h2Pop].filter(Boolean).length, total: 4,
      prep: [
        '<strong>TN 1 (Đốt cháy — tr.119):</strong> Cồn 96° (~1 mL), bát sứ, que đóm dài, nhiệt kế.',
        '<strong>TN 2 (Tác dụng natri — tr.120):</strong> 5 mL ethylic alcohol tuyệt đối, mẩu natri (Na), ống nghiệm, panh kẹp.'
      ],
      reactions: [
        u.b26_blueFlame
          ? rxCard('1. Phản ứng cháy của ethylic alcohol', 'Ngọn lửa màu xanh lam và tỏa nhiệt; tạo khí CO₂ và H₂O.', 'C₂H₅OH + 3O₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2CO₂ + 3H₂O')
          : lockedItem('1. Phản ứng cháy của ethylic alcohol', 'Dùng que đóm dài đốt ~1 mL cồn trong bát sứ ở TN 1.', 'bai26', 'tn1'),
        u.b26_exothermic
          ? rxCard('2. Tỏa nhiệt & Ứng dụng nhiên liệu', 'Nhiệt độ quanh ngọn lửa tăng rõ rệt → dùng làm nhiên liệu sinh học.')
          : lockedItem('2. Kiểm tra tỏa nhiệt', 'Đưa nhiệt kế lại gần ngọn lửa ở TN 1.', 'bai26', 'tn1'),
        u.b26_naReaction
          ? rxCard('3. Phản ứng giữa natri và ethylic alcohol', 'Mẩu Na tan dần, sủi bọt khí không màu H₂ do thế nguyên tử H trong nhóm –OH.', '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑')
          : lockedItem('3. Phản ứng giữa natri và ethylic alcohol', 'Dùng panh kẹp mẩu natri thả vào 5 mL cồn tuyệt đối ở TN 2.', 'bai26', 'tn2'),
        u.b26_h2Pop
          ? rxCard('4. Thử khí Hydrogen (H₂)', 'Đưa que đóm đang cháy lại miệng ống nghe tiếng nổ nhỏ "BỤP!" nhận biết khí H₂.', '2H₂ + O₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2H₂O')
          : lockedItem('4. Thử khí H₂ thoát ra', 'Đưa que đóm cháy lại miệng ống nghiệm ở TN 2.', 'bai26', 'tn2')
      ],
      notes: [
        '<strong>Ứng dụng:</strong> Nhiên liệu sinh học, dung dịch sát khuẩn, dung môi trong mĩ phẩm, dược phẩm, sơn.',
        '<strong>Cảnh báo sức khỏe:</strong> Học sinh không sử dụng đồ uống có cồn và tuyệt đối không lái xe sau khi uống rượu, bia.',
        '<strong>An toàn TN:</strong> Không dùng diêm/bật lửa đốt trực tiếp vào bát cồn; luôn đậy nắp ngay sau khi rót.'
      ]
    },
    bai27: {
      isPhys: false, badge: 'SGK KHTN 9 · Hoạt động tr.124–126', title: 'Bài 27: Acetic acid (CH₃COOH)',
      count: [u.b27_litmus, u.b27_mg, u.b27_cuo, u.b27_naoh, u.b27_caco3, u.b27_ester].filter(Boolean).length, total: 6,
      prep: ['<strong>5 phép thử chính:</strong> Acetic acid 10%, NaOH 10%, mảnh Mg, bột CuO, đá vôi CaCO₃, quỳ tím, phenolphthalein.', '<strong>Mở rộng:</strong> Cồn + acetic acid đặc + H₂SO₄ đặc đun nóng tạo ester mùi thơm.'],
      reactions: [
        u.b27_litmus ? rxCard('1. Với giấy quỳ tím', 'Nhỏ acetic acid 10% làm giấy quỳ tím chuyển sang màu đỏ.') : lockedItem('1. Với giấy quỳ tím', 'Nhỏ vài giọt acetic acid 10% lên giấy quỳ tím.', 'bai27', 't1'),
        u.b27_mg ? rxCard('2. Với kim loại Mg', 'Mảnh Mg tan dần, sủi bọt khí không màu H₂.', '2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑') : lockedItem('2. Với kim loại Mg', 'Rót 2 mL acid và thả mảnh Mg ở Phép thử 2.', 'bai27', 't2'),
        u.b27_cuo ? rxCard('3. Với bột CuO đen', 'Đun nhẹ thấy bột CuO đen tan dần tạo dung dịch màu xanh.', '2CH₃COOH + CuO <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> (CH₃COO)₂Cu + H₂O') : lockedItem('3. Với bột CuO (đun nhẹ)', 'Cho 1/3 thìa CuO + 2 mL acid rồi đun nhẹ.', 'bai27', 't3'),
        u.b27_naoh ? rxCard('4. Với base NaOH', 'Dung dịch NaOH có phenolphthalein màu hồng mất màu dần do tạo muối & nước.', 'CH₃COOH + NaOH → CH₃COONa + H₂O') : lockedItem('4. Với base NaOH', 'Nhỏ từ từ acid vào NaOH + phenolphthalein.', 'bai27', 't4'),
        u.b27_caco3 ? rxCard('5. Với đá vôi CaCO₃', 'Đá vôi tan ra, sủi bọt khí CO₂ làm đục nước vôi trong.', '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O') : lockedItem('5. Với đá vôi CaCO₃', 'Cho đá vôi tác dụng với 2 mL acetic acid.', 'bai27', 't5'),
        u.b27_ester ? rxCard('6. Tạo ester mùi thơm', 'Đun nóng acid với cồn có xúc tác H₂SO₄ đặc tạo ester có mùi thơm đặc trưng.', 'CH₃COOH + C₂H₅OH <span class="chem-arrow"><span class="cond">H₂SO₄ đặc, t°</span><span>⇌</span></span> CH₃COOC₂H₅ + H₂O') : lockedItem('6. Phản ứng tạo ester mùi thơm', 'Thực hiện mục 6 (Tạo mùi Ester).', 'bai27', 't6')
      ],
      notes: [
        '<strong>Nhóm chức:</strong> Công thức cấu tạo <code>CH₃COOH</code> chứa nhóm <code>–COOH</code> quyết định tính acid.',
        '<strong>Mẹo đời sống:</strong> Giấm ăn (chứa acetic acid) dùng để tẩy sạch cặn CaCO₃ bám ở đáy ấm đun nước.'
      ]
    },
    bai29: {
      isPhys: false, badge: 'SGK KHTN 9 · Hoạt động tr.132', title: 'Bài 29: Glucose và Saccharose',
      count: [u.b29_tollens, u.b29_silver, u.b29_compare].filter(Boolean).length, total: 3,
      prep: ['1 mL AgNO₃ 1%, dung dịch NH₃ 5%, 1 mL glucose 10%, cốc nước nóng 70–80 °C, ống đối chứng saccharose.'],
      reactions: [
        u.b29_tollens ? rxCard('1. Tạo thuốc thử Tollens', 'Nhỏ từ từ NH₃ 5% vào AgNO₃ 1%: xuất hiện kết tủa rồi tan hết thành dung dịch trong suốt.') : lockedItem('1. Nhỏ NH₃ 5% vào AgNO₃ 1%', 'Nhỏ từ từ NH₃ 5% đến khi kết tủa tan hết.', 'bai29', 't1'),
        u.b29_silver ? rxCard('2. Tráng bạc của Glucose', 'Đặt yên trong nước nóng 70–80 °C xuất hiện lớp bạc kim loại sáng bóng bám thành ống nghiệm.') : lockedItem('2. Tráng bạc của Glucose ở 70–80 °C', 'Thêm 1 mL Glucose 10% và đặt vào nước nóng.', 'bai29', 't1'),
        u.b29_compare ? rxCard('3. So sánh Glucose & Saccharose', 'Ống Glucose tạo lớp bạc sáng bóng; ống Saccharose không phản ứng trực tiếp.') : lockedItem('3. So sánh Glucose và Saccharose', 'Thực hiện TN 2 đối chứng Saccharose.', 'bai29', 't2')
      ],
      notes: [
        '<strong>Kết luận SGK tr.132:</strong> Glucose phản ứng với AgNO₃ trong dung dịch NH₃ tạo bạc kim loại.',
        '<strong>Ứng dụng:</strong> Tráng gương soi, sản xuất thực phẩm, đồ uống và pha chế dịch truyền y tế.'
      ]
    },
    bai18: {
      isPhys: false, badge: 'SGK KHTN 9 · Hoạt động tr.89', title: 'Bài 18: Tính chất chung của kim loại',
      count: [u.b18_naCl2, u.b18_feCl2].filter(Boolean).length, total: 2,
      prep: ['Bình khí chlorine (Cl₂) vàng lục, mẩu Na, dây sắt lò xo Fe, muôi đốt, đèn cồn.'],
      reactions: [
        u.b18_naCl2 ? rxCard('1. Natri + Khí chlorine', 'Natri cháy sáng chói tạo khói trắng NaCl.', '2Na + Cl₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2NaCl') : lockedItem('1. Natri (Na) + Khí Cl₂', 'Đun nóng chảy Na rồi đưa vào bình khí Cl₂.', 'bai18', 'tn1'),
        u.b18_feCl2 ? rxCard('2. Sắt + Khí chlorine', 'Dây sắt nóng đỏ cháy sáng rực tạo khói nâu đỏ FeCl₃.', '2Fe + 3Cl₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2FeCl₃') : lockedItem('2. Sắt (Fe) + Khí Cl₂', 'Đốt nóng đỏ dây sắt rồi đưa vào bình khí Cl₂.', 'bai18', 'tn2')
      ],
      notes: ['<strong>Lưu ý hóa trị:</strong> Fe + Cl₂ tạo muối sắt(III) FeCl₃, khác với Fe + HCl tạo sắt(II) FeCl₂.']
    },
    bai19: {
      isPhys: false, badge: 'SGK KHTN 9 · Hoạt động tr.92–93', title: 'Bài 19: Dãy hoạt động hóa học',
      count: [u.b19_water, u.b19_acid, u.b19_salt].filter(Boolean).length, total: 3,
      prep: ['Mẩu Na, đinh sắt Fe, dây đồng Cu, chậu nước, HCl loãng, AgNO₃ 2%.'],
      reactions: [
        u.b19_water ? rxCard('1. Với nước (Na, Fe, Cu)', 'Na phản ứng mãnh liệt sủi khí H₂; Fe và Cu không phản ứng với nước thường.', '2Na + 2H₂O → 2NaOH + H₂↑') : lockedItem('1. So sánh Na, Fe, Cu với nước', 'Lần lượt thả Na, Fe, Cu vào nước.', 'bai19', 'tn1'),
        u.b19_acid ? rxCard('2. Với acid HCl', 'Sắt tan dần và sủi bọt khí H₂; đồng không phản ứng.', 'Fe + 2HCl → FeCl₂ + H₂↑') : lockedItem('2. So sánh Fe, Cu với HCl', 'Thả đinh Fe và dây Cu vào HCl.', 'bai19', 'tn2'),
        u.b19_salt ? rxCard('3. Với dung dịch muối AgNO₃', 'Lớp bạc (Ag) bám trên dây đồng, dung dịch dần chuyển xanh lam Cu(NO₃)₂.', 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓') : lockedItem('3. So sánh Cu với AgNO₃ 2%', 'Nhúng dây đồng lò xo vào AgNO₃ 2%.', 'bai19', 'tn3')
      ],
      notes: ['<strong>Thứ tự rút ra:</strong> <code>Na &gt; Fe &gt; H &gt; Cu &gt; Ag</code>.']
    },
    bai30: {
      isPhys: false, badge: 'SGK KHTN 9 · Hoạt động tr.136', title: 'Bài 30: Tinh bột và cellulose',
      count: [u.b30_iodine, u.b30_hydrolysis].filter(Boolean).length, total: 2,
      prep: ['Hồ tinh bột, dung dịch iodine (I₂), HCl 2 M, cốc nước sôi cách thủy.'],
      reactions: [
        u.b30_iodine ? rxCard('1. Phản ứng màu với iodine', 'Hồ tinh bột gặp iodine lập tức hóa màu xanh tím đặc trưng.') : lockedItem('1. Hồ tinh bột + Iodine', 'Rót hồ tinh bột và nhỏ dung dịch iodine.', 'bai30', 'tn1'),
        u.b30_hydrolysis ? rxCard('2. Thủy phân tinh bột (HCl, t°)', 'Đun với HCl 2 M làm tinh bột thủy phân thành glucose → nhỏ iodine không còn hóa xanh tím.', '(C₆H₁₀O₅)ₙ + nH₂O <span class="chem-arrow"><span class="cond">H⁺, t°</span><span>→</span></span> nC₆H₁₂O₆') : lockedItem('2. Thủy phân tinh bột (HCl, t°)', 'Thêm HCl, đun cách thủy 2 ống rồi nhỏ iodine.', 'bai30', 'tn2')
      ],
      notes: ['<strong>Công thức chung:</strong> Tinh bột và cellulose đều có dạng <code>(C₆H₁₀O₅)ₙ</code>, thủy phân tạo glucose.']
    },
    bai31: {
      isPhys: false, badge: 'SGK KHTN 9 · Hoạt động tr.139', title: 'Bài 31: Protein',
      count: [u.b31_protein].filter(Boolean).length, total: 1,
      prep: ['3 ống nghiệm đựng dung dịch lòng trắng trứng (albumin), HCl 1 M, đèn cồn.'],
      reactions: [
        u.b31_protein ? rxCard('1. Đông tụ và đốt cháy protein', 'Gặp HCl hoặc hơ nóng nhẹ lòng trắng trứng đều đông tụ trắng đục; đốt nóng mạnh có mùi khét đặc trưng (mùi tóc cháy).') : lockedItem('1. Tính chất của lòng trắng trứng', 'Thực hiện cả 3 ống nghiệm lòng trắng trứng.', 'bai31', 'tn1')
      ],
      notes: ['<strong>Mẹo nhận biết:</strong> Đốt tơ tằm, len lông cừu, tóc có mùi khét đặc trưng khác với sợi bông hay nylon.']
    }
  };

  if (CURATED[lid]) return CURATED[lid];

  const meta = CURRICULUM.labLessons.find(l => l.id === lid) || CURRICULUM.labLessons.find(l => l.id === app.activeLessonId);
  const exps = meta?.experiments || [];
  const doneCnt = exps.filter(e => isExpDoneById(meta.id, e.id)).length;
  const isPhys = (meta?.subject || 'chem') === 'phys';
  const noteSet = [];
  const pushNote = (html) => { if (html && !noteSet.includes(html)) noteSet.push(html); };

  const reactions = exps.map((e, idx) => {
    const mapEntry = NOTEBOOK_FORMULA_MAP[`${meta.id}_${e.id}`] || NOTEBOOK_FORMULA_MAP[meta.id] || null;
    const poe = e.poeKey ? POE_BANK[e.poeKey] : null;
    const conc = e.quizKey && QUIZ_BANK[e.quizKey]?.conclusion;
    if (conc) pushNote(`<strong>Kiến thức trọng tâm:</strong> ${conc}`);
    if (mapEntry?.tip) pushNote(`<strong>Mẹo nhớ nhanh:</strong> ${mapEntry.tip}`);
    return isExpDoneById(meta.id, e.id)
      ? rxCard(`${idx + 1}. ${e.shortLabel}`, poe?.observation || conc || 'Đã hoàn thành thực hành thí nghiệm.', mapEntry?.eq || '')
      : lockedItem(`${idx + 1}. ${e.shortLabel}`, `Thực hành "${e.shortLabel}" để mở khóa kết quả quan sát & công thức.`, meta.id, e.id);
  });

  if (!noteSet.length) {
    pushNote('<strong>Gợi ý học tập:</strong> Hãy hoàn thành thí nghiệm rồi bật nút <strong>Che đáp án</strong> trên thanh đầu trang để tự nhẩm lại kiến thức nhé!');
  }

  return {
    isPhys,
    badge: `${isPhys ? 'Vật lí' : 'Hóa học'} Lớp ${meta?.grade || 9} · SGK KHTN KNTT`,
    title: meta ? `${meta.code}: ${meta.title}` : 'Sổ tay KHTN',
    count: doneCnt,
    total: Math.max(1, exps.length),
    prep: exps.map((e, idx) => `<strong>${idx + 1}. ${e.shortLabel}:</strong> ${e.fullLabel}`),
    reactions,
    notes: noteSet.slice(0, 3)
  };
}

function renderKnowledgeSheet(viewLessonId) {
  const wrap = document.getElementById('knowledgeContent');
  if (!wrap) return;

  const requestedId = viewLessonId || app.knowledgeLessonId || app.activeLessonId || 'bai26';
  const reqMeta = CURRICULUM.labLessons.find(l => l.id === requestedId && l.status === 'ready');
  if (reqMeta && !viewLessonId) {
    app.notebook.subject = reqMeta.subject || 'chem';
  }

  let filteredLessons = getFilteredNotebookLessons();
  let lid = requestedId;
  if (!filteredLessons.some(l => l.id === lid)) {
    if (filteredLessons.length > 0 && app.notebook.filter === 'all' && !app.notebook.query) {
      lid = filteredLessons[0].id;
    } else if (reqMeta) {
      lid = reqMeta.id;
    } else if (filteredLessons.length > 0) {
      lid = filteredLessons[0].id;
    }
  }
  app.knowledgeLessonId = lid;

  const pageIdx = filteredLessons.findIndex(l => l.id === lid);
  const prevLesson = pageIdx > 0 ? filteredLessons[pageIdx - 1] : null;
  const nextLesson = pageIdx >= 0 && pageIdx < filteredLessons.length - 1 ? filteredLessons[pageIdx + 1] : null;

  syncNotebookTopbar(lid, Math.max(0, pageIdx), filteredLessons.length);

  // Mastery progress for current subject + grade filter
  const scopeLessons = getAllReadyNotebookLessons().filter(l =>
    (l.subject || 'chem') === app.notebook.subject &&
    (app.notebook.grade === 'all' || (l.grade || 9) === app.notebook.grade)
  );
  let scopeDone = 0, scopeTotal = 0;
  scopeLessons.forEach(l => (l.experiments || []).forEach(e => { scopeTotal++; if (isExpDoneById(l.id, e.id)) scopeDone++; }));
  const scopePct = scopeTotal > 0 ? Math.round((scopeDone / scopeTotal) * 100) : 0;

  const DATA = buildNotebookLessonData(lid);
  const sec1Title = DATA.isPhys ? 'I. Dụng cụ &amp; Mục tiêu thực hành' : 'I. Dụng cụ &amp; Hóa chất thực hành';
  const sec2Title = DATA.isPhys ? 'II. Nhật ký thí nghiệm &amp; Công thức Vật lí' : 'II. Nhật ký thí nghiệm &amp; Phương trình';
  const sec3Title = 'III. Giấy nhớ học nhanh';
  const sec4Title = 'IV. Ghi chú tự ghi của em';

  const stampClass = DATA.count >= DATA.total ? 'is-done' : (DATA.count > 0 ? 'is-wip' : 'is-empty');
  const stampText = DATA.count >= DATA.total ? '✓ ĐÃ THUỘC BÀI' : (DATA.count > 0 ? `ĐÃ GHI ${DATA.count}/${DATA.total}` : 'CHƯA MỞ GHI CHÉP');
  const stickyTints = ['nb-sticky-yellow', 'nb-sticky-mint', 'nb-sticky-peach'];
  const userNoteRaw = app.notebook.notes[lid] || '';
  const starredCount = getAllReadyNotebookLessons().filter(l => app.notebook.bookmarks[l.id] && (l.subject || 'chem') === app.notebook.subject).length;

  wrap.innerHTML = `
    <div id="nbTocBackdrop" class="nb-toc-backdrop ${app.notebook.tocOpen ? '' : 'hidden'}" onclick="toggleNotebookToc(false)"></div>
    <div class="nb-spread ${app.notebook.tocOpen ? 'toc-open' : ''}">
      <aside class="nb-toc-page" aria-label="Mục lục sổ tay">
        <div class="nb-subject-dividers" role="tablist">
          <button type="button" onclick="setNotebookSubject('chem')" class="nb-subj-tab ${app.notebook.subject === 'chem' ? 'is-active is-chem' : ''}">🧪 Hóa học</button>
          <button type="button" onclick="setNotebookSubject('phys')" class="nb-subj-tab ${app.notebook.subject === 'phys' ? 'is-active is-phys' : ''}">⚡ Vật lí</button>
        </div>

        <div class="nb-toc-search-wrap">
          <span class="nb-toc-search-ico" aria-hidden="true">🔍</span>
          <input id="nbSearchInput" type="search" value="${escapeHtml(app.notebook.query || '')}" oninput="onNotebookSearchInput(this.value)" placeholder="Tìm bài học, công thức..." class="nb-toc-search-input" autocomplete="off">
          <button id="nbSearchClearBtn" type="button" onclick="clearNotebookSearch()" class="nb-toc-search-clear ${app.notebook.query ? '' : 'hidden'}" aria-label="Xóa tìm kiếm">✕</button>
        </div>

        <div class="nb-grade-row">
          ${[['all', 'Tất cả'], [6, 'L6'], [7, 'L7'], [8, 'L8'], [9, 'L9']].map(([val, lbl]) => `
            <button type="button" onclick="setNotebookGrade('${val}')" class="nb-grade-chip ${String(app.notebook.grade) === String(val) ? 'is-active' : ''}">${lbl}</button>
          `).join('')}
        </div>

        <div class="nb-filter-row">
          <button type="button" onclick="setNotebookFilter('all')" class="nb-filter-chip ${app.notebook.filter === 'all' ? 'is-active' : ''}">Tất cả (${scopeLessons.length})</button>
          <button type="button" onclick="setNotebookFilter('done')" class="nb-filter-chip ${app.notebook.filter === 'done' ? 'is-active' : ''}">✓ Đã ghi</button>
          <button type="button" onclick="setNotebookFilter('starred')" class="nb-filter-chip ${app.notebook.filter === 'starred' ? 'is-active' : ''}">★ Ôn thi (${starredCount})</button>
        </div>

        <div class="nb-toc-progress">
          <div class="nb-toc-prog-top">
            <span>Tiến độ ${app.notebook.subject === 'phys' ? 'Vật lí' : 'Hóa học'}${app.notebook.grade === 'all' ? '' : ` · Lớp ${app.notebook.grade}`}</span>
            <strong>${scopeDone}/${scopeTotal} (${scopePct}%)</strong>
          </div>
          <div class="nb-prog-track"><span class="nb-prog-fill" style="width:${scopePct}%"></span></div>
        </div>

        <div id="nbTocList" class="nb-toc-list">
          ${buildNotebookTocItemsHtml(filteredLessons, lid)}
        </div>
      </aside>

      <div class="nb-spine" aria-hidden="true">
        <div class="nb-rings">
          ${Array.from({ length: 13 }, () => '<span class="nb-ring"></span>').join('')}
        </div>
      </div>

      <article class="nb-study-page ${app.notebook.reviewMode ? 'nb-recall-mode' : ''}">
        <span class="nb-corner-page" aria-hidden="true">${pageIdx >= 0 ? `Tr. ${pageIdx + 1}` : 'KHTN'}</span>

        <header class="nb-page-head">
          <div class="nb-head-left">
            <div class="nb-meta-line">
              <span class="nb-subject-tag ${DATA.isPhys ? 'is-phys' : 'is-chem'}">${DATA.isPhys ? 'VẬT LÍ' : 'HÓA HỌC'}</span>
              <span class="nb-badge-text">${DATA.badge}</span>
            </div>
            <h2 class="nb-title"><span class="nb-highlight">${DATA.title}</span></h2>
            <div class="nb-progress-mini">
              <span class="nb-prog-track"><span class="nb-prog-fill" style="width:${Math.round((DATA.count / Math.max(1, DATA.total)) * 100)}%"></span></span>
              <span class="nb-prog-label">Đã mở khóa <strong>${DATA.count}/${DATA.total}</strong> mục ghi chép</span>
            </div>
          </div>
          <div class="nb-stamp ${stampClass}">${stampText}</div>
        </header>

        ${app.notebook.reviewMode ? `
          <div class="nb-recall-banner">
            <span>🧠 <strong>Chế độ ôn bài đang bật:</strong> Tự nhẩm lại hiện tượng &amp; công thức, sau đó chạm vào từng thẻ để lật xem đáp án!</span>
          </div>` : ''}

        <section class="nb-section">
          <h3 class="nb-section-head">${sec1Title}</h3>
          <ul class="nb-prep-list">${DATA.prep.map(item => `<li>${item}</li>`).join('')}</ul>
        </section>

        <section class="nb-section">
          <h3 class="nb-section-head">${sec2Title}</h3>
          <div class="nb-entry-grid">
            ${DATA.reactions.join('')}
          </div>
        </section>

        <section class="nb-section">
          <h3 class="nb-section-head">${sec3Title}</h3>
          <div class="nb-sticky-grid">
            ${DATA.notes.map((item, idx) => `<div class="nb-sticky ${stickyTints[idx % stickyTints.length]}">${item}</div>`).join('')}
          </div>
        </section>

        <section class="nb-section nb-user-note-card">
          <div class="nb-user-note-head">
            <h3 class="nb-section-head nb-note-title">${sec4Title}</h3>
            <span id="nbNoteSaveStatus" class="nb-note-status">${userNoteRaw.trim() ? 'Đã lưu tự động ✓' : 'Tự động lưu trên máy'}</span>
          </div>
          <div class="nb-note-tags">
            <button type="button" onclick="insertNotebookNoteTag('${lid}','💡 Mẹo nhớ: ')" class="nb-note-tag-btn btn-press">💡 Mẹo nhớ</button>
            <button type="button" onclick="insertNotebookNoteTag('${lid}','⚠️ Hay nhầm: ')" class="nb-note-tag-btn btn-press">⚠️ Hay nhầm</button>
            <button type="button" onclick="insertNotebookNoteTag('${lid}','❓ Hỏi thầy/cô: ')" class="nb-note-tag-btn btn-press">❓ Hỏi thầy/cô</button>
          </div>
          <textarea id="nbUserNoteInput" class="nb-user-note-input" rows="4" oninput="onNotebookUserNoteInput('${lid}', this.value)" placeholder="Viết mẹo nhớ riêng, lưu ý của thầy/cô hoặc chỗ hay quên cho bài này...">${escapeHtml(userNoteRaw)}</textarea>
        </section>

        <footer class="nb-footer">
          ${prevLesson
            ? `<button type="button" onclick="switchKnowledgeLesson('${prevLesson.id}')" class="nb-flip-btn btn-press">← Bài trước</button>`
            : `<span class="nb-flip-spacer"></span>`}
          <button type="button" onclick="jumpFromNotebookToLab('${lid}')" class="nb-cta-btn btn-press">Thực hành bài này</button>
          ${nextLesson
            ? `<button type="button" onclick="switchKnowledgeLesson('${nextLesson.id}')" class="nb-flip-btn btn-press">Bài sau →</button>`
            : `<span class="nb-flip-spacer"></span>`}
        </footer>
      </article>
    </div>`;
}

function toggleAchievementSheet(force) {
  const sh = document.getElementById('achievementSheet');
  const bd = document.getElementById('achievementBackdrop');
  if (!sh || !bd) return;
  const isClosed = !sh.classList.contains('open');
  const open = typeof force === 'boolean' ? force : isClosed;
  if (open !== !isClosed) LabAudio.playGlassClick();
  clearTimeout(achievementBackdropTimer);
  achievementBackdropTimer = null;
  if (open) {
    toggleKnowledgeSheet(false);
    toggleDockMoreMenu(false);
    toggleChecklistPopover(false);
    sh.classList.add('open');
    bd.classList.remove('hidden', 'anim-fade-out', 'anim-fade-in');
    void bd.offsetWidth;
    bd.classList.add('anim-fade-in');
    document.getElementById('achDot')?.classList.add('hidden');
    document.getElementById('achMenuDot')?.classList.add('hidden');
    renderAchievementSheet();
  } else {
    sh.classList.remove('open');
    if (!bd.classList.contains('hidden')) {
      bd.classList.remove('anim-fade-in');
      bd.classList.add('anim-fade-out');
      achievementBackdropTimer = setTimeout(() => {
        achievementBackdropTimer = null;
        bd.classList.remove('anim-fade-out');
        bd.classList.add('hidden');
      }, 240);
    }
  }
}

function jumpFromSafetyCard(eggId) {
  const egg = EASTER_EGGS.find(e => e.id === eggId);
  if (!egg || !egg.lessonId) return;
  const lesson = CURRICULUM.labLessons.find(l => l.id === egg.lessonId && l.status === 'ready');
  if (!lesson || !lesson.experiments?.length) return;

  const targetExpId = egg.expId || lesson.experiments[0].id;
  const targetExp = lesson.experiments.find(e => e.id === targetExpId) || lesson.experiments[0];
  const wasUnlocked = isExperimentUnlocked(lesson.id, targetExp.id);
  toggleAchievementSheet(false);
  switchExperiment(lesson.id, targetExp.id);
  if (wasUnlocked) {
    showToast(`Đã chuyển tới ${lesson.code} · ${targetExp.shortLabel}`, 'info');
  }
}

function renderAchievementSheet() {
  const count = EASTER_EGGS.filter(e => app.achievements[e.id]).length;
  const badge = document.getElementById('achDockCount');
  if (badge) badge.textContent = `${count}/${EASTER_EGGS.length}`;
  const wrap = document.getElementById('achievementContent');
  if (!wrap) return;
  wrap.innerHTML = `
    <div class="glass-card" style="padding:14px;display:flex;align-items:center;justify-content:space-between;">
      <div>
        <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--text-muted);">Đã kiểm chứng thực tế</div>
        <div style="font-size:1.2rem;font-weight:800;margin-top:2px;">${count} / ${EASTER_EGGS.length} tình huống</div>
      </div>
      <div class="banner-icon banner-icon-amber" style="width:44px;height:44px;">${SVG_ICONS.shield}</div>
    </div>
    ${EASTER_EGGS.map(egg => {
      const targetUnlocked = !egg.lessonId || isExperimentUnlocked(egg.lessonId, egg.expId || 'tn1');
      if (app.achievements[egg.id]) {
        return `<button type="button" onclick="jumpFromSafetyCard('${egg.id}')" class="glass-card btn-press" style="width:100%;text-align:left;cursor:pointer;padding:13px;border-color:${egg.isHazard ? 'rgba(244,63,94,0.38)' : 'rgba(16,185,129,0.38)'};">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div style="display:flex;align-items:center;gap:7px;">${egg.isHazard ? SVG_ICONS.warn : SVG_ICONS.check}<span style="font-size:0.9rem;font-weight:800;color:var(--text-primary);">${egg.title}</span></div>
            <span class="badge-pill ${egg.isHazard ? 'badge-rose' : 'badge-ready'}">${egg.isHazard ? 'An toàn' : 'Kỹ thuật'} · ${egg.lesson}</span>
          </div>
          <p style="margin:6px 0 0;font-size:0.82rem;line-height:1.45;color:var(--text-secondary);">${egg.desc}</p>
          <div style="margin-top:8px;font-size:0.75rem;font-weight:700;color:var(--accent);">${targetUnlocked ? 'Xem lại thí nghiệm →' : 'Làm bước trước để mở khóa →'}</div>
        </button>`;
      }
      return `<button type="button" onclick="jumpFromSafetyCard('${egg.id}')" class="locked-surface btn-press" style="width:100%;text-align:left;padding:13px;cursor:pointer;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span style="font-size:0.88rem;font-weight:700;opacity:0.9;color:var(--text-primary);">Tình huống thực hành · ${egg.lesson}</span>
          <span class="badge-pill ${targetUnlocked ? 'badge-sky' : 'badge-dev'}">${targetUnlocked ? 'Chưa thử' : `${SVG_ICONS.lockSm} Khóa`}</span>
        </div>
        <p style="margin:6px 0 0;font-size:0.8rem;font-style:italic;opacity:0.82;color:var(--text-secondary);">Gợi ý: ${egg.hint}</p>
        <div style="margin-top:8px;font-size:0.75rem;font-weight:700;color:${targetUnlocked ? 'var(--accent)' : 'var(--amber-text)'};">${targetUnlocked ? 'Đi tới thí nghiệm →' : 'Đến thí nghiệm đầu để mở khóa →'}</div>
      </button>`;
    }).join('')}`;
}

// =========================================================================
// 7. POE (PREDICT – OBSERVE – EXPLAIN) HYPOTHESIS ENGINE
// =========================================================================
function updatePoeTopPill() {
  lastChecklistKey = '';
  renderChecklist(true);
  const btn = document.getElementById('poeInlineBtn');
  const lbl = document.getElementById('poeInlineLabel');
  const dot = document.getElementById('poeAttnDot');
  if (!btn || !lbl) return;
  const pk = getActivePoeKey();
  const entry = app.telemetry.poe[pk];
  const expDone = isExpDoneById(app.activeLessonId, app.activeExp);
  btn.classList.remove('poe-pending', 'poe-predicted', 'poe-correct', 'poe-review');
  if (entry) {
    if (expDone) {
      btn.classList.add(entry.correct ? 'poe-correct' : 'poe-review');
      lbl.textContent = entry.correct ? 'Đoán đúng ✓' : 'Xem kết quả';
    } else {
      btn.classList.add('poe-predicted');
      lbl.textContent = 'Đã đoán';
    }
    if (dot) dot.classList.add('hidden');
  } else {
    btn.classList.add('poe-pending');
    lbl.textContent = 'Dự đoán!';
    if (dot) dot.classList.remove('hidden');
  }
}

function isPoeRequiredNow() {
  const pk = getActivePoeKey();
  if (!pk || !POE_BANK[pk]) return false;
  if (app.activeWipLessonId) return false;
  return !isExpDoneById(app.activeLessonId, app.activeExp) && !app.telemetry.poe[pk];
}

function openPoeModal(required = false) {
  if (!required) LabAudio.playGlassClick();
  closeAllAuxiliaryOverlays();
  renderPoeModalBody();
  presentModal('poeBackdrop', 'poeModal');
}

function closePoeModal(fromUser = false) {
  if (fromUser && isPoeRequiredNow()) {
    LabAudio.playLockBump();
    const md = document.getElementById('poeModal');
    if (md) {
      md.classList.remove('anim-modal-in', 'anim-modal-shake');
      void md.offsetWidth;
      md.classList.add('anim-modal-shake');
    }
    showToast('Em hãy chọn một dự đoán trước khi bắt đầu thực hành nhé.', 'warn');
    return;
  }
  dismissModal('poeBackdrop', 'poeModal');
}

function selectPoeOption(idx) {
  const pk = getActivePoeKey();
  const item = POE_BANK[pk];
  if (!item) return;
  LabAudio.playGlassClick();
  app.telemetry.poe[pk] = {
    selected: idx,
    correct: idx === item.correct
  };
  saveLearningProgress();
  updatePoeTopPill();
  updateReportBadges();
  renderPoeModalBody();
}

function renderPoeModalBody() {
  const pk = getActivePoeKey();
  const item = POE_BANK[pk];
  const body = document.getElementById('poeBody');
  const sub = document.getElementById('poeSubtitle');
  const closeBtn = document.getElementById('poeCloseBtn');
  if (!item || !body) return;

  const expMeta = getActiveExpMeta();
  if (sub && expMeta) sub.textContent = expMeta.fullLabel;

  const saved = app.telemetry.poe[pk];
  const expDone = isExpDoneById(app.activeLessonId, app.activeExp);
  const mustPredict = isPoeRequiredNow();
  if (closeBtn) closeBtn.classList.toggle('hidden', mustPredict);
  const letters = ['A', 'B', 'C'];

  body.innerHTML = `
    <div style="font-size:0.95rem;font-weight:800;line-height:1.46;">${item.question}</div>
    <div style="display:flex;flex-direction:column;gap:9px;">
      ${item.options.map((opt, i) => {
        const isSel = saved && saved.selected === i;
        let cls = 'quiz-opt';
        if (expDone && saved) {
          if (i === item.correct) cls += ' is-correct';
          else if (isSel) cls += ' is-wrong';
        } else if (isSel) {
          cls += ' is-selected';
        }
        return `<button onclick="selectPoeOption(${i})" ${expDone ? 'disabled' : ''} class="${cls}">
          <span class="quiz-letter">${letters[i]}</span>
          <span style="font-size:0.86rem;line-height:1.44;font-weight:500;">${opt}</span>
        </button>`;
      }).join('')}
    </div>

    ${!expDone ? `
      <div class="glass-card" style="padding:13px 15px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div style="font-size:0.83rem;color:var(--text-secondary);flex:1;min-width:200px;">
          ${saved
            ? '<strong>Đã lưu dự đoán của em!</strong> Giờ hãy thực hành để kiểm chứng xem kết quả thực tế có giống em nghĩ không nhé.'
            : 'Lần đầu làm thí nghiệm này, em hãy chọn <strong>1 dự đoán</strong> trước khi bắt đầu thực hành nhé.'}
        </div>
        <button onclick="closePoeModal(true)" ${mustPredict ? 'disabled' : ''} class="${mustPredict ? 'secondary-cta' : 'primary-cta'} btn-press" style="padding:9px 16px;font-size:0.84rem;${mustPredict ? 'opacity:0.55;cursor:not-allowed;' : ''}">
          <span>${saved ? 'Bắt đầu thực hành' : 'Chọn 1 dự đoán'}</span>
          ${saved ? SVG_ICONS.arrowRight : ''}
        </button>
      </div>
    ` : `
      <div class="glass-card" style="padding:14px 16px;display:flex;flex-direction:column;gap:7px;border-color:${saved && saved.correct ? 'rgba(16,185,129,0.45)' : 'rgba(14,165,233,0.45)'};">
        <div style="font-size:0.86rem;font-weight:800;color:${saved ? (saved.correct ? 'var(--emerald)' : 'var(--amber-text)') : 'var(--accent)'};">
          ${saved
            ? (saved.correct ? '✓ Tuyệt vời! Em đã đoán hoàn toàn chính xác!' : '↻ Kết quả thực tế hơi khác so với lúc đầu em đoán')
            : 'Kết quả quan sát từ thí nghiệm:'}
        </div>
        <p style="margin:0;font-size:0.84rem;line-height:1.5;color:var(--text-secondary);">${item.observation}</p>
      </div>
    `}`;
}

// =========================================================================
// 8. QUICK PERIODIC & VALENCE TABLE MODAL
// =========================================================================
function openPeriodicModal() {
  LabAudio.playGlassClick();
  closeAllAuxiliaryOverlays();
  renderPeriodicModalBody();
  presentModal('periodicBackdrop', 'periodicModal');
}

function closePeriodicModal() {
  dismissModal('periodicBackdrop', 'periodicModal');
}

function setPeriodicFilter(mode) {
  LabAudio.playGlassClick();
  app.periodicFilter = mode;
  document.querySelectorAll('#periodicFilterGroup [data-pf]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-pf') === mode);
  });
  renderPeriodicModalBody();
}

function renderPeriodicModalBody() {
  const grid = document.getElementById('periodicGrid');
  if (!grid) return;
  const q = (document.getElementById('periodicSearchInput')?.value || '').trim().toLowerCase();
  const f = app.periodicFilter;

  const items = QUICK_PERIODIC_DATA.filter(el => {
    const isMetal = el.group.toLowerCase().includes('kim loại');
    if (f === 'metal' && !isMetal) return false;
    if (f === 'nonmetal' && isMetal) return false;
    if (!q) return true;
    return (
      el.sym.toLowerCase().includes(q) ||
      el.name.toLowerCase().includes(q) ||
      el.note.toLowerCase().includes(q) ||
      String(el.Z) === q
    );
  });

  if (!items.length) {
    grid.innerHTML = `<div class="glass-card" style="grid-column:1/-1;padding:18px;text-align:center;color:var(--text-muted);font-size:0.86rem;">Không tìm thấy nguyên tố phù hợp với từ khóa.</div>`;
    return;
  }

  grid.innerHTML = items.map(el => {
    const isMetal = el.group.toLowerCase().includes('kim loại');
    return `
      <div class="glass-card el-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div class="el-sym-box" style="${isMetal ? '' : 'background:var(--emerald-soft);color:var(--emerald-text);'}">${el.sym}</div>
            <div style="min-width:0;">
              <div style="font-size:0.9rem;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${el.name}</div>
              <div style="font-size:0.73rem;color:var(--text-muted);">Z = ${el.Z} · M = ${el.mass} g/mol</div>
            </div>
          </div>
          <span class="badge-pill ${isMetal ? 'badge-sky' : 'badge-ready'}">HT: ${el.valence}</span>
        </div>
        <div style="font-size:0.78rem;line-height:1.42;color:var(--text-secondary);">${el.note}</div>
      </div>`;
  }).join('');
}

// =========================================================================
// 9. POST-EXPERIMENT 4-OPTION QUIZ ENGINE
// =========================================================================
function checkExperimentSuccess() {
  updateQuizDockBadge();
  const qk = getActiveQuizKey();
  const lessonMeta = getActiveLessonMeta();
  const sharedExps = (lessonMeta?.experiments || []).filter(e => e.quizKey === qk);
  const allSharedDone = sharedExps.length <= 1 || sharedExps.every(e => isExpDoneById(app.activeLessonId, e.id));
  const isLastShared = sharedExps.length > 1 && sharedExps[sharedExps.length - 1].id === app.activeExp;

  // For multi-experiment lessons sharing one quiz (Bài 18, 19, 27, 29, 30), unlock the Quiz button
  // right away, but defer auto-opening until the final experiment or all shared experiments finish!
  const shouldAutoOpen = isCurrentExpCompleted() && (allSharedDone || isLastShared);

  if (isCurrentExpCompleted()) {
    spawnCelebrationBurst(VW * 0.5, VH * 0.36, 26);
  }

  if (shouldAutoOpen && !app.quiz.notifiedReady[qk]) {
    app.quiz.notifiedReady[qk] = true;
    showToast('Hoàn thành thí nghiệm! Hãy trả lời bộ câu hỏi tổng kết kiến thức.', 'check');
    clearTimeout(quizAutoOpenTimer);
    quizAutoOpenTimer = setTimeout(() => {
      quizAutoOpenTimer = null;
      if (!app.quiz.open && !app.incidentLocked && !app.quiz.completed[qk] && getActiveQuizKey() === qk && isCurrentExpCompleted()) {
        openQuizModal(false);
      }
    }, 1150);
  }
}

function updateQuizDockBadge() {
  const btn = document.getElementById('quizDockBtn');
  const ic = document.getElementById('quizDockIcon');
  const dot = document.getElementById('quizReadyDot');
  if (!btn || !ic || !dot) return;
  const unlocked = isCurrentExpCompleted();
  const qk = getActiveQuizKey();
  const stateKey = `${unlocked ? 1 : 0}|${app.quiz.completed[qk] ? 1 : 0}`;
  if (stateKey === lastQuizDockState) return;
  lastQuizDockState = stateKey;
  btn.classList.toggle('dock-btn-locked', !unlocked);
  btn.classList.toggle('dock-btn-ghost', unlocked);
  btn.setAttribute('aria-disabled', unlocked ? 'false' : 'true');
  ic.innerHTML = unlocked ? SVG_ICONS.quizCheck : SVG_ICONS.lock;
  dot.classList.toggle('hidden', !unlocked || !!app.quiz.completed[qk]);
}

function updateQuizMandatoryUI() {
  const badge = document.getElementById('quizMandatoryBadge');
  const closeBtn = document.getElementById('quizCloseBtn');
  if (badge) badge.classList.add('hidden');
  if (closeBtn) closeBtn.style.opacity = '1';
}

function openQuizModal(fromButton = false, forceRetake = false) {
  if (!isCurrentExpCompleted()) {
    triggerLockedFeedback(
      document.getElementById('quizDockBtn'),
      'Hãy làm xong thí nghiệm hiện tại để mở câu hỏi tổng kết!'
    );
    return;
  }
  const qk = getActiveQuizKey();
  const bank = QUIZ_BANK[qk];
  if (!bank || !Array.isArray(bank.questions)) {
    showToast('Chưa có bộ câu hỏi cho thí nghiệm này.', 'info');
    return;
  }
  if (fromButton) LabAudio.playGlassClick();
  closeAllAuxiliaryOverlays();

  const alreadyDone = !!app.quiz.completed[qk] && !forceRetake;
  const savedStat = app.telemetry.quizStats[qk];
  const isResuming = !alreadyDone && !forceRetake && app.quiz.key === qk && app.quiz.index > 0 && app.quiz.index < bank.questions.length;

  app.quiz.open = true;
  app.quiz.key = qk;
  if (!isResuming) {
    app.quiz.index = alreadyDone ? bank.questions.length : 0;
    app.quiz.score = alreadyDone && savedStat ? savedStat.bestScore : 0;
    app.quiz.answered = false;
    app.quiz.selected = -1;
  }

  document.getElementById('quizSubtitle').textContent = bank.subtitle;
  updateQuizMandatoryUI();
  presentModal('quizBackdrop', 'quizModal');
  renderQuizStep(alreadyDone);
}

function closeQuizModal() {
  if (!app.quiz.open) return;
  LabAudio.playGlassClick();
  app.quiz.open = false;
  dismissModal('quizBackdrop', 'quizModal');
}

function renderQuizStep(viewingSummaryOnly = false) {
  const bank = QUIZ_BANK[app.quiz.key];
  if (!bank || !Array.isArray(bank.questions)) return;
  const total = bank.questions.length;
  const idx = app.quiz.index;
  const body = document.getElementById('quizBody');
  const progWrap = document.getElementById('quizProgressWrap');

  if (idx >= total) {
    if (!viewingSummaryOnly) {
      app.quiz.completed[app.quiz.key] = true;
      const prev = app.telemetry.quizStats[app.quiz.key];
      app.telemetry.quizStats[app.quiz.key] = {
        firstScore: prev ? prev.firstScore : app.quiz.score,
        bestScore: prev ? Math.max(prev.bestScore, app.quiz.score) : app.quiz.score,
        total,
        attempts: prev ? prev.attempts + 1 : 1
      };
      saveLearningProgress();

      if (app.quiz.score === total) {
        spawnCelebrationBurst(VW * 0.3, VH * 0.35, 22);
        spawnCelebrationBurst(VW * 0.7, VH * 0.35, 22);
      }
    }
    updateQuizDockBadge();
    updateQuizMandatoryUI();
    renderGradeSwitcher();
    renderTopChrome();
    renderSidebar();
    updateReportBadges();
    progWrap.classList.add('hidden');

    const poeSaved = app.telemetry.poe[getActivePoeKey()];
    const meta = getActiveLessonMeta();
    const exps = meta && Array.isArray(meta.experiments) ? meta.experiments : [];
    const curIdx = exps.findIndex(e => e.id === app.activeExp);
    const nextInLesson = (curIdx >= 0 && curIdx + 1 < exps.length) ? exps[curIdx + 1] : null;
    const nxt = nextInLesson
      ? { lesson: app.activeLessonId, exp: nextInLesson.id, label: 'Sang ' + (nextInLesson.shortLabel || nextInLesson.label) }
      : bank.nextAction;
    body.innerHTML = `
      <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px;padding:4px 0;">
        <div style="width:56px;height:56px;border-radius:18px;background:var(--emerald-soft);color:var(--emerald);display:flex;align-items:center;justify-content:center;">
          <svg width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
        </div>
        <div>
          <div style="font-size:0.76rem;font-weight:800;text-transform:uppercase;color:var(--emerald);">Hoàn thành đánh giá kiến thức</div>
          <div style="font-size:1.35rem;font-weight:800;margin-top:3px;">Em trả lời đúng ${app.quiz.score} / ${total} câu</div>
        </div>
        ${poeSaved ? `
          <div class="badge-pill ${poeSaved.correct ? 'badge-ready' : 'badge-amber'}" style="font-size:0.78rem;padding:5px 12px;">
            ${poeSaved.correct ? '✓ Em đã đoán trước hoàn toàn chính xác' : '↻ Em đã đối chiếu lại dự đoán ban đầu'}
          </div>
        ` : ''}
        <div class="glass-card" style="width:100%;padding:14px;text-align:left;">
          <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--accent);margin-bottom:4px;">Kết luận khoa học cốt lõi</div>
          <p style="margin:0;font-size:0.86rem;line-height:1.5;color:var(--text-secondary);">${bank.conclusion}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:9px;">
          <button onclick="openQuizModal(true, true)" class="secondary-cta btn-press">Làm lại câu hỏi</button>
          <button onclick="closeQuizModal(); openReportModal();" class="secondary-cta btn-press">Xem Phiếu bài làm</button>
          ${nxt ? `<button onclick="closeQuizModal(); switchExperiment('${nxt.lesson}','${nxt.exp}');" class="primary-cta btn-press">${nxt.label}</button>` : ''}
        </div>
      </div>`;
    return;
  }

  progWrap.classList.remove('hidden');
  document.getElementById('quizProgressLabel').textContent = `Câu ${idx + 1} / ${total}`;
  document.getElementById('quizScoreLabel').textContent = `Điểm: ${app.quiz.score}/${total}`;
  document.getElementById('quizProgressBar').style.width = `${Math.round(((idx + 1) / total) * 100)}%`;

  const item = bank.questions[idx];
  const letters = ['A', 'B', 'C', 'D'];
  body.innerHTML = `
    <div style="font-size:0.97rem;font-weight:800;line-height:1.45;">${item.q}</div>
    <div style="display:flex;flex-direction:column;gap:9px;">
      ${item.options.map((opt, i) => {
        let cls = 'quiz-opt';
        if (app.quiz.answered) {
          if (i === item.correct) cls += ' is-correct';
          else if (i === app.quiz.selected) cls += ' is-wrong';
        }
        return `<button onclick="answerQuiz(${i})" ${app.quiz.answered ? 'disabled' : ''} class="${cls}">
          <span class="quiz-letter">${letters[i]}</span>
          <span style="font-size:0.87rem;line-height:1.42;font-weight:500;">${opt}</span>
        </button>`;
      }).join('')}
    </div>
    ${app.quiz.answered ? `
      <div class="glass-card" style="padding:14px;display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:0.88rem;font-weight:800;color:${app.quiz.selected === item.correct ? 'var(--emerald)' : 'var(--rose)'};">
          ${app.quiz.selected === item.correct ? 'Chính xác!' : 'Chưa chính xác — xem giải thích khoa học:'}
        </div>
        <p style="margin:0;font-size:0.84rem;line-height:1.5;color:var(--text-secondary);">${item.explain}</p>
        <div style="display:flex;justify-content:flex-end;margin-top:4px;">
          <button onclick="nextQuizQuestion()" class="primary-cta btn-press" style="padding:9px 16px;font-size:0.84rem;">
            <span>${idx + 1 < total ? 'Câu tiếp theo' : 'Xem tổng kết'}</span>
            ${SVG_ICONS.arrowRight}
          </button>
        </div>
      </div>` : ''}`;
}

function answerQuiz(idx) {
  if (app.quiz.answered) return;
  const item = QUIZ_BANK[app.quiz.key].questions[app.quiz.index];
  app.quiz.answered = true;
  app.quiz.selected = idx;
  const right = idx === item.correct;
  if (right) app.quiz.score++;
  LabAudio.playQuizChime(right);
  renderQuizStep();
}

function nextQuizQuestion() {
  LabAudio.playGlassClick();
  app.quiz.index++;
  app.quiz.answered = false;
  app.quiz.selected = -1;
  renderQuizStep();
}

// =========================================================================
// 10. A4 LAB REPORT WORKSHEET & KHKT CSV TELEMETRY EXPORT
// =========================================================================
const REPORT_EXP_SUMMARY = [
  { lesson: 'Lớp 6 · Bài 11', expId: 'tn1', lessonId: 'k6_oxy', poeKey: 'k6_oxy', name: 'Oxygen duy trì sự cháy', eq: 'C + O₂ —(t°)→ CO₂', obs: 'Que đóm còn tàn đỏ bùng cháy thành ngọn lửa sáng rực trong bình khí O₂.' },
  { lesson: 'Lớp 6 · Bài 16', expId: 'tn1', lessonId: 'k6_dd', poeKey: 'k6_dd', name: 'Hòa tan thuốc tím KMnO₄', eq: 'KMnO₄ (rắn) + H₂O → Dung dịch KMnO₄', obs: 'Tinh thể thuốc tím tan dần tạo dung dịch màu tím hồng đồng nhất.' },
  { lesson: 'Lớp 6 · Bài 17', expId: 'tn1', lessonId: 'k6_tach', poeKey: 'k6_tach', name: 'Cô cạn dung dịch muối ăn', eq: 'NaCl (dd) —(t°, bay hơi H₂O)→ NaCl (kết tinh)', obs: 'Nước bay hơi hết, đáy bát sứ kết tinh các hạt muối ăn màu trắng.' },
  { lesson: 'Lớp 7 · Bài 6', expId: 'tn1', lessonId: 'k7_ion', poeKey: 'k7_ion', name: 'Tính dẫn điện Ion vs Cộng hóa trị', eq: 'NaCl → Na⁺ + Cl⁻ (dẫn điện)', obs: 'Nước đường không làm đèn sáng; dung dịch muối NaCl làm đèn LED sáng rực.' },
  { lesson: 'Lớp 7 · Bài 18', expId: 'tn1', lessonId: 'k7_namcham', poeKey: 'k7_namcham', name: 'Tách bột Sắt khỏi Lưu huỳnh', eq: 'Tách vật lí dựa vào từ tính của Fe', obs: 'Nam châm hút sạch mạt sắt (Fe), để lại bột lưu huỳnh (S) màu vàng.' },
  { lesson: 'Lớp 7 · Bài 25', expId: 'tn1', lessonId: 'k7_hohap', poeKey: 'k7_hohap', name: 'Hô hấp hạt nảy mầm thải CO₂', eq: 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O', obs: 'Khí từ bình hạt nảy mầm sục vào làm nước vôi trong vẩn đục trắng.' },
  { lesson: 'Lớp 8 · Bài 2', expId: 'tn1', lessonId: 'k8_puhh', poeKey: 'k8_puhh', name: 'Phản ứng hóa học Fe + S', eq: 'Fe + S —(t°)→ FeS', obs: 'Hỗn hợp nóng đỏ tạo chất rắn xám đen FeS không còn bị nam châm hút.' },
  { lesson: 'Lớp 8 · Bài 6', expId: 'tn1', lessonId: 'k8_xuctac', poeKey: 'k8_xuctac', name: 'Xúc tác MnO₂ phân hủy H₂O₂', eq: '2H₂O₂ —(MnO₂)→ 2H₂O + O₂↑', obs: 'Sủi bọt khí O₂ trắng xóa mãnh liệt, làm que đóm tàn đỏ bùng cháy.' },
  { lesson: 'Lớp 8 · Bài 8–9', expId: 'tn1', lessonId: 'k8_acidbase', poeKey: 'k8_acidbase', name: 'Nhận biết Acid (HCl) & Base (NaOH)', eq: 'Đổi màu chất chỉ thị Quỳ tím & Phenolphthalein', obs: 'HCl làm quỳ hóa đỏ; NaOH làm quỳ hóa xanh và Phenolphthalein hóa hồng.' },
  { lesson: 'Lớp 9 · Bài 18', expId: 'tn1', lessonId: 'bai18', poeKey: 'bai18_tn1', name: 'TN 1: Natri tác dụng khí Chlorine', eq: '2Na + Cl₂ —(t°)→ 2NaCl', obs: 'Na nóng chảy cháy sáng chói tạo khói trắng muối NaCl.' },
  { lesson: 'Lớp 9 · Bài 18', expId: 'tn2', lessonId: 'bai18', poeKey: 'bai18_tn2', name: 'TN 2: Sắt tác dụng khí Chlorine', eq: '2Fe + 3Cl₂ —(t°)→ 2FeCl₃', obs: 'Dây sắt nóng đỏ cháy sáng tạo khói nâu đỏ muối FeCl₃.' },
  { lesson: 'Lớp 9 · Bài 19', expId: 'tn1', lessonId: 'bai19', poeKey: 'bai19_tn1', name: 'TN 1: Na, Fe, Cu với nước', eq: '2Na + 2H₂O → 2NaOH + H₂↑', obs: 'Chỉ có Na phản ứng mạnh với nước tạo khí H₂; Fe và Cu không phản ứng.' },
  { lesson: 'Lớp 9 · Bài 19', expId: 'tn2', lessonId: 'bai19', poeKey: 'bai19_tn2', name: 'TN 2: Fe, Cu với dung dịch HCl', eq: 'Fe + 2HCl → FeCl₂ + H₂↑', obs: 'Sắt tan sủi bọt khí H₂; đồng không phản ứng với HCl (Fe > H > Cu).' },
  { lesson: 'Lớp 9 · Bài 19', expId: 'tn3', lessonId: 'bai19', poeKey: 'bai19_tn3', name: 'TN 3: Cu với dung dịch AgNO₃ 2%', eq: 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓', obs: 'Lớp bạc bám trên dây đồng, dung dịch dần hóa xanh lam (Cu > Ag).' },
  { lesson: 'Lớp 9 · Bài 23', expId: 'tn1', lessonId: 'bai23', poeKey: 'bai23_tn1', name: 'TN 1: Đốt cháy Butane (Alkane)', eq: '2C₄H₁₀ + 13O₂ —(t°)→ 8CO₂ + 10H₂O', obs: 'Thành bình mờ hơi nước (H₂O) và nước vôi trong Ca(OH)₂ vẩn đục trắng (CO₂).' },
  { lesson: 'Lớp 9 · Bài 24', expId: 'tn1', lessonId: 'bai24', poeKey: 'bai24_tn1', name: 'TN 1: Điều chế & Đốt cháy Ethylene', eq: 'C₂H₄ + 3O₂ —(t°)→ 2CO₂ + 2H₂O', obs: 'Khí ethylene thoát ra ở đầu ống vuốt nhọn cháy với ngọn lửa sáng vàng.' },
  { lesson: 'Lớp 9 · Bài 24', expId: 'tn2', lessonId: 'bai24', poeKey: 'bai24_tn2', name: 'TN 2: Ethylene + Nước Bromine', eq: 'C₂H₄ + Br₂ → C₂H₄Br₂', obs: 'Nước bromine màu da cam nhạt màu dần rồi mất màu hoàn toàn.' },
  { lesson: 'Lớp 9 · Bài 26', expId: 'tn1', lessonId: 'bai26', poeKey: 'bai26_tn1', name: 'TN 1: Đốt cháy Ethylic alcohol', eq: 'C₂H₅OH + 3O₂ —(t°)→ 2CO₂ + 3H₂O', obs: 'Ngọn lửa xanh lam nhạt, không khói đen, tỏa nhiều nhiệt.' },
  { lesson: 'Lớp 9 · Bài 26', expId: 'tn2', lessonId: 'bai26', poeKey: 'bai26_tn2', name: 'TN 2: Ethylic alcohol + Sodium (Na)', eq: '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑', obs: 'Mẩu Na tan dần, sủi bọt khí H₂ (nổ tiếng "BỤP!" với đóm cháy).' },
  { lesson: 'Lớp 9 · Bài 27', expId: 't1',  lessonId: 'bai27', poeKey: 'bai27_t1',  name: 'Phép thử 1: Acetic acid + Quỳ tím', eq: 'CH₃COOH ⇌ CH₃COO⁻ + H⁺', obs: 'Giấy quỳ tím chuyển sang màu đỏ.' },
  { lesson: 'Lớp 9 · Bài 27', expId: 't2',  lessonId: 'bai27', poeKey: 'bai27_t2',  name: 'Phép thử 2: Acetic acid + Magnesium', eq: '2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑', obs: 'Mảnh Mg tan dần, sủi bọt khí không màu H₂.' },
  { lesson: 'Lớp 9 · Bài 27', expId: 't3',  lessonId: 'bai27', poeKey: 'bai27_t3',  name: 'Phép thử 3: Acetic acid + Bột CuO (t°)', eq: '2CH₃COOH + CuO —(t°)→ (CH₃COO)₂Cu + H₂O', obs: 'Bột CuO đen tan tạo dung dịch màu xanh lam.' },
  { lesson: 'Lớp 9 · Bài 27', expId: 't4',  lessonId: 'bai27', poeKey: 'bai27_t4',  name: 'Phép thử 4: Trung hòa NaOH + Phenolphthalein', eq: 'CH₃COOH + NaOH → CH₃COONa + H₂O', obs: 'Dung dịch màu hồng nhạt dần rồi mất màu hoàn toàn.' },
  { lesson: 'Lớp 9 · Bài 27', expId: 't5',  lessonId: 'bai27', poeKey: 'bai27_t5',  name: 'Phép thử 5: Acetic acid + Đá vôi CaCO₃', eq: '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O', obs: 'Đá vôi tan, sủi bọt khí CO₂ làm đục nước vôi trong Ca(OH)₂.' },
  { lesson: 'Lớp 9 · Bài 27', expId: 't6',  lessonId: 'bai27', poeKey: 'bai27_t6',  name: 'Thí nghiệm 6: Phản ứng Ester hóa', eq: 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (H₂SO₄ đặc, t°)', obs: 'Tạo lớp ethyl acetate mùi thơm nổi tách lớp phía trên.' },
  { lesson: 'Lớp 9 · Bài 29', expId: 't1',  lessonId: 'bai29', poeKey: 'bai29_t1',  name: 'TN 1: Phản ứng tráng bạc của Glucose', eq: 'Kết luận định tính (SGK tr.132): Glucose + AgNO₃/NH₃ → Bạc kim loại', obs: 'Tạo thành lớp bạc kim loại sáng bóng bám trên thành ống nghiệm.' },
  { lesson: 'Lớp 9 · Bài 29', expId: 't2',  lessonId: 'bai29', poeKey: 'bai29_t2',  name: 'TN 2: So sánh Glucose & Saccharose', eq: 'Saccharose không phản ứng trực tiếp với AgNO₃/NH₃', obs: 'Ống Glucose tráng bạc sáng bóng; ống Saccharose vẫn trong suốt.' },
  { lesson: 'Lớp 9 · Bài 30', expId: 'tn1', lessonId: 'bai30', poeKey: 'bai30_tn1', name: 'TN 1: Hồ tinh bột + Iodine', eq: 'Hồ tinh bột + I₂ → Hợp chất màu xanh tím', obs: 'Nhỏ iodine vào hồ tinh bột lập tức chuyển màu xanh tím đặc trưng.' },
  { lesson: 'Lớp 9 · Bài 30', expId: 'tn2', lessonId: 'bai30', poeKey: 'bai30_tn2', name: 'TN 2: Thủy phân tinh bột (HCl, t°)', eq: '(C₆H₁₀O₅)ₙ + nH₂O —(H⁺, t°)→ nC₆H₁₂O₆', obs: 'Ống có HCl đun sôi không hóa xanh tím với iodine do tinh bột đã thủy phân hết.' },
  { lesson: 'Lớp 9 · Bài 31', expId: 'tn1', lessonId: 'bai31', poeKey: 'bai31_tn1', name: 'TN: Tính chất của Protein (3 ống)', eq: 'Đông tụ bởi acid/nhiệt & đốt cháy có mùi khét', obs: 'Lòng trắng trứng đông tụ trắng đục với HCl hoặc nhiệt nhẹ; cháy đen có mùi khét khi đun mạnh.' },
  { lesson: 'Vật lí 7 · Bài 18', expId: 'tn1', lessonId: 'vl7_b18', poeKey: 'vl7_b18', name: 'Kim nam châm tự do', eq: 'Định hướng Bắc – Nam địa lí', obs: 'Khi cân bằng tự do, kim nam châm luôn chỉ hướng Bắc – Nam.' },
  { lesson: 'Vật lí 7 · Bài 19', expId: 'tn1', lessonId: 'vl7_b19', poeKey: 'vl7_b19_tn1', name: 'TN 1: Thí nghiệm Oersted', eq: 'Dòng điện sinh ra từ trường', obs: 'Đóng công tắc K làm kim nam châm dưới dây dẫn bị lệch khỏi vị trí ban đầu.' },
  { lesson: 'Vật lí 7 · Bài 19', expId: 'tn2', lessonId: 'vl7_b19', poeKey: 'vl7_b19_tn2', name: 'TN 2: Từ phổ bằng mạt sắt', eq: 'Hình ảnh trực quan của từ trường', obs: 'Mạt sắt xếp thành các đường cong nối hai cực, dày nhất ở gần hai cực nam châm.' },
  { lesson: 'Vật lí 7 · Bài 19', expId: 'tn3', lessonId: 'vl7_b19', poeKey: 'vl7_b19_tn3', name: 'TN 3: Đường sức từ & Chiều', eq: 'Ngoài nam châm: ra cực Bắc (N), vào cực Nam (S)', obs: 'Kim nam châm thử định hướng tiếp tuyến theo chiều từ cực N sang cực S.' },
  { lesson: 'Vật lí 8 · Bài 22', expId: 'tn1', lessonId: 'vl8_b22', poeKey: 'vl8_b22', name: 'Mạch điện đơn giản', eq: 'Mạch kín + Khóa K đóng → Có dòng điện', obs: 'Nối kín mạch và đóng công tắc K thì bóng đèn phát sáng.' },
  { lesson: 'Vật lí 8 · Bài 23', expId: 'tn1', lessonId: 'vl8_b23', poeKey: 'vl8_b23_tn1', name: 'TN 1: Tác dụng nhiệt của dòng điện', eq: 'Dòng điện qua dây dẫn tỏa nhiệt (Nicrom)', obs: 'Dây hợp kim nóng đỏ làm cháy đứt mảnh giấy vắt ngang.' },
  { lesson: 'Vật lí 8 · Bài 23', expId: 'tn2', lessonId: 'vl8_b23', poeKey: 'vl8_b23_tn2', name: 'TN 2: Tác dụng phát sáng (Đèn LED)', eq: 'LED chỉ dẫn điện theo một chiều xác định', obs: 'Đèn LED sáng khi mắc đúng cực và tắt khi đảo ngược cực.' },
  { lesson: 'Vật lí 8 · Bài 23', expId: 'tn3', lessonId: 'vl8_b23', poeKey: 'vl8_b23_tn3', name: 'TN 3: Tác dụng hóa học (CuSO₄)', eq: 'Điện phân tách đồng (Cu) bám cực âm (–)', obs: 'Đèn sáng và lớp đồng đỏ bám lên thỏi than nối với cực âm.' },
  { lesson: 'Vật lí 8 · Bài 24', expId: 'tn1', lessonId: 'vl8_b24', poeKey: 'vl8_b24_tn1', name: 'TN 1: Cường độ dòng điện (Ampe kế)', eq: 'I càng lớn → Đèn càng sáng', obs: 'Dịch chuyển con chạy biến trở làm số chỉ ampe kế và độ sáng đèn thay đổi cùng chiều.' },
  { lesson: 'Vật lí 8 · Bài 24', expId: 'tn2', lessonId: 'vl8_b24', poeKey: 'vl8_b24_tn2', name: 'TN 2: Hiệu điện thế (Vôn kế)', eq: 'U tăng → I tăng → Đèn sáng mạnh hơn', obs: 'Tăng nguồn pin 1,5 V → 3,0 V → 4,5 V làm số chỉ vôn kế, ampe kế và độ sáng tăng.' },
  { lesson: 'Vật lí 9 · Bài 11', expId: 'tn1', lessonId: 'vl9_b11', poeKey: 'vl9_b11_tn1', name: 'TN 1: Điện trở R₁, R₂, R₃', eq: 'R càng lớn → Cản trở dòng điện càng mạnh', obs: 'Với cùng nguồn điện, thay R tăng dần làm cường độ dòng điện giảm và đèn tối dần.' },
  { lesson: 'Vật lí 9 · Bài 11', expId: 'tn2', lessonId: 'vl9_b11', poeKey: 'vl9_b11_tn2', name: 'TN 2: Định luật Ohm (Bảng 11.2)', eq: 'I = U / R', obs: 'Cường độ dòng điện I tỉ lệ thuận với hiệu điện thế U (R = U/I = 6 Ω không đổi).' },
  { lesson: 'Vật lí 9 · Bài 12', expId: 'tn1', lessonId: 'vl9_b12', poeKey: 'vl9_b12_tn1', name: 'TN 1: Đoạn mạch nối tiếp', eq: 'I = I₁ = I₂ ; Rtđ = R₁ + R₂', obs: 'Số chỉ hai ampe kế A₁ và A₂ luôn bằng nhau với mọi cặp điện trở nối tiếp.' },
  { lesson: 'Vật lí 9 · Bài 12', expId: 'tn2', lessonId: 'vl9_b12', poeKey: 'vl9_b12_tn2', name: 'TN 2: Đoạn mạch song song', eq: 'I = I₁ + I₂ ; 1/Rtđ = 1/R₁ + 1/R₂', obs: 'Cường độ dòng điện mạch chính A = 1,60 A bằng tổng hai mạch rẽ A₁ (0,60 A) + A₂ (1,00 A).' }
];

// Dynamically hydrate ALL entries & append additional ready experiments from CURRICULUM
(function hydrateAndExtendReportSummary() {
  if (typeof CURRICULUM === 'undefined' || !Array.isArray(CURRICULUM.labLessons)) return;
  const lessonMap = new Map();
  CURRICULUM.labLessons.forEach(l => {
    if (l && l.id) lessonMap.set(l.id, l);
  });

  for (let i = 0; i < REPORT_EXP_SUMMARY.length; i++) {
    const row = REPORT_EXP_SUMMARY[i];
    const l = lessonMap.get(row.lessonId);
    if (l) {
      const subj = (l.subject || 'chem') === 'phys' ? 'Vật lí' : 'Hóa học';
      const grade = l.grade || 9;
      const rawCode = String(l.code || l.id);
      const shortCode = rawCode.includes('·') ? rawCode.split('·').pop().trim() : rawCode;
      const exp = (l.experiments || []).find(x => x.id === row.expId);
      row.code = rawCode;
      row.subject = l.subject || 'chem';
      row.grade = grade;
      row.lesson = `${subj} ${grade} · ${shortCode}`;
      if (exp && exp.poeKey) row.poeKey = exp.poeKey;
    } else {
      row.code = row.code || row.lesson || row.lessonId;
      row.subject = row.subject || 'chem';
      row.grade = row.grade || 9;
    }
  }

  const seen = new Set(REPORT_EXP_SUMMARY.map(r => `${r.lessonId}_${r.expId}`));
  CURRICULUM.labLessons.forEach(l => {
    if (l.status !== 'ready') return;
    const subj = (l.subject || 'chem') === 'phys' ? 'Vật lí' : 'Hóa học';
    const grade = l.grade || 9;
    const rawCode = String(l.code || l.id);
    const shortCode = rawCode.includes('·') ? rawCode.split('·').pop().trim() : rawCode;
    (l.experiments || []).forEach(e => {
      const k = `${l.id}_${e.id}`;
      if (seen.has(k)) return;
      seen.add(k);
      const poe = e.poeKey && typeof POE_BANK !== 'undefined' ? POE_BANK[e.poeKey] : null;
      const qz = e.quizKey && typeof QUIZ_BANK !== 'undefined' ? QUIZ_BANK[e.quizKey] : null;
      REPORT_EXP_SUMMARY.push({
        lesson: `${subj} ${grade} · ${shortCode}`,
        code: rawCode,
        subject: l.subject || 'chem',
        grade,
        expId: e.id,
        lessonId: l.id,
        poeKey: e.poeKey || k,
        poeQuestion: (poe && poe.question) || '',
        name: e.shortLabel || l.title,
        eq: (qz && qz.conclusion) || (poe && poe.explain) || '',
        obs: (poe && poe.observation) || e.fullLabel || ''
      });
    });
  });
})();

function formatDurationVi(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return m > 0 ? `${m}p ${rem}s` : `${rem}s`;
}

function getTelemetryMetrics() {
  const prog = getCompletedExperimentsCount();
  const poeEntries = Object.values(app.telemetry.poe || {});
  const poeCorrect = poeEntries.filter(x => x.correct).length;
  const quizValues = Object.values(app.telemetry.quizStats || {});
  const quizEarned = quizValues.reduce((acc, q) => acc + (q.bestScore || 0), 0);
  const quizTotal = quizValues.reduce((acc, q) => acc + (q.total || 0), 0);
  const achCount = EASTER_EGGS.filter(e => app.achievements[e.id]).length;
  return {
    expDone: prog.done,
    expTotal: prog.total,
    poeTotal: poeEntries.length,
    poeCorrect,
    quizEarned,
    quizTotal,
    achCount,
    achTotal: EASTER_EGGS.length,
    durationText: formatDurationVi(app.telemetry.activeSeconds)
  };
}

function updateReportBadges() {
  const b = document.getElementById('reportMenuBadge');
  if (!b) return;
  const prog = getCompletedExperimentsCount();
  b.textContent = `${prog.done}/${prog.total}`;
}

function updateStudentProfileField(field, val) {
  if (field === 'name') app.telemetry.studentName = val;
  else if (field === 'class') app.telemetry.studentClass = val;
  scheduleSaveLearningProgress();
}

function getFilteredReportRows() {
  const rs = app.reportState || { scope: 'done', subject: 'all', grade: 'all' };
  return REPORT_EXP_SUMMARY.filter(row => {
    if (rs.scope === 'current') return row.lessonId === app.activeLessonId;
    if (rs.subject !== 'all' && row.subject !== rs.subject) return false;
    if (rs.grade !== 'all' && Number(row.grade) !== Number(rs.grade)) return false;
    if (rs.scope === 'done' && !isExpDoneById(row.lessonId, row.expId)) return false;
    return true;
  });
}

function getReportRating(m) {
  const quizPct = m.quizTotal > 0 ? (m.quizEarned / m.quizTotal) : null;
  if (m.expDone === 0) return { label: 'Chưa bắt đầu', scoreText: '—' };
  if (quizPct === null) return { label: 'Đang thực hành', scoreText: 'Chưa làm câu hỏi' };
  const s10 = Math.round(quizPct * 100) / 10;
  const label = s10 >= 9 ? 'Xuất sắc' : (s10 >= 8 ? 'Tốt' : (s10 >= 6.5 ? 'Khá' : (s10 >= 5 ? 'Đạt' : 'Cần ôn thêm')));
  return { label, scoreText: `${s10.toFixed(1)} / 10` };
}

function setReportTab(tab) {
  LabAudio.playGlassClick();
  app.reportState.tab = tab === 'score' ? 'score' : 'worksheet';
  renderReportModalBody();
}

function setReportScope(scope) {
  LabAudio.playGlassClick();
  app.reportState.scope = scope;
  renderReportModalBody();
}

function setReportSubject(subj) {
  LabAudio.playGlassClick();
  app.reportState.subject = subj;
  renderReportModalBody();
}

function setReportGrade(grade) {
  LabAudio.playGlassClick();
  app.reportState.grade = grade;
  renderReportModalBody();
}

function toggleReportIncludeAnswers(checked) {
  app.reportState.includeAnswers = !!checked;
  renderReportModalBody();
}

function openReportModal() {
  LabAudio.playGlassClick();
  closeAllAuxiliaryOverlays();
  const prog = getCompletedExperimentsCount();
  if (prog.done === 0 && app.reportState.scope === 'done') {
    app.reportState.scope = 'current';
  }
  renderReportModalBody();
  presentModal('reportBackdrop', 'reportModal');
}

function closeReportModal() {
  dismissModal('reportBackdrop', 'reportModal');
}

function renderReportModalBody() {
  const body = document.getElementById('reportModalBody');
  if (!body) return;
  const rs = app.reportState;
  const m = getTelemetryMetrics();
  const rating = getReportRating(m);
  const rows = getFilteredReportRows();
  const isScoreTab = rs.tab === 'score';

  const tableHtml = rows.length === 0
    ? `<div class="rep-empty-box">
        <div style="font-size:1.5rem;" aria-hidden="true">📭</div>
        <div><strong>Chưa có thí nghiệm phù hợp.</strong></div>
        <div style="font-size:0.78rem;">Chọn "Bài hiện tại" hoặc "Tất cả" để xem và in phiếu.</div>
        <button type="button" onclick="setReportScope('current')" class="secondary-cta btn-press" style="padding:7px 14px;font-size:0.8rem;">Chọn bài đang mở</button>
      </div>`
    : `<div class="knowledge-table-wrap" style="max-height:280px;">
        <table class="knowledge-table">
          <thead>
            ${isScoreTab
              ? `<tr><th>Bài &amp; Thí nghiệm</th><th>Môn / Lớp</th><th>Trạng thái</th><th>Dự đoán</th><th>Kết luận</th></tr>`
              : `<tr><th>Bài &amp; Thí nghiệm</th><th>Dự đoán</th><th>${rs.includeAnswers ? 'Hiện tượng &amp; Kết luận' : 'Dòng kẻ tự ghi (In A4)'}</th></tr>`}
          </thead>
          <tbody>
            ${rows.map(row => {
              const done = isExpDoneById(row.lessonId, row.expId);
              const poe = app.telemetry.poe[row.poeKey];
              const poeTxt = poe ? (poe.correct ? 'Đúng ✓' : 'Đã xem lại') : 'Chưa đoán';
              const poeCls = poe ? (poe.correct ? 'badge-ready' : 'badge-amber') : 'badge-dev';
              const subjTxt = row.subject === 'phys' ? 'Vật lí' : 'Hóa học';
              const lessonLabel = escapeHtml(row.code || row.lesson);
              const expName = escapeHtml(row.name);
              const eqHtml = escapeHtml(row.eq || '');
              const obsHtml = escapeHtml(row.obs || '');
              if (isScoreTab) {
                return `<tr>
                  <td style="font-weight:700;color:var(--text-primary);min-width:155px;">${lessonLabel}<br/><span style="font-weight:500;font-size:0.78rem;color:var(--text-secondary);">${expName}</span></td>
                  <td style="font-size:0.78rem;white-space:nowrap;">${subjTxt} ${row.grade}</td>
                  <td><span class="badge-pill ${done ? 'badge-ready' : 'badge-dev'}">${done ? 'Hoàn thành' : 'Chưa làm'}</span></td>
                  <td><span class="badge-pill ${poeCls}">${poeTxt}</span></td>
                  <td style="font-size:0.79rem;min-width:180px;">${eqHtml || '<span style="color:var(--text-muted);">—</span>'}</td>
                </tr>`;
              }
              return `<tr>
                <td style="font-weight:700;color:var(--text-primary);min-width:165px;">${escapeHtml(row.lesson)}<br/><span style="font-weight:500;font-size:0.78rem;color:var(--text-secondary);">${expName}</span></td>
                <td style="white-space:nowrap;"><span class="badge-pill ${poeCls}">${poeTxt}</span></td>
                <td style="font-size:0.79rem;min-width:210px;">
                  ${rs.includeAnswers && done
                    ? `<div>${obsHtml}</div>${eqHtml ? `<div style="font-weight:700;color:var(--text-primary);margin-top:3px;">${eqHtml}</div>` : ''}`
                    : '<em style="color:var(--text-muted);">Để trống dòng kẻ tự ghi khi in A4.</em>'}
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>`;

  body.innerHTML = `
    <div class="rep-tabs" role="tablist">
      <button type="button" onclick="setReportTab('worksheet')" class="rep-tab-btn ${!isScoreTab ? 'is-active' : ''}">📝 Phiếu học tập (In A4)</button>
      <button type="button" onclick="setReportTab('score')" class="rep-tab-btn ${isScoreTab ? 'is-active' : ''}">📊 Bảng điểm (Xuất Excel)</button>
    </div>

    <div class="glass-card rep-profile-card">
      <input type="text" value="${escapeHtml(app.telemetry.studentName)}" oninput="updateStudentProfileField('name', this.value)" placeholder="Họ và tên học sinh..." class="lab-text-input" />
      <input type="text" value="${escapeHtml(app.telemetry.studentClass)}" oninput="updateStudentProfileField('class', this.value)" placeholder="Lớp / Trường (vd: 9A1 - TH&THCS Sìn Hồ)" class="lab-text-input" />
      <div class="rep-rating-pill">
        <div class="rep-rating-lbl">Xếp loại câu hỏi</div>
        <div class="rep-rating-val">${rating.label} · ${rating.scoreText}</div>
      </div>
    </div>

    <div class="metric-grid-4">
      <div class="glass-card metric-tile">
        <span class="metric-lbl">Thí nghiệm đã làm</span>
        <span class="metric-val" style="color:var(--accent);">${m.expDone} / ${m.expTotal}</span>
      </div>
      <div class="glass-card metric-tile">
        <span class="metric-lbl">Dự đoán đúng</span>
        <span class="metric-val" style="color:var(--emerald);">${m.poeCorrect} / ${m.poeTotal || 0}</span>
      </div>
      <div class="glass-card metric-tile">
        <span class="metric-lbl">Điểm câu hỏi</span>
        <span class="metric-val" style="color:var(--indigo-text);">${m.quizTotal > 0 ? `${m.quizEarned} / ${m.quizTotal}` : '0 / 0'}</span>
      </div>
      <div class="glass-card metric-tile">
        <span class="metric-lbl">Thời gian · An toàn</span>
        <span class="metric-val" style="font-size:1.02rem;">${m.durationText} · ${m.achCount}/${m.achTotal}</span>
      </div>
    </div>

    <div class="rep-filter-bar">
      <div class="rep-filter-groups">
        <div class="rep-chip-group">
          <button type="button" onclick="setReportScope('done')" class="rep-chip ${rs.scope === 'done' ? 'is-active' : ''}">Đã làm</button>
          <button type="button" onclick="setReportScope('current')" class="rep-chip ${rs.scope === 'current' ? 'is-active' : ''}">Bài hiện tại</button>
          <button type="button" onclick="setReportScope('all')" class="rep-chip ${rs.scope === 'all' ? 'is-active' : ''}">Tất cả</button>
        </div>
        <select onchange="setReportSubject(this.value)" class="rep-select" ${rs.scope === 'current' ? 'disabled' : ''} aria-label="Lọc phân môn">
          <option value="all" ${rs.subject === 'all' ? 'selected' : ''}>Mọi phân môn</option>
          <option value="chem" ${rs.subject === 'chem' ? 'selected' : ''}>Hóa học</option>
          <option value="phys" ${rs.subject === 'phys' ? 'selected' : ''}>Vật lí</option>
        </select>
        <select onchange="setReportGrade(this.value)" class="rep-select" ${rs.scope === 'current' ? 'disabled' : ''} aria-label="Lọc khối lớp">
          <option value="all" ${String(rs.grade) === 'all' ? 'selected' : ''}>Mọi lớp</option>
          <option value="6" ${String(rs.grade) === '6' ? 'selected' : ''}>Lớp 6</option>
          <option value="7" ${String(rs.grade) === '7' ? 'selected' : ''}>Lớp 7</option>
          <option value="8" ${String(rs.grade) === '8' ? 'selected' : ''}>Lớp 8</option>
          <option value="9" ${String(rs.grade) === '9' ? 'selected' : ''}>Lớp 9</option>
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        ${!isScoreTab ? `
          <label class="rep-toggle-row">
            <input type="checkbox" ${rs.includeAnswers ? 'checked' : ''} onchange="toggleReportIncludeAnswers(this.checked)" />
            <span>Điền sẵn kết quả</span>
          </label>` : ''}
        <span class="badge-pill badge-sky">${rows.length} thí nghiệm</span>
      </div>
    </div>

    ${tableHtml}

    <div class="rep-actions-bar">
      <span style="font-size:0.76rem;color:var(--text-muted);">
        ${isScoreTab ? 'Xuất tệp Excel (.xls) hoặc CSV đầy đủ tiếng Việt.' : 'Khổ A4 dọc tự căn lề, không ngắt ngang bảng.'}
      </span>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${isScoreTab
          ? `<button type="button" onclick="exportTelemetryCSV()" class="secondary-cta btn-press" style="padding:9px 14px;font-size:0.82rem;">Xuất CSV</button>
             <button type="button" onclick="exportReportExcel()" class="primary-cta btn-press" style="padding:9px 18px;font-size:0.84rem;">Xuất Excel (.xls)</button>`
          : `<button type="button" onclick="exportReportExcel()" class="secondary-cta btn-press" style="padding:9px 14px;font-size:0.82rem;">Xuất Excel (.xls)</button>
             <button type="button" onclick="printLabReport()" class="primary-cta btn-press" style="padding:9px 18px;font-size:0.84rem;">In phiếu (A4)</button>`}
      </div>
    </div>`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function printLabReport() {
  LabAudio.playGlassClick();
  const sheet = document.getElementById('printWorksheet');
  if (!sheet) return;
  const rs = app.reportState;
  const m = getTelemetryMetrics();
  const rating = getReportRating(m);
  const rows = getFilteredReportRows();
  const nowStr = new Date().toLocaleDateString('vi-VN');
  const sName = escapeHtml(app.telemetry.studentName || '......................................................');
  const sClass = escapeHtml(app.telemetry.studentClass || '............................');
  const isScore = rs.tab === 'score';
  const scopeLabel = rs.scope === 'current' ? 'Bài hiện tại' : (rs.scope === 'done' ? 'Thí nghiệm đã làm' : 'Theo bộ lọc');

  sheet.innerHTML = `
    <div class="pw-header">
      <div>
        <div style="font-size:9pt;font-weight:700;text-transform:uppercase;color:#334155;">PHÒNG THÍ NGHIỆM KHTN THCS (SÌN HỒ)</div>
        <div style="font-size:14.5pt;font-weight:800;margin-top:2px;color:#0f172a;">${isScore ? 'BẢNG ĐIỂM THỰC HÀNH THÍ NGHIỆM' : 'PHIẾU HỌC TẬP THỰC HÀNH'}</div>
        <div style="font-size:8.8pt;color:#475569;margin-top:2px;">Phạm vi: ${scopeLabel} · Bộ sách Kết nối tri thức</div>
      </div>
      <div style="text-align:right;font-size:9pt;white-space:nowrap;">
        <div><strong>Ngày xuất:</strong> ${nowStr}</div>
        <div><strong>Thời lượng:</strong> ${m.durationText}</div>
        <div><strong>Xếp loại:</strong> ${rating.label}</div>
      </div>
    </div>

    <div class="pw-meta-box">
      <div><strong>Họ và tên:</strong> ${sName}</div>
      <div><strong>Lớp / Trường:</strong> ${sClass}</div>
    </div>

    <div class="pw-kpi-strip">
      <div class="pw-kpi-item"><div class="pw-kpi-lbl">Thí nghiệm</div><div class="pw-kpi-val">${m.expDone}/${m.expTotal}</div></div>
      <div class="pw-kpi-item"><div class="pw-kpi-lbl">Dự đoán</div><div class="pw-kpi-val">${m.poeCorrect}/${m.poeTotal}</div></div>
      <div class="pw-kpi-item"><div class="pw-kpi-lbl">Điểm câu hỏi</div><div class="pw-kpi-val">${m.quizEarned}/${m.quizTotal}</div></div>
      <div class="pw-kpi-item"><div class="pw-kpi-lbl">Mẹo an toàn</div><div class="pw-kpi-val">${m.achCount}/${m.achTotal}</div></div>
    </div>

    <table class="pw-table">
      <thead>
        ${isScore
          ? `<tr>
              <th style="width:6%;text-align:center;">STT</th>
              <th style="width:28%;">Bài &amp; Thí nghiệm</th>
              <th style="width:14%;">Trạng thái</th>
              <th style="width:14%;">Dự đoán</th>
              <th style="width:38%;">Kết luận trọng tâm</th>
            </tr>`
          : `<tr>
              <th style="width:6%;text-align:center;">STT</th>
              <th style="width:26%;">Bài &amp; Thí nghiệm</th>
              <th style="width:14%;">Dự đoán</th>
              <th style="width:54%;">${rs.includeAnswers ? 'Hiện tượng &amp; Kết luận' : 'Ghi chép của học sinh'}</th>
            </tr>`}
      </thead>
      <tbody>
        ${rows.map((row, idx) => {
          const done = isExpDoneById(row.lessonId, row.expId);
          const poe = app.telemetry.poe[row.poeKey];
          const poeTxt = poe ? (poe.correct ? 'Đoán đúng' : 'Đã xem lại') : '—';
          if (isScore) {
            return `<tr>
              <td style="text-align:center;">${idx + 1}</td>
              <td><strong>${escapeHtml(row.lesson)}</strong><br/>${escapeHtml(row.name)}</td>
              <td class="${done ? 'pw-status-ok' : 'pw-status-pending'}">${done ? 'Hoàn thành' : 'Chưa làm'}</td>
              <td>${poeTxt}</td>
              <td>${escapeHtml(row.eq || '—')}</td>
            </tr>`;
          }
          const linesHtml = '<div class="pw-write-line"></div><div class="pw-write-line"></div><div class="pw-write-line"></div>';
          return `<tr>
            <td style="text-align:center;">${idx + 1}</td>
            <td><strong>${escapeHtml(row.lesson)}</strong><br/>${escapeHtml(row.name)}</td>
            <td>${poeTxt}</td>
            <td>${rs.includeAnswers && done ? `<div>${escapeHtml(row.obs)}</div>${row.eq ? `<div style="margin-top:3px;"><strong>Kết luận:</strong> ${escapeHtml(row.eq)}</div>` : ''}` : linesHtml}</td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>

    <div class="pw-sign-row">
      <div class="pw-comment-box">
        <strong>Nhận xét của Giáo viên:</strong>
        <div class="pw-write-line" style="margin-top:8px;"></div>
        <div class="pw-write-line"></div>
      </div>
      <div class="pw-sign-box">
        <div><strong>Học sinh thực hành</strong></div>
        <div style="font-size:8.6pt;font-style:italic;color:#475569;">(Ký và ghi rõ họ tên)</div>
      </div>
    </div>`;

  window.print();
}

function exportReportExcel() {
  LabAudio.playGlassClick();
  const m = getTelemetryMetrics();
  const rating = getReportRating(m);
  const rows = getFilteredReportRows();
  const nowStr = new Date().toLocaleDateString('vi-VN');
  const sName = escapeHtml(app.telemetry.studentName || 'Không ghi tên');
  const sClass = escapeHtml(app.telemetry.studentClass || 'Không ghi lớp');

  const html = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8" />
<style>
  body { font-family: Arial, sans-serif; font-size: 11pt; }
  table { border-collapse: collapse; width: 100%; }
  th, td { border: 1px solid #94a3b8; padding: 6px 8px; vertical-align: middle; }
  .banner { background: #0284c7; color: #ffffff; font-size: 14pt; font-weight: bold; text-align: center; height: 34px; }
  .sub { background: #e0f2fe; color: #0c4a6e; font-size: 10pt; text-align: center; }
  .lbl { background: #f1f5f9; font-weight: bold; color: #0f172a; }
  .hdr { background: #1e293b; color: #ffffff; font-weight: bold; text-align: center; }
  .ok { background: #dcfce7; color: #065f46; font-weight: bold; text-align: center; }
  .no { background: #f8fafc; color: #64748b; text-align: center; }
  .zebra { background: #f8fafc; }
</style>
</head>
<body>
<table>
  <tr><td colspan="6" class="banner">BẢNG ĐIỂM THỰC HÀNH KHTN 6–9 (KẾT NỐI TRI THỨC)</td></tr>
  <tr><td colspan="6" class="sub">Ngày xuất: ${nowStr} &nbsp;|&nbsp; Trường TH&amp;THCS Sìn Hồ</td></tr>
  <tr><td class="lbl">Họ và tên</td><td colspan="2">${sName}</td><td class="lbl">Lớp / Trường</td><td colspan="2">${sClass}</td></tr>
  <tr><td class="lbl">Thí nghiệm</td><td>${m.expDone}/${m.expTotal}</td><td class="lbl">Dự đoán đúng</td><td>${m.poeCorrect}/${m.poeTotal}</td><td class="lbl">Điểm câu hỏi</td><td>${m.quizEarned}/${m.quizTotal} (${rating.label})</td></tr>
  <tr><td class="lbl">Thời gian</td><td>${m.durationText}</td><td class="lbl">Mẹo an toàn</td><td>${m.achCount}/${m.achTotal}</td><td class="lbl">Làm lại / Cảnh báo</td><td>${app.telemetry.resetsCount || 0} / ${app.telemetry.safetyWarnings || 0}</td></tr>
  <tr><td colspan="6" style="border:none;height:10px;"></td></tr>
  <tr>
    <th class="hdr" style="width:45px;">STT</th>
    <th class="hdr" style="width:170px;">Bài học</th>
    <th class="hdr" style="width:210px;">Thí nghiệm</th>
    <th class="hdr" style="width:110px;">Trạng thái</th>
    <th class="hdr" style="width:120px;">Dự đoán</th>
    <th class="hdr" style="width:320px;">Kết luận / Công thức</th>
  </tr>
  ${rows.map((row, idx) => {
    const done = isExpDoneById(row.lessonId, row.expId);
    const poe = app.telemetry.poe[row.poeKey];
    const poeTxt = poe ? (poe.correct ? 'Đoán đúng' : 'Đã xem lại') : 'Chưa đoán';
    const cls = idx % 2 === 1 ? 'zebra' : '';
    return `<tr>
      <td class="${cls}" style="text-align:center;">${idx + 1}</td>
      <td class="${cls}">${escapeHtml(row.lesson)}</td>
      <td class="${cls}">${escapeHtml(row.name)}</td>
      <td class="${done ? 'ok' : 'no'}">${done ? 'Hoàn thành' : 'Chưa làm'}</td>
      <td class="${cls}" style="text-align:center;">${poeTxt}</td>
      <td class="${cls}">${escapeHtml(row.eq || '')}</td>
    </tr>`;
  }).join('')}
</table>
</body>
</html>`;

  const blob = new Blob(['\uFEFF' + html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BangDiem_KHTN_${new Date().toISOString().slice(0, 10)}.xls`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Đã xuất bảng điểm Excel (.xls)!', 'check');
}

function exportTelemetryCSV() {
  LabAudio.playGlassClick();
  const m = getTelemetryMetrics();
  const rating = getReportRating(m);
  const rows = getFilteredReportRows();
  const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

  const lines = [
    ['Chỉ số báo cáo thực hành', 'Giá trị'].map(csvEsc).join(','),
    ['Họ và tên học sinh', app.telemetry.studentName || 'Không ghi tên'].map(csvEsc).join(','),
    ['Lớp / Trường', app.telemetry.studentClass || 'Không ghi lớp'].map(csvEsc).join(','),
    ['Ngày xuất báo cáo', new Date().toLocaleDateString('vi-VN')].map(csvEsc).join(','),
    ['Thời gian thực hành', m.durationText].map(csvEsc).join(','),
    ['Số thí nghiệm hoàn thành', `${m.expDone}/${m.expTotal}`].map(csvEsc).join(','),
    ['Dự đoán chính xác', `${m.poeCorrect}/${m.poeTotal}`].map(csvEsc).join(','),
    ['Điểm câu hỏi (Xếp loại)', `${m.quizEarned}/${m.quizTotal} (${rating.label})`].map(csvEsc).join(','),
    ['Mẹo an toàn đã biết', `${m.achCount}/${m.achTotal}`].map(csvEsc).join(','),
    ['Số cảnh báo an toàn', app.telemetry.safetyWarnings || 0].map(csvEsc).join(','),
    ['Số lượt làm lại', app.telemetry.resetsCount || 0].map(csvEsc).join(','),
    '',
    ['STT', 'Bài học', 'Thí nghiệm', 'Trạng thái', 'Dự đoán', 'Kết luận / Công thức'].map(csvEsc).join(',')
  ];

  rows.forEach((row, idx) => {
    const done = isExpDoneById(row.lessonId, row.expId);
    const poe = app.telemetry.poe[row.poeKey];
    const poeTxt = poe ? (poe.correct ? 'Đoán đúng' : 'Đã xem lại') : 'Chưa đoán';
    lines.push([idx + 1, row.lesson, row.name, done ? 'Hoàn thành' : 'Chưa làm', poeTxt, row.eq].map(csvEsc).join(','));
  });

  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BangDiem_KHTN_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Đã tải xuống bảng điểm CSV!', 'check');
}

// =========================================================================
// 11. HELP MODE, VOICE GUIDE, FULLSCREEN & AUTO-DEMO
// =========================================================================
function syncHelpDockBtn() {
  const btn = getCachedEl('helpDockBtn');
  if (btn) {
    btn.classList.toggle('is-active', app.helpMode);
    btn.setAttribute('aria-pressed', app.helpMode ? 'true' : 'false');
  }
}

function toggleHelpMode(force) {
  LabAudio.playGlassClick();
  toggleChecklistPopover(false);
  toggleDockMoreMenu(false);
  const next = typeof force === 'boolean' ? force : !app.helpMode;
  app.helpMode = next;
  syncHelpDockBtn();
  if (next) {
    updateHintText(true);
    presentTopBanner('hintPill');
  } else {
    dismissTopBanner('hintPill');
    stopAutoDemo();
    stopSpeechGuide();
  }
}

function stopSpeechGuide() {
  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch (e) {}
}

function speakCurrentHint() {
  LabAudio.playGlassClick();
  if (!('speechSynthesis' in window)) {
    showToast('Trình duyệt chưa hỗ trợ đọc giọng nói.', 'warn');
    return;
  }
  const step = getActiveLabModule().getNextStep(app.activeExp, app.unlocked);
  const text = (step && step.text) ? step.text : (document.getElementById('hintText')?.textContent || '');
  if (!text) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'vi-VN';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
    showToast('Đang đọc hướng dẫn thực hành...', 'info');
  } catch (e) {}
}

function toggleFullscreenPresentation() {
  LabAudio.playGlassClick();
  if (!document.fullscreenElement) {
    const target = document.documentElement;
    if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {
        showToast('Trình duyệt không cho phép toàn màn hình trong khung này.', 'warn');
      });
    } else {
      showToast('Trình duyệt không hỗ trợ chế độ toàn màn hình.', 'warn');
    }
  } else if (document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

function updateFullscreenUI() {
  const isFull = !!document.fullscreenElement;
  const badge = document.getElementById('fullscreenMenuBadge');
  if (badge) {
    badge.textContent = isFull ? 'Đang bật' : 'Toàn màn hình';
  }
  scheduleResize();
}

function spawnCelebrationBurst(cx = VW * 0.5, cy = VH * 0.35, count = 26) {
  const palette = ['#34d399', '#38bdf8', '#fbbf24', '#f472b6', '#a78bfa'];
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const spd = 85 + Math.random() * 190;
    labHelpers.spawn({
      type: 'confetti',
      x: cx,
      y: cy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 90,
      size: 5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 10,
      color: palette[i % palette.length],
      life: 1.0,
      decay: 0.55 + Math.random() * 0.35
    });
  }
}

function triggerGuidanceGlow() {
  LabAudio.playGlassClick();
  if (app.activeWipLessonId) return;
  const step = getActiveLabModule().getNextStep(app.activeExp, app.unlocked);
  if (!step || !step.from) {
    showToast(step && step.text ? step.text : 'Hãy quan sát hiện tượng thí nghiệm!', 'info');
    return;
  }
  app.guidanceGlowUntil = performance.now() + 6000;
}

function updateHintText(force = false) {
  if (!app.helpMode) return;
  const step = getActiveLabModule().getNextStep(app.activeExp, app.unlocked);
  const steps = getActiveLabModule().getChecklist(app.activeExp);
  const doneCount = steps.filter(s => s.done).length;
  const isDone = doneCount >= steps.length;
  const badgeKey = `${app.activeLessonId}|${app.activeExp}|${doneCount}|${steps.length}`;
  if (force || badgeKey !== lastHintBadgeKey) {
    const stepAdvanced = !force && lastHintBadgeKey !== '' && badgeKey !== lastHintBadgeKey;
    lastHintBadgeKey = badgeKey;
    if (stepAdvanced) {
      app.guidanceGlowUntil = 0;
      if (app.stuckHint.shown) resetStuckHintTimer();
      const hp = getCachedEl('hintPill');
      if (hp && !hp.classList.contains('hidden')) {
        pulseAttention(hp, isDone ? 'check' : 'info');
      }
    }
    const badgeEl = getCachedEl('hintStepBadge');
    if (badgeEl) {
      badgeEl.textContent = isDone ? 'Hoàn thành' : `Bước ${doneCount + 1}/${steps.length}`;
      badgeEl.classList.toggle('badge-ready', isDone);
      badgeEl.classList.toggle('badge-sky', !isDone);
    }
  }
  if (!force && step.text === lastHintText) return;
  lastHintText = step.text;
  const el = getCachedEl('hintText');
  if (el) el.textContent = step.text;
  if (app.stuckHint.shown) {
    const stuckEl = document.getElementById('stuckHintText');
    if (stuckEl) stuckEl.textContent = step.text || '';
  }
}

function hideStuckHintBanner() {
  app.stuckHint.shown = false;
  if (TopNoticeManager.transientId === 'stuckHintBanner') {
    TopNoticeManager.dismiss('stuckHintBanner', true);
  } else {
    TopNoticeManager._hideImmediate('stuckHintBanner');
  }
}

function resetStuckHintTimer() {
  app.stuckHint.expKey = `${app.activeLessonId}|${app.activeExp}`;
  app.stuckHint.elapsed = 0;
  app.stuckHint.dismissed = false;
  hideStuckHintBanner();
}

function showStuckHintBanner() {
  if (app.stuckHint.dismissed || app.stuckHint.shown) return;
  if (app.activeWipLessonId || isCurrentExpCompleted() || app.autoDemo.active || LabMinigame.active) return;
  if (TopNoticeManager.dangerActive) return;
  app.stuckHint.shown = true;

  if (!app.helpMode) {
    app.helpMode = true;
    syncHelpDockBtn();
  }

  const textEl = document.getElementById('stuckHintText');
  const step = getActiveLabModule().getNextStep(app.activeExp, app.unlocked);
  const hintMsg = (step && step.text)
    ? step.text
    : 'Bấm "Xem làm mẫu" để xem hướng dẫn trực quan!';
  if (textEl) textEl.textContent = hintMsg;
  TopNoticeManager.showTransient('stuckHintBanner', 12000, 'anim-banner-in');
}

function dismissStuckHintBanner() {
  LabAudio.playGlassClick();
  app.stuckHint.dismissed = true;
  hideStuckHintBanner();
}

function launchAutoDemoFromStuckHint() {
  resetStuckHintTimer();
  startAutoDemo();
}

// Hidden Teacher / Judge Fast-Track Shortcut (Double-click Nhiệm vụ pill or Shift+K)
function teacherFastTrackCurrentExp(ev) {
  if (ev) {
    ev.stopPropagation();
    ev.preventDefault();
  }
  toggleChecklistPopover(false);
  stopAutoDemo();
  LabAudio.stopLoops();

  const map = {
    k6_oxy: { tn1: ['k6_oxyGlow'] },
    k6_dd: { tn1: ['k6_kmno4'] },
    k6_tach: { tn1: ['k6_evapSalt'] },
    k7_ion: { tn1: ['k7_ionicLed'] },
    k7_namcham: { tn1: ['k7_magnetFe'] },
    k7_hohap: { tn1: ['k7_seedCo2'] },
    k8_puhh: { tn1: ['k8_fes'] },
    k8_xuctac: { tn1: ['k8_mno2'] },
    k8_acidbase: { tn1: ['k8_indicator'] },
    bai18: { tn1: ['b18_naCl2'], tn2: ['b18_feCl2'] },
    bai19: { tn1: ['b19_water'], tn2: ['b19_acid'], tn3: ['b19_salt'] },
    bai23: { tn1: ['b23_waterMist', 'b23_co2Turbid'] },
    bai24: { tn1: ['b24_burn'], tn2: ['b24_bromine'] },
    bai26: { tn1: ['b26_blueFlame', 'b26_exothermic'], tn2: ['b26_naReaction', 'b26_h2Pop'] },
    bai27: { t1: ['b27_litmus'], t2: ['b27_mg'], t3: ['b27_cuo'], t4: ['b27_naoh'], t5: ['b27_caco3'], t6: ['b27_ester'] },
    bai29: { t1: ['b29_tollens', 'b29_silver'], t2: ['b29_compare'] },
    bai30: { tn1: ['b30_iodine'], tn2: ['b30_hydrolysis'] },
    bai31: { tn1: ['b31_protein'] },
    vl7_b18: { tn1: ['vl7_b18_compass'] },
    vl7_b19: { tn1: ['vl7_b19_oersted'], tn2: ['vl7_b19_spectrum'], tn3: ['vl7_b19_lines'] },
    vl8_b22: { tn1: ['vl8_b22_circuit'] },
    vl8_b23: { tn1: ['vl8_b23_heat'], tn2: ['vl8_b23_led'], tn3: ['vl8_b23_chem'] },
    vl8_b24: { tn1: ['vl8_b24_current'], tn2: ['vl8_b24_voltage'] },
    vl9_b11: { tn1: ['vl9_b11_resistor'], tn2: ['vl9_b11_ohm'] },
    vl9_b12: { tn1: ['vl9_b12_series'], tn2: ['vl9_b12_parallel'] }
  };
  const keys = map[app.activeLessonId]?.[app.activeExp] || [`${app.activeLessonId}_${app.activeExp}`];
  keys.forEach(k => { app.unlocked[k] = true; });
  const qk = getActiveQuizKey();
  app.quiz.completed[qk] = true;
  app.quiz.notifiedReady[qk] = true;

  // Mark current run checklist steps done visually
  const mod = getActiveLabModule();
  const comboKey = `${app.activeLessonId}_${app.activeExp}`;
  if (app.activeLessonId === 'bai26' && mod[app.activeExp]?.run) {
    Object.keys(mod[app.activeExp].run).forEach(k => { mod[app.activeExp].run[k] = true; });
  } else if (mod.s?.[comboKey]?.run) {
    Object.keys(mod.s[comboKey].run).forEach(k => { mod.s[comboKey].run[k] = true; });
  } else if (mod.s?.[app.activeLessonId]?.run) {
    Object.keys(mod.s[app.activeLessonId].run).forEach(k => { mod.s[app.activeLessonId].run[k] = true; });
  } else if (mod.s?.[app.activeExp]?.run) {
    Object.keys(mod.s[app.activeExp].run).forEach(k => { mod.s[app.activeExp].run[k] = true; });
  } else if (mod.s?.run) {
    Object.keys(mod.s.run).forEach(k => { mod.s.run[k] = true; });
  }

  saveLearningProgress();
  resetStuckHintTimer();
  lastChecklistKey = '';
  renderTopChrome();
  renderSidebar();
  renderKnowledgeSheet();
  renderChecklist(true);
  updateQuizDockBadge();
  updateReportBadges();
  updateHintText(true);
  LabAudio.playQuizChime(true);
  showToast('⚡ Đường tắt Giáo viên: Đã mở khóa & hoàn thành nhanh thí nghiệm!', 'check');
}

function startAutoDemo() {
  if (app.autoDemo.active) { stopAutoDemo(); return; }
  if (isPoeRequiredNow()) {
    showToast('Em hãy dự đoán kết quả trước khi xem làm mẫu nhé.', 'warn');
    openPoeModal(true);
    return;
  }
  LabAudio.playGlassClick();
  resetStuckHintTimer();
  getActiveLabModule().init(app.activeExp);
  app.guidanceGlowUntil = 0;
  particles = [];
  TopNoticeManager.clearAll(true);
  lastChecklistKey = '';
  renderChecklist(true);

  app.helpMode = true;
  syncHelpDockBtn();
  TopNoticeManager.syncIdle();
  app.autoDemo = { active: true, phase: 0, t: 0 };
  document.getElementById('autoDemoBtn').innerHTML = `${SVG_ICONS.pause}<span>Dừng mẫu</span>`;
  updateHintText(true);
}

function stopAutoDemo() {
  app.autoDemo.active = false;
  const btn = document.getElementById('autoDemoBtn');
  if (btn) btn.innerHTML = `${SVG_ICONS.play}<span>Xem làm mẫu</span>`;
}

// =========================================================================
// 12. POINTER & TOUCH INTERACTIONS
// =========================================================================
const labHelpers = {
  hitBox(px, py, cx, cy, w, h) {
    return Math.abs(px - cx) <= w * 0.5 && Math.abs(py - cy) <= h * 0.5;
  },
  hitCircle(px, py, cx, cy, r) {
    const dx = px - cx, dy = py - cy;
    return dx * dx + dy * dy <= r * r;
  },
  spawn(pt) {
    if (particles.length >= MAX_PARTICLES) particles.shift();
    particles.push(pt);
  },
  spawnParticle(x, y, kind = 'bubble') {
    if (kind === 'spark') {
      this.spawn({
        type: 'spark', x, y,
        vx: (Math.random() - 0.5) * 95, vy: -35 - Math.random() * 85,
        size: 2.4 + Math.random() * 2.2, color: '#fde047',
        life: 0.45 + Math.random() * 0.25, decay: 1.5
      });
    } else if (kind === 'smoke') {
      this.spawn({
        type: 'smoke', x, y,
        vx: (Math.random() - 0.5) * 24, vy: -28 - Math.random() * 26,
        size: 8 + Math.random() * 8, color: 'rgba(203, 213, 225, 0.52)',
        life: 0.85, decay: 0.9
      });
    } else {
      this.spawn({
        type: 'bubble', x, y,
        vx: (Math.random() - 0.5) * 14, vy: -36 - Math.random() * 32,
        size: 2.5 + Math.random() * 2.4, color: 'rgba(226, 232, 240, 0.82)',
        life: 0.65, decay: 1.15, surfaceY: y - 75
      });
    }
  },
  unlock(key, msg) {
    return unlockDiscovery(key, msg);
  },
  shake(v) { app.shake = Math.max(app.shake, v); },
  canEaster() { return app.easterCooldown <= 0; },
  setEasterCooldown(sec) { app.easterCooldown = sec; },
  cancelDrag() {
    app.drag.target = null;
    if (typeof LabARCamera !== 'undefined' && LabARCamera.hand.grabTarget) LabARCamera.clearGrab();
  },
  showToast,
  showEasterBanner,
  presentTopBanner,
  dismissTopBanner,
  unlockDiscovery,
  unlockEasterEgg,
  recordSafetyWarn,
  triggerCriticalIncident,
  stopAutoDemo,
  updateBottlePour(cfg) {
    const b = cfg.bottle;
    const dt = cfg.dt || 0.016;
    const sp = cfg.spill;
    const spoutLen = cfg.spoutLen || 74;
    const movedAway = Math.hypot(b.x - b.hx, b.y - b.hy) > 105;
    if (!cfg.overTarget && cfg.isDragging && b.capOpen && movedAway && b.y > 280) {
      b._offTargetDwell = (b._offTargetDwell || 0) + dt;
    } else {
      b._offTargetDwell = 0;
    }
    const overBench = !cfg.overTarget && cfg.isDragging && b.capOpen && movedAway && (b.y > 386 || b._offTargetDwell >= 0.26);

    if ((cfg.overTarget || overBench) && b.capOpen) {
      if (cfg.overTarget) {
        if (!b.pourDir) b.pourDir = b.x <= cfg.targetX ? 1 : -1;
        if (b.x < cfg.targetX - 16) b.pourDir = 1;
        else if (b.x > cfg.targetX + 16) b.pourDir = -1;
      } else {
        b.pourDir = b.pourDir || (b.x <= cfg.targetX ? 1 : -1);
      }
      b.angle = damp(b.angle || 0, b.pourDir * 0.92, 5.4, dt);
      b.pouring = Math.abs(b.angle) > 0.56;
    } else {
      b.angle = damp(b.angle || 0, 0, 5.8, dt);
      b.pouring = false;
      if (Math.abs(b.angle) < 0.08 && Math.abs(b.x - cfg.targetX) > 16) {
        b.pourDir = b.x <= cfg.targetX ? 1 : -1;
      }
    }

    b._pourStream = null;
    if (!b.pouring) return false;

    const sx = b.x + Math.sin(b.angle) * spoutLen;
    const sy = b.y - Math.cos(b.angle) * spoutLen;

    if (cfg.overTarget && !cfg.isFull) {
      if (cfg.onPour) cfg.onPour(sx, sy);
      const tx = cfg.streamTx !== undefined ? cfg.streamTx : (cfg.targetX + Math.max(-8, Math.min(8, (sx - cfg.targetX) * 0.2)));
      const ty = cfg.streamTy !== undefined ? cfg.streamTy : cfg.targetY;
      b._pourStream = { sx, sy, tx, ty, color: cfg.streamColor || 'rgba(186,230,253,0.74)', width: cfg.streamWidth || 3.8 };
      if (Math.random() < 0.42) {
        this.spawn({
          type: 'drop', x: tx + (Math.random() - 0.5) * 3, y: ty,
          vx: (Math.random() - 0.5) * 16, vy: -14 - Math.random() * 14,
          size: 2.2, color: cfg.dropColor || 'rgba(186,230,253,0.9)',
          life: 0.34, decay: 2.6, targetY: ty + 4
        });
      }
      return true;
    }

    if (sp && (overBench || (cfg.overTarget && cfg.isFull))) {
      const targetSpillX = overBench
        ? Math.max(105, Math.min(895, sx))
        : Math.max(105, Math.min(895, cfg.targetX + (b.pourDir || 1) * 26));
      sp.active = true;
      sp.y = sp.y || 486;
      sp.x = sp.x ? damp(sp.x, targetSpillX, 5.8, dt) : targetSpillX;
      sp.ml = Math.min(1.5, (sp.ml || 0) + dt * (overBench ? 0.46 : 0.34));
      if (cfg.spillColor) sp.color = cfg.spillColor;
      if (cfg.spillEdgeColor) sp.edgeColor = cfg.spillEdgeColor;
      b._pourStream = { sx, sy, tx: sp.x, ty: sp.y, color: cfg.streamColor || 'rgba(186,230,253,0.68)', width: cfg.streamWidth || 3.6 };
      if (Math.random() < 0.45) {
        this.spawn({
          type: 'drop', x: sp.x + (Math.random() - 0.5) * 6, y: sp.y - 6,
          vx: (Math.random() - 0.5) * 20, vy: -14 - Math.random() * 12,
          size: 2.3, color: cfg.dropColor || 'rgba(186,230,253,0.9)',
          life: 0.32, decay: 2.6, targetY: sp.y + 2
        });
      }
      if (!sp.warned && sp.ml >= 0.22) {
        sp.warned = true;
        this.recordSafetyWarn();
        this.showEasterBanner(
          cfg.spillTitle || 'Đổ hóa chất ra mặt bàn!',
          cfg.spillDesc || 'Hãy nhấc chai lên cao qua miệng dụng cụ rồi mới đưa vào rót để không làm vương hóa chất ra bàn thí nghiệm!'
        );
        if (cfg.easterEgg) this.unlockEasterEgg(cfg.easterEgg);
      }
      return true;
    }
    return false;
  },
  get unlocked() { return app.unlocked; },
  get minigameEnabled() { return app.minigameEnabled; }
};

function getExpIntroData(lessonId, expId) {
  const key = `${lessonId}_${expId}`;
  const meta = CURRICULUM.labLessons.find(l => l.id === lessonId);
  const exp = (meta?.experiments || []).find(e => e.id === expId);
  const custom = (typeof EXP_INTRO_BANK !== 'undefined' && EXP_INTRO_BANK[key]) || null;
  if (custom) {
    return {
      title: meta ? `${meta.code}: ${meta.title}` : 'Mục tiêu thí nghiệm',
      subtitle: exp ? exp.shortLabel : '',
      goal: custom.goal,
      doing: custom.doing,
      outcome: custom.outcome
    };
  }
  const poe = exp?.poeKey && POE_BANK[exp.poeKey] ? POE_BANK[exp.poeKey] : null;
  const quiz = exp?.quizKey && QUIZ_BANK[exp.quizKey] ? QUIZ_BANK[exp.quizKey] : null;
  return {
    title: meta ? `${meta.code}: ${meta.title}` : 'Mục tiêu thí nghiệm',
    subtitle: exp ? exp.shortLabel : '',
    goal: exp ? `Thực hành và quan sát trực quan: ${exp.fullLabel}.` : 'Quan sát hiện tượng khoa học trong thí nghiệm.',
    doing: poe ? poe.question : 'Kéo thả và chạm vào các dụng cụ trên bàn thí nghiệm theo từng bước hướng dẫn.',
    outcome: quiz?.conclusion || poe?.observation || 'Rút ra hiện tượng và kiến thức trọng tâm của bài học.'
  };
}

function openExpIntroModal(force = false) {
  const key = `${app.activeLessonId}_${app.activeExp}`;
  if (!force && app.introShown[key]) return;
  app.introShown[key] = true;

  toggleSidebar(false);
  toggleDockMoreMenu(false);
  toggleChecklistPopover(false);

  const data = getExpIntroData(app.activeLessonId, app.activeExp);
  const titleEl = document.getElementById('expIntroTitle');
  const subEl = document.getElementById('expIntroSubtitle');
  const body = document.getElementById('expIntroBody');
  if (titleEl) titleEl.textContent = data.title;
  if (subEl) subEl.textContent = data.subtitle || 'Nắm rõ mục tiêu trước khi bắt đầu thao tác';
  const mustPredict = isPoeRequiredNow();
  if (body) {
    body.innerHTML = `
      <div class="glass-card intro-card intro-goal" style="--i:0;padding:15px 16px;">
        <div style="font-size:0.76rem;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;color:var(--accent);margin-bottom:5px;">🎯 1 · Mục tiêu thí nghiệm</div>
        <div class="intro-goal-text" style="color:var(--text-primary);">${data.goal}</div>
      </div>
      <div class="glass-card intro-card" style="--i:1;padding:13px 15px;border-left:3.5px solid var(--amber);">
        <div style="font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--amber);margin-bottom:4px;">2 · Thí nghiệm đang làm gì?</div>
        <div style="font-size:0.9rem;line-height:1.5;color:var(--text-primary);">${data.doing}</div>
      </div>
      <div class="glass-card intro-card" style="--i:2;padding:13px 15px;border-left:3.5px solid var(--emerald);">
        <div style="font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--emerald);margin-bottom:4px;">3 · Hướng tới điều gì?</div>
        <div style="font-size:0.9rem;line-height:1.5;color:var(--text-primary);">${data.outcome}</div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;margin-top:4px;">
        ${mustPredict ? `
          <button onclick="closeExpIntroModal(true)" class="primary-cta btn-press" style="padding:10px 20px;font-size:0.86rem;">
            <span>Tiếp tục: Dự đoán kết quả</span>
          </button>
        ` : `
          <button onclick="closeExpIntroModal(); openPoeModal();" class="secondary-cta btn-press" style="padding:10px 16px;font-size:0.86rem;">
            Xem lại dự đoán
          </button>
          <button onclick="closeExpIntroModal()" class="primary-cta btn-press" style="padding:10px 20px;font-size:0.86rem;">
            Bắt đầu thực hành
          </button>
        `}
      </div>`;
  }
  presentModal('expIntroBackdrop', 'expIntroModal');
}

function closeExpIntroModal(chainToPoe = false) {
  const shouldOpenPoe = chainToPoe || isPoeRequiredNow();
  dismissModal('expIntroBackdrop', 'expIntroModal', () => {
    if (shouldOpenPoe && isPoeRequiredNow() && !app.activeWipLessonId && !document.getElementById('leftSidebar')?.classList.contains('open')) {
      openPoeModal(true);
    } else if (app.helpMode) {
      // Cue where the goal can be re-opened later
      pulseAttention(getCachedEl('expIntroBtn'), 'info');
    }
  });
}

function maybeShowExpIntro() {
  if (app.activeWipLessonId) return;
  if (document.getElementById('leftSidebar')?.classList.contains('open')) return;
  if (isAnyBlockingModalOpen()) return;
  openExpIntroModal(false);
}

function syncStartMenuThemeLabel() {
  const lbl = document.getElementById('startThemeLabel');
  if (lbl) lbl.textContent = app.theme === 'dark' ? 'Giao diện tối' : 'Giao diện sáng';
}

function toggleStartMenuTheme() {
  setThemeMode(app.theme === 'dark' ? 'light' : 'dark');
  syncStartMenuThemeLabel();
}

let startMenuLeaving = false;
function startLabFromMenu(action = 'continue') {
  const overlay = document.getElementById('startMenuOverlay');
  if (!overlay || overlay.classList.contains('hidden') || startMenuLeaving) return;
  startMenuLeaving = true;
  LabAudio.init();
  LabAudio.playGlassClick();
  if (BGM_FEATURE_ENABLED && LabAudio.bgmEnabled) LabAudio.ensureBgmStarted();

  if (action === 'chem' || action === 'phys') {
    if (app.activeSubject !== action) selectSubject(action);
  }

  document.body.classList.remove('start-menu-active');
  overlay.classList.add('is-leaving');

  setTimeout(() => {
    overlay.classList.add('hidden');
    overlay.classList.remove('is-leaving');
    startMenuLeaving = false;
    scheduleResize();
    if (action === 'browse') {
      toggleSidebar(true);
    } else {
      setTimeout(() => maybeShowExpIntro(), 140);
    }
  }, 520);
}

function isAnyBlockingModalOpen() {
  const isVisible = (id) => {
    const el = getCachedEl(id);
    return !!(el && !el.classList.contains('hidden'));
  };
  return (
    app.quiz.open ||
    app.incidentLocked ||
    LabMinigame.active ||
    isVisible('startMenuOverlay') ||
    isVisible('expIntroModal') ||
    isVisible('poeModal') ||
    isVisible('periodicModal') ||
    isVisible('reportModal') ||
    isVisible('musicModal') ||
    isVisible('arGuideModal') ||
    isVisible('settingsModal') ||
    isVisible('knowledgePage') ||
    !!getCachedEl('achievementSheet')?.classList.contains('open')
  );
}

function isBlockedByStrictGuidedMode(p, pad = 1.0) {
  if (!app.strictGuidedMode) return false;
  const mod = getActiveLabModule();
  const step = mod.getNextStep(app.activeExp, app.unlocked);
  if (!step || !step.from) return false;
  const isCapStep = step.text.toLowerCase().includes('nắp');
  const baseRadius = step.allowRadius || (isCapStep ? 46 : 135);
  const allowRadius = baseRadius * pad;
  const dist = Math.hypot(p.x - step.from.x, p.y - step.from.y);
  if (dist <= allowRadius) return false;
  const hov = mod.onHover(app.activeExp, p, labHelpers);
  const isClosingCap = hov && hov.text && hov.text.includes('Chạm đậy');
  if (hov && hov.grab && !isClosingCap) {
    LabAudio.playLockBump();
    if (!app.helpMode) {
      app.helpMode = true;
      syncHelpDockBtn();
      presentTopBanner('hintPill');
    }
    updateHintText(true);
    const hp = getCachedEl('hintPill');
    if (hp) {
      hp.classList.remove('anim-banner-in', 'anim-shake');
      void hp.offsetWidth;
      hp.classList.add('anim-shake');
    }
    showToast('Hãy làm theo bước hiện tại: ' + step.text, 'warn');
    return true;
  }
  return false;
}

function onPointerDown(e) {
  if (isAnyBlockingModalOpen()) return;
  if (isPoeRequiredNow()) {
    showToast('Em hãy chọn một dự đoán trước khi bắt đầu thực hành nhé.', 'warn');
    openPoeModal(true);
    return;
  }
  LabAudio.init();
  const isTouch = e.pointerType === 'touch';
  const pad = isTouch ? 1.48 : 1.0;
  const p = screenToVirtual(e.clientX, e.clientY);

  app.drag = { target: null, offX: 0, offY: 0, startX: p.x, startY: p.y, moved: false, isTouch };
  if (typeof LabARCamera !== 'undefined' && LabARCamera.hand.grabTarget) LabARCamera.clearGrab();
  if (app.autoDemo.active) stopAutoDemo();

  // Enforce step-by-step guided order when Strict Guided Mode is active
  if (isBlockedByStrictGuidedMode(p, pad)) return;

  const res = getActiveLabModule().onPointerDown(app.activeExp, p, pad, labHelpers);
  if (res && res.target && res.obj) {
    const isSyntheticObj = Number.isFinite(res.obj.x) && Number.isFinite(res.obj.y) &&
      Math.abs(res.obj.x - p.x) < 0.001 && Math.abs(res.obj.y - p.y) < 0.001;
    app.drag.target = res.target;
    app.drag.offX = Number.isFinite(res.obj.x) ? res.obj.x - p.x : 0;
    app.drag.offY = (Number.isFinite(res.obj.y) ? res.obj.y - p.y : 0) - (isTouch && !isSyntheticObj && !res.noTouchLift ? 18 : 0);
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    canvas.style.cursor = 'grabbing';
  }
  renderChecklist();
  updateHintText();
}

function onPointerMove(e) {
  if (isAnyBlockingModalOpen()) return;
  const p = screenToVirtual(e.clientX, e.clientY);

  if (app.drag.target) {
    if (Math.hypot(p.x - app.drag.startX, p.y - app.drag.startY) > (app.drag.isTouch ? 10 : 6)) {
      app.drag.moved = true;
    }
    const nx = Math.max(45, Math.min(VW - 45, p.x + app.drag.offX));
    const ny = Math.max(62, Math.min(VH - 45, p.y + app.drag.offY));
    getActiveLabModule().onDragMove(app.drag.target, nx, ny);
    app.hoverLabel = null;
    return;
  }

  if (e.pointerType === 'touch') {
    app.hoverLabel = null;
    return;
  }
  const hov = getActiveLabModule().onHover(app.activeExp, p, labHelpers);
  app.hoverLabel = hov;
  canvas.style.cursor = hov && hov.grab ? 'grab' : 'default';
}

function onPointerUp(e) {
  const t = app.drag.target;
  if (!t) return;
  getActiveLabModule().onPointerUp(t, app.drag.moved, labHelpers);
  app.drag.target = null;
  canvas.style.cursor = 'default';
  try { if (e && e.pointerId != null) canvas.releasePointerCapture(e.pointerId); } catch (err) {}
  renderChecklist();
  updateHintText();
}

// =========================================================================
// 13. MAIN SIMULATION & RENDER LOOP (LOCKED 60/120FPS)
// =========================================================================
function updateParticles(dt, nowMs) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.life -= pt.decay * dt;
    if (pt.type === 'drop') {
      pt.vy += 320 * dt;
      if (pt.y >= pt.targetY) pt.life = 0;
    } else if (pt.type === 'bubble') {
      pt.x += Math.sin(nowMs * 0.01 + i) * 0.25;
      if (pt.y <= pt.surfaceY) pt.life = 0;
    } else if (pt.type === 'aroma') {
      pt.x += Math.sin(nowMs * 0.006 + i) * 0.35;
      pt.size += dt * 4.5;
    } else if (pt.type === 'confetti') {
      pt.vy += 260 * dt;
      pt.vx *= Math.max(0, 1 - 1.2 * dt);
      pt.rot += (pt.vrot || 6) * dt;
    } else if (pt.type === 'glassShard') {
      pt.vy += 400 * dt;
      pt.rot += (pt.vrot || 5) * dt;
    }
    if (pt.life <= 0) particles.splice(i, 1);
  }
}

let lastTime = performance.now();
function mainLoop(now) {
  try {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;

  if (document.hidden) {
    requestAnimationFrame(mainLoop);
    return;
  }

  const startOverlayEl = getCachedEl('startMenuOverlay');
  const startOpen = !!(startOverlayEl && !startOverlayEl.classList.contains('hidden'));
  const knowledgePageEl = getCachedEl('knowledgePage');
  const knowledgeOpen = !!(knowledgePageEl && !knowledgePageEl.classList.contains('hidden'));

  if (!startOpen && !knowledgeOpen && !app.activeWipLessonId) {
    app.timeAccum += dt;
    if (app.timeAccum >= 20) {
      app.telemetry.activeSeconds = (app.telemetry.activeSeconds || 0) + Math.floor(app.timeAccum);
      app.timeAccum %= 1;
      saveLearningProgress();
    }
  }

  if (app.shake > 0) app.shake = Math.max(0, app.shake - dt * 1.4);
  if (app.easterCooldown > 0) app.easterCooldown = Math.max(0, app.easterCooldown - dt);

  if (app.inputMode === 'ar' && typeof LabARCamera !== 'undefined') {
    LabARCamera.tickRender(dt, now);
  }

  // Skip hidden canvas simulation & drawing while Knowledge Studio or Blueprint view hides stage
  if (knowledgeOpen || app.activeWipLessonId) {
    requestAnimationFrame(mainLoop);
    return;
  }

  // Draw a single static frame behind Start Menu instead of burning 60-120fps under backdrop blur
  if (startOpen) {
    if (!startMenuStaticDrawn) {
      startMenuStaticDrawn = true;
      const mod = getActiveLabModule();
      ctx.clearRect(0, 0, view.w, view.h);
      const isDark = app.theme === 'dark';
      ctx.save();
      ctx.translate(view.ox, view.oy);
      ctx.scale(view.scale, view.scale);
      drawLabBench(ctx, isDark);
      mod.draw(ctx, app.activeExp, null, isDark, now);
      ctx.restore();
    }
    requestAnimationFrame(mainLoop);
    return;
  }
  startMenuStaticDrawn = false;

  const mod = getActiveLabModule();
  if (LabMinigame.active) {
    LabMinigame.update(dt);
  } else if (app.autoDemo.active) {
    const demoDt = dt * 0.55;
    app.autoDemo.t += demoDt;
    mod.updateAutoDemo(app.activeExp, app.autoDemo, demoDt, labHelpers);
    mod.update(app.activeExp, demoDt, app.drag.target, app.autoDemo.active, labHelpers);
  } else {
    mod.update(app.activeExp, dt, app.drag.target, app.autoDemo.active, labHelpers);
  }
  updateParticles(dt, now);

  if (app.checklistOpen) renderChecklist();
  if (app.helpMode) updateHintText();

  const curExpKey = `${app.activeLessonId}|${app.activeExp}`;
  const expCompleted = isCurrentExpCompleted();
  if (app.stuckHint.expKey !== curExpKey) {
    resetStuckHintTimer();
  }
  if (expCompleted) {
    if (app.stuckHint.shown || app.stuckHint.elapsed > 0) resetStuckHintTimer();
  } else if (LabMinigame.active || app.autoDemo.active) {
    if (app.stuckHint.shown) hideStuckHintBanner();
  } else if (!startOpen && !knowledgeOpen && !app.activeWipLessonId && !isAnyBlockingModalOpen()) {
    app.stuckHint.elapsed += dt;
    if (app.stuckHint.elapsed >= 30 && !app.stuckHint.shown && !app.stuckHint.dismissed) {
      showStuckHintBanner();
    }
  }

  ctx.clearRect(0, 0, view.w, view.h);
  const isDark = app.theme === 'dark';
  const arBackdrop = app.inputMode === 'ar' && typeof LabARCamera !== 'undefined' && LabARCamera.drawCameraBackdrop(ctx, view.w, view.h);

  ctx.save();
  ctx.translate(view.ox, view.oy);
  ctx.scale(view.scale, view.scale);
  if (app.shake > 0) {
    ctx.translate((Math.random() - 0.5) * 12 * app.shake, (Math.random() - 0.5) * 9 * app.shake);
  }

  if (arBackdrop) {
    ctx.save();
    ctx.globalAlpha = 0.72;
    drawLabBench(ctx, isDark);
    ctx.restore();
  } else {
    drawLabBench(ctx, isDark);
  }
  mod.draw(ctx, app.activeExp, app.drag.target, isDark, now);
  drawParticlesFast(ctx, particles);
  if (LabMinigame.active) {
    LabMinigame.drawScene(ctx, VW, VH, isDark, now);
  } else {
    const glowActive = !!(app.stuckHint?.shown && !expCompleted) || (now < (app.guidanceGlowUntil || 0));
    drawGuidanceOverlay(ctx, mod.getNextStep(app.activeExp, app.unlocked), now, glowActive);
    if (app.hoverLabel) drawTooltip(ctx, app.hoverLabel, isDark, VW);
  }

  ctx.restore();

  if (app.inputMode === 'ar' && typeof LabARCamera !== 'undefined') {
    LabARCamera.drawOverlay(ctx, view.w, view.h);
  }
  } catch (err) {
    console.error('[Phòng thí nghiệm ảo - lỗi vòng lặp]', err);
  }

  requestAnimationFrame(mainLoop);
}

// =========================================================================
// 14. BOOTSTRAP
// =========================================================================
function bootstrapApp() {
  if (isInitialized) return;
  isInitialized = true;
  try {
    canvas = document.getElementById('labCanvas');
    ctx = canvas.getContext('2d', { alpha: true });

    loadSettings();
    loadLearningProgress();
    initRenderCaches();
    LabAudio.onBgmChange = () => updateMiniPlayerUI();
    LabAudio.onBgmTime = (cur, dur) => syncMusicTimeUI(cur, dur);
    updateMiniPlayerUI();

    initAllLabModules();

    renderGradeSwitcher();
    renderTopChrome();
    renderSidebar();
    renderKnowledgeSheet();
    renderAchievementSheet();
    renderChecklist(true);
    updateQuizDockBadge();
    updatePoeTopPill();
    updateReportBadges();
    updateInputModeUI();
    updateHintText(true);
    const helpBtn = document.getElementById('helpDockBtn');
    if (helpBtn) {
      helpBtn.classList.toggle('is-active', app.helpMode);
      helpBtn.setAttribute('aria-pressed', app.helpMode ? 'true' : 'false');
    }
    resizeCanvas();

    document.getElementById('expSegmentedBar')?.addEventListener('scroll', updateExpScrollArrows, { passive: true });
    window.addEventListener('resize', scheduleResize, { passive: true });
    window.addEventListener('orientationchange', scheduleResize, { passive: true });
    document.addEventListener('fullscreenchange', updateFullscreenUI);

    const flushTelemetryNow = () => {
      let savedProgress = false;
      if (app.timeAccum >= 1) {
        app.telemetry.activeSeconds = (app.telemetry.activeSeconds || 0) + Math.floor(app.timeAccum);
        app.timeAccum %= 1;
        savedProgress = true;
      }
      if (saveProgressTimer) {
        clearTimeout(saveProgressTimer);
        saveProgressTimer = null;
        savedProgress = true;
      }
      if (savedProgress) saveLearningProgress();
      if (saveSettingsTimer) {
        clearTimeout(saveSettingsTimer);
        saveSettingsTimer = null;
        saveSettings();
      }
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) flushTelemetryNow();
    });
    window.addEventListener('pagehide', () => {
      flushTelemetryNow();
      if (typeof LabARCamera !== 'undefined' && (LabARCamera.active || LabARCamera.starting)) {
        LabARCamera.stop();
      }
    });

    let lastBgmRetryAt = 0;
    const unlockAudioNow = () => {
      if (!LabAudio.ctx || LabAudio.ctx.state !== 'running') LabAudio.init();
      const nowMs = Date.now();
      if (BGM_FEATURE_ENABLED && LabAudio.bgmEnabled && (!LabAudio.bgmAudio || LabAudio.bgmAudio.paused) && nowMs - lastBgmRetryAt > 5000) {
        lastBgmRetryAt = nowMs;
        LabAudio.ensureBgmStarted();
      }
      const ctxReady = LabAudio.ctx && LabAudio.ctx.state === 'running';
      const bgmSettled = !BGM_FEATURE_ENABLED || !LabAudio.bgmEnabled || (LabAudio.bgmAudio && !LabAudio.bgmAudio.paused);
      if (ctxReady && bgmSettled) {
        document.removeEventListener('click', unlockAudioNow);
        document.removeEventListener('keydown', unlockAudioNow);
      }
    };
    document.addEventListener('click', unlockAudioNow, { passive: true });
    document.addEventListener('keydown', unlockAudioNow, { passive: true });
    document.addEventListener('pointerdown', (ev) => {
      unlockAudioNow();
      const menu = document.getElementById('dockMoreMenu');
      const mBtn = document.getElementById('dockMoreBtn');
      if (menu && !menu.classList.contains('hidden') && !menu.classList.contains('anim-pop-out') && !menu.contains(ev.target) && (!mBtn || !mBtn.contains(ev.target))) {
        toggleDockMoreMenu(false);
      }
      const arMenu = document.getElementById('arMoreMenu');
      const arBtn = document.getElementById('arMoreBtn');
      if (arMenu && !arMenu.classList.contains('hidden') && !arMenu.classList.contains('anim-pop-out') && !arMenu.contains(ev.target) && (!arBtn || !arBtn.contains(ev.target))) {
        toggleArMoreMenu(false);
      }
      const cp = document.getElementById('checklistPanel');
      const cBtn = document.getElementById('hintStepBadge');
      if (cp && !cp.classList.contains('hidden') && !cp.classList.contains('anim-pop-out') && !cp.contains(ev.target) && (!cBtn || !cBtn.contains(ev.target))) {
        toggleChecklistPopover(false);
      }
    }, { passive: true });

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('keydown', (ev) => {
      const startOverlay = getCachedEl('startMenuOverlay');
      if (startOverlay && !startOverlay.classList.contains('hidden')) {
        if ((ev.code === 'Enter' || ev.code === 'Space') && (ev.target === document.body || ev.target === startOverlay)) {
          ev.preventDefault();
          startLabFromMenu();
        }
        return;
      }
      const tag = ev.target && ev.target.tagName;
      const isEditable = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || !!(ev.target && ev.target.isContentEditable);
      if (!isEditable && ev.shiftKey && ev.code === 'KeyK') {
        ev.preventDefault();
        teacherFastTrackCurrentExp();
      } else if (!isEditable && ev.code === 'Space' && LabMinigame.active) {
        ev.preventDefault();
        LabMinigame.trigger();
      } else if (ev.code === 'Escape') {
        if (LabMinigame.active) LabMinigame.close();
        else if (app.quiz.open) closeQuizModal();
        else if (!document.getElementById('expIntroModal')?.classList.contains('hidden')) closeExpIntroModal();
        else if (!document.getElementById('poeModal')?.classList.contains('hidden')) closePoeModal(true);
        else if (!document.getElementById('periodicModal')?.classList.contains('hidden')) closePeriodicModal();
        else if (!document.getElementById('reportModal')?.classList.contains('hidden')) closeReportModal();
        else if (!document.getElementById('musicModal')?.classList.contains('hidden')) closeMusicPlayerModal();
        else if (!document.getElementById('arGuideModal')?.classList.contains('hidden')) closeArGuideModal();
        else if (!document.getElementById('arMoreMenu')?.classList.contains('hidden')) toggleArMoreMenu(false);
        else if (!document.getElementById('settingsModal')?.classList.contains('hidden')) closeSettingsModal();
        else if (!document.getElementById('knowledgePage')?.classList.contains('hidden')) {
          if (app.notebook.tocOpen) toggleNotebookToc(false);
          else toggleKnowledgeSheet(false);
        }
        else if (document.getElementById('achievementSheet')?.classList.contains('open')) toggleAchievementSheet(false);
        else if (document.getElementById('leftSidebar')?.classList.contains('open')) toggleSidebar(false);
        else if (!document.getElementById('dockMoreMenu')?.classList.contains('hidden')) toggleDockMoreMenu(false);
        else if (!document.getElementById('checklistPanel')?.classList.contains('hidden')) toggleChecklistPopover(false);
      } else if (!isEditable && !document.getElementById('knowledgePage')?.classList.contains('hidden')) {
        if (ev.code === 'ArrowLeft') { ev.preventDefault(); flipNotebookPage(-1); }
        else if (ev.code === 'ArrowRight') { ev.preventDefault(); flipNotebookPage(1); }
      }
    });

    syncStartMenuThemeLabel();
    if (document.getElementById('startMenuOverlay') && !document.getElementById('startMenuOverlay').classList.contains('hidden')) {
      document.body.classList.add('start-menu-active');
    } else {
      setTimeout(() => maybeShowExpIntro(), 220);
    }
    requestAnimationFrame(mainLoop);
  } catch (err) {
    console.error('SinHoLab init error:', err);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapApp);
} else {
  bootstrapApp();
}
