/* ==========================================================================
   AR LAB — Hoàn thiện 4 bài Hóa học KHTN 9 KNTT:
   - LabBai18: Bài 18 — Tính chất chung của kim loại (Na + Cl₂, Fe + Cl₂)
   - LabBai19: Bài 19 — Dãy hoạt động hóa học (Na/Fe/Cu + H₂O, Fe/Cu + HCl, Cu + AgNO₃)
   - LabBai30: Bài 30 — Tinh bột và cellulose (Hồ tinh bột + I₂, Thủy phân tinh bột)
   - LabBai31: Bài 31 — Protein (Lòng trắng trứng + HCl, hơ nóng nhẹ, đun cháy mùi khét)
   ========================================================================== */

/* --------------------------------------------------------------------------
   BÀI 18: TÍNH CHẤT CHUNG CỦA KIM LOẠI (SGK KHTN 9 KNTT · tr.89)
   -------------------------------------------------------------------------- */
const LabBai18 = {
  s: {},

  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = {
        lighter: { x: 120, y: 405, hx: 120, hy: 405, on: false, spark: 0 },
        lamp: { x: 245, y: 405, hx: 245, hy: 405, on: false },
        spoon: { x: 430, y: 390, hx: 430, hy: 390, heat: 0, melted: false, inJar: false, _unheatedWarned: false },
        jar: { x: 700, y: 332, gasAlpha: 0.72, reactT: 0, saltCoat: 0, done: false },
        run: { lampLit: false, naMelted: false, reacted: false }
      };
    }
    if (!expId || expId === 'tn2') {
      this.s.tn2 = {
        lighter: { x: 120, y: 405, hx: 120, hy: 405, on: false, spark: 0 },
        lamp: { x: 245, y: 405, hx: 245, hy: 405, on: false },
        wire: { x: 435, y: 375, hx: 435, hy: 375, heat: 0, redHot: false, inJar: false, _unheatedWarned: false },
        jar: { x: 700, y: 332, gasAlpha: 0.72, reactT: 0, brownSmoke: 0, done: false },
        run: { lampLit: false, feHot: false, reacted: false }
      };
    }
  },

  getChecklist(expId) {
    if (expId === 'tn1') {
      const r = this.s.tn1.run;
      return [
        { label: 'Bật lửa để châm đèn cồn', done: !!r.lampLit },
        { label: 'Đưa muỗng chứa mẩu Na lên ngọn lửa đun nóng chảy', done: !!r.naMelted },
        { label: 'Đưa nhanh Na nóng chảy vào bình khí Cl₂ tạo muối NaCl trắng', done: !!r.reacted }
      ];
    }
    const r = this.s.tn2.run;
    return [
      { label: 'Bật lửa để châm đèn cồn', done: !!r.lampLit },
      { label: 'Đốt đầu dây sắt lò xo trên đèn cồn đến nóng đỏ', done: !!r.feHot },
      { label: 'Đưa nhanh dây sắt nóng đỏ vào bình Cl₂ tạo khói nâu đỏ FeCl₃', done: !!r.reacted }
    ];
  },

  isCompleted(expId, unlocked) {
    return expId === 'tn1' ? !!unlocked.b18_naCl2 : !!unlocked.b18_feCl2;
  },

  getNextStep(expId) {
    if (expId === 'tn1') {
      const d = this.s.tn1, r = d.run;
      if (!d.lamp.on && !r.naMelted) {
        if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa châm đèn cồn.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
        return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
      }
      if (!r.naMelted) return { text: 'Kéo muỗng sắt chứa mẩu Na đặt lên trên ngọn lửa đèn cồn đến khi Na nóng chảy.', from: { x: d.spoon.x, y: d.spoon.y }, to: { x: d.lamp.x + 12, y: d.lamp.y - 98 } };
      if (!r.reacted) return { text: 'Đưa nhanh muỗng chứa Na nóng chảy vào trong bình khí chlorine (Cl₂) màu vàng lục.', from: { x: d.spoon.x, y: d.spoon.y }, to: { x: d.jar.x, y: d.jar.y - 25 } };
      return { text: 'Hoàn thành! Na cháy sáng trong khí Cl₂ tạo tinh thể muối NaCl trắng (2Na + Cl₂ → 2NaCl).', from: null, to: null };
    }
    const d = this.s.tn2, r = d.run;
    if (!d.lamp.on && !r.feHot) {
      if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa châm đèn cồn.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
      return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
    }
    if (!r.feHot) return { text: 'Kéo dây sắt hình lò xo vào ngọn lửa đèn cồn đến khi đầu dây nóng đỏ.', from: { x: d.wire.x, y: d.wire.y }, to: { x: d.lamp.x + 12, y: d.lamp.y - 95 } };
    if (!r.reacted) return { text: 'Đưa nhanh dây sắt nóng đỏ vào trong bình khí chlorine (Cl₂).', from: { x: d.wire.x, y: d.wire.y }, to: { x: d.jar.x, y: d.jar.y - 25 } };
    return { text: 'Hoàn thành! Sắt cháy sáng trong Cl₂ tạo khói nâu đỏ FeCl₃ (2Fe + 3Cl₂ → 2FeCl₃).', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) {
      return { target: `b18_${expId}_lighter`, obj: d.lighter };
    }
    if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 92 * pad, 130 * pad)) {
      if (d.lamp.on) { d.lamp.on = false; LabAudio.playGlassClick(); }
      else helpers.showToast('Hãy bật bật lửa rồi kéo lại gần bấc đèn cồn để châm lửa!', 'info');
      return { consumed: true };
    }
    if (expId === 'tn1' && helpers.hitBox(p.x, p.y, d.spoon.x, d.spoon.y, 95 * pad, 115 * pad)) {
      return { target: 'b18_spoon', obj: d.spoon };
    }
    if (expId === 'tn2' && helpers.hitBox(p.x, p.y, d.wire.x, d.wire.y, 95 * pad, 125 * pad)) {
      return { target: 'b18_wire', obj: d.wire };
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'b18_spoon') { this.s.tn1.spoon.x = nx; this.s.tn1.spoon.y = ny; }
    else if (target === 'b18_wire') { this.s.tn2.wire.x = nx; this.s.tn2.wire.y = ny; }
    else if (target === 'b18_tn1_lighter') { this.s.tn1.lighter.x = nx; this.s.tn1.lighter.y = ny; }
    else if (target === 'b18_tn2_lighter') { this.s.tn2.lighter.x = nx; this.s.tn2.lighter.y = ny; }
  },

  onPointerUp(target, moved) {
    if ((target === 'b18_tn1_lighter' || target === 'b18_tn2_lighter') && !moved) {
      const expId = target.includes('tn1') ? 'tn1' : 'tn2';
      const l = this.s[expId].lighter; l.on = !l.on;
      if (l.on) { l.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s[expId];
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm đèn cồn)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
    if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 88, 124)) return { text: d.lamp.on ? 'Đèn cồn đang cháy (Chạm tắt)' : 'Đèn cồn (Dùng bật lửa để châm)', x: d.lamp.x, y: d.lamp.y - 82, grab: true };
    if (expId === 'tn1' && helpers.hitBox(p.x, p.y, d.spoon.x, d.spoon.y, 90, 110)) return { text: 'Muỗng sắt chứa mẩu Na (Kéo hơ lửa rồi đưa vào bình Cl₂)', x: d.spoon.x, y: d.spoon.y - 70, grab: true };
    if (expId === 'tn2' && helpers.hitBox(p.x, p.y, d.wire.x, d.wire.y, 90, 120)) return { text: 'Dây sắt hình lò xo (Kéo đốt đỏ rồi đưa vào bình Cl₂)', x: d.wire.x, y: d.wire.y - 75, grab: true };
    if (helpers.hitBox(p.x, p.y, d.jar.x, d.jar.y, 130, 185)) return { text: 'Bình đựng khí Chlorine (Cl₂ — màu vàng lục)', x: d.jar.x, y: d.jar.y - 110, grab: false };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s[expId];
    if (!d.lamp.on && !d.run.reacted) {
      if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
      d.lighter.x = damp(d.lighter.x, d.lamp.x + 4, 4.6, dt);
      d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.6, dt);
      return;
    }
    d.lighter.on = false;
    d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
    d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    if (expId === 'tn1') {
      if (!d.run.naMelted) {
        d.spoon.x = damp(d.spoon.x, d.lamp.x + 12, 4.5, dt);
        d.spoon.y = damp(d.spoon.y, d.lamp.y - 98, 4.5, dt);
        return;
      }
      if (!d.run.reacted) {
        d.spoon.x = damp(d.spoon.x, d.jar.x, 4.5, dt);
        d.spoon.y = damp(d.spoon.y, d.jar.y - 25, 4.5, dt);
        return;
      }
      d.lamp.on = false;
      helpers.stopAutoDemo();
    } else {
      if (!d.run.feHot) {
        d.wire.x = damp(d.wire.x, d.lamp.x + 12, 4.5, dt);
        d.wire.y = damp(d.wire.y, d.lamp.y - 95, 4.5, dt);
        return;
      }
      if (!d.run.reacted) {
        d.wire.x = damp(d.wire.x, d.jar.x, 4.5, dt);
        d.wire.y = damp(d.wire.y, d.jar.y - 25, 4.5, dt);
        return;
      }
      d.lamp.on = false;
      helpers.stopAutoDemo();
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s[expId];
    d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
    if (d.lighter.on && !d.lamp.on && Math.hypot(d.lighter.x - 4 - d.lamp.x, (d.lighter.y - 52) - (d.lamp.y - 42)) < 56) {
      d.lamp.on = true; d.run.lampLit = true; LabAudio.playIgnite();
    }
    if (dragTarget !== `b18_${expId}_lighter` && !autoActive) {
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    }
    LabAudio.setFlame(d.lamp.on, false);
    if (expId === 'tn1') {
      const sp = d.spoon, jar = d.jar;
      const overFlame = d.lamp.on && Math.abs(sp.x - d.lamp.x) < 62 && sp.y > d.lamp.y - 150 && sp.y < d.lamp.y - 45;
      if (overFlame) {
        sp.heat = Math.min(1, sp.heat + dt * 0.65);
        if (sp.heat >= 0.92 && !d.run.naMelted) {
          sp.melted = true; d.run.naMelted = true;
          helpers.showToast('Mẩu Na đã nóng chảy! Đưa nhanh vào bình khí Cl₂.', 'info');
        }
      }
      const inJar = Math.abs(sp.x - jar.x) < 62 && Math.abs(sp.y - jar.y) < 95;
      sp.inJar = inJar && sp.melted;
      if (inJar && !sp.melted && dragTarget === 'b18_spoon' && !sp._unheatedWarned) {
        sp._unheatedWarned = true;
        helpers.showToast('Hãy đun nóng chảy mẩu Na trên đèn cồn trước khi đưa vào bình Cl₂!', 'warn');
      } else if (!inJar) {
        sp._unheatedWarned = false;
      }
      if (inJar && sp.melted && !jar.done) {
        jar.reactT = Math.min(1, jar.reactT + dt * 0.52);
        jar.saltCoat = Math.min(1, jar.saltCoat + dt * 0.45);
        jar.gasAlpha = Math.max(0.08, jar.gasAlpha - dt * 0.32);
        if (Math.random() < 0.5) helpers.spawnParticle(jar.x + (Math.random() - 0.5) * 40, jar.y + (Math.random() - 0.5) * 35, 'spark');
        if (Math.random() < 0.45) helpers.spawnParticle(jar.x + (Math.random() - 0.5) * 54, jar.y - 10, 'smoke');
        if (jar.reactT >= 0.98) {
          jar.done = true; d.run.reacted = true;
          helpers.unlock('b18_naCl2', '2Na + Cl₂ —t°→ 2NaCl (tinh thể muối trắng)!');
        }
      }
      if (dragTarget !== 'b18_spoon' && !autoActive && !sp.inJar) {
        sp.x = damp(sp.x, sp.hx, 5.5, dt); sp.y = damp(sp.y, sp.hy, 5.5, dt);
      }
    } else {
      const wr = d.wire, jar = d.jar;
      const overFlame = d.lamp.on && Math.abs(wr.x - d.lamp.x) < 62 && wr.y > d.lamp.y - 150 && wr.y < d.lamp.y - 45;
      if (overFlame) {
        wr.heat = Math.min(1, wr.heat + dt * 0.65);
        if (wr.heat >= 0.92 && !d.run.feHot) {
          wr.redHot = true; d.run.feHot = true;
          helpers.showToast('Đầu dây sắt đã nóng đỏ! Đưa nhanh vào bình khí Cl₂.', 'info');
        }
      }
      const inJar = Math.abs(wr.x - jar.x) < 62 && Math.abs(wr.y - jar.y) < 95;
      wr.inJar = inJar && wr.redHot;
      if (inJar && !wr.redHot && dragTarget === 'b18_wire' && !wr._unheatedWarned) {
        wr._unheatedWarned = true;
        helpers.showToast('Hãy đốt đầu dây sắt nóng đỏ trên đèn cồn trước khi đưa vào bình Cl₂!', 'warn');
      } else if (!inJar) {
        wr._unheatedWarned = false;
      }
      if (inJar && wr.redHot && !jar.done) {
        jar.reactT = Math.min(1, jar.reactT + dt * 0.52);
        jar.brownSmoke = Math.min(1, jar.brownSmoke + dt * 0.48);
        jar.gasAlpha = Math.max(0.08, jar.gasAlpha - dt * 0.30);
        if (Math.random() < 0.55) helpers.spawnParticle(jar.x + (Math.random() - 0.5) * 44, jar.y + (Math.random() - 0.5) * 38, 'spark');
        if (jar.reactT >= 0.98) {
          jar.done = true; d.run.reacted = true;
          helpers.unlock('b18_feCl2', '2Fe + 3Cl₂ —t°→ 2FeCl₃ (khói nâu đỏ)!');
        }
      }
      if (dragTarget !== 'b18_wire' && !autoActive && !wr.inJar) {
        wr.x = damp(wr.x, wr.hx, 5.5, dt); wr.y = damp(wr.y, wr.hy, 5.5, dt);
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const d = this.s[expId], jar = d.jar;
    if (dragTarget === `b18_${expId}_lighter`) drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 42);
    drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.96, 0, 0, nowMs);
    if (Math.abs(d.lighter.x - d.lamp.x) > 105 && Math.abs(d.lighter.x - jar.x) > 140) {
      drawReadoutPill(ctx, d.lighter.x, 464, d.lighter.on ? 'Bật lửa cháy' : 'Bật lửa', d.lighter.on ? 'hot' : 'normal', isDark, 84);
    }
    drawSpiritLamp(ctx, d.lamp, isDark, nowMs);

    // Draw Cl2 Gas Jar
    ctx.save();
    ctx.translate(jar.x, jar.y);
    // Cl2 yellow-green gas fill
    const gasGrad = ctx.createRadialGradient(0, 10, 12, 0, 10, 88);
    gasGrad.addColorStop(0, `rgba(190, 235, 95, ${jar.gasAlpha * 0.58})`);
    gasGrad.addColorStop(1, `rgba(145, 200, 65, ${jar.gasAlpha * 0.28})`);
    ctx.fillStyle = gasGrad;
    roundRect(ctx, -56, -74, 112, 168, [10, 10, 22, 22], true, false);

    // Reaction product inside jar
    if (expId === 'tn1' && jar.saltCoat > 0.02) {
      ctx.fillStyle = `rgba(248, 250, 252, ${jar.saltCoat * 0.72})`;
      roundRect(ctx, -54, -68, 108, 160, [8, 8, 20, 20], true, false);
      if (jar.reactT > 0.05 && jar.reactT < 0.98) {
        if (ParticleSprites.warmFlame) {
          ctx.save(); ctx.globalAlpha = 0.92;
          ctx.drawImage(ParticleSprites.warmFlame, -58, -58, 116, 116);
          ctx.restore();
        } else {
          ctx.fillStyle = 'rgba(251, 191, 36, 0.55)';
          ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (expId === 'tn2' && jar.brownSmoke > 0.02) {
      const brGrad = ctx.createRadialGradient(0, 0, 10, 0, 10, 85);
      brGrad.addColorStop(0, `rgba(180, 62, 26, ${jar.brownSmoke * 0.78})`);
      brGrad.addColorStop(1, `rgba(124, 45, 18, ${jar.brownSmoke * 0.52})`);
      ctx.fillStyle = brGrad;
      roundRect(ctx, -54, -68, 108, 160, [8, 8, 20, 20], true, false);
      if (jar.reactT > 0.05 && jar.reactT < 0.98) {
        if (ParticleSprites.warmFlame) {
          ctx.save(); ctx.globalAlpha = 0.88;
          ctx.drawImage(ParticleSprites.warmFlame, -52, -52, 104, 104);
          ctx.restore();
        } else {
          ctx.fillStyle = 'rgba(249, 115, 22, 0.55)';
          ctx.beginPath(); ctx.arc(0, 0, 48, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    // Glass outline
    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.62)' : 'rgba(51,65,85,0.52)';
    ctx.lineWidth = 2.6;
    roundRect(ctx, -58, -76, 116, 172, [10, 10, 24, 24], false, true);
    roundRect(ctx, -40, -96, 80, 22, 6, false, true);
    // Label
    ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.font = `700 13px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(jar.done ? (expId === 'tn1' ? 'Muối NaCl trắng' : 'Khói nâu đỏ FeCl₃') : 'Bình khí Cl₂', 0, 118);
    ctx.restore();

    // Draw Spoon with Na or Fe spiral wire
    if (expId === 'tn1') {
      const sp = d.spoon;
      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -68); ctx.lineTo(0, 24); ctx.stroke();
      ctx.fillStyle = '#475569';
      ctx.beginPath(); ctx.arc(0, 28, 14, 0, Math.PI); ctx.fill();
      // Na piece
      ctx.fillStyle = sp.melted ? '#fde047' : '#cbd5e1';
      ctx.beginPath(); ctx.arc(0, 22, sp.melted ? 9 : 8, 0, Math.PI * 2); ctx.fill();
      if (sp.heat > 0.2) {
        ctx.fillStyle = `rgba(251, 146, 60, ${sp.heat * 0.55})`;
        ctx.beginPath(); ctx.arc(0, 22, 16, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(sp.melted ? 'Na nóng chảy' : 'Muỗng sắt + Na', 0, -78);
      ctx.restore();
    } else {
      const wr = d.wire;
      ctx.save();
      ctx.translate(wr.x, wr.y);
      // Handle
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, -72); ctx.lineTo(0, -10); ctx.stroke();
      // Spiral iron wire
      ctx.strokeStyle = wr.redHot ? '#fb923c' : '#475569';
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      for (let i = 0; i <= 26; i++) {
        const yy = -10 + i * 2.2;
        const xx = Math.sin(i * 1.1) * 10;
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.stroke();
      if (wr.heat > 0.25) {
        if (ParticleSprites.warmFlame) {
          ctx.save(); ctx.globalAlpha = wr.heat * 0.85;
          ctx.drawImage(ParticleSprites.warmFlame, -22, 20, 44, 44);
          ctx.restore();
        } else {
          ctx.fillStyle = `rgba(251, 146, 60, ${wr.heat * 0.65})`;
          ctx.beginPath(); ctx.arc(0, 42, 18, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(wr.redHot ? 'Dây sắt nóng đỏ' : 'Dây sắt lò xo', 0, -82);
      ctx.restore();
    }
  }
};

/* --------------------------------------------------------------------------
   BÀI 19: DÃY HOẠT ĐỘNG HÓA HỌC (SGK KHTN 9 KNTT · tr.92–93)
   -------------------------------------------------------------------------- */
const LabBai19 = {
  s: {},

  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = {
        basin: { x: 290, y: 360, hasNa: false, reactT: 0 },
        t1: { x: 560, y: 332, hasFe: false },
        t2: { x: 720, y: 332, hasCu: false },
        na: { x: 290, y: 195, hx: 290, hy: 195, dropped: false },
        fe: { x: 560, y: 195, hx: 560, hy: 195, dropped: false },
        cu: { x: 720, y: 195, hx: 720, hy: 195, dropped: false },
        mgDone: false,
        run: { naDone: false, feDone: false, cuDone: false, unlocked: false }
      };
    }
    if (!expId || expId === 'tn2') {
      this.s.tn2 = {
        t1: { x: 380, y: 332, hasFe: false, fizzT: 0 },
        t2: { x: 630, y: 332, hasCu: false },
        fe: { x: 380, y: 190, hx: 380, hy: 190, dropped: false },
        cu: { x: 630, y: 190, hx: 630, hy: 190, dropped: false },
        run: { feDone: false, cuDone: false, unlocked: false }
      };
    }
    if (!expId || expId === 'tn3') {
      this.s.tn3 = {
        tube: { x: 540, y: 332, hasCu: false, reactT: 0 },
        cuWire: { x: 300, y: 295, hx: 300, hy: 295, inTube: false },
        run: { dipped: false, silverDone: false }
      };
    }
  },

  getChecklist(expId) {
    if (expId === 'tn1') {
      const r = this.s.tn1.run;
      return [
        { label: 'Thả mẩu Na vào chậu nước (phản ứng mạnh, sủi bọt khí H₂)', done: !!r.naDone },
        { label: 'Thả đinh sắt (Fe) vào ống nghiệm (1) đựng nước (không phản ứng)', done: !!r.feDone },
        { label: 'Thả dây đồng (Cu) vào ống nghiệm (2) đựng nước (không phản ứng)', done: !!r.cuDone }
      ];
    }
    if (expId === 'tn2') {
      const r = this.s.tn2.run;
      return [
        { label: 'Thả đinh sắt (Fe) vào ống (1) đựng HCl → sủi bọt khí H₂', done: !!r.feDone },
        { label: 'Thả dây đồng (Cu) vào ống (2) đựng HCl → không phản ứng', done: !!r.cuDone }
      ];
    }
    const r = this.s.tn3.run;
    return [
      { label: 'Kéo dây đồng lò xo nhúng vào ống nghiệm đựng AgNO₃ 2%', done: !!r.dipped },
      { label: 'Quan sát bạc (Ag) bám trên dây đồng & dung dịch hóa xanh lam', done: !!r.silverDone }
    ];
  },

  isCompleted(expId, unlocked) {
    if (expId === 'tn1') return !!unlocked.b19_water;
    if (expId === 'tn2') return !!unlocked.b19_acid;
    return !!unlocked.b19_salt;
  },

  getNextStep(expId) {
    if (expId === 'tn1') {
      const d = this.s.tn1;
      if (!d.na.dropped) return { text: 'Kéo mẩu natri (Na) thả vào chậu thủy tinh đựng nước.', from: { x: d.na.x, y: d.na.y }, to: { x: d.basin.x, y: d.basin.y - 10 } };
      if (!d.fe.dropped) return { text: 'Kéo đinh sắt (Fe) thả vào ống nghiệm (1) đựng nước.', from: { x: d.fe.x, y: d.fe.y }, to: { x: d.t1.x, y: d.t1.y - 60 } };
      if (!d.cu.dropped) return { text: 'Kéo dây đồng (Cu) thả vào ống nghiệm (2) đựng nước.', from: { x: d.cu.x, y: d.cu.y }, to: { x: d.t2.x, y: d.t2.y - 60 } };
      return { text: 'Hoàn thành! Chỉ có Na phản ứng với nước ở nhiệt độ thường → Na hoạt động mạnh hơn Fe và Cu.', from: null, to: null };
    }
    if (expId === 'tn2') {
      const d = this.s.tn2;
      if (!d.fe.dropped) return { text: 'Kéo đinh sắt (Fe) thả vào ống nghiệm (1) đựng dung dịch HCl.', from: { x: d.fe.x, y: d.fe.y }, to: { x: d.t1.x, y: d.t1.y - 60 } };
      if (!d.cu.dropped) return { text: 'Kéo dây đồng (Cu) thả vào ống nghiệm (2) đựng dung dịch HCl.', from: { x: d.cu.x, y: d.cu.y }, to: { x: d.t2.x, y: d.t2.y - 60 } };
      return { text: 'Hoàn thành! Fe đẩy được khí H₂ khỏi dung dịch HCl còn Cu không phản ứng → Fe > H > Cu.', from: null, to: null };
    }
    const d = this.s.tn3;
    if (!d.cuWire.inTube) return { text: 'Kéo dây đồng lò xo nhúng vào ống nghiệm chứa dung dịch AgNO₃ 2%.', from: { x: d.cuWire.x, y: d.cuWire.y }, to: { x: d.tube.x, y: d.tube.y - 25 } };
    if (!d.run.silverDone) return { text: 'Quan sát lớp kim loại bạc (Ag) bám trên dây đồng và dung dịch dần chuyển xanh lam...', from: null, to: null };
    return { text: 'Hoàn thành! Cu đẩy được Ag khỏi AgNO₃ → Cu > Ag (Na, Fe, H, Cu, Ag).', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (!d.na.dropped && helpers.hitBox(p.x, p.y, d.na.x, d.na.y, 70 * pad, 60 * pad)) return { target: 'b19_na', obj: d.na };
      if (!d.fe.dropped && helpers.hitBox(p.x, p.y, d.fe.x, d.fe.y, 70 * pad, 70 * pad)) return { target: 'b19_fe1', obj: d.fe };
      if (d.fe.dropped && helpers.hitBox(p.x, p.y, d.t1.x, d.t1.y, 64 * pad, 160 * pad)) {
        d.fe.dropped = false; d.t1.hasFe = false; d.fe.x = d.t1.x; d.fe.y = d.t1.y;
        return { target: 'b19_fe1', obj: d.fe };
      }
      if (!d.cu.dropped && helpers.hitBox(p.x, p.y, d.cu.x, d.cu.y, 70 * pad, 70 * pad)) return { target: 'b19_cu1', obj: d.cu };
      if (d.cu.dropped && helpers.hitBox(p.x, p.y, d.t2.x, d.t2.y, 64 * pad, 160 * pad)) {
        d.cu.dropped = false; d.t2.hasCu = false; d.cu.x = d.t2.x; d.cu.y = d.t2.y;
        return { target: 'b19_cu1', obj: d.cu };
      }
    } else if (expId === 'tn2') {
      if (!d.fe.dropped && helpers.hitBox(p.x, p.y, d.fe.x, d.fe.y, 75 * pad, 75 * pad)) return { target: 'b19_fe2', obj: d.fe };
      if (!d.cu.dropped && helpers.hitBox(p.x, p.y, d.cu.x, d.cu.y, 75 * pad, 75 * pad)) return { target: 'b19_cu2', obj: d.cu };
      if (d.cu.dropped && helpers.hitBox(p.x, p.y, d.t2.x, d.t2.y, 64 * pad, 160 * pad)) {
        d.cu.dropped = false; d.t2.hasCu = false; d.cu.x = d.t2.x; d.cu.y = d.t2.y;
        return { target: 'b19_cu2', obj: d.cu };
      }
    } else if (expId === 'tn3') {
      if (helpers.hitBox(p.x, p.y, d.cuWire.x, d.cuWire.y, 95 * pad, 125 * pad)) return { target: 'b19_cu3', obj: d.cuWire };
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'b19_na') { this.s.tn1.na.x = nx; this.s.tn1.na.y = ny; }
    else if (target === 'b19_fe1') { this.s.tn1.fe.x = nx; this.s.tn1.fe.y = ny; }
    else if (target === 'b19_cu1') { this.s.tn1.cu.x = nx; this.s.tn1.cu.y = ny; }
    else if (target === 'b19_fe2') { this.s.tn2.fe.x = nx; this.s.tn2.fe.y = ny; }
    else if (target === 'b19_cu2') { this.s.tn2.cu.x = nx; this.s.tn2.cu.y = ny; }
    else if (target === 'b19_cu3') {
      const d = this.s.tn3;
      d.cuWire.x = nx; d.cuWire.y = ny;
      if (Math.hypot(nx - d.tube.x, ny - d.tube.y) > 90) d.cuWire.inTube = false;
    }
  },

  onPointerUp() {},

  onHover(expId, p, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (!d.na.dropped && helpers.hitBox(p.x, p.y, d.na.x, d.na.y, 65, 55)) return { text: 'Mẩu natri (Na) — Kéo thả vào chậu nước', x: d.na.x, y: d.na.y - 42, grab: true };
      if (!d.fe.dropped && helpers.hitBox(p.x, p.y, d.fe.x, d.fe.y, 65, 65)) return { text: 'Đinh sắt (Fe) — Kéo thả vào ống (1)', x: d.fe.x, y: d.fe.y - 46, grab: true };
      if (!d.cu.dropped && helpers.hitBox(p.x, p.y, d.cu.x, d.cu.y, 65, 65)) return { text: 'Dây đồng (Cu) — Kéo thả vào ống (2)', x: d.cu.x, y: d.cu.y - 46, grab: true };
    } else if (expId === 'tn2') {
      if (!d.fe.dropped && helpers.hitBox(p.x, p.y, d.fe.x, d.fe.y, 68, 68)) return { text: 'Đinh sắt (Fe) — Kéo thả vào ống HCl (1)', x: d.fe.x, y: d.fe.y - 46, grab: true };
      if (!d.cu.dropped && helpers.hitBox(p.x, p.y, d.cu.x, d.cu.y, 68, 68)) return { text: 'Dây đồng (Cu) — Kéo thả vào ống HCl (2)', x: d.cu.x, y: d.cu.y - 46, grab: true };
    } else if (expId === 'tn3') {
      if (helpers.hitBox(p.x, p.y, d.cuWire.x, d.cuWire.y, 88, 118)) return { text: d.cuWire.inTube ? 'Dây đồng (Kéo nhấc khỏi ống)' : 'Dây đồng lò xo — Kéo nhúng vào ống AgNO₃ 2%', x: d.cuWire.x, y: d.cuWire.y - 72, grab: true };
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (!d.na.dropped) { d.na.x = damp(d.na.x, d.basin.x, 4.8, dt); d.na.y = damp(d.na.y, d.basin.y - 10, 4.8, dt); return; }
      if (!d.fe.dropped) { d.fe.x = damp(d.fe.x, d.t1.x, 4.8, dt); d.fe.y = damp(d.fe.y, d.t1.y - 50, 4.8, dt); return; }
      if (!d.cu.dropped) { d.cu.x = damp(d.cu.x, d.t2.x, 4.8, dt); d.cu.y = damp(d.cu.y, d.t2.y - 50, 4.8, dt); return; }
      if (d.run.naDone && d.run.feDone && d.run.cuDone) helpers.stopAutoDemo();
    } else if (expId === 'tn2') {
      if (!d.fe.dropped) { d.fe.x = damp(d.fe.x, d.t1.x, 4.8, dt); d.fe.y = damp(d.fe.y, d.t1.y - 50, 4.8, dt); return; }
      if (!d.cu.dropped) { d.cu.x = damp(d.cu.x, d.t2.x, 4.8, dt); d.cu.y = damp(d.cu.y, d.t2.y - 50, 4.8, dt); return; }
      if (d.run.feDone && d.run.cuDone) helpers.stopAutoDemo();
    } else {
      if (!d.cuWire.inTube) { d.cuWire.x = damp(d.cuWire.x, d.tube.x, 4.8, dt); d.cuWire.y = damp(d.cuWire.y, d.tube.y - 15, 4.8, dt); return; }
      if (d.run.silverDone) helpers.stopAutoDemo();
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (!d.na.dropped && Math.abs(d.na.x - d.basin.x) < 88 && Math.abs(d.na.y - d.basin.y) < 70) {
        if (!autoActive && helpers.minigameEnabled && dragTarget === 'b19_na' && !LabMinigame.active && !d.mgDone) {
          helpers.cancelDrag();
          d.na.x = d.na.hx; d.na.y = d.na.hy;
          LabMinigame.open({
            mode: 'dish_solid_topdown',
            solidKind: 'na',
            title: 'Thả mẩu Sodium (Na) vào chậu nước',
            subtitle: 'Góc nhìn cận cảnh · Canh đúng vùng xanh lá để kẹp & thả mẩu Na an toàn',
            actionLabel: 'THẢ MẨU Na',
            hitText: 'Na chạy tròn trên mặt nước, sủi bọt khí H₂ mạnh!',
            needed: 1,
            speed: 0.88,
            zoneWidth: 0.32,
            onHit: () => {
              d.na.dropped = true; d.basin.hasNa = true; LabAudio.playDrop();
              helpers.showToast('Na chạy tròn trên mặt nước, sủi bọt khí H₂ mạnh!', 'info');
            },
            onComplete: () => { d.mgDone = true; },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        d.na.dropped = true; d.basin.hasNa = true; LabAudio.playDrop();
        helpers.showToast('Na chạy tròn trên mặt nước, sủi bọt khí H₂ mạnh!', 'info');
      }
      if (!d.fe.dropped && dragTarget !== 'b19_fe1' && Math.abs(d.fe.x - d.t1.x) < 46 && Math.abs(d.fe.y - (d.t1.y - 40)) < 75) {
        d.fe.dropped = true; d.t1.hasFe = true; d.run.feDone = true; LabAudio.playDrop();
      }
      if (!d.cu.dropped && dragTarget !== 'b19_cu1' && Math.abs(d.cu.x - d.t2.x) < 46 && Math.abs(d.cu.y - (d.t2.y - 40)) < 75) {
        d.cu.dropped = true; d.t2.hasCu = true; d.run.cuDone = true; LabAudio.playDrop();
      }
      if (d.basin.hasNa && d.basin.reactT < 1) {
        d.basin.reactT = Math.min(1, d.basin.reactT + dt * 0.42);
        LabAudio.setFizz(true, true);
        if (Math.random() < 0.6) {
          helpers.spawn({
            type: 'bubble',
            x: d.basin.x + Math.sin(d.basin.reactT * 18) * 35 + (Math.random() - 0.5) * 14,
            y: d.basin.y + 8 + Math.random() * 14,
            vx: (Math.random() - 0.5) * 16, vy: -34 - Math.random() * 24,
            size: 2.5 + Math.random() * 2, color: 'rgba(226, 232, 240, 0.85)',
            life: 0.65, decay: 1.1, surfaceY: d.basin.y - 24
          });
        }
        if (d.basin.reactT >= 0.95) { d.run.naDone = true; LabAudio.setFizz(false); }
      } else {
        LabAudio.setFizz(false);
      }
      if (d.run.naDone && d.run.feDone && d.run.cuDone && !d.run.unlocked) {
        d.run.unlocked = true;
        helpers.unlock('b19_water', 'Hoàn thành TN 1: Na phản ứng với nước, Fe & Cu không phản ứng!');
      }
      if (!d.na.dropped && dragTarget !== 'b19_na' && !autoActive) { d.na.x = damp(d.na.x, d.na.hx, 6, dt); d.na.y = damp(d.na.y, d.na.hy, 6, dt); }
      if (!d.fe.dropped && dragTarget !== 'b19_fe1' && !autoActive) { d.fe.x = damp(d.fe.x, d.fe.hx, 6, dt); d.fe.y = damp(d.fe.y, d.fe.hy, 6, dt); }
      if (!d.cu.dropped && dragTarget !== 'b19_cu1' && !autoActive) { d.cu.x = damp(d.cu.x, d.cu.hx, 6, dt); d.cu.y = damp(d.cu.y, d.cu.hy, 6, dt); }
    } else if (expId === 'tn2') {
      if (!d.fe.dropped && Math.abs(d.fe.x - d.t1.x) < 48 && Math.abs(d.fe.y - (d.t1.y - 40)) < 75) {
        d.fe.dropped = true; d.t1.hasFe = true; LabAudio.playDrop();
        helpers.showToast('Đinh sắt sủi bọt khí H₂ liên tục trong dung dịch HCl!', 'info');
      }
      if (!d.cu.dropped && Math.abs(d.cu.x - d.t2.x) < 48 && Math.abs(d.cu.y - (d.t2.y - 40)) < 75) {
        d.cu.dropped = true; d.t2.hasCu = true; d.run.cuDone = true; LabAudio.playDrop();
        helpers.showToast('Dây đồng không phản ứng với dung dịch HCl.', 'info');
      }
      if (d.t1.hasFe) {
        d.t1.fizzT = Math.min(1, d.t1.fizzT + dt * 0.45);
        LabAudio.setFizz(d.t1.fizzT < 0.96, false);
        if (d.t1.fizzT < 0.98 && Math.random() < 0.5) {
          helpers.spawn({
            type: 'bubble',
            x: d.t1.x + (Math.random() - 0.5) * 18, y: d.t1.y + 52,
            vx: (Math.random() - 0.5) * 12, vy: -38 - Math.random() * 24,
            size: 2.3 + Math.random() * 1.9, color: 'rgba(226, 232, 240, 0.85)',
            life: 0.7, decay: 1.05, surfaceY: d.t1.y - 10
          });
        }
        if (d.t1.fizzT >= 0.92) d.run.feDone = true;
      } else {
        LabAudio.setFizz(false);
      }
      if (d.run.feDone && d.run.cuDone && !d.run.unlocked) {
        d.run.unlocked = true;
        helpers.unlock('b19_acid', 'Hoàn thành TN 2: Fe đẩy được H₂ khỏi HCl, Cu không phản ứng (Fe > H > Cu)!');
      }
      if (!d.fe.dropped && dragTarget !== 'b19_fe2' && !autoActive) { d.fe.x = damp(d.fe.x, d.fe.hx, 6, dt); d.fe.y = damp(d.fe.y, d.fe.hy, 6, dt); }
      if (!d.cu.dropped && dragTarget !== 'b19_cu2' && !autoActive) { d.cu.x = damp(d.cu.x, d.cu.hx, 6, dt); d.cu.y = damp(d.cu.y, d.cu.hy, 6, dt); }
    } else {
      const w = d.cuWire, tb = d.tube;
      if (!w.inTube && dragTarget !== 'b19_cu3' && Math.abs(w.x - tb.x) < 52 && Math.abs(w.y - (tb.y - 20)) < 85) {
        w.inTube = true; w.x = tb.x; w.y = tb.y + 10; tb.hasCu = true; d.run.dipped = true;
        LabAudio.playDrop();
        helpers.showToast('Đã nhúng dây đồng vào dung dịch AgNO₃ 2%. Hãy quan sát!', 'info');
      }
      if (tb.hasCu && tb.reactT < 1) {
        tb.reactT = Math.min(1, tb.reactT + dt * 0.34);
        if (tb.reactT >= 0.96 && !d.run.silverDone) {
          d.run.silverDone = true;
          helpers.unlock('b19_salt', 'Cu + 2AgNO₃ → Cu(NO₃)₂ (xanh lam) + 2Ag (bạc bám ngoài dây đồng)!');
        }
      }
      if (!w.inTube && dragTarget !== 'b19_cu3' && !autoActive) {
        w.x = damp(w.x, w.hx, 6, dt); w.y = damp(w.y, w.hy, 6, dt);
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const d = this.s[expId];
    const drawSimpleTube = (x, y, liqColor, label, sub) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = liqColor;
      roundRect(ctx, -24, -10, 48, 102, [4, 4, 24, 24], true, false);
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.65)' : 'rgba(51,65,85,0.55)';
      ctx.lineWidth = 2.4;
      roundRect(ctx, -26, -86, 52, 180, [4, 4, 26, 26], false, true);
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(label, 0, 114);
      if (sub) {
        ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
        ctx.font = `600 11.5px ${FONT}`;
        ctx.fillText(sub, 0, 132);
      }
      ctx.restore();
    };

    if (expId === 'tn1') {
      // Water basin
      const b = d.basin;
      ctx.save(); ctx.translate(b.x, b.y);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
      roundRect(ctx, -96, -24, 192, 92, [6, 6, 18, 18], true, false);
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.65)' : 'rgba(51,65,85,0.55)';
      ctx.lineWidth = 2.5;
      roundRect(ctx, -98, -44, 196, 114, [6, 6, 20, 20], false, true);
      if (b.hasNa && b.reactT < 0.98) {
        const nx = Math.sin(b.reactT * 18) * 42;
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.arc(nx, -22, Math.max(2, 9 * (1 - b.reactT * 0.8)), 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Chậu nước (H₂O)', 0, 90);
      ctx.restore();

      drawSimpleTube(d.t1.x, d.t1.y, 'rgba(56, 189, 248, 0.24)', 'Ống (1) — Nước', d.t1.hasFe ? 'Không phản ứng' : '');
      drawSimpleTube(d.t2.x, d.t2.y, 'rgba(56, 189, 248, 0.24)', 'Ống (2) — Nước', d.t2.hasCu ? 'Không phản ứng' : '');

      if (d.t1.hasFe) {
        ctx.save();
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(d.t1.x - 8, d.t1.y + 72); ctx.lineTo(d.t1.x + 10, d.t1.y + 38); ctx.stroke();
        ctx.restore();
      }
      if (d.t2.hasCu) {
        ctx.save();
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(d.t2.x - 8, d.t2.y + 72); ctx.lineTo(d.t2.x + 10, d.t2.y + 38); ctx.stroke();
        ctx.restore();
      }

      // Amber sodium storage jar + forceps on bench (Bài 19 TN1)
      drawAmberSodiumJar(ctx, { x: 135, y: 372, lidOpen: true, lidX: 135, lidY: 432, flare: 0 });
      drawStainlessForceps(ctx, 845, 385, null);

      // Draggable pieces
      if (!d.na.dropped) {
        ctx.save(); ctx.translate(d.na.x, d.na.y);
        ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
        roundRect(ctx, -14, -12, 28, 24, 6, true, true);
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText('Mẩu Na', 0, -20);
        ctx.restore();
      }
      if (!d.fe.dropped) {
        ctx.save(); ctx.translate(d.fe.x, d.fe.y);
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-16, 14); ctx.lineTo(16, -14); ctx.stroke();
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText('Đinh sắt (Fe)', 0, -24);
        ctx.restore();
      }
      if (!d.cu.dropped) {
        ctx.save(); ctx.translate(d.cu.x, d.cu.y);
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-16, 14); ctx.lineTo(16, -14); ctx.stroke();
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText('Dây đồng (Cu)', 0, -24);
        ctx.restore();
      }
    } else if (expId === 'tn2') {
      const feLiq = `rgba(${Math.round(140 - d.t1.fizzT * 40)}, 220, ${Math.round(190 - d.t1.fizzT * 30)}, ${0.24 + d.t1.fizzT * 0.22})`;
      drawSimpleTube(d.t1.x, d.t1.y, feLiq, 'Ống (1) — dd HCl', d.t1.hasFe ? 'Sủi bọt khí H₂' : '');
      drawSimpleTube(d.t2.x, d.t2.y, 'rgba(186, 230, 253, 0.24)', 'Ống (2) — dd HCl', d.t2.hasCu ? 'Không phản ứng' : '');
      if (d.t1.hasFe) {
        ctx.save();
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(d.t1.x - 8, d.t1.y + 72); ctx.lineTo(d.t1.x + 10, d.t1.y + 38); ctx.stroke();
        ctx.restore();
      }
      if (d.t2.hasCu) {
        ctx.save();
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(d.t2.x - 8, d.t2.y + 72); ctx.lineTo(d.t2.x + 10, d.t2.y + 38); ctx.stroke();
        ctx.restore();
      }
      if (!d.fe.dropped) {
        ctx.save(); ctx.translate(d.fe.x, d.fe.y);
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-16, 14); ctx.lineTo(16, -14); ctx.stroke();
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText('Đinh sắt (Fe)', 0, -24);
        ctx.restore();
      }
      if (!d.cu.dropped) {
        ctx.save(); ctx.translate(d.cu.x, d.cu.y);
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-16, 14); ctx.lineTo(16, -14); ctx.stroke();
        ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText('Dây đồng (Cu)', 0, -24);
        ctx.restore();
      }
    } else {
      const tb = d.tube, rt = tb.reactT;
      const liqColor = `rgba(${Math.round(220 - rt * 195)}, ${Math.round(236 - rt * 80)}, 252, ${0.22 + rt * 0.45})`;
      drawSimpleTube(tb.x, tb.y, liqColor, 'Ống nghiệm dd AgNO₃ 2%', rt > 0.5 ? 'Dung dịch hóa xanh lam Cu(NO₃)₂' : '');
      const w = d.cuWire;
      ctx.save(); ctx.translate(w.x, w.y);
      ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3.6;
      ctx.beginPath();
      for (let i = 0; i <= 26; i++) {
        const yy = -36 + i * 3.1;
        const xx = Math.sin(i * 1.15) * 9;
        if (i === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.stroke();
      if (w.inTube && rt > 0.1) {
        ctx.strokeStyle = `rgba(226, 232, 240, ${rt * 0.92})`;
        ctx.lineWidth = 5.4;
        ctx.beginPath();
        for (let i = 6; i <= 26; i++) {
          const yy = -36 + i * 3.1;
          const xx = Math.sin(i * 1.15) * 9;
          if (i === 6) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
        }
        ctx.stroke();
      }
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(w.inTube ? (rt > 0.6 ? 'Lớp bạc Ag bám ngoài' : 'Dây đồng trong AgNO₃') : 'Dây đồng lò xo', 0, -52);
      ctx.restore();
    }
  }
};

/* --------------------------------------------------------------------------
   BÀI 30: TINH BỘT VÀ CELLULOSE (SGK KHTN 9 KNTT · tr.136)
   -------------------------------------------------------------------------- */
const LabBai30 = {
  s: {},

  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = {
        starch: { x: 245, y: 365, hx: 245, hy: 365, angle: 0, pouring: false, capOpen: false, capX: 245, capY: 283 },
        tube: { x: 515, y: 342, ml: 0, targetMl: 5.0, pxPerMl: 15, iodineDrops: 0, dropCooldown: 0, bluePurple: 0 },
        dropper: { x: 760, y: 345, hx: 760, hy: 345 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        mgDone: false,
        run: { poured: false, iodineAdded: false }
      };
    }
    if (!expId || expId === 'tn2') {
      this.s.tn2 = {
        lighter: { x: 120, y: 412, hx: 120, hy: 412, on: false, spark: 0 },
        lamp: { x: 255, y: 412, hx: 255, hy: 412, on: false },
        beaker: { x: 255, y: 292, temp: 25, boiling: false },
        t1: { x: 525, y: 342, hx: 525, hy: 342, hclMl: 0, hasHCl: false, inBath: false, boilT: 0, hydrolyzed: false, iodine: false, bluePurple: 0 },
        t2: { x: 645, y: 342, hx: 645, hy: 342, inBath: false, boilT: 0, iodine: false, bluePurple: 0 },
        hcl: { x: 785, y: 368, hx: 785, hy: 368, angle: 0, pouring: false, capOpen: false, capX: 785, capY: 286 },
        dropper: { x: 880, y: 345, hx: 880, hy: 345 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        mgDone: false,
        run: { hclAdded: false, boiled: false, tested: false }
      };
    }
  },

  getChecklist(expId) {
    if (expId === 'tn1') {
      const r = this.s.tn1.run;
      return [
        { label: 'Mở nắp chai và rót 5 mL hồ tinh bột vào ống nghiệm', done: !!r.poured },
        { label: 'Dùng ống nhỏ giọt nhỏ dung dịch iodine vào → xuất hiện màu xanh tím', done: !!r.iodineAdded }
      ];
    }
    const r = this.s.tn2.run;
    return [
      { label: 'Thêm 1 mL dung dịch HCl 2 M vào ống nghiệm (1)', done: !!r.hclAdded },
      { label: 'Bật đèn cồn đun sôi nước và đặt cả 2 ống vào đun cách thủy', done: !!r.boiled },
      { label: 'Nhỏ dung dịch iodine vào cả 2 ống: ống (1) không đổi màu, ống (2) xanh tím', done: !!r.tested }
    ];
  },

  isCompleted(expId, unlocked) {
    return expId === 'tn1' ? !!unlocked.b30_iodine : !!unlocked.b30_hydrolysis;
  },

  getNextStep(expId) {
    if (expId === 'tn1') {
      const d = this.s.tn1;
      if (!d.starch.capOpen && !d.run.poured) return { text: 'Chạm vào nắp chai hồ tinh bột để mở nắp.', from: { x: d.starch.capX, y: d.starch.capY }, to: null };
      if (!d.run.poured) return { text: `Kéo chai hồ tinh bột lên miệng ống nghiệm rót 5 mL (${d.tube.ml.toFixed(1)} / 5,0 mL).`, from: { x: d.starch.x, y: d.starch.y }, to: { x: d.tube.x - 42, y: d.tube.y - 108 } };
      if (!d.run.iodineAdded) return { text: 'Kéo ống nhỏ giọt dung dịch iodine lên miệng ống nghiệm để nhỏ vài giọt.', from: { x: d.dropper.x, y: d.dropper.y }, to: { x: d.tube.x, y: d.tube.y - 100 } };
      return { text: 'Hoàn thành! Hồ tinh bột phản ứng với iodine tạo hợp chất có màu xanh tím đặc trưng.', from: null, to: null };
    }
    const d = this.s.tn2;
    if (!d.hcl.capOpen && !d.run.hclAdded && !d.run.boiled) return { text: 'Chạm vào nắp chai HCl 2 M để mở nắp.', from: { x: d.hcl.capX, y: d.hcl.capY }, to: null };
    if (!d.run.hclAdded && !d.run.boiled) return { text: 'Kéo chai HCl 2 M rót 1 mL vào ống nghiệm (1) chứa 3 mL hồ tinh bột.', from: { x: d.hcl.x, y: d.hcl.y }, to: { x: d.t1.x - 38, y: d.t1.y - 105 } };
    if (!d.lamp.on && !d.run.boiled) {
      if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa châm đèn cồn.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
      return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để đun sôi cốc nước 50 mL.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
    }
    if (!d.t1.inBath && !d.run.boiled) return { text: 'Kéo ống nghiệm (1) đặt vào cốc nước sôi để đun cách thủy.', from: { x: d.t1.x, y: d.t1.y }, to: { x: d.beaker.x - 24, y: d.beaker.y - 10 } };
    if (!d.t2.inBath && !d.run.boiled) return { text: 'Kéo ống nghiệm (2) đặt vào cốc nước sôi cùng ống (1).', from: { x: d.t2.x, y: d.t2.y }, to: { x: d.beaker.x + 24, y: d.beaker.y - 10 } };
    if (!d.run.boiled) return { text: 'Đang đun cách thủy 2 ống nghiệm trong nước sôi...', from: null, to: null };
    if (!d.t1.iodine) return { text: 'Kéo ống nhỏ giọt iodine nhỏ vào ống nghiệm (1) sau khi để nguội.', from: { x: d.dropper.x, y: d.dropper.y }, to: { x: d.t1.x, y: d.t1.y - 95 } };
    if (!d.t2.iodine) return { text: 'Kéo ống nhỏ giọt iodine nhỏ vào ống nghiệm (2) để so sánh.', from: { x: d.dropper.x, y: d.dropper.y }, to: { x: d.t2.x, y: d.t2.y - 95 } };
    if (!d.t1.hydrolyzed) return { text: 'Ống (1) chưa thêm HCl trước khi đun! Bấm "Làm lại" để thêm HCl trước.', from: null, to: null };
    return { text: 'Hoàn thành! Ống (1) có HCl thủy phân tinh bột nên không đổi màu.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.starch.capX, d.starch.capY, 52 * pad, 40 * pad)) {
        d.starch.capOpen = !d.starch.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.starch.x, d.starch.y, 82 * pad, 152 * pad)) return { target: 'b30_starch', obj: d.starch };
      if (helpers.hitBox(p.x, p.y, d.dropper.x, d.dropper.y, 68 * pad, 128 * pad)) return { target: 'b30_dropper1', obj: d.dropper };
      return null;
    }
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) {
      return { target: 'b30_lighter', obj: d.lighter };
    }
    if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 88 * pad, 125 * pad)) {
      if (d.lamp.on) { d.lamp.on = false; LabAudio.playGlassClick(); }
      else helpers.showToast('Hãy bật bật lửa rồi kéo lại gần bấc đèn cồn để châm lửa!', 'info');
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, d.hcl.capX, d.hcl.capY, 52 * pad, 40 * pad)) {
      d.hcl.capOpen = !d.hcl.capOpen; LabAudio.playGlassClick(); return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, d.hcl.x, d.hcl.y, 80 * pad, 150 * pad)) return { target: 'b30_hcl', obj: d.hcl };
    if (helpers.hitBox(p.x, p.y, d.dropper.x, d.dropper.y, 68 * pad, 128 * pad)) return { target: 'b30_dropper2', obj: d.dropper };
    if (helpers.hitBox(p.x, p.y, d.t1.x, d.t1.y, 62 * pad, 160 * pad)) return { target: 'b30_t1', obj: d.t1 };
    if (helpers.hitBox(p.x, p.y, d.t2.x, d.t2.y, 62 * pad, 160 * pad)) return { target: 'b30_t2', obj: d.t2 };
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'b30_starch') { this.s.tn1.starch.x = nx; this.s.tn1.starch.y = ny; }
    else if (target === 'b30_dropper1') { this.s.tn1.dropper.x = nx; this.s.tn1.dropper.y = ny; }
    else if (target === 'b30_hcl') { this.s.tn2.hcl.x = nx; this.s.tn2.hcl.y = ny; }
    else if (target === 'b30_dropper2') { this.s.tn2.dropper.x = nx; this.s.tn2.dropper.y = ny; }
    else if (target === 'b30_lighter') { this.s.tn2.lighter.x = nx; this.s.tn2.lighter.y = ny; }
    else if (target === 'b30_t1') { this.s.tn2.t1.x = nx; this.s.tn2.t1.y = ny; this.s.tn2.t1.inBath = false; }
    else if (target === 'b30_t2') { this.s.tn2.t2.x = nx; this.s.tn2.t2.y = ny; this.s.tn2.t2.inBath = false; }
  },

  onPointerUp(target, moved) {
    if (target === 'b30_lighter' && !moved) {
      const l = this.s.tn2.lighter; l.on = !l.on;
      if (l.on) { l.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.starch.capX, d.starch.capY, 46, 36)) return { text: d.starch.capOpen ? 'Nắp chai hồ tinh bột (Chạm đậy)' : 'Nắp chai hồ tinh bột (Chạm mở)', x: d.starch.capX, y: d.starch.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.starch.x, d.starch.y, 78, 148)) return { text: 'Chai dung dịch hồ tinh bột', x: d.starch.x, y: d.starch.y - 92, grab: true };
      if (helpers.hitBox(p.x, p.y, d.dropper.x, d.dropper.y, 64, 122)) return { text: 'Ống nhỏ giọt dung dịch Iodine (I₂)', x: d.dropper.x, y: d.dropper.y - 78, grab: true };
      return null;
    }
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm đèn cồn)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
    if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 82, 120)) return { text: d.lamp.on ? 'Đèn cồn đang cháy (Chạm tắt)' : 'Đèn cồn (Dùng bật lửa để châm)', x: d.lamp.x, y: d.lamp.y - 75, grab: true };
    if (helpers.hitBox(p.x, p.y, d.hcl.capX, d.hcl.capY, 46, 36)) return { text: d.hcl.capOpen ? 'Nắp chai HCl 2 M (Chạm đậy)' : 'Nắp chai HCl 2 M (Chạm mở)', x: d.hcl.capX, y: d.hcl.capY - 22, grab: true };
    if (helpers.hitBox(p.x, p.y, d.hcl.x, d.hcl.y, 76, 144)) return { text: 'Chai dung dịch HCl 2 M', x: d.hcl.x, y: d.hcl.y - 90, grab: true };
    if (helpers.hitBox(p.x, p.y, d.dropper.x, d.dropper.y, 64, 122)) return { text: 'Ống nhỏ giọt dung dịch Iodine (I₂)', x: d.dropper.x, y: d.dropper.y - 78, grab: true };
    if (helpers.hitBox(p.x, p.y, d.t1.x, d.t1.y, 58, 154)) return { text: d.t1.inBath ? 'Ống (1) đang đun cách thủy (Kéo nhấc ra)' : 'Ống nghiệm (1) — Kéo vào cốc nước sôi', x: d.t1.x, y: d.t1.y - 84, grab: true };
    if (helpers.hitBox(p.x, p.y, d.t2.x, d.t2.y, 58, 154)) return { text: d.t2.inBath ? 'Ống (2) đang đun cách thủy (Kéo nhấc ra)' : 'Ống nghiệm (2) — Kéo vào cốc nước sôi', x: d.t2.x, y: d.t2.y - 84, grab: true };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (!d.starch.capOpen && !d.run.poured) { d.starch.capOpen = true; LabAudio.playGlassClick(); return; }
      if (!d.run.poured) {
        d.starch.x = damp(d.starch.x, d.tube.x - 42, 4.6, dt);
        d.starch.y = damp(d.starch.y, d.tube.y - 108, 4.6, dt);
        return;
      }
      if (d.starch.capOpen) d.starch.capOpen = false;
      d.starch.x = damp(d.starch.x, d.starch.hx, 5.5, dt);
      d.starch.y = damp(d.starch.y, d.starch.hy, 5.5, dt);
      if (!d.run.iodineAdded) {
        d.dropper.x = damp(d.dropper.x, d.tube.x, 4.6, dt);
        d.dropper.y = damp(d.dropper.y, d.tube.y - 102, 4.6, dt);
        return;
      }
      d.dropper.x = damp(d.dropper.x, d.dropper.hx, 5.5, dt);
      d.dropper.y = damp(d.dropper.y, d.dropper.hy, 5.5, dt);
      if (Math.hypot(d.dropper.x - d.dropper.hx, d.dropper.y - d.dropper.hy) < 14) {
        helpers.stopAutoDemo();
      }
    } else {
      if (!d.hcl.capOpen && !d.run.hclAdded) { d.hcl.capOpen = true; LabAudio.playGlassClick(); return; }
      if (!d.run.hclAdded) {
        d.hcl.x = damp(d.hcl.x, d.t1.x - 40, 4.6, dt);
        d.hcl.y = damp(d.hcl.y, d.t1.y - 106, 4.6, dt);
        return;
      }
      if (d.hcl.capOpen) d.hcl.capOpen = false;
      d.hcl.x = damp(d.hcl.x, d.hcl.hx, 5.5, dt);
      d.hcl.y = damp(d.hcl.y, d.hcl.hy, 5.5, dt);
      if (!d.lamp.on && !d.run.boiled) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
        d.lighter.x = damp(d.lighter.x, d.lamp.x + 4, 4.6, dt);
        d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.6, dt);
        return;
      }
      d.lighter.on = false;
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      if (!d.t1.inBath && !d.run.boiled) { d.t1.x = damp(d.t1.x, d.beaker.x - 24, 4.6, dt); d.t1.y = damp(d.t1.y, d.beaker.y - 12, 4.6, dt); return; }
      if (!d.t2.inBath && !d.run.boiled) { d.t2.x = damp(d.t2.x, d.beaker.x + 24, 4.6, dt); d.t2.y = damp(d.t2.y, d.beaker.y - 12, 4.6, dt); return; }
      if (!d.run.boiled) return;
      if (Math.hypot(d.t1.x - d.t1.hx, d.t1.y - d.t1.hy) > 12 || Math.hypot(d.t2.x - d.t2.hx, d.t2.y - d.t2.hy) > 12) return;
      if (!d.t1.iodine) { d.dropper.x = damp(d.dropper.x, d.t1.x, 4.6, dt); d.dropper.y = damp(d.dropper.y, d.t1.y - 96, 4.6, dt); return; }
      if (!d.t2.iodine) { d.dropper.x = damp(d.dropper.x, d.t2.x, 4.6, dt); d.dropper.y = damp(d.dropper.y, d.t2.y - 96, 4.6, dt); return; }
      d.dropper.x = damp(d.dropper.x, d.dropper.hx, 5.5, dt);
      d.dropper.y = damp(d.dropper.y, d.dropper.hy, 5.5, dt);
      if (Math.hypot(d.dropper.x - d.dropper.hx, d.dropper.y - d.dropper.hy) < 14) {
        helpers.stopAutoDemo();
      }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s[expId];
    const updateCap = (b, dx) => {
      if (b.capOpen) { b.capX = damp(b.capX, b.hx + dx, 8, dt); b.capY = damp(b.capY, 430, 8, dt); }
      else { b.capX = b.x; b.capY = b.y - 82; }
    };
    if (expId === 'tn1') {
      const tb = d.tube, dr = d.dropper;
      updateCap(d.starch, 56);
      const overStarch = Math.abs(d.starch.x - tb.x) < 92 && d.starch.y > tb.y - 175 && d.starch.y < tb.y - 40;
      const pouringStarch = helpers.updateBottlePour({
        bottle: d.starch, targetX: tb.x, targetY: tb.y - 86,
        overTarget: overStarch, isFull: tb.ml >= 6.0,
        isDragging: dragTarget === 'b30_starch', dt, spill: d.spill,
        streamColor: 'rgba(241, 245, 249, 0.78)', dropColor: 'rgba(241, 245, 249, 0.9)', spillColor: 'rgba(241, 245, 249, 0.72)',
        onPour: () => {
          tb.ml = Math.min(6.0, tb.ml + dt * 2.2);
          if (tb.ml >= 4.6 && !d.run.poured) { d.run.poured = true; helpers.showToast('Đã rót đủ 5 mL hồ tinh bột! Hãy nhỏ dung dịch iodine.', 'info'); }
        }
      });
      LabAudio.setPour(pouringStarch);
      if (dragTarget !== 'b30_starch' && !autoActive) { d.starch.x = damp(d.starch.x, d.starch.hx, 5.5, dt); d.starch.y = damp(d.starch.y, d.starch.hy, 5.5, dt); }
      const overTube = Math.abs(dr.x - tb.x) < 44 && dr.y > tb.y - 145 && dr.y < tb.y - 55;
      tb.dropCooldown = Math.max(0, (tb.dropCooldown || 0) - dt);
      if (overTube && d.run.poured) {
        if (!autoActive && helpers.minigameEnabled && dragTarget === 'b30_dropper1' && !LabMinigame.active && !d.mgDone && !d.run.iodineAdded) {
          helpers.cancelDrag();
          dr.x = dr.hx; dr.y = dr.hy;
          LabMinigame.open({
            mode: 'tube_topdown',
            title: 'Nhỏ dung dịch Iodine vào hồ tinh bột',
            subtitle: 'Nhìn từ miệng ống nghiệm · Chạm vùng xanh lá để nhỏ Iodine',
            actionLabel: 'NHỎ IODINE',
            hitText: 'Hồ tinh bột chuyển màu xanh tím đặc trưng!',
            needed: 2,
            speed: 0.88,
            zoneWidth: 0.30,
            dropColor: 'rgba(180,83,9,0.9)',
            getColor: () => `rgba(${Math.round(230 - tb.bluePurple * 185)}, ${Math.round(236 - tb.bluePurple * 198)}, ${Math.round(244 - tb.bluePurple * 114)}, 0.85)`,
            onHit: () => {
              tb.iodineDrops += 1.0;
              LabAudio.playDrop();
              if (tb.iodineDrops >= 1.5 && !d.run.iodineAdded) {
                d.run.iodineAdded = true;
                helpers.unlock('b30_iodine', 'Hồ tinh bột tác dụng với iodine tạo màu xanh tím đặc trưng!');
              }
            },
            onComplete: () => { d.mgDone = true; },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        tb.iodineDrops += dt * 2.4;
        if (tb.dropCooldown <= 0) {
          tb.dropCooldown = 0.28;
          LabAudio.playDrop();
          helpers.spawn({
            type: 'drop', x: dr.x, y: dr.y + 44,
            vx: (tb.x - dr.x) * 2.2, vy: 110,
            targetY: tb.y + 90 - Math.min(100, tb.ml * tb.pxPerMl),
            size: 2.6, color: 'rgba(180, 83, 9, 0.88)', life: 0.6, decay: 1.2
          });
        }
        if (tb.iodineDrops >= 1.5 && !d.run.iodineAdded) {
          d.run.iodineAdded = true;
          helpers.unlock('b30_iodine', 'Hồ tinh bột tác dụng với iodine tạo màu xanh tím đặc trưng!');
        }
      }
      if (d.run.iodineAdded) tb.bluePurple = Math.min(1, tb.bluePurple + dt * 1.4);
      if (dragTarget !== 'b30_dropper1' && !autoActive) { dr.x = damp(dr.x, dr.hx, 5.5, dt); dr.y = damp(dr.y, dr.hy, 5.5, dt); }
    } else {
      d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lighter.on && !d.lamp.on && Math.hypot(d.lighter.x - 4 - d.lamp.x, (d.lighter.y - 52) - (d.lamp.y - 42)) < 56) {
        d.lamp.on = true; LabAudio.playIgnite();
      }
      if (dragTarget !== 'b30_lighter' && !autoActive) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
        d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      updateCap(d.hcl, -72);
      LabAudio.setFlame(d.lamp.on, false);
      if (d.lamp.on) d.beaker.temp = Math.min(100, d.beaker.temp + dt * 28);
      else d.beaker.temp = Math.max(25, d.beaker.temp - dt * 12);
      d.beaker.boiling = d.beaker.temp >= 95;
      if (d.beaker.boiling && Math.random() < 0.35) {
        helpers.spawn({
          type: 'bubble',
          x: d.beaker.x + (Math.random() - 0.5) * 76, y: d.beaker.y + 52,
          vx: (Math.random() - 0.5) * 14, vy: -42 - Math.random() * 24,
          size: 2.5 + Math.random() * 2, color: 'rgba(226, 232, 240, 0.82)',
          life: 0.75, decay: 1.0, surfaceY: d.beaker.y - 10
        });
      }

      const overHcl2 = !d.t1.inBath && Math.abs(d.hcl.x - d.t1.x) < 88 && d.hcl.y > d.t1.y - 175 && d.hcl.y < d.t1.y - 40;
      if (overHcl2 && d.hcl.capOpen && !autoActive && helpers.minigameEnabled && dragTarget === 'b30_hcl' && !LabMinigame.active && !d.mgDone && !d.t1.hasHCl) {
        helpers.cancelDrag();
        d.hcl.x = d.hcl.hx; d.hcl.y = d.hcl.hy; d.hcl.angle = 0; d.hcl.pouring = false;
        LabMinigame.open({
          mode: 'measure_closeup',
          title: 'Đong 1,0 mL HCl 2 M vào Ống (1)',
          subtitle: 'Góc nhìn cận cảnh · Chạm đúng vùng xanh lá để thêm 1,0 mL HCl xúc tác',
          actionLabel: 'RÓT HCl 2 M',
          hitText: 'Đã thêm 1,0 mL HCl 2 M vào Ống (1)!',
          needed: 1,
          speed: 0.88,
          zoneWidth: 0.30,
          onHit: () => {
            d.t1.hclMl = 1.0;
            d.t1.hasHCl = true;
            d.run.hclAdded = true;
            LabAudio.playDrop();
            helpers.showToast('Đã thêm 1 mL HCl 2 M vào ống (1)! Hãy đun cách thủy cả 2 ống.', 'info');
          },
          onComplete: () => { d.mgDone = true; },
          onDismiss: () => { d.mgDone = true; }
        });
        return;
      }
      const pouringHcl2 = helpers.updateBottlePour({
        bottle: d.hcl, targetX: d.t1.x, targetY: d.t1.y - 68,
        overTarget: overHcl2, isFull: (d.t1.hclMl || 0) >= 1.5,
        isDragging: dragTarget === 'b30_hcl', dt, spill: d.spill,
        streamColor: 'rgba(186, 230, 253, 0.72)', dropColor: 'rgba(186, 230, 253, 0.9)', spillColor: 'rgba(186, 230, 253, 0.55)',
        onPour: () => {
          d.t1.hclMl = Math.min(1.5, (d.t1.hclMl || 0) + dt * 1.4);
          if (!d.t1.hasHCl && d.t1.hclMl >= 0.9) {
            d.t1.hasHCl = true; d.run.hclAdded = true;
            helpers.showToast('Đã thêm 1 mL HCl 2 M vào ống (1)! Hãy đun cách thủy cả 2 ống.', 'info');
          }
        }
      });
      LabAudio.setPour(pouringHcl2);
      if (dragTarget !== 'b30_hcl' && !autoActive) { d.hcl.x = damp(d.hcl.x, d.hcl.hx, 5.5, dt); d.hcl.y = damp(d.hcl.y, d.hcl.hy, 5.5, dt); }

      // Put tubes in boiling water bath
      if (!d.t1.inBath && dragTarget !== 'b30_t1' && Math.abs(d.t1.x - d.beaker.x) < 70 && Math.abs(d.t1.y - d.beaker.y) < 75) {
        d.t1.inBath = true; d.t1.x = d.beaker.x - 24; d.t1.y = d.beaker.y - 12; LabAudio.playGlassClick();
      }
      if (!d.t2.inBath && dragTarget !== 'b30_t2' && Math.abs(d.t2.x - d.beaker.x) < 70 && Math.abs(d.t2.y - d.beaker.y) < 75) {
        d.t2.inBath = true; d.t2.x = d.beaker.x + 24; d.t2.y = d.beaker.y - 12; LabAudio.playGlassClick();
      }
      if (!d.run.boiled && d.t1.inBath && d.t2.inBath && d.beaker.boiling) {
        d.t1.boilT = Math.min(1, d.t1.boilT + dt * 0.38);
        d.t2.boilT = d.t1.boilT;
        if (d.t1.boilT >= 1) {
          d.run.boiled = true;
          d.t1.hydrolyzed = d.t1.hasHCl;
          d.t1.inBath = false; d.t2.inBath = false;
          d.lamp.on = false;
          helpers.showToast('Đã đun cách thủy 10 phút & để nguội! Nhỏ dung dịch iodine vào cả 2 ống.', 'info');
        }
      }
      if (!d.t1.inBath && dragTarget !== 'b30_t1' && (!autoActive || d.run.boiled)) { d.t1.x = damp(d.t1.x, d.t1.hx, 5.5, dt); d.t1.y = damp(d.t1.y, d.t1.hy, 5.5, dt); }
      if (!d.t2.inBath && dragTarget !== 'b30_t2' && (!autoActive || d.run.boiled)) { d.t2.x = damp(d.t2.x, d.t2.hx, 5.5, dt); d.t2.y = damp(d.t2.y, d.t2.hy, 5.5, dt); }

      if (d.run.boiled) {
        const dr = d.dropper;
        if (!d.t1.iodine && Math.abs(dr.x - d.t1.x) < 42 && dr.y > d.t1.y - 140 && dr.y < d.t1.y - 50) {
          d.t1.iodine = true; LabAudio.playDrop();
          if (d.t1.hydrolyzed) {
            helpers.showToast('Ống (1) không đổi màu xanh tím (tinh bột đã thủy phân hết)!', 'info');
          } else {
            helpers.showToast('Ống (1) chưa thêm HCl nên tinh bột chưa bị thủy phân và vẫn hóa xanh tím! Hãy bấm Làm lại để thêm HCl trước khi đun.', 'warn');
          }
        }
        if (!d.t2.iodine && Math.abs(dr.x - d.t2.x) < 42 && dr.y > d.t2.y - 140 && dr.y < d.t2.y - 50) {
          d.t2.iodine = true; LabAudio.playDrop();
          helpers.showToast('Ống (2) chuyển màu xanh tím (vẫn còn nguyên hồ tinh bột)!', 'info');
        }
        if (d.t1.iodine && !d.t1.hydrolyzed) d.t1.bluePurple = Math.min(1, d.t1.bluePurple + dt * 1.4);
        if (d.t2.iodine) d.t2.bluePurple = Math.min(1, d.t2.bluePurple + dt * 1.4);
        if (d.t1.hydrolyzed && d.t1.iodine && d.t2.iodine && !d.run.tested) {
          d.run.tested = true;
          helpers.unlock('b30_hydrolysis', 'Hoàn thành! Acid HCl xúc tác thủy phân tinh bột khi đun nóng.');
        }
      }
      if (dragTarget !== 'b30_dropper2' && !autoActive) { d.dropper.x = damp(d.dropper.x, d.dropper.hx, 5.5, dt); d.dropper.y = damp(d.dropper.y, d.dropper.hy, 5.5, dt); }
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const d = this.s[expId];
    drawBenchSpill(ctx, d.spill);

    const drawDropper = (dr) => {
      ctx.save(); ctx.translate(dr.x, dr.y);
      ctx.fillStyle = '#92400e';
      roundRect(ctx, -10, -56, 20, 26, 8, true, false);
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.75)' : 'rgba(51,65,85,0.65)';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-6, -30); ctx.lineTo(-4, 34); ctx.lineTo(0, 48); ctx.lineTo(4, 34); ctx.lineTo(6, -30); ctx.closePath(); ctx.stroke();
      ctx.fillStyle = 'rgba(180, 83, 9, 0.78)';
      ctx.beginPath(); ctx.moveTo(-4.5, 0); ctx.lineTo(-3, 34); ctx.lineTo(0, 45); ctx.lineTo(3, 34); ctx.lineTo(4.5, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('dd Iodine', 0, -64);
      ctx.restore();
    };

    if (expId === 'tn1') {
      const tb = d.tube, bp = tb.bluePurple;
      ctx.save(); ctx.translate(tb.x, tb.y);
      const liqH = Math.min(100, tb.ml * tb.pxPerMl);
      if (liqH > 1) {
        ctx.fillStyle = bp > 0.02
          ? `rgba(${Math.round(230 - bp * 185)}, ${Math.round(236 - bp * 198)}, ${Math.round(244 - bp * 114)}, ${0.42 + bp * 0.48})`
          : 'rgba(241, 245, 249, 0.56)';
        roundRect(ctx, -24, 90 - liqH, 48, liqH, [4, 4, 24, 24], true, false);
      }
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.68)' : 'rgba(51,65,85,0.58)';
      ctx.lineWidth = 2.4;
      roundRect(ctx, -26, -86, 52, 180, [4, 4, 26, 26], false, true);
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.restore();
      drawReadoutPill(
        ctx,
        d.tube.x,
        d.tube.y + 118,
        bp > 0.5 ? 'Hồ tinh bột + I₂ (Xanh tím)' : `Hồ tinh bột (${fmtMl(d.tube.ml)} / 5,0 mL)`,
        bp > 0.5 || d.run.poured ? 'success' : 'normal',
        isDark,
        148
      );

      drawReagentBottle(ctx, d.starch, { title: 'HỒ TINH BỘT', formula: '(C₆H₁₀O₅)ₙ', sub: 'Dung dịch 2%', accent: '#0ea5e9', liquidColor: 'rgba(241,245,249,0.75)' }, isDark);
      drawBottlePourEffects(ctx, d.starch, nowMs);
      drawDropper(d.dropper);
    } else {
      // Tripod stand + lighter + alcohol lamp + boiling beaker
      const bk = d.beaker;
      drawTripodGauze(ctx, bk.x, bk.y + 70, 128, 96, isDark);
      if (dragTarget === 'b30_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 42);
      drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.94, 0, 0, nowMs);
      drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
      drawGlassBeaker(ctx, { x: bk.x, y: bk.y + 8, w: 114, h: 116, ml: 165, maxMl: 250, steam: bk.boiling, nowMs }, isDark);
      drawReadoutPill(ctx, bk.x, 148, `Nồi đun cách thủy · ${Math.round(bk.temp)}°C`, bk.boiling ? 'hot' : 'normal', isDark, 178);

      const drawTube = (t, label, bp, hasHCl, sideDx = 0) => {
        ctx.save(); ctx.translate(t.x, t.y);
        ctx.fillStyle = bp > 0.02
          ? `rgba(${Math.round(230 - bp * 185)}, ${Math.round(236 - bp * 198)}, ${Math.round(244 - bp * 114)}, ${0.42 + bp * 0.48})`
          : (t.iodine ? 'rgba(245, 198, 120, 0.45)' : 'rgba(241, 245, 249, 0.56)');
        roundRect(ctx, -18, 8, 36, 72, [4, 4, 18, 18], true, false);
        ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.68)' : 'rgba(51,65,85,0.58)';
        ctx.lineWidth = 2.2;
        roundRect(ctx, -20, -68, 40, 150, [4, 4, 20, 20], false, true);
        const statusTxt = t.iodine ? (bp > 0.4 ? 'Xanh tím' : 'Không đổi màu') : (hasHCl ? 'Hồ TB + HCl ✓' : (t.hclMl > 0.05 ? `HCl: ${fmtMl(t.hclMl)} / 1,0 mL` : 'Hồ tinh bột'));
        if (t.inBath) {
          ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
          ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
          ctx.fillText(label, sideDx, -94);
          ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
          ctx.font = `600 11px ${FONT}`;
          ctx.fillText(statusTxt, sideDx, -78);
        } else {
          ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
          ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
          ctx.fillText(label, 0, 102);
          ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
          ctx.font = `600 11px ${FONT}`;
          ctx.fillText(statusTxt, 0, 118);
        }
        ctx.restore();
      };
      drawTube(d.t1, 'Ống (1)', d.t1.bluePurple, d.t1.hasHCl, -42);
      drawTube(d.t2, 'Ống (2)', d.t2.bluePurple, false, 42);

      drawReagentBottle(ctx, d.hcl, { title: 'ACID HCl', formula: 'HCl 2 M', sub: 'Xúc tác thủy phân', accent: '#f59e0b', capColor1: '#d97706', capColor2: '#fbbf24', capColor3: '#92400e', liquidColor: 'rgba(186,230,253,0.65)' }, isDark);
      drawBottlePourEffects(ctx, d.hcl, nowMs);
      drawDropper(d.dropper);
    }
  }
};

/* --------------------------------------------------------------------------
   BÀI 31: PROTEIN (SGK KHTN 9 KNTT · tr.139)
   -------------------------------------------------------------------------- */
const LabBai31 = {
  s: {},

  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = {
        lighter: { x: 105, y: 408, hx: 105, hy: 408, on: false, spark: 0 },
        lamp: { x: 205, y: 408, hx: 205, hy: 408, on: false },
        t1: { x: 425, y: 342, hx: 425, hy: 342, coag: 0, done: false },
        t2: { x: 550, y: 342, hx: 550, hy: 342, heat: 0, coag: 0, done: false },
        t3: { x: 675, y: 342, hx: 675, hy: 342, heat: 0, coag: 0, char: 0, done: false },
        hcl: { x: 830, y: 365, hx: 830, hy: 365, angle: 0, pouring: false, capOpen: false, capX: 830, capY: 283 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        mgDone: false,
        run: { t1Done: false, t2Done: false, t3Done: false, unlocked: false }
      };
    }
  },

  getChecklist() {
    const r = this.s.tn1.run;
    return [
      { label: 'Ống (1): Thêm vài giọt HCl 1 M → lòng trắng trứng đông tụ', done: !!r.t1Done },
      { label: 'Ống (2): Hơ nóng nhẹ trên đèn cồn ~1 phút → lòng trắng trứng đông tụ', done: !!r.t2Done },
      { label: 'Ống (3): Đun nóng mạnh trên đèn cồn → cháy sém, có mùi khét', done: !!r.t3Done }
    ];
  },

  isCompleted(expId, unlocked) {
    return !!unlocked.b31_protein;
  },

  getNextStep() {
    const d = this.s.tn1, r = d.run;
    if (!d.hcl.capOpen && !r.t1Done) return { text: 'Chạm vào nắp chai HCl 1 M để mở nắp.', from: { x: d.hcl.capX, y: d.hcl.capY }, to: null };
    if (!r.t1Done) return { text: 'Kéo chai HCl 1 M nhỏ vài giọt vào ống nghiệm (1) đựng 2 mL lòng trắng trứng.', from: { x: d.hcl.x, y: d.hcl.y }, to: { x: d.t1.x - 40, y: d.t1.y - 102 } };
    if (!d.lamp.on && (!r.t2Done || !r.t3Done)) {
      if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa châm đèn cồn.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
      return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
    }
    if (!r.t2Done) return { text: 'Kéo ống nghiệm (2) hơ nóng nhẹ trên ngọn lửa đèn cồn cho đến khi đông tụ.', from: { x: d.t2.x, y: d.t2.y }, to: { x: d.lamp.x, y: d.lamp.y - 112 } };
    if (!r.t3Done) return { text: 'Kéo ống nghiệm (3) đun nóng mạnh trên ngọn lửa đèn cồn đến khi có mùi khét.', from: { x: d.t3.x, y: d.t3.y }, to: { x: d.lamp.x, y: d.lamp.y - 112 } };
    return { text: 'Hoàn thành! Protein bị đông tụ khi gặp acid hoặc đun nóng, và có mùi khét khi bị đốt cháy.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s.tn1;
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) {
      return { target: 'b31_lighter', obj: d.lighter };
    }
    if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 90 * pad, 128 * pad)) {
      if (d.lamp.on) { d.lamp.on = false; LabAudio.playGlassClick(); }
      else helpers.showToast('Hãy bật bật lửa rồi kéo lại gần bấc đèn cồn để châm lửa!', 'info');
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, d.hcl.capX, d.hcl.capY, 52 * pad, 40 * pad)) {
      d.hcl.capOpen = !d.hcl.capOpen; LabAudio.playGlassClick(); return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, d.hcl.x, d.hcl.y, 82 * pad, 150 * pad)) return { target: 'b31_hcl', obj: d.hcl };
    if (helpers.hitBox(p.x, p.y, d.t2.x, d.t2.y, 64 * pad, 165 * pad)) return { target: 'b31_t2', obj: d.t2 };
    if (helpers.hitBox(p.x, p.y, d.t3.x, d.t3.y, 64 * pad, 165 * pad)) return { target: 'b31_t3', obj: d.t3 };
    return null;
  },

  onDragMove(target, nx, ny) {
    const d = this.s.tn1;
    if (target === 'b31_hcl') { d.hcl.x = nx; d.hcl.y = ny; }
    else if (target === 'b31_lighter') { d.lighter.x = nx; d.lighter.y = ny; }
    else if (target === 'b31_t2') { d.t2.x = nx; d.t2.y = ny; }
    else if (target === 'b31_t3') { d.t3.x = nx; d.t3.y = ny; }
  },

  onPointerUp(target, moved) {
    if (target === 'b31_lighter' && !moved) {
      const l = this.s.tn1.lighter; l.on = !l.on;
      if (l.on) { l.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s.tn1;
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm đèn cồn)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
    if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 84, 122)) return { text: d.lamp.on ? 'Đèn cồn đang cháy (Chạm tắt)' : 'Đèn cồn (Dùng bật lửa để châm)', x: d.lamp.x, y: d.lamp.y - 78, grab: true };
    if (helpers.hitBox(p.x, p.y, d.hcl.capX, d.hcl.capY, 46, 36)) return { text: d.hcl.capOpen ? 'Nắp chai HCl 1 M (Chạm đậy)' : 'Nắp chai HCl 1 M (Chạm mở)', x: d.hcl.capX, y: d.hcl.capY - 22, grab: true };
    if (helpers.hitBox(p.x, p.y, d.hcl.x, d.hcl.y, 78, 146)) return { text: 'Chai dung dịch HCl 1 M', x: d.hcl.x, y: d.hcl.y - 90, grab: true };
    if (helpers.hitBox(p.x, p.y, d.t2.x, d.t2.y, 58, 155)) return { text: 'Ống (2) — Kéo hơ nóng nhẹ trên đèn cồn', x: d.t2.x, y: d.t2.y - 86, grab: true };
    if (helpers.hitBox(p.x, p.y, d.t3.x, d.t3.y, 58, 155)) return { text: 'Ống (3) — Kéo đun nóng đến khi có mùi khét', x: d.t3.x, y: d.t3.y - 86, grab: true };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s.tn1, r = d.run;
    if (!d.hcl.capOpen && !r.t1Done) { d.hcl.capOpen = true; LabAudio.playGlassClick(); return; }
    if (!r.t1Done) { d.hcl.x = damp(d.hcl.x, d.t1.x - 40, 4.6, dt); d.hcl.y = damp(d.hcl.y, d.t1.y - 104, 4.6, dt); return; }
    if (d.hcl.capOpen) d.hcl.capOpen = false;
    d.hcl.x = damp(d.hcl.x, d.hcl.hx, 5.5, dt); d.hcl.y = damp(d.hcl.y, d.hcl.hy, 5.5, dt);
    if (!d.lamp.on && (!r.t2Done || !r.t3Done)) {
      if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
      d.lighter.x = damp(d.lighter.x, d.lamp.x + 4, 4.6, dt);
      d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.6, dt);
      return;
    }
    d.lighter.on = false;
    d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
    d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    if (!r.t2Done) { d.t2.x = damp(d.t2.x, d.lamp.x, 4.6, dt); d.t2.y = damp(d.t2.y, d.lamp.y - 118, 4.6, dt); return; }
    d.t2.x = damp(d.t2.x, d.t2.hx, 5.5, dt); d.t2.y = damp(d.t2.y, d.t2.hy, 5.5, dt);
    if (!r.t3Done) { d.t3.x = damp(d.t3.x, d.lamp.x, 4.6, dt); d.t3.y = damp(d.t3.y, d.lamp.y - 118, 4.6, dt); return; }
    d.lamp.on = false;
    d.t3.x = damp(d.t3.x, d.t3.hx, 5.5, dt); d.t3.y = damp(d.t3.y, d.t3.hy, 5.5, dt);
    if (Math.hypot(d.t3.x - d.t3.hx, d.t3.y - d.t3.hy) < 14) {
      helpers.stopAutoDemo();
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s.tn1;
    d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
    if (d.lighter.on && !d.lamp.on && Math.hypot(d.lighter.x - 4 - d.lamp.x, (d.lighter.y - 52) - (d.lamp.y - 42)) < 56) {
      d.lamp.on = true; LabAudio.playIgnite();
    }
    if (dragTarget !== 'b31_lighter' && !autoActive) {
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    }
    LabAudio.setFlame(d.lamp.on, false);
    if (d.hcl.capOpen) { d.hcl.capX = damp(d.hcl.capX, d.hcl.hx + 56, 8, dt); d.hcl.capY = damp(d.hcl.capY, 430, 8, dt); }
    else { d.hcl.capX = d.hcl.x; d.hcl.capY = d.hcl.y - 82; }

    const overHcl31 = Math.abs(d.hcl.x - d.t1.x) < 88 && d.hcl.y > d.t1.y - 175 && d.hcl.y < d.t1.y - 40;
    if (overHcl31 && d.hcl.capOpen && !autoActive && helpers.minigameEnabled && dragTarget === 'b31_hcl' && !LabMinigame.active && !d.mgDone && !d.t1.done) {
      helpers.cancelDrag();
      d.hcl.x = d.hcl.hx; d.hcl.y = d.hcl.hy; d.hcl.angle = 0; d.hcl.pouring = false;
      LabMinigame.open({
        mode: 'tube_topdown',
        title: 'Nhỏ HCl 1 M vào lòng trắng trứng',
        subtitle: 'Nhìn từ miệng ống nghiệm · Chạm vùng xanh lá để nhỏ vài giọt HCl',
        actionLabel: 'NHỎ HCl 1 M',
        hitText: 'Lòng trắng trứng bắt đầu đông tụ trắng đục!',
        needed: 2,
        speed: 0.88,
        zoneWidth: 0.30,
        getCloudiness: () => d.t1.coag,
        getColor: () => 'rgba(252,248,224,0.85)',
        onHit: () => {
          d.t1.coag = Math.min(1, d.t1.coag + 0.55);
          LabAudio.playDrop();
          if (d.t1.coag >= 0.95) {
            d.t1.done = true; d.run.t1Done = true;
            helpers.showToast('Ống (1): Lòng trắng trứng đông tụ thành chất rắn trắng đục khi gặp HCl!', 'info');
          }
        },
        onComplete: () => { d.mgDone = true; },
        onDismiss: () => { d.mgDone = true; }
      });
      return;
    }
    const pouringHcl31 = helpers.updateBottlePour({
      bottle: d.hcl, targetX: d.t1.x, targetY: d.t1.y - 72,
      overTarget: overHcl31, isFull: d.t1.done,
      isDragging: dragTarget === 'b31_hcl', dt, spill: d.spill,
      streamColor: 'rgba(186, 230, 253, 0.72)', dropColor: 'rgba(186, 230, 253, 0.9)', spillColor: 'rgba(186, 230, 253, 0.55)',
      onPour: () => {
        if (!d.t1.done) {
          d.t1.coag = Math.min(1, d.t1.coag + dt * 1.15);
          if (d.t1.coag >= 0.95) {
            d.t1.done = true; d.run.t1Done = true;
            helpers.showToast('Ống (1): Lòng trắng trứng đông tụ thành chất rắn trắng đục khi gặp HCl!', 'info');
          }
        }
      }
    });
    LabAudio.setPour(pouringHcl31);
    if (dragTarget !== 'b31_hcl' && !autoActive) { d.hcl.x = damp(d.hcl.x, d.hcl.hx, 5.5, dt); d.hcl.y = damp(d.hcl.y, d.hcl.hy, 5.5, dt); }

    const overFlame2 = d.lamp.on && Math.abs(d.t2.x - d.lamp.x) < 58 && d.t2.y > d.lamp.y - 180 && d.t2.y < d.lamp.y - 55;
    if (overFlame2 && !d.t2.done) {
      d.t2.heat = Math.min(1, d.t2.heat + dt * 0.52);
      d.t2.coag = d.t2.heat;
      if (d.t2.heat >= 0.96) {
        d.t2.done = true; d.run.t2Done = true;
        helpers.showToast('Ống (2): Lòng trắng trứng đông tụ khi hơ nóng nhẹ trên đèn cồn!', 'info');
      }
    }

    const overFlame3 = d.lamp.on && Math.abs(d.t3.x - d.lamp.x) < 58 && d.t3.y > d.lamp.y - 180 && d.t3.y < d.lamp.y - 55;
    if (overFlame3 && !d.t3.done) {
      d.t3.heat = Math.min(1, d.t3.heat + dt * 0.42);
      d.t3.coag = Math.min(1, d.t3.heat * 1.6);
      d.t3.char = Math.max(0, (d.t3.heat - 0.45) / 0.55);
      if (d.t3.char > 0.1 && Math.random() < 0.45) helpers.spawnParticle(d.t3.x + (Math.random() - 0.5) * 14, d.t3.y - 75, 'smoke');
      if (d.t3.heat >= 0.98) {
        d.t3.done = true; d.run.t3Done = true;
        helpers.showToast('Ống (3): Protein cháy sém và có mùi khét đặc trưng (như tóc cháy)!', 'info');
      }
    }

    if (d.run.t1Done && d.run.t2Done && d.run.t3Done && !d.run.unlocked) {
      d.run.unlocked = true;
      helpers.unlock('b31_protein', 'Hoàn thành Bài 31: Protein bị đông tụ bởi acid/nhiệt và cháy có mùi khét!');
    }
    if (dragTarget !== 'b31_t2' && !autoActive) { d.t2.x = damp(d.t2.x, d.t2.hx, 5.5, dt); d.t2.y = damp(d.t2.y, d.t2.hy, 5.5, dt); }
    if (dragTarget !== 'b31_t3' && !autoActive) { d.t3.x = damp(d.t3.x, d.t3.hx, 5.5, dt); d.t3.y = damp(d.t3.y, d.t3.hy, 5.5, dt); }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const d = this.s.tn1;
    drawBenchSpill(ctx, d.spill);
    if (dragTarget === 'b31_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 42);
    drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.94, 0, 0, nowMs);
    drawSpiritLamp(ctx, d.lamp, isDark, nowMs);

    const drawEggTube = (t, title, status) => {
      ctx.save(); ctx.translate(t.x, t.y);
      const c = t.coag || 0, ch = t.char || 0;
      const r = Math.round(252 - ch * 195);
      const g = Math.round(248 - ch * 205);
      const b = Math.round(224 - ch * 190);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.38 + c * 0.56})`;
      roundRect(ctx, -20, 12, 40, 74, [4, 4, 20, 20], true, false);
      if (c > 0.25) {
        ctx.fillStyle = ch > 0.3 ? 'rgba(68, 42, 24, 0.72)' : 'rgba(255, 255, 255, 0.82)';
        for (let i = 0; i < 6; i++) {
          ctx.beginPath(); ctx.arc(-9 + (i % 3) * 9, 36 + Math.floor(i / 3) * 20, 6, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.68)' : 'rgba(51,65,85,0.58)';
      ctx.lineWidth = 2.3;
      roundRect(ctx, -22, -74, 44, 162, [4, 4, 22, 22], false, true);
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = `700 12.5px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(title, 0, 110);
      if (status) {
        ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
        ctx.font = `600 11px ${FONT}`;
        ctx.fillText(status, 0, 126);
      }
      ctx.restore();
    };

    drawEggTube(d.t1, 'Ống (1) + HCl', d.t1.done ? 'Đông tụ trắng' : '2 mL lòng trắng');
    drawEggTube(d.t2, 'Ống (2) Hơ nhẹ', d.t2.done ? 'Đông tụ trắng' : '2 mL lòng trắng');
    drawEggTube(d.t3, 'Ống (3) Đun mạnh', d.t3.done ? 'Cháy · mùi khét' : '2 mL lòng trắng');

    drawReagentBottle(ctx, d.hcl, { title: 'ACID HCl', formula: 'HCl 1 M', sub: 'Gây đông tụ', accent: '#f59e0b', capColor1: '#d97706', capColor2: '#fbbf24', capColor3: '#92400e', liquidColor: 'rgba(186,230,253,0.65)' }, isDark);
    drawBottlePourEffects(ctx, d.hcl, nowMs);
  }
};
