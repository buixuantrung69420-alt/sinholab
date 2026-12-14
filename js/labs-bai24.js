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
        lamp: { x: 150, y: 392, hx: 150, hy: 392, on: false, under: false },
        flask: { x: 350, y: 266, temp: 25, gasFlow: 0, jetBurning: false, tipX: 548, tipY: 204 },
        splint: { x: 775, y: 368, hx: 775, hy: 368, lit: true, fuel: 1.0 },
        run: { lampLit: false, heated: false, jetLit: false }
      };
    }
    if (!expId || expId === 'tn2') {
      this.s.tn2 = {
        lamp: { x: 120, y: 392, hx: 120, hy: 392, on: false, under: false },
        flask: { x: 265, y: 266, temp: 25, gasFlow: 0 },
        tube: {
          x: 595, y: 342, hx: 595, hy: 342,
          ml: 0, targetMl: 2.0, targetTag: '2 mL', pxPerMl: 30,
          brColor: 1.0, decolorized: false
        },
        bromine: { x: 805, y: 362, hx: 805, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 805, capY: 280 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        run: { brAdded: false, heated: false, decolorized: false }
      };
    }
  },

  getChecklist(expId) {
    if (expId === 'tn2') {
      const r = this.s.tn2.run;
      return [
        { label: 'Mở nắp & rót 2 mL nước bromine (Br₂) màu da cam vào ống nghiệm', done: !!r.brAdded },
        { label: 'Chạm đèn cồn để thắp lửa & kéo vào dưới bình cầu sinh khí C₂H₄', done: !!r.heated },
        { label: 'Quan sát khí ethylene sục qua làm mất màu nước bromine', done: !!r.decolorized }
      ];
    }
    const r = this.s.tn1.run;
    return [
      { label: 'Chạm vào đèn cồn để thắp lửa', done: !!r.lampLit },
      { label: 'Kéo đèn cồn vào dưới bình cầu chứa cồn 96° + H₂SO₄ đặc để đun', done: !!r.heated },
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
        return { text: `Kéo lọ nước Br₂ lên miệng ống nghiệm rót 2,0 mL (hiện có ${d.tube.ml.toFixed(1)} / 2,0 mL).`, from: { x: d.bromine.x, y: d.bromine.y }, to: { x: d.tube.x - 42, y: d.tube.y - 135 } };
      }
      if (!d.lamp.on) {
        return { text: 'Chạm vào đèn cồn để thắp lửa.', from: { x: d.lamp.x, y: d.lamp.y - 16 }, to: null };
      }
      if (!r.heated) {
        return { text: 'Kéo đèn cồn đang cháy đặt vào dưới bình cầu để đun sinh khí ethylene (C₂H₄).', from: { x: d.lamp.x, y: d.lamp.y }, to: { x: d.flask.x, y: 392 } };
      }
      if (!r.decolorized) {
        return { text: 'Khí C₂H₄ đang sục qua ống nghiệm... Quan sát nước bromine màu da cam nhạt dần rồi mất màu!', from: null, to: null };
      }
      return { text: 'Hoàn thành! Khí C₂H₄ đã làm mất màu nước bromine. Mở "Câu hỏi" để ghi nhớ kiến thức.', from: null, to: null };
    }

    const d = this.s.tn1, r = d.run;
    if (!d.lamp.on) {
      return { text: 'Chạm vào đèn cồn để thắp lửa.', from: { x: d.lamp.x, y: d.lamp.y - 16 }, to: null };
    }
    if (!r.heated) {
      return { text: 'Kéo đèn cồn đang cháy đặt vào dưới bình cầu để đun nóng hỗn hợp C₂H₅OH + H₂SO₄ đặc.', from: { x: d.lamp.x, y: d.lamp.y }, to: { x: d.flask.x, y: 392 } };
    }
    if (!r.jetLit) {
      return { text: 'Kéo que đóm đang cháy lại đầu ống dẫn khí vuốt nhọn để đốt khí ethylene.', from: { x: d.splint.x - 48, y: d.splint.y - 12 }, to: { x: d.flask.tipX, y: d.flask.tipY } };
    }
    return { text: 'Hoàn thành! Ethylene cháy sáng vàng tạo CO₂ và H₂O. Chuyển sang TN 2 để thử với nước bromine.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (!d) return null;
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
    else if (target === 'b24_tn1_splint') { this.s.tn1.splint.x = nx; this.s.tn1.splint.y = ny; }
    else if (target === 'b24_tn2_lamp') { this.s.tn2.lamp.x = nx; this.s.tn2.lamp.y = ny; }
    else if (target === 'b24_tn2_bromine') { this.s.tn2.bromine.x = nx; this.s.tn2.bromine.y = ny; }
  },

  onPointerUp(target, moved) {
    if (target === 'b24_tn1_lamp' && !moved) {
      this.s.tn1.lamp.on = !this.s.tn1.lamp.on;
      LabAudio.playIgnite();
    } else if (target === 'b24_tn2_lamp' && !moved) {
      this.s.tn2.lamp.on = !this.s.tn2.lamp.on;
      LabAudio.playIgnite();
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s[expId];
    if (!d) return null;
    if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y - 8, 86, 114)) {
      return { text: 'Đèn cồn (Chạm bật/tắt · Kéo đun nóng)', x: d.lamp.x, y: d.lamp.y - 70, grab: true };
    }
    if (expId === 'tn1' && helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 125, 48)) {
      return { text: 'Que đóm đang cháy', x: d.splint.x, y: d.splint.y - 34, grab: true };
    }
    if (expId === 'tn2') {
      const br = d.bromine;
      if (helpers.hitBox(p.x, p.y, br.capX, br.capY, 44, 34)) return { text: 'Nắp lọ nước Br₂', x: br.capX, y: br.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, br.x, br.y, 78, 150)) return { text: 'Nước bromine (Br₂)', x: br.x, y: br.y - 92, grab: true };
    }
    return null;
  },

  updateAutoDemo(expId, autoDemo, dt, helpers) {
    const d = this.s[expId], r = d.run;
    if (expId === 'tn1') {
      if (!d.lamp.on) { d.lamp.on = true; LabAudio.playIgnite(); return; }
      if (!r.heated) {
        d.lamp.x = damp(d.lamp.x, d.flask.x, 4.5, dt);
        d.lamp.y = damp(d.lamp.y, 392, 4.5, dt);
        return;
      }
      if (!r.jetLit) {
        d.splint.x = damp(d.splint.x, d.flask.tipX + 52, 4.5, dt);
        d.splint.y = damp(d.splint.y, d.flask.tipY + 10, 4.5, dt);
        return;
      }
      helpers.stopAutoDemo();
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
    if (!d.lamp.on) { d.lamp.on = true; LabAudio.playIgnite(); return; }
    if (!r.heated || !r.decolorized) {
      d.lamp.x = damp(d.lamp.x, d.flask.x, 4.5, dt);
      d.lamp.y = damp(d.lamp.y, 392, 4.5, dt);
      return;
    }
    helpers.stopAutoDemo();
  },

  update(expId, dt, dragTarget, isAutoDemo, helpers) {
    if (expId === 'tn1' && this.s.tn1) {
      const d = this.s.tn1, lp = d.lamp, fl = d.flask, sp = d.splint, r = d.run;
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
    if (br.capOpen) {
      br.capX = damp(br.capX, br.hx + 52, 8, dt);
      br.capY = damp(br.capY, 412, 8, dt);
    } else {
      br.capX = damp(br.capX, br.x, 10, dt);
      br.capY = damp(br.capY, br.y - 82, 10, dt);
    }
    if (dragTarget !== 'b24_tn2_bromine' && !isAutoDemo) {
      br.x = damp(br.x, br.hx, 5.5, dt);
      br.y = damp(br.y, br.hy, 5.5, dt);
    }

    const overTube = Math.abs(br.x - tu.x) < 90 && br.y < tu.y - 76 && br.y > 70;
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
      fl.temp = Math.max(25, fl.temp - dt * 18);
      if (fl.temp < 120) fl.gasFlow = Math.max(0, fl.gasFlow - dt * 0.5);
    }

    if (fl.gasFlow > 0.3 && tu.ml >= 1.7) {
      LabAudio.setFizz(true, false);
      tu.brColor = Math.max(0, tu.brColor - dt * 0.36);
      if (Math.random() < 0.45) {
        helpers.spawn({
          type: 'bubble',
          x: tu.x + (Math.random() - 0.5) * 14, y: 392,
          vx: (Math.random() - 0.5) * 12, vy: -45 - Math.random() * 25,
          surfaceY: 360, size: 2.3, life: 0.7, decay: 1.0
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
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const step = this.getNextStep(expId);
    drawLabBench(ctx, isDark);

    if (expId === 'tn1') {
      const d = this.s.tn1, lp = d.lamp, fl = d.flask, sp = d.splint;
      this._drawRoundFlaskAndTube(ctx, fl, isDark, nowMs, true);
      drawContactShadow(ctx, lp.x, 422, 34, 7, dragTarget === 'b24_tn1_lamp');
      if (dragTarget === 'b24_tn1_lamp') drawActiveHalo(ctx, lp.x, lp.y, 48);
      drawSpiritLamp(ctx, lp, isDark, nowMs);
      drawReadoutPill(ctx, lp.x, 448, lp.on ? 'Đèn cồn đang cháy' : 'Đèn cồn', lp.on ? 'hot' : 'normal', isDark, 108);

      drawContactShadow(ctx, sp.x, 422, 46, 7, dragTarget === 'b24_tn1_splint');
      if (dragTarget === 'b24_tn1_splint') drawActiveHalo(ctx, sp.x, sp.y, 48);
      drawWoodenSplint(ctx, sp.x, sp.y, sp.lit, 130, sp.fuel, false, nowMs);
      drawReadoutPill(ctx, sp.x, 448, 'Que đóm cháy', 'hot', isDark, 96);
      drawGuidanceOverlay(ctx, step, nowMs);
      return;
    }

    const d = this.s.tn2, lp = d.lamp, fl = d.flask, tu = d.tube, br = d.bromine;
    this._drawRoundFlaskAndTube(ctx, fl, isDark, nowMs, false, tu);

    const c = tu.brColor;
    const rCol = Math.round(234 * c + 226 * (1 - c));
    const gCol = Math.round(88 * c + 240 * (1 - c));
    const bCol = Math.round(12 * c + 252 * (1 - c));
    tu.liquidTop = `rgba(${rCol},${gCol},${bCol},${(0.45 + 0.45 * c).toFixed(2)})`;
    tu.liquidBot = `rgba(${rCol},${gCol},${bCol},${(0.28 + 0.55 * c).toFixed(2)})`;
    drawTestTubeInRack(ctx, tu, isDark, true);
    drawReadoutPill(ctx, tu.x, 448, tu.decolorized ? 'Mất màu nước Br₂!' : `Nước Br₂ (${tu.ml.toFixed(1)} / 2 mL)`, tu.decolorized ? 'ok' : 'normal', isDark, 128);

    drawBenchSpill(ctx, d.spill);
    drawContactShadow(ctx, lp.x, 422, 34, 7, dragTarget === 'b24_tn2_lamp');
    if (dragTarget === 'b24_tn2_lamp') drawActiveHalo(ctx, lp.x, lp.y, 48);
    drawSpiritLamp(ctx, lp, isDark, nowMs);

    drawContactShadow(ctx, br.x, 422, 34, 7, dragTarget === 'b24_tn2_bromine');
    if (dragTarget === 'b24_tn2_bromine') drawActiveHalo(ctx, br.x, br.y, 50);
    drawBottlePourEffects(ctx, br, nowMs);
    drawReagentBottle(ctx, br, {
      label: 'Br₂ (dd)', sub: 'Nước bromine',
      liquid: 'rgba(234,88,12,0.84)', capColor: '#c2410c',
      capHighlight: 'rgba(255,255,255,0.38)', labelBg: '#fff7ed'
    }, isDark);

    drawGuidanceOverlay(ctx, step, nowMs);
  },

  _drawRoundFlaskAndTube(ctx, fl, isDark, nowMs, isJetMode, targetTube = null) {
    ctx.save();
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(fl.x - 86, 422);
    ctx.lineTo(fl.x - 86, 155);
    ctx.moveTo(fl.x - 86, 212);
    ctx.lineTo(fl.x - 16, 212);
    ctx.stroke();
    ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
    roundRect(ctx, fl.x - 115, 416, 66, 8, 4, true, false);

    const cx = fl.x, cy = fl.y;
    ctx.beginPath();
    ctx.arc(cx, cy + 28, 46, -Math.PI * 0.36, Math.PI * 1.36);
    ctx.lineTo(cx - 16, cy - 42);
    ctx.lineTo(cx + 16, cy - 42);
    ctx.closePath();
    ctx.fillStyle = isDark ? 'rgba(203,213,225,0.1)' : 'rgba(255,255,255,0.6)';
    ctx.fill();

    ctx.save();
    ctx.clip();
    ctx.fillStyle = fl.temp > 120 ? 'rgba(180,83,9,0.48)' : 'rgba(203,213,225,0.52)';
    ctx.fillRect(cx - 50, cy + 24, 100, 60);
    ctx.fillStyle = '#475569';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.arc(cx + i * 11, cy + 68, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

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
      const g = ctx.createRadialGradient(fl.tipX, fl.tipY - 22, 2, fl.tipX, fl.tipY - 22, 26);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.35, '#fde047');
      g.addColorStop(0.75, 'rgba(249,115,22,0.85)');
      g.addColorStop(1, 'rgba(249,115,22,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(fl.tipX + flick * 0.3, fl.tipY - 22, 11, 24 + flick * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    drawReadoutPill(ctx, cx, 448, fl.temp > 125 ? `C₂H₅OH + H₂SO₄ (${Math.round(fl.temp)}°C)` : 'Cồn 96° + H₂SO₄ đặc', fl.temp > 125 ? 'hot' : 'normal', isDark, 150);
  }
};
