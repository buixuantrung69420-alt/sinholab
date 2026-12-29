/* ==========================================================================
   SinHoLab v2.1 — Close-Up / Top-Down Precision Timing Minigame Engine
   Zooms smoothly into a top-down or close-up macro view with an oscillating
   precision slider bar. Tap inside the green sweet-spot zone to execute!
   ========================================================================== */

const LabMinigame = {
  active: false,
  config: null,
  cursor: 0.15,      // 0..1 normalized position
  dir: 1,            // +1 or -1
  speed: 0.95,       // sweeps per second
  zoneStart: 0.36,   // green zone start
  zoneEnd: 0.64,     // green zone end
  hits: 0,
  needed: 3,
  flash: 0,          // +1 green hit flash, -1 miss flash
  animT: 0,          // enter progress 0..1
  dropAnim: 0,       // falling droplet animation inside top-down view
  lastResult: '',
  completeTimer: null,
  _els: null,
  _trackW: 0,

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

  open(cfg) {
    if (this.active) return;
    clearTimeout(this.completeTimer);
    this.completeTimer = null;
    this.active = true;
    this.config = cfg;
    this.cursor = 0.12;
    this.dir = 1;
    this.speed = cfg.speed || 0.92;
    const width = cfg.zoneWidth || 0.28;
    this.zoneStart = 0.5 - width * 0.5;
    this.zoneEnd = 0.5 + width * 0.5;
    this.hits = cfg.initialHits || 0;
    this.needed = cfg.needed || 3;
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
    this.syncDOM();
    LabAudio.playGlassClick();
  },

  close(silent = false) {
    clearTimeout(this.completeTimer);
    this.completeTimer = null;
    if (!this.active) return;
    this.active = false;
    this.config = null;
    const { overlay } = this._getEls();
    if (overlay) overlay.classList.add('hidden');
    if (overlay) overlay.classList.remove('anim-toast-in');
    if (!silent) LabAudio.playGlassClick();
  },

  syncDOM() {
    if (!this.config) return;
    const { title: titleEl, sub: subEl, btn: btnEl, prog: progEl, zone: zoneEl, status: statusEl } = this._getEls();

    if (titleEl) titleEl.textContent = this.config.title;
    if (subEl) subEl.textContent = this.config.subtitle;
    if (btnEl) btnEl.textContent = this.config.actionLabel || 'THỰC HIỆN';
    if (progEl) progEl.textContent = `${this.hits}/${this.needed}`;
    if (zoneEl) {
      zoneEl.style.left = `${(this.zoneStart * 100).toFixed(1)}%`;
      zoneEl.style.width = `${((this.zoneEnd - this.zoneStart) * 100).toFixed(1)}%`;
    }
    if (statusEl) statusEl.textContent = this.lastResult || 'Chạm nút bên dưới khi vạch trượt vào vùng xanh lá!';
  },

  trigger() {
    if (!this.active || !this.config || this.hits >= this.needed) return;
    const inGreen = this.cursor >= this.zoneStart && this.cursor <= this.zoneEnd;
    if (inGreen) {
      this.hits++;
      this.flash = 1.0;
      this.dropAnim = 1.0;
      this.lastResult = this.config.hitText || 'Chuẩn xác!';
      // Slightly shift green zone subtly on multi-step drops so it feels engaging
      const w = this.zoneEnd - this.zoneStart;
      const center = 0.34 + Math.random() * 0.32;
      this.zoneStart = Math.max(0.14, center - w * 0.5);
      this.zoneEnd = Math.min(0.86, center + w * 0.5);

      if (this.config.onHit) this.config.onHit(this.hits, this.needed);
      if (this.hits >= this.needed) {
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
      this.lastResult = 'Lệch nhịp rồi! Canh đúng vùng màu xanh lá nhé.';
      LabAudio.playLockBump();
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
    if (needle) {
      const w = this._trackW || (track ? (this._trackW = track.clientWidth) : 0);
      if (w > 0) {
        needle.style.transform = `translate3d(${(this.cursor * w).toFixed(1)}px, 0, 0)`;
      } else {
        needle.style.transform = `translate3d(0, 0, 0)`;
      }
    }
    if (track) {
      track.classList.toggle('mg-hit', this.flash > 0.15);
      track.classList.toggle('mg-miss', this.flash < -0.15);
    }
  },

  // Renders the immersive Top-Down / Macro Close-Up Scene directly onto Canvas!
  drawScene(ctx, vw, vh, isDark, nowMs) {
    if (!this.active || !this.config) return;
    const cx = vw * 0.5;
    const isAr = typeof app !== 'undefined' && app.inputMode === 'ar';
    const cy = isAr ? vh * 0.36 : vh * 0.42;
    const ease = 1 - Math.pow(1 - this.animT, 3);
    const mode = this.config.mode;

    ctx.save();
    // Dim outer bench smoothly so focus locks onto close-up top-down apparatus
    ctx.fillStyle = isDark ? `rgba(8, 12, 22, ${0.72 * ease})` : `rgba(226, 232, 240, ${0.78 * ease})`;
    ctx.fillRect(-120, -120, vw + 240, vh + 240);

    ctx.translate(cx, cy);
    ctx.scale(0.86 + 0.14 * ease, 0.86 + 0.14 * ease);

    // Top-down lab stone surface circle framing
    const ringR = 178;
    const bgG = ctx.createRadialGradient(0, 0, 24, 0, 0, ringR);
    bgG.addColorStop(0, isDark ? '#1e293b' : '#f8fafc');
    bgG.addColorStop(1, isDark ? '#0f172a' : '#dbe4ef');
    ctx.fillStyle = bgG;
    ctx.beginPath(); ctx.arc(0, 0, ringR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = isDark ? 'rgba(56,189,248,0.35)' : 'rgba(2,132,199,0.28)';
    ctx.lineWidth = 3;
    ctx.stroke();

    if (mode === 'litmus_topdown') {
      this._drawLitmusTopDown(ctx, isDark);
    } else if (mode === 'tube_topdown') {
      this._drawTubeTopDown(ctx, isDark, nowMs);
    } else if (mode === 'dish_solid_topdown') {
      this._drawSolidDishTopDown(ctx, isDark);
    }

    ctx.restore();
  },

  _drawLitmusTopDown(ctx, isDark) {
    const redness = this.config.getRedness ? this.config.getRedness() : (this.hits / this.needed);
    // Watch glass top-down circle
    ctx.fillStyle = isDark ? 'rgba(226,232,240,0.12)' : 'rgba(255,255,255,0.85)';
    ctx.beginPath(); ctx.arc(0, 0, 128, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(100,116,139,0.35)';
    ctx.lineWidth = 2.4; ctx.stroke();

    // Purple litmus strip seen from directly above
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

    // Top-down pipette nozzle & falling droplet animation
    this._drawTopDownDropper(ctx, isDark, 'rgba(125,211,252,0.9)');
  },

  _drawTubeTopDown(ctx, isDark, nowMs) {
    const col = this.config.getColor ? this.config.getColor() : 'rgba(186,230,253,0.68)';
    const cloud = this.config.getCloudiness ? this.config.getCloudiness() : 0;

    // Test tube rim viewed from directly above (concentric borosilicate rings!)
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

    // Expanding ripple ring when droplet lands!
    if (this.dropAnim > 0.05 && this.dropAnim < 0.75) {
      const rp = (0.75 - this.dropAnim) / 0.7;
      ctx.strokeStyle = `rgba(255,255,255,${0.85 * (1 - rp)})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(0, 0, 10 + rp * 64, 0, Math.PI * 2); ctx.stroke();
    }

    // Thick flared glass tube rim
    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.65)' : 'rgba(71,85,105,0.45)';
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(0, 0, 92, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, 92, -2.4, -0.5); ctx.stroke();

    this._drawTopDownDropper(ctx, isDark, this.config.dropColor || 'rgba(186,230,253,0.92)');
  },

  _MG_STRIPS: [[-28, -14, -0.3], [18, 12, 0.4], [-8, 28, 0.1]],
  _CACO3_CHUNKS: [[-24, -14, 18], [20, 8, 16], [-6, 26, 17]],
  _NA_CHUNKS: [[-22, -16, 1.35], [20, 12, 1.25], [-10, 26, 1.2]],

  _drawSolidDishTopDown(ctx, isDark) {
    const kind = this.config.solidKind || 'cuo';
    // Petri dish or amber kerosene jar viewed from directly above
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
    }

    // Tool tip approaching from right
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

  _drawTopDownDropper(ctx, isDark, dropColor) {
    // Dropper nozzle viewed slightly angled from top-right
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

    // Falling droplet shrinking into center
    if (this.dropAnim > 0.35) {
      const p = (1 - this.dropAnim) / 0.65;
      const r = 10 - p * 4;
      ctx.fillStyle = dropColor;
      ctx.beginPath(); ctx.arc(16 * (1 - p), -16 * (1 - p), r, 0, Math.PI * 2); ctx.fill();
    }
  }
};
