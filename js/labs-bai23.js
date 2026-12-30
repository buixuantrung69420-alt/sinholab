/* ==========================================================================
   SinHoLab — Bài 23: Alkane (SGK KHTN 9 KNTT · Hoạt động tr.109)
   - tn1: Đốt cháy khí butane (C₄H₁₀) từ bật lửa gas dưới bình tam giác úp ngược:
          1. Thành bình mờ đi do hơi nước (H₂O) ngưng tụ.
          2. Quay xuôi bình, rót 5 mL nước vôi trong Ca(OH)₂ và lắc nhẹ → vẩn đục trắng (CO₂).
   ========================================================================== */

const LabBai23 = {
  s: {},

  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = {
        lighter: { x: 215, y: 392, hx: 215, hy: 392, on: false, spark: 0, angle: 0 },
        flask: {
          x: 500, y: 292, hx: 500, hy: 292,
          inverted: true, mist: 0, heat: 0,
          ml: 0, targetMl: 5.0, targetTag: '5 mL', pxPerMl: 13,
          turbid: 0, shakeTimer: 0, done: false
        },
        lime: { x: 785, y: 362, hx: 785, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 785, capY: 280 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        mgDone: false,
        run: { litUnder: false, waterMist: false, limeAdded: false, co2Turbid: false }
      };
    }
  },

  getChecklist(expId) {
    const r = this.s.tn1.run;
    return [
      { label: 'Bật lửa gas và đưa ngọn lửa vào dưới miệng bình tam giác úp ngược', done: !!r.litUnder },
      { label: 'Quan sát thành bình mờ đi do hơi nước (H₂O) ngưng tụ', done: !!r.waterMist },
      { label: 'Chạm bình để quay xuôi, mở nắp & rót 5 mL nước vôi trong Ca(OH)₂', done: !!r.limeAdded },
      { label: 'Lắc nhẹ bình thấy nước vôi trong vẩn đục trắng (khí CO₂)', done: !!r.co2Turbid }
    ];
  },

  isCompleted(expId, unlocked) {
    return !!unlocked.b23_co2Turbid;
  },

  getNextStep(expId) {
    const d = this.s.tn1, fl = d.flask, r = d.run;
    if (!d.lighter.on && !r.waterMist) {
      return { text: 'Chạm vào bật lửa gas để bật ngọn lửa khí butane (C₄H₁₀).', from: { x: d.lighter.x, y: d.lighter.y - 24 }, to: null };
    }
    if (!r.waterMist) {
      return { text: 'Kéo bật lửa đang cháy vào dưới miệng bình tam giác để đốt butane.', from: { x: d.lighter.x, y: d.lighter.y }, to: { x: fl.x, y: fl.y + 115 } };
    }
    if (fl.inverted) {
      return { text: 'Thành bình mờ hơi nước! Chạm bình tam giác để quay xuôi bình.', from: { x: fl.x, y: fl.y }, to: null };
    }
    if (!d.lime.capOpen && fl.ml < 4.2) {
      return { text: 'Chạm nắp lọ nước vôi trong Ca(OH)₂ để mở.', from: { x: d.lime.capX, y: d.lime.capY }, to: null };
    }
    if (fl.ml < 4.2) {
      return { text: `Kéo lọ nước vôi trong rót 5,0 mL vào bình (${fmtMl(fl.ml)}/5,0 mL).`, from: { x: d.lime.x, y: d.lime.y }, to: { x: fl.x - 42, y: fl.y - 110 } };
    }
    if (!r.co2Turbid) {
      return { text: 'Kéo lắc nhẹ bình tam giác để CO₂ làm đục nước vôi trong.', from: { x: fl.x, y: fl.y }, to: { x: fl.x + 50, y: fl.y } };
    }
    return { text: 'Hoàn thành! Đốt butane tạo hơi H₂O và khí CO₂ làm đục nước vôi trong.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s.tn1, lt = d.lighter, fl = d.flask, li = d.lime;
    if (helpers.hitBox(p.x, p.y, lt.x, lt.y - 16, 80 * pad, 132 * pad)) {
      return { target: 'b23_lighter', obj: lt };
    }
    if (!fl.inverted && helpers.hitBox(p.x, p.y, li.capX, li.capY, 50 * pad, 38 * pad)) {
      li.capOpen = !li.capOpen;
      LabAudio.playGlassClick();
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, li.x, li.y, 82 * pad, 155 * pad)) {
      return { target: 'b23_lime', obj: li };
    }
    if (helpers.hitBox(p.x, p.y, fl.x, fl.y, 125 * pad, 165 * pad)) {
      return { target: 'b23_flask', obj: fl };
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    const d = this.s.tn1;
    if (target === 'b23_lighter') { d.lighter.x = nx; d.lighter.y = ny; }
    else if (target === 'b23_lime') { d.lime.x = nx; d.lime.y = ny; }
    else if (target === 'b23_flask' && !d.flask.inverted) {
      d.flask.x = Math.max(d.flask.hx - 85, Math.min(d.flask.hx + 85, nx));
      if (d.flask.ml >= 4.2 && Math.abs(nx - d.flask.hx) > 10) {
        d.flask.shakeTimer = Math.min(2, d.flask.shakeTimer + 0.06);
      }
    }
  },

  onPointerUp(target, moved, helpers) {
    const d = this.s.tn1;
    if (target === 'b23_lighter' && !moved) {
      d.lighter.on = !d.lighter.on;
      if (d.lighter.on) { d.lighter.spark = 1; LabAudio.playIgnite(); }
      else LabAudio.playGlassClick();
    } else if (target === 'b23_flask' && d.flask.inverted) {
      if (d.run.waterMist) {
        d.flask.inverted = false;
        LabAudio.playGlassClick();
        helpers.showToast('Đã quay xuôi bình tam giác!', 'info');
      } else {
        helpers.showToast('Hãy bật lửa gas và đưa vào dưới miệng bình trước!', 'warn');
      }
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s.tn1, lt = d.lighter, fl = d.flask, li = d.lime;
    if (helpers.hitBox(p.x, p.y, lt.x, lt.y - 16, 76, 124)) return { text: 'Bật lửa gas (Chạm bật/tắt · Kéo đốt)', x: lt.x, y: lt.y - 82, grab: true };
    if (!fl.inverted && helpers.hitBox(p.x, p.y, li.capX, li.capY, 44, 34)) return { text: li.capOpen ? 'Chạm đậy nắp Ca(OH)₂' : 'Nắp lọ Ca(OH)₂', x: li.capX, y: li.capY - 22, grab: true };
    if (helpers.hitBox(p.x, p.y, li.x, li.y, 78, 150)) return { text: 'Nước vôi trong Ca(OH)₂', x: li.x, y: li.y - 92, grab: true };
    if (helpers.hitBox(p.x, p.y, fl.x, fl.y, 118, 158)) return { text: fl.inverted ? 'Bình tam giác úp ngược' : 'Bình tam giác (Kéo lắc nhẹ)', x: fl.x, y: fl.y - 95, grab: true };
    return null;
  },

  updateAutoDemo(expId, autoDemo, dt, helpers) {
    const d = this.s.tn1, r = d.run;
    if (!d.lighter.on && !r.waterMist) {
      d.lighter.on = true; d.lighter.spark = 1; LabAudio.playIgnite();
      return;
    }
    if (!r.waterMist) {
      d.lighter.x = damp(d.lighter.x, d.flask.x, 4.5, dt);
      d.lighter.y = damp(d.lighter.y, d.flask.y + 122, 4.5, dt);
      return;
    }
    d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
    d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    if (d.flask.inverted) {
      d.flask.inverted = false;
      LabAudio.playGlassClick();
      return;
    }
    if (!d.lime.capOpen && d.flask.ml < 4.4) {
      d.lime.capOpen = true;
      LabAudio.playGlassClick();
      return;
    }
    if (d.flask.ml < 4.6) {
      d.lime.x = damp(d.lime.x, d.flask.x - 42, 4.5, dt);
      d.lime.y = damp(d.lime.y, d.flask.y - 108, 4.5, dt);
      return;
    }
    d.lime.x = damp(d.lime.x, d.lime.hx, 6.0, dt);
    d.lime.y = damp(d.lime.y, d.lime.hy, 6.0, dt);
    if (d.lime.capOpen && Math.hypot(d.lime.x - d.lime.hx, d.lime.y - d.lime.hy) < 16) {
      d.lime.capOpen = false;
    }
    if (!r.co2Turbid) {
      d.flask.shakeTimer += dt * 1.8;
      d.flask.x = d.flask.hx + Math.sin(autoDemo.t * 9) * 26;
      return;
    }
    d.flask.x = damp(d.flask.x, d.flask.hx, 7, dt);
    helpers.stopAutoDemo();
  },

  update(expId, dt, dragTarget, isAutoDemo, helpers) {
    const d = this.s.tn1, fl = d.flask, lt = d.lighter, li = d.lime, r = d.run;

    if (lt.spark > 0) lt.spark = Math.max(0, lt.spark - dt * 3.5);
    LabAudio.setFlame(lt.on, false);

    const underMouth = fl.inverted && lt.on && Math.abs(lt.x - fl.x) < 76 && lt.y > fl.y + 35 && lt.y < fl.y + 195;

    if (dragTarget !== 'b23_lighter' && !isAutoDemo) {
      if (underMouth && !r.waterMist) {
        lt.x = damp(lt.x, fl.x, 6.5, dt);
        lt.y = damp(lt.y, fl.y + 125, 6.5, dt);
      } else {
        lt.x = damp(lt.x, lt.hx, 5.5, dt);
        lt.y = damp(lt.y, lt.hy, 5.5, dt);
      }
    }

    if (underMouth && !r.waterMist) {
      if (!r.litUnder) {
        r.litUnder = true;
        helpers.showToast('Khí butane (C₄H₁₀) đang cháy trong bình!', 'info');
      }
      fl.heat = Math.min(1, fl.heat + dt * 0.55);
      fl.mist = Math.min(1, fl.mist + dt * 0.52);
      if (Math.random() < 0.35) {
        helpers.spawn({
          type: 'steam',
          x: fl.x + (Math.random() - 0.5) * 40,
          y: fl.y + 16 - Math.random() * 44,
          vx: (Math.random() - 0.5) * 14,
          vy: -22 - Math.random() * 18,
          size: 7 + Math.random() * 5,
          life: 0.75,
          decay: 0.9
        });
      }
      if (fl.mist >= 0.92 && !r.waterMist) {
        r.waterMist = true;
        helpers.unlockDiscovery('b23_waterMist', 'Thành bình mờ đi: sinh ra hơi nước (H₂O)!');
      }
    } else {
      fl.heat = Math.max(0, fl.heat - dt * 0.25);
    }

    const targetFlY = fl.inverted ? 292 : 342;
    if (dragTarget !== 'b23_flask' && !isAutoDemo) {
      fl.x = damp(fl.x, fl.hx, 7, dt);
    }
    fl.y = damp(fl.y, targetFlY, 8, dt);

    if (li.capOpen) {
      li.capX = damp(li.capX, li.hx + 52, 8, dt);
      li.capY = damp(li.capY, 412, 8, dt);
    } else {
      li.capX = li.x + Math.sin(li.angle || 0) * 82;
      li.capY = li.y - Math.cos(li.angle || 0) * 82;
    }

    if (dragTarget !== 'b23_lime' && !isAutoDemo) {
      li.x = damp(li.x, li.hx, 5.5, dt);
      li.y = damp(li.y, li.hy, 5.5, dt);
    }

    const overFlask = !fl.inverted && Math.abs(li.x - fl.x) < 92 && li.y < fl.y - 52 && li.y > 70;
    if (overFlask && li.capOpen && !isAutoDemo && helpers.minigameEnabled && dragTarget === 'b23_lime' && !LabMinigame.active && !d.mgDone && fl.ml < 4.2) {
      helpers.cancelDrag();
      li.x = li.hx; li.y = li.hy; li.angle = 0; li.pouring = false;
      LabMinigame.open({
        mode: 'measure_closeup',
        title: 'Đong 5,0 mL nước vôi trong Ca(OH)₂',
        subtitle: 'Góc nhìn cận cảnh · Canh vạch vào vùng xanh lá để rót đủ 5,0 mL',
        actionLabel: 'RÓT Ca(OH)₂',
        hitText: 'Chuẩn! Đã rót thêm 2,5 mL nước vôi trong.',
        needed: 2,
        speed: 0.88,
        zoneWidth: 0.30,
        onHit: () => {
          fl.ml = Math.min(5.0, fl.ml + 2.5);
          LabAudio.playDrop();
          if (fl.ml >= 4.2 && !r.limeAdded) {
            r.limeAdded = true;
            helpers.showToast('Đã rót đủ 5 mL nước vôi trong!', 'info');
          }
        },
        onComplete: () => { d.mgDone = true; },
        onDismiss: () => { d.mgDone = true; }
      });
      return;
    }
    const pouring = helpers.updateBottlePour({
      bottle: li, targetX: fl.x, targetY: fl.y - 45,
      overTarget: overFlask, isDragging: dragTarget === 'b23_lime', isFull: fl.ml >= 5.5,
      spill: d.spill, dt,
      spillTitle: 'Đổ nước vôi trong ra mặt bàn!',
      spillDesc: fl.inverted
        ? 'Bình tam giác đang úp ngược! Hãy chạm quay xuôi bình và nhấc chai lên cao qua miệng bình trước khi rót.'
        : 'Hãy nhấc chai nước vôi trong lên cao qua miệng bình tam giác rồi mới rót để tránh đổ ra bàn!',
      onPour: () => {
        fl.ml = Math.max(0, Math.min(5.5, fl.ml + dt * 2.1));
        if (fl.ml >= 4.2 && !r.limeAdded) {
          r.limeAdded = true;
          helpers.showToast('Đã rót đủ 5 mL nước vôi trong!', 'info');
        }
      }
    });
    LabAudio.setPour(pouring);

    if (!fl.inverted && fl.ml >= 4.2 && !r.co2Turbid) {
      if (fl.shakeTimer > 0.12) {
        fl.turbid = Math.min(1, fl.turbid + dt * 0.65);
      }
      if (dragTarget !== 'b23_flask' && !isAutoDemo) {
        fl.shakeTimer = Math.max(0, fl.shakeTimer - dt * 0.45);
      }
      if (fl.turbid >= 0.85) {
        r.co2Turbid = true;
        fl.done = true;
        helpers.unlockDiscovery('b23_co2Turbid', 'Nước vôi trong vẩn đục trắng CaCO₃ → Có khí CO₂!');
      }
    } else if (fl.inverted || fl.ml < 4.2) {
      fl.shakeTimer = 0;
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const d = this.s.tn1, fl = d.flask, lt = d.lighter, li = d.lime;

    if (fl.inverted) {
      ctx.save();
      ctx.strokeStyle = isDark ? '#64748b' : '#475569';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(fl.x - 76, 424);
      ctx.lineTo(fl.x - 76, 200);
      ctx.lineTo(fl.x - 32, 200);
      ctx.stroke();
      ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
      roundRect(ctx, fl.x - 98, 418, 52, 8, 4, true, false);
      ctx.restore();
    }

    drawBenchSpill(ctx, d.spill);
    this._drawErlenmeyerFlask(ctx, fl, isDark, nowMs, dragTarget === 'b23_flask');

    if (dragTarget === 'b23_lighter') drawActiveHalo(ctx, lt.x, lt.y, 44);
    drawUtilityLighter(ctx, lt.x, lt.y, lt.on, lt.spark, 1.0, lt.angle, 0, nowMs);
    if (Math.abs(lt.x - fl.x) > 120) {
      drawReadoutPill(ctx, lt.x, 448, lt.on ? 'Gas đang cháy' : 'Bật lửa gas', lt.on ? 'hot' : 'normal', isDark, 102);
    }

    if (dragTarget === 'b23_lime') drawActiveHalo(ctx, li.x, li.y, 50);
    drawBottlePourEffects(ctx, li, nowMs);
    drawReagentBottle(ctx, li, {
      labelMain: 'NƯỚC VÔI', formula: 'Ca(OH)₂', subNote: 'Trong suốt',
      accent: '#0284c7', liquidColor: 'rgba(224,242,254,0.72)', liquidDeep: 'rgba(186,230,253,0.52)',
      capColor1: '#0369a1', capColor2: '#38bdf8', capColor3: '#0c4a6e'
    }, isDark);
  },

  _flaskBodyPath(ctx) {
    ctx.beginPath();
    ctx.moveTo(-18, -76);
    ctx.lineTo(-18, -36);
    ctx.lineTo(-56, 60);
    ctx.quadraticCurveTo(-58, 76, -42, 76);
    ctx.lineTo(42, 76);
    ctx.quadraticCurveTo(58, 76, 56, 60);
    ctx.lineTo(18, -36);
    ctx.lineTo(18, -76);
    ctx.closePath();
  },

  _drawErlenmeyerFlask(ctx, fl, isDark, nowMs, active) {
    ctx.save();
    if (!fl.inverted) drawContactShadow(ctx, fl.x, 422, 52, 9, active);
    if (active) drawActiveHalo(ctx, fl.x, fl.y, 70);

    ctx.translate(fl.x, fl.y);
    if (fl.inverted) ctx.scale(1, -1);

    this._flaskBodyPath(ctx);
    ctx.fillStyle = isDark ? 'rgba(203,213,225,0.08)' : 'rgba(255,255,255,0.52)';
    ctx.fill();

    if (!fl.inverted && fl.ml > 0.05) {
      ctx.save();
      this._flaskBodyPath(ctx);
      ctx.clip();
      const liqH = Math.min(72, fl.ml * fl.pxPerMl);
      const topY = 76 - liqH;
      const r = Math.round(218 + fl.turbid * 37);
      const g = Math.round(240 + fl.turbid * 15);
      const b = Math.round(254 - fl.turbid * 4);
      const a = 0.62 + fl.turbid * 0.34;
      ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
      ctx.fillRect(-60, topY, 120, liqH + 4);
      if (fl.turbid > 0.15) {
        ctx.fillStyle = `rgba(255,255,255,${fl.turbid * 0.65})`;
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
          const px = Math.sin(i * 7.3 + nowMs * 0.002) * 34;
          const py = topY + 6 + ((i * 11) % Math.max(8, liqH - 8));
          ctx.moveTo(px + 2.2, py);
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.restore();
    }

    if (fl.mist > 0.03) {
      const mistVis = fl.inverted ? fl.mist : fl.mist * 0.42;
      ctx.save();
      this._flaskBodyPath(ctx);
      ctx.clip();
      ctx.fillStyle = `rgba(226,232,240,${mistVis * 0.56})`;
      ctx.fillRect(-60, -80, 120, 160);
      ctx.fillStyle = `rgba(255,255,255,${mistVis * 0.78})`;
      ctx.beginPath();
      for (let i = 0; i < 22; i++) {
        const dx = ((i * 29) % 88) - 44;
        const dy = ((i * 23) % 100) - 34;
        const rad = 1.5 + (i % 3) * 0.6;
        ctx.moveTo(dx + rad, dy);
        ctx.arc(dx, dy, rad, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.restore();
    }

    if (!fl.inverted) {
      const targetY = 76 - fl.targetMl * fl.pxPerMl;
      ctx.save();
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(-38, targetY);
      ctx.lineTo(38, targetY);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#0284c7';
      ctx.font = `700 10px ${FONT}`;
      ctx.textAlign = 'left';
      ctx.fillText('5 mL', 42, targetY + 3);
    }

    this._flaskBodyPath(ctx);
    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.65)' : 'rgba(71,85,105,0.65)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -76, 20, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();

    const status = fl.inverted
      ? (fl.mist >= 0.9 ? 'Đã mờ hơi nước (H₂O) · Chạm để quay xuôi' : 'Bình tam giác úp ngược')
      : (fl.turbid >= 0.85 ? 'Vẩn đục trắng CaCO₃ (CO₂)' : `Bình tam giác (${fmtMl(fl.ml)} / 5,0 mL)`);
    drawReadoutPill(ctx, fl.x, 448, status, fl.turbid >= 0.85 ? 'success' : (fl.mist >= 0.9 ? 'hot' : 'normal'), isDark, 150);
  }
};
