/* ==========================================================================
   SinHoLab — Bài 24: Alkene (SGK KHTN 9 KNTT · Hoạt động tr.112)
   - tn1: Điều chế khí Ethylene (C₂H₄) từ C₂H₅OH 96° + H₂SO₄ đặc & đốt cháy ở đầu ống vuốt nhọn
   - tn2: Dẫn khí Ethylene sục qua 2 mL nước Bromine (Br₂) làm mất màu da cam
   ========================================================================== */

const LabBai24 = {
  s: {},

  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = {
        lighter: { x: 110, y: 392, hx: 110, hy: 392, on: false, spark: 0 },
        lamp: { x: 205, y: 392, hx: 205, hy: 392, on: false, under: false },
        flask: { x: 375, y: 266, temp: 25, gasFlow: 0, jetBurning: false, tipX: 575, tipY: 204 },
        splint: { x: 790, y: 368, hx: 790, hy: 368, lit: false, fuel: 1.0 },
        run: { lampLit: false, heated: false, splintLit: false, jetLit: false }
      };
    }
    if (!expId || expId === 'tn2') {
      this.s.tn2 = {
        lighter: { x: 105, y: 392, hx: 105, hy: 392, on: false, spark: 0 },
        lamp: { x: 195, y: 392, hx: 195, hy: 392, on: false, under: false },
        flask: { x: 335, y: 266, temp: 25, gasFlow: 0 },
        tube: {
          x: 615, y: 338, hx: 615, hy: 338,
          ml: 0, targetMl: 2.0, targetTag: '2 mL', pxPerMl: 30,
          brColor: 1.0, decolorized: false,
          liquidTop: 'rgba(234,88,12,0.90)', liquidBot: 'rgba(234,88,12,0.83)',
          volumeLabel: 'Nước Br₂ (0,0 / 2,0 mL)', volumeMode: 'normal'
        },
        bromine: { x: 815, y: 362, hx: 815, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 815, capY: 280 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        warnedNoBr: false,
        mgDone: false,
        run: { brAdded: false, heated: false, decolorized: false }
      };
    }
  },

  getChecklist(expId) {
    if (expId === 'tn2') {
      const r = this.s.tn2.run;
      return [
        { label: 'Mở nắp & rót 2 mL nước bromine (Br₂) màu da cam vào ống nghiệm', done: !!r.brAdded },
        { label: 'Bật lửa châm đèn cồn & kéo vào dưới bình cầu sinh khí C₂H₄', done: !!r.heated },
        { label: 'Quan sát khí ethylene sục qua làm mất màu nước bromine', done: !!r.decolorized }
      ];
    }
    const r = this.s.tn1.run;
    return [
      { label: 'Bật lửa để châm đèn cồn', done: !!r.lampLit },
      { label: 'Kéo đèn cồn vào dưới bình cầu chứa cồn 96° + H₂SO₄ đặc để đun', done: !!r.heated },
      { label: 'Châm lửa que đóm bằng bật lửa', done: !!r.splintLit },
      { label: 'Đưa que đóm cháy lại đầu ống vuốt nhọn để đốt cháy khí ethylene', done: !!r.jetLit }
    ];
  },

  isCompleted(expId, unlocked) {
    if (expId === 'tn2') return !!unlocked.b24_bromine;
    return !!unlocked.b24_burn;
  },

  getNextStep(expId) {
    if (expId === 'tn2') {
      const d = this.s.tn2, r = d.run;
      if (!d.bromine.capOpen && d.tube.ml < 1.8) {
        return { text: 'Chạm vào nắp lọ nước bromine (Br₂) để mở nắp.', from: { x: d.bromine.capX, y: d.bromine.capY }, to: null };
      }
      if (d.tube.ml < 1.8) {
        return { text: `Kéo lọ nước Br₂ lên miệng ống nghiệm rót 2,0 mL (hiện có ${fmtMl(d.tube.ml)} / 2,0 mL).`, from: { x: d.bromine.x, y: d.bromine.y }, to: { x: d.tube.x - 42, y: d.tube.y - 135 } };
      }
      if (!d.lamp.on && !r.decolorized) {
        if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
        return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
      }
      if ((!r.heated || !d.lamp.under) && !r.decolorized) {
        return { text: 'Kéo đèn cồn đang cháy đặt vào dưới bình cầu để đun sinh khí ethylene (C₂H₄).', from: { x: d.lamp.x, y: d.lamp.y }, to: { x: d.flask.x, y: 392 } };
      }
      if (!r.decolorized) {
        return { text: 'Khí C₂H₄ đang sục qua ống... Quan sát nước bromine nhạt rồi mất màu!', from: null, to: null };
      }
      return { text: 'Hoàn thành! Khí C₂H₄ đã làm mất màu da cam của nước bromine.', from: null, to: null };
    }

    const d = this.s.tn1, r = d.run;
    if (!d.lamp.on && !r.jetLit) {
      if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
      return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
    }
    if ((!r.heated || d.flask.gasFlow <= 0.35) && !r.jetLit) {
      return { text: 'Kéo đèn cồn đang cháy đặt vào dưới bình cầu để đun nóng hỗn hợp C₂H₅OH + H₂SO₄ đặc.', from: { x: d.lamp.x, y: d.lamp.y }, to: { x: d.flask.x, y: 392 } };
    }
    if (!d.splint.lit && !r.jetLit) {
      if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa châm que đóm.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
      return { text: 'Kéo bật lửa đang cháy châm đầu que đóm.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.splint.x - 62, y: d.splint.y } };
    }
    if (!r.jetLit) {
      return { text: 'Kéo que đóm đang cháy lại đầu ống dẫn khí vuốt nhọn để đốt khí ethylene.', from: { x: d.splint.x - 48, y: d.splint.y - 12 }, to: { x: d.flask.tipX, y: d.flask.tipY } };
    }
    return { text: 'Hoàn thành! Ethylene cháy sáng vàng tạo CO₂ và H₂O.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (!d) return null;
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) {
      return { target: `b24_${expId}_lighter`, obj: d.lighter };
    }
    const lp = d.lamp;
    if (helpers.hitBox(p.x, p.y, lp.x, lp.y - 8, 92 * pad, 124 * pad)) {
      return { target: `b24_${expId}_lamp`, obj: lp };
    }
    if (expId === 'tn1' && helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 130 * pad, 56 * pad)) {
      return { target: 'b24_tn1_splint', obj: d.splint };
    }
    if (expId === 'tn2') {
      const br = d.bromine;
      if (helpers.hitBox(p.x, p.y, br.capX, br.capY, 50 * pad, 38 * pad)) {
        br.capOpen = !br.capOpen;
        LabAudio.playGlassClick();
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, br.x, br.y, 82 * pad, 155 * pad)) {
        return { target: 'b24_tn2_bromine', obj: br };
      }
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'b24_tn1_lamp') { this.s.tn1.lamp.x = nx; this.s.tn1.lamp.y = ny; }
    else if (target === 'b24_tn1_lighter') { this.s.tn1.lighter.x = nx; this.s.tn1.lighter.y = ny; }
    else if (target === 'b24_tn1_splint') { this.s.tn1.splint.x = nx; this.s.tn1.splint.y = ny; }
    else if (target === 'b24_tn2_lamp') { this.s.tn2.lamp.x = nx; this.s.tn2.lamp.y = ny; }
    else if (target === 'b24_tn2_lighter') { this.s.tn2.lighter.x = nx; this.s.tn2.lighter.y = ny; }
    else if (target === 'b24_tn2_bromine') { this.s.tn2.bromine.x = nx; this.s.tn2.bromine.y = ny; }
  },

  onPointerUp(target, moved, helpers) {
    if ((target === 'b24_tn1_lighter' || target === 'b24_tn2_lighter') && !moved) {
      const expId = target.includes('tn1') ? 'tn1' : 'tn2';
      const l = this.s[expId].lighter; l.on = !l.on;
      if (l.on) { l.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'b24_tn1_lamp' && !moved) {
      if (this.s.tn1.lamp.on) { this.s.tn1.lamp.on = false; LabAudio.playGlassClick(); }
      else if (helpers) helpers.showToast('Hãy bật bật lửa rồi kéo lại gần bấc đèn cồn để châm lửa!', 'info');
    } else if (target === 'b24_tn2_lamp' && !moved) {
      if (this.s.tn2.lamp.on) { this.s.tn2.lamp.on = false; LabAudio.playGlassClick(); }
      else if (helpers) helpers.showToast('Hãy bật bật lửa rồi kéo lại gần bấc đèn cồn để châm lửa!', 'info');
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s[expId];
    if (!d) return null;
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) {
      return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm lửa)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
    }
    if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y - 8, 86, 114)) {
      return { text: d.lamp.on ? 'Đèn cồn đang cháy (Kéo đun nóng)' : 'Đèn cồn (Dùng bật lửa để châm)', x: d.lamp.x, y: d.lamp.y - 70, grab: true };
    }
    if (expId === 'tn1' && helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 125, 48)) {
      return { text: d.splint.lit ? 'Que đóm đang cháy' : 'Que đóm gỗ (Châm lửa trước)', x: d.splint.x, y: d.splint.y - 34, grab: true };
    }
    if (expId === 'tn2') {
      const br = d.bromine;
      if (helpers.hitBox(p.x, p.y, br.capX, br.capY, 44, 34)) return { text: br.capOpen ? 'Chạm đậy nắp nước Br₂' : 'Nắp lọ nước Br₂', x: br.capX, y: br.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, br.x, br.y, 78, 150)) return { text: 'Nước bromine (Br₂)', x: br.x, y: br.y - 92, grab: true };
    }
    return null;
  },

  updateAutoDemo(expId, autoDemo, dt, helpers) {
    const d = this.s[expId], r = d.run;
    if (expId === 'tn1') {
      if (!d.lamp.on && !r.jetLit) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
        d.lighter.x = damp(d.lighter.x, d.lamp.x + 4, 4.6, dt);
        d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.6, dt);
        return;
      }
      if (!r.heated) {
        d.lighter.on = false;
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
        d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
        d.lamp.x = damp(d.lamp.x, d.flask.x, 4.5, dt);
        d.lamp.y = damp(d.lamp.y, 392, 4.5, dt);
        return;
      }
      if (!d.splint.lit && !r.jetLit) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
        d.lighter.x = damp(d.lighter.x, d.splint.x - 56, 4.6, dt);
        d.lighter.y = damp(d.lighter.y, d.splint.y + 40, 4.6, dt);
        return;
      }
      d.lighter.on = false;
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      if (!r.jetLit) {
        d.splint.x = damp(d.splint.x, d.flask.tipX + 52, 4.5, dt);
        d.splint.y = damp(d.splint.y, d.flask.tipY + 10, 4.5, dt);
        return;
      }
      d.splint.x = damp(d.splint.x, d.splint.hx, 5.5, dt);
      d.splint.y = damp(d.splint.y, d.splint.hy, 5.5, dt);
      d.flask.jetBurnT = (d.flask.jetBurnT || 0) + dt;
      if (d.flask.jetBurnT >= 1.2) {
        d.lamp.on = false;
        helpers.stopAutoDemo();
      }
      return;
    }

    if (!d.bromine.capOpen && d.tube.ml < 1.8) {
      d.bromine.capOpen = true; LabAudio.playGlassClick(); return;
    }
    if (d.tube.ml < 1.9) {
      d.bromine.x = damp(d.bromine.x, d.tube.x - 42, 4.5, dt);
      d.bromine.y = damp(d.bromine.y, d.tube.y - 135, 4.5, dt);
      return;
    }
    d.bromine.x = damp(d.bromine.x, d.bromine.hx, 6.0, dt);
    d.bromine.y = damp(d.bromine.y, d.bromine.hy, 6.0, dt);
    if (d.bromine.capOpen && Math.hypot(d.bromine.x - d.bromine.hx, d.bromine.y - d.bromine.hy) < 16) {
      d.bromine.capOpen = false;
    }
    if (!d.lamp.on && !r.decolorized) {
      if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
      d.lighter.x = damp(d.lighter.x, d.lamp.x + 4, 4.6, dt);
      d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.6, dt);
      return;
    }
    d.lighter.on = false;
    d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
    d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    if (!r.heated || !r.decolorized) {
      d.lamp.x = damp(d.lamp.x, d.flask.x, 4.5, dt);
      d.lamp.y = damp(d.lamp.y, 392, 4.5, dt);
      return;
    }
    d.lamp.on = false;
    helpers.stopAutoDemo();
  },

  update(expId, dt, dragTarget, isAutoDemo, helpers) {
    if (expId === 'tn1' && this.s.tn1) {
      const d = this.s.tn1, lp = d.lamp, fl = d.flask, sp = d.splint, r = d.run;
      d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lighter.on && !lp.on && Math.hypot(d.lighter.x - 4 - lp.x, (d.lighter.y - 52) - (lp.y - 42)) < 56) {
        lp.on = true; LabAudio.playIgnite();
      }
      if (d.lighter.on && !sp.lit && Math.hypot(d.lighter.x - 4 - (sp.x - 65), (d.lighter.y - 52) - sp.y) < 58) {
        sp.lit = true; r.splintLit = true; LabAudio.playIgnite();
      }
      if (dragTarget !== 'b24_tn1_lighter' && !isAutoDemo) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      const under = lp.on && Math.hypot(lp.x - fl.x, lp.y - 392) < 75;
      lp.under = under;
      if (dragTarget !== 'b24_tn1_lamp' && !isAutoDemo) {
        lp.x = damp(lp.x, under ? fl.x : lp.hx, 5.5, dt);
        lp.y = damp(lp.y, lp.hy, 5.5, dt);
      }
      if (lp.on) r.lampLit = true;
      LabAudio.setFlame(lp.on || fl.jetBurning, fl.jetBurning);

      if (under) {
        fl.temp = Math.min(175, fl.temp + dt * 58);
        if (fl.temp >= 130) {
          fl.gasFlow = Math.min(1, fl.gasFlow + dt * 0.8);
          if (!r.heated) {
            r.heated = true;
            helpers.showToast('Khí C₂H₄ đang thoát ra ở đầu ống vuốt nhọn!', 'info');
          }
        }
      } else {
        fl.temp = Math.max(25, fl.temp - dt * 18);
        if (fl.temp < 125) fl.gasFlow = Math.max(0, fl.gasFlow - dt * 0.5);
      }

      if (fl.gasFlow > 0.25 && Math.random() < 0.35) {
        helpers.spawn({
          type: 'bubble',
          x: fl.x + (Math.random() - 0.5) * 38, y: fl.y + 42,
          vx: (Math.random() - 0.5) * 10, vy: -26 - Math.random() * 16,
          surfaceY: fl.y + 20, size: 2.6, life: 0.8, decay: 1.0
        });
      }

      if (dragTarget !== 'b24_tn1_splint' && !isAutoDemo) {
        sp.x = damp(sp.x, sp.hx, 5.5, dt);
        sp.y = damp(sp.y, sp.hy, 5.5, dt);
      }
      const nearJet = sp.lit && fl.gasFlow > 0.35 && Math.hypot((sp.x - 56) - fl.tipX, (sp.y - 12) - fl.tipY) < 62;
      if (nearJet && !fl.jetBurning) {
        fl.jetBurning = true;
        r.jetLit = true;
        LabAudio.playPop();
        helpers.unlockDiscovery('b24_burn', 'Ethylene (C₂H₄) cháy với ngọn lửa sáng vàng!');
      }
      if (fl.jetBurning && fl.gasFlow <= 0.15) fl.jetBurning = false;
      return;
    }

    // TN 2: Bromine decolorization
    const d = this.s.tn2, lp = d.lamp, fl = d.flask, tu = d.tube, br = d.bromine, r = d.run;
    d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
    if (d.lighter.on && !lp.on && Math.hypot(d.lighter.x - 4 - lp.x, (d.lighter.y - 52) - (lp.y - 42)) < 56) {
      lp.on = true; LabAudio.playIgnite();
    }
    if (dragTarget !== 'b24_tn2_lighter' && !isAutoDemo) {
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    }
    if (br.capOpen) {
      br.capX = damp(br.capX, br.hx + 52, 8, dt);
      br.capY = damp(br.capY, 412, 8, dt);
    } else {
      br.capX = br.x + Math.sin(br.angle || 0) * 82;
      br.capY = br.y - Math.cos(br.angle || 0) * 82;
    }
    if (dragTarget !== 'b24_tn2_bromine' && !isAutoDemo) {
      br.x = damp(br.x, br.hx, 5.5, dt);
      br.y = damp(br.y, br.hy, 5.5, dt);
    }

    const overTube = Math.abs(br.x - tu.x) < 90 && br.y < tu.y - 76 && br.y > 70;
    if (overTube && br.capOpen && !isAutoDemo && helpers.minigameEnabled && dragTarget === 'b24_tn2_bromine' && !LabMinigame.active && !d.mgDone && tu.ml < 1.8) {
      helpers.cancelDrag();
      br.x = br.hx; br.y = br.hy; br.angle = 0; br.pouring = false;
      LabMinigame.open({
        mode: 'measure_closeup',
        title: 'Đong 2,0 mL nước Bromine (Br₂)',
        subtitle: 'Góc nhìn cận cảnh · Chạm đúng vùng xanh lá để rót đủ 2,0 mL Br₂',
        actionLabel: 'RÓT NƯỚC Br₂',
        hitText: 'Chuẩn! Đã rót đủ 2,0 mL nước Bromine.',
        needed: 2,
        speed: 0.88,
        zoneWidth: 0.30,
        onHit: () => {
          tu.ml = Math.min(2.0, tu.ml + 1.0);
          LabAudio.playDrop();
          if (tu.ml >= 1.8 && !r.brAdded) {
            r.brAdded = true;
            helpers.showToast('Đã rót đủ 2 mL nước bromine!', 'info');
          }
        },
        onComplete: () => { d.mgDone = true; },
        onDismiss: () => { d.mgDone = true; }
      });
      return;
    }
    const pouring = helpers.updateBottlePour({
      bottle: br, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 30),
      overTarget: overTube, isDragging: dragTarget === 'b24_tn2_bromine', isFull: tu.ml >= 2.5,
      spill: d.spill, dt,
      streamColor: 'rgba(251,146,60,0.82)',
      dropColor: 'rgba(251,146,60,0.92)',
      spillColor: 'rgba(234,88,12,0.68)',
      spillEdgeColor: 'rgba(251,146,60,0.34)',
      spillTitle: 'CẢNH BÁO: Tràn nước Bromine (Br₂)!',
      spillDesc: 'Nước bromine rất độc, dễ bay hơi và gây bỏng da — hãy nhấc chai lên cao qua miệng ống nghiệm rồi mới rót!',
      onPour: () => {
        tu.ml = Math.max(0, Math.min(2.5, tu.ml + dt * 1.45));
        if (tu.ml >= 1.8 && !r.brAdded) {
          r.brAdded = true;
          helpers.showToast('Đã rót đủ 2 mL nước bromine!', 'info');
        }
      }
    });
    LabAudio.setPour(pouring);

    const under = lp.on && Math.hypot(lp.x - fl.x, lp.y - 392) < 75;
    lp.under = under;
    if (dragTarget !== 'b24_tn2_lamp' && !isAutoDemo) {
      lp.x = damp(lp.x, under ? fl.x : lp.hx, 5.5, dt);
      lp.y = damp(lp.y, lp.hy, 5.5, dt);
    }
    LabAudio.setFlame(lp.on, false);

    if (under && tu.ml >= 1.7) {
      fl.temp = Math.min(175, fl.temp + dt * 58);
      if (fl.temp >= 125) {
        fl.gasFlow = Math.min(1, fl.gasFlow + dt * 0.8);
        if (!r.heated) {
          r.heated = true;
          helpers.showToast('Khí C₂H₄ đang sục vào nước Br₂!', 'info');
        }
      }
    } else {
      if (under && tu.ml < 1.7 && !d.warnedNoBr) {
        d.warnedNoBr = true;
        helpers.showToast('Hãy rót 2 mL nước bromine vào ống nghiệm trước khi đun bình cầu!', 'warn');
      }
      fl.temp = Math.max(25, fl.temp - dt * 18);
      if (fl.temp < 120) fl.gasFlow = Math.max(0, fl.gasFlow - dt * 0.5);
    }

    if (fl.gasFlow > 0.3 && tu.ml >= 1.7) {
      LabAudio.setFizz(true, false);
      tu.brColor = Math.max(0, tu.brColor - dt * 0.36);
      const meniscusY = Math.max(tu.y - 88, tu.y + 84 - tu.ml * (tu.pxPerMl || 30));
      if (Math.random() < 0.45) {
        helpers.spawn({
          type: 'bubble',
          x: tu.x + (Math.random() - 0.5) * 14, y: Math.max(meniscusY + 8, 392),
          vx: (Math.random() - 0.5) * 12, vy: -45 - Math.random() * 25,
          surfaceY: meniscusY, size: 2.3, life: 0.7, decay: 1.0
        });
      }
      if (tu.brColor <= 0.05 && !r.decolorized) {
        r.decolorized = true;
        tu.decolorized = true;
        helpers.unlockDiscovery('b24_bromine', 'Nước bromine đã mất màu hoàn toàn (phản ứng cộng C=C)!');
      }
    } else {
      LabAudio.setFizz(false);
    }

    const c = tu.brColor;
    const rCol = Math.round(234 * c + 226 * (1 - c));
    const gCol = Math.round(88 * c + 240 * (1 - c));
    const bCol = Math.round(12 * c + 252 * (1 - c));
    tu.liquidTop = `rgba(${rCol},${gCol},${bCol},${(0.45 + 0.45 * c).toFixed(2)})`;
    tu.liquidBot = `rgba(${rCol},${gCol},${bCol},${(0.28 + 0.55 * c).toFixed(2)})`;
    tu.volumeLabel = tu.decolorized ? 'Mất màu nước Br₂!' : `Nước Br₂ (${fmtMl(tu.ml)} / 2,0 mL)`;
    tu.volumeMode = tu.decolorized ? 'success' : 'normal';
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    if (expId === 'tn1') {
      const d = this.s.tn1, lp = d.lamp, fl = d.flask, sp = d.splint;
      this._drawRoundFlaskAndTube(ctx, fl, isDark, nowMs, true);
      if (dragTarget === 'b24_tn1_lamp') drawActiveHalo(ctx, lp.x, lp.y, 48);
      drawSpiritLamp(ctx, lp, isDark, nowMs);
      if (!lp.under && Math.abs(lp.x - fl.x) > 125) {
        drawReadoutPill(ctx, lp.x, 448, lp.on ? 'Đèn cồn đang cháy' : 'Đèn cồn', lp.on ? 'hot' : 'normal', isDark, 108);
      }

      if (dragTarget === 'b24_tn1_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 42);
      drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.96, 0, 0, nowMs);
      if (Math.abs(d.lighter.x - fl.x) > 130 && Math.abs(d.lighter.x - lp.x) > 105) {
        drawReadoutPill(ctx, d.lighter.x, 448, d.lighter.on ? 'Bật lửa cháy' : 'Bật lửa', d.lighter.on ? 'hot' : 'normal', isDark, 84);
      }

      if (dragTarget === 'b24_tn1_splint') drawActiveHalo(ctx, sp.x, sp.y, 48);
      drawWoodenSplint(ctx, sp.x, sp.y, sp.lit, 130, sp.fuel, false, nowMs);
      if (Math.abs(sp.x - fl.x) > 130 && Math.abs(sp.x - d.lighter.x) > 105) {
        drawReadoutPill(ctx, sp.x, 448, sp.lit ? 'Que đóm cháy' : 'Que đóm gỗ', sp.lit ? 'hot' : 'normal', isDark, 96);
      }
      return;
    }

    const d = this.s.tn2, lp = d.lamp, fl = d.flask, tu = d.tube, br = d.bromine;
    this._drawRoundFlaskAndTube(ctx, fl, isDark, nowMs, false, tu);

    drawTestTubeInRack(ctx, tu, isDark, true);

    drawBenchSpill(ctx, d.spill);
    if (dragTarget === 'b24_tn2_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 42);
    drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.96, 0, 0, nowMs);
    if (dragTarget === 'b24_tn2_lamp') drawActiveHalo(ctx, lp.x, lp.y, 48);
    drawSpiritLamp(ctx, lp, isDark, nowMs);

    if (dragTarget === 'b24_tn2_bromine') drawActiveHalo(ctx, br.x, br.y, 50);
    drawBottlePourEffects(ctx, br, nowMs);
    drawReagentBottle(ctx, br, {
      labelMain: 'NƯỚC BROMINE', formula: 'Br₂ (dd)', subNote: 'Màu da cam',
      accent: '#ea580c', liquidColor: 'rgba(234,88,12,0.84)', liquidDeep: 'rgba(194,65,12,0.88)',
      capColor1: '#9a3412', capColor2: '#fb923c', capColor3: '#7c2d12'
    }, isDark);
  },

  _roundFlaskPath(ctx, cx, cy) {
    ctx.beginPath();
    ctx.arc(cx, cy + 28, 46, -Math.PI * 0.36, Math.PI * 1.36);
    ctx.lineTo(cx - 16, cy - 42);
    ctx.lineTo(cx + 16, cy - 42);
    ctx.closePath();
  },

  _drawRoundFlaskAndTube(ctx, fl, isDark, nowMs, isJetMode, targetTube = null) {
    drawRetortStand(ctx, { x: fl.x - 86, y: 422, h: 270, armY: 212, clampX: fl.x - 20, clampType: 'jaw' }, isDark);
    ctx.save();

    const cx = fl.x, cy = fl.y;
    this._roundFlaskPath(ctx, cx, cy);
    ctx.fillStyle = isDark ? 'rgba(203,213,225,0.1)' : 'rgba(255,255,255,0.6)';
    ctx.fill();

    ctx.save();
    this._roundFlaskPath(ctx, cx, cy);
    ctx.clip();
    ctx.fillStyle = fl.temp > 120 ? 'rgba(180,83,9,0.48)' : 'rgba(203,213,225,0.52)';
    ctx.fillRect(cx - 50, cy + 24, 100, 60);
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    for (let i = -2; i <= 2; i++) {
      const bx = cx + i * 11;
      ctx.moveTo(bx + 2.5, cy + 68);
      ctx.arc(bx, cy + 68, 2.5, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.restore();

    this._roundFlaskPath(ctx, cx, cy);
    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.72)' : 'rgba(71,85,105,0.72)';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = '#334155';
    roundRect(ctx, cx - 17, cy - 52, 34, 16, 4, true, false);

    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.82)' : 'rgba(51,65,85,0.82)';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 48);
    ctx.lineTo(cx, cy - 84);
    if (isJetMode) {
      ctx.lineTo(fl.tipX - 36, cy - 84);
      ctx.lineTo(fl.tipX, fl.tipY);
    } else if (targetTube) {
      ctx.lineTo(targetTube.x, cy - 84);
      ctx.lineTo(targetTube.x, 388);
    }
    ctx.stroke();

    if (isJetMode && fl.jetBurning) {
      const flick = Math.sin(nowMs * 0.025) * 3;
      if (ParticleSprites.warmFlame) {
        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.drawImage(ParticleSprites.warmFlame, fl.tipX - 28 + flick * 0.3, fl.tipY - 50, 56, 56);
        ctx.restore();
      }
      ctx.fillStyle = 'rgba(249,115,22,0.92)';
      ctx.beginPath();
      ctx.ellipse(fl.tipX + flick * 0.3, fl.tipY - 22, 10, 22 + flick * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.ellipse(fl.tipX + flick * 0.2, fl.tipY - 17, 5.5, 13, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    drawReadoutPill(ctx, cx, 448, fl.temp > 125 ? `C₂H₅OH + H₂SO₄ (${Math.round(fl.temp)}°C)` : 'Cồn 96° + H₂SO₄ đặc', fl.temp > 125 ? 'hot' : 'normal', isDark, 150);
  }
};
