/* ==========================================================================
   AR LAB — KHTN 7 Thực hành Sinh–Hóa (docs/TONG_HOP_KHTN_6_9_KNTT.md)
   - k7_b23 (tn1, tn2): Quang hợp tạo tinh bột (iodine) & thải O₂
   - k7_b28 (tn1, tn2): Thân vận chuyển nước & lá thoát hơi nước
   ========================================================================== */

const LabK7Extra = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'k7_b23'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'k7_b23') {
      this.s.k7_b23_tn1 = { stripOn: false, lampOn: false, bleached: false, iodine: false, run: { strip: false, bleach: false, iodine: false } };
      this.s.k7_b23_tn2 = { lampOn: false, o2: 0, splint: { x: 780, y: 345, hx: 780, hy: 345, flared: false }, run: { o2: false, flared: false } };
    }
    if (!only || only === 'k7_b28') {
      this.s.k7_b28_tn1 = { flowersIn: false, dyeProgress: 0, run: { in: false, dyed: false } };
      this.s.k7_b28_tn2 = { bagged: false, mist: 0, run: { bagged: false, done: false } };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    const r = d.run;
    if (lid === 'k7_b23' && expId === 'tn1') return [
      { label: 'Che băng giấy đen lên 1 phần lá và bật đèn chiếu sáng', done: r.strip },
      { label: 'Tẩy diệp lục bằng cồn 90° nóng cách thủy', done: r.bleach },
      { label: 'Nhỏ dung dịch iodine → phần lộ sáng hóa xanh tím', done: r.iodine }
    ];
    if (lid === 'k7_b23' && expId === 'tn2') return [
      { label: 'Bật đèn chiếu sáng 500 W cho rong đuôi chó', done: d.lampOn || r.o2 },
      { label: 'Thu đầy bọt khí O₂ trong ống nghiệm ngược', done: r.o2 },
      { label: 'Đưa que đóm tàn đỏ lên miệng ống → bùng cháy sáng', done: r.flared }
    ];
    if (lid === 'k7_b28' && expId === 'tn1') return [
      { label: 'Cắm hoa trắng vào cốc nước pha màu đỏ và xanh', done: r.in },
      { label: 'Quan sát cánh hoa nhuộm màu & bó mạch gỗ dẫn nước', done: r.dyed }
    ];
    if (lid === 'k7_b28' && expId === 'tn2') return [
      { label: 'Trùm túi nylon trong suốt lên cả 2 chậu cây (ngắt lá & nguyên lá)', done: r.bagged },
      { label: 'Quan sát hơi nước đọng bên trong túi chậu nguyên lá', done: r.done }
    ];
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    const r = d.run;
    if (lid === 'k7_b23' && expId === 'tn1') {
      if (!r.strip) return { text: 'Chạm nút "1. Che băng đen & Chiếu sáng".', from: { x: 250, y: 425 }, to: null };
      if (!r.bleach) return { text: 'Chạm nút "2. Tẩy diệp lục trong cồn 90°".', from: { x: 500, y: 425 }, to: null };
      if (!r.iodine) return { text: 'Chạm nút "3. Nhỏ dung dịch Iodine".', from: { x: 750, y: 425 }, to: null };
      return { text: 'Hoàn thành! Phần lá nhận ánh sáng tạo tinh bột (xanh tím với Iodine).', from: null, to: null };
    }
    if (lid === 'k7_b23' && expId === 'tn2') {
      if (!d.lampOn && !r.o2) return { text: 'Chạm nút bật đèn chiếu sáng để rong quang hợp sinh khí O₂.', from: { x: 220, y: 310 }, to: null };
      if (!r.o2) return { text: 'Đang thu bọt khí O₂ trong ống nghiệm ngược...', from: null, to: null };
      if (!r.flared) return { text: 'Kéo que đóm tàn đỏ lên miệng ống nghiệm để thử khí O₂.', from: { x: d.splint.x, y: d.splint.y }, to: { x: 490, y: 175 } };
      return { text: 'Hoàn thành! Quang hợp ở thực vật giải phóng khí Oxygen (O₂).', from: null, to: null };
    }
    if (lid === 'k7_b28' && expId === 'tn1') {
      if (!r.in) return { text: 'Chạm nút "Cắm hoa trắng vào cốc nước màu".', from: { x: 500, y: 425 }, to: null };
      if (!r.dyed) return { text: 'Quan sát màu thấm dần lên cánh hoa và bó mạch gỗ...', from: null, to: null };
      return { text: 'Hoàn thành! Nước vận chuyển từ dưới lên qua bó mạch gỗ.', from: null, to: null };
    }
    if (lid === 'k7_b28' && expId === 'tn2') {
      if (!r.bagged) return { text: 'Chạm nút "Trùm túi nylon lên cả 2 chậu".', from: { x: 500, y: 425 }, to: null };
      if (!r.done) return { text: 'Quan sát hơi nước đọng bên trong túi chậu B (có lá)...', from: null, to: null };
      return { text: 'Hoàn thành! Lá cây thực hiện quá trình thoát hơi nước.', from: null, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'k7_b23' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, 250, 425, 220 * pad, 52 * pad)) { d.stripOn = true; d.lampOn = true; d.run.strip = true; LabAudio.playGlassClick(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, 500, 425, 220 * pad, 52 * pad) && d.run.strip) { d.bleached = true; d.run.bleach = true; LabAudio.playDrop(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, 750, 425, 220 * pad, 52 * pad) && d.run.bleach) {
        d.iodine = true; d.run.iodine = true; LabAudio.playDrop();
        helpers.unlock('k7_b23_tn1', 'Phần lá được chiếu sáng hóa xanh tím → Quang hợp tạo tinh bột!');
        return { consumed: true };
      }
    } else if (lid === 'k7_b23' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 220, 310, 140 * pad, 80 * pad)) { d.lampOn = !d.lampOn; LabAudio.playGlassClick(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 130 * pad, 58 * pad)) return { target: 'k7b23_splint', obj: d.splint };
    } else if (lid === 'k7_b28' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, 500, 425, 260 * pad, 50 * pad)) { d.flowersIn = true; d.run.in = true; LabAudio.playGlassClick(); return { consumed: true }; }
    } else if (lid === 'k7_b28' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 500, 425, 260 * pad, 50 * pad)) { d.bagged = true; d.run.bagged = true; LabAudio.playGlassClick(); return { consumed: true }; }
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'k7b23_splint') { this.s.k7_b23_tn2.splint.x = nx; this.s.k7_b23_tn2.splint.y = ny; }
  },

  onPointerUp() {},

  onHover(expId, p, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (lid === 'k7_b23' && expId === 'tn2' && helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 120, 52)) {
      return { text: 'Que đóm tàn đỏ (Kéo lên ống O₂)', x: d.splint.x, y: d.splint.y - 36, grab: true };
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'k7_b23' && expId === 'tn1') {
      if (!d.run.strip) { d.stripOn = true; d.lampOn = true; d.run.strip = true; }
      else if (!d.run.bleach && ad.t > 0.9) { d.bleached = true; d.run.bleach = true; }
      else if (!d.run.iodine && ad.t > 1.8) { d.iodine = true; d.run.iodine = true; helpers.unlock('k7_b23_tn1', 'Phần lá được chiếu sáng hóa xanh tím → Quang hợp tạo tinh bột!'); }
    } else if (lid === 'k7_b23' && expId === 'tn2') {
      if (!d.lampOn) d.lampOn = true;
      else if (d.run.o2) { d.splint.x = damp(d.splint.x, 540, 4.5, dt); d.splint.y = damp(d.splint.y, 175, 4.5, dt); }
    } else if (lid === 'k7_b28' && expId === 'tn1') {
      if (!d.flowersIn) { d.flowersIn = true; d.run.in = true; }
    } else if (lid === 'k7_b28' && expId === 'tn2') {
      if (!d.bagged) { d.bagged = true; d.run.bagged = true; }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'k7_b23' && expId === 'tn2') {
      if (d.lampOn) {
        d.o2 = Math.min(1, d.o2 + dt * 0.35);
        if (Math.random() < 0.45) helpers.spawnParticle(490 + (Math.random() - 0.5) * 18, 300, 'bubble');
        if (d.o2 >= 0.85 && !d.run.o2) { d.run.o2 = true; helpers.showToast('Đã thu đầy khí O₂! Đưa que đóm tàn đỏ lại thử.', 'info'); }
      }
      if (d.run.o2 && Math.hypot(d.splint.x - 535, d.splint.y - 175) < 90 && !d.run.flared) {
        d.splint.flared = true; d.run.flared = true; LabAudio.playIgnite();
        helpers.unlock('k7_b23_tn2', 'Que đóm bùng cháy! Quang hợp giải phóng khí Oxygen (O₂).');
      } else if (!d.run.flared && dragTarget !== 'k7b23_splint' && !autoActive) {
        d.splint.x = damp(d.splint.x, d.splint.hx, 5.5, dt); d.splint.y = damp(d.splint.y, d.splint.hy, 5.5, dt);
      }
    } else if (lid === 'k7_b28' && expId === 'tn1' && d.flowersIn) {
      d.dyeProgress = Math.min(1, d.dyeProgress + dt * 0.32);
      if (d.dyeProgress >= 0.95 && !d.run.dyed) {
        d.run.dyed = true;
        helpers.unlock('k7_b28_tn1', 'Cánh hoa đổi màu và bó mạch gỗ nhuộm màu rõ nét!');
      }
    } else if (lid === 'k7_b28' && expId === 'tn2' && d.bagged) {
      d.mist = Math.min(1, d.mist + dt * 0.36);
      if (d.mist >= 0.95 && !d.run.done) {
        d.run.done = true;
        helpers.unlock('k7_b28_tn2', 'Chậu B (còn lá) đọng hơi nước bên trong túi nylon!');
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'k7_b23' && expId === 'tn1') {
      // Leaf showing strip, bleaching, and iodine staining
      ctx.save(); ctx.translate(500, 260);
      const leafCol = d.iodine ? '#312e81' : (d.bleached ? '#fef3c7' : '#22c55e');
      ctx.fillStyle = leafCol;
      ctx.beginPath(); ctx.ellipse(0, 0, 145, 74, 0, 0, Math.PI * 2); ctx.fill();
      if (d.stripOn && !d.bleached) {
        ctx.fillStyle = '#0f172a'; ctx.fillRect(-34, -74, 68, 148);
      } else if (d.iodine) {
        ctx.fillStyle = '#eab308'; ctx.fillRect(-34, -72, 68, 144);
      }
      ctx.strokeStyle = isDark ? '#94a3b8' : '#166534'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(0, 0, 145, 74, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      const btns = [
        { x: 250, l: '1. Che băng đen & Chiếu sáng', on: d.run.strip },
        { x: 500, l: '2. Tẩy diệp lục (cồn 90°)', on: d.run.bleach },
        { x: 750, l: '3. Nhỏ dung dịch Iodine', on: d.run.iodine }
      ];
      btns.forEach(b => {
        ctx.fillStyle = b.on ? '#10b981' : '#0284c7'; roundRect(ctx, b.x - 110, 400, 220, 48, 12, true, false);
        ctx.fillStyle = '#fff'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(b.l, b.x, 429);
      });
    } else if (lid === 'k7_b23' && expId === 'tn2') {
      ctx.fillStyle = d.lampOn ? '#facc15' : '#64748b'; roundRect(ctx, 160, 275, 120, 68, 16, true, false);
      ctx.fillStyle = '#0f172a'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.lampOn ? 'Đèn 500W: BẬT' : 'Bật đèn 500W', 220, 314);
      ctx.fillStyle = 'rgba(56,189,248,0.3)'; roundRect(ctx, 385, 220, 210, 190, 12, true, true);
      // Aquatic plant
      ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 4;
      for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(490 + i * 16, 398); ctx.quadraticCurveTo(490 + i * 22, 345, 490 + i * 10, 305); ctx.stroke(); }
      // Test tube collecting O2
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155'; ctx.lineWidth = 2.5;
      roundRect(ctx, 468, 145, 44, 150, [18, 18, 2, 2], false, true);
      if (d.o2 > 0) { ctx.fillStyle = 'rgba(254,249,195,0.65)'; ctx.fillRect(470, 147, 40, d.o2 * 70); }
      drawWoodenSplint(ctx, d.splint.x, d.splint.y, d.splint.flared, 130, 1, false, nowMs);
    } else if (lid === 'k7_b28' && expId === 'tn1') {
      const cups = [{ x: 350, c: 'rgba(244,63,94,0.65)', r: 244, g: 63, b: 94, lbl: 'Nước đỏ' }, { x: 650, c: 'rgba(56,189,248,0.65)', r: 56, g: 189, b: 248, lbl: 'Nước xanh' }];
      cups.forEach(cu => {
        ctx.fillStyle = cu.c; ctx.fillRect(cu.x - 42, 315, 84, 72);
        ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(cu.x - 44, 290); ctx.lineTo(cu.x - 44, 388); ctx.lineTo(cu.x + 44, 388); ctx.lineTo(cu.x + 44, 290); ctx.stroke();
        const fx = d.flowersIn ? cu.x : cu.x;
        const fy = d.flowersIn ? 215 : 165;
        ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(fx, 355 - (d.flowersIn ? 0 : 40)); ctx.lineTo(fx, fy); ctx.stroke();
        const col = d.dyeProgress > 0.05 ? `rgba(${cu.r},${cu.g},${cu.b},${0.25 + d.dyeProgress * 0.72})` : '#f8fafc';
        ctx.fillStyle = col;
        for (let a = 0; a < 6; a++) {
          const ang = (a / 6) * Math.PI * 2;
          ctx.beginPath(); ctx.arc(fx + Math.cos(ang) * 20, fy + Math.sin(ang) * 20, 14, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(fx, fy, 10, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = d.flowersIn ? '#10b981' : '#0284c7'; roundRect(ctx, 370, 400, 260, 46, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.flowersIn ? 'Đang nhuộm màu cánh hoa ✓' : 'Cắm hoa trắng vào cốc nước màu', 500, 428);
    } else if (lid === 'k7_b28' && expId === 'tn2') {
      // Pot A (leafless) & Pot B (leafy)
      [330, 670].forEach((cx, idx) => {
        ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.moveTo(cx - 48, 325); ctx.lineTo(cx + 48, 325); ctx.lineTo(cx + 34, 392); ctx.lineTo(cx - 34, 392); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#15803d'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx, 325); ctx.lineTo(cx, 235); ctx.stroke();
        if (idx === 1) {
          ctx.fillStyle = '#22c55e';
          [[-32, 265], [32, 265], [-24, 225], [24, 225], [0, 200]].forEach(([dx, y]) => {
            ctx.beginPath(); ctx.ellipse(cx + dx, y, 22, 11, dx < 0 ? -0.4 : 0.4, 0, Math.PI * 2); ctx.fill();
          });
        }
        if (d.bagged) {
          ctx.fillStyle = idx === 1 ? `rgba(186,230,253,${0.18 + d.mist * 0.45})` : 'rgba(226,232,240,0.12)';
          ctx.strokeStyle = 'rgba(148,163,184,0.65)'; ctx.lineWidth = 2;
          roundRect(ctx, cx - 72, 165, 144, 165, [48, 48, 8, 8], true, true);
        }
        ctx.fillStyle = txt; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(idx === 0 ? 'Chậu A (ngắt hết lá)' : 'Chậu B (còn nguyên lá)', cx, 145);
      });
      ctx.fillStyle = d.bagged ? '#10b981' : '#0284c7'; roundRect(ctx, 370, 405, 260, 46, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.bagged ? 'Đã trùm túi nylon ✓' : 'Trùm túi nylon lên cả 2 chậu', 500, 433);
    }
  }
};
