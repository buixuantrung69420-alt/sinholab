/* ==========================================================================
   AR LAB — Khối 7: Khoa học tự nhiên 7 (Kết nối tri thức với cuộc sống)
   3 thí nghiệm tiêu biểu:
   - k7_ion     (tn1): So sánh tính dẫn điện của Hợp chất Ion (NaCl) & Cộng hóa trị (Đường)
   - k7_namcham (tn1): Từ tính — Dùng nam châm tách bột Sắt (Fe) khỏi Lưu huỳnh (S)
   - k7_hohap   (tn1): Hô hấp tế bào — Hạt nảy mầm thải khí CO₂ làm đục nước vôi trong
   ========================================================================== */

function _drawK7PowderDish(ctx, cx, cy, yellowAmt, feAmt, label, ok, isDark) {
  drawContactShadow(ctx, cx, 422, 58, 9, false);
  ctx.save();
  ctx.fillStyle = isDark ? '#334155' : '#ffffff';
  ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(cx, cy + 12, 56, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  if (yellowAmt > 0) {
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.ellipse(cx, cy + 11, 38, 9, 0, 0, Math.PI * 2); ctx.fill();
  }
  if (feAmt > 0.05) {
    ctx.fillStyle = '#334155';
    const count = Math.round(26 * feAmt);
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const dx = ((i * 29) % 64) - 32;
      const dy = ((i * 17) % 12) - 5;
      ctx.moveTo(cx + dx + 2.2, cy + 10 + dy);
      ctx.arc(cx + dx, cy + 10 + dy, 2.2, 0, Math.PI * 2);
    }
    ctx.fill();
  }
  ctx.restore();
  drawReadoutPill(ctx, cx, 448, label, ok ? 'success' : 'normal', isDark, 150);
}

function _drawK7Beaker(ctx, cup, color, ions, isDark) {
  drawContactShadow(ctx, cup.x, 422, 52, 9, false);
  ctx.save();
  roundRectPath(ctx, cup.x - 46, 305, 92, 115, 10);
  ctx.fillStyle = isDark ? 'rgba(203,213,225,0.08)' : 'rgba(255,255,255,0.55)';
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = color;
  ctx.fillRect(cup.x - 46, 342, 92, 80);
  ctx.restore();
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.7)' : 'rgba(71,85,105,0.68)';
  ctx.lineWidth = 2.2;
  roundRectPath(ctx, cup.x - 46, 305, 92, 115, 10);
  ctx.stroke();

  if (ions) {
    ctx.font = `800 10px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.fillText('Na⁺   Cl⁻', cup.x, 375);
    ctx.fillText('Cl⁻   Na⁺', cup.x, 396);
  } else {
    ctx.font = `700 10px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.fillText('C₁₂H₂₂O₁₁', cup.x, 386);
  }
  ctx.restore();
  drawReadoutPill(ctx, cup.x, 448, cup.label, 'normal', isDark, 150);
}

const LabK7 = {
  s: {},

  init(expId) {
    const only = expId ? (typeof app !== 'undefined' ? app.activeLessonId : null) : null;
    // 1. Bài 6: Liên kết ion vs cộng hóa trị (Thử độ dẫn điện bằng đầu đo đèn LED)
    if (!only || only === 'k7_ion') this.s.k7_ion = {
      cupSugar: { x: 280, y: 365, label: 'Cốc 1: Nước đường' },
      cupSalt:  { x: 520, y: 365, label: 'Cốc 2: Nước muối NaCl' },
      probe:    { x: 780, y: 290, hx: 780, hy: 290, ledOn: false },
      run: { testedSugar: false, testedSalt: false, unlocked: false }
    };

    // 2. Bài 18: Dùng nam châm tách bột sắt Fe khỏi bột lưu huỳnh S
    if (!only || only === 'k7_namcham') this.s.k7_namcham = {
      mixDish:   { x: 320, y: 396, feLeft: 1.0 },
      cleanDish: { x: 690, y: 396, feCollected: 0 },
      magnet:    { x: 505, y: 250, hx: 505, hy: 250, holdingFe: 0 },
      run: { attracted: false, separated: false }
    };

    // 3. Bài 25: Hạt đậu nảy mầm hô hấp sinh CO₂ làm đục nước vôi trong Ca(OH)₂
    if (!only || only === 'k7_hohap') this.s.k7_hohap = {
      seedFlask: { x: 275, y: 335, valveOpen: false },
      tube: {
        x: 565, y: 338, hx: 565, hy: 338,
        ml: 0, targetMl: 3.0, targetTag: '3 mL', pxPerMl: 30,
        turbid: 0, cloudColor: 'white', done: false
      },
      lime: { x: 800, y: 362, hx: 800, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 800, capY: 280 },
      spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
      mgDone: false,
      run: { limePoured: false, valveOpened: false, turbidDone: false }
    };
  },

  _key() {
    return app.activeLessonId || 'k7_ion';
  },

  getChecklist() {
    const lid = this._key();
    if (lid === 'k7_namcham') {
      const r = this.s.k7_namcham.run;
      return [
        { label: 'Kéo thanh nam châm lại sát đĩa hỗn hợp bột Sắt (Fe) + Lưu huỳnh (S)', done: !!r.attracted },
        { label: 'Đưa nam châm đang hút sắt sang đĩa thu bên phải và chạm nhẹ để thả sắt', done: !!r.separated }
      ];
    }
    if (lid === 'k7_hohap') {
      const r = this.s.k7_hohap.run;
      return [
        { label: 'Mở nắp & rót 3 mL nước vôi trong Ca(OH)₂ vào ống nghiệm', done: !!r.limePoured },
        { label: 'Chạm mở khóa van bình hạt đậu nảy mầm để dẫn khí hô hấp sang ống', done: !!r.valveOpened },
        { label: 'Quan sát nước vôi trong vẩn đục trắng (hạt hô hấp thải khí CO₂)', done: !!r.turbidDone }
      ];
    }
    const r = this.s.k7_ion.run;
    return [
      { label: 'Kéo đầu đo điện nhúng vào Cốc 1 (Nước đường) → đèn LED không sáng', done: !!r.testedSugar },
      { label: 'Kéo đầu đo điện nhúng vào Cốc 2 (Nước muối NaCl) → đèn LED sáng rực', done: !!r.testedSalt }
    ];
  },

  isCompleted(expId, unlocked, lessonIdOverride) {
    const lid = lessonIdOverride || this._key();
    if (lid === 'k7_namcham') return !!unlocked.k7_magnetFe;
    if (lid === 'k7_hohap') return !!unlocked.k7_seedCo2;
    return !!unlocked.k7_ionicLed;
  },

  getNextStep() {
    const lid = this._key();
    if (lid === 'k7_namcham') {
      const d = this.s.k7_namcham, r = d.run;
      if (!r.attracted) return { text: 'Kéo thanh nam châm bọc nilon lại sát đĩa hỗn hợp bột Sắt + Lưu huỳnh bên trái.', from: { x: d.magnet.x, y: d.magnet.y }, to: { x: d.mixDish.x, y: d.mixDish.y - 35 } };
      if (!r.separated) return { text: 'Kéo nam châm hút bột Sắt (Fe) sang đĩa bên phải rồi thả tay.', from: { x: d.magnet.x, y: d.magnet.y }, to: { x: d.cleanDish.x, y: d.cleanDish.y - 40 } };
      return { text: 'Hoàn thành! Nam châm hút sạch bột sắt, để lại lưu huỳnh vàng.', from: null, to: null };
    }
    if (lid === 'k7_hohap') {
      const d = this.s.k7_hohap, r = d.run;
      if (!d.lime.capOpen && d.tube.ml < 2.6) return { text: 'Chạm nắp lọ nước vôi trong Ca(OH)₂ để mở.', from: { x: d.lime.capX, y: d.lime.capY }, to: null };
      if (d.tube.ml < 2.6) return { text: `Kéo lọ nước vôi trong rót 3,0 mL vào ống (${d.tube.ml.toFixed(1)}/3,0 mL).`, from: { x: d.lime.x, y: d.lime.y }, to: { x: d.tube.x - 42, y: d.tube.y - 135 } };
      if (!d.seedFlask.valveOpen) return { text: 'Chạm khóa van đỏ trên bình hạt nảy mầm để mở khí.', from: { x: 405, y: 215 }, to: null };
      if (!r.turbidDone) return { text: 'Khí đang sục vào nước vôi trong... Quan sát vẩn đục trắng!', from: null, to: null };
      return { text: 'Hoàn thành! Hạt nảy mầm thải CO₂ làm đục nước vôi trong.', from: null, to: null };
    }
    const d = this.s.k7_ion, r = d.run;
    if (!r.testedSugar) return { text: 'Kéo đầu đo điện nhúng vào Cốc 1 (Nước đường).', from: { x: d.probe.x, y: d.probe.y }, to: { x: d.cupSugar.x, y: d.cupSugar.y - 50 } };
    if (!r.testedSalt) return { text: 'Nước đường không dẫn điện! Kéo đầu đo sang Cốc 2 (NaCl).', from: { x: d.probe.x, y: d.probe.y }, to: { x: d.cupSalt.x, y: d.cupSalt.y - 50 } };
    return { text: 'Hoàn thành! Dung dịch ion (NaCl) dẫn điện làm đèn LED sáng.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._key();
    if (lid === 'k7_namcham') {
      const m = this.s.k7_namcham.magnet;
      if (helpers.hitBox(p.x, p.y, m.x, m.y, 130 * pad, 64 * pad)) return { target: 'k7_magnet', obj: m };
      return null;
    }
    if (lid === 'k7_hohap') {
      const d = this.s.k7_hohap;
      if (helpers.hitBox(p.x, p.y, d.lime.capX, d.lime.capY, 50 * pad, 38 * pad)) {
        d.lime.capOpen = !d.lime.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, 405, 215, 56 * pad, 44 * pad)) {
        if (d.tube.ml < 2.6) {
          helpers.showToast('Hãy rót đủ 3 mL nước vôi trong vào ống nghiệm trước khi mở khóa!', 'warn');
          return { consumed: true };
        }
        d.seedFlask.valveOpen = !d.seedFlask.valveOpen;
        if (d.seedFlask.valveOpen) d.run.valveOpened = true;
        LabAudio.playGlassClick();
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.lime.x, d.lime.y, 82 * pad, 155 * pad)) return { target: 'k7_lime', obj: d.lime };
      return null;
    }
    const pr = this.s.k7_ion.probe;
    if (helpers.hitBox(p.x, p.y, pr.x, pr.y, 110 * pad, 145 * pad)) return { target: 'k7_probe', obj: pr };
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'k7_probe') { this.s.k7_ion.probe.x = nx; this.s.k7_ion.probe.y = ny; }
    else if (target === 'k7_magnet') { this.s.k7_namcham.magnet.x = nx; this.s.k7_namcham.magnet.y = ny; }
    else if (target === 'k7_lime') { this.s.k7_hohap.lime.x = nx; this.s.k7_hohap.lime.y = ny; }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'k7_magnet') {
      const d = this.s.k7_namcham, m = d.magnet;
      if (d.run.attracted && m.holdingFe >= 0.9 && Math.hypot(m.x - d.cleanDish.x, m.y - (d.cleanDish.y - 42)) < 90) {
        d.cleanDish.feCollected = m.holdingFe;
        m.holdingFe = 0;
        d.run.separated = true;
        LabAudio.playMetalClink();
        helpers.unlockDiscovery('k7_magnetFe', 'Đã dùng nam châm tách riêng hoàn toàn bột Sắt (Fe) ra khỏi Lưu huỳnh (S)!');
      }
    }
  },

  onHover(expId, p, helpers) {
    const lid = this._key();
    if (lid === 'k7_namcham') {
      const m = this.s.k7_namcham.magnet;
      if (helpers.hitBox(p.x, p.y, m.x, m.y, 124, 58)) return { text: 'Thanh nam châm bọc nilon (Kéo để hút/thả sắt)', x: m.x, y: m.y - 40, grab: true };
      return null;
    }
    if (lid === 'k7_hohap') {
      const d = this.s.k7_hohap;
      if (helpers.hitBox(p.x, p.y, 405, 215, 52, 40)) return { text: d.seedFlask.valveOpen ? 'Khóa van dẫn khí hô hấp (Chạm khóa)' : 'Khóa van dẫn khí hô hấp (Chạm mở)', x: 405, y: 185, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lime.capX, d.lime.capY, 44, 34)) return { text: d.lime.capOpen ? 'Nắp lọ Ca(OH)₂ (Chạm đậy)' : 'Nắp lọ Ca(OH)₂ (Chạm mở)', x: d.lime.capX, y: d.lime.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lime.x, d.lime.y, 78, 150)) return { text: 'Nước vôi trong Ca(OH)₂', x: d.lime.x, y: d.lime.y - 92, grab: true };
      return null;
    }
    const pr = this.s.k7_ion.probe;
    if (helpers.hitBox(p.x, p.y, pr.x, pr.y, 105, 138)) return { text: 'Đầu đo độ dẫn điện gắn đèn LED', x: pr.x, y: pr.y - 80, grab: true };
    return null;
  },

  updateAutoDemo(expId, autoDemo, dt, helpers) {
    const lid = this._key();
    if (lid === 'k7_namcham') {
      const d = this.s.k7_namcham, r = d.run;
      if (!r.attracted) {
        d.magnet.x = damp(d.magnet.x, d.mixDish.x, 4.5, dt);
        d.magnet.y = damp(d.magnet.y, d.mixDish.y - 32, 4.5, dt);
        return;
      }
      if (!r.separated) {
        d.magnet.x = damp(d.magnet.x, d.cleanDish.x, 4.5, dt);
        d.magnet.y = damp(d.magnet.y, d.cleanDish.y - 38, 4.5, dt);
        if (Math.hypot(d.magnet.x - d.cleanDish.x, d.magnet.y - (d.cleanDish.y - 38)) < 16) {
          d.cleanDish.feCollected = d.magnet.holdingFe;
          d.magnet.holdingFe = 0;
          r.separated = true;
          LabAudio.playMetalClink();
          helpers.unlockDiscovery('k7_magnetFe', 'Đã dùng nam châm tách riêng hoàn toàn bột Sắt (Fe) ra khỏi Lưu huỳnh (S)!');
        }
        return;
      }
      d.magnet.x = damp(d.magnet.x, d.magnet.hx, 5.5, dt);
      d.magnet.y = damp(d.magnet.y, d.magnet.hy, 5.5, dt);
      if (Math.hypot(d.magnet.x - d.magnet.hx, d.magnet.y - d.magnet.hy) < 14) {
        helpers.stopAutoDemo();
      }
      return;
    }
    if (lid === 'k7_hohap') {
      const d = this.s.k7_hohap, r = d.run;
      if (!d.lime.capOpen && d.tube.ml < 2.7) { d.lime.capOpen = true; LabAudio.playGlassClick(); return; }
      if (d.tube.ml < 2.8) {
        d.lime.x = damp(d.lime.x, d.tube.x - 42, 4.5, dt);
        d.lime.y = damp(d.lime.y, d.tube.y - 135, 4.5, dt);
        return;
      }
      if (d.lime.capOpen) d.lime.capOpen = false;
      d.lime.x = damp(d.lime.x, d.lime.hx, 5.5, dt);
      d.lime.y = damp(d.lime.y, d.lime.hy, 5.5, dt);
      if (!d.seedFlask.valveOpen) {
        d.seedFlask.valveOpen = true;
        r.valveOpened = true;
        LabAudio.playGlassClick();
        return;
      }
      if (r.turbidDone) helpers.stopAutoDemo();
      return;
    }
    const d = this.s.k7_ion, r = d.run;
    if (!r.testedSugar) {
      d.probe.x = damp(d.probe.x, d.cupSugar.x, 4.5, dt);
      d.probe.y = damp(d.probe.y, d.cupSugar.y - 52, 4.5, dt);
      return;
    }
    if (!r.testedSalt) {
      d.probe.x = damp(d.probe.x, d.cupSalt.x, 4.5, dt);
      d.probe.y = damp(d.probe.y, d.cupSalt.y - 52, 4.5, dt);
      return;
    }
    helpers.stopAutoDemo();
  },

  update(expId, dt, dragTarget, isAutoDemo, helpers) {
    const lid = this._key();

    if (lid === 'k7_namcham') {
      const d = this.s.k7_namcham, m = d.magnet, r = d.run;
      if (dragTarget !== 'k7_magnet' && !isAutoDemo) {
        m.x = damp(m.x, m.hx, 5.5, dt);
        m.y = damp(m.y, m.hy, 5.5, dt);
      }
      if (d.mixDish.feLeft > 0.05 && Math.hypot(m.x - d.mixDish.x, m.y - (d.mixDish.y - 34)) < 68) {
        const take = Math.min(d.mixDish.feLeft, dt * 1.4);
        d.mixDish.feLeft -= take;
        m.holdingFe = Math.min(1, m.holdingFe + take);
        if (d.mixDish.feLeft <= 0.06 && !r.attracted) {
          d.mixDish.feLeft = 0;
          m.holdingFe = 1;
          r.attracted = true;
          LabAudio.playMetalClink();
          helpers.showToast('Nam châm đã hút sạch mạt sắt (Fe), để lại bột lưu huỳnh (S) màu vàng!', 'info');
        }
      }
      return;
    }

    if (lid === 'k7_hohap') {
      const d = this.s.k7_hohap, li = d.lime, tu = d.tube, r = d.run;
      if (li.capOpen) { li.capX = damp(li.capX, li.hx + 52, 8, dt); li.capY = damp(li.capY, 412, 8, dt); }
      else { li.capX = li.x; li.capY = li.y - 82; }

      if (dragTarget !== 'k7_lime' && !isAutoDemo) { li.x = damp(li.x, li.hx, 5.5, dt); li.y = damp(li.y, li.hy, 5.5, dt); }

      const overTube = Math.abs(li.x - tu.x) < 92 && li.y < tu.y - 76 && li.y > 70;
      if (overTube && li.capOpen && !isAutoDemo && helpers.minigameEnabled && dragTarget === 'k7_lime' && !LabMinigame.active && !d.mgDone && tu.ml < 2.6) {
        helpers.cancelDrag();
        li.x = li.hx; li.y = li.hy; li.angle = 0; li.pouring = false;
        LabMinigame.open({
          mode: 'measure_closeup',
          title: 'Đong 3,0 mL nước vôi trong Ca(OH)₂',
          subtitle: 'Góc nhìn cận cảnh · Canh vạch vào vùng xanh lá để rót chuẩn 3,0 mL',
          actionLabel: 'RÓT Ca(OH)₂',
          hitText: 'Chuẩn! Đã rót thêm 1,5 mL nước vôi trong.',
          needed: 2,
          speed: 0.88,
          zoneWidth: 0.30,
          onHit: () => {
            tu.ml = Math.min(3.0, tu.ml + 1.5);
            LabAudio.playDrop();
            if (tu.ml >= 2.6 && !r.limePoured) {
              r.limePoured = true;
              helpers.showToast('Đã rót đủ 3 mL nước vôi trong!', 'info');
            }
          },
          onComplete: () => { d.mgDone = true; },
          onDismiss: () => { d.mgDone = true; }
        });
        return;
      }
      const pouring = helpers.updateBottlePour({
        bottle: li, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 30),
        overTarget: overTube, isDragging: dragTarget === 'k7_lime', isFull: tu.ml >= 3.4,
        spill: d.spill, dt,
        spillTitle: 'Đổ nước vôi trong ra mặt bàn!',
        spillDesc: 'Nước vôi trong Ca(OH)₂ có tính kiềm — hãy nhấc chai lên cao qua miệng ống nghiệm rồi mới đưa vào rót!',
        onPour: () => {
          tu.ml = Math.min(3.4, tu.ml + dt * 1.65);
          if (tu.ml >= 2.6 && !r.limePoured) {
            r.limePoured = true;
            helpers.showToast('Đã rót đủ 3 mL nước vôi trong!', 'info');
          }
        }
      });
      LabAudio.setPour(pouring);

      if (d.seedFlask.valveOpen && tu.ml >= 2.6 && !r.turbidDone) {
        LabAudio.setFizz(true, false);
        tu.turbid = Math.min(1, tu.turbid + dt * 0.38);
        if (Math.random() < 0.45) {
          const surfaceY = Math.max(tu.y - 90, tu.y + 86 - tu.ml * 30);
          helpers.spawn({ type: 'bubble', x: tu.x + (Math.random() - 0.5) * 14, y: 394, vx: (Math.random() - 0.5) * 10, vy: -42 - Math.random() * 20, surfaceY, size: 2.3, life: 0.7, decay: 1.0 });
        }
        if (tu.turbid >= 0.92) {
          r.turbidDone = true;
          tu.done = true;
          LabAudio.setFizz(false);
          helpers.unlockDiscovery('k7_seedCo2', 'Khí CO₂ do hạt nảy mầm hô hấp thải ra làm vẩn đục trắng nước vôi trong!');
        }
      } else {
        LabAudio.setFizz(false);
      }

      tu.cloudiness = tu.turbid * 0.92;
      tu.liquidTop = `rgba(${Math.round(226 + tu.turbid * 29)},${Math.round(242 + tu.turbid * 13)},255,${(0.55 + tu.turbid * 0.38).toFixed(2)})`;
      tu.liquidBot = `rgba(255,255,255,${(0.42 + tu.turbid * 0.52).toFixed(2)})`;
      tu.volumeLabel = tu.done ? 'Vẩn đục trắng CaCO₃' : `Ca(OH)₂ (${fmtMl(tu.ml)} / 3,0 mL)`;
      tu.volumeMode = tu.done ? 'success' : (r.limePoured ? 'success' : 'normal');
      return;
    }

    // k7_ion: Conductivity probe in Sugar vs Salt beaker
    const d = this.s.k7_ion, pr = d.probe, r = d.run;
    const inSugar = Math.abs(pr.x - d.cupSugar.x) < 46 && pr.y > 282 && pr.y < 395;
    const inSalt  = Math.abs(pr.x - d.cupSalt.x) < 46 && pr.y > 282 && pr.y < 395;

    if (dragTarget !== 'k7_probe' && !isAutoDemo) {
      if (inSugar) { pr.x = damp(pr.x, d.cupSugar.x, 7, dt); pr.y = damp(pr.y, d.cupSugar.y - 52, 7, dt); }
      else if (inSalt) { pr.x = damp(pr.x, d.cupSalt.x, 7, dt); pr.y = damp(pr.y, d.cupSalt.y - 52, 7, dt); }
      else { pr.x = damp(pr.x, pr.hx, 5.5, dt); pr.y = damp(pr.y, pr.hy, 5.5, dt); }
    }

    if (inSugar) {
      pr.ledOn = false;
      pr._saltDwell = 0;
      if (!r.testedSugar) {
        pr._sugarDwell = (pr._sugarDwell || 0) + dt;
        if (pr._sugarDwell >= 0.65) {
          r.testedSugar = true;
          LabAudio.playGlassClick();
          helpers.showToast('Nước đường (liên kết cộng hóa trị): Không có ion tự do → Đèn không sáng!', 'info');
        }
      }
    } else if (inSalt) {
      pr.ledOn = true;
      pr._sugarDwell = 0;
      if (!r.testedSalt) {
        pr._saltDwell = (pr._saltDwell || 0) + dt;
        if (pr._saltDwell >= 0.65) {
          r.testedSalt = true;
          LabAudio.playQuizChime(true);
          if (!r.testedSugar) {
            helpers.showToast('Nước muối NaCl dẫn điện làm đèn LED sáng! Hãy thử tiếp Cốc 1 (Nước đường) để so sánh.', 'info');
          }
        }
      }
    } else {
      pr.ledOn = false;
      pr._sugarDwell = 0;
      pr._saltDwell = 0;
    }

    if (r.testedSugar && r.testedSalt && !r.unlocked) {
      r.unlocked = true;
      helpers.unlockDiscovery('k7_ionicLed', 'Dung dịch NaCl (hợp chất ion) chứa ion Na⁺, Cl⁻ tự do nên dẫn điện làm đèn LED sáng rực!');
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._key();

    if (lid === 'k7_namcham') {
      const d = this.s.k7_namcham, m = d.magnet;
      _drawK7PowderDish(ctx, d.mixDish.x, d.mixDish.y, 1, d.mixDish.feLeft, d.mixDish.feLeft <= 0.05 ? 'Còn lại: Bột Lưu huỳnh (S)' : 'Hỗn hợp bột Fe + S', d.mixDish.feLeft <= 0.05, isDark);
      _drawK7PowderDish(ctx, d.cleanDish.x, d.cleanDish.y, 0, d.cleanDish.feCollected, d.cleanDish.feCollected > 0.5 ? 'Đã thu: Bột Sắt (Fe)' : 'Đĩa thu bột Sắt (Fe)', d.cleanDish.feCollected > 0.5, isDark);

      // Bar magnet (N red / S blue)
      if (dragTarget === 'k7_magnet') drawActiveHalo(ctx, m.x, m.y, 58);
      ctx.save();
      ctx.translate(m.x, m.y);
      roundRectPath(ctx, -54, -15, 54, 30, 5);
      ctx.fillStyle = '#ef4444'; ctx.fill();
      roundRectPath(ctx, 0, -15, 54, 30, 5);
      ctx.fillStyle = '#2563eb'; ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = `800 14px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText('N', -27, 5);
      ctx.fillText('S', 27, 5);
      if (m.holdingFe > 0.05) {
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        for (let i = -8; i <= 8; i++) {
          const fx = i * 5.5, fy = 19 + (Math.abs(i) % 3) * 2.5;
          ctx.moveTo(fx + 2.6, fy);
          ctx.arc(fx, fy, 2.6, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (lid === 'k7_hohap') {
      const d = this.s.k7_hohap, sf = d.seedFlask, tu = d.tube, li = d.lime;
      // Germinating seeds bottle
      drawContactShadow(ctx, sf.x, 422, 54, 9, false);
      ctx.save();
      roundRectPath(ctx, sf.x - 48, 250, 96, 170, 18);
      ctx.fillStyle = isDark ? 'rgba(203,213,225,0.1)' : 'rgba(255,255,255,0.6)';
      ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.7)' : 'rgba(71,85,105,0.7)';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Sprouting bean seeds at bottom
      for (let i = 0; i < 11; i++) {
        const sx = sf.x - 32 + (i % 4) * 21 + (i > 7 ? 8 : 0);
        const sy = 398 - Math.floor(i / 4) * 14;
        ctx.fillStyle = '#a16207';
        ctx.beginPath(); ctx.ellipse(sx, sy, 7.5, 5, 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sx + 4, sy - 2); ctx.quadraticCurveTo(sx + 9, sy - 10, sx + 5, sy - 14); ctx.stroke();
      }

      // Stopper + delivery tube + valve at (405, 215)
      ctx.fillStyle = '#334155';
      roundRect(ctx, sf.x - 18, 238, 36, 16, 4, true, false);
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.82)' : 'rgba(51,65,85,0.82)';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(sf.x, 240); ctx.lineTo(sf.x, 215); ctx.lineTo(tu.x, 215); ctx.lineTo(tu.x, 388);
      ctx.stroke();

      // Valve handle
      ctx.fillStyle = sf.valveOpen ? '#10b981' : '#ef4444';
      roundRect(ctx, 405 - 14, 215 - 8, 28, 16, 5, true, false);
      ctx.fillStyle = '#ffffff';
      ctx.font = `800 9px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText(sf.valveOpen ? 'MỞ' : 'KHÓA', 405, 218);
      ctx.restore();
      drawReadoutPill(ctx, sf.x, 448, 'Bình hạt đậu nảy mầm', 'normal', isDark, 145);

      drawTestTubeInRack(ctx, tu, isDark, true);

      drawBenchSpill(ctx, d.spill);
      if (dragTarget === 'k7_lime') drawActiveHalo(ctx, li.x, li.y, 50);
      drawBottlePourEffects(ctx, li, nowMs);
      drawReagentBottle(ctx, li, { labelMain: 'NƯỚC VÔI TRONG', formula: 'Ca(OH)₂', subNote: 'Nhận biết CO₂', accent: '#0284c7', liquidColor: 'rgba(224,242,254,0.72)', liquidDeep: 'rgba(186,230,253,0.48)', capColor1: '#0369a1', capColor2: '#38bdf8', capColor3: '#0c4a6e' }, isDark);
      return;
    }

    // k7_ion: Sugar beaker vs Salt beaker + LED conductivity probe
    const d = this.s.k7_ion, pr = d.probe;
    _drawK7Beaker(ctx, d.cupSugar, 'rgba(224,242,254,0.52)', false, isDark);
    _drawK7Beaker(ctx, d.cupSalt,  'rgba(186,230,253,0.62)', true, isDark);

    // Conductivity tester with LED bulb + 2 electrodes
    if (dragTarget === 'k7_probe') drawActiveHalo(ctx, pr.x, pr.y, 62);
    ctx.save();
    ctx.translate(pr.x, pr.y);
    // Electrodes
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-16, 15); ctx.lineTo(-16, 78);
    ctx.moveTo(16, 15);  ctx.lineTo(16, 78);
    ctx.stroke();
    // Housing
    roundRectPath(ctx, -34, -22, 68, 40, 10);
    ctx.fillStyle = '#1e293b'; ctx.fill();
    // LED dome
    if (pr.ledOn) {
      if (ParticleSprites.warmFlame) {
        ctx.save(); ctx.globalAlpha = 0.88;
        ctx.drawImage(ParticleSprites.warmFlame, -38, -36 - 38, 76, 76);
        ctx.restore();
      } else {
        ctx.fillStyle = 'rgba(250,204,21,0.55)';
        ctx.beginPath(); ctx.arc(0, -36, 30, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.fillStyle = pr.ledOn ? '#fde047' : '#475569';
    ctx.beginPath(); ctx.arc(0, -34, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 10px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(pr.ledOn ? 'SÁNG!' : 'TẮT', 0, 3);
    ctx.restore();
    if (pr.x > 660) drawReadoutPill(ctx, pr.x, 448, 'Đầu thử độ dẫn điện', 'normal', isDark, 135);
  }
};
