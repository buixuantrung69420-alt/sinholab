/* ==========================================================================
   SinHoLab — Bộ điều khiển góc nhìn cận cảnh & thao tác chính xác
   Hỗ trợ Hóa học, Sinh học và Vật lí: nhỏ giọt, gắp mẫu, đo lường,
   quang học, mạch điện và chế độ tổng quát.
   ========================================================================== */

const LabMinigame = {
  active: false,
  config: null,
  cursor: 0.15,      // 0..1 vị trí kim trượt chuẩn hóa
  dir: 1,            // +1 hoặc -1
  speed: 0.95,       // số lượt quét mỗi giây
  zoneStart: 0.36,   // điểm đầu vùng xanh lá
  zoneEnd: 0.64,     // điểm cuối vùng xanh lá
  hits: 0,
  needed: 3,
  flash: 0,          // +1 trúng vùng xanh, -1 lệch nhịp
  animT: 0,          // tiến độ mở khung 0..1
  dropAnim: 0,       // hoạt ảnh giọt rơi / nhịp thao tác
  lastResult: '',
  completeTimer: null,
  _completed: false,
  _els: null,
  _trackW: 0,
  _resizeBound: false,

  _getEls() {
    if (!this._els) {
      this._els = {
        overlay: document.getElementById('minigameOverlay'),
        title: document.getElementById('mgTitle'),
        sub: document.getElementById('mgSub'),
        btn: document.getElementById('mgActionBtn'),
        prog: document.getElementById('mgProgress'),
        zone: document.getElementById('mgGreenZone'),
        status: document.getElementById('mgStatusText'),
        needle: document.getElementById('mgNeedle'),
        track: document.getElementById('mgTrack')
      };
    }
    return this._els;
  },

  _bindResize() {
    if (this._resizeBound || typeof window === 'undefined') return;
    this._resizeBound = true;
    const refresh = () => {
      if (!this.active) return;
      const { track } = this._getEls();
      if (track) this._trackW = track.clientWidth || 0;
    };
    window.addEventListener('resize', refresh, { passive: true });
    window.addEventListener('orientationchange', refresh, { passive: true });
  },

  open(cfg) {
    if (this.active || !cfg) return;
    clearTimeout(this.completeTimer);
    this.completeTimer = null;
    this._bindResize();

    this.active = true;
    this._completed = false;
    this.config = cfg;
    this.cursor = 0.12;
    this.dir = 1;
    this.speed = cfg.speed || 0.92;
    const width = Math.max(0.12, Math.min(0.65, cfg.zoneWidth || 0.28));
    this.zoneStart = 0.5 - width * 0.5;
    this.zoneEnd = 0.5 + width * 0.5;
    this.hits = cfg.initialHits || 0;
    this.needed = Math.max(1, cfg.needed || 3);
    this.flash = 0;
    this.animT = 0;
    this.dropAnim = 0;
    this.lastResult = '';

    const { overlay, track } = this._getEls();
    if (overlay) {
      overlay.classList.remove('hidden', 'anim-toast-out');
      overlay.classList.add('anim-toast-in');
    }
    this._trackW = track ? track.clientWidth : 0;
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        if (!this.active) return;
        const { track: t } = this._getEls();
        if (t && t.clientWidth > 0) this._trackW = t.clientWidth;
      });
    }
    this.syncDOM();
    if (typeof LabAudio !== 'undefined' && LabAudio.playGlassClick) LabAudio.playGlassClick();
  },

  close(silent = false) {
    clearTimeout(this.completeTimer);
    this.completeTimer = null;
    if (!this.active) return;
    const dismissCb = (!silent && !this._completed && this.config && typeof this.config.onDismiss === 'function')
      ? this.config.onDismiss
      : null;
    this.active = false;
    this.config = null;
    const { overlay, track } = this._getEls();
    if (overlay) {
      overlay.classList.add('hidden');
      overlay.classList.remove('anim-toast-in');
    }
    if (track) {
      track.classList.remove('mg-hit', 'mg-miss');
    }
    if (!silent && typeof LabAudio !== 'undefined' && LabAudio.playGlassClick) LabAudio.playGlassClick();
    if (dismissCb) dismissCb();
  },

  syncDOM() {
    if (!this.config) return;
    const { title: titleEl, sub: subEl, btn: btnEl, prog: progEl, zone: zoneEl, status: statusEl } = this._getEls();

    if (titleEl) titleEl.textContent = this.config.title || 'Thao tác chính xác';
    if (subEl) subEl.textContent = this.config.subtitle || 'Canh vạch trượt vào vùng xanh để thực hiện';
    if (btnEl) btnEl.textContent = this.config.actionLabel || 'THỰC HIỆN';
    if (progEl) progEl.textContent = `${this.hits}/${this.needed}`;
    if (zoneEl) {
      zoneEl.style.left = `${(this.zoneStart * 100).toFixed(1)}%`;
      zoneEl.style.width = `${((this.zoneEnd - this.zoneStart) * 100).toFixed(1)}%`;
    }
    if (statusEl) statusEl.textContent = this.lastResult || 'Chạm nút khi vạch trượt vào vùng xanh lá!';
  },

  trigger() {
    if (!this.active || !this.config || this.hits >= this.needed) return;
    const inGreen = this.cursor >= this.zoneStart && this.cursor <= this.zoneEnd;
    if (inGreen) {
      this.hits++;
      this.flash = 1.0;
      this.dropAnim = 1.0;
      this.lastResult = this.config.hitText || 'Chuẩn xác!';
      const w = this.zoneEnd - this.zoneStart;
      const center = 0.34 + Math.random() * 0.32;
      this.zoneStart = Math.max(0.14, center - w * 0.5);
      this.zoneEnd = Math.min(0.86, center + w * 0.5);

      if (this.config.onHit) this.config.onHit(this.hits, this.needed);
      if (this.hits >= this.needed) {
        this._completed = true;
        this.syncDOM();
        const doneCb = this.config.onComplete;
        clearTimeout(this.completeTimer);
        this.completeTimer = setTimeout(() => {
          this.completeTimer = null;
          this.close(true);
          if (doneCb) doneCb();
        }, 420);
        return;
      }
    } else {
      this.flash = -1.0;
      this.lastResult = 'Lệch nhịp rồi! Canh đúng vùng xanh lá nhé.';
      if (typeof LabAudio !== 'undefined' && LabAudio.playLockBump) LabAudio.playLockBump();
      if (this.config.onMiss) this.config.onMiss();
    }
    this.syncDOM();
  },

  update(dt) {
    if (!this.active) return;
    this.animT = Math.min(1, this.animT + dt * 3.8);
    if (this.dropAnim > 0) this.dropAnim = Math.max(0, this.dropAnim - dt * 2.6);
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 3.2);
    else if (this.flash < 0) this.flash = Math.min(0, this.flash + dt * 3.2);

    this.cursor += this.dir * this.speed * dt;
    if (this.cursor >= 1) { this.cursor = 1; this.dir = -1; }
    else if (this.cursor <= 0) { this.cursor = 0; this.dir = 1; }

    const { needle, track } = this._getEls();
    if (track && track.clientWidth > 0) {
      this._trackW = track.clientWidth;
    }
    if (needle) {
      const w = this._trackW;
      if (w > 0) {
        needle.style.transform = `translate3d(${(this.cursor * w).toFixed(1)}px, 0, 0)`;
      } else {
        needle.style.transform = 'translate3d(0, 0, 0)';
      }
    }
    if (track) {
      track.classList.toggle('mg-hit', this.flash > 0.15);
      track.classList.toggle('mg-miss', this.flash < -0.15);
    }
  },

  // Vẽ khung cận cảnh trực tiếp lên Canvas
  drawScene(ctx, vw, vh, isDark, nowMs) {
    if (!this.active || !this.config) return;
    const cx = vw * 0.5;
    const isAr = typeof app !== 'undefined' && app.inputMode === 'ar';
    const cy = isAr ? vh * 0.36 : vh * 0.42;
    const ease = 1 - Math.pow(1 - this.animT, 3);
    const mode = this.config.mode;

    ctx.save();
    ctx.fillStyle = isDark ? `rgba(8, 12, 22, ${0.72 * ease})` : `rgba(226, 232, 240, ${0.78 * ease})`;
    ctx.fillRect(-120, -120, vw + 240, vh + 240);

    ctx.translate(cx, cy);
    ctx.scale(0.86 + 0.14 * ease, 0.86 + 0.14 * ease);

    const ringR = 178;
    const bgG = ctx.createRadialGradient(0, 0, 24, 0, 0, ringR);
    bgG.addColorStop(0, isDark ? '#1e293b' : '#f8fafc');
    bgG.addColorStop(1, isDark ? '#0f172a' : '#dbe4ef');
    ctx.fillStyle = bgG;
    ctx.beginPath(); ctx.arc(0, 0, ringR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.42)' : 'rgba(2,132,199,0.34)';
    ctx.lineWidth = 3;
    ctx.stroke();

    if (mode === 'litmus_topdown') {
      this._drawLitmusTopDown(ctx, isDark);
    } else if (mode === 'tube_topdown') {
      this._drawTubeTopDown(ctx, isDark, nowMs);
    } else if (mode === 'dish_solid_topdown') {
      this._drawSolidDishTopDown(ctx, isDark);
    } else if (mode === 'dropper_topdown') {
      this._drawDropperTopDown(ctx, isDark, nowMs);
    } else if (mode === 'measure_closeup') {
      this._drawMeasureCloseup(ctx, isDark, nowMs);
    } else if (mode === 'optics_closeup') {
      this._drawOpticsCloseup(ctx, isDark, nowMs);
    } else if (mode === 'circuit_closeup') {
      this._drawCircuitCloseup(ctx, isDark, nowMs);
    } else {
      this._drawGenericCloseup(ctx, isDark, nowMs);
    }

    // Nhãn trạng thái nhẹ ở chân vòng tròn cận cảnh
    const hitPulse = this.flash > 0.1;
    if (hitPulse) {
      ctx.strokeStyle = `rgba(16, 185, 129, ${Math.min(0.85, this.flash)})`;
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(0, 0, ringR - 5, 0, Math.PI * 2); ctx.stroke();
    } else if (this.flash < -0.1) {
      ctx.strokeStyle = `rgba(244, 63, 94, ${Math.min(0.85, -this.flash)})`;
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(0, 0, ringR - 5, 0, Math.PI * 2); ctx.stroke();
    }

    ctx.restore();
  },

  _drawLitmusTopDown(ctx, isDark) {
    const redness = this.config.getRedness ? this.config.getRedness() : (this.hits / this.needed);
    ctx.fillStyle = isDark ? 'rgba(226,232,240,0.12)' : 'rgba(255,255,255,0.85)';
    ctx.beginPath(); ctx.arc(0, 0, 128, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(100,116,139,0.35)';
    ctx.lineWidth = 2.4; ctx.stroke();

    ctx.save();
    ctx.rotate(-0.12);
    ctx.fillStyle = '#9370db';
    roundRect(ctx, -84, -22, 168, 44, 5, true, false);
    if (redness > 0.01) {
      ctx.save();
      roundRectPath(ctx, -84, -22, 168, 44, 5);
      ctx.clip();
      const rr = 14 + redness * 88;
      const rg = ctx.createRadialGradient(0, 0, 2, 0, 0, rr);
      rg.addColorStop(0, 'rgba(225,29,72,0.95)');
      rg.addColorStop(0.7, 'rgba(244,63,94,0.82)');
      rg.addColorStop(1, 'rgba(244,63,94,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(-90, -28, 180, 56);
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.42)';
    ctx.lineWidth = 1.2;
    roundRect(ctx, -84, -22, 168, 44, 5, false, true);
    ctx.restore();

    this._drawTopDownDropper(ctx, isDark, this.config.dropColor || 'rgba(125,211,252,0.9)');
  },

  _drawTubeTopDown(ctx, isDark, nowMs) {
    const col = this.config.getColor ? this.config.getColor() : 'rgba(186,230,253,0.68)';
    const cloud = this.config.getCloudiness ? this.config.getCloudiness() : 0;

    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(0, 0, 88, 0, Math.PI * 2); ctx.fill();

    if (cloud > 0.02) {
      ctx.fillStyle = `rgba(110, 96, 82, ${Math.min(0.78, cloud * 0.78)})`;
      ctx.beginPath(); ctx.arc(0, 0, 88, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(75, 64, 54, ${Math.min(0.65, cloud * 0.6)})`;
      for (let i = 0; i < 16; i++) {
        const a = i * 0.8 + nowMs * 0.0005;
        const r = 18 + (i % 5) * 13;
        ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    if (this.dropAnim > 0.05 && this.dropAnim < 0.75) {
      const rp = (0.75 - this.dropAnim) / 0.7;
      ctx.strokeStyle = `rgba(255,255,255,${0.85 * (1 - rp)})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, 10 + rp * 64, 0, Math.PI * 2); ctx.stroke();
    }

    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.65)' : 'rgba(71,85,105,0.45)';
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(0, 0, 92, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, 92, -2.4, -0.5); ctx.stroke();

    this._drawTopDownDropper(ctx, isDark, this.config.dropColor || 'rgba(186,230,253,0.92)');
  },

  _drawDropperTopDown(ctx, isDark, nowMs) {
    const prog = this.config.getProgress ? this.config.getProgress() : (this.hits / this.needed);
    const vessel = this.config.vesselType || 'flask';
    const liqCol = this.config.getColor
      ? this.config.getColor()
      : (this.config.liquidColor || 'rgba(125,211,252,0.70)');
    const rimR = vessel === 'tube' ? 84 : (vessel === 'beaker' ? 116 : 104);

    // Thân bình nhìn từ trên xuống (độ sâu lớn hơn ở đáy)
    if (vessel === 'flask') {
      ctx.fillStyle = isDark ? 'rgba(148,163,184,0.10)' : 'rgba(255,255,255,0.55)';
      ctx.beginPath(); ctx.arc(0, 0, 126, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.28)';
      ctx.lineWidth = 2; ctx.stroke();
    }

    // Dung dịch trong bình
    ctx.fillStyle = liqCol;
    ctx.beginPath(); ctx.arc(0, 0, rimR - 4, 0, Math.PI * 2); ctx.fill();

    // Vòng xoáy nhẹ theo tiến độ
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 1.6;
    const swirlR = 24 + prog * (rimR - 38);
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(16, swirlR), nowMs * 0.002, nowMs * 0.002 + Math.PI * 1.15);
    ctx.stroke();

    // Sóng gợn khi giọt rơi trúng tâm
    if (this.dropAnim > 0.05 && this.dropAnim < 0.78) {
      const rp = (0.78 - this.dropAnim) / 0.73;
      ctx.strokeStyle = `rgba(255,255,255,${0.9 * (1 - rp)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, 8 + rp * (rimR - 18), 0, Math.PI * 2); ctx.stroke();
    }

    // Miệng thủy tinh dày nhìn từ trên xuống
    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.68)' : 'rgba(71,85,105,0.48)';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(0, 0, rimR, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, rimR, -2.5, -0.55); ctx.stroke();

    this._drawTopDownDropper(ctx, isDark, this.config.dropColor || 'rgba(56,189,248,0.92)');

    // Nhãn tiến độ tiếng Việt rõ ràng
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = '700 12px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Đã nhỏ ${this.hits}/${this.needed} lần`, 0, 146);
  },

  _MG_STRIPS: [[-28, -14, -0.3], [18, 12, 0.4], [-8, 28, 0.1]],
  _CACO3_CHUNKS: [[-24, -14, 18], [20, 8, 16], [-6, 26, 17]],
  _NA_CHUNKS: [[-22, -16, 1.35], [20, 12, 1.25], [-10, 26, 1.2]],

  _drawSolidDishTopDown(ctx, isDark) {
    const kind = this.config.solidKind || 'cuo';
    if (kind === 'na') {
      ctx.fillStyle = 'rgba(180,83,9,0.28)';
      ctx.beginPath(); ctx.arc(0, 0, 114, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(254,243,199,0.42)';
      ctx.beginPath(); ctx.arc(0, 0, 96, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(217,119,6,0.72)';
      ctx.lineWidth = 6; ctx.stroke();
      for (let i = 0; i < this._NA_CHUNKS.length; i++) {
        const [ox, oy, sc] = this._NA_CHUNKS[i];
        if (typeof drawSodiumChunk === 'function') {
          drawSodiumChunk(ctx, ox, oy, sc);
        } else {
          ctx.fillStyle = '#cbd5e1';
          ctx.beginPath(); ctx.arc(ox, oy, 14, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else {
      ctx.fillStyle = isDark ? 'rgba(226,232,240,0.10)' : 'rgba(255,255,255,0.78)';
      ctx.beginPath(); ctx.arc(0, 0, 114, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.48)' : 'rgba(100,116,139,0.38)';
      ctx.lineWidth = 3; ctx.stroke();
    }

    if (kind === 'cuo') {
      const cg = ctx.createRadialGradient(0, 0, 8, 0, 0, 68);
      cg.addColorStop(0, '#27272a'); cg.addColorStop(0.7, '#18181b'); cg.addColorStop(1, '#09090b');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(0, 0, 64, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'mg') {
      for (let i = 0; i < this._MG_STRIPS.length; i++) {
        const [ox, oy, ang] = this._MG_STRIPS[i];
        ctx.save(); ctx.translate(ox, oy); ctx.rotate(ang);
        ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.2;
        roundRect(ctx, -32, -7, 64, 14, 3, true, true);
        ctx.restore();
      }
    } else if (kind === 'caco3') {
      ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.4;
      for (let i = 0; i < this._CACO3_CHUNKS.length; i++) {
        const [ox, oy, r] = this._CACO3_CHUNKS[i];
        ctx.beginPath();
        ctx.moveTo(ox - r, oy); ctx.lineTo(ox - r * 0.2, oy - r * 0.9);
        ctx.lineTo(ox + r * 0.85, oy - r * 0.2); ctx.lineTo(ox + r * 0.4, oy + r * 0.75);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    } else if (kind !== 'na') {
      // Hạt rắn tổng quát (Fe, MnO2, Zn, S...)
      ctx.fillStyle = kind === 's' ? '#eab308' : '#64748b';
      ctx.beginPath(); ctx.arc(-14, -10, 14, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(16, 6, 12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-4, 20, 13, 0, Math.PI * 2); ctx.fill();
    }

    const offset = (1 - this.dropAnim) * 18;
    ctx.save();
    ctx.translate(42 + offset, 0);
    if (kind === 'cuo') {
      ctx.fillStyle = 'rgba(226,232,240,0.85)'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
      roundRect(ctx, 0, -5, 110, 10, 5, true, true);
      ctx.beginPath(); ctx.ellipse(-16, 0, 22, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (this.hits > 0) {
        ctx.fillStyle = '#18181b';
        ctx.beginPath(); ctx.ellipse(-16, 0, 15, 9, 0, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(110, -3); ctx.lineTo(-18, -11); ctx.lineTo(-18, -6); ctx.lineTo(110, 1); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(110, 3); ctx.lineTo(-18, 11); ctx.lineTo(-18, 6); ctx.lineTo(110, -1); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  },

  _drawMeasureCloseup(ctx, isDark) {
    const kind = this.config.measureKind || 'scale';
    const valStr = this.config.getValueText ? this.config.getValueText() : (this.config.valueText || 'Đang căn vạch...');
    const targetStr = this.config.targetText || 'Đặt mắt vuông góc vạch chia';

    // Thước chia vạch phóng đại ở trung tâm
    ctx.save();
    ctx.fillStyle = isDark ? 'rgba(15,23,42,0.88)' : 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 2;
    roundRect(ctx, -116, -66, 232, 112, 14, true, true);

    // Vùng xanh mục tiêu trên thang đo
    const zx0 = -96 + this.zoneStart * 192;
    const zw = (this.zoneEnd - this.zoneStart) * 192;
    ctx.fillStyle = 'rgba(16, 185, 129, 0.24)';
    roundRect(ctx, zx0, -48, zw, 44, 6, true, false);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.5;
    roundRect(ctx, zx0, -48, zw, 44, 6, false, true);

    // Các vạch chia mm / độ / lực kế sắc nét
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    for (let i = 0; i <= 24; i++) {
      const tx = -96 + i * 8;
      const major = i % 4 === 0;
      ctx.lineWidth = major ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(tx, -44);
      ctx.lineTo(tx, major ? -20 : -30);
      ctx.stroke();
    }

    // Kim chỉ thị di chuyển theo cursor
    const px = -96 + this.cursor * 192;
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px, -54);
    ctx.lineTo(px, 2);
    ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(px, -56); ctx.lineTo(px - 6, -64); ctx.lineTo(px + 6, -64); ctx.closePath();
    ctx.fill();

    // Hiển thị số liệu đọc
    const kindLabel = kind === 'thermometer' ? 'NHIỆT KẾ'
      : kind === 'cylinder' ? 'ỐNG ĐONG'
      : kind === 'spring' ? 'LỰC KẾ'
      : kind === 'ruler' ? 'THƯỚC ĐO'
      : kind === 'timer' ? 'ĐỒNG HỒ ĐO'
      : 'CÂN ĐO CHÍNH XÁC';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.font = '700 11px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(kindLabel, 0, -76);

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = '800 17px "Be Vietnam Pro", sans-serif';
    ctx.fillText(valStr, 0, 28);
    ctx.restore();

    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = '600 12px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(targetStr, 0, 78);
    ctx.fillText(`Mốc chính xác: ${this.hits}/${this.needed}`, 0, 102);
  },

  _drawOpticsCloseup(ctx, isDark) {
    const kind = this.config.opticsKind || 'lens';
    const angleStr = this.config.angleText || 'Căn chùm tia đúng tâm quang học';

    ctx.save();
    // Trục quang học / pháp tuyến nét đứt
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.45)' : 'rgba(100,116,139,0.45)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(-132, 0); ctx.lineTo(132, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -102); ctx.lineTo(0, 102); ctx.stroke();
    ctx.setLineDash([]);

    const shift = (this.cursor - 0.5) * 44;

    if (kind === 'prism') {
      // Lăng kính tam giác ở tâm
      ctx.fillStyle = isDark ? 'rgba(125,211,252,0.22)' : 'rgba(186,230,253,0.58)';
      ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -68); ctx.lineTo(-64, 54); ctx.lineTo(64, 54); ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Tia sáng trắng tới
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-138, 12 + shift * 0.4); ctx.lineTo(-32, -8); ctx.stroke();

      // Chùm tia tán sắc đỏ -> tím
      const cols = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7'];
      for (let i = 0; i < cols.length; i++) {
        ctx.strokeStyle = cols[i];
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        ctx.moveTo(28, -4 + i * 2.5);
        ctx.lineTo(136, 16 + i * 11 + shift * 0.3);
        ctx.stroke();
      }
    } else if (kind === 'mirror' || kind === 'refraction') {
      // Gương / bản bán trụ tại tâm
      ctx.fillStyle = isDark ? 'rgba(56,189,248,0.25)' : 'rgba(125,211,252,0.5)';
      ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
      ctx.lineWidth = 3;
      if (kind === 'mirror') {
        roundRect(ctx, -84, -4, 168, 10, 4, true, true);
      } else {
        ctx.beginPath(); ctx.arc(0, 0, 72, 0, Math.PI, false); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      const ang = 0.55 + shift * 0.012;
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-Math.sin(ang) * 118, -Math.cos(ang) * 118); ctx.lineTo(0, 0); ctx.stroke();
      ctx.strokeStyle = kind === 'mirror' ? '#10b981' : '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.sin(ang) * 118, kind === 'mirror' ? -Math.cos(ang) * 118 : Math.cos(ang * 0.7) * 118);
      ctx.stroke();
    } else {
      // Thấu kính hội tụ
      ctx.fillStyle = isDark ? 'rgba(125,211,252,0.22)' : 'rgba(186,230,253,0.56)';
      ctx.strokeStyle = isDark ? '#7dd3fc' : '#0284c7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -76);
      ctx.quadraticCurveTo(28, 0, 0, 76);
      ctx.quadraticCurveTo(-28, 0, 0, -76);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Tia song song đi qua thấu kính hội tụ tại tiêu điểm
      const fx = 96 + shift;
      for (let i = -1; i <= 1; i += 2) {
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-136, i * 36);
        ctx.lineTo(0, i * 36);
        ctx.lineTo(fx, 0);
        ctx.stroke();
      }
      ctx.fillStyle = '#10b981';
      ctx.beginPath(); ctx.arc(96, 0, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(fx, 0, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = '700 12px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(angleStr, 0, 126);
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '600 11px "Be Vietnam Pro", sans-serif';
    ctx.fillText(`Độ chuẩn: ${this.hits}/${this.needed}`, 0, 146);
  },

  _drawCircuitCloseup(ctx, isDark) {
    const kind = this.config.circuitKind || 'ammeter';
    const meterLabel = this.config.meterLabel || (kind === 'voltmeter' ? 'V' : (kind === 'galvanometer' ? 'G' : 'A'));
    const valStr = this.config.getValueText ? this.config.getValueText() : (this.config.valueText || 'Đóng mạch an toàn');

    ctx.save();
    // Mặt đồng hồ đo điện tròn cận cảnh
    ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, -10, 96, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Vùng an toàn màu xanh lá trên cung thang đo
    const startA = Math.PI * 1.15;
    const spanA = Math.PI * 0.70;
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(0, -10, 72, startA + this.zoneStart * spanA, startA + this.zoneEnd * spanA);
    ctx.stroke();

    // Vạch chia cung đo
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    for (let i = 0; i <= 10; i++) {
      const a = startA + (i / 10) * spanA;
      ctx.lineWidth = i % 2 === 0 ? 2.2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 62, -10 + Math.sin(a) * 62);
      ctx.lineTo(Math.cos(a) * 78, -10 + Math.sin(a) * 78);
      ctx.stroke();
    }

    // Kim chỉ thị dao động theo cursor
    const needleA = startA + this.cursor * spanA;
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(Math.cos(needleA) * 68, -10 + Math.sin(needleA) * 68);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.beginPath(); ctx.arc(0, -10, 7, 0, Math.PI * 2); ctx.fill();

    // Chốt nối (+) đỏ và (-) đen
    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.arc(-44, 52, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.arc(44, 52, 9, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.font = '800 22px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(meterLabel, 0, 30);
    ctx.restore();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = '700 13px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(valStr, 0, 122);
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '600 11px "Be Vietnam Pro", sans-serif';
    ctx.fillText(`Chạm chuẩn: ${this.hits}/${this.needed}`, 0, 142);
  },

  _drawGenericCloseup(ctx, isDark) {
    const progress = this.hits / this.needed;
    ctx.save();
    // Vòng tâm ngắm chuẩn thí nghiệm
    ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.45)' : 'rgba(2,132,199,0.40)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 98, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.stroke();

    // Cung tiến độ xanh lá
    if (progress > 0) {
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(0, 0, 98, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * progress);
      ctx.stroke();
    }

    // Tâm chuyển động đối chiếu vùng xanh
    const dotX = (this.cursor - 0.5) * 140;
    ctx.fillStyle = (this.cursor >= this.zoneStart && this.cursor <= this.zoneEnd) ? '#10b981' : '#f59e0b';
    ctx.beginPath(); ctx.arc(dotX, 0, 11, 0, Math.PI * 2); ctx.fill();

    if (this.dropAnim > 0.05) {
      const rp = 1 - this.dropAnim;
      ctx.strokeStyle = `rgba(16,185,129,${this.dropAnim})`;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 22 + rp * 76, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = '700 13px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(this.config.actionLabel || 'CANH ĐÚNG VÙNG XANH', 0, 130);
    ctx.fillStyle = isDark ? '#94a3b8' : '#475569';
    ctx.font = '600 11px "Be Vietnam Pro", sans-serif';
    ctx.fillText(`Tiến độ: ${this.hits}/${this.needed}`, 0, 148);
  },

  _drawTopDownDropper(ctx, isDark, dropColor) {
    ctx.save();
    ctx.translate(64, -76);
    ctx.rotate(-0.62);
    ctx.fillStyle = '#ea580c';
    roundRect(ctx, 18, -14, 48, 28, 14, true, false);
    ctx.fillStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(255,255,255,0.88)';
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#64748b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(18, -7); ctx.lineTo(-42, -3); ctx.lineTo(-56, 0); ctx.lineTo(-42, 3); ctx.lineTo(18, 7); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    if (this.dropAnim > 0.35) {
      const p = (1 - this.dropAnim) / 0.65;
      const r = 10 - p * 4;
      ctx.fillStyle = dropColor;
      ctx.beginPath(); ctx.arc(16 * (1 - p), -16 * (1 - p), r, 0, Math.PI * 2); ctx.fill();
    }
  }
};
