/* ==========================================================================
   AR LAB — High-FPS GPU AR Cam & Full-UI 3D Hand Gesture Engine
   - Primary: @mediapipe/tasks-vision HandLandmarker (WebGL GPU Delegate + rVFC)
   - Fallback 1: Legacy @mediapipe/hands (Lite)
   - Fallback 2: Offline YCbCr Skin-Cluster CV + Palm Calibration
   - 60/120/144 FPS render interpolation (zero cursor/glassware stepping!)
   - Full DOM UI Control: Click any button/tab/quiz/modal, scrub range sliders,
     and pinch-scroll sidebars, Knowledge Studio, Reports & Blueprint views!
   ========================================================================== */

class ARLowPassFilter {
  constructor(initVal = 0) {
    this.y = initVal;
    this.s = initVal;
    this.initialized = false;
  }
  filter(value, alpha) {
    if (!this.initialized) {
      this.s = value;
      this.initialized = true;
    } else {
      this.s = alpha * value + (1 - alpha) * this.s;
    }
    this.y = value;
    return this.s;
  }
  reset() {
    this.initialized = false;
  }
}

class AROneEuroFilter {
  constructor(minCutoff = 2.8, beta = 0.55, dCutoff = 1.0) {
    this.minCutoff = minCutoff;
    this.beta = beta;
    this.dCutoff = dCutoff;
    this.xFilter = new ARLowPassFilter();
    this.dxFilter = new ARLowPassFilter();
    this.lastTime = null;
  }
  static alpha(cutoff, dt) {
    const tau = 1.0 / (2 * Math.PI * cutoff);
    return 1.0 / (1.0 + tau / dt);
  }
  filter(value, nowMs) {
    if (!Number.isFinite(value)) return this.xFilter.s;
    if (this.lastTime === null) {
      this.lastTime = nowMs;
      return this.xFilter.filter(value, 1.0);
    }
    const dt = Math.max(0.004, Math.min(0.12, (nowMs - this.lastTime) / 1000));
    this.lastTime = nowMs;
    const dVal = this.xFilter.initialized ? (value - this.xFilter.s) / dt : 0;
    const edVal = this.dxFilter.filter(dVal, AROneEuroFilter.alpha(this.dCutoff, dt));
    const cutoff = this.minCutoff + this.beta * Math.abs(edVal);
    return this.xFilter.filter(value, AROneEuroFilter.alpha(cutoff, dt));
  }
  reset() {
    this.xFilter.reset();
    this.dxFilter.reset();
    this.lastTime = null;
  }
}

const AR_HAND_CONNECTIONS = [
  [0,1],[1,2],[2,3],[3,4],
  [0,5],[5,6],[6,7],[7,8],
  [5,9],[9,10],[10,11],[11,12],
  [9,13],[13,14],[14,15],[15,16],
  [13,17],[17,18],[18,19],[19,20],[0,17]
];
const AR_TIP_INDICES = new Set([4, 8, 12, 16, 20]);
const AR_OTHER_TIPS = [12, 16, 20];
const AR_PINCH_TIPS = [4, 8];
const AR_UI_CLICK_SEL = 'button, a, summary, input, select, textarea, [role="button"], [role="tab"], [onclick], .lesson-sub-btn, .lesson-wip-row, .mini-player-info, .quiz-opt';
const AR_UI_SCROLL_SEL = '#sidebarList, #knowledgeContent, .modal-body, #blueprintWrapper, #expSegmentedBar, #achievementContent, .music-playlist-list, .checklist-panel-body, .knowledge-table-wrap';

const LabARCamera = {
  active: false,
  starting: false,
  _startSession: 0,
  _trackEndedHandler: null,
  _videoTrack: null,
  _blockingEls: null,
  _lastPillTop: '',
  _lastDwellOpacity: '',
  facingMode: 'user',        // 'user' | 'environment'
  engineMode: 'off',         // 'off' | 'tasks_gpu' | 'tasks_cpu' | 'mediapipe' | 'cv_fallback'
  modelComplexity: 0,        // 0 (Mượt / GPU auto) | 1 (Cao)
  stream: null,
  videoEl: null,

  // Modern GPU Tasks Vision Landmarker
  handLandmarker: null,
  taskDelegate: 'GPU',
  lastTaskTs: 0,
  rvfcHandle: 0,

  // Legacy MediaPipe fallback
  mpHands: null,
  mpReady: false,
  isSendingFrame: false,
  pumpToken: 0,
  lastVideoTime: -1,
  lastInferenceAt: 0,
  targetIntervalMs: 0,       // 0 = full native camera FPS on GPU!
  slowFrameCount: 0,
  lastCvRunAt: 0,
  calibratingUntil: 0,
  skinProfile: { crMin: 133, crMax: 173, cbMin: 77, cbMax: 127 },
  videoTransform: { drawW: 640, drawH: 360, offsetX: 0, offsetY: 0, canvasW: 640, canvasH: 360, vw: 0, vh: 0 },

  // Reusable buffers
  mpCanvas: null,
  mpCtx: null,
  offCanvas: null,
  offCtx: null,
  skinGrid: new Uint16Array(16 * 12),

  // Cached DOM refs (zero per-frame querySelector/getElementById)
  _hudEls: null,
  _cursorEls: null,
  _lastHudEngine: '',
  _lastHudPrec: '',
  _lastHudStatus: '',
  _lastCursorPill: '',
  _lastCursorClass: '',
  _clickPulseTimer: null,

  // Primary hand state (decoupled tracking targets + 60/144fps interpolated render coords)
  hand: {
    active: false,
    targetX: 0.5,
    targetY: 0.5,
    smoothX: 0.5,
    smoothY: 0.5,
    gesture: 'NONE',         // 'OPEN' | 'PINCH' | 'FIST' | 'POINT' | 'NEUTRAL' | 'NONE'
    openFingers: 0,
    confidence: 0,
    targetLandmarks: null,
    landmarks: null,
    pinchLatched: false,
    pinchRatio: 1.0,
    prevPinchRatio: 1.0,
    pinchFrames: 0,
    releaseFrames: 0,
    isReleasingFreeze: false,
    history: [],
    lastSeenTime: 0,
    lastDropTime: 0,
    fistStartTime: 0,
    fistProgress: 0,
    fistTriggered: false,
    fistNeedReset: false,
    lastActionTime: 0,

    // Canvas Lab Apparatus grab state
    grabTarget: null,
    grabOffX: 0,
    grabOffY: 0,
    grabStartX: 0,
    grabStartY: 0,
    grabMoved: false,
    hoverLabel: '',
    hoverPos: null,

    // Global DOM UI interaction state
    uiHoverEl: null,
    uiHoverLabel: '',
    uiSliderEl: null,
    uiScrollEl: null,
    uiScrollLastX: 0,
    uiScrollLastY: 0,
    lastUiClickAt: 0,
    uiBlockedCanvas: false,

    // Responsive One-Euro filters (fast on movement, zero jitter when still)
    cursorFilterX: new AROneEuroFilter(2.8, 0.55, 1.0),
    cursorFilterY: new AROneEuroFilter(2.8, 0.55, 1.0),
    landmarkFilters: Array.from({ length: 21 }, () => ({
      x: new AROneEuroFilter(3.2, 0.35, 1.0),
      y: new AROneEuroFilter(3.2, 0.35, 1.0)
    }))
  },

  WINDOW_SIZE: 5,
  GRACE_MS: 280,
  FIST_DWELL_MS: 460,
  POST_DROP_LOCK_MS: 700,
  FIST_REFRACTORY_MS: 900,
  UI_CLICK_COOLDOWN_MS: 280,

  ensureOffscreen() {
    if (!this.offCanvas) {
      this.offCanvas = document.createElement('canvas');
      this.offCanvas.width = 96;
      this.offCanvas.height = 72;
      this.offCtx = this.offCanvas.getContext('2d', { willReadFrequently: true });
    }
  },

  ensureMpCanvas(vw, vh) {
    if (!this.mpCanvas) {
      this.mpCanvas = document.createElement('canvas');
      this.mpCtx = this.mpCanvas.getContext('2d', { alpha: false, desynchronized: true });
    }
    const targetW = this.modelComplexity === 1 ? 384 : 320;
    const targetH = Math.max(120, Math.round((targetW * Math.max(1, vh)) / Math.max(1, vw)));
    if (this.mpCanvas.width !== targetW || this.mpCanvas.height !== targetH) {
      this.mpCanvas.width = targetW;
      this.mpCanvas.height = targetH;
    }
  },

  ensureCursorEls() {
    if (!this._cursorEls) {
      this._cursorEls = {
        layer: document.getElementById('arDomCursorLayer'),
        cursor: document.getElementById('arDomCursor'),
        dwellSvg: document.querySelector('#arDomCursor .ar-cursor-dwell'),
        dwellArc: document.getElementById('arCursorDwellArc'),
        pill: document.getElementById('arCursorPill')
      };
    }
    return this._cursorEls;
  },

  clearUiHover() {
    const h = this.hand;
    if (h.uiHoverEl) {
      try { h.uiHoverEl.classList.remove('ar-hover'); } catch (e) {}
      h.uiHoverEl = null;
    }
    h.uiHoverLabel = '';
  },

  resetHand() {
    this.clearUiHover();
    const h = this.hand;
    h.active = false;
    h.gesture = 'NONE';
    h.openFingers = 0;
    h.confidence = 0;
    h.targetLandmarks = null;
    h.landmarks = null;
    h.pinchLatched = false;
    h.pinchRatio = 1.0;
    h.prevPinchRatio = 1.0;
    h.pinchFrames = 0;
    h.releaseFrames = 0;
    h.isReleasingFreeze = false;
    h.history = [];
    h.fistStartTime = 0;
    h.fistProgress = 0;
    h.fistTriggered = false;
    h.fistNeedReset = false;
    h.grabTarget = null;
    h.grabMoved = false;
    h.hoverLabel = '';
    h.hoverPos = null;
    h.uiSliderEl = null;
    h.uiScrollEl = null;
    h.uiBlockedCanvas = false;
    h.cursorFilterX.reset();
    h.cursorFilterY.reset();
    h.landmarkFilters.forEach(f => { f.x.reset(); f.y.reset(); });

    const ce = this.ensureCursorEls();
    if (ce.layer) ce.layer.classList.add('hidden');
  },

  clearGrab() {
    const h = this.hand;
    h.grabTarget = null;
    h.grabMoved = false;
    h.hoverLabel = '';
    h.hoverPos = null;
    h.uiSliderEl = null;
    h.uiScrollEl = null;
    h.fistStartTime = 0;
    h.fistProgress = 0;
    h.fistTriggered = false;
    h.lastDropTime = performance.now();
  },

  computeCoverTransform(vw, vh, W, H) {
    const videoRatio = vw / Math.max(1, vh);
    const canvasRatio = W / Math.max(1, H);
    let drawW, drawH, offsetX, offsetY;
    if (videoRatio > canvasRatio) {
      drawH = H;
      drawW = H * videoRatio;
      offsetX = (W - drawW) * 0.5;
      offsetY = 0;
    } else {
      drawW = W;
      drawH = W / videoRatio;
      offsetX = 0;
      offsetY = (H - drawH) * 0.5;
    }
    return { drawW, drawH, offsetX, offsetY, canvasW: W, canvasH: H, vw, vh };
  },

  mapVideoNormToCanvasNorm(vx, vy) {
    const vt = this.videoTransform;
    // Slight ergonomic edge expansion (5% margin) so users easily reach top header & bottom dock
    const ex = (vx - 0.5) * 1.10 + 0.5;
    const ey = (vy - 0.5) * 1.12 + 0.5;
    const px = vt.offsetX + ex * vt.drawW;
    const py = vt.offsetY + ey * vt.drawH;
    return {
      x: Math.min(0.995, Math.max(0.005, px / Math.max(1, vt.canvasW))),
      y: Math.min(0.995, Math.max(0.005, py / Math.max(1, vt.canvasH)))
    };
  },

  normToScreen(nx, ny) {
    return {
      x: view.left + nx * (view.w || window.innerWidth),
      y: view.top + ny * (view.h || window.innerHeight)
    };
  },

  normToVirtual(nx, ny) {
    const screenX = view.left + nx * view.w;
    const screenY = view.top + ny * view.h;
    return screenToVirtual(screenX, screenY);
  },

  calcJointAngle3D(a, b, c) {
    const v1x = a.x - b.x, v1y = a.y - b.y, v1z = a.z - b.z;
    const v2x = c.x - b.x, v2y = c.y - b.y, v2z = c.z - b.z;
    const m1 = Math.hypot(v1x, v1y, v1z);
    const m2 = Math.hypot(v2x, v2y, v2z);
    if (m1 < 1e-6 || m2 < 1e-6) return 180;
    const cos = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y + v1z * v2z) / (m1 * m2)));
    return Math.acos(cos) * (180 / Math.PI);
  },

  // Tier 1: Local Offline-First GPU-Accelerated MediaPipe Tasks Vision HandLandmarker
  async loadTasksVisionHandLandmarker(timeoutMs = 8500, session = this._startSession) {
    if (this.handLandmarker) return true;
    let timedOut = false;
    let timerId = null;

    const loadPromise = (async () => {
      const localBundle = new URL('./assets/mediapipe/vision_bundle.mjs', window.location.href).href;
      const localWasm = new URL('./assets/mediapipe/wasm', window.location.href).href;
      const localModel = new URL('./assets/mediapipe/hand_landmarker.task', window.location.href).href;
      const cdnBundle = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs';
      const cdnWasm = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm';
      const cdnModel = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

      let visionMod;
      let wasmBase = localWasm;
      let modelUrl = localModel;
      try {
        visionMod = await import(localBundle);
      } catch (_) {
        visionMod = await import(cdnBundle);
        wasmBase = cdnWasm;
        modelUrl = cdnModel;
      }

      const { FilesetResolver, HandLandmarker } = visionMod;
      let fileset;
      try {
        fileset = await FilesetResolver.forVisionTasks(wasmBase);
      } catch (_) {
        fileset = await FilesetResolver.forVisionTasks(cdnWasm);
        modelUrl = cdnModel;
      }

      const createWithDelegate = async (delegate, mUrl) => {
        return HandLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: mUrl, delegate },
          runningMode: 'VIDEO',
          numHands: 1,
          minHandDetectionConfidence: delegate === 'GPU' ? 0.58 : 0.60,
          minHandPresenceConfidence: delegate === 'GPU' ? 0.58 : 0.60,
          minTrackingConfidence: 0.55
        });
      };

      const tryCreate = async (delegate, mUrl) => {
        const lm = await createWithDelegate(delegate, mUrl);
        if (timedOut || session !== this._startSession || !this.active) {
          try { lm.close(); } catch (_) {}
          return false;
        }
        this.handLandmarker = lm;
        this.taskDelegate = delegate;
        return true;
      };

      try {
        return await tryCreate('GPU', modelUrl);
      } catch (_) {
        try {
          return await tryCreate('CPU', modelUrl);
        } catch (__) {
          if (modelUrl !== cdnModel) {
            try {
              return await tryCreate('GPU', cdnModel);
            } catch (___) {
              try {
                return await tryCreate('CPU', cdnModel);
              } catch (____) {
                return false;
              }
            }
          }
          return false;
        }
      }
    })().catch(() => false);

    try {
      return await Promise.race([
        loadPromise,
        new Promise((resolve) => {
          timerId = setTimeout(() => {
            timedOut = true;
            resolve(false);
          }, timeoutMs);
        })
      ]);
    } catch (e) {
      return false;
    } finally {
      clearTimeout(timerId);
    }
  },

  // Tier 2: Legacy MediaPipe Hands fallback
  loadLegacyMediaPipeHands(timeoutMs = 6000) {
    return new Promise((resolve) => {
      if (typeof window.Hands !== 'undefined') {
        resolve(true);
        return;
      }
      let finished = false;
      const done = (ok) => {
        if (!finished) {
          finished = true;
          clearTimeout(timer);
          resolve(ok);
        }
      };
      const timer = setTimeout(() => {
        if (!finished && typeof window.Hands === 'undefined') {
          const stale = document.getElementById('arLegacyMediaPipeScript');
          if (stale) stale.remove();
        }
        done(false);
      }, timeoutMs);

      let script = document.getElementById('arLegacyMediaPipeScript');
      if (!script) {
        script = document.createElement('script');
        script.id = 'arLegacyMediaPipeScript';
        script.src = 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/hands.js';
        script.crossOrigin = 'anonymous';
        document.head.appendChild(script);
      }
      script.addEventListener('load', () => done(typeof window.Hands !== 'undefined'), { once: true });
      script.addEventListener('error', () => {
        try { script.remove(); } catch (_) {}
        done(false);
      }, { once: true });
    });
  },

  async start() {
    if (this.active) return true;
    if (this.starting && this._startPromise) return this._startPromise;
    const session = ++this._startSession;
    this.starting = true;
    this._startPromise = (async () => {
      let localStream = null;
      this.videoEl = document.getElementById('arWebcamVideo');

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        this.starting = false;
        showToast('Trình duyệt không hỗ trợ AR Cam. Hãy dùng chuột hoặc chạm tay.', 'warn');
        return false;
      }

      this.updateHUD('Đang kết nối AR Cam...');

      // Prefer 640x360 @ 60fps for crisp low-latency tracking & zero GPU bottleneck
      const constraintsList = [
      { video: { facingMode: this.facingMode, width: { ideal: 640 }, height: { ideal: 360 }, frameRate: { ideal: 60, min: 24 } }, audio: false },
      { video: { facingMode: this.facingMode, width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 } }, audio: false },
      { video: { facingMode: this.facingMode }, audio: false },
      { video: true, audio: false }
    ];

    let stream = null;
    let lastErr = null;
    for (const c of constraintsList) {
      if (session !== this._startSession) {
        this.starting = false;
        return false;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia(c);
        if (stream) { localStream = stream; break; }
      } catch (err) {
        lastErr = err;
        const name = err && err.name ? err.name : '';
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'NotFoundError' || name === 'SecurityError') {
          break;
        }
      }
    }

    if (session !== this._startSession) {
      if (stream) stream.getTracks().forEach(t => { try { t.stop(); } catch (_) {} });
      return false;
    }

    if (!stream) {
      this.starting = false;
      const errName = lastErr && lastErr.name ? lastErr.name : '';
      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
        showToast('Chưa được cấp quyền mở Camera. Hãy cho phép Camera trên trình duyệt để bật AR Cam.', 'warn');
      } else {
        showToast('Không tìm thấy Camera hoặc Camera đang bận. Đã giữ chế độ Chuột.', 'warn');
      }
      return false;
    }

    try {
      this.stream = stream;
      const vTrack = stream.getVideoTracks()[0] || null;
      if (vTrack) {
        const settings = typeof vTrack.getSettings === 'function' ? vTrack.getSettings() : null;
        if (settings && (settings.facingMode === 'user' || settings.facingMode === 'environment')) {
          this.facingMode = settings.facingMode;
        }
        this._videoTrack = vTrack;
        this._trackEndedHandler = () => {
          if (this.active && session === this._startSession) {
            if (typeof setInputMode === 'function') setInputMode('mouse', true);
            else this.stop();
            showToast('Camera đã ngắt kết nối. Đã quay về chế độ Chuột.', 'warn');
          }
        };
        vTrack.addEventListener('ended', this._trackEndedHandler, { once: true });
      }

      const v = this.videoEl;
      v.setAttribute('playsinline', 'true');
      v.setAttribute('autoplay', 'true');
      v.muted = true;
      v.srcObject = stream;
      v.classList.remove('hidden');
      v.classList.toggle('ar-mirror', this.facingMode === 'user');

      await new Promise((resolve) => {
        if (v.videoWidth > 0) resolve();
        else {
          let metaTimer = null;
          const onMeta = () => {
            clearTimeout(metaTimer);
            resolve();
          };
          v.addEventListener('loadedmetadata', onMeta, { once: true });
          metaTimer = setTimeout(() => {
            v.removeEventListener('loadedmetadata', onMeta);
            resolve();
          }, 1500);
        }
      });

      if (session !== this._startSession) {
        if (this.stream && this.stream !== stream) {
          stream.getTracks().forEach(t => { try { t.stop(); } catch (_) {} });
        } else if (!this.active) {
          stream.getTracks().forEach(t => { try { t.stop(); } catch (_) {} });
        }
        return false;
      }

      await v.play();
      if (session !== this._startSession) {
        stream.getTracks().forEach(t => { try { t.stop(); } catch (_) {} });
        return false;
      }

      this.active = true;
      this.lastVideoTime = -1;
      this.lastInferenceAt = 0;
      this.lastCvRunAt = 0;
      this.slowFrameCount = 0;
      this.targetIntervalMs = 0;
      this.resetHand();

      // Sync cover transform immediately so UI mapping works even if canvas is covered
      this.videoTransform = this.computeCoverTransform(
        v.videoWidth || 640, v.videoHeight || 360,
        view.w || window.innerWidth, view.h || window.innerHeight
      );

      this.engineMode = 'cv_fallback';
      this.updateHUD('Đang nạp bộ tăng tốc GPU cho AR Cam...');

      // Tier 1: Try GPU-accelerated @mediapipe/tasks-vision HandLandmarker
      const tasksOk = await this.loadTasksVisionHandLandmarker(7500, session);
      if (!this.active || session !== this._startSession) {
        this.starting = false;
        return false;
      }

      if (tasksOk && this.handLandmarker) {
        this.engineMode = this.taskDelegate === 'GPU' ? 'tasks_gpu' : 'tasks_cpu';
        this.targetIntervalMs = this.taskDelegate === 'GPU' ? 0 : 24;
        this.updateHUD();
        this.pumpToken++;
        this.startTasksVisionLoop(this.pumpToken);
      } else {
        // Tier 2: Fallback to legacy @mediapipe/hands
        const mpLoaded = await this.loadLegacyMediaPipeHands(6000);
        if (!this.active || session !== this._startSession) {
          this.starting = false;
          return false;
        }
        if (mpLoaded) {
          try {
            if (!this.mpHands) {
              this.mpHands = new window.Hands({
                locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/${file}`
              });
              this.mpHands.onResults((res) => {
                this.processLandmarks(res.multiHandLandmarks || [], res.multiHandedness || []);
              });
            }
            this.mpHands.setOptions({
              maxNumHands: 1,
              modelComplexity: this.modelComplexity,
              minDetectionConfidence: 0.65,
              minTrackingConfidence: 0.60
            });
            this.mpReady = true;
            this.engineMode = 'mediapipe';
            this.targetIntervalMs = 28;
            this.updateHUD();
            this.pumpToken++;
            this.runLegacyMediaPipePump(this.pumpToken);
          } catch (e) {
            this.mpReady = false;
            this.engineMode = 'cv_fallback';
            this.updateHUD();
          }
        } else {
          this.engineMode = 'cv_fallback';
          this.updateHUD();
        }
      }

      this.starting = false;
      if (!this.active || session !== this._startSession) return false;

      const modeText = this.engineMode === 'tasks_gpu'
        ? 'AR Cam (GPU) sẵn sàng! Chụm ngón (👌) để bấm mọi nút UI, kéo dụng cụ hoặc cuộn trang.'
        : this.engineMode === 'tasks_cpu' || this.engineMode === 'mediapipe'
        ? 'AR Cam sẵn sàng! Chụm ngón (👌) để bấm mọi nút UI, gắp dụng cụ · Nắm tay (✊) để bật lửa.'
        : 'AR Cam sẵn sàng (Chế độ Offline)!';
      showToast(modeText, 'check');
      return true;
    } catch (e) {
      if (session !== this._startSession) {
        try { localStream?.getTracks().forEach(t => { try { t.stop(); } catch (_) {} }); } catch (_) {}
        return false;
      }
      this.starting = false;
      this.stop();
      showToast('Không thể khởi chạy luồng hình ảnh AR Cam.', 'warn');
      return false;
    } finally {
      if (session === this._startSession) {
        this._startPromise = null;
      }
    }
    })();
    return this._startPromise;
  },

  stop() {
    this._startSession++;
    clearTimeout(this._clickPulseTimer);
    this._clickPulseTimer = null;
    if (this._videoTrack && this._trackEndedHandler) {
      try { this._videoTrack.removeEventListener('ended', this._trackEndedHandler); } catch (e) {}
    }
    this._videoTrack = null;
    this._trackEndedHandler = null;
    if (this.hand.grabTarget) {
      this.releaseHandGrab(performance.now());
    }
    this.active = false;
    this.starting = false;
    this.mpReady = false;
    this.isSendingFrame = false;
    this.pumpToken++;
    if (this.rvfcHandle && this.videoEl && typeof this.videoEl.cancelVideoFrameCallback === 'function') {
      try { this.videoEl.cancelVideoFrameCallback(this.rvfcHandle); } catch (e) {}
    }
    this.rvfcHandle = 0;
    this.engineMode = 'off';
    this.resetHand();

    if (this.stream) {
      this.stream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} });
      this.stream = null;
    }
    if (this.videoEl) {
      try {
        this.videoEl.pause();
        this.videoEl.srcObject = null;
        this.videoEl.classList.add('hidden');
        this.videoEl.classList.remove('ar-mirror');
      } catch (e) {}
    }
    this.updateHUD();
  },

  async flipCamera() {
    if (!this.active) return;
    LabAudio.playGlassClick();
    const prevMode = this.facingMode;
    const prevDeviceId = this._videoTrack && typeof this._videoTrack.getSettings === 'function'
      ? (this._videoTrack.getSettings().deviceId || null)
      : null;
    this.facingMode = this.facingMode === 'user' ? 'environment' : 'user';
    this.stop();
    const ok = await this.start();
    if (!ok) {
      this.facingMode = prevMode;
      if (typeof setInputMode === 'function') setInputMode('mouse', true);
      return;
    }
    const newDeviceId = this._videoTrack && typeof this._videoTrack.getSettings === 'function'
      ? (this._videoTrack.getSettings().deviceId || null)
      : null;
    if (prevDeviceId && newDeviceId && prevDeviceId === newDeviceId) {
      this.facingMode = prevMode;
      if (this.videoEl) this.videoEl.classList.toggle('ar-mirror', prevMode === 'user');
      showToast('Thiết bị này chỉ có 1 camera.', 'info');
    }
  },

  calibrate() {
    LabAudio.playGlassClick();
    if (this.hand.grabTarget) this.releaseHandGrab(performance.now());
    this.resetHand();
    if (this.engineMode === 'cv_fallback') {
      this.calibratingUntil = performance.now() + 2800;
      showToast('Đặt lòng bàn tay vào khung xanh giữa màn hình trong 3 giây để căn lại tay!', 'info');
    } else {
      showToast('Đã căn chỉnh lại nhận diện bàn tay!', 'info');
    }
  },

  togglePrecision() {
    LabAudio.playGlassClick();
    this.modelComplexity = this.modelComplexity === 1 ? 0 : 1;
    if (this.engineMode === 'tasks_gpu' || this.engineMode === 'tasks_cpu') {
      this.targetIntervalMs = this.modelComplexity === 1 ? 0 : (this.engineMode === 'tasks_gpu' ? 16 : 32);
    } else if (this.mpHands && this.mpReady) {
      this.mpHands.setOptions({
        maxNumHands: 1,
        modelComplexity: this.modelComplexity,
        minDetectionConfidence: 0.65,
        minTrackingConfidence: 0.60
      });
    }
    this.updateHUD();
    showToast(this.modelComplexity === 1 ? 'AR Cam: Tốc độ tối đa (Cao)' : 'AR Cam: Chế độ mượt ổn định', 'info');
  },

  // Zero-copy rVFC loop for GPU Tasks Vision HandLandmarker
  startTasksVisionLoop(token) {
    const v = this.videoEl;
    if (!v) return;

    const runStep = () => {
      if (!this.active || !this.handLandmarker || token !== this.pumpToken) return;
      const now = performance.now();
      const due = this.targetIntervalMs <= 0 || (now - this.lastInferenceAt) >= this.targetIntervalMs;

      if (!document.hidden && due && v.readyState >= 2 && v.videoWidth > 0 && v.currentTime !== this.lastVideoTime) {
        this.lastVideoTime = v.currentTime;
        this.lastInferenceAt = now;
        const ts = Math.max(this.lastTaskTs + 1, Math.round(now));
        this.lastTaskTs = ts;
        const t0 = performance.now();
        try {
          const res = this.handLandmarker.detectForVideo(v, ts);
          const elapsed = performance.now() - t0;
          // Auto-adapt only if device is genuinely slow (>36ms per inference)
          if (elapsed > 36) {
            this.slowFrameCount++;
            if (this.slowFrameCount > 6) {
              this.targetIntervalMs = Math.min(55, Math.round(elapsed * 1.2));
            }
          } else {
            this.slowFrameCount = Math.max(0, this.slowFrameCount - 1);
            if (this.engineMode === 'tasks_gpu' && this.targetIntervalMs > 16) {
              this.targetIntervalMs = 0;
            }
          }
          const lms = res.landmarks || [];
          const handed = (res.handedness || []).map(arr => ({ score: arr && arr[0] ? arr[0].score : 0.9 }));
          this.processLandmarks(lms, handed);
        } catch (err) {
          try { this.handLandmarker?.close(); } catch (_) {}
          this.handLandmarker = null;
          if (this.hand.grabTarget) this.releaseHandGrab(performance.now());
          this.resetHand();
          this.engineMode = 'cv_fallback';
          this.updateHUD();
          return;
        }
      }

      if (typeof v.requestVideoFrameCallback === 'function') {
        this.rvfcHandle = v.requestVideoFrameCallback(runStep);
      } else {
        requestAnimationFrame(runStep);
      }
    };

    if (typeof v.requestVideoFrameCallback === 'function') {
      this.rvfcHandle = v.requestVideoFrameCallback(runStep);
    } else {
      requestAnimationFrame(runStep);
    }
  },

  // Legacy MediaPipe Hands fallback loop
  async runLegacyMediaPipePump(token) {
    const v = this.videoEl;
    while (this.active && this.mpReady && this.mpHands && token === this.pumpToken) {
      const now = performance.now();
      const due = (now - this.lastInferenceAt) >= this.targetIntervalMs;
      if (!document.hidden && due && !this.isSendingFrame && v && v.readyState >= 2 && v.videoWidth > 0 && v.currentTime !== this.lastVideoTime) {
        this.lastVideoTime = v.currentTime;
        this.lastInferenceAt = now;
        this.isSendingFrame = true;
        const t0 = performance.now();
        try {
          this.ensureMpCanvas(v.videoWidth, v.videoHeight);
          this.mpCtx.drawImage(v, 0, 0, this.mpCanvas.width, this.mpCanvas.height);
          await this.mpHands.send({ image: this.mpCanvas });
          const elapsed = performance.now() - t0;
          if (elapsed > 48) {
            this.slowFrameCount++;
            this.targetIntervalMs = Math.min(64, Math.max(36, Math.round(elapsed * 1.15)));
            if (this.slowFrameCount >= 8 && this.modelComplexity === 1) {
              this.modelComplexity = 0;
              this.mpHands.setOptions({ maxNumHands: 1, modelComplexity: 0, minDetectionConfidence: 0.65, minTrackingConfidence: 0.60 });
              this.updateHUD();
            }
          } else {
            this.slowFrameCount = Math.max(0, this.slowFrameCount - 1);
            this.targetIntervalMs = elapsed < 22 ? 24 : 34;
          }
        } catch (e) {
          this.mpReady = false;
          this.isSendingFrame = false;
          if (this.hand.grabTarget) this.releaseHandGrab(performance.now());
          this.resetHand();
          this.engineMode = 'cv_fallback';
          this.updateHUD();
          break;
        }
        this.isSendingFrame = false;
      }
      await new Promise(r => requestAnimationFrame(r));
    }
  },

  pushGestureVote(rawGesture, overUi) {
    const h = this.hand;
    h.history.push(rawGesture);
    if (h.history.length > this.WINDOW_SIZE) h.history.shift();

    // Snappy pinch: 1 frame on UI click for instant response, 2 frames on canvas grab for stability
    const enterNeed = overUi ? 1 : 2;
    if (rawGesture === 'PINCH') {
      h.pinchFrames++;
      h.releaseFrames = 0;
      if (h.pinchFrames >= enterNeed) return 'PINCH';
    } else {
      h.pinchFrames = 0;
      if (h.gesture === 'PINCH') {
        h.releaseFrames++;
        if (h.releaseFrames >= 2) return rawGesture;
        return 'PINCH';
      }
    }

    const counts = {};
    let best = rawGesture, maxC = 0;
    for (const g of h.history) {
      counts[g] = (counts[g] || 0) + 1;
      if (counts[g] > maxC) { maxC = counts[g]; best = g; }
    }
    if (best === 'FIST') {
      return maxC >= 3 ? 'FIST' : (h.gesture === 'FIST' ? 'FIST' : 'NEUTRAL');
    }
    return maxC >= 2 ? best : (h.gesture === 'NONE' ? rawGesture : h.gesture);
  },

  processLandmarks(rawList, handedList) {
    if (!this.active) return;
    const now = performance.now();
    const v = this.videoEl;
    const vw = (v && v.videoWidth) || 640;
    const vh = (v && v.videoHeight) || 360;
    const W = view.w || window.innerWidth || 1000;
    const H = view.h || window.innerHeight || 580;
    if (this.videoTransform.vw !== vw || this.videoTransform.vh !== vh || this.videoTransform.canvasW !== W || this.videoTransform.canvasH !== H) {
      this.videoTransform = this.computeCoverTransform(vw, vh, W, H);
    }

    const aspect = vw / Math.max(1, vh);
    const mirror = this.facingMode === 'user';

    const valid = [];
    for (let i = 0; i < rawList.length; i++) {
      const lm = rawList[i];
      if (!lm || lm.length < 21) continue;
      const score = handedList[i]?.score ?? 0.9;
      const scale = Math.hypot((lm[9].x - lm[0].x) * aspect, lm[9].y - lm[0].y);
      if (score >= 0.58 && scale >= 0.075) {
        valid.push({ lm, score, scale });
      }
    }
    valid.sort((a, b) => b.scale - a.scale);

    const h = this.hand;
    if (valid.length === 0) {
      if (h.active && (now - h.lastSeenTime) >= this.GRACE_MS) {
        if (h.grabTarget) this.releaseHandGrab(now);
        this.resetHand();
        this.updateHUD();
      }
      return;
    }

    const { lm: rawLm, score } = valid[0];
    const wasActive = h.active;
    h.lastSeenTime = now;

    const metric3D = rawLm.map(pt => ({
      x: (mirror ? (1 - pt.x) : pt.x) * aspect,
      y: pt.y,
      z: (pt.z || 0) * aspect
    }));

    const canvasLm = rawLm.map((pt, i) => {
      const vx = mirror ? (1 - pt.x) : pt.x;
      const mapped = this.mapVideoNormToCanvasNorm(vx, pt.y);
      return {
        x: h.landmarkFilters[i].x.filter(mapped.x, now),
        y: h.landmarkFilters[i].y.filter(mapped.y, now),
        z: pt.z || 0
      };
    });

    const dist3D = (i, j) => Math.hypot(
      metric3D[i].x - metric3D[j].x,
      metric3D[i].y - metric3D[j].y,
      metric3D[i].z - metric3D[j].z
    );
    const handScale = Math.max(0.06, dist3D(0, 9));

    const indexPip  = this.calcJointAngle3D(metric3D[5],  metric3D[6],  metric3D[7]);
    const middlePip = this.calcJointAngle3D(metric3D[9],  metric3D[10], metric3D[11]);
    const ringPip   = this.calcJointAngle3D(metric3D[13], metric3D[14], metric3D[15]);
    const pinkyPip  = this.calcJointAngle3D(metric3D[17], metric3D[18], metric3D[19]);
    const thumbIp   = this.calcJointAngle3D(metric3D[2],  metric3D[3],  metric3D[4]);

    const indexOpen  = indexPip  > 140 && dist3D(8, 0)  > dist3D(6, 0)  * 1.07;
    const middleOpen = middlePip > 138 && dist3D(12, 0) > dist3D(10, 0) * 1.07;
    const ringOpen   = ringPip   > 136 && dist3D(16, 0) > dist3D(14, 0) * 1.07;
    const pinkyOpen  = pinkyPip  > 134 && dist3D(20, 0) > dist3D(18, 0) * 1.07;
    const thumbOpen  = thumbIp   > 140 && dist3D(4, 5)  > handScale * 0.42;
    const openCount  = [thumbOpen, indexOpen, middleOpen, ringOpen, pinkyOpen].filter(Boolean).length;

    h.prevPinchRatio = h.pinchRatio;
    const pinchRatio = dist3D(4, 8) / handScale;
    h.pinchRatio = pinchRatio;
    const pinchOpeningSpeed = pinchRatio - h.prevPinchRatio;

    const allFourCurledTight = (
      indexPip < 108 && middlePip < 108 && ringPip < 108 && pinkyPip < 108 &&
      dist3D(8, 9)  < handScale * 0.92 &&
      dist3D(12, 9) < handScale * 0.90 &&
      dist3D(16, 9) < handScale * 0.90 &&
      dist3D(4, 9)  < handScale * 0.96
    );

    const indexExtendedEnough = dist3D(8, 0) > handScale * 1.05;
    const nonCurledSupport = [middlePip, ringPip, pinkyPip].filter(a => a > 114).length;
    const canEnterPinch = !allFourCurledTight && indexExtendedEnough && (nonCurledSupport >= 2 || Boolean(h.grabTarget) || Boolean(h.uiSliderEl) || Boolean(h.uiScrollEl));

    if (allFourCurledTight && !h.grabTarget && !h.uiSliderEl && !h.uiScrollEl) {
      h.pinchLatched = false;
    } else if (!h.pinchLatched && canEnterPinch && pinchRatio < 0.37) {
      h.pinchLatched = true;
    } else if (h.pinchLatched && pinchRatio > 0.50) {
      h.pinchLatched = false;
    }

    h.isReleasingFreeze = Boolean(
      (h.grabTarget || h.uiSliderEl) && h.pinchLatched && pinchRatio > 0.39 && pinchOpeningSpeed > 0.04
    );

    let rawGesture = 'NEUTRAL';
    if (h.pinchLatched) rawGesture = 'PINCH';
    else if (allFourCurledTight) rawGesture = 'FIST';
    else if (openCount >= 4) rawGesture = 'OPEN';
    else if (indexOpen && !middleOpen && !ringOpen && !pinkyOpen) rawGesture = 'POINT';

    const stableGesture = this.pushGestureVote(rawGesture, Boolean(h.uiHoverEl));

    let anchorX, anchorY;
    if (stableGesture === 'FIST') {
      anchorX = canvasLm[9].x;
      anchorY = canvasLm[9].y;
    } else {
      const midX = (canvasLm[4].x + canvasLm[8].x) * 0.5;
      const midY = (canvasLm[4].y + canvasLm[8].y) * 0.5;
      const blend = Math.min(1, Math.max(0, (0.86 - pinchRatio) / 0.48));
      anchorX = canvasLm[8].x * (1 - blend) + midX * blend;
      anchorY = canvasLm[8].y * (1 - blend) + midY * blend;
    }

    const filteredX = h.isReleasingFreeze ? h.targetX : h.cursorFilterX.filter(anchorX, now);
    const filteredY = h.isReleasingFreeze ? h.targetY : h.cursorFilterY.filter(anchorY, now);

    const prevGesture = h.gesture;
    const fistFired = this._updateFistDwell(stableGesture, now);

    h.active = true;
    h.targetX = filteredX;
    h.targetY = filteredY;
    h.targetLandmarks = canvasLm;
    if (!wasActive || !h.landmarks) {
      h.smoothX = filteredX;
      h.smoothY = filteredY;
      h.landmarks = canvasLm.map(p => ({ x: p.x, y: p.y, z: p.z }));
    }
    h.gesture = stableGesture;
    h.openFingers = openCount;
    h.confidence = score;

    this.applyHandInteraction(prevGesture, fistFired, now);
    this.updateHUD();
  },

  _updateFistDwell(stableGesture, now) {
    const h = this.hand;
    const postDropSafe = (now - h.lastDropTime) >= this.POST_DROP_LOCK_MS;
    const refractorySafe = (now - h.lastActionTime) >= this.FIST_REFRACTORY_MS;
    let fired = false;

    if (stableGesture === 'FIST' && !h.grabTarget && !h.uiSliderEl && !h.uiScrollEl && !h.uiBlockedCanvas && postDropSafe) {
      if (!h.fistNeedReset) {
        if (h.fistStartTime === 0) h.fistStartTime = now;
        const held = now - h.fistStartTime;
        h.fistProgress = Math.min(1, held / this.FIST_DWELL_MS);
        if (held >= this.FIST_DWELL_MS && !h.fistTriggered && refractorySafe) {
          h.fistTriggered = true;
          h.fistNeedReset = true;
          h.lastActionTime = now;
          fired = true;
        }
      }
    } else {
      h.fistStartTime = 0;
      h.fistProgress = 0;
      h.fistTriggered = false;
      if (stableGesture === 'OPEN' || stableGesture === 'POINT') {
        h.fistNeedReset = false;
      }
    }
    return fired;
  },

  // Tier 3: Offline CV fallback
  runOfflineCVFrame() {
    if (this.engineMode !== 'cv_fallback' || !this.videoEl || this.videoEl.readyState < 2 || this.videoEl.videoWidth === 0) return;
    this.ensureOffscreen();
    const w = 96, h = 72;
    if (this.offCanvas.width !== w || this.offCanvas.height !== h) {
      this.offCanvas.width = w;
      this.offCanvas.height = h;
    }

    this.offCtx.save();
    if (this.facingMode === 'user') {
      this.offCtx.translate(w, 0);
      this.offCtx.scale(-1, 1);
    }
    this.offCtx.drawImage(this.videoEl, 0, 0, w, h);
    this.offCtx.restore();

    const imgData = this.offCtx.getImageData(0, 0, w, h).data;
    const now = performance.now();

    if (now < this.calibratingUntil) {
      let sumCr = 0, sumCb = 0, cnt = 0;
      for (let y = 22; y < 50; y += 2) {
        for (let x = 34; x < 62; x += 2) {
          const i = (y * w + x) * 4;
          const r = imgData[i], g = imgData[i + 1], b = imgData[i + 2];
          sumCb += 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
          sumCr += 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
          cnt++;
        }
      }
      if (cnt > 20) {
        const avgCr = sumCr / cnt;
        const avgCb = sumCb / cnt;
        this.skinProfile = { crMin: avgCr - 16, crMax: avgCr + 16, cbMin: avgCb - 16, cbMax: avgCb + 16 };
      }
    }

    const sp = this.skinProfile;
    const gridW = 16, gridH = 12;
    const skinGrid = this.skinGrid;
    skinGrid.fill(0);

    for (let y = 0; y < h; y += 2) {
      const gy = Math.min(gridH - 1, (y * gridH) / h | 0);
      for (let x = 0; x < w; x += 2) {
        const i = (y * w + x) * 4;
        const r = imgData[i], g = imgData[i + 1], b = imgData[i + 2];
        if (r <= 70 || g <= 38) continue;
        const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
        const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
        if (cr >= sp.crMin && cr <= sp.crMax && cb >= sp.cbMin && cb <= sp.cbMax) {
          const gx = Math.min(gridW - 1, (x * gridW) / w | 0);
          skinGrid[gy * gridW + gx]++;
        }
      }
    }

    let bestCluster = 8, bestGx = 8, bestGy = 6, maxCell = 0;
    for (let gy = 0; gy < gridH; gy++) {
      for (let gx = 0; gx < gridW; gx++) {
        let sum = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = gx + dx, ny = gy + dy;
            if (nx >= 0 && nx < gridW && ny >= 0 && ny < gridH) sum += skinGrid[ny * gridW + nx];
          }
        }
        if (sum > bestCluster) {
          bestCluster = sum; bestGx = gx; bestGy = gy; maxCell = skinGrid[gy * gridW + gx];
        }
      }
    }

    const vw = this.videoEl.videoWidth || 640;
    const vh = this.videoEl.videoHeight || 360;
    const W = view.w || window.innerWidth || 1000;
    const H = view.h || window.innerHeight || 580;
    if (this.videoTransform.vw !== vw || this.videoTransform.vh !== vh || this.videoTransform.canvasW !== W || this.videoTransform.canvasH !== H) {
      this.videoTransform = this.computeCoverTransform(vw, vh, W, H);
    }

    const hand = this.hand;
    if (bestCluster > 8) {
      const mapped = this.mapVideoNormToCanvasNorm((bestGx + 0.5) / gridW, (bestGy + 0.5) / gridH);
      const sx = hand.cursorFilterX.filter(mapped.x, now);
      const sy = hand.cursorFilterY.filter(mapped.y, now);
      const density = maxCell / Math.max(1, bestCluster / 9);
      const rawG = density > 1.42 ? 'FIST' : density > 1.15 ? 'PINCH' : 'OPEN';
      const stableG = this.pushGestureVote(rawG, Boolean(hand.uiHoverEl));
      const prevG = hand.gesture;
      const fistFired = this._updateFistDwell(stableG, now);

      const wasActive = hand.active;
      hand.active = true;
      hand.lastSeenTime = now;
      hand.targetX = sx;
      hand.targetY = sy;
      if (!wasActive) { hand.smoothX = sx; hand.smoothY = sy; }
      hand.gesture = stableG;
      hand.openFingers = stableG === 'FIST' ? 0 : stableG === 'PINCH' ? 2 : 5;
      hand.confidence = 0.84;

      this.applyHandInteraction(prevG, fistFired, now);
      this.updateHUD();
    } else if (hand.active && (now - hand.lastSeenTime) >= this.GRACE_MS) {
      if (hand.grabTarget) this.releaseHandGrab(now);
      this.resetHand();
      this.updateHUD();
    }
  },

  // ==================== FULL DOM UI INTERACTION HELPERS ====================
  isModalOrPageBlocking() {
    if (app.activeWipLessonId || app.quiz.open || app.incidentLocked) return true;
    if (!this._blockingEls) {
      this._blockingEls = {
        kp: document.getElementById('knowledgePage'),
        sb: document.getElementById('leftSidebar'),
        ach: document.getElementById('achievementSheet'),
        modals: ['expIntroModal', 'poeModal', 'periodicModal', 'reportModal', 'musicModal', 'arGuideModal', 'settingsModal', 'incidentModal', 'quizModal']
          .map(id => document.getElementById(id))
          .filter(Boolean)
      };
    }
    const b = this._blockingEls;
    if (b.kp && !b.kp.classList.contains('hidden')) return true;
    if (b.sb && b.sb.classList.contains('open')) return true;
    if (b.ach && b.ach.classList.contains('open')) return true;
    for (let i = 0; i < b.modals.length; i++) {
      if (!b.modals[i].classList.contains('hidden')) return true;
    }
    return false;
  },

  getElementShortLabel(el) {
    if (!el) return '';
    if (el.tagName === 'INPUT' && el.type === 'range') return 'Kéo chỉnh thanh trượt';
    if (el.tagName === 'INPUT') return 'Ô nhập tìm kiếm';
    if (el.classList && el.classList.contains('backdrop')) return 'Đóng cửa sổ';
    const raw = (el.getAttribute('aria-label') || el.textContent || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
    if (!raw) return 'Bấm chọn';
    return raw.length > 26 ? raw.slice(0, 25) + '…' : raw;
  },

  hitTestUI(screenX, screenY) {
    const rawEl = document.elementFromPoint(screenX, screenY);
    if (!rawEl || rawEl.id === 'labCanvas' || rawEl.id === 'arWebcamVideo' || rawEl.id === 'canvasWrapper' || rawEl.id === 'ambientBackdrop' || rawEl.tagName === 'BODY' || rawEl.tagName === 'HTML') {
      return { clickEl: null, scrollEl: null, overUi: false };
    }
    // Check clickable interactive element
    let clickEl = rawEl.closest(AR_UI_CLICK_SEL);
    if (clickEl && (clickEl.disabled || clickEl.getAttribute('aria-disabled') === 'true')) {
      // Still allow click on locked quiz button so toast feedback works
      if (clickEl.id !== 'quizDockBtn') clickEl = null;
    }
    // Allow clicking dismissible modal backdrop
    if (!clickEl && rawEl.classList && rawEl.classList.contains('backdrop') && !rawEl.classList.contains('hidden') && rawEl.hasAttribute('onclick')) {
      clickEl = rawEl;
    }
    // Check scrollable container
    const scrollEl = rawEl.closest(AR_UI_SCROLL_SEL);
    const canScroll = scrollEl && (scrollEl.scrollHeight > scrollEl.clientHeight + 6 || scrollEl.scrollWidth > scrollEl.clientWidth + 6);
    const overUi = Boolean(clickEl || canScroll || rawEl.closest('.modal-box, .drawer-left, .drawer-right, .knowledge-page, .top-header, .lab-dock, .dock-more-menu, .checklist-panel, .top-banner, .mini-player, .ar-hud-bar, #blueprintWrapper'));
    return { clickEl, scrollEl: canScroll ? scrollEl : null, overUi };
  },

  updateSliderFromScreenX(sliderEl, screenX, cachedRect = null) {
    if (!sliderEl) return;
    const rect = cachedRect || sliderEl.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (screenX - rect.left) / rect.width));
    const min = parseFloat(sliderEl.min || '0');
    const max = parseFloat(sliderEl.max || '100');
    const step = parseFloat(sliderEl.step || '1');
    let val = min + ratio * (max - min);
    if (step > 0) val = Math.round(val / step) * step;
    val = Math.max(min, Math.min(max, val));
    if (String(sliderEl.value) !== String(val)) {
      sliderEl.value = val;
      sliderEl.dispatchEvent(new Event('input', { bubbles: true }));
    }
  },

  flashCursorClick() {
    const ce = this.ensureCursorEls();
    if (!ce.cursor) return;
    ce.cursor.classList.add('is-click');
    clearTimeout(this._clickPulseTimer);
    this._clickPulseTimer = setTimeout(() => {
      if (ce.cursor) ce.cursor.classList.remove('is-click');
    }, 150);
  },

  releaseHandGrab(now) {
    const h = this.hand;
    if (!h.grabTarget) return;
    const t = h.grabTarget;
    const moved = h.grabMoved;
    h.grabTarget = null;
    h.grabMoved = false;
    h.lastDropTime = now;
    if (app.drag.target === t) app.drag.target = null;
    getActiveLabModule().onPointerUp(t, moved, labHelpers);
    renderChecklist();
    updateHintText();
  },

  applyHandInteraction(prevGesture, fistFired, now) {
    const h = this.hand;
    const sp = this.normToScreen(h.smoothX, h.smoothY);

    // Release UI slider / scroll drag when pinch ends
    if (h.gesture !== 'PINCH') {
      if (h.uiSliderEl) {
        h.uiSliderEl.dispatchEvent(new Event('change', { bubbles: true }));
        h.uiSliderEl = null;
        h.uiSliderRect = null;
        h.lastDropTime = now;
      }
      if (h.uiScrollEl) {
        h.uiScrollEl = null;
        h.lastDropTime = now;
      }
      if (h.grabTarget) {
        this.releaseHandGrab(now);
      }
    }

    // If actively dragging a lab apparatus, keep priority on the lab bench (don't trigger UI hover)
    if (h.grabTarget) {
      this.clearUiHover();
      h.uiBlockedCanvas = false;
      if (app.drag.target !== h.grabTarget) {
        h.grabTarget = null;
        h.grabMoved = false;
        h.lastDropTime = now;
      }
      return;
    }

    // Check DOM UI hit-test first so AR Cam can operate 100% of buttons, tabs, modals, sliders & scrolls
    const uiHit = this.hitTestUI(sp.x, sp.y);
    const modalBlocking = this.isModalOrPageBlocking();
    h.uiBlockedCanvas = uiHit.overUi || modalBlocking;

    // Update UI hover highlight when not pinching
    if (h.gesture !== 'PINCH') {
      const nextHover = uiHit.clickEl || null;
      const hoverChanged = h.uiHoverEl !== nextHover;
      if (hoverChanged) {
        if (h.uiHoverEl) {
          try { h.uiHoverEl.classList.remove('ar-hover'); } catch (e) {}
        }
        h.uiHoverEl = nextHover;
        if (h.uiHoverEl) {
          try { h.uiHoverEl.classList.add('ar-hover'); } catch (e) {}
        }
        h.uiHoverLabel = h.uiHoverEl ? `👌 ${this.getElementShortLabel(h.uiHoverEl)}` : '';
      }
      if (!h.uiHoverEl) {
        h.uiHoverLabel = uiHit.scrollEl ? '👌 Chụm & kéo để cuộn' : '';
      }
    }

    // Handle UI Pinch Start (Click button / Grab slider / Start scroll)
    if (h.gesture === 'PINCH' && prevGesture !== 'PINCH') {
      if (uiHit.clickEl && uiHit.clickEl.tagName === 'INPUT' && uiHit.clickEl.type === 'range') {
        LabAudio.init();
        h.uiSliderEl = uiHit.clickEl;
        h.uiSliderRect = uiHit.clickEl.getBoundingClientRect();
        this.updateSliderFromScreenX(h.uiSliderEl, sp.x, h.uiSliderRect);
        this.flashCursorClick();
        return;
      }
      if (uiHit.clickEl) {
        if ((now - h.lastUiClickAt) >= this.UI_CLICK_COOLDOWN_MS) {
          h.lastUiClickAt = now;
          LabAudio.init();
          this.clearUiHover();
          this.flashCursorClick();
          if (uiHit.clickEl.tagName === 'INPUT' || uiHit.clickEl.tagName === 'TEXTAREA') {
            uiHit.clickEl.focus();
          } else {
            uiHit.clickEl.click();
          }
        }
        return;
      }
      if (uiHit.scrollEl) {
        h.uiScrollEl = uiHit.scrollEl;
        h.uiScrollLastX = sp.x;
        h.uiScrollLastY = sp.y;
        return;
      }
    }

    // If over UI or a modal/page is open, do NOT pass gestures through to the lab canvas behind it
    if (h.uiBlockedCanvas || h.uiSliderEl || h.uiScrollEl) {
      h.hoverLabel = '';
      h.hoverPos = null;
      return;
    }

    // ==================== LAB CANVAS INTERACTION ====================
    if (app.drag.target && app.drag.target !== h.grabTarget) return;

    const vp = this.normToVirtual(h.smoothX, h.smoothY);
    const mod = getActiveLabModule();

    // Precision Minigame hands-free trigger via Pinch or Fist
    if (LabMinigame.active) {
      if ((h.gesture === 'PINCH' && prevGesture !== 'PINCH') || fistFired) {
        LabMinigame.trigger();
      }
      h.hoverLabel = 'Chụm ngón (👌) khi vạch vào vùng xanh lá!';
      h.hoverPos = null;
      return;
    }

    // Lab hover feedback
    if (h.gesture !== 'PINCH') {
      const hov = mod.onHover(app.activeExp, vp, labHelpers);
      if (hov) {
        h.hoverLabel = hov.text;
        h.hoverPos = { x: vp.x, y: vp.y };
      } else {
        h.hoverLabel = '';
        h.hoverPos = null;
      }
    }

    // Lab Pinch start -> Tap cap/lid OR Grab draggable apparatus
    if (h.gesture === 'PINCH' && !h.grabTarget && prevGesture !== 'PINCH') {
      LabAudio.init();
      if (app.autoDemo.active) stopAutoDemo();
      if (typeof isBlockedByStrictGuidedMode === 'function' && isBlockedByStrictGuidedMode(vp, 1.55)) {
        return;
      }
      const res = mod.onPointerDown(app.activeExp, vp, 1.55, labHelpers);
      if (res && res.target && res.obj) {
        h.grabTarget = res.target;
        h.grabOffX = Number.isFinite(res.obj.x) ? res.obj.x - vp.x : 0;
        h.grabOffY = Number.isFinite(res.obj.y) ? res.obj.y - vp.y : 0;
        h.grabStartX = vp.x;
        h.grabStartY = vp.y;
        h.grabMoved = false;
        app.drag.target = res.target;
      }
      renderChecklist();
      updateHintText();
    }

    // Fist dwell (✊ 0.46s) -> Quick-toggle heat source (lighter / spirit lamp) across all labs
    if (fistFired && !h.grabTarget) {
      LabAudio.init();
      if (app.autoDemo.active) stopAutoDemo();
      const stateSlot = app.activeLessonId === 'bai26'
        ? (app.activeExp === 'tn1' ? LabBai26.tn1 : LabBai26.tn2)
        : (mod.s?.[app.activeLessonId] || mod.s?.[app.activeExp] || mod.s);
      if (stateSlot && stateSlot.lighter) {
        stateSlot.lighter.on = !stateSlot.lighter.on;
        stateSlot.lighter.spark = 0.28;
        LabAudio.playLighter();
        showToast(stateSlot.lighter.on ? '✊ Đã bật bật lửa bằng AR Cam!' : '✊ Đã tắt bật lửa', 'info');
      } else if (stateSlot && stateSlot.lamp) {
        stateSlot.lamp.on = !stateSlot.lamp.on;
        if (stateSlot.lamp.on) LabAudio.playIgnite();
        else LabAudio.playGlassClick();
        showToast(stateSlot.lamp.on ? '✊ Đã bật đèn cồn bằng AR Cam!' : '✊ Đã tắt đèn cồn', 'info');
      }
    }
  },

  // ==================== 60 / 120 / 144 FPS RENDER & DRAG TICK ====================
  // Called every mainLoop frame so cursor, skeleton, dragged glassware, sliders & scrolling
  // ALWAYS run at native monitor refresh rate (never stepped to webcam FPS!)
  tickRender(dt, now) {
    if (!this.active) return;

    // Offline CV fallback runs on time-based cadence even when canvas is covered by UI
    if (this.engineMode === 'cv_fallback' && (now - this.lastCvRunAt) >= 66) {
      this.lastCvRunAt = now;
      this.runOfflineCVFrame();
    }

    const h = this.hand;
    const ce = this.ensureCursorEls();
    if (!h.active) {
      if (ce.layer && !ce.layer.classList.contains('hidden')) ce.layer.classList.add('hidden');
      return;
    }

    // Expire hand cleanly if tracking lost
    if ((now - h.lastSeenTime) >= this.GRACE_MS + 120) {
      if (h.grabTarget) this.releaseHandGrab(now);
      this.resetHand();
      this.updateHUD();
      return;
    }

    // Frame-rate-independent smooth interpolation (ultra snappy at 60/120/144Hz)
    const k = 1 - Math.exp(-36 * Math.min(0.05, dt));
    h.smoothX += (h.targetX - h.smoothX) * k;
    h.smoothY += (h.targetY - h.smoothY) * k;

    if (h.targetLandmarks && h.landmarks && h.landmarks.length === 21) {
      for (let i = 0; i < 21; i++) {
        h.landmarks[i].x += (h.targetLandmarks[i].x - h.landmarks[i].x) * k;
        h.landmarks[i].y += (h.targetLandmarks[i].y - h.landmarks[i].y) * k;
      }
    }

    const sp = this.normToScreen(h.smoothX, h.smoothY);

    // 1. Update continuous Lab Apparatus drag at full 60/144 FPS!
    if (h.grabTarget && h.gesture === 'PINCH') {
      if (app.drag.target !== h.grabTarget) {
        h.grabTarget = null;
        h.grabMoved = false;
        h.lastDropTime = now;
      } else {
        const vp = this.normToVirtual(h.smoothX, h.smoothY);
        const decay = Math.pow(0.08, dt);
        h.grabOffX *= decay;
        h.grabOffY *= decay;
        if (Math.hypot(vp.x - h.grabStartX, vp.y - h.grabStartY) > 16) {
          h.grabMoved = true;
        }
        const nx = Math.max(45, Math.min(VW - 45, vp.x + h.grabOffX));
        const ny = Math.max(62, Math.min(VH - 45, vp.y + h.grabOffY));
        getActiveLabModule().onDragMove(h.grabTarget, nx, ny);
        h.hoverLabel = '👌 Đang giữ dụng cụ · Xòe tay để thả';
        h.hoverPos = { x: nx, y: ny };
      }
    }

    // 2. Update continuous Range Slider scrubbing at full 60/144 FPS!
    if (h.uiSliderEl && h.gesture === 'PINCH') {
      if (!h.uiSliderEl.isConnected || h.uiSliderEl.offsetParent === null) {
        h.uiSliderEl = null;
        h.uiSliderRect = null;
      } else {
        this.updateSliderFromScreenX(h.uiSliderEl, sp.x, h.uiSliderRect);
      }
    }

    // 3. Update continuous UI Scroll dragging at full 60/144 FPS!
    if (h.uiScrollEl && h.gesture === 'PINCH') {
      if (!h.uiScrollEl.isConnected || h.uiScrollEl.offsetParent === null) {
        h.uiScrollEl = null;
      } else {
        const dx = sp.x - h.uiScrollLastX;
        const dy = sp.y - h.uiScrollLastY;
        h.uiScrollLastX = sp.x;
        h.uiScrollLastY = sp.y;
        if (Math.abs(dy) > 0.2) h.uiScrollEl.scrollTop -= dy * 1.65;
        if (Math.abs(dx) > 0.2) h.uiScrollEl.scrollLeft -= dx * 1.65;
      }
    }

    // 4. Update global GPU-composited DOM cursor (always visible above ALL UI & Modals!)
    if (ce.layer && ce.cursor) {
      if (ce.layer.classList.contains('hidden')) ce.layer.classList.remove('hidden');
      ce.cursor.style.transform = `translate3d(${sp.x.toFixed(1)}px, ${sp.y.toFixed(1)}px, 0)`;

      const isUiState = Boolean(h.uiHoverEl || h.uiSliderEl || h.uiScrollEl);
      const nextCls = 'ar-dom-cursor' +
        (h.gesture === 'PINCH' ? ' is-pinch' : h.gesture === 'FIST' ? ' is-fist' : '') +
        (isUiState ? ' is-ui' : '');
      if (this._lastCursorClass !== nextCls) {
        this._lastCursorClass = nextCls;
        const hadClick = ce.cursor.classList.contains('is-click');
        ce.cursor.className = hadClick ? nextCls + ' is-click' : nextCls;
      }

      // Fist dwell progress arc
      if (ce.dwellSvg && ce.dwellArc) {
        if (h.fistProgress > 0 && h.fistProgress < 1) {
          if (this._lastDwellOpacity !== '1') {
            this._lastDwellOpacity = '1';
            ce.dwellSvg.style.opacity = '1';
          }
          ce.dwellArc.style.strokeDashoffset = (176 * (1 - h.fistProgress)).toFixed(1);
        } else if (this._lastDwellOpacity !== '0') {
          this._lastDwellOpacity = '0';
          ce.dwellSvg.style.opacity = '0';
        }
      }

      // Cursor pill text
      if (ce.pill) {
        const pillText = h.uiSliderEl
          ? '👌 Đang kéo thanh trượt'
          : h.uiScrollEl
          ? '👌 Đang cuộn trang'
          : (h.uiHoverLabel || h.hoverLabel || '');
        if (this._lastCursorPill !== pillText) {
          this._lastCursorPill = pillText;
          if (pillText) {
            ce.pill.textContent = pillText;
            ce.pill.classList.remove('hidden');
          } else {
            ce.pill.classList.add('hidden');
          }
        }
        // Flip pill below cursor if near very top edge so it never clips off-screen
        if (pillText) {
          const nextTop = sp.y < 64 ? '28px' : '-46px';
          if (this._lastPillTop !== nextTop) {
            this._lastPillTop = nextTop;
            ce.pill.style.top = nextTop;
          }
        }
      }
    }
  },

  // Video renders on hardware-accelerated <video> behind canvas (zero drawImage copy!).
  drawCameraBackdrop(ctx, w, h) {
    if (!this.active || !this.videoEl || this.videoEl.readyState < 2 || this.videoEl.videoWidth === 0) return false;
    const vw = this.videoEl.videoWidth, vh = this.videoEl.videoHeight;
    const vt = this.videoTransform;
    if (vt.vw !== vw || vt.vh !== vh || vt.canvasW !== w || vt.canvasH !== h) {
      this.videoTransform = this.computeCoverTransform(vw, vh, w, h);
    }

    // Subtle scrim for glassware contrast over real classroom lighting
    ctx.fillStyle = app.theme === 'dark' ? 'rgba(2, 6, 23, 0.32)' : 'rgba(15, 23, 42, 0.14)';
    ctx.fillRect(0, 0, w, h);

    // Subtle AR optical viewfinder corners
    const m = 18, len = 22;
    ctx.save();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.52)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m, m + len); ctx.lineTo(m, m); ctx.lineTo(m + len, m);
    ctx.moveTo(w - m - len, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + len);
    ctx.moveTo(m, h - m - len); ctx.lineTo(m, h - m); ctx.lineTo(m + len, h - m);
    ctx.moveTo(w - m - len, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - len);
    ctx.stroke();
    ctx.restore();
    return true;
  },

  // Draws 21-joint hand skeleton & calibration box on lab canvas
  // (The main reticle + hover pill is rendered on top of ALL UI via #arDomCursor!)
  drawOverlay(ctx, w, h) {
    if (!this.active) return;
    const now = performance.now();

    if (now < this.calibratingUntil) {
      const bw = Math.min(260, w * 0.28), bh = Math.min(260, h * 0.36);
      ctx.save();
      ctx.setLineDash([8, 6]);
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 3;
      ctx.strokeRect((w - bw) * 0.5, (h - bh) * 0.5, bw, bh);
      ctx.setLineDash([]);
      ctx.fillStyle = '#a7f3d0';
      ctx.font = `700 13px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText('Đặt lòng bàn tay vào khung để hiệu chuẩn...', w * 0.5, (h - bh) * 0.5 - 12);
      ctx.restore();
    }

    const hand = this.hand;
    if (!hand.active) return;

    const lm = hand.landmarks;
    if (!lm || lm.length !== 21) return;

    ctx.save();
    // Single batched path for all 21 skeleton bones
    ctx.strokeStyle = hand.gesture === 'PINCH'
      ? '#fbbf24'
      : hand.gesture === 'FIST'
      ? '#fb7185'
      : hand.uiHoverEl
      ? 'rgba(56, 189, 248, 0.85)'
      : 'rgba(52, 211, 153, 0.85)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < AR_HAND_CONNECTIONS.length; i++) {
      const a = lm[AR_HAND_CONNECTIONS[i][0]];
      const b = lm[AR_HAND_CONNECTIONS[i][1]];
      ctx.moveTo(a.x * w, a.y * h);
      ctx.lineTo(b.x * w, b.y * h);
    }
    ctx.stroke();

    // 3 batched fill passes for all 21 joints
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    for (let idx = 0; idx < 21; idx++) {
      if (AR_TIP_INDICES.has(idx)) continue;
      const px = lm[idx].x * w, py = lm[idx].y * h;
      ctx.moveTo(px + 2.4, py);
      ctx.arc(px, py, 2.4, 0, Math.PI * 2);
    }
    ctx.fill();

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    for (let i = 0; i < AR_OTHER_TIPS.length; i++) {
      const idx = AR_OTHER_TIPS[i];
      const px = lm[idx].x * w, py = lm[idx].y * h;
      ctx.moveTo(px + 3.8, py);
      ctx.arc(px, py, 3.8, 0, Math.PI * 2);
    }
    ctx.fill();

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    for (let i = 0; i < AR_PINCH_TIPS.length; i++) {
      const idx = AR_PINCH_TIPS[i];
      const px = lm[idx].x * w, py = lm[idx].y * h;
      ctx.moveTo(px + 5.2, py);
      ctx.arc(px, py, 5.2, 0, Math.PI * 2);
    }
    ctx.fill();

    ctx.strokeStyle = hand.gesture === 'PINCH' ? '#f59e0b' : 'rgba(255,255,255,0.42)';
    ctx.lineWidth = hand.gesture === 'PINCH' ? 3.0 : 1.5;
    ctx.beginPath();
    ctx.moveTo(lm[4].x * w, lm[4].y * h);
    ctx.lineTo(lm[8].x * w, lm[8].y * h);
    ctx.stroke();
    ctx.restore();
  },

  updateHUD(customStatus) {
    if (!this._hudEls) {
      this._hudEls = {
        statusEl: document.getElementById('arHudStatus'),
        engineEl: document.getElementById('arHudEngine'),
        engineNoteEl: document.getElementById('arHudEngineNote'),
        precBtn: document.getElementById('arPrecisionBtn')
      };
    }
    const { statusEl, engineEl, engineNoteEl, precBtn } = this._hudEls;

    const nextEngine = this.engineMode === 'tasks_gpu'
      ? 'Tự động (Nhanh)'
      : this.engineMode === 'tasks_cpu'
      ? 'Tự động (Ổn định)'
      : this.engineMode === 'mediapipe'
      ? (this.modelComplexity === 1 ? 'Cơ bản (Độ chính xác cao)' : 'Cơ bản (Mượt)')
      : (this.engineMode === 'cv_fallback' ? 'Nhận diện không cần mạng' : 'Tự động');
    if (engineEl && this._lastHudEngine !== nextEngine) {
      this._lastHudEngine = nextEngine;
      engineEl.textContent = nextEngine;
    }
    if (engineNoteEl && this._lastHudEngineNote !== nextEngine) {
      this._lastHudEngineNote = nextEngine;
      engineNoteEl.textContent = `Chế độ xử lý: ${nextEngine}`;
    }

    const nextPrec = this.modelComplexity === 1 ? 'Độ nhạy: Cao' : 'Độ nhạy: Mượt';
    if (precBtn && this._lastHudPrec !== nextPrec) {
      this._lastHudPrec = nextPrec;
      precBtn.textContent = nextPrec;
    }

    if (!statusEl) return;
    let nextStatus = customStatus;
    if (!nextStatus) {
      const h = this.hand;
      if (!this.active) {
        nextStatus = 'Camera đang tắt';
      } else if (!h.active) {
        nextStatus = 'Đưa bàn tay vào trước camera';
      } else if (h.uiSliderEl) {
        nextStatus = 'Đang kéo thanh trượt · Xòe tay để thả';
      } else if (h.uiScrollEl) {
        nextStatus = 'Đang cuộn trang · Xòe tay để dừng';
      } else if (h.uiHoverEl) {
        const lbl = (h.uiHoverLabel || '').replace(/^👌\s*/, '');
        nextStatus = lbl ? `Chụm 2 ngón để bấm: ${lbl}` : 'Chụm 2 ngón để bấm nút';
      } else if (h.gesture === 'PINCH') {
        nextStatus = h.grabTarget ? 'Đang cầm đồ vật · Xòe tay để thả' : 'Đang chụm tay';
      } else if (h.gesture === 'FIST') {
        nextStatus = h.fistProgress > 0 && !h.fistTriggered
          ? `Giữ nắm tay để bật / tắt lửa (${Math.round(h.fistProgress * 100)}%)`
          : 'Đang nắm tay';
      } else if (h.gesture === 'OPEN' || h.gesture === 'NEUTRAL' || h.gesture === 'POINT') {
        nextStatus = 'Đã nhận tay · Chụm 2 ngón để cầm hoặc bấm';
      } else {
        nextStatus = 'Đang nhận diện bàn tay...';
      }
    }
    if (this._lastHudStatus !== nextStatus) {
      this._lastHudStatus = nextStatus;
      statusEl.textContent = nextStatus;
    }
  }
};
