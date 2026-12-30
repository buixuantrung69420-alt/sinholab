/* ==========================================================================
   AR LAB — Khối 6: Khoa học tự nhiên 6 (Kết nối tri thức với cuộc sống)
   3 thí nghiệm tiêu biểu:
   - k6_oxy  (tn1): Oxygen duy trì sự cháy (que đóm tàn đỏ bùng cháy trong bình O₂)
   - k6_dd   (tn1): Hòa tan thuốc tím (KMnO₄) vào nước tạo dung dịch đồng nhất
   - k6_tach (tn1): Cô cạn dung dịch muối ăn (NaCl) thu tinh thể muối trắng
   ========================================================================== */

const LabK6 = {
  s: {},

  init(expId) {
    const only = expId ? (typeof app !== 'undefined' ? app.activeLessonId : null) : null;
    // 1. Bài 11: Oxygen duy trì sự cháy (có bật lửa châm que đóm tạo tàn đỏ)
    if (!only || only === 'k6_oxy') this.s.k6_oxy = {
      jar: { x: 455, y: 346, lidOpen: false, lidX: 455, lidY: 236, o2Left: 1.0 },
      lighter: { x: 660, y: 392, hx: 660, hy: 392, on: false, spark: 0 },
      splint: { x: 810, y: 360, hx: 810, hy: 360, ember: false, flaming: false, flareT: 0 },
      run: { lidOpened: false, emberLit: false, inserted: false, flared: false }
    };

    // 2. Bài 16: Hòa tan KMnO4 trong nước tạo dung dịch tím đồng nhất
    if (!only || only === 'k6_dd') this.s.k6_dd = {
      water: { x: 185, y: 362, hx: 185, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 185, capY: 280 },
      spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
      dish: { x: 775, y: 398 },
      spatula: { x: 775, y: 345, hx: 775, hy: 345, hasCrystal: false },
      tube: {
        x: 495, y: 338, hx: 495, hy: 338,
        ml: 0, targetMl: 3.0, targetTag: '3 mL', pxPerMl: 30,
        crystalIn: false, purpleProgress: 0, done: false
      },
      mgDone: false,
      run: { waterPoured: false, crystalAdded: false, dissolved: false }
    };

    // 3. Bài 17: Cô cạn dung dịch muối ăn NaCl thu tinh thể muối trắng (có bật lửa + kiềng lưới amiăng)
    if (!only || only === 'k6_tach') this.s.k6_tach = {
      brine: { x: 180, y: 362, hx: 180, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 180, capY: 280 },
      spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
      evapDish: { x: 500, y: 300, ml: 0, saltCrust: 0, temp: 25 },
      lamp: { x: 720, y: 392, hx: 720, hy: 392, on: false, under: false },
      lighter: { x: 855, y: 392, hx: 855, hy: 392, on: false, spark: 0 },
      warnedNoBrine: false,
      mgDone: false,
      run: { brinePoured: false, lampHeated: false, crystallized: false }
    };
  },

  _key() {
    return app.activeLessonId || 'k6_oxy';
  },

  getChecklist() {
    const lid = this._key();
    if (lid === 'k6_dd') {
      const r = this.s.k6_dd.run;
      return [
        { label: 'Mở nắp & rót 3 mL nước cất (H₂O) vào ống nghiệm', done: !!r.waterPoured },
        { label: 'Dùng thìa lấy vài hạt thuốc tím (KMnO₄) cho vào ống nghiệm', done: !!r.crystalAdded },
        { label: 'Quan sát thuốc tím tan dần tạo dung dịch màu tím hồng đồng nhất', done: !!r.dissolved }
      ];
    }
    if (lid === 'k6_tach') {
      const r = this.s.k6_tach.run;
      return [
        { label: 'Mở nắp & rót khoảng 2 mL nước muối (NaCl) vào bát sứ trên kiềng', done: !!r.brinePoured },
        { label: 'Bật lửa châm đèn cồn & kéo vào dưới bát sứ để đun bay hơi nước', done: !!r.lampHeated },
        { label: 'Cô cạn hết nước, thu được tinh thể muối ăn màu trắng ở đáy bát', done: !!r.crystallized }
      ];
    }
    const r = this.s.k6_oxy.run;
    return [
      { label: 'Chạm vào tấm kính đậy miệng bình khí Oxygen (O₂) để mở nắp', done: !!r.lidOpened },
      { label: 'Bật lửa châm đầu que đóm để tạo tàn đỏ', done: !!r.emberLit },
      { label: 'Kéo que đóm còn tàn đỏ đưa vào sâu trong bình khí Oxygen → bùng cháy', done: !!r.flared }
    ];
  },

  isCompleted(expId, unlocked, lessonIdOverride) {
    const lid = lessonIdOverride || this._key();
    if (lid === 'k6_dd') return !!unlocked.k6_kmno4;
    if (lid === 'k6_tach') return !!unlocked.k6_evapSalt;
    return !!unlocked.k6_oxyGlow;
  },

  getNextStep() {
    const lid = this._key();
    if (lid === 'k6_dd') {
      const d = this.s.k6_dd, r = d.run;
      if (!d.water.capOpen && d.tube.ml < 2.6) return { text: 'Chạm vào nắp lọ Nước cất (H₂O) để mở nắp.', from: { x: d.water.capX, y: d.water.capY }, to: null };
      if (d.tube.ml < 2.6) return { text: `Kéo lọ nước cất rót 3,0 mL vào ống nghiệm (${d.tube.ml.toFixed(1)}/3,0 mL).`, from: { x: d.water.x, y: d.water.y }, to: { x: d.tube.x - 42, y: d.tube.y - 135 } };
      if (!d.spatula.hasCrystal && !d.tube.crystalIn) return { text: 'Kéo thìa thủy tinh lấy tinh thể thuốc tím (KMnO₄).', from: { x: d.spatula.x, y: d.spatula.y }, to: { x: d.dish.x, y: d.dish.y - 10 } };
      if (!d.tube.crystalIn) return { text: 'Kéo thìa có thuốc tím thả vào ống nghiệm.', from: { x: d.spatula.x, y: d.spatula.y }, to: { x: d.tube.x, y: d.tube.y - 110 } };
      if (!r.dissolved) return { text: 'Tinh thể thuốc tím đang tan tạo dung dịch màu tím...', from: null, to: null };
      return { text: 'Hoàn thành! KMnO₄ tan đều tạo dung dịch đồng nhất.', from: null, to: null };
    }
    if (lid === 'k6_tach') {
      const d = this.s.k6_tach, r = d.run;
      if (!d.brine.capOpen && !r.brinePoured) return { text: 'Chạm nắp lọ nước muối (NaCl) để mở nắp.', from: { x: d.brine.capX, y: d.brine.capY }, to: null };
      if (!r.brinePoured) return { text: `Kéo lọ nước muối rót 2,0 mL vào bát sứ (${d.evapDish.ml.toFixed(1)}/2,0 mL).`, from: { x: d.brine.x, y: d.brine.y }, to: { x: d.evapDish.x - 45, y: d.evapDish.y - 68 } };
      if (!d.lamp.on && !r.crystallized) {
        if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
        return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
      }
      if (!r.crystallized) return { text: 'Kéo đèn cồn đang cháy đặt dưới bát sứ để đun cạn.', from: { x: d.lamp.x, y: d.lamp.y }, to: { x: d.evapDish.x, y: 392 } };
      return { text: 'Hoàn thành! Nước bay hơi hết, còn lại tinh thể muối trắng.', from: null, to: null };
    }
    const d = this.s.k6_oxy, r = d.run;
    if (!d.jar.lidOpen) return { text: 'Chạm vào nắp kính đậy bình khí Oxygen (O₂) để mở bình.', from: { x: d.jar.lidX, y: d.jar.lidY }, to: null };
    if (!r.emberLit) {
      if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
      return { text: 'Kéo bật lửa đang cháy châm đầu que đóm để tạo tàn đỏ.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.splint.x - 62, y: d.splint.y } };
    }
    if (!r.flared) return { text: 'Kéo que đóm còn tàn đỏ đưa vào bình khí Oxygen.', from: { x: d.splint.x - 50, y: d.splint.y }, to: { x: d.jar.x, y: d.jar.y - 25 } };
    return { text: 'Hoàn thành! Khí Oxygen làm que đóm tàn đỏ bùng cháy sáng.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._key();
    if (lid === 'k6_dd') {
      const d = this.s.k6_dd;
      if (helpers.hitBox(p.x, p.y, d.water.capX, d.water.capY, 50 * pad, 38 * pad)) {
        d.water.capOpen = !d.water.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.water.x, d.water.y, 82 * pad, 155 * pad)) return { target: 'k6_water', obj: d.water };
      if (helpers.hitBox(p.x, p.y, d.spatula.x, d.spatula.y, 130 * pad, 54 * pad)) return { target: 'k6_spatula', obj: d.spatula };
      return null;
    }
    if (lid === 'k6_tach') {
      const d = this.s.k6_tach;
      if (helpers.hitBox(p.x, p.y, d.brine.capX, d.brine.capY, 50 * pad, 38 * pad)) {
        d.brine.capOpen = !d.brine.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.brine.x, d.brine.y, 82 * pad, 155 * pad)) return { target: 'k6_brine', obj: d.brine };
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) return { target: 'k6_tach_lighter', obj: d.lighter };
      if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y - 8, 92 * pad, 124 * pad)) return { target: 'k6_lamp', obj: d.lamp };
      return null;
    }
    const d = this.s.k6_oxy;
    if (helpers.hitBox(p.x, p.y, d.jar.lidX, d.jar.lidY, 96 * pad, 34 * pad)) {
      d.jar.lidOpen = !d.jar.lidOpen;
      if (d.jar.lidOpen) d.run.lidOpened = true;
      LabAudio.playGlassClick();
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) return { target: 'k6_oxy_lighter', obj: d.lighter };
    if (helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 136 * pad, 58 * pad)) {
      return { target: 'k6_splint', obj: d.splint };
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'k6_splint') { this.s.k6_oxy.splint.x = nx; this.s.k6_oxy.splint.y = ny; }
    else if (target === 'k6_water') { this.s.k6_dd.water.x = nx; this.s.k6_dd.water.y = ny; }
    else if (target === 'k6_spatula') {
      const sp = this.s.k6_dd.spatula, dish = this.s.k6_dd.dish;
      sp.x = nx; sp.y = ny;
      if (!sp.hasCrystal && !this.s.k6_dd.tube.crystalIn && Math.hypot((nx - 48) - dish.x, ny - dish.y) < 56) {
        sp.hasCrystal = true;
        LabAudio.playGlassClick();
      }
    }
    else if (target === 'k6_brine') { this.s.k6_tach.brine.x = nx; this.s.k6_tach.brine.y = ny; }
    else if (target === 'k6_lamp') { this.s.k6_tach.lamp.x = nx; this.s.k6_tach.lamp.y = ny; }
    else if (target === 'k6_tach_lighter') { this.s.k6_tach.lighter.x = nx; this.s.k6_tach.lighter.y = ny; }
    else if (target === 'k6_oxy_lighter') { this.s.k6_oxy.lighter.x = nx; this.s.k6_oxy.lighter.y = ny; }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'k6_tach_lighter' && !moved) {
      const l = this.s.k6_tach.lighter; l.on = !l.on;
      if (l.on) { l.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'k6_oxy_lighter' && !moved) {
      const l = this.s.k6_oxy.lighter; l.on = !l.on;
      if (l.on) { l.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'k6_lamp' && !moved) {
      const lp = this.s.k6_tach.lamp;
      if (lp.on) { lp.on = false; LabAudio.playGlassClick(); }
      else helpers.showToast('Hãy bật bật lửa rồi kéo lại gần bấc đèn cồn để châm lửa!', 'info');
    } else if (target === 'k6_spatula') {
      const d = this.s.k6_dd, sp = d.spatula, tu = d.tube;
      if (!sp.hasCrystal && !tu.crystalIn && !moved && Math.hypot(sp.x - d.dish.x, sp.y - d.dish.y) < 70) {
        sp.hasCrystal = true;
        LabAudio.playGlassClick();
        helpers.showToast('Đã lấy tinh thể thuốc tím KMnO₄ lên thìa!', 'info');
      } else if (sp.hasCrystal && (Math.hypot((sp.x - 48) - tu.x, sp.y - (tu.y - 105)) < 82 || Math.hypot(sp.x - tu.x, sp.y - (tu.y - 105)) < 72)) {
        if (tu.ml < 2.6) {
          helpers.showToast('Hãy rót khoảng 3 mL nước cất vào ống nghiệm trước!', 'warn');
        } else {
          sp.hasCrystal = false;
          tu.crystalIn = true;
          d.run.crystalAdded = true;
          LabAudio.playDrop();
          helpers.showToast('Đã cho tinh thể thuốc tím vào nước!', 'info');
        }
      }
    }
  },

  onHover(expId, p, helpers) {
    const lid = this._key();
    if (lid === 'k6_dd') {
      const d = this.s.k6_dd;
      if (helpers.hitBox(p.x, p.y, d.water.capX, d.water.capY, 44, 34)) return { text: d.water.capOpen ? 'Nắp lọ Nước cất (Chạm đậy)' : 'Nắp lọ Nước cất (Chạm mở)', x: d.water.capX, y: d.water.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.water.x, d.water.y, 78, 150)) return { text: 'Nước cất (Dung môi H₂O)', x: d.water.x, y: d.water.y - 92, grab: true };
      if (helpers.hitBox(p.x, p.y, d.spatula.x, d.spatula.y, 124, 48)) return { text: 'Thìa lấy tinh thể thuốc tím (KMnO₄)', x: d.spatula.x, y: d.spatula.y - 32, grab: true };
      return null;
    }
    if (lid === 'k6_tach') {
      const d = this.s.k6_tach;
      if (helpers.hitBox(p.x, p.y, d.brine.capX, d.brine.capY, 44, 34)) return { text: d.brine.capOpen ? 'Nắp lọ Nước muối (Chạm đậy)' : 'Nắp lọ Nước muối (Chạm mở)', x: d.brine.capX, y: d.brine.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.brine.x, d.brine.y, 78, 150)) return { text: 'Dung dịch muối ăn NaCl', x: d.brine.x, y: d.brine.y - 92, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm đèn cồn)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y - 8, 86, 114)) return { text: d.lamp.on ? 'Đèn cồn đang cháy (Kéo đun nóng)' : 'Đèn cồn (Dùng bật lửa để châm)', x: d.lamp.x, y: d.lamp.y - 70, grab: true };
      return null;
    }
    const d = this.s.k6_oxy;
    if (helpers.hitBox(p.x, p.y, d.jar.lidX, d.jar.lidY, 92, 30)) return { text: d.jar.lidOpen ? 'Tấm kính đậy bình Oxygen (Chạm đậy)' : 'Tấm kính đậy bình Oxygen (Chạm mở)', x: d.jar.lidX, y: d.jar.lidY - 20, grab: true };
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm que đóm)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
    if (helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 128, 48)) return { text: d.splint.ember ? 'Que đóm còn tàn đỏ' : 'Que đóm gỗ (Châm lửa trước)', x: d.splint.x, y: d.splint.y - 32, grab: true };
    return null;
  },

  updateAutoDemo(expId, autoDemo, dt, helpers) {
    const lid = this._key();
    if (lid === 'k6_dd') {
      const d = this.s.k6_dd, r = d.run;
      if (!d.water.capOpen && d.tube.ml < 2.7) { d.water.capOpen = true; LabAudio.playGlassClick(); return; }
      if (d.tube.ml < 2.8) {
        d.water.x = damp(d.water.x, d.tube.x - 42, 4.5, dt);
        d.water.y = damp(d.water.y, d.tube.y - 135, 4.5, dt);
        return;
      }
      if (d.water.capOpen) d.water.capOpen = false;
      d.water.x = damp(d.water.x, d.water.hx, 5.5, dt);
      d.water.y = damp(d.water.y, d.water.hy, 5.5, dt);
      if (!d.spatula.hasCrystal && !d.tube.crystalIn) {
        d.spatula.x = damp(d.spatula.x, d.dish.x + 48, 5, dt);
        d.spatula.y = damp(d.spatula.y, d.dish.y - 4, 5, dt);
        if (Math.hypot((d.spatula.x - 48) - d.dish.x, d.spatula.y - (d.dish.y - 4)) < 16) {
          d.spatula.hasCrystal = true; LabAudio.playGlassClick();
        }
        return;
      }
      if (!d.tube.crystalIn) {
        d.spatula.x = damp(d.spatula.x, d.tube.x + 48, 4.5, dt);
        d.spatula.y = damp(d.spatula.y, d.tube.y - 108, 4.5, dt);
        if (Math.hypot((d.spatula.x - 48) - d.tube.x, d.spatula.y - (d.tube.y - 108)) < 18) {
          d.spatula.hasCrystal = false; d.tube.crystalIn = true; r.crystalAdded = true; LabAudio.playDrop();
        }
        return;
      }
      d.spatula.x = damp(d.spatula.x, d.spatula.hx, 5.5, dt);
      d.spatula.y = damp(d.spatula.y, d.spatula.hy, 5.5, dt);
      if (r.dissolved) helpers.stopAutoDemo();
      return;
    }
    if (lid === 'k6_tach') {
      const d = this.s.k6_tach, r = d.run;
      if (!d.brine.capOpen && !r.brinePoured) { d.brine.capOpen = true; LabAudio.playGlassClick(); return; }
      if (!r.brinePoured) {
        d.brine.x = damp(d.brine.x, d.evapDish.x - 45, 4.5, dt);
        d.brine.y = damp(d.brine.y, d.evapDish.y - 68, 4.5, dt);
        return;
      }
      if (d.brine.capOpen) d.brine.capOpen = false;
      d.brine.x = damp(d.brine.x, d.brine.hx, 5.5, dt);
      d.brine.y = damp(d.brine.y, d.brine.hy, 5.5, dt);
      if (!d.lamp.on && !r.crystallized) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
        d.lighter.x = damp(d.lighter.x, d.lamp.x + 4, 4.6, dt);
        d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.6, dt);
        return;
      }
      d.lighter.on = false;
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      if (!r.crystallized) {
        d.lamp.x = damp(d.lamp.x, d.evapDish.x, 4.5, dt);
        d.lamp.y = damp(d.lamp.y, 392, 4.5, dt);
        return;
      }
      d.lamp.x = damp(d.lamp.x, d.lamp.hx, 5.5, dt);
      d.lamp.y = damp(d.lamp.y, d.lamp.hy, 5.5, dt);
      if (Math.hypot(d.lamp.x - d.lamp.hx, d.lamp.y - d.lamp.hy) < 14) {
        helpers.stopAutoDemo();
      }
      return;
    }
    const d = this.s.k6_oxy, r = d.run;
    if (!d.jar.lidOpen) { d.jar.lidOpen = true; r.lidOpened = true; LabAudio.playGlassClick(); return; }
    if (!d.splint.ember) {
      if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
      d.lighter.x = damp(d.lighter.x, d.splint.x - 54, 4.6, dt);
      d.lighter.y = damp(d.lighter.y, d.splint.y + 40, 4.6, dt);
      return;
    }
    d.lighter.on = false;
    d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
    d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    if (!r.flared || d.splint.flareT < 1.0) {
      d.splint.x = damp(d.splint.x, d.jar.x + 62, 4.5, dt);
      d.splint.y = damp(d.splint.y, d.jar.y - 16, 4.5, dt);
      if (r.flared) d.splint.flareT += dt;
      return;
    }
    d.splint.x = damp(d.splint.x, d.splint.hx, 5.5, dt);
    d.splint.y = damp(d.splint.y, d.splint.hy, 5.5, dt);
    if (Math.hypot(d.splint.x - d.splint.hx, d.splint.y - d.splint.hy) < 16) {
      helpers.stopAutoDemo();
    }
  },

  update(expId, dt, dragTarget, isAutoDemo, helpers) {
    const lid = this._key();

    if (lid === 'k6_dd') {
      const d = this.s.k6_dd, w = d.water, tu = d.tube, sp = d.spatula, r = d.run;
      if (w.capOpen) { w.capX = damp(w.capX, w.hx + 52, 8, dt); w.capY = damp(w.capY, 412, 8, dt); }
      else { w.capX = w.x; w.capY = w.y - 82; }

      if (dragTarget !== 'k6_water' && !isAutoDemo) { w.x = damp(w.x, w.hx, 5.5, dt); w.y = damp(w.y, w.hy, 5.5, dt); }
      if (dragTarget !== 'k6_spatula' && !isAutoDemo) { sp.x = damp(sp.x, sp.hx, 5.5, dt); sp.y = damp(sp.y, sp.hy, 5.5, dt); }

      const overTube = Math.abs(w.x - tu.x) < 92 && w.y < tu.y - 76 && w.y > 70;
      if (overTube && w.capOpen && !isAutoDemo && helpers.minigameEnabled && dragTarget === 'k6_water' && !LabMinigame.active && !d.mgDone && tu.ml < 2.6) {
        helpers.cancelDrag();
        w.x = w.hx; w.y = w.hy; w.angle = 0; w.pouring = false;
        LabMinigame.open({
          mode: 'measure_closeup',
          title: 'Đong 3,0 mL nước cất (H₂O)',
          subtitle: 'Góc nhìn cận cảnh · Chạm đúng vùng xanh lá để rót đủ 3,0 mL',
          actionLabel: 'RÓT NƯỚC CẤT',
          hitText: 'Chuẩn vạch! Đã rót thêm 1,5 mL nước cất.',
          needed: 2,
          speed: 0.88,
          zoneWidth: 0.30,
          onHit: () => {
            tu.ml = Math.min(3.0, tu.ml + 1.5);
            LabAudio.playDrop();
            if (tu.ml >= 2.6 && !r.waterPoured) {
              r.waterPoured = true;
              helpers.showToast('Đã rót đủ 3 mL nước cất!', 'info');
            }
          },
          onComplete: () => { d.mgDone = true; },
          onDismiss: () => { d.mgDone = true; }
        });
        return;
      }
      const pouring = helpers.updateBottlePour({
        bottle: w, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 30),
        overTarget: overTube, isDragging: dragTarget === 'k6_water', isFull: tu.ml >= 3.4,
        spill: d.spill, dt,
        spillTitle: 'Đổ nước cất ra mặt bàn!',
        spillDesc: 'Hãy nhấc chai nước cất lên cao qua miệng ống nghiệm rồi mới đưa vào rót để không làm ướt bàn thí nghiệm!',
        onPour: () => {
          tu.ml = Math.min(3.4, tu.ml + dt * 1.65);
          if (tu.ml >= 2.6 && !r.waterPoured) {
            r.waterPoured = true;
            helpers.showToast('Đã rót đủ 3 mL nước cất!', 'info');
          }
        }
      });
      LabAudio.setPour(pouring);

      if (tu.crystalIn && !r.dissolved) {
        tu.purpleProgress = Math.min(1, tu.purpleProgress + dt * 0.42);
        if (tu.purpleProgress >= 0.95) {
          r.dissolved = true;
          tu.done = true;
          helpers.unlockDiscovery('k6_kmno4', 'Thuốc tím KMnO₄ tan đều tạo dung dịch màu tím đồng nhất!');
        }
      }
      const p = tu.purpleProgress;
      const rC = Math.round(186 * (1 - p) + 168 * p);
      const gC = Math.round(230 * (1 - p) + 34 * p);
      const bC = Math.round(253 * (1 - p) + 195 * p);
      tu.liquidTop = `rgba(${rC},${gC},${bC},${(0.55 + 0.35 * p).toFixed(2)})`;
      tu.liquidBot = `rgba(${rC},${gC},${bC},${(0.38 + 0.48 * p).toFixed(2)})`;
      tu.volumeLabel = tu.done ? 'dd KMnO₄ tím đồng nhất' : `Ống nghiệm (${fmtMl(tu.ml)} / 3,0 mL)`;
      tu.volumeMode = tu.done ? 'success' : (r.waterPoured ? 'success' : 'normal');
      return;
    }

    if (lid === 'k6_tach') {
      const d = this.s.k6_tach, b = d.brine, ed = d.evapDish, lp = d.lamp, r = d.run;
      d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lighter.on && !lp.on && Math.hypot(d.lighter.x - 4 - lp.x, (d.lighter.y - 52) - (lp.y - 42)) < 56) {
        lp.on = true; LabAudio.playIgnite();
      }
      if (dragTarget !== 'k6_tach_lighter' && !isAutoDemo) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      if (b.capOpen) { b.capX = damp(b.capX, b.hx + 52, 8, dt); b.capY = damp(b.capY, 412, 8, dt); }
      else { b.capX = b.x; b.capY = b.y - 82; }

      if (dragTarget !== 'k6_brine' && !isAutoDemo) { b.x = damp(b.x, b.hx, 5.5, dt); b.y = damp(b.y, b.hy, 5.5, dt); }

      const overDish = Math.abs(b.x - ed.x) < 96 && b.y < ed.y - 36 && b.y > 70;
      if (overDish && b.capOpen && !isAutoDemo && helpers.minigameEnabled && dragTarget === 'k6_brine' && !LabMinigame.active && !d.mgDone && ed.ml < 1.9) {
        helpers.cancelDrag();
        b.x = b.hx; b.y = b.hy; b.angle = 0; b.pouring = false;
        LabMinigame.open({
          mode: 'measure_closeup',
          title: 'Đong 2,0 mL nước muối (NaCl)',
          subtitle: 'Góc nhìn cận cảnh · Chạm vùng xanh lá để rót đủ 2,0 mL vào bát sứ',
          actionLabel: 'RÓT NƯỚC MUỐI',
          hitText: 'Chuẩn! Nước muối đã vào bát sứ.',
          needed: 2,
          speed: 0.88,
          zoneWidth: 0.30,
          onHit: () => {
            ed.ml = Math.min(2.0, ed.ml + 1.0);
            ed.saltCrust = Math.max(0, Math.min(1, 1 - ed.ml / 2.0));
            LabAudio.playDrop();
            if (ed.ml >= 1.9 && !r.brinePoured) {
              r.brinePoured = true;
              helpers.showToast('Đã rót 2 mL dung dịch muối ăn vào bát sứ!', 'info');
            }
          },
          onComplete: () => { d.mgDone = true; },
          onDismiss: () => { d.mgDone = true; }
        });
        return;
      }
      const pouring = helpers.updateBottlePour({
        bottle: b, targetX: ed.x, targetY: ed.y - 4,
        overTarget: overDish, isDragging: dragTarget === 'k6_brine', isFull: ed.ml >= 2.5,
        spill: d.spill, dt,
        spillTitle: 'Đổ nước muối ra mặt bàn!',
        spillDesc: 'Đừng hạ thấp hoặc đặt lệch chai muối ăn khi đang mở nắp — hãy đưa miệng chai vào đúng phía trên bát sứ!',
        onPour: () => {
          ed.ml = Math.min(2.5, ed.ml + dt * 1.45);
          ed.saltCrust = Math.max(0, Math.min(1, ed.saltCrust - dt * 0.45));
          if (ed.ml >= 1.9 && !r.brinePoured) {
            r.brinePoured = true;
            helpers.showToast('Đã rót 2 mL dung dịch muối ăn vào bát sứ!', 'info');
          }
        }
      });
      LabAudio.setPour(pouring);

      const under = lp.on && Math.hypot(lp.x - ed.x, lp.y - 392) < 72;
      lp.under = under;
      if (dragTarget !== 'k6_lamp' && !isAutoDemo) {
        lp.x = damp(lp.x, under ? ed.x : lp.hx, 5.5, dt);
        lp.y = damp(lp.y, lp.hy, 5.5, dt);
      }
      LabAudio.setFlame(lp.on, false);

      if (under && !r.brinePoured && ed.ml < 0.05 && !d.warnedNoBrine) {
        d.warnedNoBrine = true;
        helpers.showToast('Hãy rót khoảng 2 mL nước muối (NaCl) vào bát sứ trước khi đun!', 'warn');
      }
      if (under && ed.ml > 0.04) {
        r.lampHeated = true;
        ed.temp = Math.min(104, ed.temp + dt * 36);
        if (ed.temp >= 85) {
          ed.ml = Math.max(0, ed.ml - dt * 0.65);
          ed.saltCrust = Math.max(0, Math.min(1, 1 - ed.ml / 2.0));
          if (Math.random() < 0.5) {
            helpers.spawn({ type: 'steam', x: ed.x + (Math.random() - 0.5) * 44, y: ed.y - 8, vx: (Math.random() - 0.5) * 14, vy: -28 - Math.random() * 18, size: 8 + Math.random() * 5, life: 0.75, decay: 0.9 });
          }
          if (ed.ml <= 0.04) {
            ed.ml = 0;
            ed.saltCrust = 1;
            if (!r.crystallized) {
              r.crystallized = true;
              lp.on = false;
              helpers.unlockDiscovery('k6_evapSalt', 'Cô cạn thành công: Nước bay hơi hết, thu được muối ăn NaCl kết tinh trắng!');
            }
          }
        }
      } else {
        ed.temp = Math.max(25, ed.temp - dt * 15);
      }
      return;
    }

    // k6_oxy: Oxygen supports combustion
    const d = this.s.k6_oxy, jar = d.jar, sp = d.splint, r = d.run;
    d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
    if (d.lighter.on && !sp.ember && Math.hypot(d.lighter.x - 4 - (sp.x - 65), (d.lighter.y - 52) - sp.y) < 58) {
      sp.ember = true; r.emberLit = true; LabAudio.playIgnite();
      helpers.showToast('Que đóm đã có tàn đỏ! Đưa vào trong bình khí O₂.', 'info');
    }
    if (dragTarget !== 'k6_oxy_lighter' && !isAutoDemo) {
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    }
    jar.lidX = damp(jar.lidX, jar.lidOpen ? jar.x - 125 : jar.x, 8, dt);
    jar.lidY = damp(jar.lidY, jar.lidOpen ? 415 : 236, 8, dt);

    const tipX = sp.x - 65, tipY = sp.y;
    const insideJar = sp.ember && jar.lidOpen && Math.abs(tipX - jar.x) < 42 && tipY > 242 && tipY < 395;

    if (dragTarget !== 'k6_splint' && !isAutoDemo) {
      if (insideJar && !r.flared) {
        sp.x = damp(sp.x, jar.x + 62, 6, dt);
        sp.y = damp(sp.y, jar.y - 16, 6, dt);
      } else {
        sp.x = damp(sp.x, sp.hx, 5.5, dt);
        sp.y = damp(sp.y, sp.hy, 5.5, dt);
      }
    }

    if (insideJar) {
      r.inserted = true;
      if (!sp.flaming) {
        sp.flaming = true;
        LabAudio.playIgnite();
      }
      LabAudio.setFlame(true, true);
      if (Math.random() < 0.45) {
        helpers.spawn({ type: 'spark', x: tipX + (Math.random() - 0.5) * 12, y: tipY + (Math.random() - 0.5) * 12, vx: (Math.random() - 0.5) * 35, vy: -35 - Math.random() * 25, size: 4, life: 0.6, decay: 1.4 });
      }
      jar.o2Left = Math.max(0.2, jar.o2Left - dt * 0.45);
      if (jar.o2Left <= 0.65 && !r.flared) {
        r.flared = true;
        helpers.unlockDiscovery('k6_oxyGlow', 'Que đóm còn tàn đỏ bùng cháy sáng rực trong bình khí Oxygen (O₂)!');
      }
    } else {
      sp.flaming = false;
      LabAudio.setFlame(false);
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._key();

    if (lid === 'k6_dd') {
      const d = this.s.k6_dd, w = d.water, tu = d.tube, sp = d.spatula, dish = d.dish;
      const p = tu.purpleProgress;
      drawTestTubeInRack(ctx, tu, isDark, true);
      if (tu.crystalIn && p < 0.95) {
        ctx.save();
        ctx.fillStyle = `rgba(126,34,206,${(1 - p).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(tu.x, tu.y + 72, 4.5 * (1 - p * 0.7), 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      drawBenchSpill(ctx, d.spill);
      if (dragTarget === 'k6_water') drawActiveHalo(ctx, w.x, w.y, 50);
      drawBottlePourEffects(ctx, w, nowMs);
      drawReagentBottle(ctx, w, { labelMain: 'NƯỚC CẤT', formula: 'H₂O', subNote: 'Dung môi', accent: '#0284c7', liquidColor: 'rgba(186,230,253,0.68)', liquidDeep: 'rgba(125,211,252,0.42)', capColor1: '#0369a1', capColor2: '#38bdf8', capColor3: '#0c4a6e' }, isDark);

      // KMnO4 dish & spatula
      ctx.save();
      drawContactShadow(ctx, dish.x, 422, 42, 7, false);
      ctx.fillStyle = isDark ? '#334155' : '#f8fafc';
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(dish.x, dish.y + 10, 42, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#581c87';
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath(); ctx.arc(dish.x + i * 6, dish.y + 8 + (i % 2) * 2, 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      drawReadoutPill(ctx, dish.x, 448, 'Thuốc tím KMnO₄', 'normal', isDark, 118);

      if (dragTarget === 'k6_spatula') drawActiveHalo(ctx, sp.x, sp.y, 44);
      drawGlassSpatula(ctx, sp.x, sp.y, sp.hasCrystal, isDark, '#581c87');
      return;
    }

    if (lid === 'k6_tach') {
      const d = this.s.k6_tach, b = d.brine, ed = d.evapDish, lp = d.lamp;
      drawTripodGauze(ctx, ed.x, 324, 134, 98, isDark);
      if (dragTarget === 'k6_lamp') drawActiveHalo(ctx, lp.x, lp.y, 48);
      drawSpiritLamp(ctx, lp, isDark, nowMs);
      if (Math.abs(lp.x - ed.x) > 165 && Math.abs(lp.x - d.lighter.x) > 110) {
        drawReadoutPill(ctx, lp.x, 464, lp.on ? 'Đèn cồn đang cháy' : 'Đèn cồn', lp.on ? 'hot' : 'normal', isDark, 106);
      }

      drawPorcelainDish(ctx, { x: ed.x, y: ed.y, ml: ed.ml, spillMl: 0, burning: false }, isDark);
      if (ed.saltCrust > 0.08) {
        ctx.save();
        ctx.fillStyle = `rgba(255,255,255,${Math.min(1, ed.saltCrust)})`;
        ctx.strokeStyle = `rgba(148,163,184,${ed.saltCrust * 0.7})`;
        ctx.lineWidth = 1;
        for (let i = -4; i <= 4; i++) {
          const cx = ed.x + i * 5.2;
          const cy = ed.y - 4 - Math.abs(i) * 1.1;
          ctx.beginPath();
          ctx.arc(cx, cy, 2.8 * ed.saltCrust, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
      drawReadoutPill(ctx, ed.x, 464, ed.saltCrust >= 0.98 ? 'Muối ăn NaCl kết tinh trắng!' : `Bát sứ cô cạn (${fmtMl(ed.ml)} / 2,0 mL)`, ed.saltCrust >= 0.98 ? 'success' : (ed.temp > 80 ? 'hot' : 'normal'), isDark, 155);

      if (dragTarget === 'k6_tach_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 44);
      drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 1.0, 0, 0, nowMs);
      if (Math.abs(d.lighter.x - ed.x) > 155) {
        drawReadoutPill(ctx, d.lighter.x, 464, d.lighter.on ? 'Bật lửa cháy' : 'Bật lửa', d.lighter.on ? 'hot' : 'normal', isDark, 88);
      }

      drawBenchSpill(ctx, d.spill);
      if (dragTarget === 'k6_brine') drawActiveHalo(ctx, b.x, b.y, 50);
      drawBottlePourEffects(ctx, b, nowMs);
      drawReagentBottle(ctx, b, { labelMain: 'NƯỚC MUỐI', formula: 'NaCl (dd)', subNote: 'Dung dịch loãng', accent: '#0369a1', liquidColor: 'rgba(224,242,254,0.75)', liquidDeep: 'rgba(186,230,253,0.48)', capColor1: '#0369a1', capColor2: '#38bdf8', capColor3: '#0c4a6e' }, isDark);
      return;
    }

    // k6_oxy: Gas jar with O2 + lighter + splint
    const d = this.s.k6_oxy, jar = d.jar, sp = d.splint;
    drawContactShadow(ctx, jar.x, 422, 54, 9, false);
    ctx.save();
    roundRectPath(ctx, jar.x - 46, 240, 92, 180, 14);
    ctx.fillStyle = isDark ? 'rgba(186,230,253,0.10)' : 'rgba(224,242,254,0.48)';
    ctx.fill();
    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.7)' : 'rgba(71,85,105,0.65)';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.fillStyle = isDark ? '#38bdf8' : '#0369a1';
    ctx.font = `800 15px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText('O₂', jar.x, 342);
    ctx.font = `600 11px ${FONT}`;
    ctx.fillText('Khí Oxygen', jar.x, 360);

    // Glass cover plate
    roundRectPath(ctx, jar.lidX - 52, jar.lidY - 5, 104, 10, 4);
    ctx.fillStyle = isDark ? 'rgba(148,163,184,0.65)' : 'rgba(203,213,225,0.88)';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    drawReadoutPill(ctx, jar.x, 448, jar.lidOpen ? 'Bình khí O₂ (Đã mở nắp)' : 'Bình khí O₂ (Chạm mở nắp kính)', 'normal', isDark, 155);

    if (dragTarget === 'k6_oxy_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 44);
    drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 1.0, 0, 0, nowMs);
    if (Math.abs(d.lighter.x - jar.x) > 150) {
      drawReadoutPill(ctx, d.lighter.x, 448, d.lighter.on ? 'Bật lửa cháy' : 'Bật lửa', d.lighter.on ? 'hot' : 'normal', isDark, 88);
    }

    if (dragTarget === 'k6_splint') drawActiveHalo(ctx, sp.x, sp.y, 48);
    drawWoodenSplint(ctx, sp.x, sp.y, sp.flaming, 130, 1.0, false, nowMs);
    if (sp.ember && !sp.flaming) {
      // Glowing red ember aligned to splint tip (-65, 0)
      ctx.save();
      const pulse = 0.75 + 0.25 * Math.sin(nowMs * 0.012);
      ctx.fillStyle = `rgba(239,68,68,${pulse})`;
      ctx.beginPath(); ctx.arc(sp.x - 65, sp.y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(sp.x - 65, sp.y, 2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (sp.flaming && ParticleSprites.warmFlame) {
      // Extra bright flare inside O2 jar
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.drawImage(ParticleSprites.warmFlame, sp.x - 65 - 38, sp.y - 14 - 38, 76, 76);
      ctx.restore();
    }
    if (Math.abs(sp.x - jar.x) > 155 && Math.abs(sp.x - d.lighter.x) > 120) {
      drawReadoutPill(ctx, sp.x, 448, sp.flaming ? 'Bùng cháy sáng rực!' : (sp.ember ? 'Que đóm còn tàn đỏ' : 'Que đóm gỗ'), sp.flaming ? 'hot' : 'normal', isDark, 128);
    }
  }
};
