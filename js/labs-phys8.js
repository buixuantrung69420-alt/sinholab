/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 8 · Điện
   - LabVL8B22: Bài 22 — Mạch điện đơn giản
   - LabVL8B23: Bài 23 — Tác dụng của dòng điện (Nhiệt, Phát sáng LED, Hóa học CuSO₄)
   - LabVL8B24: Bài 24 — Cường độ dòng điện & Hiệu điện thế
   ========================================================================== */

/* --------------------------------------------------------------------------
   BÀI 22: MẠCH ĐIỆN ĐƠN GIẢN
   -------------------------------------------------------------------------- */
const LabVL8B22 = {
  s: {},
  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = { wired: false, switchOn: false, mgDone: false, run: { wired: false, lit: false } };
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
    if (d.run.lit) return { text: 'Hoàn thành! Khi nối kín mạch và đóng công tắc K, dòng điện chạy qua làm bóng đèn sáng.', from: null, to: null };
    if (!d.wired) return { text: 'Chạm vào khoảng dây đứt bên trái để nối kín dây dẫn của mạch điện.', from: { x: 250, y: 295 }, to: null };
    if (!d.switchOn) return { text: 'Chạm vào công tắc K để đóng mạch điện và xem bóng đèn sáng lên.', from: { x: 650, y: 395 }, to: null };
    return { text: 'Hoàn thành! Khi nối kín mạch và đóng công tắc K, dòng điện chạy qua làm bóng đèn sáng.', from: null, to: null };
  },
  onPointerDown(expId, p, pad, helpers) {
    const d = this.s.tn1;
    if (helpers.hitBox(p.x, p.y, 250, 295, 130 * pad, 160 * pad)) {
      d.wired = !d.wired; LabAudio.playGlassClick();
      if (d.wired) {
        d.run.wired = true;
        if (helpers.minigameEnabled && !LabMinigame.active && !d.mgDone) {
          d.mgDone = true;
          LabMinigame.open({
            mode: 'circuit_closeup',
            title: 'Nối dây dẫn vào cực (+) nguồn pin',
            subtitle: 'Chạm nút khi vạch trượt vào vùng xanh để vặn chặt chốt nối mạch điện',
            actionLabel: 'VẶN CHỐT NỐI',
            hitText: 'Đã nối dây chắc chắn vào cực (+)!',
            needed: 1,
            speed: 0.85,
            zoneWidth: 0.30,
            onDismiss: () => { d.mgDone = true; },
            onComplete: () => { d.mgDone = true; }
          });
        }
        if (d.switchOn && !d.run.lit) {
          d.run.lit = true;
          helpers.unlock('vl8_b22_circuit', 'Mạch điện kín! Dòng điện chạy từ cực dương qua đèn về cực âm.');
        } else if (!d.switchOn) {
          helpers.showToast('Đã nối xong dây dẫn! Chạm công tắc K để đóng mạch.', 'info');
        }
      } else {
        helpers.showToast('Đã ngắt dây dẫn — mạch điện hở.', 'info');
      }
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
    if (helpers.hitBox(p.x, p.y, 250, 295, 110, 140)) return { text: d.wired ? 'Chạm để tháo dây dẫn khỏi cực (+) pin' : 'Chạm để nối dây dẫn vào cực (+) của pin', x: 250, y: 260, grab: true };
    if (helpers.hitBox(p.x, p.y, 650, 395, 110, 80)) return { text: d.switchOn ? 'Công tắc K (Chạm mở)' : 'Công tắc K (Chạm đóng)', x: 650, y: 345, grab: true };
    return null;
  },
  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s.tn1;
    if (!d.wired) {
      if (ad.t < 0.65) return;
      d.wired = true; d.run.wired = true; LabAudio.playGlassClick(); return;
    }
    if (!d.switchOn) {
      if (ad.t < 1.55) return;
      d.switchOn = true; d.run.lit = true; LabAudio.playGlassClick();
      helpers.unlock('vl8_b22_circuit', 'Mạch điện kín! Bóng đèn phát sáng.');
      return;
    }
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
      ctx.fillStyle = '#f59e0b'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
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
      this.s.tn2 = { switchOn: false, reversed: false, run: { litForward: false, testedReverse: false, unlocked: false } };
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
      if (d.paperBurned) return { text: 'Hoàn thành! Dòng điện chạy qua vật dẫn làm vật nóng lên — đó là tác dụng nhiệt.', from: null, to: null };
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để dòng điện đi qua dây hợp kim Nicrom AB.', from: { x: 650, y: 400 }, to: null };
      return { text: 'Quan sát dây Nicrom nóng đỏ lên làm cháy đứt mảnh giấy...', from: null, to: null };
    }
    if (expId === 'tn2') {
      const d = this.s.tn2;
      if (d.run.litForward && d.run.testedReverse) return { text: 'Hoàn thành! Đèn LED chỉ phát sáng khi dòng điện đi theo một chiều nhất định.', from: null, to: null };
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để kiểm tra đèn LED phát sáng.', from: { x: 650, y: 400 }, to: null };
      if (!d.run.litForward) return { text: 'Chạm đèn LED D phía trên để lắp đúng chiều thuận cực.', from: { x: 500, y: 210 }, to: null };
      return { text: 'Chạm đèn LED D phía trên để đảo ngược hai cực.', from: { x: 500, y: 210 }, to: null };
    }
    const d = this.s.tn3;
    if (d.run.plated) return { text: 'Hoàn thành! Dòng điện qua CuSO₄ tách đồng (Cu) bám cực âm.', from: null, to: null };
    if (!d.switchOn) return { text: 'Chạm đóng công tắc K để dòng điện đi qua bình dung dịch CuSO₄.', from: { x: 660, y: 410 }, to: null };
    return { text: 'Quan sát đèn Đ phát sáng và lớp đồng màu đỏ dần bám lên thỏi than cực âm...', from: null, to: null };
  },
  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, 650, 400, 120 * pad, 85 * pad)) {
        d.switchOn = !d.switchOn; if (d.switchOn) d.run.closed = true; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (d.paperBurned && helpers.hitBox(p.x, p.y, 500, 275, 95 * pad, 140 * pad)) {
        d.paperBurned = false; d.paperY = 225; d.heat = 0; LabAudio.playGlassClick();
        helpers.showToast('Đã đặt mảnh giấy mới lên dây Nicrom.', 'info');
        return { consumed: true };
      }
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
        helpers.showToast(
          d.reversed
            ? (d.switchOn ? 'Đã đảo ngược cực đèn LED → đèn không sáng!' : 'Đã đảo ngược cực đèn LED — hãy đóng công tắc K để thử!')
            : (d.switchOn ? 'Đã lắp đúng chiều đèn LED → đèn phát sáng!' : 'Đã lắp đúng chiều đèn LED — hãy đóng công tắc K để thử!'),
          'info'
        );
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
    if (expId === 'tn1' && d.paperBurned && helpers.hitBox(p.x, p.y, 500, 275, 90, 130)) return { text: 'Chạm đặt mảnh giấy mới để thử lại', x: 500, y: 215, grab: true };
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
      if (d.run.litForward && d.run.testedReverse && !d.run.unlocked) {
        d.run.unlocked = true;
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
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Dây hợp kim Nicrom AB', 500, 194);

      // Paper strip
      ctx.fillStyle = d.paperBurned ? '#44403c' : '#fef3c7';
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.5;
      if (!d.paperBurned) {
        roundRect(ctx, 486, 212, 28, 44, 3, true, true);
      } else {
        roundRect(ctx, 482, d.paperY, 14, 22, 2, true, false);
        roundRect(ctx, 504, d.paperY + 6, 14, 22, 2, true, false);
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
        ctx.fillStyle = 'rgba(52, 211, 153, 0.22)';
        ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(52, 211, 153, 0.44)';
        ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill();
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
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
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
      roundRect(ctx, -84, -22, 168, 92, [4, 4, 16, 16], true, false);
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.68)' : 'rgba(51,65,85,0.58)'; ctx.lineWidth = 2.4;
      roundRect(ctx, -86, -46, 172, 118, [4, 4, 18, 18], false, true);

      // Left carbon rod (+)
      ctx.fillStyle = '#334155'; ctx.fillRect(-62, -48, 14, 96);
      // Right carbon rod (-) with red copper plating
      ctx.fillStyle = '#334155'; ctx.fillRect(48, -48, 14, 96);
      if (d.plateT > 0.02) {
        ctx.fillStyle = `rgba(217, 70, 39, ${d.plateT * 0.92})`;
        ctx.fillRect(46, -16, 18, 66);
      }
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = `700 12.5px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Bình dung dịch CuSO₄', 0, 92);
      ctx.fillStyle = '#d97706'; ctx.font = `700 11.5px ${FONT}`;
      if (d.plateT > 0.35) ctx.fillText('Lớp đồng đỏ bám cực (–)', 0, -64);
      ctx.restore();

      drawPhysBulb(ctx, 235, 305, d.switchOn ? 0.85 : 0, 'Đèn Đ', isDark, 'left');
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
      this.s.tn1 = { switchOn: false, slider: 0.4, snappedDetent: null, _lastTapX: null, run: { closed: false, varied: false, unlocked: false } };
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
      if (d.run.closed && d.run.varied) return { text: 'Hoàn thành! Cường độ dòng điện I càng lớn thì đèn sáng càng mạnh và số chỉ ampe kế càng lớn.', from: null, to: null };
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để dòng điện chạy qua bóng đèn và ampe kế.', from: { x: 685, y: 405 }, to: null };
      return { text: 'Kéo con chạy biến trở sang trái hoặc phải để thay đổi cường độ dòng điện I.', from: { x: 500, y: 195 }, to: { x: 580, y: 195 }, allowRadius: 150 };
    }
    const d = this.s.tn2;
    if (d.run.allTested) return { text: 'Hoàn thành! Hiệu điện thế đặt vào hai đầu bóng đèn càng lớn thì dòng điện càng lớn và đèn càng sáng.', from: null, to: null };
    if (!d.switchOn) return { text: 'Chạm đóng công tắc K để đo hiệu điện thế và cường độ dòng điện.', from: { x: 685, y: 405 }, to: null };
    return { text: 'Chạm vào bộ nguồn pin (1,5 V / 3,0 V / 4,5 V) để thay đổi hiệu điện thế nguồn.', from: { x: 350, y: 405 }, to: null };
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
      d._lastTapX = p.x;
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
      const raw = Math.max(0, Math.min(1, (nx - 400) / 200));
      const detents = [0, 0.25, 0.5, 0.75, 1.0];
      let snapped = null;
      for (const dtVal of detents) {
        if (Math.abs(raw - dtVal) <= 0.045) { snapped = dtVal; break; }
      }
      const prevDetent = d.snappedDetent;
      d.slider = raw;
      d.snappedDetent = snapped;
      if (snapped !== null && prevDetent !== snapped) LabAudio.playGlassClick();
      if (d.switchOn && Math.abs(d.slider - 0.4) > 0.22) d.run.varied = true;
    }
  },
  onPointerUp(target, moved) {
    if (target === 'vl8_b24_slider') {
      const d = this.s.tn1;
      if (moved) {
        if (d.snappedDetent !== null) d.slider = d.snappedDetent;
      } else {
        const tapVal = Number.isFinite(d._lastTapX) ? Math.max(0, Math.min(1, (d._lastTapX - 400) / 200)) : 0.85;
        d.slider = Math.abs(tapVal - d.slider) < 0.08 ? (d.slider < 0.5 ? 0.88 : 0.12) : tapVal;
        if (d.switchOn && Math.abs(d.slider - 0.4) > 0.22) d.run.varied = true;
        LabAudio.playGlassClick();
      }
    }
  },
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
      if (d.run.closed && d.run.varied && !d.run.unlocked) {
        d.run.unlocked = true;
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

      // Rheostat with 25% detent notches
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      roundRect(ctx, 400, 183, 200, 24, 6, true, false);
      for (const dtVal of [0, 0.25, 0.5, 0.75, 1.0]) {
        const dx = 400 + dtVal * 200;
        ctx.fillStyle = d.snappedDetent === dtVal ? '#10b981' : (isDark ? '#94a3b8' : '#64748b');
        ctx.beginPath(); ctx.arc(dx, 195, d.snappedDetent === dtVal ? 4.2 : 2.6, 0, Math.PI * 2); ctx.fill();
      }
      const kx = 400 + d.slider * 200;
      ctx.fillStyle = d.snappedDetent !== null ? '#10b981' : '#0ea5e9';
      roundRect(ctx, kx - 14, 168, 28, 54, 8, true, false);
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = `700 12.5px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.snappedDetent !== null ? `Biến trở (${Math.round(d.snappedDetent * 100)}%)` : 'Biến trở (Kéo con chạy)', 500, 154);

      drawPhysBulb(ctx, 220, 300, bright, 'Bóng đèn pin', isDark, 'left');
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
      ctx.moveTo(220, 405); ctx.lineTo(220, 225); ctx.lineTo(472, 225);
      ctx.moveTo(528, 225); ctx.lineTo(780, 225); ctx.lineTo(780, 405); ctx.lineTo(713, 405);
      ctx.moveTo(657, 405); ctx.lineTo(395, 405); ctx.moveTo(305, 405); ctx.lineTo(220, 405);
      // Voltmeter parallel branches around bulb
      ctx.moveTo(420, 225); ctx.lineTo(420, 145); ctx.lineTo(580, 145); ctx.lineTo(580, 225);
      ctx.stroke();

      drawPhysBulb(ctx, 500, 222, bright, '', isDark);
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b'; ctx.font = `700 12.5px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Bóng đèn pin', 500, 272);
      drawPhysMeter(ctx, 500, 145, 'V', `${u.toFixed(1)} V`, '#8b5cf6', isDark);
      drawPhysMeter(ctx, 780, 310, 'A', `${cur.toFixed(2)} A`, '#0ea5e9', isDark);
      drawPhysBattery(ctx, 350, 405, `Pin ${volts.toFixed(1)} V`, isDark);
      drawPhysSwitch(ctx, 685, 405, d.switchOn, null, isDark);
    }
    ctx.restore();
  }
};
