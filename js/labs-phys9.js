/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 9 · Điện
   - LabVL9B11: Bài 11 — Điện trở & Định luật Ohm (Bảng 11.2: U = 0..12 V)
   - LabVL9B12: Bài 12 — Đoạn mạch nối tiếp (I = I₁ = I₂) & song song (I = I₁ + I₂)
   ========================================================================== */

const LabVL9B11 = {
  s: {},
  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = {
        switchOn: false,
        rIdx: 0, // 0: R1=5Ω, 1: R2=15Ω, 2: R3=30Ω
        tested: [false, false, false],
        run: { allTested: false }
      };
    }
    if (!expId || expId === 'tn2') {
      this.s.tn2 = {
        switchOn: false,
        stepIdx: 0, // 0..4 => U = 0, 3, 6, 9, 12 V (R = 6 Ω => I = 0.0, 0.5, 1.0, 1.5, 2.0 A)
        recorded: [false, false, false, false, false],
        run: { allRecorded: false }
      };
    }
  },

  getChecklist(expId) {
    if (expId === 'tn1') {
      const t = this.s.tn1.tested;
      return [
        { label: 'Đóng K và thử điện trở R₁ (5 Ω) — đèn sáng mạnh', done: !!t[0] },
        { label: 'Chạm đổi sang điện trở R₂ (15 Ω) — đèn sáng vừa', done: !!t[1] },
        { label: 'Chạm đổi sang điện trở R₃ (30 Ω) — đèn sáng yếu', done: !!t[2] }
      ];
    }
    const rec = this.s.tn2.recorded;
    const count = rec.filter(Boolean).length;
    return [
      { label: 'Đóng công tắc K để cấp nguồn 12 V cho mạch điện', done: !!this.s.tn2.switchOn || count > 0 },
      { label: `Chỉnh biến trở qua đủ 5 mốc U (0, 3, 6, 9, 12 V) — đã đo ${count}/5 mốc`, done: count === 5 }
    ];
  },

  isCompleted(expId, unlocked) {
    return expId === 'tn1' ? !!unlocked.vl9_b11_resistor : !!unlocked.vl9_b11_ohm;
  },

  getNextStep(expId) {
    if (expId === 'tn1') {
      const d = this.s.tn1;
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để dòng điện đi qua điện trở và bóng đèn.', from: { x: 685, y: 410 }, to: null };
      if (!d.run.allTested) return { text: 'Chạm vào điện trở R ở phía trên để lần lượt thay R₁, R₂, R₃ và quan sát độ sáng đèn.', from: { x: 500, y: 210 }, to: null };
      return { text: 'Hoàn thành! Điện trở R đặc trưng cho mức độ cản trở dòng điện: R càng lớn thì dòng điện càng nhỏ.', from: null, to: null };
    }
    const d = this.s.tn2;
    if (!d.switchOn) return { text: 'Chạm đóng công tắc K để bắt đầu đo bảng giá trị U và I.', from: { x: 690, y: 425 }, to: null };
    if (!d.run.allRecorded) return { text: 'Kéo con chạy biến trở R_b (hoặc chạm vào thanh biến trở) qua các mức U = 0, 3, 6, 9, 12 V.', from: { x: 260 + d.stepIdx * 55, y: 205 }, to: { x: 480, y: 205 } };
    return { text: 'Hoàn thành! Cường độ dòng điện I tỉ lệ thuận với hiệu điện thế U đặt vào hai đầu dây dẫn (I = U / R).', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, 685, 410, 120 * pad, 85 * pad)) {
        d.switchOn = !d.switchOn; LabAudio.playGlassClick();
        if (d.switchOn) d.tested[d.rIdx] = true;
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, 500, 210, 150 * pad, 80 * pad)) {
        d.rIdx = (d.rIdx + 1) % 3; LabAudio.playGlassClick();
        if (d.switchOn) d.tested[d.rIdx] = true;
        return { consumed: true };
      }
      return null;
    }
    if (helpers.hitBox(p.x, p.y, 690, 425, 120 * pad, 85 * pad)) {
      d.switchOn = !d.switchOn; LabAudio.playGlassClick();
      if (d.switchOn) d.recorded[d.stepIdx] = true;
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, 370, 205, 260 * pad, 75 * pad)) {
      return { target: 'vl9_ohm_slider', obj: { x: 260 + d.stepIdx * 55, y: 205 } };
    }
    return null;
  },

  onDragMove(target, nx) {
    if (target === 'vl9_ohm_slider') {
      const d = this.s.tn2;
      const idx = Math.max(0, Math.min(4, Math.round((nx - 260) / 55)));
      if (idx !== d.stepIdx) {
        d.stepIdx = idx;
        if (d.switchOn) d.recorded[idx] = true;
      }
    }
  },

  onPointerUp(target, moved) {
    if (target === 'vl9_ohm_slider' && !moved) {
      const d = this.s.tn2;
      d.stepIdx = (d.stepIdx + 1) % 5;
      if (d.switchOn) d.recorded[d.stepIdx] = true;
      LabAudio.playGlassClick();
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, 685, 410, 110, 80)) return { text: d.switchOn ? 'Công tắc K (Chạm mở)' : 'Công tắc K (Chạm đóng)', x: 685, y: 360, grab: true };
      if (helpers.hitBox(p.x, p.y, 500, 210, 140, 72)) return { text: 'Chạm đổi điện trở: R₁ (5Ω) → R₂ (15Ω) → R₃ (30Ω)', x: 500, y: 160, grab: true };
      return null;
    }
    if (helpers.hitBox(p.x, p.y, 690, 425, 110, 80)) return { text: d.switchOn ? 'Công tắc K (Chạm mở)' : 'Công tắc K (Chạm đóng)', x: 690, y: 375, grab: true };
    if (helpers.hitBox(p.x, p.y, 370, 205, 240, 68)) return { text: 'Biến trở R_b (Kéo hoặc chạm chọn U = 0..12 V)', x: 370, y: 155, grab: true };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (!d.switchOn) { d.switchOn = true; d.tested[0] = true; LabAudio.playGlassClick(); return; }
      if (ad.t > 1.5 && !d.tested[1]) { d.rIdx = 1; d.tested[1] = true; LabAudio.playGlassClick(); return; }
      if (ad.t > 3.0 && !d.tested[2]) { d.rIdx = 2; d.tested[2] = true; LabAudio.playGlassClick(); return; }
      if (d.run.allTested) helpers.stopAutoDemo();
    } else {
      if (!d.switchOn) { d.switchOn = true; d.recorded[0] = true; LabAudio.playGlassClick(); return; }
      const targetStep = Math.min(4, Math.floor(ad.t / 0.95));
      if (targetStep !== d.stepIdx) {
        d.stepIdx = targetStep; d.recorded[targetStep] = true; LabAudio.playGlassClick();
      }
      if (d.run.allRecorded) helpers.stopAutoDemo();
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (d.switchOn) d.tested[d.rIdx] = true;
      if (d.tested.every(Boolean) && !d.run.allTested) {
        d.run.allTested = true;
        helpers.unlock('vl9_b11_resistor', 'Điện trở R càng lớn thì khả năng cản trở dòng điện càng lớn (đèn càng tối)!');
      }
    } else {
      if (d.switchOn) d.recorded[d.stepIdx] = true;
      if (d.recorded.every(Boolean) && !d.run.allRecorded) {
        d.run.allRecorded = true;
        helpers.unlock('vl9_b11_ohm', 'Định luật Ohm: I = U / R (U tăng bao nhiêu lần thì I tăng bấy nhiêu lần)!');
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const d = this.s[expId];
    ctx.save();
    if (expId === 'tn1') {
      const rVals = [5, 15, 30];
      const rNames = ['R₁ = 5 Ω', 'R₂ = 15 Ω', 'R₃ = 30 Ω'];
      const cur = d.switchOn ? (12 / (rVals[d.rIdx] + 5)) : 0;
      const bright = d.switchOn ? Math.min(1, cur / 1.2) : 0;

      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(220, 410); ctx.lineTo(220, 210); ctx.lineTo(445, 210);
      ctx.moveTo(555, 210); ctx.lineTo(780, 210); ctx.lineTo(780, 410); ctx.lineTo(713, 410);
      ctx.moveTo(657, 410); ctx.lineTo(395, 410); ctx.moveTo(310, 410); ctx.lineTo(220, 410);
      ctx.stroke();

      // Resistor box
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(445, 186, 110, 48, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = '800 14px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(rNames[d.rIdx], 500, 215);

      drawPhysBulb(ctx, 220, 310, bright, 'Bóng đèn', isDark);
      drawPhysMeter(ctx, 780, 310, 'A', `${cur.toFixed(2)} A`, '#0ea5e9', isDark);
      drawPhysBattery(ctx, 352, 410, 'Nguồn 12 V', isDark);
      drawPhysSwitch(ctx, 685, 410, d.switchOn, null, isDark);
    } else {
      const uTable = [0, 3, 6, 9, 12];
      const iTable = [0.0, 0.5, 1.0, 1.5, 2.0];
      const u = d.switchOn ? uTable[d.stepIdx] : 0;
      const cur = d.switchOn ? iTable[d.stepIdx] : 0;

      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(190, 425); ctx.lineTo(190, 205); ctx.lineTo(260, 205);
      ctx.moveTo(480, 205); ctx.lineTo(745, 205); ctx.lineTo(745, 425); ctx.lineTo(718, 425);
      ctx.moveTo(662, 425); ctx.lineTo(395, 425); ctx.moveTo(310, 425); ctx.lineTo(190, 425);
      // Voltmeter across R
      ctx.moveTo(555, 205); ctx.lineTo(555, 128); ctx.lineTo(675, 128); ctx.lineTo(675, 205);
      ctx.stroke();

      // Rheostat R_b
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath(); ctx.roundRect(260, 193, 220, 24, 6); ctx.fill();
      const kx = 260 + d.stepIdx * 55;
      ctx.fillStyle = '#0ea5e9'; ctx.beginPath(); ctx.roundRect(kx - 13, 178, 26, 54, 7); ctx.fill();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Biến trở R_b (chỉnh U)', 370, 165);

      // Fixed resistor R = 6 Ω
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.roundRect(575, 186, 80, 38, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = '800 13px Inter, sans-serif';
      ctx.fillText('R = 6 Ω', 615, 210);

      drawPhysMeter(ctx, 615, 128, 'V', `${u.toFixed(0)} V`, '#8b5cf6', isDark);
      drawPhysMeter(ctx, 745, 315, 'A', `${cur.toFixed(1)} A`, '#0ea5e9', isDark);
      drawPhysBattery(ctx, 352, 425, 'Nguồn 12 V', isDark);
      drawPhysSwitch(ctx, 690, 425, d.switchOn, null, isDark);

      // Table 11.2 on right side
      ctx.fillStyle = isDark ? 'rgba(15,23,42,0.84)' : 'rgba(255,255,255,0.92)';
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.28)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(800, 145, 178, 240, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0ea5e9'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Bảng 11.2 (U · I)', 889, 170);
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b'; ctx.font = '700 12px Inter, sans-serif';
      ctx.fillText('U (V)      I (A)', 889, 195);
      for (let i = 0; i < 5; i++) {
        const y = 224 + i * 31;
        const done = d.recorded[i];
        ctx.fillStyle = i === d.stepIdx && d.switchOn ? '#0ea5e9' : (done ? '#10b981' : (isDark ? '#64748b' : '#94a3b8'));
        ctx.font = '700 13px Inter, sans-serif';
        ctx.fillText(`${uTable[i]} V   →   ${done ? iTable[i].toFixed(1) + ' A' : '...'}`, 889, y);
      }
    }
    ctx.restore();
  }
};

const LabVL9B12 = {
  s: {},
  init(expId) {
    if (!expId || expId === 'tn1') {
      // Series: 12 V; pairs: (R1=6, R2=10 => 0.75 A), (R1=6, R3=16 => 0.54 A), (R2=10, R3=16 => 0.46 A)
      this.s.tn1 = {
        switchOn: false,
        pairIdx: 0,
        tested: [false, false, false],
        run: { allTested: false }
      };
    }
    if (!expId || expId === 'tn2') {
      // Parallel: 6 V; R1 = 10 Ω (I1 = 0.60 A), R2 = 6 Ω (I2 = 1.00 A), I = 1.60 A
      this.s.tn2 = {
        switchOn: false,
        run: { measured: false }
      };
    }
  },

  getChecklist(expId) {
    if (expId === 'tn1') {
      const t = this.s.tn1.tested;
      return [
        { label: 'Đóng K đo cặp R₁ (6 Ω) & R₂ (10 Ω): I₁ = I₂ = 0,75 A', done: !!t[0] },
        { label: 'Thử cặp R₁ (6 Ω) & R₃ (16 Ω): I₁ = I₂ = 0,54 A', done: !!t[1] },
        { label: 'Thử cặp R₂ (10 Ω) & R₃ (16 Ω): I₁ = I₂ = 0,46 A', done: !!t[2] }
      ];
    }
    return [
      { label: 'Đóng công tắc K đo I₁ = 0,60 A, I₂ = 1,00 A và I = 1,60 A (I = I₁ + I₂)', done: !!this.s.tn2.run.measured }
    ];
  },

  isCompleted(expId, unlocked) {
    return expId === 'tn1' ? !!unlocked.vl9_b12_series : !!unlocked.vl9_b12_parallel;
  },

  getNextStep(expId) {
    if (expId === 'tn1') {
      const d = this.s.tn1;
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để đo cường độ dòng điện ở 2 ampe kế A₁ và A₂.', from: { x: 685, y: 415 }, to: null };
      if (!d.run.allTested) return { text: 'Chạm vào cụm điện trở nối tiếp phía trên để thử đủ 3 cặp (R₁&R₂, R₁&R₃, R₂&R₃).', from: { x: 500, y: 205 }, to: null };
      return { text: 'Hoàn thành! Trong đoạn mạch nối tiếp, cường độ dòng điện như nhau tại mọi điểm: I = I₁ = I₂.', from: null, to: null };
    }
    const d = this.s.tn2;
    if (!d.switchOn) return { text: 'Chạm đóng công tắc K để so sánh số chỉ 3 ampe kế A, A₁, A₂ trong mạch song song.', from: { x: 685, y: 425 }, to: null };
    return { text: 'Hoàn thành! Trong đoạn mạch song song: I = I₁ + I₂ (1,60 A = 0,60 A + 1,00 A).', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, 685, 415, 120 * pad, 85 * pad)) {
        d.switchOn = !d.switchOn; LabAudio.playGlassClick();
        if (d.switchOn) d.tested[d.pairIdx] = true;
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, 500, 205, 340 * pad, 80 * pad)) {
        d.pairIdx = (d.pairIdx + 1) % 3; LabAudio.playGlassClick();
        if (d.switchOn) d.tested[d.pairIdx] = true;
        return { consumed: true };
      }
      return null;
    }
    if (helpers.hitBox(p.x, p.y, 685, 425, 120 * pad, 85 * pad)) {
      d.switchOn = !d.switchOn; LabAudio.playGlassClick();
      if (d.switchOn) {
        d.run.measured = true;
        helpers.unlock('vl9_b12_parallel', 'Mạch song song: I = I₁ + I₂ (1,60 A = 0,60 A + 1,00 A)!');
      }
      return { consumed: true };
    }
    return null;
  },

  onDragMove() {},
  onPointerUp() {},

  onHover(expId, p, helpers) {
    const d = this.s[expId];
    const swY = expId === 'tn1' ? 415 : 425;
    if (helpers.hitBox(p.x, p.y, 685, swY, 110, 80)) return { text: d.switchOn ? 'Công tắc K (Chạm mở)' : 'Công tắc K (Chạm đóng)', x: 685, y: swY - 50, grab: true };
    if (expId === 'tn1' && helpers.hitBox(p.x, p.y, 500, 205, 320, 72)) return { text: 'Chạm đổi cặp điện trở nối tiếp (R₁&R₂ / R₁&R₃ / R₂&R₃)', x: 500, y: 155, grab: true };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (!d.switchOn) { d.switchOn = true; d.tested[0] = true; LabAudio.playGlassClick(); return; }
      if (ad.t > 1.5 && !d.tested[1]) { d.pairIdx = 1; d.tested[1] = true; LabAudio.playGlassClick(); return; }
      if (ad.t > 3.0 && !d.tested[2]) { d.pairIdx = 2; d.tested[2] = true; LabAudio.playGlassClick(); return; }
      if (d.run.allTested) helpers.stopAutoDemo();
    } else {
      if (!d.switchOn) {
        d.switchOn = true; d.run.measured = true; LabAudio.playGlassClick();
        helpers.unlock('vl9_b12_parallel', 'Mạch song song: I = I₁ + I₂ (1,60 A = 0,60 A + 1,00 A)!');
        return;
      }
      helpers.stopAutoDemo();
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    if (expId === 'tn1') {
      const d = this.s.tn1;
      if (d.switchOn) d.tested[d.pairIdx] = true;
      if (d.tested.every(Boolean) && !d.run.allTested) {
        d.run.allTested = true;
        helpers.unlock('vl9_b12_series', 'Đoạn mạch nối tiếp: I = I₁ = I₂ và R_tđ = R₁ + R₂!');
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const d = this.s[expId];
    ctx.save();
    if (expId === 'tn1') {
      const pairs = [
        { a: 'R₁ = 6 Ω', b: 'R₂ = 10 Ω', cur: '0,75 A' },
        { a: 'R₁ = 6 Ω', b: 'R₃ = 16 Ω', cur: '0,54 A' },
        { a: 'R₂ = 10 Ω', b: 'R₃ = 16 Ω', cur: '0,46 A' }
      ];
      const curPair = pairs[d.pairIdx];
      const val = d.switchOn ? curPair.cur : '0,00 A';

      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(210, 415); ctx.lineTo(210, 205); ctx.lineTo(790, 205); ctx.lineTo(790, 415); ctx.lineTo(713, 415);
      ctx.moveTo(657, 415); ctx.lineTo(395, 415); ctx.moveTo(310, 415); ctx.lineTo(210, 415);
      ctx.stroke();

      // Two resistors in series
      [390, 610].forEach((rx, idx) => {
        ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
        ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.roundRect(rx - 54, 185, 108, 40, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(idx === 0 ? curPair.a : curPair.b, rx, 210);
      });

      drawPhysMeter(ctx, 210, 310, 'A₁', val, '#0ea5e9', isDark);
      drawPhysMeter(ctx, 790, 310, 'A₂', val, '#10b981', isDark);
      drawPhysBattery(ctx, 352, 415, 'Nguồn 12 V', isDark);
      drawPhysSwitch(ctx, 685, 415, d.switchOn, null, isDark);

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = '700 14px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(d.switchOn ? `Mạch nối tiếp: I₁ = I₂ = ${val}` : 'Chạm đóng K và chạm đổi cặp điện trở', 500, 150);
    } else {
      const i1 = d.switchOn ? '0,60 A' : '0,00 A';
      const i2 = d.switchOn ? '1,00 A' : '0,00 A';
      const it = d.switchOn ? '1,60 A' : '0,00 A';

      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      // Main loop
      ctx.moveTo(205, 425); ctx.lineTo(205, 170); ctx.lineTo(795, 170); ctx.lineTo(795, 425); ctx.lineTo(713, 425);
      ctx.moveTo(657, 425); ctx.lineTo(395, 425); ctx.moveTo(310, 425); ctx.lineTo(205, 425);
      // Second parallel branch
      ctx.moveTo(290, 170); ctx.lineTo(290, 285); ctx.lineTo(710, 285); ctx.lineTo(710, 170);
      ctx.stroke();

      // R1 (top branch) & R2 (bottom branch)
      [
        { y: 170, label: 'R₁ = 10 Ω', mSym: 'A₁', mVal: i1, col: '#0ea5e9' },
        { y: 285, label: 'R₂ = 6 Ω', mSym: 'A₂', mVal: i2, col: '#8b5cf6' }
      ].forEach(br => {
        ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
        ctx.strokeStyle = br.col; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.roundRect(380, br.y - 20, 108, 40, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(br.label, 434, br.y + 5);
        drawPhysMeter(ctx, 595, br.y, br.mSym, br.mVal, br.col, isDark);
      });

      drawPhysMeter(ctx, 205, 310, 'A', it, '#10b981', isDark);
      drawPhysBattery(ctx, 352, 425, 'Nguồn 6 V', isDark);
      drawPhysSwitch(ctx, 685, 425, d.switchOn, null, isDark);

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = '700 14px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(d.switchOn ? 'Mạch song song: I = I₁ + I₂ (1,60 A = 0,60 A + 1,00 A)' : 'Chạm đóng K để đo dòng điện mạch song song', 500, 122);
    }
    ctx.restore();
  }
};
