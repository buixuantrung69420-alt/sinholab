/* ==========================================================================
   SinHoLab v2.0 — Core Engine, Mobile Camera, Dirty-Checked UI & Main Loop
   Zero getBoundingClientRect() in rAF · Zero redundant innerHTML churn
   ========================================================================== */

const VW = 1000, VH = 580;
let canvas, ctx;
let view = { w: 1000, h: 580, left: 0, top: 0, scale: 1, ox: 0, oy: 0, dpr: 1, isMobile: false };

const app = {
  theme: 'light',
  fontSize: 'md',
  glassEnabled: true,
  incidentLocked: false,
  creditsTaps: 0,
  creditsUnlocked: false,
  activeGrade: 9,
  activeLessonId: 'bai26',
  activeExp: 'tn1',
  helpMode: false,
  checklistOpen: false,
  checklistSeen: false,
  autoDemo: { active: false, phase: 0, t: 0 },
  drag: { target: null, offX: 0, offY: 0, startX: 0, startY: 0, moved: false, isTouch: false },
  hoverLabel: null,
  shake: 0,
  easterCooldown: 0,

  // Discovered concepts across Bài 26, Bài 27, Bài 29
  unlocked: {
    b26_blueFlame: false, b26_exothermic: false, b26_naReaction: false, b26_h2Pop: false,
    b27_litmus: false, b27_mg: false, b27_cuo: false, b27_naoh: false, b27_caco3: false,
    b29_tollens: false, b29_silver: false
  },
  achievements: {},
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
let lastChecklistKey = '';
let lastHintText = '';
let isInitialized = false;

// =========================================================================
// 1. LESSON ROUTER HELPERS
// =========================================================================
function getActiveLessonMeta() {
  return CURRICULUM.labLessons.find(l => l.id === app.activeLessonId) || CURRICULUM.labLessons.find(l => l.id === 'bai26');
}

function getActiveLabModule() {
  if (app.activeLessonId === 'bai27') return LabBai27;
  if (app.activeLessonId === 'bai29') return LabBai29;
  return LabBai26;
}

function getActiveQuizKey() {
  const meta = getActiveLessonMeta();
  if (!meta || !meta.experiments) return 'bai26_tn1';
  const exp = meta.experiments.find(e => e.id === app.activeExp) || meta.experiments[0];
  return exp.quizKey;
}

function isBai26TN2Unlocked() {
  return !!(app.unlocked.b26_blueFlame && app.unlocked.b26_exothermic && app.quiz.completed.bai26_tn1);
}

function isCurrentExpCompleted() {
  return getActiveLabModule().isCompleted(app.activeExp, app.unlocked);
}

// =========================================================================
// 2. SMOOTH UI TRANSITIONS (PURE TRANSFORM/OPACITY — ZERO BLUR STUTTER)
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
  bd.classList.remove('hidden', 'anim-fade-out', 'anim-fade-in');
  md.classList.remove('hidden', 'anim-modal-out', 'anim-modal-in');
  void md.offsetWidth;
  bd.classList.add('anim-fade-in');
  md.classList.add('anim-modal-in');
}

function dismissModal(backdropId, modalId, onDone) {
  const bd = document.getElementById(backdropId);
  const md = document.getElementById(modalId);
  if (!bd || !md || md.classList.contains('hidden')) {
    if (onDone) onDone();
    return;
  }
  bd.classList.remove('anim-fade-in');
  md.classList.remove('anim-modal-in');
  bd.classList.add('anim-fade-out');
  md.classList.add('anim-modal-out');
  setTimeout(() => {
    bd.classList.remove('anim-fade-out');
    md.classList.remove('anim-modal-out');
    bd.classList.add('hidden');
    md.classList.add('hidden');
    if (onDone) onDone();
  }, 220);
}

// =========================================================================
// 3. SETTINGS & PERSISTENCE (THEME CENTRALIZED IN GENERAL SETTINGS!)
// =========================================================================
function loadSettings() {
  try {
    const raw = localStorage.getItem('sinholab_settings_v2') || localStorage.getItem('sinholab_settings_v1');
    if (raw) {
      const p = JSON.parse(raw);
      if (p.theme === 'dark' || p.theme === 'light') app.theme = p.theme;
      if (['sm', 'md', 'lg'].includes(p.fontSize)) app.fontSize = p.fontSize;
      if (typeof p.glassEnabled === 'boolean') app.glassEnabled = p.glassEnabled;
      if (typeof p.soundEnabled === 'boolean') LabAudio.enabled = p.soundEnabled;
    }
  } catch (e) {}
  document.documentElement.setAttribute('data-theme', app.theme);
  document.documentElement.setAttribute('data-font', app.fontSize);
  document.documentElement.setAttribute('data-glass', app.glassEnabled ? 'on' : 'off');
}

function saveSettings() {
  try {
    localStorage.setItem('sinholab_settings_v2', JSON.stringify({
      theme: app.theme,
      fontSize: app.fontSize,
      glassEnabled: app.glassEnabled,
      soundEnabled: LabAudio.enabled
    }));
  } catch (e) {}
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
  showToast('Đã cập nhật cỡ chữ hiển thị', 'info');
}

function toggleSound() {
  LabAudio.enabled = !LabAudio.enabled;
  if (!LabAudio.enabled) LabAudio.stopLoops();
  else LabAudio.playGlassClick();
  saveSettings();
  updateSettingsUI();
  showToast(LabAudio.enabled ? 'Đã bật âm thanh thí nghiệm' : 'Đã tắt âm thanh thí nghiệm', 'info');
}

function toggleGlassBlur() {
  LabAudio.playGlassClick();
  app.glassEnabled = !app.glassEnabled;
  document.documentElement.setAttribute('data-glass', app.glassEnabled ? 'on' : 'off');
  saveSettings();
  updateSettingsUI();
  showToast(app.glassEnabled ? 'Đã bật chế độ kính tự động' : 'Đã bật chế độ hiệu năng tối đa', 'info');
}

function openSettingsModal() {
  LabAudio.playGlassClick();
  toggleKnowledgeSheet(false);
  toggleAchievementSheet(false);
  toggleChecklistPopover(false);
  updateSettingsUI();
  presentModal('settingsBackdrop', 'settingsModal');
}

function closeSettingsModal() {
  dismissModal('settingsBackdrop', 'settingsModal');
}

function updateSettingsUI() {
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
  const gBtn = document.getElementById('setGlassToggle');
  if (gBtn) {
    gBtn.textContent = app.glassEnabled ? 'Tự động' : 'Tối đa mượt';
    gBtn.classList.toggle('on', app.glassEnabled);
  }
}

function handleCreditsIconTap() {
  LabAudio.playGlassClick();
  const btn = document.getElementById('creditsSecretBtn');
  const box = document.getElementById('creditsRevealBox');
  if (!btn || !box) return;
  if (app.creditsUnlocked) {
    box.classList.toggle('hidden');
    return;
  }
  app.creditsTaps++;
  btn.classList.remove('anim-shake');
  void btn.offsetWidth;
  btn.classList.add('anim-shake');
  if (app.creditsTaps >= 3) {
    app.creditsUnlocked = true;
    box.classList.remove('hidden');
    showToast('Đã mở thông tin Credits!', 'check');
  }
}

function loadAchievements() {
  try {
    const raw = localStorage.getItem('sinholab_achievements_v1');
    if (raw) app.achievements = JSON.parse(raw) || {};
  } catch (e) { app.achievements = {}; }
}

function saveAchievements() {
  try { localStorage.setItem('sinholab_achievements_v1', JSON.stringify(app.achievements)); } catch (e) {}
}

function resetAchievementsData() {
  LabAudio.playGlassClick();
  app.achievements = {};
  saveAchievements();
  renderAchievementSheet();
  showToast('Đã xóa dữ liệu thành tích', 'info');
}

// =========================================================================
// 4. RESPONSIVE CANVAS & PORTRAIT MOBILE CAMERA
// =========================================================================
let resizeRaf = 0;
function scheduleResize() {
  if (resizeRaf) return;
  resizeRaf = requestAnimationFrame(() => {
    resizeRaf = 0;
    resizeCanvas();
  });
}

function resizeCanvas() {
  const wrap = document.getElementById('canvasWrapper');
  if (!wrap || !canvas) return;
  const rect = wrap.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;

  view.isMobile = rect.width < 768;
  // Smart DPR cap: crisp OLED visuals without 4x overdraw stalls on flagship phones
  const dprCap = view.isMobile ? 1.75 : 2;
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

  // Portrait-optimized framing: tighten horizontal margin slightly so lab glassware
  // fills the phone screen larger & sits cleanly between top bar and mobile bottom dock!
  const isPortrait = rect.height > rect.width * 1.05;
  const effectiveVW = isPortrait ? 905 : VW;
  const topSafe = view.isMobile ? 104 : 68;
  const botSafe = view.isMobile ? 124 : 76;
  const availH = Math.max(240, rect.height - topSafe - botSafe);

  const scaleX = rect.width / effectiveVW;
  const scaleY = availH / (VH - 40);
  view.scale = Math.min(scaleX, scaleY);
  view.ox = rect.width * 0.5 - (VW * 0.5) * view.scale;
  view.oy = topSafe + (availH - VH * view.scale) * 0.5 + (isPortrait ? 44 : 6);
}

function screenToVirtual(clientX, clientY) {
  return {
    x: (clientX - view.left - view.ox) / view.scale,
    y: (clientY - view.top - view.oy) / view.scale
  };
}

// =========================================================================
// 5. NAVIGATION, TOP BAR, SIDEBAR & POPOVERS
// =========================================================================
function renderTopChrome() {
  const meta = getActiveLessonMeta();
  const codeEl = document.getElementById('topLessonCode');
  const titleEl = document.getElementById('topLessonTitle');
  if (codeEl) codeEl.textContent = app.activeGrade === 9 ? meta.code : `Lớp ${app.activeGrade}`;
  if (titleEl) titleEl.textContent = app.activeGrade === 9 ? meta.title : `Hóa học Lớp ${app.activeGrade}`;

  const bar = document.getElementById('expSegmentedBar');
  if (!bar) return;
  if (app.activeGrade !== 9 || !meta.experiments) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');

  bar.innerHTML = meta.experiments.map(exp => {
    const active = app.activeExp === exp.id;
    const locked = app.activeLessonId === 'bai26' && exp.id === 'tn2' && !isBai26TN2Unlocked();
    const done = app.activeLessonId === 'bai27'
      ? LabBai27.isTabDone(exp.id, app.unlocked)
      : (app.activeLessonId === 'bai26' ? LabBai26.isCompleted(exp.id, app.unlocked) : LabBai29.isCompleted(exp.id, app.unlocked));
    return `
      <button role="tab" aria-selected="${active}" onclick="switchExperiment('${app.activeLessonId}', '${exp.id}', this)"
        class="seg-btn ${active ? 'active' : ''} ${locked ? 'is-locked' : ''} ${done && !locked ? 'is-done' : ''}"
        title="${locked ? 'Hoàn thành Thí nghiệm 1 để mở khóa' : exp.fullLabel}">
        ${locked ? SVG_ICONS.lockSm : ''}
        <span>${exp.shortLabel}</span>
      </button>`;
  }).join('');
}

function switchExperiment(lessonId, expId, triggerEl) {
  if (lessonId === 'bai26' && expId === 'tn2' && !isBai26TN2Unlocked()) {
    LabAudio.playLockBump();
    if (triggerEl) {
      triggerEl.classList.remove('anim-shake');
      void triggerEl.offsetWidth;
      triggerEl.classList.add('anim-shake');
    }
    showToast('Hãy hoàn thành Thí nghiệm 1 và trả lời câu hỏi trước khi sang Thí nghiệm 2', 'warn');
    return;
  }

  LabAudio.playGlassClick();
  toggleDockMoreMenu(false);
  toggleChecklistPopover(false);
  stopAutoDemo();
  LabAudio.stopLoops();
  closeQuizModal();
  dismissTopBanner('dangerBanner', true);
  dismissTopBanner('easterBanner', true);
  particles = [];

  app.activeGrade = 9;
  app.activeLessonId = lessonId;
  app.activeExp = expId;

  document.getElementById('bottomDock').classList.remove('hidden');
  document.getElementById('checklistTriggerBtn').classList.remove('hidden');
  document.getElementById('canvasWrapper').classList.remove('hidden');
  document.getElementById('blueprintWrapper').classList.add('hidden');

  lastChecklistKey = '';
  lastHintText = '';
  renderTopChrome();
  renderSidebar();
  renderKnowledgeSheet();
  renderChecklist(true);
  updateQuizDockBadge();
  if (app.helpMode) updateHintText(true);
  scheduleResize();
}

function resetExperiment() {
  LabAudio.playGlassClick();
  stopAutoDemo();
  LabAudio.stopLoops();
  particles = [];
  dismissTopBanner('dangerBanner', true);
  dismissTopBanner('easterBanner', true);
  getActiveLabModule().init(app.activeExp);
  lastChecklistKey = '';
  renderChecklist(true);
  if (app.helpMode) updateHintText(true);
  showToast('Đã đặt lại dụng cụ thí nghiệm', 'info');
}

function selectGrade(grade) {
  LabAudio.playGlassClick();
  app.activeGrade = grade;
  renderSidebar();
  if (grade !== 9) {
    stopAutoDemo();
    LabAudio.stopLoops();
    closeQuizModal();
    toggleDockMoreMenu(false);
    toggleChecklistPopover(false);
    document.getElementById('bottomDock').classList.add('hidden');
    document.getElementById('checklistTriggerBtn').classList.add('hidden');
    dismissTopBanner('hintPill', true);
    dismissTopBanner('dangerBanner', true);
    dismissTopBanner('easterBanner', true);
    document.getElementById('canvasWrapper').classList.add('hidden');
    const bp = document.getElementById('blueprintWrapper');
    bp.classList.remove('hidden');
    renderTopChrome();

    bp.innerHTML = `
      <div class="glass-strong squircle" style="max-width:520px;margin:20px auto;padding:30px 24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:18px;">
        ${getCryingCharacterSketchSVG()}
        <div>
          <span class="badge-pill badge-dev" style="text-transform:uppercase;">Hóa học Lớp ${grade}</span>
          <h2 style="margin:10px 0 6px;font-size:1.35rem;font-weight:800;">Chương trình Lớp ${grade}</h2>
          <p style="margin:0;font-size:0.9rem;line-height:1.55;color:var(--text-secondary);">
            Tính năng đang được phát triển, xin vui lòng chờ đợi tin từ đội ngũ SinHoLab nhé!
          </p>
        </div>
        <button onclick="selectGrade(9)" class="primary-cta btn-press">Quay lại phòng thí nghiệm Lớp 9</button>
      </div>`;
    toggleSidebar(false);
    return;
  }

  switchExperiment(app.activeLessonId, app.activeExp);
  toggleSidebar(false);
}

function toggleSidebar(force) {
  LabAudio.playGlassClick();
  const sb = document.getElementById('leftSidebar');
  const bd = document.getElementById('sidebarBackdrop');
  const isClosed = !sb.classList.contains('open');
  const open = typeof force === 'boolean' ? force : isClosed;
  if (open) {
    toggleDockMoreMenu(false);
    toggleChecklistPopover(false);
    sb.classList.add('open');
    bd.classList.remove('hidden');
  } else {
    sb.classList.remove('open');
    bd.classList.add('hidden');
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
    const ping = document.getElementById('checklistPingDot');
    if (ping) ping.classList.add('hidden');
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
    menu.classList.remove('hidden', 'anim-pop-in');
    void menu.offsetWidth;
    menu.classList.add('anim-pop-in');
  } else {
    menu.classList.add('hidden');
  }
}

function triggerLockedFeedback(el, type = 'locked') {
  LabAudio.playLockBump();
  if (el) {
    el.classList.remove('anim-shake');
    void el.offsetWidth;
    el.classList.add('anim-shake');
  }
  showToast(type === 'dev' ? 'Phần này đang được phát triển' : 'Hoàn thành thí nghiệm trước để mở khóa', 'warn');
}

function showToast(msg, kind = 'info') {
  const t = document.getElementById('toast');
  const ic = document.getElementById('toastIcon');
  const tx = document.getElementById('toastText');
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
  }, 3000);
}

function showEasterBanner(title, desc) {
  document.getElementById('easterTitle').textContent = title;
  document.getElementById('easterDesc').textContent = desc;
  presentTopBanner('easterBanner');
}

function triggerCriticalIncident(title, desc) {
  app.incidentLocked = true;
  app.drag.target = null;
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
// 6. SIDEBAR, CHECKLIST, KNOWLEDGE SHEET & ACHIEVEMENTS
// =========================================================================
function renderSidebar() {
  const gs = document.getElementById('gradeSwitcher');
  if (gs) {
    gs.innerHTML = [6, 7, 8, 9].map(g => `
      <button onclick="selectGrade(${g})" class="seg-choice btn-press ${app.activeGrade === g ? 'active' : ''}">Lớp ${g}</button>
    `).join('');
  }

  const list = document.getElementById('sidebarList');
  if (!list) return;
  if (app.activeGrade !== 9) {
    list.innerHTML = `
      <div class="glass-card" style="padding:18px;text-align:center;display:flex;flex-direction:column;gap:12px;align-items:center;">
        <div style="font-size:0.86rem;font-weight:600;color:var(--text-secondary);">Chương trình Lớp ${app.activeGrade} đang được xây dựng.</div>
        <button onclick="selectGrade(9)" class="primary-cta btn-press" style="padding:8px 16px;font-size:0.84rem;">Về Lớp 9</button>
      </div>`;
    return;
  }

  let html = `<div><p class="sidebar-section-label">Thí nghiệm thực hành KHTN 9</p><div style="display:flex;flex-direction:column;gap:10px;">`;
  CURRICULUM.labLessons.forEach(l => {
    const active = app.activeLessonId === l.id;
    if (l.status === 'ready') {
      html += `
        <div class="glass-card lesson-card ${active ? 'active-ring' : ''}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:0.78rem;font-weight:800;color:var(--accent);">${l.code} · ${l.expCount}</span>
            <span class="badge-pill badge-ready">Sẵn sàng</span>
          </div>
          <div style="font-size:0.95rem;font-weight:800;">${l.title}</div>
          <div style="display:flex;flex-direction:column;gap:5px;margin-top:2px;">
            ${l.experiments.map(exp => {
              const isCur = active && app.activeExp === exp.id;
              const locked = l.id === 'bai26' && exp.id === 'tn2' && !isBai26TN2Unlocked();
              if (locked) {
                return `<button onclick="switchExperiment('${l.id}','${exp.id}',this)" class="lesson-sub-btn locked-surface">
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${exp.fullLabel}</span>
                  <span style="display:inline-flex;align-items:center;gap:3px;font-size:0.72rem;">${SVG_ICONS.lockSm} Khóa</span>
                </button>`;
              }
              return `<button onclick="switchExperiment('${l.id}','${exp.id}',this); toggleSidebar(false);" class="lesson-sub-btn ${isCur ? 'active' : ''}">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${exp.fullLabel}</span>
              </button>`;
            }).join('')}
          </div>
        </div>`;
    } else {
      html += `
        <button onclick="triggerLockedFeedback(this,'dev')" class="locked-surface" style="width:100%;text-align:left;padding:12px 13px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div class="locked-dim" style="min-width:0;">
            <div style="font-size:0.74rem;font-weight:700;">${l.code} · ${l.expCount}</div>
            <div style="font-size:0.86rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${l.title}</div>
          </div>
          <span class="badge-pill badge-dev">Sắp ra mắt</span>
        </button>`;
    }
  });
  html += `</div></div>`;

  html += `<div><p class="sidebar-section-label">Chuyên đề lý thuyết KHTN 9 (10 bài)</p><div style="display:flex;flex-direction:column;gap:8px;">`;
  CURRICULUM.theoryLessons.forEach(l => {
    html += `
      <button onclick="triggerLockedFeedback(this,'dev')" class="locked-surface" style="width:100%;text-align:left;padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <div class="locked-dim" style="min-width:0;">
          <div style="font-size:0.74rem;font-weight:700;">${l.code}</div>
          <div style="font-size:0.84rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${l.title}</div>
        </div>
        <span class="badge-pill badge-dev">Đang phát triển</span>
      </button>`;
  });
  html += `</div></div>`;
  list.innerHTML = html;
}

// Dirty-checked Checklist updater — ZERO innerHTML churn during 120fps rAF!
function renderChecklist(force = false) {
  const steps = getActiveLabModule().getChecklist(app.activeExp, app.unlocked);
  const allDone = isCurrentExpCompleted();
  const key = app.activeLessonId + '|' + app.activeExp + '|' + steps.map(s => (s.done ? '1' : '0')).join('') + '|' + (allDone ? '1' : '0');
  if (!force && key === lastChecklistKey) return;
  lastChecklistKey = key;

  const doneCount = steps.filter(s => s.done).length;
  const countEl = document.getElementById('checklistCount');
  if (countEl) {
    countEl.textContent = `${doneCount}/${steps.length}`;
    countEl.classList.toggle('all-done', doneCount === steps.length);
  }

  const body = document.getElementById('checklistBody');
  if (!body) return;
  let html = steps.map(st => `
    <div class="checklist-step ${st.done ? 'done' : ''}">
      <span style="margin-top:1px;">${st.done ? SVG_ICONS.check : SVG_ICONS.circlePending}</span>
      <span class="step-text">${st.label}</span>
    </div>`).join('');

  if (allDone) {
    html += `
      <div style="padding-top:10px;border-top:1px solid var(--divider);">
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
  const wasTN2 = isBai26TN2Unlocked();
  app.unlocked[key] = true;
  document.getElementById('knowledgeDot').classList.remove('hidden');
  renderKnowledgeSheet();
  renderChecklist(true);
  renderTopChrome();
  renderSidebar();

  if (app.activeLessonId === 'bai26' && !wasTN2 && isBai26TN2Unlocked()) {
    showToast('Hoàn thành TN 1 và mở khóa TN 2!', 'check');
  } else {
    showToast('Đã ghi nhận vào Sổ kiến thức: ' + label, 'check');
  }
  checkExperimentSuccess();
}

function unlockEasterEgg(eggId) {
  const egg = EASTER_EGGS.find(e => e.id === eggId);
  if (!egg || app.achievements[eggId]) return;
  app.achievements[eggId] = true;
  saveAchievements();
  document.getElementById('achDot').classList.remove('hidden');
  const mDot = document.getElementById('achMenuDot');
  if (mDot) mDot.classList.remove('hidden');
  renderAchievementSheet();
  showToast('Thành tích mới: ' + egg.title, 'trophy');
}

function toggleKnowledgeSheet(force) {
  const page = document.getElementById('knowledgePage');
  if (!page) return;
  const isClosed = page.classList.contains('hidden');
  const open = typeof force === 'boolean' ? force : isClosed;
  if (open !== !isClosed) LabAudio.playGlassClick();
  if (open) {
    toggleAchievementSheet(false);
    toggleDockMoreMenu(false);
    toggleChecklistPopover(false);
    app.knowledgeLessonId = app.activeLessonId || 'bai26';
    page.classList.remove('hidden');
    document.getElementById('knowledgeDot').classList.add('hidden');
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
  const lid = viewLessonId || app.knowledgeLessonId || app.activeLessonId || 'bai26';
  const u = app.unlocked;

  if (tabsEl) {
    const lessons = [
      { id: 'bai26', label: 'Bài 26 · Ethylic alcohol' },
      { id: 'bai27', label: 'Bài 27 · Acetic acid' },
      { id: 'bai29', label: 'Bài 29 · Glucose & Saccharose' }
    ];
    tabsEl.innerHTML = lessons.map(l => `
      <button role="tab" aria-selected="${lid === l.id}" onclick="switchKnowledgeLesson('${l.id}')" class="seg-btn ${lid === l.id ? 'active' : ''}" style="height:32px;padding:0 12px;font-size:0.8rem;">
        ${l.label}
      </button>`).join('');
  }

  const lockedCard = (title, teaser) => `
    <div onclick="triggerLockedFeedback(this,'locked')" class="locked-surface" style="padding:15px;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;">
      <div class="locked-dim" style="min-width:0;">
        <div style="font-size:0.94rem;font-weight:800;">${title}</div>
        <div style="font-size:0.82rem;margin-top:4px;line-height:1.45;">${teaser}</div>
      </div>
      <span class="badge-pill badge-dev">${SVG_ICONS.lockSm} Chưa mở</span>
    </div>`;

  const card = (title, desc, eq = '') => `
    <div class="glass-card" style="padding:16px;display:flex;flex-direction:column;gap:9px;">
      <div style="display:flex;align-items:center;gap:8px;">${SVG_ICONS.check}<div style="font-size:0.96rem;font-weight:800;">${title}</div></div>
      <p style="margin:0;font-size:0.85rem;line-height:1.55;color:var(--text-secondary);">${desc}</p>
      ${eq ? `<div class="chem-eq">${eq}</div>` : ''}
    </div>`;

  const tableSection = (rows) => `
    <div>
      <p class="sidebar-section-label">Phần 1 · Danh mục thí nghiệm, dụng cụ &amp; cách tiến hành (SGK KNTT)</p>
      <div class="knowledge-table-wrap">
        <table class="knowledge-table">
          <thead>
            <tr>
              <th style="width:18%;">Vị trí SGK</th>
              <th style="width:22%;">Tên thí nghiệm</th>
              <th style="width:26%;">Hóa chất &amp; Dụng cụ</th>
              <th style="width:34%;">Cách tiến hành</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `<tr>
              <td><strong>${r.loc}</strong></td>
              <td><strong>${r.name}</strong></td>
              <td>${r.tools}</td>
              <td>${r.steps}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;

  if (lid === 'bai26') {
    const done = [u.b26_blueFlame, u.b26_exothermic, u.b26_naReaction, u.b26_h2Pop].filter(Boolean).length;
    wrap.innerHTML = `
      <div class="knowledge-container">
        <div class="glass-card knowledge-hero">
          <div>
            <span class="badge-pill badge-sky">KHTN 9 Kết nối tri thức · Chương 8</span>
            <h2 style="margin:8px 0 4px;font-size:1.35rem;font-weight:800;">Bài 26: Ethylic alcohol (C₂H₅OH)</h2>
            <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">Phản ứng cháy trong không khí và phản ứng thế nguyên tử H trong nhóm –OH với kim loại Natri.</p>
          </div>
          <span class="badge-pill ${done === 4 ? 'badge-ready' : 'badge-amber'}" style="font-size:0.82rem;padding:6px 13px;">Đã khám phá ${done}/4 mục</span>
        </div>

        ${tableSection([
          {
            loc: 'Hoạt động 3 (tr.119)',
            name: 'Phản ứng cháy của ethylic alcohol',
            tools: 'Ethylic alcohol (cồn 96°), bát sứ, que đóm.',
            steps: 'Lấy khoảng 1 mL ethylic alcohol (chú ý không lấy nhiều hơn) cho vào bát sứ và dùng que đóm dài để đốt cháy.'
          },
          {
            loc: 'Hoạt động (tr.120)',
            name: 'Phản ứng giữa natri và ethylic alcohol',
            tools: 'Ethylic alcohol tuyệt đối, kim loại natri, ống nghiệm, panh.',
            steps: 'Cho khoảng 5 mL ethylic alcohol tuyệt đối vào ống nghiệm; dùng panh kẹp một mẩu natri bằng hạt ngô đưa vào ống nghiệm.'
          }
        ])}

        <div>
          <p class="sidebar-section-label">Phần 2 · Hiện tượng &amp; Phương trình hóa học</p>
          <div class="knowledge-grid">
            ${u.b26_blueFlame ? card('Ngọn lửa màu xanh lam (TN1)', 'Khi đốt cháy khoảng 1 mL ethylic alcohol trong bát sứ, ngọn lửa có màu xanh lam nhạt, phản ứng với oxygen tạo thành CO₂ và H₂O.', 'C₂H₅OH + 3O₂ <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> 2CO₂ + 3H₂O') : lockedCard('Phản ứng cháy của ethylic alcohol', 'Hoàn thành đốt cháy ~1 mL cồn trong bát sứ ở Thí nghiệm 1 để mở khóa.')}
            ${u.b26_exothermic ? card('Phản ứng tỏa nhiệt mạnh (TN1)', 'Nhiệt độ xung quanh ngọn lửa tăng nhanh, chứng tỏ ethylic alcohol cháy tỏa nhiều nhiệt → ứng dụng làm nhiên liệu sinh học.') : lockedCard('Kiểm chứng sự tỏa nhiệt', 'Đưa nhiệt kế lại gần ngọn lửa ở Thí nghiệm 1 để mở khóa.')}
            ${u.b26_naReaction ? card('Phản ứng thế H trong nhóm –OH (TN2)', 'Mẩu natri tan dần và xuất hiện bọt khí không màu trong ống nghiệm do nguyên tử H trong nhóm –OH được thay thế bởi nguyên tử Na.', 'C₂H₅OH + Na → C₂H₅ONa + ½H₂↑') : lockedCard('Phản ứng giữa Na và ethylic alcohol', 'Thực hiện Thí nghiệm 2 để quan sát hiện tượng và phương trình.')}
            ${u.b26_h2Pop ? card('Nhận biết khí Hydrogen H₂ (TN2)', 'Đưa que đóm đang cháy lại sát miệng ống nghiệm đang sủi bọt khí nghe tiếng nổ nhẹ "PỐP!" đặc trưng của khí H₂.') : lockedCard('Thử khí thoát ra ở miệng ống', 'Dùng que đóm đang cháy thử khí ở miệng ống nghiệm trong Thí nghiệm 2.')}
          </div>
        </div>

        <div class="glass-card" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;">${SVG_ICONS.shield}<div style="font-size:0.96rem;font-weight:800;">Bản chất, Ứng dụng &amp; Quy tắc an toàn</div></div>
          <p style="margin:0;font-size:0.85rem;line-height:1.58;color:var(--text-secondary);">
            Ethylic alcohol được dùng làm <strong>nhiên liệu sinh học</strong> (lưu ý không dùng diêm, bật lửa đốt trực tiếp khi sử dụng), sản xuất <strong>dung dịch sát khuẩn</strong> (nhờ hòa tan tốt trong nước) và làm <strong>dung môi</strong> trong mĩ phẩm, dược phẩm, vecni, sơn.
            <br/><strong>Cảnh báo sức khỏe:</strong> Lạm dụng rượu, bia gây ung thư dạ dày, tăng men gan, ảnh hưởng thần kinh và mất kiểm soát hành vi — học sinh tuyệt đối không sử dụng đồ uống có cồn và không tham gia giao thông sau khi đã uống rượu, bia.
          </p>
        </div>
      </div>`;
    return;
  }

  if (lid === 'bai27') {
    const done = [u.b27_litmus, u.b27_mg, u.b27_cuo, u.b27_naoh, u.b27_caco3].filter(Boolean).length;
    wrap.innerHTML = `
      <div class="knowledge-container">
        <div class="glass-card knowledge-hero">
          <div>
            <span class="badge-pill badge-amber">KHTN 9 Kết nối tri thức · Chương 9</span>
            <h2 style="margin:8px 0 4px;font-size:1.35rem;font-weight:800;">Bài 27: Acetic acid (CH₃COOH)</h2>
            <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">Cụm 5 phép thử kiểm chứng tính chất acid của acetic acid (công thức phân tử C₂H₄O₂, nhóm chức –COOH).</p>
          </div>
          <span class="badge-pill ${done === 5 ? 'badge-ready' : 'badge-amber'}" style="font-size:0.82rem;padding:6px 13px;">Đã khám phá ${done}/5 phép thử</span>
        </div>

        ${tableSection([
          {
            loc: 'Hoạt động (tr.124) · 5 phép thử',
            name: 'Tìm hiểu tính chất hóa học của acetic acid',
            tools: 'Dung dịch acetic acid 10%, NaOH 10%, Mg, bột CuO, đá vôi đập nhỏ; ống nghiệm, giấy quỳ tím, phenolphthalein, đèn cồn, ống hút nhỏ giọt.',
            steps: '(1) Nhỏ vài giọt acetic acid lên giấy quỳ; (2) Cho 2 mL acid vào ống nghiệm + mảnh Mg; (3) Cho 1/3 thìa bột CuO + 2 mL acid rồi đun nhẹ; (4) Cho 1 mL NaOH 10% + vài giọt phenolphthalein, nhỏ từ từ acid tới mất màu; (5) Cho đá vôi đập nhỏ tác dụng với acetic acid.'
          }
        ])}

        <div>
          <p class="sidebar-section-label">Phần 2 · Hiện tượng &amp; Phương trình 5 phép thử</p>
          <div class="knowledge-grid">
            ${u.b27_litmus ? card('1. Phản ứng với chất chỉ thị', 'Nhỏ dung dịch acetic acid làm giấy quỳ tím chuyển sang màu đỏ, thể hiện tính chất giống với acid thông thường.') : lockedCard('1. Phản ứng với giấy quỳ tím', 'Thực hiện Phép thử 1 (nhỏ CH₃COOH lên giấy quỳ tím).')}
            ${u.b27_mg ? card('2. Phản ứng với kim loại (Mg)', 'Mảnh Mg tan dần, có bọt khí không màu (H₂) thoát ra liên tục.', '2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂↑') : lockedCard('2. Phản ứng với kim loại Mg', 'Thực hiện Phép thử 2 để quan sát Mg tan và sủi bọt H₂.')}
            ${u.b27_cuo ? card('3. Phản ứng với oxide kim loại (CuO)', 'Khi đun nhẹ trên đèn cồn, bột CuO màu đen tan dần và xuất hiện dung dịch màu xanh lam.', '2CH₃COOH + CuO <span class="chem-arrow"><span class="cond">t°</span><span>→</span></span> (CH₃COO)₂Cu + H₂O') : lockedCard('3. Phản ứng với bột CuO đen', 'Thực hiện Phép thử 3 và đun nhẹ bằng đèn cồn.')}
            ${u.b27_naoh ? card('4. Phản ứng trung hòa với base (NaOH)', 'Dung dịch NaOH 10% có phenolphthalein ban đầu màu hồng, nhỏ từ từ acetic acid 10% vào thì mất màu hồng do tạo muối và nước.', 'CH₃COOH + NaOH → CH₃COONa + H₂O') : lockedCard('4. Phản ứng với NaOH + Phenolphthalein', 'Thực hiện Phép thử 4 để quan sát sự mất màu hồng.')}
            ${u.b27_caco3 ? card('5. Phản ứng với đá vôi (CaCO₃)', 'Chất rắn CaCO₃ tan ra, có bọt khí CO₂ thoát ra → giấm ăn được ứng dụng để loại bỏ lớp cặn chứa CaCO₃ bám ở đáy và thành ấm đun nước.', '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂↑ + H₂O') : lockedCard('5. Phản ứng với đá vôi CaCO₃', 'Thực hiện Phép thử 5 để quan sát đá vôi tan và sủi khí CO₂.')}
          </div>
        </div>

        <div class="glass-card" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;">${SVG_ICONS.shield}<div style="font-size:0.96rem;font-weight:800;">Bản chất cấu tạo &amp; Kiến thức mở rộng (tr.125–126)</div></div>
          <p style="margin:0;font-size:0.85rem;line-height:1.58;color:var(--text-secondary);">
            So với alkane cùng số carbon (C₂H₆), phân tử acetic acid có thêm nguyên tử O và có <strong>nhóm –COOH</strong> gắn trực tiếp vào nguyên tử C, từ đó quyết định tính chất acid của chất.
            <br/>Ngoài cụm thí nghiệm trên, acetic acid còn tác dụng với alcohol khi đun nóng có <strong>H₂SO₄ đặc làm xúc tác</strong> để tạo <strong>ester có mùi thơm</strong> (như propyl acetate có mùi quả lê) và được sản xuất thành giấm ăn từ quá trình lên men hoa quả chín hoặc rượu độ cồn thấp.
          </p>
        </div>
      </div>`;
    return;
  }

  // Bài 29
  const done = [u.b29_tollens, u.b29_silver].filter(Boolean).length;
  wrap.innerHTML = `
    <div class="knowledge-container">
      <div class="glass-card knowledge-hero">
        <div>
          <span class="badge-pill badge-ready">KHTN 9 Kết nối tri thức · Chương 10</span>
          <h2 style="margin:8px 0 4px;font-size:1.35rem;font-weight:800;">Bài 29: Carbohydrate. Glucose và Saccharose</h2>
          <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">Phản ứng đặc trưng của glucose với silver nitrate (AgNO₃) trong dung dịch ammonia (NH₃) tạo bạc kim loại.</p>
        </div>
        <span class="badge-pill ${done === 2 ? 'badge-ready' : 'badge-amber'}" style="font-size:0.82rem;padding:6px 13px;">Đã khám phá ${done}/2 mục</span>
      </div>

      ${tableSection([
        {
          loc: 'Hoạt động (tr.132)',
          name: 'Phản ứng của glucose với AgNO₃ trong dung dịch NH₃',
          tools: 'Dung dịch glucose 10%, dung dịch AgNO₃ 1%, dung dịch NH₃ 5%; cốc nước nóng (70–80 °C), ống nghiệm.',
          steps: 'Cho ~1 mL AgNO₃ 1% vào ống nghiệm; thêm từ từ NH₃ 5% và lắc đều đến khi kết tủa tan hoàn toàn; thêm ~1 mL glucose 10%, lắc đều; đặt ống nghiệm vào cốc nước nóng (70–80 °C) và để yên khoảng 5 phút.'
        }
      ])}

      <div>
        <p class="sidebar-section-label">Phần 2 · Hiện tượng &amp; Kết luận định tính (SGK tr.132)</p>
        <div class="knowledge-grid">
          ${u.b29_tollens ? card('1. Hòa tan kết tủa bằng dung dịch NH₃ 5%', 'Khi nhỏ từ từ dung dịch NH₃ 5% vào dung dịch AgNO₃ 1%, ban đầu xuất hiện kết tủa nâu xám rồi tan hoàn toàn khi lắc đều, thu được dung dịch trong suốt chứa phức bạc–ammonia.') : lockedCard('1. Chuẩn bị thuốc thử AgNO₃ / NH₃', 'Nhỏ từ từ NH₃ 5% vào AgNO₃ 1% đến khi kết tủa tan hết trong phòng thí nghiệm.')}
          ${u.b29_silver ? card('2. Tạo thành bạc kim loại (Ag) sáng bóng', 'Sau khi thêm glucose 10% và đặt vào cốc nước nóng (70–80 °C) khoảng 5 phút, phản ứng hóa học xảy ra tạo thành lớp <strong>bạc kim loại (Ag)</strong> sáng bóng như gương bám trên thành ống nghiệm.', 'Glucose + AgNO₃ / NH₃ <span class="chem-arrow"><span class="cond">70–80 °C</span><span>→</span></span> Bạc kim loại (Ag↓)') : lockedCard('2. Phản ứng tráng bạc ở 70–80 °C', 'Thêm glucose 10% và đặt ống nghiệm vào cốc nước nóng để quan sát lớp bạc Ag.')}
        </div>
      </div>

      <div class="glass-card" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;align-items:center;gap:8px;">${SVG_ICONS.shield}<div style="font-size:0.96rem;font-weight:800;">Ứng dụng của Glucose và Saccharose</div></div>
        <p style="margin:0;font-size:0.85rem;line-height:1.58;color:var(--text-secondary);">
          Phản ứng trên được ứng dụng trực tiếp để <strong>tráng gương soi, tráng ruột phích</strong>. Do saccharose có phản ứng thủy phân tạo glucose nên các ứng dụng của glucose và saccharose tương tự nhau: làm gương soi, sản xuất rượu, nước trái cây, thực phẩm, bánh kẹo và pha chế dịch truyền y tế.
        </p>
      </div>
    </div>`;
}

function toggleAchievementSheet(force) {
  const sh = document.getElementById('achievementSheet');
  const bd = document.getElementById('achievementBackdrop');
  const isClosed = !sh.classList.contains('open');
  const open = typeof force === 'boolean' ? force : isClosed;
  if (open !== !isClosed) LabAudio.playGlassClick();
  if (open) {
    toggleKnowledgeSheet(false);
    toggleDockMoreMenu(false);
    toggleChecklistPopover(false);
    sh.classList.add('open');
    bd.classList.remove('hidden');
    document.getElementById('achDot').classList.add('hidden');
    const mDot = document.getElementById('achMenuDot');
    if (mDot) mDot.classList.add('hidden');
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
        <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--text-muted);">Tiến độ khám phá</div>
        <div style="font-size:1.25rem;font-weight:800;margin-top:2px;">${count} / ${EASTER_EGGS.length} thành tích</div>
      </div>
      <div class="banner-icon banner-icon-amber" style="width:46px;height:46px;">${SVG_ICONS.trophy}</div>
    </div>
    ${EASTER_EGGS.map(egg => {
      if (app.achievements[egg.id]) {
        return `<div class="glass-card" style="padding:13px;border-color:rgba(245,158,11,0.42);">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <div style="display:flex;align-items:center;gap:7px;">${SVG_ICONS.trophy}<span style="font-size:0.92rem;font-weight:800;">${egg.title}</span></div>
            <span class="badge-pill badge-amber">${egg.lesson}</span>
          </div>
          <p style="margin:6px 0 0;font-size:0.82rem;line-height:1.45;color:var(--text-secondary);">${egg.desc}</p>
        </div>`;
      }
      return `<div onclick="triggerLockedFeedback(this,'locked')" class="locked-surface" style="padding:13px;cursor:pointer;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span style="font-size:0.9rem;font-weight:700;opacity:0.78;">Thành tích bí ẩn · ${egg.lesson}</span>
          <span class="badge-pill badge-dev">${SVG_ICONS.lockSm} Chưa mở</span>
        </div>
        <p style="margin:6px 0 0;font-size:0.8rem;font-style:italic;opacity:0.76;">Gợi ý: ${egg.hint}</p>
      </div>`;
    }).join('')}`;
}

// =========================================================================
// 7. POST-EXPERIMENT 4-OPTION QUIZ ENGINE
// =========================================================================
function checkExperimentSuccess() {
  updateQuizDockBadge();
  const qk = getActiveQuizKey();
  if (isCurrentExpCompleted() && !app.quiz.notifiedReady[qk]) {
    app.quiz.notifiedReady[qk] = true;
    showToast('Thí nghiệm hoàn thành! Hãy trả lời câu hỏi tổng kết kiến thức.', 'check');
    setTimeout(() => {
      if (!app.quiz.open && !app.incidentLocked && !app.quiz.completed[qk]) {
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
  btn.classList.toggle('dock-btn-locked', !unlocked);
  btn.classList.toggle('dock-btn-ghost', unlocked);
  ic.innerHTML = unlocked ? SVG_ICONS.quizCheck : SVG_ICONS.lock;
  dot.classList.toggle('hidden', !unlocked || !!app.quiz.completed[qk]);
}

function updateQuizMandatoryUI() {
  const mustFinish = app.quiz.open && !app.quiz.completed[app.quiz.key];
  const badge = document.getElementById('quizMandatoryBadge');
  const closeBtn = document.getElementById('quizCloseBtn');
  if (badge) badge.classList.toggle('hidden', !mustFinish);
  if (closeBtn) closeBtn.style.opacity = mustFinish ? '0.35' : '1';
}

function openQuizModal(fromButton = false) {
  if (!isCurrentExpCompleted()) {
    triggerLockedFeedback(document.getElementById('quizDockBtn'), 'locked');
    return;
  }
  if (fromButton) LabAudio.playGlassClick();
  toggleDockMoreMenu(false);
  toggleKnowledgeSheet(false);
  toggleAchievementSheet(false);
  toggleChecklistPopover(false);

  const qk = getActiveQuizKey();
  app.quiz.open = true;
  app.quiz.key = qk;
  app.quiz.index = 0;
  app.quiz.score = 0;
  app.quiz.answered = false;
  app.quiz.selected = -1;

  document.getElementById('quizSubtitle').textContent = QUIZ_BANK[qk].subtitle;
  updateQuizMandatoryUI();
  presentModal('quizBackdrop', 'quizModal');
  renderQuizStep();
}

function closeQuizModal(fromUser = false) {
  if (fromUser && app.quiz.open && !app.quiz.completed[app.quiz.key]) {
    LabAudio.playLockBump();
    const md = document.getElementById('quizModal');
    if (md) {
      md.classList.remove('anim-shake');
      void md.offsetWidth;
      md.classList.add('anim-shake');
    }
    showToast('Em cần hoàn thành hết câu hỏi tổng kết trước khi đóng!', 'warn');
    return;
  }
  app.quiz.open = false;
  dismissModal('quizBackdrop', 'quizModal');
}

function renderQuizStep() {
  const bank = QUIZ_BANK[app.quiz.key];
  const total = bank.questions.length;
  const idx = app.quiz.index;
  const body = document.getElementById('quizBody');
  const progWrap = document.getElementById('quizProgressWrap');

  if (idx >= total) {
    app.quiz.completed[app.quiz.key] = true;
    updateQuizDockBadge();
    updateQuizMandatoryUI();
    renderTopChrome();
    renderSidebar();
    progWrap.classList.add('hidden');
    const nxt = bank.nextAction;
    body.innerHTML = `
      <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:16px;padding:6px 0;">
        <div style="width:60px;height:60px;border-radius:20px;background:var(--emerald-soft);color:var(--emerald);display:flex;align-items:center;justify-content:center;">
          <svg width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
        </div>
        <div>
          <div style="font-size:0.78rem;font-weight:800;text-transform:uppercase;color:var(--emerald);">Hoàn thành trắc nghiệm</div>
          <div style="font-size:1.4rem;font-weight:800;margin-top:4px;">Em trả lời đúng ${app.quiz.score} / ${total} câu</div>
        </div>
        <div class="glass-card" style="width:100%;padding:14px;text-align:left;">
          <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;color:var(--accent);margin-bottom:4px;">Kết luận cốt lõi</div>
          <p style="margin:0;font-size:0.86rem;line-height:1.5;color:var(--text-secondary);">${bank.conclusion}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;">
          <button onclick="openQuizModal(true)" class="secondary-cta btn-press">Làm lại câu hỏi</button>
          <button onclick="closeQuizModal()" class="secondary-cta btn-press">Quay lại thí nghiệm</button>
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
    <div style="font-size:0.98rem;font-weight:800;line-height:1.45;">${item.q}</div>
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
          ${app.quiz.selected === item.correct ? 'Chính xác!' : 'Chưa đúng — xem giải thích bên dưới:'}
        </div>
        <p style="margin:0;font-size:0.84rem;line-height:1.5;color:var(--text-secondary);">${item.explain}</p>
        <div style="display:flex;justify-content:flex-end;margin-top:4px;">
          <button onclick="nextQuizQuestion()" class="primary-cta btn-press" style="padding:9px 16px;font-size:0.84rem;">
            <span>${idx + 1 < total ? 'Câu tiếp theo' : 'Xem kết quả'}</span>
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
// 8. HELP MODE & AUTO-DEMO
// =========================================================================
function toggleHelpMode(force) {
  LabAudio.playGlassClick();
  const next = typeof force === 'boolean' ? force : !app.helpMode;
  app.helpMode = next;
  if (next) {
    updateHintText(true);
    presentTopBanner('hintPill');
  } else {
    dismissTopBanner('hintPill');
    stopAutoDemo();
  }
}

function updateHintText(force = false) {
  if (!app.helpMode) return;
  const step = getActiveLabModule().getNextStep(app.activeExp, app.unlocked);
  if (!force && step.text === lastHintText) return;
  lastHintText = step.text;
  const el = document.getElementById('hintText');
  if (el) el.textContent = step.text;
}

function startAutoDemo() {
  if (app.autoDemo.active) { stopAutoDemo(); return; }
  LabAudio.playGlassClick();
  resetExperiment();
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
// 9. POINTER & TOUCH INTERACTIONS (GENEROUS HITBOXES + TOUCH LIFT)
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
  shake(v) { app.shake = Math.max(app.shake, v); },
  canEaster() { return app.easterCooldown <= 0; },
  setEasterCooldown(sec) { app.easterCooldown = sec; },
  cancelDrag() { app.drag.target = null; },
  showToast,
  showEasterBanner,
  presentTopBanner,
  dismissTopBanner,
  unlockDiscovery,
  unlockEasterEgg,
  triggerCriticalIncident,
  stopAutoDemo,
  get unlocked() { return app.unlocked; }
};

function onPointerDown(e) {
  if (app.activeGrade !== 9 || app.quiz.open || app.incidentLocked) return;
  LabAudio.init();
  const isTouch = e.pointerType === 'touch';
  const pad = isTouch ? 1.48 : 1.0;
  const p = screenToVirtual(e.clientX, e.clientY);

  app.drag = { target: null, offX: 0, offY: 0, startX: p.x, startY: p.y, moved: false, isTouch };
  if (app.autoDemo.active) stopAutoDemo();

  const res = getActiveLabModule().onPointerDown(app.activeExp, p, pad, labHelpers);
  if (res && res.target && res.obj) {
    app.drag.target = res.target;
    app.drag.offX = res.obj.x - p.x;
    app.drag.offY = res.obj.y - p.y - (isTouch ? 18 : 0);
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    canvas.style.cursor = 'grabbing';
  }
  renderChecklist();
  updateHintText();
}

function onPointerMove(e) {
  if (app.activeGrade !== 9 || app.quiz.open || app.incidentLocked) return;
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

  // Hover tooltips only for mouse (no hover clutter on touch screens)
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
// 10. MAIN SIMULATION & RENDER LOOP (LOCKED 60/120FPS, ZERO THRASH)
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
    } else if (pt.type === 'glassShard') {
      pt.vy += 400 * dt;
      pt.rot += (pt.vrot || 5) * dt;
    }
    if (pt.life <= 0) particles.splice(i, 1);
  }
}

let lastTime = performance.now();
function mainLoop(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;

  if (app.activeGrade === 9) {
    if (app.shake > 0) app.shake = Math.max(0, app.shake - dt * 1.4);
    if (app.easterCooldown > 0) app.easterCooldown = Math.max(0, app.easterCooldown - dt);

    const mod = getActiveLabModule();
    if (app.autoDemo.active) {
      app.autoDemo.t += dt;
      mod.updateAutoDemo(app.activeExp, app.autoDemo, dt, labHelpers);
    }
    mod.update(app.activeExp, dt, app.drag.target, app.autoDemo.active, labHelpers);
    updateParticles(dt, now);

    // Dirty-checked UI updates (instant no-op unless state actually changed!)
    renderChecklist();
    if (app.helpMode) updateHintText();

    // Render scene using cached dimensions (ZERO getBoundingClientRect()!)
    ctx.clearRect(0, 0, view.w, view.h);
    const isDark = app.theme === 'dark';

    ctx.save();
    ctx.translate(view.ox, view.oy);
    ctx.scale(view.scale, view.scale);
    if (app.shake > 0) {
      ctx.translate((Math.random() - 0.5) * 12 * app.shake, (Math.random() - 0.5) * 9 * app.shake);
    }

    drawLabBench(ctx, isDark);
    mod.draw(ctx, app.activeExp, app.drag.target, isDark, now);
    drawParticlesFast(ctx, particles);
    if (app.helpMode) drawGuidanceOverlay(ctx, mod.getNextStep(app.activeExp, app.unlocked), now);
    if (app.hoverLabel) drawTooltip(ctx, app.hoverLabel, isDark, VW);

    ctx.restore();
  }
  requestAnimationFrame(mainLoop);
}

// =========================================================================
// 11. BOOTSTRAP
// =========================================================================
function bootstrapApp() {
  if (isInitialized) return;
  isInitialized = true;
  try {
    canvas = document.getElementById('labCanvas');
    ctx = canvas.getContext('2d', { alpha: true });

    loadSettings();
    loadAchievements();
    initRenderCaches();

    LabBai26.init();
    LabBai27.init();
    LabBai29.init();

    renderTopChrome();
    renderSidebar();
    renderKnowledgeSheet();
    renderAchievementSheet();
    renderChecklist(true);
    updateQuizDockBadge();
    resizeCanvas();

    window.addEventListener('resize', scheduleResize, { passive: true });
    window.addEventListener('orientationchange', scheduleResize, { passive: true });

    // Close popovers on outside tap
    document.addEventListener('pointerdown', (ev) => {
      const menu = document.getElementById('dockMoreMenu');
      const mBtn = document.getElementById('dockMoreBtn');
      if (menu && !menu.classList.contains('hidden') && !menu.contains(ev.target) && (!mBtn || !mBtn.contains(ev.target))) {
        menu.classList.add('hidden');
      }
      const cp = document.getElementById('checklistPanel');
      const cBtn = document.getElementById('checklistTriggerBtn');
      if (cp && !cp.classList.contains('hidden') && !cp.contains(ev.target) && (!cBtn || !cBtn.contains(ev.target))) {
        cp.classList.add('hidden');
        app.checklistOpen = false;
      }
    }, { passive: true });

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    requestAnimationFrame(mainLoop);
  } catch (err) {
    console.error('SinHoLab v2 init error:', err);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapApp);
} else {
  bootstrapApp();
}
