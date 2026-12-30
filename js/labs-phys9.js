/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 9 · Điện
   - LabVL9B11: Bài 11 — Điện trở & Định luật Ohm (Bảng 11.2: U = 0..12 V)
   - LabVL9B12: Bài 12 — Đoạn mạch nối tiếp (I = I₁ = I₂) & song song (I = I₁ + I₂)
   ========================================================================== */

const _VL9_B11_R_VALS = [5, 15, 30];
const _VL9_B11_R_NAMES = ['R₁ = 5 Ω', 'R₂ = 15 Ω', 'R₃ = 30 Ω'];
const _VL9_B11_U = [0, 3, 6, 9, 12];
const _VL9_B11_I = [0.0, 0.5, 1.0, 1.5, 2.0];
const _VL9_B12_PAIRS = [
  { a: 'R₁ = 6 Ω', b: 'R₂ = 10 Ω', rA: 6, rB: 10 },
  { a: 'R₁ = 6 Ω', b: 'R₃ = 16 Ω', rA: 6, rB: 16 },
  { a: 'R₂ = 10 Ω', b: 'R₃ = 16 Ω', rA: 10, rB: 16 }
];
const _VL9_B12_BRANCHES = [
  { y: 170, label: 'R₁ = 10 Ω', mSym: 'A₁', col: '#0ea5e9' },
  { y: 285, label: 'R₂ = 6 Ω', mSym: 'A₂', col: '#8b5cf6' }
];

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
        mgDone: false,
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
      if (d.run.allTested) return { text: 'Hoàn thành! Điện trở R đặc trưng cho mức độ cản trở dòng điện: R càng lớn thì dòng điện càng nhỏ.', from: null, to: null };
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để dòng điện đi qua điện trở và bóng đèn.', from: { x: 685, y: 410 }, to: null };
      return { text: 'Chạm vào điện trở R ở phía trên để lần lượt thay R₁, R₂, R₃ và quan sát độ sáng đèn.', from: { x: 500, y: 210 }, to: null };
    }
    const d = this.s.tn2;
    if (d.run.allRecorded) return { text: 'Hoàn thành! Cường độ dòng điện I tỉ lệ thuận với hiệu điện thế U đặt vào hai đầu dây dẫn (I = U / R).', from: null, to: null };
    if (!d.switchOn) return { text: 'Chạm đóng công tắc K để bắt đầu đo bảng giá trị U và I.', from: { x: 625, y: 425 }, to: null };
    return { text: 'Kéo con chạy biến trở Rb (hoặc chạm vào thanh biến trở) qua các mức U = 0, 3, 6, 9, 12 V.', from: { x: 305, y: 205 }, to: { x: 415, y: 205 }, allowRadius: 155 };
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
    if (helpers.hitBox(p.x, p.y, 625, 425, 120 * pad, 85 * pad)) {
      d.switchOn = !d.switchOn; LabAudio.playGlassClick();
      if (d.switchOn) d.recorded[d.stepIdx] = true;
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, 305, 205, 260 * pad, 75 * pad)) {
      return { target: 'vl9_ohm_slider', obj: { x: 195 + d.stepIdx * 55, y: 205 } };
    }
    return null;
  },

  onDragMove(target, nx) {
    if (target === 'vl9_ohm_slider') {
      const d = this.s.tn2;
      const idx = Math.max(0, Math.min(4, Math.round((nx - 195) / 55)));
      if (idx !== d.stepIdx) {
        d.stepIdx = idx;
        if (d.switchOn) d.recorded[idx] = true;
        LabAudio.playGlassClick();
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
    if (helpers.hitBox(p.x, p.y, 625, 425, 110, 80)) return { text: d.switchOn ? 'Công tắc K (Chạm mở)' : 'Công tắc K (Chạm đóng)', x: 625, y: 375, grab: true };
    if (helpers.hitBox(p.x, p.y, 305, 205, 240, 68)) return { text: 'Biến trở Rb (Kéo hoặc chạm chọn U = 0..12 V)', x: 305, y: 155, grab: true };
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
      const count = d.recorded.filter(Boolean).length;
      if (count >= 3 && !autoActive && helpers.minigameEnabled && !LabMinigame.active && !d.mgDone) {
        d.mgDone = true;
        helpers.cancelDrag();
        LabMinigame.open({
          mode: 'circuit_closeup',
          title: 'Đọc Vôn kế & Ampe kế theo Định luật Ohm',
          subtitle: 'Chạm nút khi vạch trượt vào vùng xanh để chốt tỉ số U / I = R = 6 Ω',
          actionLabel: 'GHI BẢNG ĐO',
          hitText: 'Chính xác! U / I = 6 Ω không đổi!',
          needed: 1,
          speed: 0.88,
          zoneWidth: 0.30,
          onDismiss: () => { d.mgDone = true; },
          onComplete: () => { d.mgDone = true; }
        });
      }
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
      const cur = d.switchOn ? (12 / (_VL9_B11_R_VALS[d.rIdx] + 5)) : 0;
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
      roundRect(ctx, 445, 186, 110, 48, 10, true, true);
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `800 14px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(_VL9_B11_R_NAMES[d.rIdx], 500, 215);

      drawPhysBulb(ctx, 220, 310, bright, 'Bóng đèn', isDark, 'left');
      drawPhysMeter(ctx, 780, 310, 'A', `${cur.toFixed(2)} A`, '#0ea5e9', isDark);
      drawPhysBattery(ctx, 352, 410, 'Nguồn 12 V', isDark);
      drawPhysSwitch(ctx, 685, 410, d.switchOn, null, isDark);
    } else {
      const u = d.switchOn ? _VL9_B11_U[d.stepIdx] : 0;
      const cur = d.switchOn ? _VL9_B11_I[d.stepIdx] : 0;

      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(125, 425); ctx.lineTo(125, 205); ctx.lineTo(195, 205);
      ctx.moveTo(415, 205); ctx.lineTo(680, 205); ctx.lineTo(680, 425); ctx.lineTo(653, 425);
      ctx.moveTo(597, 425); ctx.lineTo(329, 425); ctx.moveTo(245, 425); ctx.lineTo(125, 425);
      // Voltmeter across R
      ctx.moveTo(490, 205); ctx.lineTo(490, 128); ctx.lineTo(610, 128); ctx.lineTo(610, 205);
      ctx.stroke();

      // Rheostat Rb with 5 discrete U detents
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      roundRect(ctx, 195, 193, 220, 24, 6, true, false);
      for (let i = 0; i < 5; i++) {
        const dx = 195 + i * 55;
        ctx.fillStyle = i === d.stepIdx ? '#10b981' : (isDark ? '#94a3b8' : '#64748b');
        ctx.beginPath(); ctx.arc(dx, 205, i === d.stepIdx ? 4.2 : 2.6, 0, Math.PI * 2); ctx.fill();
      }
      const kx = 195 + d.stepIdx * 55;
      ctx.fillStyle = '#0ea5e9'; roundRect(ctx, kx - 13, 178, 26, 54, 7, true, false);
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Biến trở Rb (chỉnh U)', 305, 165);

      // Fixed resistor R = 6 Ω
      ctx.fillStyle = isDark ? '#1e293b' : '#ffffff'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.6;
      roundRect(ctx, 510, 186, 80, 38, 8, true, true);
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `800 13px ${FONT}`;
      ctx.fillText('R = 6 Ω', 550, 210);

      drawPhysMeter(ctx, 550, 128, 'V', `${u.toFixed(0)} V`, '#8b5cf6', isDark);
      drawPhysMeter(ctx, 680, 315, 'A', `${cur.toFixed(1)} A`, '#0ea5e9', isDark);
      drawPhysBattery(ctx, 287, 425, 'Nguồn 12 V', isDark);
      drawPhysSwitch(ctx, 625, 425, d.switchOn, null, isDark);

      // Table 11.2 on right side (x = 730..908 fits cleanly in portrait viewport [80, 920])
      ctx.fillStyle = isDark ? 'rgba(15,23,42,0.84)' : 'rgba(255,255,255,0.92)';
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.28)'; ctx.lineWidth = 1.6;
      roundRect(ctx, 730, 145, 178, 240, 14, true, true);
      ctx.fillStyle = '#0ea5e9'; ctx.font = `800 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Bảng 11.2 (U · I)', 819, 170);
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b'; ctx.font = `700 12px ${FONT}`;
      ctx.fillText('U (V)      I (A)', 819, 195);
      for (let i = 0; i < 5; i++) {
        const y = 224 + i * 31;
        const done = d.recorded[i];
        ctx.fillStyle = i === d.stepIdx && d.switchOn ? '#0ea5e9' : (done ? '#10b981' : (isDark ? '#64748b' : '#94a3b8'));
        ctx.font = `700 13px ${FONT}`;
        ctx.fillText(`${_VL9_B11_U[i]} V   →   ${done ? _VL9_B11_I[i].toFixed(1) + ' A' : '...'}`, 819, y);
      }
    }
    ctx.restore();
  }
};

const LabVL9B12 = {
  s: {},
  init(expId) {
    if (!expId || expId === 'tn1') {
      // Series: 12 V; pairs: (6+10 => 0.75 A), (6+16 => 0.55 A), (10+16 => 0.46 A)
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
        { label: 'Thử cặp R₁ (6 Ω) & R₃ (16 Ω): I₁ = I₂ = 0,55 A', done: !!t[1] },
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
      if (d.run.allTested) return { text: 'Hoàn thành! Trong đoạn mạch nối tiếp, cường độ dòng điện như nhau tại mọi điểm: I = I₁ = I₂.', from: null, to: null };
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để đo cường độ dòng điện ở 2 ampe kế A₁ và A₂.', from: { x: 685, y: 415 }, to: null };
      return { text: 'Chạm vào cụm điện trở nối tiếp phía trên để thử đủ 3 cặp (R₁&R₂, R₁&R₃, R₂&R₃).', from: { x: 500, y: 205 }, to: null, allowRadius: 185 };
    }
    const d = this.s.tn2;
    if (d.run.measured) return { text: 'Hoàn thành! Trong đoạn mạch song song: I = I₁ + I₂ (1,60 A = 0,60 A + 1,00 A).', from: null, to: null };
    return { text: 'Chạm đóng công tắc K để so sánh số chỉ 3 ampe kế A, A₁, A₂ trong mạch song song.', from: { x: 685, y: 425 }, to: null };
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
        if (ad.t < 0.6) return;
        d.switchOn = true; d.run.measured = true; LabAudio.playGlassClick();
        helpers.unlock('vl9_b12_parallel', 'Mạch song song: I = I₁ + I₂ (1,60 A = 0,60 A + 1,00 A)!');
        return;
      }
      if (ad.t >= 1.6) helpers.stopAutoDemo();
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    if (expId === 'tn1') {
      const d = this.s.tn1;
      if (d.switchOn) d.tested[d.pairIdx] = true;
      if (d.tested.every(Boolean) && !d.run.allTested) {
        d.run.allTested = true;
        helpers.unlock('vl9_b12_series', 'Đoạn mạch nối tiếp: I = I₁ = I₂ và Rtđ = R₁ + R₂!');
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const d = this.s[expId];
    ctx.save();
    if (expId === 'tn1') {
      const curPair = _VL9_B12_PAIRS[d.pairIdx];
      const curVal = d.switchOn ? (12 / (curPair.rA + curPair.rB)) : 0;
      const val = `${curVal.toFixed(2).replace('.', ',')} A`;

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
        roundRect(ctx, rx - 54, 185, 108, 40, 8, true, true);
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `800 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(idx === 0 ? curPair.a : curPair.b, rx, 210);
      });

      drawPhysMeter(ctx, 210, 310, 'A₁', val, '#0ea5e9', isDark);
      drawPhysMeter(ctx, 790, 310, 'A₂', val, '#10b981', isDark);
      drawPhysBattery(ctx, 352, 415, 'Nguồn 12 V', isDark);
      drawPhysSwitch(ctx, 685, 415, d.switchOn, null, isDark);

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = `700 14px ${FONT}`; ctx.textAlign = 'center';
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
      for (let i = 0; i < _VL9_B12_BRANCHES.length; i++) {
        const br = _VL9_B12_BRANCHES[i];
        ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
        ctx.strokeStyle = br.col; ctx.lineWidth = 2.6;
        roundRect(ctx, 380, br.y - 20, 108, 40, 8, true, true);
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `800 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(br.label, 434, br.y + 5);
        drawPhysMeter(ctx, 595, br.y, br.mSym, i === 0 ? i1 : i2, br.col, isDark);
      }

      drawPhysMeter(ctx, 205, 310, 'A', it, '#10b981', isDark);
      drawPhysBattery(ctx, 352, 425, 'Nguồn 6 V', isDark);
      drawPhysSwitch(ctx, 685, 425, d.switchOn, null, isDark);

      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = `700 14px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.switchOn ? 'Mạch song song: I = I₁ + I₂ (1,60 A = 0,60 A + 1,00 A)' : 'Chạm đóng K để đo dòng điện mạch song song', 500, 122);
    }
    ctx.restore();
  }
};
