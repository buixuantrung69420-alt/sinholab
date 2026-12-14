/* ==========================================================================
   SinHoLab — Dual-Mode AR Camera & 3D Hand Gesture Engine
   Ported & adapted from EcoSTEM AR Lab V4 Engine:
   - One-Euro Filter (zero-jitter cursor + 21 landmarks)
   - Lazy-loaded MediaPipe Hands 3D (0 KB overhead in Mouse mode)
   - Offline YCbCr Skin-Cluster Computer Vision Fallback + Palm Calibration
   - Absolute geometric separation: PINCH (grab/drag/tap) vs FIST (action) vs OPEN
   - Seamless bridge to SinHoLab pointer/drag/hover & LabMinigame APIs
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
  constructor(minCutoff = 1.6, beta = 0.08, dCutoff = 1.0) {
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

const LabARCamera = {
  active: false,
  starting: false,
  facingMode: 'user',       // 'user' | 'environment'
  engineMode: 'off',        // 'off' | 'mediapipe' | 'cv_fallback'
  modelComplexity: 0,       // 0 (lite - smooth default) | 1 (high)
  stream: null,
  videoEl: null,
  mpHands: null,
  mpReady: false,
  isSendingFrame: false,
  pumpToken: 0,
  lastVideoTime: -1,
  lastInferenceAt: 0,
  targetIntervalMs: 38,     // ~26 Hz inference leaves 60 FPS free for canvas rendering
  slowFrameCount: 0,
  lastCvRunAt: 0,
  calibratingUntil: 0,
  skinProfile: { crMin: 133, crMax: 173, cbMin: 77, cbMax: 127 },
  videoTransform: { drawW: 640, drawH: 360, offsetX: 0, offsetY: 0, canvasW: 640, canvasH: 360, vw: 0, vh: 0 },

  // Reusable downscaled buffers (zero per-frame reallocation)
  mpCanvas: null,
  mpCtx: null,
  offCanvas: null,
  offCtx: null,
  skinGrid: new Uint16Array(16 * 12),

  // Cached HUD DOM refs & strings (zero redundant DOM writes)
  _hudEls: null,
  _lastHudEngine: '',
  _lastHudPrec: '',
  _lastHudStatus: '',
  _lastHoverLabel: '',
  _lastHoverWidth: 0,

  // Primary hand tracking slot
  hand: {
    active: false,
    smoothX: 0.5,
    smoothY: 0.5,
    gesture: 'NONE',        // 'OPEN' | 'PINCH' | 'FIST' | 'POINT' | 'NEUTRAL' | 'NONE'
    openFingers: 0,
    confidence: 0,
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
    grabTarget: null,
    grabOffX: 0,
    grabOffY: 0,
    grabStartX: 0,
    grabStartY: 0,
    grabMoved: false,
    hoverLabel: '',
    hoverPos: null,
    cursorFilterX: new AROneEuroFilter(1.7, 0.09, 1.0),
    cursorFilterY: new AROneEuroFilter(1.7, 0.09, 1.0),
    landmarkFilters: Array.from({ length: 21 }, () => ({
      x: new AROneEuroFilter(2.4, 0.07, 1.0),
      y: new AROneEuroFilter(2.4, 0.07, 1.0)
    }))
  },

  WINDOW_SIZE: 6,
  GRACE_MS: 260,
  FIST_DWELL_MS: 460,
  POST_DROP_LOCK_MS: 750,
  FIST_REFRACTORY_MS: 900,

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

  resetHand() {
    const h = this.hand;
    h.active = false;
    h.gesture = 'NONE';
    h.openFingers = 0;
    h.confidence = 0;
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
    h.cursorFilterX.reset();
    h.cursorFilterY.reset();
    h.landmarkFilters.forEach(f => { f.x.reset(); f.y.reset(); });
  },

  clearGrab() {
    const h = this.hand;
    h.grabTarget = null;
    h.grabMoved = false;
    h.hoverLabel = '';
    h.hoverPos = null;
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
    return { drawW, drawH, offsetX, offsetY, canvasW: W, canvasH: H };
  },

  mapVideoNormToCanvasNorm(vx, vy) {
    const vt = this.videoTransform;
    const px = vt.offsetX + vx * vt.drawW;
    const py = vt.offsetY + vy * vt.drawH;
    return {
      x: Math.min(0.98, Math.max(0.02, px / Math.max(1, vt.canvasW))),
      y: Math.min(0.96, Math.max(0.04, py / Math.max(1, vt.canvasH)))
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

  loadMediaPipeHands(timeoutMs = 7000) {
    return new Promise((resolve) => {
      if (typeof window.Hands !== 'undefined') {
        resolve(true);
        return;
      }
      let finished = false;
      const timer = setTimeout(() => {
        if (!finished) { finished = true; resolve(false); }
      }, timeoutMs);

      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/hands.js';
      script.crossOrigin = 'anonymous';
      script.onload = () => {
        if (!finished) {
          finished = true;
          clearTimeout(timer);
          resolve(typeof window.Hands !== 'undefined');
        }
      };
      script.onerror = () => {
        if (!finished) {
          finished = true;
          clearTimeout(timer);
          resolve(false);
        }
      };
      document.head.appendChild(script);
    });
  },

  async start() {
    if (this.active || this.starting) return true;
    this.starting = true;
    this.videoEl = document.getElementById('arWebcamVideo');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.starting = false;
      showToast('Trình duyệt không hỗ trợ AR Cam. Hãy dùng chuột hoặc chạm tay.', 'warn');
      return false;
    }

    this.updateHUD('Đang kết nối AR Cam...', 'connecting');

    const constraintsList = [
      { video: { facingMode: this.facingMode, width: { ideal: 640 }, height: { ideal: 360 }, frameRate: { ideal: 30, max: 30 } }, audio: false },
      { video: { facingMode: this.facingMode, width: { ideal: 640 }, height: { ideal: 480 } }, audio: false },
      { video: { facingMode: this.facingMode }, audio: false },
      { video: true, audio: false }
    ];

    let stream = null;
    let lastErr = null;
    for (const c of constraintsList) {
      try {
        stream = await navigator.mediaDevices.getUserMedia(c);
        if (stream) break;
      } catch (err) {
        lastErr = err;
      }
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
          const onMeta = () => { v.removeEventListener('loadedmetadata', onMeta); resolve(); };
          v.addEventListener('loadedmetadata', onMeta);
          setTimeout(resolve, 1500);
        }
      });

      await v.play();
      this.active = true;
      this.starting = false;
      this.lastVideoTime = -1;
      this.lastInferenceAt = 0;
      this.lastCvRunAt = 0;
      this.targetIntervalMs = 38;
      this.slowFrameCount = 0;
      this.resetHand();
      this.engineMode = 'cv_fallback';
      this.updateHUD();

      // Progressive upgrade to MediaPipe 3D Hands (21 joints)
      const mpLoaded = await this.loadMediaPipeHands(7000);
      if (mpLoaded && this.active) {
        try {
          if (!this.mpHands) {
            this.mpHands = new window.Hands({
              locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1646424915/${file}`
            });
            this.mpHands.onResults((res) => this.onMediaPipeResults(res));
          }
          this.mpHands.setOptions({
            maxNumHands: 1,
            modelComplexity: this.modelComplexity,
            minDetectionConfidence: 0.68,
            minTrackingConfidence: 0.62
          });
          this.mpReady = true;
          this.engineMode = 'mediapipe';
          this.updateHUD();
          this.pumpToken++;
          this.runMediaPipePump(this.pumpToken);
        } catch (e) {
          this.mpReady = false;
          this.engineMode = 'cv_fallback';
          this.updateHUD();
        }
      }

      showToast(
        this.engineMode === 'mediapipe'
          ? 'AR Cam sẵn sàng! Chụm ngón (👌) để gắp/mở nắp · Nắm tay (✊) để bật lửa.'
          : 'AR Cam sẵn sàng (Chế độ Offline)!',
        'check'
      );
      return true;
    } catch (e) {
      this.starting = false;
      this.stop();
      showToast('Không thể khởi chạy luồng hình ảnh AR Cam.', 'warn');
      return false;
    }
  },

  stop() {
    if (this.hand.grabTarget) {
      this.releaseHandGrab(performance.now());
    }
    this.active = false;
    this.starting = false;
    this.mpReady = false;
    this.isSendingFrame = false;
    this.pumpToken++;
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
    this.facingMode = this.facingMode === 'user' ? 'environment' : 'user';
    this.stop();
    const ok = await this.start();
    if (!ok && typeof setInputMode === 'function') {
      setInputMode('mouse', true);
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
    if (this.mpHands && this.mpReady) {
      this.mpHands.setOptions({
        maxNumHands: 1,
        modelComplexity: this.modelComplexity,
        minDetectionConfidence: 0.70,
        minTrackingConfidence: 0.65
      });
    }
    this.updateHUD();
    showToast(this.modelComplexity === 1 ? 'Độ nhạy nhận diện tay: Cao' : 'Độ nhạy nhận diện tay: Nhẹ (mượt cho máy yếu)', 'info');
  },

  async runMediaPipePump(token) {
    const v = this.videoEl;
    while (this.active && this.mpReady && this.mpHands && token === this.pumpToken) {
      const now = performance.now();
      const due = (now - this.lastInferenceAt) >= this.targetIntervalMs;
      if (due && !this.isSendingFrame && v && v.readyState >= 2 && v.videoWidth > 0 && v.currentTime !== this.lastVideoTime) {
        this.lastVideoTime = v.currentTime;
        this.lastInferenceAt = now;
        this.isSendingFrame = true;
        const t0 = performance.now();
        try {
          // Downscale video into a small reusable canvas so MediaPipe uploads 4-16x fewer pixels
          this.ensureMpCanvas(v.videoWidth, v.videoHeight);
          this.mpCtx.drawImage(v, 0, 0, this.mpCanvas.width, this.mpCanvas.height);
          await this.mpHands.send({ image: this.mpCanvas });
          const elapsed = performance.now() - t0;
          if (elapsed > 55) {
            this.slowFrameCount++;
            this.targetIntervalMs = Math.min(72, Math.max(46, Math.round(elapsed * 1.15)));
            if (this.slowFrameCount >= 8 && this.modelComplexity === 1) {
              this.modelComplexity = 0;
              this.mpHands.setOptions({
                maxNumHands: 1,
                modelComplexity: 0,
                minDetectionConfidence: 0.68,
                minTrackingConfidence: 0.62
              });
              this.updateHUD();
              showToast('AR Cam tự động chuyển sang chế độ nhẹ để giữ độ mượt.', 'info');
            }
          } else {
            this.slowFrameCount = Math.max(0, this.slowFrameCount - 1);
            this.targetIntervalMs = elapsed < 24 ? 34 : 42;
          }
        } catch (e) {
          this.mpReady = false;
          this.isSendingFrame = false;
          this.engineMode = 'cv_fallback';
          this.updateHUD();
          break;
        }
        this.isSendingFrame = false;
      }
      // Yield cleanly with setTimeout so mainLoop 60fps canvas rendering is never starved
      await new Promise(r => setTimeout(r, 16));
    }
  },

  pushGestureVote(rawGesture) {
    const h = this.hand;
    h.history.push(rawGesture);
    if (h.history.length > this.WINDOW_SIZE) h.history.shift();

    // Responsive & stable PINCH (2 frames to grab, 2 frames to release)
    if (rawGesture === 'PINCH') {
      h.pinchFrames++;
      h.releaseFrames = 0;
      if (h.pinchFrames >= 2) return 'PINCH';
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
      return maxC >= 4 ? 'FIST' : (h.gesture === 'FIST' ? 'FIST' : 'NEUTRAL');
    }
    return maxC >= 3 ? best : (h.gesture === 'NONE' ? rawGesture : h.gesture);
  },

  onMediaPipeResults(results) {
    if (!this.active) return;
    const now = performance.now();
    const rawList = results.multiHandLandmarks || [];
    const handedList = results.multiHandedness || [];
    const v = this.videoEl;
    const aspect = (v && v.videoWidth ? v.videoWidth : 640) / Math.max(1, v && v.videoHeight ? v.videoHeight : 480);
    const mirror = this.facingMode === 'user';

    // Filter out distant background hands & low confidence
    const valid = [];
    for (let i = 0; i < rawList.length; i++) {
      const lm = rawList[i];
      const score = handedList[i]?.score ?? 0.9;
      const scale = Math.hypot((lm[9].x - lm[0].x) * aspect, lm[9].y - lm[0].y);
      if (score >= 0.70 && scale >= 0.085) {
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

    const indexOpen  = indexPip  > 142 && dist3D(8, 0)  > dist3D(6, 0)  * 1.08;
    const middleOpen = middlePip > 140 && dist3D(12, 0) > dist3D(10, 0) * 1.08;
    const ringOpen   = ringPip   > 138 && dist3D(16, 0) > dist3D(14, 0) * 1.08;
    const pinkyOpen  = pinkyPip  > 135 && dist3D(20, 0) > dist3D(18, 0) * 1.08;
    const thumbOpen  = thumbIp   > 142 && dist3D(4, 5)  > handScale * 0.42;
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

    const indexExtendedEnough = dist3D(8, 0) > handScale * 1.08;
    const nonCurledSupport = [middlePip, ringPip, pinkyPip].filter(a => a > 116).length;
    const canEnterPinch = !allFourCurledTight && indexExtendedEnough && (nonCurledSupport >= 2 || Boolean(h.grabTarget));

    if (allFourCurledTight && !h.grabTarget) {
      h.pinchLatched = false;
    } else if (!h.pinchLatched && canEnterPinch && pinchRatio < 0.36) {
      h.pinchLatched = true;
    } else if (h.pinchLatched && pinchRatio > 0.51) {
      h.pinchLatched = false;
    }

    h.isReleasingFreeze = Boolean(
      h.grabTarget && h.pinchLatched && pinchRatio > 0.38 && pinchOpeningSpeed > 0.038
    );

    let rawGesture = 'NEUTRAL';
    if (h.pinchLatched) rawGesture = 'PINCH';
    else if (allFourCurledTight) rawGesture = 'FIST';
    else if (openCount >= 4) rawGesture = 'OPEN';
    else if (indexOpen && !middleOpen && !ringOpen && !pinkyOpen) rawGesture = 'POINT';

    const stableGesture = this.pushGestureVote(rawGesture);

    let anchorX, anchorY;
    if (stableGesture === 'FIST') {
      anchorX = canvasLm[9].x;
      anchorY = canvasLm[9].y;
    } else {
      const midX = (canvasLm[4].x + canvasLm[8].x) * 0.5;
      const midY = (canvasLm[4].y + canvasLm[8].y) * 0.5;
      const blend = Math.min(1, Math.max(0, (0.88 - pinchRatio) / 0.50));
      anchorX = canvasLm[8].x * (1 - blend) + midX * blend;
      anchorY = canvasLm[8].y * (1 - blend) + midY * blend;
    }

    const smoothX = h.isReleasingFreeze ? h.smoothX : h.cursorFilterX.filter(anchorX, now);
    const smoothY = h.isReleasingFreeze ? h.smoothY : h.cursorFilterY.filter(anchorY, now);

    const prevGesture = h.gesture;
    const fistFired = this._updateFistDwell(stableGesture, now);

    h.active = true;
    h.landmarks = canvasLm;
    h.smoothX = smoothX;
    h.smoothY = smoothY;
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

    if (stableGesture === 'FIST' && !h.grabTarget && postDropSafe) {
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

    const hand = this.hand;
    if (bestCluster > 8) {
      const mapped = this.mapVideoNormToCanvasNorm((bestGx + 0.5) / gridW, (bestGy + 0.5) / gridH);
      const sx = hand.cursorFilterX.filter(mapped.x, now);
      const sy = hand.cursorFilterY.filter(mapped.y, now);
      const density = maxCell / Math.max(1, bestCluster / 9);
      const rawG = density > 1.42 ? 'FIST' : density > 1.15 ? 'PINCH' : 'OPEN';
      const stableG = this.pushGestureVote(rawG);
      const prevG = hand.gesture;
      const fistFired = this._updateFistDwell(stableG, now);

      hand.active = true;
      hand.lastSeenTime = now;
      hand.smoothX = sx;
      hand.smoothY = sy;
      hand.gesture = stableG;
      hand.openFingers = stableG === 'FIST' ? 0 : stableG === 'PINCH' ? 2 : 5;
      hand.confidence = 0.84;

      this.applyHandInteraction(prevG, fistFired, now);
      this.updateHUD();
    } else if (hand.active) {
      if (hand.grabTarget) this.releaseHandGrab(now);
      this.resetHand();
      this.updateHUD();
    }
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
    if (app.activeWipLessonId || app.quiz.open || app.incidentLocked) return;
    // Let active mouse/touch drag take priority if user touches screen directly
    if (app.drag.target && app.drag.target !== this.hand.grabTarget) return;

    const h = this.hand;
    const vp = this.normToVirtual(h.smoothX, h.smoothY);
    const mod = getActiveLabModule();

    // Precision Minigame hands-free trigger via Pinch or Fist!
    if (LabMinigame.active) {
      if ((h.gesture === 'PINCH' && prevGesture !== 'PINCH') || fistFired) {
        LabMinigame.trigger();
      }
      h.hoverLabel = 'Chụm ngón (👌) khi vạch vào vùng xanh lá!';
      h.hoverPos = null;
      return;
    }

    // 1. Release grabbed object if pinch ended
    if (h.gesture !== 'PINCH' && h.grabTarget) {
      this.releaseHandGrab(now);
    }

    // 2. Hover feedback when not pinching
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

    // 3. Pinch start -> Tap cap/lid OR Grab draggable apparatus!
    if (h.gesture === 'PINCH') {
      if (!h.grabTarget && prevGesture !== 'PINCH') {
        LabAudio.init();
        if (app.autoDemo.active) stopAutoDemo();
        const res = mod.onPointerDown(app.activeExp, vp, 1.55, labHelpers);
        if (res && res.target && res.obj) {
          h.grabTarget = res.target;
          h.grabOffX = res.obj.x - vp.x;
          h.grabOffY = res.obj.y - vp.y;
          h.grabStartX = vp.x;
          h.grabStartY = vp.y;
          h.grabMoved = false;
          app.drag.target = res.target;
        }
        renderChecklist();
        updateHintText();
      }

      // Move currently grabbed apparatus smoothly
      if (h.grabTarget) {
        if (app.drag.target !== h.grabTarget) {
          // Lab cancelled drag (e.g., opened Minigame or triggered safety bounce)
          h.grabTarget = null;
          h.grabMoved = false;
          h.lastDropTime = now;
        } else {
          h.grabOffX *= 0.90;
          h.grabOffY *= 0.90;
          if (Math.hypot(vp.x - h.grabStartX, vp.y - h.grabStartY) > 16) {
            h.grabMoved = true;
          }
          const nx = Math.max(45, Math.min(VW - 45, vp.x + h.grabOffX));
          const ny = Math.max(62, Math.min(VH - 45, vp.y + h.grabOffY));
          mod.onDragMove(h.grabTarget, nx, ny);
          h.hoverLabel = '👌 Đang giữ dụng cụ · Xòe tay để thả';
          h.hoverPos = { x: nx, y: ny };
        }
      }
    }

    // 4. Fist dwell (✊ 0.46s) -> Quick-toggle heat source (lighter / spirit lamp)
    if (fistFired && !h.grabTarget) {
      LabAudio.init();
      if (app.activeLessonId === 'bai26') {
        const s = app.activeExp === 'tn1' ? LabBai26.tn1 : LabBai26.tn2;
        if (s && s.lighter) {
          s.lighter.on = !s.lighter.on;
          s.lighter.spark = 0.28;
          LabAudio.playLighter();
          showToast(s.lighter.on ? '✊ Đã bật bật lửa bằng cử chỉ tay!' : '✊ Đã tắt bật lửa', 'info');
        }
      } else if (app.activeLessonId === 'bai27' && app.activeExp === 't3' && LabBai27.s.t3) {
        LabBai27.s.t3.lamp.on = !LabBai27.s.t3.lamp.on;
        LabAudio.playIgnite();
        showToast(LabBai27.s.t3.lamp.on ? '✊ Đã bật đèn cồn!' : '✊ Đã tắt đèn cồn', 'info');
      }
    }
  },

  // Video renders on hardware-accelerated <video> behind canvas (zero drawImage copy!).
  // Here we only cache the cover transform + draw lightweight scrim & viewfinder corners.
  drawCameraBackdrop(ctx, w, h) {
    if (!this.active || !this.videoEl || this.videoEl.readyState < 2 || this.videoEl.videoWidth === 0) return false;
    const vw = this.videoEl.videoWidth, vh = this.videoEl.videoHeight;
    const vt = this.videoTransform;
    if (vt.vw !== vw || vt.vh !== vh || vt.canvasW !== w || vt.canvasH !== h) {
      const nextVt = this.computeCoverTransform(vw, vh, w, h);
      nextVt.vw = vw;
      nextVt.vh = vh;
      this.videoTransform = nextVt;
    }

    // Subtle scrim for glassware contrast over real classroom lighting
    ctx.fillStyle = app.theme === 'dark' ? 'rgba(2, 6, 23, 0.34)' : 'rgba(15, 23, 42, 0.16)';
    ctx.fillRect(0, 0, w, h);

    // Subtle AR optical viewfinder corners
    const m = 18, len = 22;
    ctx.save();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m, m + len); ctx.lineTo(m, m); ctx.lineTo(m + len, m);
    ctx.moveTo(w - m - len, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + len);
    ctx.moveTo(m, h - m - len); ctx.lineTo(m, h - m); ctx.lineTo(m + len, h - m);
    ctx.moveTo(w - m - len, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - len);
    ctx.stroke();
    ctx.restore();

    // Time-based throttle for offline CV fallback (~15 Hz, consistent on 60Hz & 120Hz)
    if (this.engineMode === 'cv_fallback') {
      const now = performance.now();
      if (now - this.lastCvRunAt >= 66) {
        this.lastCvRunAt = now;
        this.runOfflineCVFrame();
      }
    }
    return true;
  },

  // Draws 21-joint hand skeleton, precision reticle, dwell ring & calibration box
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

    ctx.save();
    const lm = hand.landmarks;
    if (lm && lm.length === 21) {
      // Single batched path for all 21 skeleton bones
      ctx.strokeStyle = hand.gesture === 'PINCH'
        ? '#fbbf24'
        : hand.gesture === 'FIST'
        ? '#fb7185'
        : 'rgba(52, 211, 153, 0.88)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i < AR_HAND_CONNECTIONS.length; i++) {
        const a = lm[AR_HAND_CONNECTIONS[i][0]];
        const b = lm[AR_HAND_CONNECTIONS[i][1]];
        ctx.moveTo(a.x * w, a.y * h);
        ctx.lineTo(b.x * w, b.y * h);
      }
      ctx.stroke();

      // 3 batched fill passes instead of 21 individual beginPath/fill calls
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      for (let idx = 0; idx < 21; idx++) {
        if (AR_TIP_INDICES.has(idx)) continue;
        const px = lm[idx].x * w, py = lm[idx].y * h;
        ctx.moveTo(px + 2.6, py);
        ctx.arc(px, py, 2.6, 0, Math.PI * 2);
      }
      ctx.fill();

      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      for (const idx of [12, 16, 20]) {
        const px = lm[idx].x * w, py = lm[idx].y * h;
        ctx.moveTo(px + 4, py);
        ctx.arc(px, py, 4, 0, Math.PI * 2);
      }
      ctx.fill();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      for (const idx of [4, 8]) {
        const px = lm[idx].x * w, py = lm[idx].y * h;
        ctx.moveTo(px + 5.8, py);
        ctx.arc(px, py, 5.8, 0, Math.PI * 2);
      }
      ctx.fill();

      ctx.strokeStyle = hand.gesture === 'PINCH' ? '#f59e0b' : 'rgba(255,255,255,0.45)';
      ctx.lineWidth = hand.gesture === 'PINCH' ? 3.2 : 1.6;
      ctx.beginPath();
      ctx.moveTo(lm[4].x * w, lm[4].y * h);
      ctx.lineTo(lm[8].x * w, lm[8].y * h);
      ctx.stroke();
    }

    // Precision Reticle
    const hx = hand.smoothX * w;
    const hy = hand.smoothY * h;
    const isGrabbing = Boolean(hand.grabTarget);
    const baseR = hand.gesture === 'PINCH' ? 14 : Math.max(15, Math.min(26, hand.pinchRatio * 32));

    ctx.strokeStyle = hand.gesture === 'PINCH'
      ? '#fbbf24'
      : hand.gesture === 'FIST'
      ? '#f43f5e'
      : '#34d399';
    ctx.lineWidth = isGrabbing ? 3.2 : 2.4;
    ctx.beginPath();
    ctx.arc(hx, hy, baseR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = hand.gesture === 'PINCH' ? '#fbbf24' : '#ffffff';
    ctx.beginPath();
    ctx.arc(hx, hy, isGrabbing ? 4.5 : 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Fist dwell ring
    if (hand.fistProgress > 0 && hand.fistProgress < 1) {
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(hx, hy, 32, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * hand.fistProgress);
      ctx.stroke();
    }

    // Hover / Grab pill near reticle (cached text width)
    if (hand.hoverLabel) {
      ctx.font = `600 12px ${FONT}`;
      if (this._lastHoverLabel !== hand.hoverLabel) {
        this._lastHoverLabel = hand.hoverLabel;
        this._lastHoverWidth = ctx.measureText(hand.hoverLabel).width + 20;
      }
      const tw = this._lastHoverWidth;
      const px = Math.max(12, Math.min(w - tw - 12, hx - tw * 0.5));
      const py = Math.max(76, hy - baseR - 36);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
      roundRect(ctx, px, py, tw, 26, 13, true, false);
      ctx.strokeStyle = isGrabbing ? 'rgba(251, 191, 36, 0.6)' : 'rgba(52, 211, 153, 0.45)';
      ctx.lineWidth = 1;
      roundRect(ctx, px, py, tw, 26, 13, false, true);
      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.fillText(hand.hoverLabel, px + tw * 0.5, py + 17);
    }

    ctx.restore();
  },

  updateHUD(customStatus) {
    if (!this._hudEls) {
      this._hudEls = {
        statusEl: document.getElementById('arHudStatus'),
        engineEl: document.getElementById('arHudEngine'),
        precBtn: document.getElementById('arPrecisionBtn')
      };
    }
    const { statusEl, engineEl, precBtn } = this._hudEls;

    const nextEngine = this.engineMode === 'mediapipe'
      ? (this.modelComplexity === 1 ? 'AR Cam · Cao' : 'AR Cam · Nhẹ')
      : (this.engineMode === 'cv_fallback' ? 'AR Cam · Offline' : 'AR Cam');
    if (engineEl && this._lastHudEngine !== nextEngine) {
      this._lastHudEngine = nextEngine;
      engineEl.textContent = nextEngine;
    }

    const nextPrec = this.modelComplexity === 1 ? 'Độ nhạy: Cao' : 'Độ nhạy: Nhẹ';
    if (precBtn && this._lastHudPrec !== nextPrec) {
      this._lastHudPrec = nextPrec;
      precBtn.textContent = nextPrec;
    }

    if (!statusEl) return;
    let nextStatus = customStatus;
    if (!nextStatus) {
      const h = this.hand;
      if (!this.active) {
        nextStatus = 'AR Cam đang tắt';
      } else if (!h.active) {
        nextStatus = 'Đưa bàn tay vào khung hình (👌 chụm để gắp)';
      } else if (h.gesture === 'PINCH') {
        nextStatus = h.grabTarget ? '👌 Đang giữ dụng cụ · Xòe để thả' : '👌 Chụm ngón (Chọn / Gắp)';
      } else if (h.gesture === 'FIST') {
        nextStatus = h.fistProgress > 0 && !h.fistTriggered
          ? `✊ Giữ bật/tắt lửa ${Math.round(h.fistProgress * 100)}%`
          : '✊ Nắm tay';
      } else if (h.gesture === 'OPEN') {
        nextStatus = `🖐️ Xòe bàn tay (${h.openFingers}/5)`;
      } else if (h.gesture === 'POINT') {
        nextStatus = '☝️ Chỉ ngón trỏ';
      } else if (h.gesture === 'NEUTRAL') {
        nextStatus = `✋ Đang di chuyển (${h.openFingers}/5)`;
      } else {
        nextStatus = 'Đang theo dõi tay...';
      }
    }
    if (this._lastHudStatus !== nextStatus) {
      this._lastHudStatus = nextStatus;
      statusEl.textContent = nextStatus;
    }
  }
};
