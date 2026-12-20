/* ==========================================================================
   SinHoLab v2.2 — Core Engine, POE Pedagogy, A4 Lab Report & KHKT Telemetry
   Zero getBoundingClientRect() in rAF · Zero redundant innerHTML churn
   ========================================================================== */

const VW = 1000, VH = 580;
let canvas, ctx;
let view = { w: 1000, h: 580, left: 0, top: 0, scale: 1, ox: 0, oy: 0, dpr: 1, isMobile: false };

const DEFAULT_LIQUID_CFG = { blur: 4, sat: 195, alpha: 36, spec: 0, radius: 38, refract: 10, jelly: true };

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
    vl9_b11_resistor: false, vl9_b11_ohm: false, vl9_b12_series: false, vl9_b12_parallel: false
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
  periodicFilter: 'all',
  helpMode: true,
  checklistOpen: false,
  checklistSeen: false,
  autoDemo: { active: false, phase: 0, t: 0 },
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
let quizAutoOpenTimer = null;
let saveSettingsTimer = null;
let lastChecklistKey = '';
let lastHintText = '';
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
  if (lessonId.startsWith('k6_')) return LabK6;
  if (lessonId.startsWith('k7_')) return LabK7;
  if (lessonId.startsWith('k8_')) return LabK8;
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
    default: return LabBai26;
  }
}

function initAllLabModules() {
  const mods = [
    LabK6, LabK7, LabK8,
    LabBai18, LabBai19, LabBai23, LabBai24, LabBai26, LabBai27, LabBai29, LabBai30, LabBai31,
    LabVL7B18, LabVL7B19, LabVL8B22, LabVL8B23, LabVL8B24, LabVL9B11, LabVL9B12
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

function isExperimentUnlocked(lessonId, expId) {
  if (!app.strictGuidedMode) return true;
  const lesson = CURRICULUM.labLessons.find(l => l.id === lessonId);
  const exps = lesson?.experiments || [];
  const idx = exps.findIndex(e => e.id === expId);
  if (idx <= 0) return true;
  const prev = exps[idx - 1];
  return isExpDoneById(lessonId, prev.id);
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
// 2. SMOOTH UI TRANSITIONS
// =========================================================================
function presentTopBanner(id) {
  const el = document.getElementById(id);
  if (!el) return;
  clearTimeout(bannerTimers[id]);
  el.classList.remove('hidden', 'anim-banner-out', 'anim-banner-in');
  void el.offsetWidth;
  el.classList.add('anim-banner-in');
}

function dismissTopBanner(id, instant = false) {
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
  toggleChecklistPopover(false);
  toggleKnowledgeSheet(false);
  toggleAchievementSheet(false);
}

// =========================================================================
// 3. SETTINGS & LEARNING PROGRESS PERSISTENCE
// =========================================================================
function loadSettings() {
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
      if (typeof p.soundEnabled === 'boolean') LabAudio.enabled = p.soundEnabled;
      if (typeof p.bgmEnabled === 'boolean') LabAudio.bgmEnabled = p.bgmEnabled;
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
      liquidCfg: app.liquidCfg,
      soundEnabled: LabAudio.enabled,
      bgmEnabled: LabAudio.bgmEnabled,
      bgmIndex: LabAudio.bgmIndex,
      bgmDefaultV2: true,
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

function resetAllLearningData() {
  LabAudio.playGlassClick();
  clearTimeout(quizAutoOpenTimer);
  quizAutoOpenTimer = null;
  LabMinigame.close(true);
  if (typeof LabARCamera !== 'undefined') LabARCamera.clearGrab();
  stopAutoDemo();
  LabAudio.stopLoops();
  particles = [];
  app.drag.target = null;
  app.introShown = {};
  dismissTopBanner('dangerBanner', true);
  dismissTopBanner('easterBanner', true);

  app.unlocked = createDefaultUnlocked();
  app.achievements = {};
  app.telemetry = createDefaultTelemetry();
  app.quiz.completed = {};
  app.quiz.notifiedReady = {};
  try {
    localStorage.removeItem('sinholab_achievements_v1');
    localStorage.removeItem('sinholab_achievements_v2');
    localStorage.removeItem('sinholab_progress_v2');
  } catch (e) {}

  initAllLabModules();
  if (!isExperimentUnlocked(app.activeLessonId, app.activeExp)) {
    const firstExp = getActiveLessonMeta()?.experiments?.[0];
    if (firstExp) app.activeExp = firstExp.id;
  }
  lastChecklistKey = '';
  lastHintText = '';
  renderTopChrome();
  renderSidebar();
  renderKnowledgeSheet();
  renderAchievementSheet();
  renderChecklist(true);
  updateQuizDockBadge();
  updatePoeTopPill();
  updateReportBadges();
  if (app.helpMode) updateHintText(true);
  showToast('Đã đặt lại phiên học tập mới hoàn toàn', 'check');
}

function setThemeMode(mode) {
  LabAudio.playGlassClick();
  app.theme = mode === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', app.theme);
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

function toggleBgm() {
  LabAudio.playGlassClick();
  LabAudio.setBgmEnabled(!LabAudio.bgmEnabled);
  saveSettings();
  updateSettingsUI();
  const t = LabAudio.getCurrentTrack();
  showToast(LabAudio.bgmEnabled ? `Đang phát nhạc nền: ${t.title}` : 'Đã tắt nhạc nền', 'info');
}

function nextBgmTrack() {
  LabAudio.playGlassClick();
  if (!LabAudio.bgmEnabled) LabAudio.bgmEnabled = true;
  LabAudio.nextTrack(true);
  saveSettings();
  updateSettingsUI();
  showToast(`Đang phát: ${LabAudio.getCurrentTrack().title}`, 'info');
}

function prevBgmTrack() {
  LabAudio.playGlassClick();
  if (!LabAudio.bgmEnabled) LabAudio.bgmEnabled = true;
  LabAudio.prevTrack(true);
  saveSettings();
  updateSettingsUI();
  showToast(`Đang phát: ${LabAudio.getCurrentTrack().title}`, 'info');
}

function updateMiniPlayerUI() {
  const box = document.getElementById('miniPlayer');
  const titleEl = document.getElementById('miniBgmTitle');
  const subEl = document.getElementById('miniBgmSub');
  const icPlay = document.getElementById('miniBgmIconPlay');
  const icPause = document.getElementById('miniBgmIconPause');
  if (!box) return;

  const track = LabAudio.getCurrentTrack();
  const playing = LabAudio.bgmEnabled && (LabAudio.isBgmPlaying() || !LabAudio.bgmAudio);
  box.classList.toggle('is-muted', !LabAudio.bgmEnabled);
  if (titleEl && track) titleEl.textContent = track.title;
  if (subEl && track) {
    subEl.textContent = LabAudio.bgmEnabled
      ? `${LabAudio.bgmIndex + 1}/${LabAudio.bgmTracks.length} · ${track.artist}`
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
  renderMusicPlayerModal();
  presentModal('musicBackdrop', 'musicModal');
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
  const list = document.getElementById('musicPlaylistList');
  if (!list) return;
  const track = LabAudio.getCurrentTrack();
  const titleEl = document.getElementById('musicModalTitle');
  const artistEl = document.getElementById('musicModalArtist');
  const licEl = document.getElementById('musicModalLicenseBadge');
  const playBtn = document.getElementById('musicModalPlayBtn');
  const volRange = document.getElementById('musicModalVolRange');
  const volVal = document.getElementById('musicModalVolVal');

  if (titleEl && track) titleEl.textContent = track.title;
  if (artistEl && track) artistEl.textContent = track.artist;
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
      return `
        <button onclick="selectBgmTrack(${i})" class="music-track-row btn-press ${active ? 'is-active' : ''}">
          <div style="min-width:0;flex:1;">
            <div style="font-size:0.84rem;font-weight:700;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${i + 1}. ${t.title}</div>
            <div style="font-size:0.72rem;color:var(--text-muted);">${t.artist}</div>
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
  const curEl = document.getElementById('musicTimeCur');
  const durEl = document.getElementById('musicTimeDur');
  const seekEl = document.getElementById('musicSeekRange');
  if (curEl) curEl.textContent = formatTimeMMSS(cur);
  if (durEl) durEl.textContent = formatTimeMMSS(dur);
  if (seekEl && dur > 0) {
    seekEl.value = String(Math.round((cur / dur) * 100));
  }
}

function setBgmVolume(pct) {
  const v = Math.max(0, Math.min(100, Number(pct) || 0)) / 100;
  LabAudio.setBgmVolume(v);
  if (v > 0 && LabAudio.bgmEnabled) LabAudio.ensureBgmStarted();
  scheduleSaveSettings();
  updateSettingsUI();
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
  updateSettingsUI();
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
  if (app.inputMode === 'ar') {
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
    startBtn.textContent = app.inputMode === 'ar' ? 'Đã hiểu, tiếp tục' : 'Bật AR Cam ngay';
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
  updateSettingsUI();
}

async function setInputMode(mode, silent = false) {
  const next = mode === 'ar' ? 'ar' : 'mouse';
  const arRunningOrStarting = typeof LabARCamera !== 'undefined' && (LabARCamera.active || LabARCamera.starting);
  if (next === app.inputMode && ((next === 'mouse' && !arRunningOrStarting) || (next === 'ar' && arRunningOrStarting))) {
    updateInputModeUI();
    return;
  }
  if (!silent) LabAudio.playGlassClick();

  if (next === 'ar') {
    if (typeof LabARCamera === 'undefined') {
      showToast('Trình duyệt chưa hỗ trợ AR Cam.', 'warn');
      return;
    }
    const hud = document.getElementById('arHudBar');
    if (hud) hud.classList.remove('hidden');
    document.body.classList.add('ar-mode-active');
    const ok = await LabARCamera.start();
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
  const hint = document.getElementById('hintPill');

  if (cw) cw.classList.toggle('hidden', isBlueprint);
  if (bw) bw.classList.toggle('hidden', !isBlueprint);
  if (dock) dock.classList.toggle('hidden', isBlueprint);
  if (expShell) expShell.classList.toggle('hidden', isBlueprint);
  if (arBtn) arBtn.classList.toggle('hidden', isBlueprint);
  if (hint) {
    if (isBlueprint) hint.classList.add('hidden');
    else if (app.helpMode) hint.classList.remove('hidden');
  }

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
  if (subject === 'phys' && app.activeGrade === 6) app.activeGrade = 7;

  const firstReady = CURRICULUM.labLessons.find(l => (l.subject || 'chem') === subject && (l.grade || 9) === app.activeGrade && l.status === 'ready')
    || CURRICULUM.labLessons.find(l => (l.subject || 'chem') === subject && l.status === 'ready');
  if (firstReady && firstReady.experiments && firstReady.experiments[0]) {
    app.activeGrade = firstReady.grade || 9;
    switchExperiment(firstReady.id, firstReady.experiments[0].id);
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

  const curLesson = CURRICULUM.labLessons.find(l => l.id === app.activeLessonId);
  if (!curLesson || (curLesson.grade || 9) !== grade || (curLesson.subject || 'chem') !== app.activeSubject || curLesson.status !== 'ready') {
    const firstReady = CURRICULUM.labLessons.find(l => (l.subject || 'chem') === app.activeSubject && (l.grade || 9) === grade && l.status === 'ready');
    if (firstReady && firstReady.experiments && firstReady.experiments[0]) {
      switchExperiment(firstReady.id, firstReady.experiments[0].id);
      return;
    }
  }

  renderSubjectSwitcher();
  renderGradeSwitcher();
  renderSidebar();
  renderTopChrome();
  scheduleResize();
}

function openWipLesson(lessonId) {
  LabAudio.playGlassClick();
  clearTimeout(quizAutoOpenTimer);
  quizAutoOpenTimer = null;
  LabMinigame.close(true);
  const item = CURRICULUM.labLessons.find(l => l.id === lessonId)
    || CURRICULUM.theoryLessons.find(l => l.id === lessonId);
  app.activeGrade = item ? (item.grade || 9) : app.activeGrade;
  app.activeWipLessonId = lessonId;
  stopAutoDemo();
  LabAudio.stopLoops();
  setInputMode('mouse', true);
  dismissTopBanner('dangerBanner', true);
  dismissTopBanner('easterBanner', true);
  toggleSidebar(false);
  renderGradeSwitcher();
  renderSidebar();
  renderTopChrome();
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
  renderGradeSwitcher();
  renderSidebar();
  renderTopChrome();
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
  const grades = app.activeSubject === 'phys'
    ? CURRICULUM.grades.filter(g => g.grade >= 7)
    : CURRICULUM.grades;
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

function switchExperiment(lessonId, expId, triggerEl) {
  if (!isExperimentUnlocked(lessonId, expId)) {
    LabAudio.playLockBump();
    if (triggerEl) {
      triggerEl.classList.remove('anim-shake');
      void triggerEl.offsetWidth;
      triggerEl.classList.add('anim-shake');
    }
    showToast(getLockedExpMessage(lessonId, expId), 'warn');
    return;
  }

  LabAudio.playGlassClick();
  clearTimeout(quizAutoOpenTimer);
  quizAutoOpenTimer = null;
  LabMinigame.close(true);
  if (typeof LabARCamera !== 'undefined') LabARCamera.clearGrab();
  stopSpeechGuide();
  toggleDockMoreMenu(false);
  toggleChecklistPopover(false);
  stopAutoDemo();
  LabAudio.stopLoops();
  closeQuizModal();
  dismissTopBanner('dangerBanner', true);
  dismissTopBanner('easterBanner', true);
  particles = [];

  const targetLesson = CURRICULUM.labLessons.find(l => l.id === lessonId);
  app.activeSubject = targetLesson ? (targetLesson.subject || 'chem') : 'chem';
  app.activeGrade = targetLesson ? (targetLesson.grade || 9) : 9;
  app.activeWipLessonId = null;
  app.activeLessonId = lessonId;
  app.activeExp = expId;

  lastChecklistKey = '';
  lastHintText = '';
  renderGradeSwitcher();
  renderTopChrome();
  renderSidebar();
  renderKnowledgeSheet();
  renderChecklist(true);
  updateQuizDockBadge();
  updatePoeTopPill();
  if (app.helpMode) updateHintText(true);
  scheduleResize();
  maybeShowExpIntro();
}

function resetExperiment() {
  LabAudio.playGlassClick();
  clearTimeout(quizAutoOpenTimer);
  quizAutoOpenTimer = null;
  LabMinigame.close(true);
  if (typeof LabARCamera !== 'undefined') LabARCamera.clearGrab();
  stopAutoDemo();
  LabAudio.stopLoops();
  particles = [];
  dismissTopBanner('dangerBanner', true);
  dismissTopBanner('easterBanner', true);
  app.telemetry.resetsCount = (app.telemetry.resetsCount || 0) + 1;
  saveLearningProgress();

  getActiveLabModule().init(app.activeExp);
  lastChecklistKey = '';
  renderChecklist(true);
  if (app.helpMode) updateHintText(true);
  showToast('Đã đặt lại dụng cụ cho lượt thực hành mới', 'info');
}

function toggleSidebar(force) {
  const sb = document.getElementById('leftSidebar');
  const bd = document.getElementById('sidebarBackdrop');
  if (!sb || !bd) return;
  const wasOpen = sb.classList.contains('open');
  const open = typeof force === 'boolean' ? force : !wasOpen;
  if (open !== wasOpen) LabAudio.playGlassClick();
  if (open) {
    closeExpIntroModal();
    toggleDockMoreMenu(false);
    toggleChecklistPopover(false);
    sb.classList.add('open');
    bd.classList.remove('hidden');
  } else {
    sb.classList.remove('open');
    bd.classList.add('hidden');
    if (wasOpen) {
      setTimeout(() => maybeShowExpIntro(), 80);
    }
  }
}

function toggleChecklistPopover(force) {
  const panel = document.getElementById('checklistPanel');
  if (!panel) return;
  const open = typeof force === 'boolean' ? force : panel.classList.contains('hidden');
  if (open !== !panel.classList.contains('hidden')) LabAudio.playGlassClick();
  app.checklistOpen = open;
  if (open) {
    toggleDockMoreMenu(false);
    app.checklistSeen = true;
    renderChecklist(true);
    panel.classList.remove('hidden', 'anim-pop-in');
    void panel.offsetWidth;
    panel.classList.add('anim-pop-in');
  } else {
    panel.classList.add('hidden');
  }
}

function toggleDockMoreMenu(force) {
  const menu = document.getElementById('dockMoreMenu');
  if (!menu) return;
  const isClosed = menu.classList.contains('hidden');
  const open = typeof force === 'boolean' ? force : isClosed;
  if (open !== !isClosed) LabAudio.playGlassClick();
  if (open) {
    toggleChecklistPopover(false);
    updateReportBadges();
    menu.classList.remove('hidden', 'anim-pop-in');
    void menu.offsetWidth;
    menu.classList.add('anim-pop-in');
  } else {
    menu.classList.add('hidden');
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
  ic.innerHTML = map[kind] || SVG_ICONS.info;
  tx.textContent = msg;

  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer);
  t.classList.remove('hidden', 'anim-toast-out', 'anim-toast-in');
  void t.offsetWidth;
  t.classList.add('anim-toast-in');

  toastTimer = setTimeout(() => {
    t.classList.remove('anim-toast-in');
    t.classList.add('anim-toast-out');
    toastHideTimer = setTimeout(() => {
      t.classList.remove('anim-toast-out');
      t.classList.add('hidden');
    }, 240);
  }, 3200);
}

function showEasterBanner(title, desc) {
  document.getElementById('easterTitle').textContent = title;
  document.getElementById('easterDesc').textContent = desc;
  presentTopBanner('easterBanner');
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
function renderSidebar() {
  const list = document.getElementById('sidebarList');
  if (!list) return;

  const gradeLessons = CURRICULUM.labLessons.filter(l => (l.subject || 'chem') === app.activeSubject && (l.grade || 9) === app.activeGrade);
  const readyLessons = gradeLessons.filter(l => l.status === 'ready');
  const wipLessons = gradeLessons.filter(l => l.status !== 'ready');
  const subjectLabel = app.activeSubject === 'phys' ? 'Vật lí' : 'Hóa học';

  let gradeDone = 0, gradeTotal = 0;
  readyLessons.forEach(l => {
    (l.experiments || []).forEach(e => {
      gradeTotal++;
      if (isExpDoneById(l.id, e.id)) gradeDone++;
    });
  });
  const pct = gradeTotal > 0 ? Math.round((gradeDone / gradeTotal) * 100) : 0;

  let html = `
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
    </div>

    <div>
      <p class="sidebar-section-label">Thí nghiệm ${subjectLabel} (${readyLessons.length} bài · Lớp ${app.activeGrade})</p>
      <div style="display:flex;flex-direction:column;gap:9px;">`;

  readyLessons.forEach(l => {
    const active = !app.activeWipLessonId && app.activeLessonId === l.id;
    const doneInLesson = l.experiments.filter(e => isExpDoneById(l.id, e.id)).length;
    const allDone = doneInLesson === l.experiments.length;
    const firstExpId = l.experiments[0].id;
    html += `
      <div class="glass-card lesson-card is-ready ${active ? 'active-ring' : ''}">
        <div onclick="toggleSidebar(false); switchExperiment('${l.id}','${firstExpId}');" style="cursor:pointer;display:flex;flex-direction:column;gap:4px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span class="badge-pill badge-sky" style="font-size:0.71rem;">${l.code}</span>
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

  // Unfinished / WIP lessons grouped cleanly at the bottom
  if (wipLessons.length > 0) {
    html += `
      <details class="glass-card" style="padding:12px 13px;">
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

  const gradeTheory = app.activeSubject === 'chem'
    ? CURRICULUM.theoryLessons.filter(item => (item.grade || 9) === app.activeGrade)
    : [];
  if (gradeTheory.length > 0) {
    html += `
      <details class="glass-card" style="padding:12px 13px;">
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

function toggleKnowledgeSheet(force) {
  const page = document.getElementById('knowledgePage');
  if (!page) return;
  const isClosed = page.classList.contains('hidden');
  const open = typeof force === 'boolean' ? force : isClosed;
  if (open !== !isClosed) LabAudio.playGlassClick();
  if (open) {
    if (LabMinigame.active) LabMinigame.close(true);
    toggleAchievementSheet(false);
    toggleDockMoreMenu(false);
    toggleChecklistPopover(false);
    app.knowledgeLessonId = app.activeLessonId || 'bai26';
    page.classList.remove('hidden');
    document.getElementById('knowledgeDot')?.classList.add('hidden');
    renderKnowledgeSheet(app.knowledgeLessonId);
  } else {
    page.classList.add('hidden');
  }
}

function switchKnowledgeLesson(lessonId) {
  LabAudio.playGlassClick();
  app.knowledgeLessonId = lessonId;
  renderKnowledgeSheet(lessonId);
}

function renderKnowledgeSheet(viewLessonId) {
  const wrap = document.getElementById('knowledgeContent');
  const tabsEl = document.getElementById('knowledgeLessonTabs');
  if (!wrap) return;
  let lid = viewLessonId || app.knowledgeLessonId || app.activeLessonId || 'bai26';
  if (lid.startsWith('k6_')) lid = 'k6';
  else if (lid.startsWith('k7_')) lid = 'k7';
  else if (lid.startsWith('k8_')) lid = 'k8';
  const isPhysView = lid.startsWith('vl');
  const u = app.unlocked;

  if (tabsEl) {
    const chemTabs = [
      { id: 'k6', label: 'Khối 6' },
      { id: 'k7', label: 'Khối 7' },
      { id: 'k8', label: 'Khối 8' },
      { id: 'bai18', label: 'Bài 18' },
      { id: 'bai19', label: 'Bài 19' },
      { id: 'bai23', label: 'Bài 23' },
      { id: 'bai24', label: 'Bài 24' },
      { id: 'bai26', label: 'Bài 26' },
      { id: 'bai27', label: 'Bài 27' },
      { id: 'bai29', label: 'Bài 29' },
      { id: 'bai30', label: 'Bài 30' },
      { id: 'bai31', label: 'Bài 31' }
    ];
    const physTabs = [
      { id: 'vl7_b18', label: 'VL7 · B18' },
      { id: 'vl7_b19', label: 'VL7 · B19' },
      { id: 'vl8_b22', label: 'VL8 · B22' },
      { id: 'vl8_b23', label: 'VL8 · B23' },
      { id: 'vl8_b24', label: 'VL8 · B24' },
      { id: 'vl9_b11', label: 'VL9 · B11' },
      { id: 'vl9_b12', label: 'VL9 · B12' }
    ];
    const toggleBtn = isPhysView
      ? `<button onclick="switchKnowledgeLesson('bai26')" class="seg-btn" style="height:32px;padding:0 11px;font-size:0.78rem;color:var(--accent);font-weight:800;">⇄ Hóa học</button>`
      : `<button onclick="switchKnowledgeLesson('vl7_b18')" class="seg-btn" style="height:32px;padding:0 11px;font-size:0.78rem;color:var(--accent);font-weight:800;">⇄ Vật lí</button>`;
    const lessons = isPhysView ? physTabs : chemTabs;
    tabsEl.innerHTML = toggleBtn + lessons.map(l => `
      <button role="tab" aria-selected="${lid === l.id}" onclick="switchKnowledgeLesson('${l.id}')" class="seg-btn ${lid === l.id ? 'active' : ''}" style="height:32px;padding:0 11px;font-size:0.79rem;">
        ${l.label}
      </button>`).join('');
  }

  const lockedItem = (title, hint) => `
    <div onclick="triggerLockedFeedback(this)" class="locked-surface" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;">
      <div class="locked-dim" style="min-width:0;">
        <div style="font-size:0.88rem;font-weight:700;">${title}</div>
        <div style="font-size:0.78rem;margin-top:2px;">${hint}</div>
      </div>
      <span class="badge-pill badge-dev">${SVG_ICONS.lockSm} Chưa mở</span>
    </div>`;

  const rxCard = (title, obs, eq = '') => `
    <div class="glass-card" style="padding:13px 14px;display:flex;flex-direction:column;gap:7px;">
      <div style="display:flex;align-items:center;gap:7px;">${SVG_ICONS.check}<span style="font-size:0.9rem;font-weight:800;">${title}</span></div>
      <div style="font-size:0.83rem;line-height:1.48;color:var(--text-secondary);">${obs}</div>
      ${eq ? `<div class="chem-eq">${eq}</div>` : ''}
    </div>`;

  const DATA = {
    k6: {
      badge: 'SGK KHTN 6 · Kết nối tri thức',
      title: 'Khối 6: Oxygen, Dung dịch & Tách chất khỏi hỗn hợp',
      count: [u.k6_oxyGlow, u.k6_kmno4, u.k6_evapSalt].filter(Boolean).length,
      total: 3,
      prep: [
        '<strong>Bài 11 (Oxygen):</strong> Bình thu khí O₂ có nắp kính và que đóm còn tàn đỏ.',
        '<strong>Bài 16 (Dung dịch) &amp; Bài 17 (Cô cạn):</strong> Nước cất, tinh thể thuốc tím KMnO₄, dung dịch muối ăn NaCl, bát sứ, đèn cồn.'
      ],
      reactions: [
        u.k6_oxyGlow
          ? rxCard('1. Oxygen duy trì sự cháy (Bài 11)', 'Đưa que đóm còn tàn đỏ vào bình chứa khí Oxygen (O₂) thấy que đóm bùng cháy sáng rực.')
          : lockedItem('1. Thử tính chất của khí Oxygen', 'Mở nắp bình O₂ và đưa que đóm tàn đỏ vào ở Bài 11.'),
        u.k6_kmno4
          ? rxCard('2. Hòa tan tạo dung dịch đồng nhất (Bài 16)', 'Thuốc tím KMnO₄ (chất tan) hòa tan đều trong nước (dung môi) tạo thành dung dịch màu tím hồng đồng nhất.')
          : lockedItem('2. Pha dung dịch thuốc tím KMnO₄', 'Rót 3 mL nước cất và thả tinh thể thuốc tím ở Bài 16.'),
        u.k6_evapSalt
          ? rxCard('3. Cô cạn tách muối ăn khỏi nước (Bài 17)', 'Đun nóng làm nước bay hơi hết, thu được các hạt tinh thể muối ăn NaCl màu trắng không bay hơi ở đáy bát sứ.')
          : lockedItem('3. Cô cạn dung dịch muối ăn NaCl', 'Rót 2 mL nước muối vào bát sứ và đun trên đèn cồn ở Bài 17.')
      ],
      notes: [
        '<strong>Ghi nhớ KHTN 6:</strong> Dung dịch = Chất tan + Dung môi (đồng nhất). Phương pháp cô cạn dùng để tách chất rắn tan không bay hơi ra khỏi dung dịch.'
      ]
    },
    k7: {
      badge: 'SGK KHTN 7 · Kết nối tri thức',
      title: 'Khối 7: Liên kết Ion, Từ tính & Hô hấp tế bào',
      count: [u.k7_ionicLed, u.k7_magnetFe, u.k7_seedCo2].filter(Boolean).length,
      total: 3,
      prep: [
        '<strong>Bài 6:</strong> Cốc nước đường (cộng hóa trị), cốc nước muối NaCl (ion), bộ thử độ dẫn điện gắn đèn LED.',
        '<strong>Bài 18 &amp; Bài 25:</strong> Hỗn hợp bột Fe + S, thanh nam châm, bình hạt đậu nảy mầm, nước vôi trong Ca(OH)₂.'
      ],
      reactions: [
        u.k7_ionicLed
          ? rxCard('1. Độ dẫn điện hợp chất Ion vs Cộng hóa trị (Bài 6)', 'Nước muối NaCl chứa các ion Na⁺, Cl⁻ tự do nên dẫn điện làm sáng đèn LED; nước đường không dẫn điện.')
          : lockedItem('1. So sánh tính dẫn điện Đường & Muối', 'Nhúng đầu đo đèn LED vào cốc nước đường và cốc nước muối ở Bài 6.'),
        u.k7_magnetFe
          ? rxCard('2. Dùng nam châm tách Sắt khỏi Lưu huỳnh (Bài 18)', 'Sắt (Fe) có từ tính bị nam châm hút sạch, tách riêng khỏi bột lưu huỳnh (S) màu vàng không có từ tính.')
          : lockedItem('2. Tách bột Sắt bằng nam châm', 'Kéo thanh nam châm hút sắt khỏi đĩa hỗn hợp ở Bài 18.'),
        u.k7_seedCo2
          ? rxCard('3. Hạt nảy mầm hô hấp thải khí CO₂ (Bài 25)', 'Khí thoát ra từ bình hạt nảy mầm làm nước vôi trong Ca(OH)₂ vẩn đục trắng do tạo CaCO₃.', 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O')
          : lockedItem('3. Nhận biết khí CO₂ từ hạt nảy mầm', 'Rót 3 mL nước vôi trong và mở khóa van bình hạt nảy mầm ở Bài 25.')
      ],
      notes: [
        '<strong>Ghi nhớ KHTN 7:</strong> Hợp chất ion thường tan trong nước tạo dung dịch dẫn điện. Quá trình hô hấp tế bào tiêu thụ O₂ và giải phóng CO₂ + năng lượng.'
      ]
    },
    k8: {
      badge: 'SGK KHTN 8 · Kết nối tri thức',
      title: 'Khối 8: Phản ứng hóa học, Chất xúc tác & Acid – Base',
      count: [u.k8_fes, u.k8_mno2, u.k8_indicator].filter(Boolean).length,
      total: 3,
      prep: [
        '<strong>Bài 2:</strong> Ống nghiệm chứa bột Fe + S, đèn cồn, thanh nam châm.',
        '<strong>Bài 6 &amp; Bài 8–9:</strong> Dung dịch H₂O₂ 5%, bột MnO₂, đóm tàn đỏ, dung dịch HCl, NaOH, quỳ tím, Phenolphthalein.'
      ],
      reactions: [
        u.k8_fes
          ? rxCard('1. Phản ứng tạo chất mới FeS (Bài 2)', 'Đun nóng bột Fe + S tạo khối rắn xám đen Iron(II) sulfide (FeS) không còn bị nam châm hút.', 'Fe + S <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> FeS')
          : lockedItem('1. Đun nóng hỗn hợp Fe + S', 'Đun ống nghiệm Fe + S rồi đưa nam châm kiểm tra ở Bài 2.'),
        u.k8_mno2
          ? rxCard('2. Xúc tác MnO₂ phân hủy H₂O₂ (Bài 6)', 'Thêm bột MnO₂ làm H₂O₂ sủi bọt khí O₂ mãnh liệt, thổi bùng que đóm tàn đỏ.', '2H₂O₂ <span class="chem-arrow"><span class="cond">MnO₂</span><span>→</span></span> 2H₂O + O₂↑')
          : lockedItem('2. Thử vai trò xúc tác của MnO₂', 'Cho bột MnO₂ vào 3 mL H₂O₂ và thử bằng que đóm tàn đỏ ở Bài 6.'),
        u.k8_indicator
          ? rxCard('3. Nhận biết Acid & Base bằng chỉ thị (Bài 8–9)', 'Acid HCl làm quỳ tím hóa đỏ; Base NaOH làm quỳ tím hóa xanh và Phenolphthalein chuyển màu hồng tươi.')
          : lockedItem('3. Thử chỉ thị màu với HCl và NaOH', 'Thử quỳ tím và Phenolphthalein trên 2 ống HCl & NaOH ở Bài 8–9.')
      ],
      notes: [
        '<strong>Ghi nhớ KHTN 8:</strong> Dấu hiệu phản ứng hóa học là có chất mới tạo thành. Chất xúc tác làm tăng tốc độ phản ứng nhưng không bị tiêu hao sau phản ứng.'
      ]
    },
    bai23: {
      badge: 'SGK KHTN 9 · Hoạt động tr.109',
      title: 'Bài 23: Alkane (CₙH₂ₙ₊₂)',
      count: [u.b23_waterMist, u.b23_co2Turbid].filter(Boolean).length,
      total: 2,
      prep: [
        '<strong>TN 1 (tr.109):</strong> Bật lửa gas (chứa khí butane C₄H₁₀), bình tam giác chịu nhiệt 250 mL, dung dịch nước vôi trong Ca(OH)₂ (~5 mL).'
      ],
      reactions: [
        u.b23_waterMist
          ? rxCard('1. Tạo hơi nước (H₂O) khi đốt cháy', 'Khi đốt khí butane dưới bình tam giác úp ngược, thành bình mờ đi do hơi nước ngưng tụ (theo Vở thực hành có xuất hiện khói trắng trong bình).', '2C₄H₁₀ + 13O₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 8CO₂ + 10H₂O')
          : lockedItem('1. Đốt cháy butane thu hơi nước', 'Đưa bật lửa đang cháy vào dưới miệng bình tam giác úp ngược.'),
        u.b23_co2Turbid
          ? rxCard('2. Tạo khí CO₂ làm đục nước vôi trong', 'Quay xuôi bình, rót 5 mL nước vôi trong Ca(OH)₂ đậy nút và lắc đều thấy xuất hiện vẩn đục trắng CaCO₃.', 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O')
          : lockedItem('2. Nhận biết khí CO₂ bằng nước vôi trong', 'Quay xuôi bình, rót 5 mL Ca(OH)₂ rồi lắc nhẹ bình.')
      ],
      notes: [
        '<strong>Khái niệm:</strong> Alkane là hydrocarbon mạch hở phân tử chỉ chứa liên kết đơn (CₙH₂ₙ₊₂, n ≥ 1): methane (CH₄), ethane (C₂H₆), propane (C₃H₈), butane (C₄H₁₀) — tăng thêm 1 C thì tăng thêm 2 H, tên gọi đều có đuôi "-ane".',
        '<strong>Nhiệt lượng tỏa ra:</strong> Đốt cháy 1 mol propane tỏa <strong>2220 kJ</strong>, 1 mol butane tỏa <strong>2878 kJ</strong>; xét trên 1 g chất đốt thì <strong>CH₄ tỏa nhiều nhiệt nhất</strong> trong nhóm C1–C4.',
        '<strong>Ứng dụng:</strong> Dùng làm nhiên liệu (gas bật lửa, bếp gas, xăng, dầu) bên cạnh làm nến và dung môi hữu cơ.'
      ]
    },
    bai24: {
      badge: 'SGK KHTN 9 · Hoạt động tr.112',
      title: 'Bài 24: Alkene — Ethylene (C₂H₄)',
      count: [u.b24_burn, u.b24_bromine].filter(Boolean).length,
      total: 2,
      prep: [
        '<strong>TN 1 &amp; TN 2 (tr.112 — Hình 24.1):</strong> Bình cầu có nhánh 250 mL đựng dung dịch cồn 96° và dung dịch H₂SO₄ đặc, ống dẫn thủy tinh đầu vuốt nhọn, ống dẫn hình chữ L, que đóm, ống nghiệm đựng 2 mL nước bromine (Br₂) màu da cam.'
      ],
      reactions: [
        u.b24_burn
          ? rxCard('1. Phản ứng cháy của Ethylene', 'Đun nóng cồn 96° + H₂SO₄ đặc sinh khí C₂H₄; đốt ở đầu ống vuốt nhọn cho ngọn lửa sáng vàng, tỏa nhiệt.', 'C₂H₄ + 3O₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2CO₂ + 2H₂O')
          : lockedItem('1. Đốt cháy khí Ethylene (C₂H₄)', 'Đun nóng bình cầu và đưa que đóm cháy lại đầu ống vuốt nhọn ở TN 1.'),
        u.b24_bromine
          ? rxCard('2. Phản ứng cộng làm mất màu nước Bromine', 'Dẫn khí ethylene sục qua 2 mL nước Br₂ màu da cam thấy nhạt màu dần rồi mất màu hoàn toàn.', 'CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br')
          : lockedItem('2. Làm mất màu nước Bromine (Br₂)', 'Rót 2 mL nước Br₂ và đun bình cầu sục khí C₂H₄ ở TN 2.')
      ],
      notes: [
        '<strong>Cấu tạo &amp; Nhận biết:</strong> Alkene là hydrocarbon có một liên kết đôi C=C trong phân tử (CₙH₂ₙ, n ≥ 2). Phản ứng làm mất màu nước bromine dùng để nhận biết alkene.',
        '<strong>Phản ứng đặc trưng khác:</strong> Cộng nước có xúc tác acid tổng hợp ethylic alcohol (<code>C₂H₄ + H₂O —(H⁺, t°)→ C₂H₅OH</code>) và phản ứng trùng hợp tạo chất dẻo polyethylene (PE).',
        '<strong>Ứng dụng thực tiễn:</strong> Sản xuất dung môi (ethylic alcohol, ethylene glycol), tổng hợp polymer (nhựa PE, PVC) và đóng vai trò <strong>hormone thực vật dạng khí kích thích quả xanh mau chín</strong>.'
      ]
    },
    bai26: {
      badge: 'SGK KHTN 9 · Hoạt động tr.119–120',
      title: 'Bài 26: Ethylic alcohol (C₂H₅OH)',
      count: [u.b26_blueFlame, u.b26_exothermic, u.b26_naReaction, u.b26_h2Pop].filter(Boolean).length,
      total: 4,
      prep: [
        '<strong>TN 1 (Đốt cháy — tr.119):</strong> Ethylic alcohol (cồn 96°), bát sứ, que đóm dài, nhiệt kế. Lấy khoảng <strong>1 mL</strong> (chú ý không lấy nhiều hơn).',
        '<strong>TN 2 (Tác dụng natri — tr.120):</strong> Khoảng <strong>5 mL</strong> ethylic alcohol tuyệt đối, 1 mẩu <strong>natri (Na)</strong> bằng hạt ngô, ống nghiệm, panh kẹp.'
      ],
      reactions: [
        u.b26_blueFlame
          ? rxCard('1. Phản ứng cháy của ethylic alcohol', 'Ngọn lửa màu xanh lam và tỏa nhiệt; ethylic alcohol phản ứng với oxygen trong không khí tạo ra CO₂ và H₂O.', 'C₂H₅OH + 3O₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2CO₂ + 3H₂O')
          : lockedItem('1. Phản ứng cháy của ethylic alcohol', 'Dùng que đóm dài đốt ~1 mL cồn trong bát sứ ở TN 1.'),
        u.b26_exothermic
          ? rxCard('2. Tỏa nhiệt & Ứng dụng nhiên liệu', 'Nhiệt độ xung quanh ngọn lửa tăng lên rõ rệt → dùng làm nhiên liệu sinh học (lưu ý không dùng diêm, bật lửa đốt trực tiếp).')
          : lockedItem('2. Kiểm tra tỏa nhiệt', 'Đưa nhiệt kế lại gần ngọn lửa ở TN 1.'),
        u.b26_naReaction
          ? rxCard('3. Phản ứng giữa natri và ethylic alcohol', 'Mẩu natri tan dần và xuất hiện bọt khí không màu trong ống nghiệm do nguyên tử H trong nhóm –OH được thay thế bằng nguyên tử natri.', '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑')
          : lockedItem('3. Phản ứng giữa natri và ethylic alcohol', 'Dùng panh kẹp mẩu natri thả vào 5 mL cồn tuyệt đối ở TN 2.'),
        u.b26_h2Pop
          ? rxCard('4. Thử khí Hydrogen (H₂)', 'Đưa que đóm đang cháy lại miệng ống nghe tiếng nổ nhỏ "PỐP!" nhận biết khí H₂.', '2H₂ + O₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2H₂O')
          : lockedItem('4. Thử khí H₂ thoát ra', 'Đưa que đóm cháy lại miệng ống nghiệm ở TN 2.')
      ],
      notes: [
        '<strong>Ứng dụng thực tiễn:</strong> Dùng làm nhiên liệu sinh học (nhờ dễ cháy), sản xuất dung dịch sát khuẩn (nhờ hòa tan trong nước), làm dung môi trong mĩ phẩm, dược phẩm, vecni, sơn.',
        '<strong>Tác hại lạm dụng rượu, bia:</strong> Gây ung thư dạ dày, tăng men gan, ảnh hưởng thần kinh, mất kiểm soát hành vi. Học sinh không sử dụng đồ uống có cồn và không tham gia giao thông sau khi đã uống rượu, bia.',
        '<strong>An toàn thực hành (Bài 1 &amp; Bài 26):</strong> Đọc kĩ nhãn mác, không dùng hóa chất không có hoặc bị mờ nhãn, đậy nắp chai ngay sau khi lấy và không dùng diêm/bật lửa đốt trực tiếp vào bát cồn.'
      ]
    },
    bai27: {
      badge: 'SGK KHTN 9 · Hoạt động tr.124 & tr.125–126',
      title: 'Bài 27: Acetic acid (C₂H₄O₂ / CH₃COOH)',
      count: [u.b27_litmus, u.b27_mg, u.b27_cuo, u.b27_naoh, u.b27_caco3, u.b27_ester].filter(Boolean).length,
      total: 6,
      prep: [
        '<strong>5 phép thử chính (tr.124):</strong> Dung dịch acetic acid 10%, NaOH 10%, mảnh Mg, bột CuO (1/3 thìa), đá vôi đập nhỏ (CaCO₃), giấy quỳ tím, phenolphthalein, ống nghiệm, đèn cồn, ống hút nhỏ giọt.',
        '<strong>Mở rộng (tr.125–126):</strong> Ethylic alcohol, acetic acid đặc, vài giọt H₂SO₄ đặc làm xúc tác và đèn cồn đun nóng tạo ester mùi thơm.'
      ],
      reactions: [
        u.b27_litmus
          ? rxCard('1. Với giấy quỳ tím', 'Nhỏ vài giọt acetic acid 10% làm giấy quỳ tím chuyển sang màu đỏ, giống tính chất của acid thông thường.')
          : lockedItem('1. Với giấy quỳ tím', 'Nhỏ vài giọt acetic acid 10% lên giấy quỳ tím ở Phép thử 1.'),
        u.b27_mg
          ? rxCard('2. Với kim loại Mg (2 mL acid)', 'Mảnh Mg tan dần, có bọt khí không màu (H₂) thoát ra.', '2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑')
          : lockedItem('2. Với kim loại Mg', 'Rót 2 mL acetic acid 10% và thả mảnh Mg ở Phép thử 2.'),
        u.b27_cuo
          ? rxCard('3. Với bột CuO đen (1/3 thìa + 2 mL acid)', 'Khi đun nhẹ trên đèn cồn, bột CuO màu đen tan dần và xuất hiện dung dịch màu xanh.', '2CH₃COOH + CuO <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> (CH₃COO)₂Cu + H₂O')
          : lockedItem('3. Với bột CuO (đun nhẹ)', 'Cho 1/3 thìa CuO + 2 mL acid rồi đun nhẹ ở Phép thử 3.'),
        u.b27_naoh
          ? rxCard('4. Với base NaOH (1 mL + phenolphthalein)', 'Dung dịch NaOH 10% có phenolphthalein ban đầu màu hồng, nhỏ từ từ acetic acid 10% thì mất màu hồng do tạo muối và nước.', 'CH₃COOH + NaOH → CH₃COONa + H₂O')
          : lockedItem('4. Với base NaOH', 'Rót 1 mL NaOH + phenolphthalein rồi nhỏ từ từ acid ở Phép thử 4.'),
        u.b27_caco3
          ? rxCard('5. Với đá vôi đập nhỏ CaCO₃ (2 mL acid)', 'Đá vôi tan ra, có bọt khí CO₂ thoát ra (làm đục giọt nước vôi trong).', '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O')
          : lockedItem('5. Với đá vôi CaCO₃', 'Cho đá vôi tác dụng với 2 mL acetic acid ở Phép thử 5.'),
        u.b27_ester
          ? rxCard('6. Mở rộng tr.125–126: Tạo ester mùi thơm', 'Đun nóng acetic acid với alcohol có H₂SO₄ đặc làm xúc tác tạo ra ester có mùi thơm (như ethyl acetate hay propyl acetate có mùi quả lê).', 'CH₃COOH + C₂H₅OH <span class="chem-arrow"><span class="cond">H₂SO₄ đặc, t°</span><span>⇌</span></span> CH₃COOC₂H₅ + H₂O')
          : lockedItem('6. Phản ứng tạo ester mùi thơm', 'Thực hiện mục 6 (Tạo mùi Ester) trên thanh thí nghiệm.')
      ],
      notes: [
        '<strong>Cấu tạo phân tử:</strong> Công thức phân tử <code>C₂H₄O₂</code>, công thức cấu tạo <code>CH₃COOH</code>. So với alkane cùng số carbon (<code>C₂H₆</code>), phân tử có thêm nguyên tử O và nhóm <code>–COOH</code> gắn trực tiếp vào C quyết định tính chất acid.',
        '<strong>Ứng dụng tẩy cặn:</strong> Nhờ phản ứng hòa tan CaCO₃, giấm ăn (chứa acetic acid) dùng để tẩy sạch lớp cặn CaCO₃ bám ở đáy và thành ấm đun nước.',
        '<strong>Cách làm giấm (tr.125–126):</strong> Lên men hoa quả chín hoặc dung dịch rượu có độ cồn thấp.'
      ]
    },
    bai29: {
      badge: 'SGK KHTN 9 · Hoạt động tr.132',
      title: 'Bài 29: Carbohydrate — Glucose và Saccharose',
      count: [u.b29_tollens, u.b29_silver, u.b29_compare].filter(Boolean).length,
      total: 3,
      prep: [
        '<strong>Thí nghiệm chính (tr.132):</strong> Khoảng <strong>1 mL</strong> dung dịch AgNO₃ 1%, thêm từ từ dung dịch NH₃ 5% và lắc đều đến khi kết tủa tan hoàn toàn, thêm khoảng <strong>1 mL</strong> glucose 10%, lắc đều, đặt vào cốc nước nóng <strong>70–80 °C</strong> để yên khoảng <strong>5 phút</strong>.',
        '<strong>Đối chứng mở rộng:</strong> So sánh trực tiếp ống chứa Glucose 10% và ống chứa Saccharose 10% trong cùng điều kiện nước nóng 70–80 °C.'
      ],
      reactions: [
        u.b29_tollens
          ? rxCard('1. Hòa tan kết tủa bằng dung dịch NH₃ 5%', 'Nhỏ từ từ NH₃ 5% vào 1 mL AgNO₃ 1% và lắc đều: ban đầu xuất hiện kết tủa, nhỏ tiếp cho đến khi kết tủa tan hoàn toàn thành dung dịch trong suốt.')
          : lockedItem('1. Nhỏ NH₃ 5% vào 1 mL AgNO₃ 1%', 'Nhỏ từ từ NH₃ 5% đến khi kết tủa tan hết ở TN 1.'),
        u.b29_silver
          ? rxCard('2. Phản ứng của glucose tạo bạc kim loại', 'Sau khi đặt yên trong cốc nước nóng (70–80 °C) khoảng 5 phút, tạo thành lớp bạc kim loại sáng bóng bám trên thành ống nghiệm. (SGK trang 132 rút ra kết luận định tính, không yêu cầu ghi PTHH chi tiết.)')
          : lockedItem('2. Tráng bạc của Glucose ở 70–80 °C', 'Thêm 1 mL Glucose 10% và đặt yên trong cốc nước nóng ở TN 1.'),
        u.b29_compare
          ? rxCard('3. So sánh Glucose và Saccharose', 'Trong cùng cốc nước nóng 70–80 °C: Ống 1 (Glucose) tạo lớp bạc sáng bóng, còn Ống 2 (Saccharose) không phản ứng trực tiếp.')
          : lockedItem('3. So sánh Glucose và Saccharose', 'Thực hiện TN 2: So sánh Saccharose trên thanh thí nghiệm.')
      ],
      notes: [
        '<strong>Kết luận chuẩn SGK tr.132:</strong> Glucose có phản ứng hóa học với silver nitrate (AgNO₃) trong dung dịch ammonia (NH₃) tạo ra bạc kim loại.',
        '<strong>Liên hệ giữa Saccharose và Glucose:</strong> Do saccharose có phản ứng thủy phân tạo glucose nên các ứng dụng của glucose và saccharose tương tự nhau.',
        '<strong>Ứng dụng thực tiễn:</strong> Làm gương soi, sản xuất rượu, nước trái cây, thực phẩm, bánh kẹo và pha chế dịch truyền.'
      ]
    },
    bai18: {
      badge: 'SGK KHTN 9 · Hoạt động tr.89',
      title: 'Bài 18: Tính chất chung của kim loại',
      count: [u.b18_naCl2, u.b18_feCl2].filter(Boolean).length,
      total: 2,
      prep: [
        '<strong>TN 1 &amp; TN 2 (tr.89):</strong> Bình thu khí chlorine (Cl₂) màu vàng lục, mẩu natri (Na), dây sắt lò xo (Fe), muôi đốt hóa chất, đèn cồn.'
      ],
      reactions: [
        u.b18_naCl2
          ? rxCard('1. Natri tác dụng với khí chlorine', 'Natri nóng chảy cháy sáng chói trong bình khí Cl₂ tạo khói trắng là tinh thể muối sodium chloride (NaCl).', '2Na + Cl₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2NaCl')
          : lockedItem('1. Natri (Na) + Khí Cl₂', 'Đun nóng chảy Na trên đèn cồn rồi đưa vào bình khí Cl₂ ở TN 1.'),
        u.b18_feCl2
          ? rxCard('2. Sắt tác dụng với khí chlorine', 'Dây sắt nóng đỏ cháy sáng rực trong khí Cl₂ tạo khói màu nâu đỏ là muối iron(III) chloride (FeCl₃).', '2Fe + 3Cl₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2FeCl₃')
          : lockedItem('2. Sắt (Fe) + Khí Cl₂', 'Đốt nóng đỏ dây sắt lò xo rồi đưa vào bình khí Cl₂ ở TN 2.')
      ],
      notes: [
        '<strong>Tính chất hóa học chung:</strong> Hầu hết kim loại tác dụng với phi kim (như O₂, Cl₂, S) tạo thành oxide hoặc muối.',
        '<strong>Lưu ý hóa trị sắt:</strong> Sắt tác dụng với khí chlorine tạo muối sắt(III) (FeCl₃), khác với khi tác dụng với HCl tạo muối sắt(II) (FeCl₂).'
      ]
    },
    bai19: {
      badge: 'SGK KHTN 9 · Hoạt động tr.92–93',
      title: 'Bài 19: Dãy hoạt động hóa học',
      count: [u.b19_water, u.b19_acid, u.b19_salt].filter(Boolean).length,
      total: 3,
      prep: [
        '<strong>TN 1–3 (tr.92–93):</strong> Mẩu Na, đinh sắt (Fe), dây đồng (Cu), chậu nước, dung dịch HCl loãng, dung dịch AgNO₃ 2%.'
      ],
      reactions: [
        u.b19_water
          ? rxCard('1. Phản ứng với nước (Na, Fe, Cu)', 'Na phản ứng mãnh liệt chạy trên mặt nước, tỏa nhiệt và sủi bọt khí H₂; Fe và Cu không phản ứng với nước ở điều kiện thường.', '2Na + 2H₂O → 2NaOH + H₂↑')
          : lockedItem('1. So sánh Na, Fe, Cu với nước', 'Lần lượt thả Na, Fe, Cu vào nước ở TN 1.'),
        u.b19_acid
          ? rxCard('2. Phản ứng với dung dịch acid HCl', 'Sắt tan dần và sủi bọt khí không màu H₂; đồng không phản ứng với dung dịch HCl.', 'Fe + 2HCl → FeCl₂ + H₂↑')
          : lockedItem('2. So sánh Fe, Cu với HCl', 'Thả đinh Fe và dây Cu vào 2 ống đựng HCl ở TN 2.'),
        u.b19_salt
          ? rxCard('3. Phản ứng với dung dịch muối AgNO₃ 2%', 'Lớp bạc (Ag) trắng xám bám trên dây đồng, dung dịch dần chuyển màu xanh lam do tạo muối Cu(NO₃)₂.', 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓')
          : lockedItem('3. So sánh Cu với AgNO₃ 2%', 'Nhúng dây đồng lò xo vào ống AgNO₃ 2% ở TN 3.')
      ],
      notes: [
        '<strong>Thứ tự hoạt động hóa học rút ra:</strong> <code>Na &gt; Fe &gt; H &gt; Cu &gt; Ag</code>.',
        '<strong>Ý nghĩa dãy hoạt động:</strong> Kim loại đứng trước H đẩy được H₂ khỏi acid loãng; kim loại đứng trước (trừ K, Na, Ca...) đẩy được kim loại đứng sau khỏi dung dịch muối.'
      ]
    },
    bai30: {
      badge: 'SGK KHTN 9 · Hoạt động tr.136',
      title: 'Bài 30: Tinh bột và cellulose',
      count: [u.b30_iodine, u.b30_hydrolysis].filter(Boolean).length,
      total: 2,
      prep: [
        '<strong>TN 1 &amp; TN 2 (tr.136):</strong> Hồ tinh bột, dung dịch iodine (I₂), dung dịch HCl 2 M, cốc nước sôi cách thủy, ống nghiệm.'
      ],
      reactions: [
        u.b30_iodine
          ? rxCard('1. Phản ứng màu với iodine', 'Nhỏ dung dịch iodine vào hồ tinh bột lập tức xuất hiện màu xanh tím đặc trưng — dùng để nhận biết tinh bột.')
          : lockedItem('1. Hồ tinh bột + Iodine', 'Rót hồ tinh bột và nhỏ dung dịch iodine ở TN 1.'),
        u.b30_hydrolysis
          ? rxCard('2. Thủy phân tinh bột trong môi trường acid', 'Đun sôi hồ tinh bột có HCl 2 M làm tinh bột thủy phân thành glucose nên nhỏ iodine không còn hóa xanh tím; ống đối chứng không có acid vẫn hóa xanh tím.', '(C₆H₁₀O₅)ₙ + nH₂O <span class="chem-arrow"><span class="cond">H⁺, t°</span><span>→</span></span> nC₆H₁₂O₆')
          : lockedItem('2. Thủy phân tinh bột (HCl, t°)', 'Thêm HCl vào ống (1), đun cách thủy 2 ống rồi nhỏ iodine ở TN 2.')
      ],
      notes: [
        '<strong>Đặc điểm chung:</strong> Tinh bột và cellulose đều là polysaccharide có công thức chung <code>(C₆H₁₀O₅)ₙ</code>, đều bị thủy phân tạo thành glucose.',
        '<strong>Ứng dụng:</strong> Lương thực cung cấp năng lượng (tinh bột), sản xuất giấy, sợi vải, gỗ xây dựng (cellulose).'
      ]
    },
    bai31: {
      badge: 'SGK KHTN 9 · Hoạt động tr.139',
      title: 'Bài 31: Protein',
      count: [u.b31_protein].filter(Boolean).length,
      total: 1,
      prep: [
        '<strong>TN (tr.139):</strong> 3 ống nghiệm đựng dung dịch lòng trắng trứng (albumin), dung dịch HCl 1 M, đèn cồn.'
      ],
      reactions: [
        u.b31_protein
          ? rxCard('1. Sự đông tụ và đốt cháy protein', 'Ống (1) thêm HCl 1 M và ống (2) hơ nóng nhẹ đều làm lòng trắng trứng đông tụ thành kết tủa trắng đục; ống (3) đun nóng mạnh bị cháy đen và tỏa mùi khét đặc trưng (mùi tóc/lông cháy).')
          : lockedItem('1. Tính chất của lòng trắng trứng (Protein)', 'Thực hiện đủ cả 3 ống nghiệm lòng trắng trứng ở Bài 31.')
      ],
      notes: [
        '<strong>Nhận biết protein tự nhiên:</strong> Khi đốt cháy tơ tằm, len lông cừu, tóc... có mùi khét đặc trưng giống lông vũ cháy, khác với sợi bông (cellulose) hay sợi nylon.',
        '<strong>Sự đông tụ:</strong> Protein bị đông tụ dưới tác dụng của nhiệt độ cao, acid, base hoặc muối kim loại nặng.'
      ]
    }
  }[lid] || (() => {
    const meta = CURRICULUM.labLessons.find(l => l.id === lid) || CURRICULUM.labLessons.find(l => l.id === app.activeLessonId);
    const exps = meta?.experiments || [];
    const doneCnt = exps.filter(e => isExpDoneById(meta.id, e.id)).length;
    const isPhys = (meta?.subject || 'chem') === 'phys';
    const noteSet = [];
    exps.forEach(e => {
      const c = e.quizKey && QUIZ_BANK[e.quizKey]?.conclusion;
      if (c && !noteSet.includes(c)) noteSet.push(c);
    });
    return {
      isPhys,
      badge: `${isPhys ? 'Vật lí' : 'Hóa học'} Lớp ${meta?.grade || 9} · SGK KHTN KNTT`,
      title: meta ? `${meta.code}: ${meta.title}` : 'Sổ kiến thức KHTN',
      count: doneCnt,
      total: Math.max(1, exps.length),
      prep: exps.map((e, idx) => `<strong>${idx + 1}. ${e.shortLabel}:</strong> ${e.fullLabel}`),
      reactions: exps.map((e, idx) => {
        const poe = e.poeKey ? POE_BANK[e.poeKey] : null;
        const eq = e.quizKey && QUIZ_BANK[e.quizKey]?.conclusion;
        return isExpDoneById(meta.id, e.id)
          ? rxCard(`${idx + 1}. ${e.shortLabel}`, poe?.observation || eq || 'Đã hoàn thành thực hành thí nghiệm.')
          : lockedItem(`${idx + 1}. ${e.shortLabel}`, `Hãy thực hành "${e.shortLabel}" để mở khóa kết quả quan sát.`);
      }),
      notes: noteSet.length
        ? noteSet.map(c => `<strong>Kiến thức trọng tâm:</strong> ${c}`)
        : ['<strong>Lưu ý:</strong> Phần mềm giúp em chuẩn bị trước và ôn lại hiện tượng sau giờ học thực hành trên lớp.']
    };
  })();

  const sec1Title = DATA.isPhys ? '1 · Dụng cụ &amp; Mục tiêu thực hành' : '1 · Dụng cụ &amp; Hóa chất thực hành';
  const sec2Title = DATA.isPhys ? '2 · Hiện tượng quan sát &amp; Quy luật Vật lí' : '2 · Hiện tượng quan sát &amp; Phương trình hóa học';
  const sec3Title = DATA.isPhys ? '3 · Kiến thức cốt lõi &amp; Ứng dụng thực tiễn' : '3 · Bản chất cấu tạo, Kỹ thuật &amp; Ứng dụng thực tiễn';

  // Clean sequential 1 -> 2 -> 3 vertical flow so mobile & desktop reading order is 100% natural!
  wrap.innerHTML = `
    <div class="knowledge-container">
      <div class="glass-card" style="padding:16px 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <span class="badge-pill badge-sky">${DATA.badge}</span>
          <h2 style="margin:6px 0 0;font-size:1.22rem;font-weight:800;">${DATA.title}</h2>
        </div>
        <span class="badge-pill ${DATA.count === DATA.total ? 'badge-ready' : 'badge-amber'}" style="font-size:0.8rem;padding:5px 12px;">
          Đã khám phá ${DATA.count}/${DATA.total}
        </span>
      </div>

      <div class="glass-card kn-card">
        <div style="font-size:0.78rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent);">${sec1Title}</div>
        <ul class="kn-list">${DATA.prep.map(item => `<li>${item}</li>`).join('')}</ul>
      </div>

      <div class="glass-card kn-card">
        <div style="font-size:0.78rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent);">${sec2Title}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:10px;">
          ${DATA.reactions.join('')}
        </div>
      </div>

      <div class="glass-card kn-card">
        <div style="font-size:0.78rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent);">${sec3Title}</div>
        <ul class="kn-list">${DATA.notes.map(item => `<li>${item}</li>`).join('')}</ul>
      </div>
    </div>`;
}

function toggleAchievementSheet(force) {
  const sh = document.getElementById('achievementSheet');
  const bd = document.getElementById('achievementBackdrop');
  if (!sh || !bd) return;
  const isClosed = !sh.classList.contains('open');
  const open = typeof force === 'boolean' ? force : isClosed;
  if (open !== !isClosed) LabAudio.playGlassClick();
  if (open) {
    toggleKnowledgeSheet(false);
    toggleDockMoreMenu(false);
    toggleChecklistPopover(false);
    sh.classList.add('open');
    bd.classList.remove('hidden');
    document.getElementById('achDot')?.classList.add('hidden');
    document.getElementById('achMenuDot')?.classList.add('hidden');
    renderAchievementSheet();
  } else {
    sh.classList.remove('open');
    bd.classList.add('hidden');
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
      if (app.achievements[egg.id]) {
        return `<div class="glass-card" style="padding:13px;border-color:${egg.isHazard ? 'rgba(244,63,94,0.38)' : 'rgba(16,185,129,0.38)'};">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div style="display:flex;align-items:center;gap:7px;">${egg.isHazard ? SVG_ICONS.warn : SVG_ICONS.check}<span style="font-size:0.9rem;font-weight:800;">${egg.title}</span></div>
            <span class="badge-pill ${egg.isHazard ? 'badge-rose' : 'badge-ready'}">${egg.isHazard ? 'An toàn' : 'Kỹ thuật'} · ${egg.lesson}</span>
          </div>
          <p style="margin:6px 0 0;font-size:0.82rem;line-height:1.45;color:var(--text-secondary);">${egg.desc}</p>
        </div>`;
      }
      return `<div onclick="triggerLockedFeedback(this,'Thử thao tác theo gợi ý trong phòng thí nghiệm để kiểm chứng tình huống này!')" class="locked-surface" style="padding:13px;cursor:pointer;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span style="font-size:0.88rem;font-weight:700;opacity:0.82;">Tình huống thực hành · ${egg.lesson}</span>
          <span class="badge-pill badge-dev">${SVG_ICONS.lockSm} Chưa thử</span>
        </div>
        <p style="margin:6px 0 0;font-size:0.8rem;font-style:italic;opacity:0.78;">Gợi ý: ${egg.hint}</p>
      </div>`;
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
  if (!btn || !lbl) return;
  const pk = getActivePoeKey();
  const entry = app.telemetry.poe[pk];
  const expDone = isExpDoneById(app.activeLessonId, app.activeExp);
  if (entry) {
    btn.style.background = expDone ? (entry.correct ? 'var(--emerald-soft)' : 'var(--amber-soft)') : 'var(--accent-soft)';
    btn.style.color = expDone ? (entry.correct ? 'var(--emerald-text)' : 'var(--amber-text)') : 'var(--accent)';
    lbl.textContent = expDone ? (entry.correct ? 'Đoán đúng ✓' : 'Xem kết quả') : 'Đã đoán';
  } else {
    btn.style.background = 'var(--amber-soft)';
    btn.style.color = 'var(--amber-text)';
    lbl.textContent = 'Đoán kết quả';
  }
}

function openPoeModal() {
  LabAudio.playGlassClick();
  closeAllAuxiliaryOverlays();
  renderPoeModalBody();
  presentModal('poeBackdrop', 'poeModal');
}

function closePoeModal() {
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
  if (!item || !body) return;

  const expMeta = getActiveExpMeta();
  if (sub && expMeta) sub.textContent = expMeta.fullLabel;

  const saved = app.telemetry.poe[pk];
  const expDone = isExpDoneById(app.activeLessonId, app.activeExp);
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
            ? '<strong>Đã lưu lựa chọn của em!</strong> Hãy làm thí nghiệm ngay để xem kết quả thực tế có giống em đoán không nhé.'
            : 'Hãy chọn 1 đáp án em đoán trước khi làm thí nghiệm.'}
        </div>
        <button onclick="closePoeModal()" class="primary-cta btn-press" style="padding:9px 16px;font-size:0.84rem;">
          <span>${saved ? 'Bắt đầu làm ngay' : 'Đóng'}</span>
          ${SVG_ICONS.arrowRight}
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
    const nxt = bank.nextAction;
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
          <button onclick="closeQuizModal(); openReportModal();" class="secondary-cta btn-press">Xem Phiếu báo cáo</button>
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
  { lesson: 'Lớp 9 · Bài 26', expId: 'tn2', lessonId: 'bai26', poeKey: 'bai26_tn2', name: 'TN 2: Ethylic alcohol + Sodium (Na)', eq: '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑', obs: 'Mẩu Na tan dần, sủi bọt khí H₂ (nổ tiếng "PỐP!" với đóm cháy).' },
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
  { lesson: 'Vật lí 7 · Bài 18', expId: 'tn1', lessonId: 'vl7_b18', poeKey: 'vl7_b18_tn1', name: 'Kim nam châm tự do', eq: 'Định hướng Bắc – Nam địa lí', obs: 'Khi cân bằng tự do, kim nam châm luôn chỉ hướng Bắc – Nam.' },
  { lesson: 'Vật lí 7 · Bài 19', expId: 'tn1', lessonId: 'vl7_b19', poeKey: 'vl7_b19_tn1', name: 'TN 1: Thí nghiệm Oersted', eq: 'Dòng điện sinh ra từ trường', obs: 'Đóng công tắc K làm kim nam châm dưới dây dẫn bị lệch khỏi vị trí ban đầu.' },
  { lesson: 'Vật lí 7 · Bài 19', expId: 'tn2', lessonId: 'vl7_b19', poeKey: 'vl7_b19_tn2', name: 'TN 2: Từ phổ bằng mạt sắt', eq: 'Hình ảnh trực quan của từ trường', obs: 'Mạt sắt xếp thành các đường cong nối hai cực, dày nhất ở gần hai cực nam châm.' },
  { lesson: 'Vật lí 7 · Bài 19', expId: 'tn3', lessonId: 'vl7_b19', poeKey: 'vl7_b19_tn3', name: 'TN 3: Đường sức từ & Chiều', eq: 'Ngoài nam châm: ra cực Bắc (N), vào cực Nam (S)', obs: 'Kim nam châm thử định hướng tiếp tuyến theo chiều từ cực N sang cực S.' },
  { lesson: 'Vật lí 8 · Bài 22', expId: 'tn1', lessonId: 'vl8_b22', poeKey: 'vl8_b22_tn1', name: 'Mạch điện đơn giản', eq: 'Mạch kín + Khóa K đóng → Có dòng điện', obs: 'Nối kín mạch và đóng công tắc K thì bóng đèn phát sáng.' },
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
  saveLearningProgress();
}

function openReportModal() {
  LabAudio.playGlassClick();
  closeAllAuxiliaryOverlays();
  renderReportModalBody();
  presentModal('reportBackdrop', 'reportModal');
}

function closeReportModal() {
  dismissModal('reportBackdrop', 'reportModal');
}

function renderReportModalBody() {
  const body = document.getElementById('reportModalBody');
  if (!body) return;
  const m = getTelemetryMetrics();

  body.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;">
      <input type="text" value="${escapeHtml(app.telemetry.studentName)}" oninput="updateStudentProfileField('name', this.value)" placeholder="Họ và tên học sinh (in trên phiếu)..." class="lab-text-input" />
      <input type="text" value="${escapeHtml(app.telemetry.studentClass)}" oninput="updateStudentProfileField('class', this.value)" placeholder="Lớp / Trường THCS (vd: 9A1 - THCS...)" class="lab-text-input" />
    </div>

    <div class="metric-grid-4">
      <div class="glass-card metric-tile">
        <span class="metric-lbl">Thí nghiệm đã làm</span>
        <span class="metric-val" style="color:var(--accent);">${m.expDone} / ${m.expTotal}</span>
      </div>
      <div class="glass-card metric-tile">
        <span class="metric-lbl">Đoán trước đúng</span>
        <span class="metric-val" style="color:var(--emerald);">${m.poeCorrect} / ${m.poeTotal || 0}</span>
      </div>
      <div class="glass-card metric-tile">
        <span class="metric-lbl">Điểm câu hỏi</span>
        <span class="metric-val" style="color:var(--indigo-text);">${m.quizTotal > 0 ? `${m.quizEarned} / ${m.quizTotal}` : '0 / 0'}</span>
      </div>
      <div class="glass-card metric-tile">
        <span class="metric-lbl">Thời gian &amp; Mẹo an toàn</span>
        <span class="metric-val" style="font-size:1.05rem;">${m.durationText} · ${m.achCount}/${m.achTotal}</span>
      </div>
    </div>

    <div class="knowledge-table-wrap" style="max-height:300px;overflow-y:auto;">
      <table class="knowledge-table">
        <thead>
          <tr>
            <th>Thí nghiệm</th>
            <th>Trạng thái</th>
            <th>Đoán trước</th>
            <th>Hiện tượng &amp; Công thức / Phương trình</th>
          </tr>
        </thead>
        <tbody>
          ${REPORT_EXP_SUMMARY.map(row => {
            const done = isExpDoneById(row.lessonId, row.expId);
            const poe = app.telemetry.poe[row.poeKey];
            const poeTxt = poe ? (poe.correct ? 'Đoán đúng' : 'Đã xem lại') : 'Chưa đoán';
            return `<tr>
              <td style="font-weight:700;color:var(--text-primary);">${row.lesson}<br/><span style="font-weight:500;font-size:0.8rem;color:var(--text-secondary);">${row.name}</span></td>
              <td><span class="badge-pill ${done ? 'badge-ready' : 'badge-dev'}">${done ? 'Đã xong' : 'Chưa làm'}</span></td>
              <td><span class="badge-pill ${poe ? (poe.correct ? 'badge-ready' : 'badge-amber') : 'badge-dev'}">${poeTxt}</span></td>
              <td style="font-size:0.8rem;">${done ? `<div>${row.obs}</div><div style="font-weight:700;color:var(--text-primary);margin-top:2px;">${row.eq}</div>` : '<em style="color:var(--text-muted);">Làm xong thí nghiệm sẽ tự động điền kết quả vào đây.</em>'}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>

    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:4px;">
      <span style="font-size:0.76rem;color:var(--text-muted);">Có thể in trực tiếp ra giấy A4 hoặc tải bảng điểm mở bằng Excel.</span>
      <div style="display:flex;flex-wrap:wrap;gap:9px;">
        <button onclick="exportTelemetryCSV()" class="secondary-cta btn-press" style="padding:10px 15px;font-size:0.84rem;">
          Tải bảng điểm (Excel)
        </button>
        <button onclick="printLabReport()" class="primary-cta btn-press" style="padding:10px 18px;font-size:0.84rem;">
          In phiếu bài làm
        </button>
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
  const m = getTelemetryMetrics();
  const nowStr = new Date().toLocaleDateString('vi-VN');
  const sName = escapeHtml(app.telemetry.studentName || '................................................');
  const sClass = escapeHtml(app.telemetry.studentClass || '........................');

  sheet.innerHTML = `
    <div class="pw-header">
      <div>
        <div style="font-size:10pt;font-weight:700;text-transform:uppercase;">AR LAB – PHÒNG THÍ NGHIỆM KHTN &amp; HÓA HỌC ẢO THCS</div>
        <div style="font-size:15pt;font-weight:800;margin-top:2px;">PHIẾU BÁO CÁO THỰC HÀNH THÍ NGHIỆM (LỚP 6 – LỚP 9)</div>
        <div style="font-size:9.5pt;margin-top:2px;">Chương trình GDPT 2018 · Bộ sách Kết nối tri thức với cuộc sống</div>
      </div>
      <div style="text-align:right;font-size:9.5pt;">
        <div><strong>Ngày thực hành:</strong> ${nowStr}</div>
        <div><strong>Thời lượng:</strong> ${m.durationText}</div>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;gap:16px;margin-bottom:10px;font-size:10.5pt;">
      <div><strong>Họ và tên học sinh:</strong> ${sName}</div>
      <div><strong>Lớp / Trường:</strong> ${sClass}</div>
    </div>

    <div style="padding:8px 10px;border:1px solid #94a3b8;border-radius:6px;margin-bottom:12px;font-size:9.5pt;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
      <span><strong>Thí nghiệm hoàn thành:</strong> ${m.expDone}/${m.expTotal}</span>
      <span><strong>Đoán trước đúng:</strong> ${m.poeCorrect}/${m.poeTotal}</span>
      <span><strong>Điểm câu hỏi:</strong> ${m.quizEarned}/${m.quizTotal}</span>
      <span><strong>Mẹo an toàn đã biết:</strong> ${m.achCount}/${m.achTotal}</span>
    </div>

    <table class="pw-table">
      <thead>
        <tr>
          <th style="width:24%;">Bài &amp; Thí nghiệm</th>
          <th style="width:13%;">Kết quả</th>
          <th style="width:15%;">Đoán trước</th>
          <th style="width:48%;">Hiện tượng quan sát &amp; Công thức / Phương trình</th>
        </tr>
      </thead>
      <tbody>
        ${REPORT_EXP_SUMMARY.map(row => {
          const done = isExpDoneById(row.lessonId, row.expId);
          const poe = app.telemetry.poe[row.poeKey];
          const poeTxt = poe ? (poe.correct ? 'Đoán đúng' : 'Đã xem lại') : '—';
          return `<tr>
            <td><strong>${row.lesson}</strong><br/>${row.name}</td>
            <td>${done ? 'Hoàn thành' : 'Chưa thực hiện'}</td>
            <td>${poeTxt}</td>
            <td>${done ? `${row.obs}<br/><strong>Kết luận:</strong> ${row.eq}` : '........................................................................'}</td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>

    <div style="display:flex;justify-content:space-between;margin-top:18px;font-size:10pt;">
      <div style="width:56%;border:1px dashed #64748b;padding:8px 10px;min-height:74px;">
        <strong>Nhận xét của Giáo viên bộ môn:</strong>
      </div>
      <div style="width:38%;text-align:center;">
        <div><strong>Học sinh thực hành</strong></div>
        <div style="font-size:9pt;font-style:italic;">(Ký và ghi rõ họ tên)</div>
      </div>
    </div>`;

  window.print();
}

function exportTelemetryCSV() {
  LabAudio.playGlassClick();
  const m = getTelemetryMetrics();
  const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

  const lines = [
    ['Chi so Thuc nghiem Su pham AR LAB', 'Gia tri'].map(csvEsc).join(','),
    ['Ho va ten hoc sinh', app.telemetry.studentName || 'Khong ghi ten'].map(csvEsc).join(','),
    ['Lop / Truong', app.telemetry.studentClass || 'Khong ghi lop'].map(csvEsc).join(','),
    ['Thoi diem xuat bao cao', new Date().toISOString()].map(csvEsc).join(','),
    ['Thoi gian thuc hanh tich luy (giay)', Math.round(app.telemetry.activeSeconds || 0)].map(csvEsc).join(','),
    ['So thi nghiem hoan thanh', `${m.expDone}/${m.expTotal}`].map(csvEsc).join(','),
    ['So du doan POE chinh xac', `${m.poeCorrect}/${m.poeTotal}`].map(csvEsc).join(','),
    ['Tong diem trac nghiem cao nhat', `${m.quizEarned}/${m.quizTotal}`].map(csvEsc).join(','),
    ['So tinh huong an toan & ky thuat da kham pha', `${m.achCount}/${m.achTotal}`].map(csvEsc).join(','),
    ['So canh bao an toan phat sinh', app.telemetry.safetyWarnings || 0].map(csvEsc).join(','),
    ['So luot bam Lam lai', app.telemetry.resetsCount || 0].map(csvEsc).join(','),
    '',
    ['Bai hoc', 'Thi nghiem', 'Hoan thanh', 'Du doan POE', 'Phuong trinh hoa hoc'].map(csvEsc).join(',')
  ];

  REPORT_EXP_SUMMARY.forEach(row => {
    const done = isExpDoneById(row.lessonId, row.expId);
    const poe = app.telemetry.poe[row.poeKey];
    const poeTxt = poe ? (poe.correct ? 'Dung' : 'Sai (Da dieu chinh)') : 'Chua du doan';
    lines.push([row.lesson, row.name, done ? 'Co' : 'Chua', poeTxt, row.eq].map(csvEsc).join(','));
  });

  // Prepend UTF-8 BOM so Microsoft Excel on Windows opens Vietnamese text cleanly!
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `AR_LAB_SoLieu_KHKT_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Đã tải xuống bảng điểm Excel!', 'check');
}

// =========================================================================
// 11. HELP MODE, VOICE GUIDE, FULLSCREEN & AUTO-DEMO
// =========================================================================
function toggleHelpMode(force) {
  LabAudio.playGlassClick();
  toggleChecklistPopover(false);
  toggleDockMoreMenu(false);
  const next = typeof force === 'boolean' ? force : !app.helpMode;
  app.helpMode = next;
  const btn = document.getElementById('helpDockBtn');
  if (btn) {
    btn.classList.toggle('is-active', next);
    btn.setAttribute('aria-pressed', next ? 'true' : 'false');
  }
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

function updateHintText(force = false) {
  if (!app.helpMode) return;
  const step = getActiveLabModule().getNextStep(app.activeExp, app.unlocked);
  const steps = getActiveLabModule().getChecklist(app.activeExp);
  const doneCount = steps.filter(s => s.done).length;
  const badgeEl = document.getElementById('hintStepBadge');
  if (badgeEl) {
    if (doneCount >= steps.length) {
      badgeEl.textContent = 'Hoàn thành';
      badgeEl.className = 'badge-pill badge-ready';
    } else {
      badgeEl.textContent = `Bước ${doneCount + 1}/${steps.length}`;
      badgeEl.className = 'badge-pill badge-sky';
    }
  }
  if (!force && step.text === lastHintText) return;
  lastHintText = step.text;
  const el = document.getElementById('hintText');
  if (el) el.textContent = step.text;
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
  const keys = map[app.activeLessonId]?.[app.activeExp] || [];
  keys.forEach(k => { app.unlocked[k] = true; });
  const qk = getActiveQuizKey();
  app.quiz.completed[qk] = true;
  app.quiz.notifiedReady[qk] = true;

  // Mark current run checklist steps done visually
  const mod = getActiveLabModule();
  if (app.activeLessonId === 'bai26' && mod[app.activeExp]?.run) {
    Object.keys(mod[app.activeExp].run).forEach(k => { mod[app.activeExp].run[k] = true; });
  } else if (mod.s?.[app.activeLessonId]?.run) {
    Object.keys(mod.s[app.activeLessonId].run).forEach(k => { mod.s[app.activeLessonId].run[k] = true; });
  } else if (mod.s?.[app.activeExp]?.run) {
    Object.keys(mod.s[app.activeExp].run).forEach(k => { mod.s[app.activeExp].run[k] = true; });
  } else if (mod.s?.run) {
    Object.keys(mod.s.run).forEach(k => { mod.s.run[k] = true; });
  }

  saveLearningProgress();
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
  LabAudio.playGlassClick();
  getActiveLabModule().init(app.activeExp);
  particles = [];
  dismissTopBanner('dangerBanner', true);
  dismissTopBanner('easterBanner', true);
  lastChecklistKey = '';
  renderChecklist(true);

  app.helpMode = true;
  presentTopBanner('hintPill');
  app.autoDemo = { active: true, phase: 0, t: 0 };
  document.getElementById('autoDemoBtn').innerHTML = `${SVG_ICONS.pause}<span>Dừng mẫu</span>`;
  updateHintText(true);
}

function stopAutoDemo() {
  app.autoDemo.active = false;
  const btn = document.getElementById('autoDemoBtn');
  if (btn) btn.innerHTML = `${SVG_ICONS.play}<span>Tự làm mẫu</span>`;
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
      if (Math.abs(b.angle) < 0.08) b.pourDir = b.x <= cfg.targetX ? 1 : -1;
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
  if (body) {
    body.innerHTML = `
      <div class="glass-card" style="padding:13px 15px;border-left:3.5px solid var(--accent);">
        <div style="font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent);margin-bottom:4px;">1 · Mục tiêu thí nghiệm</div>
        <div style="font-size:0.9rem;line-height:1.5;color:var(--text-primary);">${data.goal}</div>
      </div>
      <div class="glass-card" style="padding:13px 15px;border-left:3.5px solid var(--amber);">
        <div style="font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--amber);margin-bottom:4px;">2 · Thí nghiệm đang làm gì?</div>
        <div style="font-size:0.9rem;line-height:1.5;color:var(--text-primary);">${data.doing}</div>
      </div>
      <div class="glass-card" style="padding:13px 15px;border-left:3.5px solid var(--emerald);">
        <div style="font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--emerald);margin-bottom:4px;">3 · Hướng tới điều gì?</div>
        <div style="font-size:0.9rem;line-height:1.5;color:var(--text-primary);">${data.outcome}</div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;margin-top:4px;">
        <button onclick="closeExpIntroModal(); openPoeModal();" class="secondary-cta btn-press" style="padding:10px 16px;font-size:0.86rem;">
          Đoán kết quả trước
        </button>
        <button onclick="closeExpIntroModal()" class="primary-cta btn-press" style="padding:10px 20px;font-size:0.86rem;">
          Bắt đầu thí nghiệm
        </button>
      </div>`;
  }
  document.getElementById('expIntroBackdrop')?.classList.remove('hidden');
  document.getElementById('expIntroModal')?.classList.remove('hidden');
}

function closeExpIntroModal() {
  document.getElementById('expIntroBackdrop')?.classList.add('hidden');
  document.getElementById('expIntroModal')?.classList.add('hidden');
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
  if (LabAudio.bgmEnabled) LabAudio.ensureBgmStarted();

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
      maybeShowExpIntro();
    }
  }, 520);
}

function isAnyBlockingModalOpen() {
  return (
    app.quiz.open ||
    app.incidentLocked ||
    LabMinigame.active ||
    !getCachedEl('startMenuOverlay')?.classList.contains('hidden') ||
    !getCachedEl('expIntroModal')?.classList.contains('hidden') ||
    !getCachedEl('poeModal')?.classList.contains('hidden') ||
    !getCachedEl('periodicModal')?.classList.contains('hidden') ||
    !getCachedEl('reportModal')?.classList.contains('hidden') ||
    !getCachedEl('musicModal')?.classList.contains('hidden') ||
    !getCachedEl('arGuideModal')?.classList.contains('hidden') ||
    !getCachedEl('settingsModal')?.classList.contains('hidden')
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
    app.drag.target = res.target;
    app.drag.offX = Number.isFinite(res.obj.x) ? res.obj.x - p.x : 0;
    app.drag.offY = (Number.isFinite(res.obj.y) ? res.obj.y - p.y : 0) - (isTouch ? 18 : 0);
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

  const knowledgePageEl = getCachedEl('knowledgePage');
  const knowledgeOpen = !!(knowledgePageEl && !knowledgePageEl.classList.contains('hidden'));

  if (!document.hidden && !knowledgeOpen && !app.activeWipLessonId) {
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

  // Skip hidden canvas simulation & drawing while Knowledge Studio, Blueprint view, or background tab hides stage
  if (document.hidden || knowledgeOpen || app.activeWipLessonId) {
    requestAnimationFrame(mainLoop);
    return;
  }

  const mod = getActiveLabModule();
  if (LabMinigame.active) {
    LabMinigame.update(dt);
    mod.update(app.activeExp, dt, app.drag.target, app.autoDemo.active, labHelpers);
  } else if (app.autoDemo.active) {
    const demoDt = dt * 0.55;
    app.autoDemo.t += demoDt;
    mod.updateAutoDemo(app.activeExp, app.autoDemo, demoDt, labHelpers);
    mod.update(app.activeExp, demoDt, app.drag.target, app.autoDemo.active, labHelpers);
  } else {
    mod.update(app.activeExp, dt, app.drag.target, app.autoDemo.active, labHelpers);
  }
  updateParticles(dt, now);

  renderChecklist();
  if (app.helpMode) updateHintText();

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
    if (app.helpMode) drawGuidanceOverlay(ctx, mod.getNextStep(app.activeExp, app.unlocked), now);
    if (app.hoverLabel) drawTooltip(ctx, app.hoverLabel, isDark, VW);
  }

  ctx.restore();

  if (app.inputMode === 'ar' && typeof LabARCamera !== 'undefined') {
    LabARCamera.drawOverlay(ctx, view.w, view.h);
  }
  } catch (err) {
    console.error('[AR LAB mainLoop error]', err);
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
      if (app.timeAccum >= 1) {
        app.telemetry.activeSeconds = (app.telemetry.activeSeconds || 0) + Math.floor(app.timeAccum);
        app.timeAccum %= 1;
        saveLearningProgress();
      }
      if (saveSettingsTimer) {
        clearTimeout(saveSettingsTimer);
        saveSettingsTimer = null;
        saveSettings();
      }
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) flushTelemetryNow();
    });
    window.addEventListener('pagehide', flushTelemetryNow);

    const unlockAudioNow = () => {
      if (!LabAudio.ctx || LabAudio.ctx.state !== 'running') LabAudio.init();
      if (LabAudio.bgmEnabled && (!LabAudio.bgmAudio || LabAudio.bgmAudio.paused)) {
        LabAudio.ensureBgmStarted();
      }
    };
    document.addEventListener('click', unlockAudioNow, { passive: true });
    document.addEventListener('keydown', unlockAudioNow, { passive: true });
    document.addEventListener('pointerdown', (ev) => {
      unlockAudioNow();
      const menu = document.getElementById('dockMoreMenu');
      const mBtn = document.getElementById('dockMoreBtn');
      if (menu && !menu.classList.contains('hidden') && !menu.contains(ev.target) && (!mBtn || !mBtn.contains(ev.target))) {
        menu.classList.add('hidden');
      }
      const cp = document.getElementById('checklistPanel');
      const cBtn = document.getElementById('hintStepBadge');
      if (cp && !cp.classList.contains('hidden') && !cp.contains(ev.target) && (!cBtn || !cBtn.contains(ev.target))) {
        cp.classList.add('hidden');
        app.checklistOpen = false;
      }
    }, { passive: true });

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('keydown', (ev) => {
      const startOverlay = document.getElementById('startMenuOverlay');
      if (startOverlay && !startOverlay.classList.contains('hidden')) {
        if (ev.code === 'Enter' || ev.code === 'Space') {
          ev.preventDefault();
          startLabFromMenu();
        }
        return;
      }
      if (ev.shiftKey && ev.code === 'KeyK') {
        ev.preventDefault();
        teacherFastTrackCurrentExp();
      } else if (ev.code === 'Space' && LabMinigame.active) {
        ev.preventDefault();
        LabMinigame.trigger();
      } else if (ev.code === 'Escape') {
        if (LabMinigame.active) LabMinigame.close();
        else if (app.quiz.open) closeQuizModal();
        else if (!document.getElementById('expIntroModal')?.classList.contains('hidden')) closeExpIntroModal();
        else if (!document.getElementById('poeModal')?.classList.contains('hidden')) closePoeModal();
        else if (!document.getElementById('periodicModal')?.classList.contains('hidden')) closePeriodicModal();
        else if (!document.getElementById('reportModal')?.classList.contains('hidden')) closeReportModal();
        else if (!document.getElementById('musicModal')?.classList.contains('hidden')) closeMusicPlayerModal();
        else if (!document.getElementById('arGuideModal')?.classList.contains('hidden')) closeArGuideModal();
        else if (!document.getElementById('settingsModal')?.classList.contains('hidden')) closeSettingsModal();
        else if (!document.getElementById('knowledgePage')?.classList.contains('hidden')) toggleKnowledgeSheet(false);
        else if (document.getElementById('achievementSheet')?.classList.contains('open')) toggleAchievementSheet(false);
        else if (document.getElementById('leftSidebar')?.classList.contains('open')) toggleSidebar(false);
        else if (!document.getElementById('dockMoreMenu')?.classList.contains('hidden')) toggleDockMoreMenu(false);
        else if (!document.getElementById('checklistPanel')?.classList.contains('hidden')) toggleChecklistPopover(false);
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
