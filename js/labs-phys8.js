/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 8 · Điện
   - LabVL8B22: Bài 22 — Mạch điện đơn giản
   - LabVL8B23: Bài 23 — Tác dụng của dòng điện (Nhiệt, Phát sáng LED, Hóa học CuSO₄)
   - LabVL8B24: Bài 24 — Cường độ dòng điện & Hiệu điện thế
   ========================================================================== */

function drawPhysSwitch(ctx, x, y, on, label, isDark) {
  ctx.save();
  ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
  ctx.beginPath(); ctx.arc(x - 28, y, 6, 0, Math.PI * 2); ctx.arc(x + 28, y, 6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = on ? '#10b981' : '#f59e0b';
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 28, y);
  if (on) ctx.lineTo(x + 28, y); else ctx.lineTo(x + 20, y - 34);
  ctx.stroke();
  ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
  ctx.font = '700 12.5px Inter, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(label || (on ? 'Công tắc K (Đóng)' : 'Công tắc K (Mở)'), x, y + 28);
  ctx.restore();
}

function drawPhysBattery(ctx, x, y, label, isDark) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#1e293b';
  ctx.beginPath(); ctx.roundRect(-42, -26, 84, 52, 8); ctx.fill();
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath(); ctx.roundRect(-42, -26, 18, 52, [8, 0, 0, 8]); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(label, 6, 4);
  ctx.fillStyle = '#ef4444'; ctx.font = '800 14px Inter, sans-serif'; ctx.fillText('+', -50, -14);
  ctx.fillStyle = '#3b82f6'; ctx.fillText('–', 50, -14);
  ctx.restore();
}

function drawPhysBulb(ctx, x, y, brightness, label, isDark) {
  ctx.save(); ctx.translate(x, y);
  if (brightness > 0.03) {
    const r = 34 + brightness * 56;
    const g = ctx.createRadialGradient(0, -4, 4, 0, -4, r);
    g.addColorStop(0, `rgba(254, 249, 195, ${Math.min(0.95, 0.35 + brightness * 0.65)})`);
    g.addColorStop(0.5, `rgba(250, 204, 21, ${Math.min(0.6, brightness * 0.55)})`);
    g.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, -4, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = brightness > 0.05 ? `rgba(254, 240, 138, ${0.35 + brightness * 0.55})` : (isDark ? 'rgba(226,232,240,0.14)' : 'rgba(255,255,255,0.75)');
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.72)' : 'rgba(51,65,85,0.62)';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, -6, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Filament
  ctx.strokeStyle = brightness > 0.05 ? '#f59e0b' : '#64748b'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-10, 14); ctx.lineTo(-6, -8); ctx.lineTo(0, -14); ctx.lineTo(6, -8); ctx.lineTo(10, 14); ctx.stroke();
  // Base
  ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.roundRect(-14, 18, 28, 16, 4); ctx.fill();
  if (label) {
    ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.font = '700 12.5px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(label, 0, -44);
  }
  ctx.restore();
}

function drawPhysMeter(ctx, x, y, symbol, valueText, color, isDark) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = isDark ? 'rgba(15,23,42,0.9)' : 'rgba(255,255,255,0.95)';
  ctx.strokeStyle = color; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.font = '800 17px Inter, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(symbol, 0, -4);
  ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = '800 12.5px Inter, sans-serif';
  ctx.fillText(valueText, 0, 16);
  ctx.restore();
}

/* --------------------------------------------------------------------------
   BÀI 22: MẠCH ĐIỆN ĐƠN GIẢN
   -------------------------------------------------------------------------- */
const LabVL8B22 = {
  s: {},
  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = { wired: false, switchOn: false, run: { wired: false, lit: false } };
    }
  },
  getChecklist() {
    const r = this.s.tn1.run;
    return [
      { label: 'Chạm nối dây dẫn hoàn chỉnh giữa pin, bóng đèn và công tắc', done: !!r.wired },
      { label: 'Chạm đóng công tắc K để mạch kín và bóng đèn phát sáng', done: !!r.lit }
    ];
  },
  isCompleted(expId, unlocked) { return !!unlocked.vl8_b22_circuit; },
  getNextStep() {
    const d = this.s.tn1;
    if (!d.wired) return { text: 'Chạm vào khoảng dây đứt bên trái để nối kín dây dẫn của mạch điện.', from: { x: 250, y: 295 }, to: null };
    if (!d.switchOn) return { text: 'Chạm vào công tắc K để đóng mạch điện và xem bóng đèn sáng lên.', from: { x: 650, y: 395 }, to: null };
    return { text: 'Hoàn thành! Khi nối kín mạch và đóng công tắc K, dòng điện chạy qua làm bóng đèn sáng.', from: null, to: null };
  },
  onPointerDown(expId, p, pad, helpers) {
    const d = this.s.tn1;
    if (!d.wired && helpers.hitBox(p.x, p.y, 250, 295, 130 * pad, 160 * pad)) {
      d.wired = true; d.run.wired = true; LabAudio.playGlassClick();
      helpers.showToast('Đã nối xong dây dẫn! Chạm công tắc K để đóng mạch.', 'info');
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, 650, 395, 120 * pad, 85 * pad)) {
      d.switchOn = !d.switchOn; LabAudio.playGlassClick();
      if (d.wired && d.switchOn) {
        d.run.lit = true;
        helpers.unlock('vl8_b22_circuit', 'Mạch điện kín! Dòng điện chạy từ cực dương qua đèn về cực âm.');
      } else if (!d.wired && d.switchOn) {
        helpers.showToast('Mạch còn hở dây dẫn bên trái nên đèn chưa sáng!', 'warn');
      }
      return { consumed: true };
    }
    return null;
  },
  onDragMove() {},
  onPointerUp() {},
  onHover(expId, p, helpers) {
    const d = this.s.tn1;
    if (!d.wired && helpers.hitBox(p.x, p.y, 250, 295, 110, 140)) return { text: 'Chạm để nối dây dẫn vào cực (+) của pin', x: 250, y: 260, grab: true };
    if (helpers.hitBox(p.x, p.y, 650, 395, 110, 80)) return { text: d.switchOn ? 'Công tắc K (Chạm mở)' : 'Công tắc K (Chạm đóng)', x: 650, y: 345, grab: true };
    return null;
  },
  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s.tn1;
    if (!d.wired) { d.wired = true; d.run.wired = true; LabAudio.playGlassClick(); return; }
    if (!d.switchOn) { d.switchOn = true; d.run.lit = true; LabAudio.playGlassClick(); helpers.unlock('vl8_b22_circuit', 'Mạch điện kín! Bóng đèn phát sáng.'); return; }
    helpers.stopAutoDemo();
  },
  update() {},
  draw(ctx, expId, dragTarget, isDark) {
    const d = this.s.tn1;
    const active = d.wired && d.switchOn;
    ctx.save();
    ctx.strokeStyle = active ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
    ctx.lineWidth = 4.2; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(250, 210); ctx.lineTo(472, 210);
    ctx.moveTo(528, 210); ctx.lineTo(750, 210); ctx.lineTo(750, 395); ctx.lineTo(678, 395);
    ctx.moveTo(622, 395); ctx.lineTo(405, 395);
    ctx.moveTo(320, 395); ctx.lineTo(250, 395);
    if (d.wired) { ctx.moveTo(250, 395); ctx.lineTo(250, 210); }
    ctx.stroke();

    if (!d.wired) {
      ctx.strokeStyle = '#f59e0b'; ctx.setLineDash([7, 7]); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(250, 395); ctx.lineTo(250, 210); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#f59e0b'; ctx.font = '700 13px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Chạm nối dây', 250, 304);
    }

    drawPhysBulb(ctx, 500, 206, active ? 0.95 : 0, 'Bóng đèn pin', isDark);
    drawPhysBattery(ctx, 362, 395, 'Pin 3 V', isDark);
    drawPhysSwitch(ctx, 650, 395, d.switchOn, null, isDark);
    ctx.restore();
  }
};

/* --------------------------------------------------------------------------
   BÀI 23: TÁC DỤNG CỦA DÒNG ĐIỆN (Nhiệt, Phát sáng, Hóa học)
   -------------------------------------------------------------------------- */
const LabVL8B23 = {
  s: {},
  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = { switchOn: false, heat: 0, paperBurned: false, paperY: 225, run: { closed: false, burned: false } };
    }
    if (!expId || expId === 'tn2') {
      this.s.tn2 = { switchOn: false, reversed: false, run: { litForward: false, testedReverse: false } };
    }
    if (!expId || expId === 'tn3') {
      this.s.tn3 = { switchOn: false, plateT: 0, run: { closed: false, plated: false } };
    }
  },
  getChecklist(expId) {
    if (expId === 'tn1') {
      const r = this.s.tn1.run;
      return [
        { label: 'Chạm đóng công tắc K cấp nguồn 9 V qua dây Nicrom AB', done: !!r.closed },
        { label: 'Quan sát dây nóng đỏ làm cháy đứt mảnh giấy (tác dụng nhiệt)', done: !!r.burned }
      ];
    }
    if (expId === 'tn2') {
      const r = this.s.tn2.run;
      return [
        { label: 'Đóng công tắc K thấy đèn LED phát sáng (mắc đúng cực)', done: !!r.litForward },
        { label: 'Chạm đảo ngược hai cực đèn LED → LED không sáng', done: !!r.testedReverse }
      ];
    }
    const r = this.s.tn3.run;
    return [
      { label: 'Đóng công tắc K cấp nguồn 6 V qua dung dịch CuSO₄ → đèn sáng', done: !!r.closed },
      { label: 'Quan sát thỏi than nối cực âm có lớp đồng (Cu) màu đỏ bám vào', done: !!r.plated }
    ];
  },
  isCompleted(expId, unlocked) {
    if (expId === 'tn1') return !!unlocked.vl8_b23_heat;
    if (expId === 'tn2') return !!unlocked.vl8_b23_led;
    return !!unlocked.vl8_b23_chem;
  },
  getNextStep(expId) {
    if (expId === 'tn1') {
      const d = this.s.tn1;
      if (!d.switchOn && !d.paperBurned) return { text: 'Chạm đóng công tắc K để dòng điện đi qua dây hợp kim Nicrom AB.', from: { x: 650, y: 400 }, to: null };
      if (!d.paperBurned) return { text: 'Quan sát dây Nicrom nóng đỏ lên làm cháy đứt mảnh giấy...', from: null, to: null };
      return { text: 'Hoàn thành! Dòng điện chạy qua vật dẫn làm vật nóng lên — đó là tác dụng nhiệt.', from: null, to: null };
    }
    if (expId === 'tn2') {
      const d = this.s.tn2;
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để kiểm tra đèn LED phát sáng.', from: { x: 650, y: 400 }, to: null };
      if (!d.run.testedReverse) return { text: 'Chạm trực tiếp vào đèn LED D ở phía trên để đảo ngược hai cực của đèn.', from: { x: 500, y: 210 }, to: null };
      return { text: 'Hoàn thành! Đèn LED chỉ phát sáng khi dòng điện đi theo một chiều nhất định.', from: null, to: null };
    }
    const d = this.s.tn3;
    if (!d.switchOn && !d.run.plated) return { text: 'Chạm đóng công tắc K để dòng điện đi qua bình dung dịch CuSO₄.', from: { x: 660, y: 410 }, to: null };
    if (!d.run.plated) return { text: 'Quan sát đèn Đ phát sáng và lớp đồng màu đỏ dần bám lên thỏi than cực âm...', from: null, to: null };
    return { text: 'Hoàn thành! Dòng điện qua dung dịch muối đồng tách đồng (Cu) bám vào cực âm — tác dụng hóa học.', from: null, to: null };
  },
  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1' && helpers.hitBox(p.x, p.y, 650, 400, 120 * pad, 85 * pad)) {
      d.switchOn = !d.switchOn; if (d.switchOn) d.run.closed = true; LabAudio.playGlassClick(); return { consumed: true };
    }
    if (expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 650, 400, 120 * pad, 85 * pad)) {
        d.switchOn = !d.switchOn; LabAudio.playGlassClick();
        if (d.switchOn && !d.reversed) d.run.litForward = true;
        if (d.switchOn && d.reversed) d.run.testedReverse = true;
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, 500, 210, 110 * pad, 95 * pad)) {
        d.reversed = !d.reversed; LabAudio.playGlassClick();
        if (d.switchOn && d.reversed) d.run.testedReverse = true;
        if (d.switchOn && !d.reversed) d.run.litForward = true;
        helpers.showToast(d.reversed ? 'Đã đảo ngược cực đèn LED → đèn không sáng!' : 'Đã lắp đúng chiều đèn LED!', 'info');
        return { consumed: true };
      }
    }
    if (expId === 'tn3' && helpers.hitBox(p.x, p.y, 660, 410, 120 * pad, 85 * pad)) {
      d.switchOn = !d.switchOn; if (d.switchOn) d.run.closed = true; LabAudio.playGlassClick(); return { consumed: true };
    }
    return null;
  },
  onDragMove() {},
  onPointerUp() {},
  onHover(expId, p, helpers) {
    const d = this.s[expId];
    const swX = expId === 'tn3' ? 660 : 650, swY = expId === 'tn3' ? 410 : 400;
    if (helpers.hitBox(p.x, p.y, swX, swY, 110, 80)) return { text: d.switchOn ? 'Công tắc K (Chạm mở)' : 'Công tắc K (Chạm đóng)', x: swX, y: swY - 50, grab: true };
    if (expId === 'tn2' && helpers.hitBox(p.x, p.y, 500, 210, 100, 88)) return { text: 'Đèn LED D (Chạm để đảo chiều 2 cực)', x: 500, y: 155, grab: true };
    return null;
  },
  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (!d.switchOn) { d.switchOn = true; d.run.closed = true; LabAudio.playGlassClick(); return; }
      if (d.paperBurned) helpers.stopAutoDemo();
    } else if (expId === 'tn2') {
      if (!d.switchOn) { d.switchOn = true; d.run.litForward = true; LabAudio.playGlassClick(); return; }
      if (ad.t > 2.2 && !d.reversed) { d.reversed = true; d.run.testedReverse = true; LabAudio.playGlassClick(); return; }
      if (d.run.litForward && d.run.testedReverse) helpers.stopAutoDemo();
    } else {
      if (!d.switchOn) { d.switchOn = true; d.run.closed = true; LabAudio.playGlassClick(); return; }
      if (d.run.plated) helpers.stopAutoDemo();
    }
  },
  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (d.switchOn) {
        d.heat = Math.min(1, d.heat + dt * 0.45);
        if (d.heat > 0.65 && !d.paperBurned && Math.random() < 0.35) helpers.spawnParticle(500, 218, 'smoke');
        if (d.heat >= 0.96 && !d.paperBurned) {
          d.paperBurned = true; d.run.burned = true;
          helpers.unlock('vl8_b23_heat', 'Dây Nicrom nóng đỏ làm cháy đứt mảnh giấy (Tác dụng nhiệt)!');
        }
      } else {
        d.heat = Math.max(0, d.heat - dt * 0.5);
      }
      if (d.paperBurned) d.paperY = Math.min(350, d.paperY + dt * 140);
    } else if (expId === 'tn2') {
      if (d.run.litForward && d.run.testedReverse) {
        helpers.unlock('vl8_b23_led', 'Đèn LED phát sáng khi mắc đúng cực và tắt khi đảo cực!');
      }
    } else {
      if (d.switchOn && d.plateT < 1) {
        d.plateT = Math.min(1, d.plateT + dt * 0.35);
        if (d.plateT >= 0.96 && !d.run.plated) {
          d.run.plated = true;
          helpers.unlock('vl8_b23_chem', 'Lớp đồng (Cu) màu đỏ bám vào thỏi than nối cực âm (Tác dụng hóa học)!');
        }
      }
    }
  },
  draw(ctx, expId, dragTarget, isDark) {
    const d = this.s[expId];
    ctx.save();
    if (expId === 'tn1') {
      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(240, 400); ctx.lineTo(240, 225); ctx.lineTo(390, 225);
      ctx.moveTo(610, 225); ctx.lineTo(760, 225); ctx.lineTo(760, 400); ctx.lineTo(678, 400);
      ctx.moveTo(622, 400); ctx.lineTo(405, 400);
      ctx.moveTo(320, 400); ctx.lineTo(240, 400);
      ctx.stroke();

      // Nichrome wire AB
      ctx.strokeStyle = d.heat > 0.2 ? `rgb(${Math.round(140 + d.heat * 115)}, ${Math.round(100 - d.heat * 40)}, ${Math.round(90 - d.heat * 70)})` : '#64748b';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(390, 225); ctx.lineTo(610, 225); ctx.stroke();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = '700 13px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Dây hợp kim Nicrom AB', 500, 194);

      // Paper strip
      ctx.fillStyle = d.paperBurned ? '#44403c' : '#fef3c7';
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.5;
      if (!d.paperBurned) {
        ctx.beginPath(); ctx.roundRect(486, 212, 28, 44, 3); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.roundRect(482, d.paperY, 14, 22, 2); ctx.fill();
        ctx.beginPath(); ctx.roundRect(504, d.paperY + 6, 14, 22, 2); ctx.fill();
      }
      drawPhysBattery(ctx, 362, 400, 'Nguồn 9 V', isDark);
      drawPhysSwitch(ctx, 650, 400, d.switchOn, null, isDark);
    } else if (expId === 'tn2') {
      const lit = d.switchOn && !d.reversed;
      ctx.strokeStyle = lit ? '#10b981' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(240, 400); ctx.lineTo(240, 210); ctx.lineTo(465, 210);
      ctx.moveTo(535, 210); ctx.lineTo(760, 210); ctx.lineTo(760, 400); ctx.lineTo(678, 400);
      ctx.moveTo(622, 400); ctx.lineTo(405, 400);
      ctx.moveTo(320, 400); ctx.lineTo(240, 400);
      ctx.stroke();

      // LED D
      ctx.save(); ctx.translate(500, 210);
      if (lit) {
        const g = ctx.createRadialGradient(0, 0, 5, 0, 0, 68);
        g.addColorStop(0, 'rgba(52, 211, 153, 0.92)'); g.addColorStop(1, 'rgba(52, 211, 153, 0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 68, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = lit ? '#10b981' : (isDark ? '#334155' : '#cbd5e1');
      ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Diode symbol inside
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      if (!d.reversed) { ctx.moveTo(-10, -10); ctx.lineTo(10, 0); ctx.lineTo(-10, 10); }
      else { ctx.moveTo(10, -10); ctx.lineTo(-10, 0); ctx.lineTo(10, 10); }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = '700 13px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(d.reversed ? 'Đèn LED D (Ngược cực — Tắt)' : (lit ? 'Đèn LED D (Thuận cực — Sáng!)' : 'Đèn LED D (Chạm đảo cực)'), 0, -44);
      ctx.restore();

      drawPhysBattery(ctx, 362, 400, 'Nguồn 3 V', isDark);
      drawPhysSwitch(ctx, 650, 400, d.switchOn, null, isDark);
    } else {
      // tn3: Chemical effect CuSO4
      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(235, 410); ctx.lineTo(235, 210); ctx.lineTo(445, 210); ctx.lineTo(445, 255);
      ctx.moveTo(555, 255); ctx.lineTo(555, 210); ctx.lineTo(765, 210); ctx.lineTo(765, 410); ctx.lineTo(688, 410);
      ctx.moveTo(632, 410); ctx.lineTo(410, 410);
      ctx.moveTo(325, 410); ctx.lineTo(235, 410);
      ctx.stroke();

      // CuSO4 beaker
      ctx.save(); ctx.translate(500, 295);
      ctx.fillStyle = 'rgba(14, 165, 233, 0.36)';
      ctx.beginPath(); ctx.roundRect(-84, -22, 168, 92, [4, 4, 16, 16]); ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.68)' : 'rgba(51,65,85,0.58)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.roundRect(-86, -46, 172, 118, [4, 4, 18, 18]); ctx.stroke();

      // Left carbon rod (+)
      ctx.fillStyle = '#334155'; ctx.fillRect(-62, -48, 14, 96);
      // Right carbon rod (-) with red copper plating
      ctx.fillStyle = '#334155'; ctx.fillRect(48, -48, 14, 96);
      if (d.plateT > 0.02) {
        ctx.fillStyle = `rgba(217, 70, 39, ${d.plateT * 0.92})`;
        ctx.fillRect(46, -16, 18, 66);
      }
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = '700 12.5px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Bình dung dịch CuSO₄', 0, 92);
      ctx.fillStyle = '#d97706'; ctx.font = '700 11.5px Inter, sans-serif';
      if (d.plateT > 0.35) ctx.fillText('Lớp đồng đỏ bám cực (–)', 58, -56);
      ctx.restore();

      drawPhysBulb(ctx, 235, 305, d.switchOn ? 0.85 : 0, 'Đèn Đ', isDark);
      drawPhysBattery(ctx, 368, 410, 'Nguồn 6 V', isDark);
      drawPhysSwitch(ctx, 660, 410, d.switchOn, null, isDark);
    }
    ctx.restore();
  }
};

/* --------------------------------------------------------------------------
   BÀI 24: CƯỜNG ĐỘ DÒNG ĐIỆN VÀ HIỆU ĐIỆN THẾ
   -------------------------------------------------------------------------- */
const LabVL8B24 = {
  s: {},
  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = { switchOn: false, slider: 0.4, movedSlider: false, run: { closed: false, varied: false } };
    }
    if (!expId || expId === 'tn2') {
      this.s.tn2 = { switchOn: false, voltageIdx: 0, tested: [false, false, false], run: { allTested: false } };
    }
  },
  getChecklist(expId) {
    if (expId === 'tn1') {
      const r = this.s.tn1.run;
      return [
        { label: 'Chạm đóng công tắc K để mạch kín', done: !!r.closed },
        { label: 'Kéo con chạy biến trở quan sát độ sáng đèn và số chỉ ampe kế', done: !!r.varied }
      ];
    }
    const t = this.s.tn2.tested;
    return [
      { label: 'Đóng công tắc K và thử nguồn 1,5 V (1 pin)', done: !!t[0] },
      { label: 'Chạm đổi sang nguồn 3,0 V (2 pin) quan sát Vôn kế & Ampe kế', done: !!t[1] },
      { label: 'Chạm đổi sang nguồn 4,5 V (3 pin) thấy đèn sáng mạnh nhất', done: !!t[2] }
    ];
  },
  isCompleted(expId, unlocked) {
    return expId === 'tn1' ? !!unlocked.vl8_b24_current : !!unlocked.vl8_b24_voltage;
  },
  getNextStep(expId) {
    if (expId === 'tn1') {
      const d = this.s.tn1;
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để dòng điện chạy qua bóng đèn và ampe kế.', from: { x: 685, y: 405 }, to: null };
      if (!d.run.varied) return { text: 'Kéo con chạy biến trở sang trái hoặc phải để thay đổi cường độ dòng điện I.', from: { x: 400 + d.slider * 200, y: 195 }, to: { x: 580, y: 195 } };
      return { text: 'Hoàn thành! Cường độ dòng điện I càng lớn thì đèn sáng càng mạnh và số chỉ ampe kế càng lớn.', from: null, to: null };
    }
    const d = this.s.tn2;
    if (!d.switchOn) return { text: 'Chạm đóng công tắc K để đo hiệu điện thế và cường độ dòng điện.', from: { x: 685, y: 405 }, to: null };
    if (!d.run.allTested) return { text: 'Chạm vào bộ nguồn pin (1,5 V / 3,0 V / 4,5 V) để thay đổi hiệu điện thế nguồn.', from: { x: 350, y: 405 }, to: null };
    return { text: 'Hoàn thành! Hiệu điện thế đặt vào hai đầu bóng đèn càng lớn thì dòng điện càng lớn và đèn càng sáng.', from: null, to: null };
  },
  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (helpers.hitBox(p.x, p.y, 685, 405, 120 * pad, 85 * pad)) {
      d.switchOn = !d.switchOn; LabAudio.playGlassClick();
      if (expId === 'tn1' && d.switchOn) d.run.closed = true;
      if (expId === 'tn2' && d.switchOn) d.tested[d.voltageIdx] = true;
      return { consumed: true };
    }
    if (expId === 'tn1' && helpers.hitBox(p.x, p.y, 500, 195, 240 * pad, 75 * pad)) {
      return { target: 'vl8_b24_slider', obj: { x: 400 + d.slider * 200, y: 195 } };
    }
    if (expId === 'tn2' && helpers.hitBox(p.x, p.y, 350, 405, 140 * pad, 85 * pad)) {
      d.voltageIdx = (d.voltageIdx + 1) % 3; LabAudio.playGlassClick();
      if (d.switchOn) d.tested[d.voltageIdx] = true;
      return { consumed: true };
    }
    return null;
  },
  onDragMove(target, nx) {
    if (target === 'vl8_b24_slider') {
      const d = this.s.tn1;
      d.slider = Math.max(0, Math.min(1, (nx - 400) / 200));
      if (d.switchOn && Math.abs(d.slider - 0.4) > 0.22) d.run.varied = true;
    }
  },
  onPointerUp() {},
  onHover(expId, p, helpers) {
    const d = this.s[expId];
    if (helpers.hitBox(p.x, p.y, 685, 405, 110, 80)) return { text: d.switchOn ? 'Công tắc K (Chạm mở)' : 'Công tắc K (Chạm đóng)', x: 685, y: 355, grab: true };
    if (expId === 'tn1' && helpers.hitBox(p.x, p.y, 500, 195, 220, 68)) return { text: 'Con chạy biến trở (Kéo trái/phải chỉnh I)', x: 500, y: 148, grab: true };
    if (expId === 'tn2' && helpers.hitBox(p.x, p.y, 350, 405, 130, 80)) return { text: 'Chạm đổi nguồn: 1,5 V → 3,0 V → 4,5 V', x: 350, y: 350, grab: true };
    return null;
  },
  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (!d.switchOn) { d.switchOn = true; d.run.closed = true; LabAudio.playGlassClick(); return; }
      d.slider = Math.min(0.95, d.slider + dt * 0.45);
      if (d.slider >= 0.85) { d.run.varied = true; helpers.stopAutoDemo(); }
    } else {
      if (!d.switchOn) { d.switchOn = true; d.tested[0] = true; LabAudio.playGlassClick(); return; }
      if (ad.t > 1.6 && !d.tested[1]) { d.voltageIdx = 1; d.tested[1] = true; LabAudio.playGlassClick(); return; }
      if (ad.t > 3.2 && !d.tested[2]) { d.voltageIdx = 2; d.tested[2] = true; LabAudio.playGlassClick(); return; }
      if (d.run.allTested) helpers.stopAutoDemo();
    }
  },
  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (d.run.closed && d.run.varied) {
        helpers.unlock('vl8_b24_current', 'Cường độ dòng điện I càng lớn thì đèn sáng càng mạnh!');
      }
    } else {
      if (d.switchOn) d.tested[d.voltageIdx] = true;
      if (d.tested[0] && d.tested[1] && d.tested[2] && !d.run.allTested) {
        d.run.allTested = true;
        helpers.unlock('vl8_b24_voltage', 'Hiệu điện thế U càng lớn thì cường độ dòng điện qua đèn càng lớn!');
      }
    }
  },
  draw(ctx, expId, dragTarget, isDark) {
    const d = this.s[expId];
    ctx.save();
    if (expId === 'tn1') {
      const current = d.switchOn ? (0.15 + d.slider * 0.35) : 0;
      const bright = d.switchOn ? (0.2 + d.slider * 0.8) : 0;
      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(220, 405); ctx.lineTo(220, 195); ctx.lineTo(400, 195);
      ctx.moveTo(600, 195); ctx.lineTo(780, 195); ctx.lineTo(780, 405); ctx.lineTo(713, 405);
      ctx.moveTo(657, 405); ctx.lineTo(395, 405); ctx.moveTo(310, 405); ctx.lineTo(220, 405);
      ctx.stroke();

      // Rheostat
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      ctx.beginPath(); ctx.roundRect(400, 183, 200, 24, 6); ctx.fill();
      const kx = 400 + d.slider * 200;
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath(); ctx.roundRect(kx - 14, 168, 28, 54, 8); ctx.fill();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = '700 12.5px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Biến trở (Kéo con chạy)', 500, 154);

      drawPhysBulb(ctx, 220, 300, bright, 'Đèn 2,5 V', isDark);
      drawPhysMeter(ctx, 780, 300, 'A', `${current.toFixed(2)} A`, '#0ea5e9', isDark);
      drawPhysBattery(ctx, 352, 405, 'Nguồn 3 V', isDark);
      drawPhysSwitch(ctx, 685, 405, d.switchOn, null, isDark);
    } else {
      const volts = [1.5, 3.0, 4.5][d.voltageIdx];
      const u = d.switchOn ? volts : 0;
      const cur = d.switchOn ? (volts * 0.14) : 0;
      const bright = d.switchOn ? (volts / 4.5) : 0;
      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(220, 405); ctx.lineTo(220, 225); ctx.lineTo(780, 225); ctx.lineTo(780, 405); ctx.lineTo(713, 405);
      ctx.moveTo(657, 405); ctx.lineTo(395, 405); ctx.moveTo(305, 405); ctx.lineTo(220, 405);
      // Voltmeter parallel branches around bulb
      ctx.moveTo(420, 225); ctx.lineTo(420, 145); ctx.lineTo(580, 145); ctx.lineTo(580, 225);
      ctx.stroke();

      drawPhysBulb(ctx, 500, 222, bright, '', isDark);
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = '700 12.5px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Đèn 2,5 V', 500, 272);
      drawPhysMeter(ctx, 500, 145, 'V', `${u.toFixed(1)} V`, '#8b5cf6', isDark);
      drawPhysMeter(ctx, 780, 310, 'A', `${cur.toFixed(2)} A`, '#0ea5e9', isDark);
      drawPhysBattery(ctx, 350, 405, `Pin ${volts.toFixed(1)} V`, isDark);
      drawPhysSwitch(ctx, 685, 405, d.switchOn, null, isDark);
    }
    ctx.restore();
  }
};
