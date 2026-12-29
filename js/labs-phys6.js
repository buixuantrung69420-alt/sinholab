/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 6 · 5 bài · 8 thí nghiệm
   - vl6_b5_8 (tn1..tn4): Đo chiều dài, khối lượng, thời gian, nhiệt độ
   - vl6_b40  (tn1):      Nhận biết tác dụng của lực
   - vl6_b42  (tn1):      Khảo sát độ dãn của lò xo
   - vl6_b43  (tn1):      Thực hành đo lực / trọng lượng bằng lực kế
   - vl6_b45  (tn1):      Khảo sát lực cản của nước
   ========================================================================== */

const LabPhys6 = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'vl6_b5_8'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'vl6_b5_8') {
      this.s.vl6_b5_8_tn1 = { pencil: { x: 640, y: 270, hx: 640, hy: 270 }, aligned: false, run: { aligned: false, read: false } };
      this.s.vl6_b5_8_tn2 = { zeroed: false, obj: { x: 760, y: 365, hx: 760, hy: 365, placed: false }, mass: 0, run: { zeroed: false, weighed: false } };
      this.s.vl6_b5_8_tn3 = { running: false, ballX: 220, t: 0, run: { started: false, stopped: false } };
      this.s.vl6_b5_8_tn4 = { therm: { x: 500, y: 170, hx: 500, hy: 170 }, temp: 26, tested: { cold: false, room: false, warm: false }, run: { all: false } };
    }
    if (!only || only === 'vl6_b40') {
      this.s.vl6_b40_tn1 = { cartX: 165, cartV: 0, springComp: 0, ballX: 770, magX: 860, run: { cart: false, spring: false, magnet: false } };
    }
    if (!only || only === 'vl6_b42') {
      this.s.vl6_b42_tn1 = { weights: 0, log: [false, false, false], run: { done: false } };
    }
    if (!only || only === 'vl6_b43') {
      this.s.vl6_b43_tn1 = { zeroed: false, item: null, tested: { pen: false, book: false, weight: false }, run: { zeroed: false, measured: false } };
    }
    if (!only || only === 'vl6_b45') {
      this.s.vl6_b45_tn1 = { mode: null, tested: { air: false, small: false, large: false }, run: { air: false, water: false } };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    const r = d.run;
    if (lid === 'vl6_b5_8' && expId === 'tn1') return [
      { label: 'Kéo bút chì căn đúng vạch 0 của thước mm', done: r.aligned },
      { label: 'Đọc chiều dài cây bút chì (12,4 cm)', done: r.read }
    ];
    if (lid === 'vl6_b5_8' && expId === 'tn2') return [
      { label: 'Bấm "Về 0 (Tare)" để hiệu chỉnh cân điện tử', done: r.zeroed },
      { label: 'Đặt vật mẫu lên đĩa cân và đọc kết quả (150 g)', done: r.weighed }
    ];
    if (lid === 'vl6_b5_8' && expId === 'tn3') return [
      { label: 'Bấm "Bắt đầu" cho bi lăn qua 2 vạch A → B', done: r.started },
      { label: 'Bấm "Dừng" đồng hồ bấm giây để ghi thời gian', done: r.stopped }
    ];
    if (lid === 'vl6_b5_8' && expId === 'tn4') return [
      { label: 'Nhúng nhiệt kế đo cốc nước lạnh (10 °C)', done: d.tested.cold },
      { label: 'Nhúng nhiệt kế đo cốc nước nguội (26 °C)', done: d.tested.room },
      { label: 'Nhúng nhiệt kế đo cốc nước ấm (52 °C)', done: d.tested.warm }
    ];
    if (lid === 'vl6_b40') return [
      { label: 'Đẩy xe lăn (biến đổi chuyển động)', done: r.cart },
      { label: 'Ép lò xo lá tròn (làm vật biến dạng)', done: r.spring },
      { label: 'Chạm nam châm hút bi sắt (tác dụng không tiếp xúc)', done: r.magnet }
    ];
    if (lid === 'vl6_b42') return [
      { label: 'Treo quả nặng thứ 1 (50 g)', done: d.log[0] },
      { label: 'Treo quả nặng thứ 2 (100 g)', done: d.log[1] },
      { label: 'Treo quả nặng thứ 3 (150 g)', done: d.log[2] }
    ];
    if (lid === 'vl6_b43') return [
      { label: 'Hiệu chỉnh lực kế về vạch 0 N', done: r.zeroed },
      { label: 'Treo vật mẫu và đọc trọng lượng (P = 10 · m)', done: r.measured }
    ];
    if (lid === 'vl6_b45') return [
      { label: 'Đo lực kéo trong không khí', done: d.tested.air },
      { label: 'Đo lực kéo tấm cản nhỏ trong nước', done: d.tested.small },
      { label: 'Đo lực kéo tấm cản lớn trong nước', done: d.tested.large }
    ];
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    const r = d.run;
    if (lid === 'vl6_b5_8' && expId === 'tn1') return r.read ? { text: 'Hoàn thành! Chiều dài bút chì là 12,4 cm.', from: null, to: null } : { text: 'Kéo đầu trái bút chì trùng vào vạch 0 của thước thẳng.', from: { x: d.pencil.x, y: d.pencil.y }, to: { x: 350, y: 295 } };
    if (lid === 'vl6_b5_8' && expId === 'tn2') {
      if (!r.zeroed) return { text: 'Chạm nút "Về 0" để hiệu chỉnh cân điện tử.', from: { x: 500, y: 425 }, to: null };
      if (!r.weighed) return { text: 'Kéo vật mẫu đặt lên mặt cân điện tử.', from: { x: d.obj.x, y: d.obj.y }, to: { x: 500, y: 315 } };
      return { text: 'Hoàn thành! Khối lượng vật mẫu đo được là 150 g.', from: null, to: null };
    }
    if (lid === 'vl6_b5_8' && expId === 'tn3') {
      if (!r.started) return { text: 'Chạm nút "Bắt đầu" để thả bi lăn và bật đồng hồ bấm giây.', from: { x: 400, y: 425 }, to: null };
      if (!r.stopped) return { text: 'Chạm nút "Dừng" khi viên bi lăn qua vạch B.', from: { x: 600, y: 425 }, to: null };
      return { text: `Hoàn thành! Thời gian đo được là ${d.t.toFixed(2)} s.`, from: null, to: null };
    }
    if (lid === 'vl6_b5_8' && expId === 'tn4') {
      if (r.all) return { text: 'Hoàn thành! Cảm giác tay không chính xác bằng nhiệt kế.', from: null, to: null };
      if (!d.tested.cold) return { text: 'Kéo bầu nhiệt kế nhúng vào cốc nước lạnh (10 °C).', from: { x: d.therm.x, y: d.therm.y }, to: { x: 260, y: 330 } };
      if (!d.tested.room) return { text: 'Kéo bầu nhiệt kế nhúng vào cốc nước nguội (26 °C).', from: { x: d.therm.x, y: d.therm.y }, to: { x: 500, y: 330 } };
      return { text: 'Kéo bầu nhiệt kế nhúng vào cốc nước ấm (52 °C).', from: { x: d.therm.x, y: d.therm.y }, to: { x: 740, y: 330 } };
    }
    if (lid === 'vl6_b40') {
      if (!r.cart) return { text: 'Chạm vào xe lăn để đẩy cho xe chuyển động.', from: { x: d.cartX, y: 350 }, to: null };
      if (!r.spring) return { text: 'Chạm vào lò xo lá tròn để ép biến dạng.', from: { x: 500, y: 350 }, to: null };
      if (!r.magnet) return { text: 'Chạm vào nam châm để hút viên bi sắt.', from: { x: d.magX, y: 350 }, to: null };
      return { text: 'Hoàn thành! Lực làm vật biến dạng hoặc đổi chuyển động.', from: null, to: null };
    }
    if (lid === 'vl6_b42') {
      const cnt = d.log.filter(Boolean).length;
      return r.done
        ? { text: 'Hoàn thành! Độ dãn Δl tỉ lệ thuận với khối lượng vật treo.', from: null, to: null }
        : { text: `Chạm nút "+ Treo quả nặng 50 g" để đo mức tiếp theo (${cnt}/3 mức).`, from: { x: 700, y: 325 }, to: null };
    }
    if (lid === 'vl6_b43') {
      if (!r.zeroed) return { text: 'Chạm nút "Hiệu chỉnh 0 N" ở lực kế.', from: { x: 350, y: 425 }, to: null };
      if (!r.measured) return { text: 'Chạm chọn 1 vật mẫu (hộp bút, sách, quả nặng) để treo vào móc lực kế.', from: { x: 680, y: 205 }, to: null, allowRadius: 170 };
      return { text: 'Hoàn thành! Đã đo trọng lượng bằng lực kế (P = 10 · m).', from: null, to: null };
    }
    if (lid === 'vl6_b45') {
      if (!d.tested.air) return { text: 'Chạm "Kéo trong không khí" để đo lực cản ban đầu.', from: { x: 240, y: 415 }, to: null };
      if (!d.tested.small) return { text: 'Chạm "Tấm nhỏ (nước)" để đo lực cản với diện tích nhỏ.', from: { x: 500, y: 415 }, to: null };
      if (!d.tested.large) return { text: 'Chạm "Tấm lớn (nước)" để so sánh lực cản khi tăng diện tích.', from: { x: 760, y: 415 }, to: null };
      return { text: 'Hoàn thành! Lực cản nước lớn hơn không khí và tăng theo diện tích cản.', from: null, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl6_b5_8' && expId === 'tn1' && helpers.hitBox(p.x, p.y, d.pencil.x, d.pencil.y, 290 * pad, 60 * pad)) return { target: 'vl6_pencil', obj: d.pencil };
    if (lid === 'vl6_b5_8' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 500, 425, 160 * pad, 48 * pad)) { d.zeroed = true; d.run.zeroed = true; LabAudio.playGlassClick(); return { consumed: true }; }
      if (!d.obj.placed && helpers.hitBox(p.x, p.y, d.obj.x, d.obj.y, 100 * pad, 95 * pad)) return { target: 'vl6_obj', obj: d.obj };
    }
    if (lid === 'vl6_b5_8' && expId === 'tn3') {
      if (helpers.hitBox(p.x, p.y, 400, 425, 150 * pad, 50 * pad)) { d.running = true; d.ballX = 220; d.t = 0; d.run.started = true; LabAudio.playGlassClick(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, 600, 425, 150 * pad, 50 * pad) && d.running) {
        d.running = false; d.run.stopped = true; LabAudio.playGlassClick();
        helpers.unlock('vl6_b5_8_tn3', `Đã đo thời gian chuyển động: ${d.t.toFixed(2)} s!`);
        return { consumed: true };
      }
    }
    if (lid === 'vl6_b5_8' && expId === 'tn4' && helpers.hitBox(p.x, p.y, d.therm.x, d.therm.y, 85 * pad, 160 * pad)) return { target: 'vl6_therm', obj: d.therm };
    if (lid === 'vl6_b40') {
      if (helpers.hitBox(p.x, p.y, d.cartX, 350, 120 * pad, 90 * pad)) { d.cartV = 180; d.run.cart = true; LabAudio.playGlassClick(); }
      else if (helpers.hitBox(p.x, p.y, 500, 350, 120 * pad, 90 * pad)) { d.springComp = 1; d.run.spring = true; LabAudio.playMetalClink(); }
      else if (helpers.hitBox(p.x, p.y, d.magX, 350, 120 * pad, 90 * pad)) { d.ballX = d.magX - 38; d.run.magnet = true; LabAudio.playMetalClink(); }
      else return null;
      if (d.run.cart && d.run.spring && d.run.magnet) helpers.unlock('vl6_b40_tn1', 'Lực có thể làm vật biến đổi chuyển động hoặc biến dạng!');
      return { consumed: true };
    }
    if (lid === 'vl6_b42') {
      if (helpers.hitBox(p.x, p.y, 700, 325, 220 * pad, 50 * pad)) {
        d.weights = (d.weights + 1) % 4;
        if (d.weights > 0) d.log[d.weights - 1] = true;
        LabAudio.playMetalClink();
        if (d.log[0] && d.log[1] && d.log[2] && !d.run.done) {
          d.run.done = true;
          helpers.unlock('vl6_b42_tn1', 'Độ dãn lò xo Δl = l − l₀ tỉ lệ thuận với khối lượng vật treo!');
        }
        return { consumed: true };
      }
    }
    if (lid === 'vl6_b43') {
      if (helpers.hitBox(p.x, p.y, 350, 425, 170 * pad, 48 * pad)) { d.zeroed = true; d.run.zeroed = true; LabAudio.playGlassClick(); return { consumed: true }; }
      const items = [{ id: 'pen', y: 205 }, { id: 'book', y: 270 }, { id: 'weight', y: 335 }];
      for (const it of items) {
        if (helpers.hitBox(p.x, p.y, 680, it.y, 200 * pad, 48 * pad)) {
          d.item = it.id; d.tested[it.id] = true;
          if (d.zeroed) { d.run.measured = true; helpers.unlock('vl6_b43_tn1', 'Đã đo chính xác trọng lượng vật bằng lực kế (P = 10 · m)!'); }
          else helpers.showToast('Hãy hiệu chỉnh lực kế về 0 N trước nhé!', 'warn');
          LabAudio.playMetalClink();
          return { consumed: true };
        }
      }
    }
    if (lid === 'vl6_b45') {
      if (helpers.hitBox(p.x, p.y, 240, 415, 200 * pad, 50 * pad)) { d.mode = 'air'; d.tested.air = true; d.run.air = true; LabAudio.playGlassClick(); }
      else if (helpers.hitBox(p.x, p.y, 500, 415, 200 * pad, 50 * pad)) { d.mode = 'small'; d.tested.small = true; LabAudio.playGlassClick(); }
      else if (helpers.hitBox(p.x, p.y, 760, 415, 200 * pad, 50 * pad)) { d.mode = 'large'; d.tested.large = true; LabAudio.playGlassClick(); }
      else return null;
      if (d.tested.small && d.tested.large) d.run.water = true;
      if (d.run.air && d.run.water) helpers.unlock('vl6_b45_tn1', 'Lực cản của nước lớn hơn không khí và tăng theo diện tích mặt cản!');
      return { consumed: true };
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'vl6_pencil') { this.s.vl6_b5_8_tn1.pencil.x = nx; this.s.vl6_b5_8_tn1.pencil.y = ny; }
    else if (target === 'vl6_obj') { this.s.vl6_b5_8_tn2.obj.x = nx; this.s.vl6_b5_8_tn2.obj.y = ny; }
    else if (target === 'vl6_therm') { this.s.vl6_b5_8_tn4.therm.x = nx; this.s.vl6_b5_8_tn4.therm.y = ny; }
  },

  onPointerUp() {},

  onHover(expId, p, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl6_b5_8' && expId === 'tn1' && helpers.hitBox(p.x, p.y, d.pencil.x, d.pencil.y, 280, 56)) return { text: 'Bút chì (Kéo căn vào vạch 0)', x: d.pencil.x, y: d.pencil.y - 36, grab: true };
    if (lid === 'vl6_b5_8' && expId === 'tn2' && !d.obj.placed && helpers.hitBox(p.x, p.y, d.obj.x, d.obj.y, 95, 90)) return { text: 'Vật mẫu (Kéo lên cân)', x: d.obj.x, y: d.obj.y - 54, grab: true };
    if (lid === 'vl6_b5_8' && expId === 'tn4' && helpers.hitBox(p.x, p.y, d.therm.x, d.therm.y, 80, 150)) return { text: 'Nhiệt kế (Kéo nhúng 3 cốc)', x: d.therm.x, y: d.therm.y - 80, grab: true };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'vl6_b5_8' && expId === 'tn1') { d.pencil.x = damp(d.pencil.x, 350, 4.5, dt); d.pencil.y = damp(d.pencil.y, 295, 4.5, dt); }
    else if (lid === 'vl6_b5_8' && expId === 'tn2') {
      if (!d.zeroed) { d.zeroed = true; d.run.zeroed = true; return; }
      d.obj.x = damp(d.obj.x, 500, 4.5, dt); d.obj.y = damp(d.obj.y, 315, 4.5, dt);
    } else if (lid === 'vl6_b5_8' && expId === 'tn3') {
      if (!d.running) { d.running = true; d.run.started = true; }
      else if (d.ballX >= 740) { d.running = false; d.run.stopped = true; helpers.unlock('vl6_b5_8_tn3', `Đã đo thời gian chuyển động: ${d.t.toFixed(2)} s!`); }
    } else if (lid === 'vl6_b5_8' && expId === 'tn4') {
      const targetX = !d.tested.cold ? 260 : (!d.tested.room ? 500 : 740);
      d.therm.x = damp(d.therm.x, targetX, 4.5, dt); d.therm.y = damp(d.therm.y, 325, 4.5, dt);
    } else if (lid === 'vl6_b40') {
      if (!d.run.cart) { d.cartV = 180; d.run.cart = true; }
      else if (!d.run.spring && ad.t > 0.7) { d.springComp = 1; d.run.spring = true; }
      else if (!d.run.magnet && ad.t > 1.4) { d.ballX = d.magX - 38; d.run.magnet = true; helpers.unlock('vl6_b40_tn1', 'Lực có thể làm vật biến đổi chuyển động hoặc biến dạng!'); }
    } else if (lid === 'vl6_b42') {
      if (ad.t > d.weights * 0.7 && d.weights < 3) {
        d.weights++; d.log[d.weights - 1] = true;
        if (d.weights === 3) { d.run.done = true; helpers.unlock('vl6_b42_tn1', 'Độ dãn lò xo Δl = l − l₀ tỉ lệ thuận với khối lượng vật treo!'); }
      }
    } else if (lid === 'vl6_b43') {
      if (!d.zeroed) { d.zeroed = true; d.run.zeroed = true; }
      else if (!d.run.measured && ad.t > 0.8) { d.item = 'weight'; d.run.measured = true; helpers.unlock('vl6_b43_tn1', 'Đã đo chính xác trọng lượng vật bằng lực kế (P = 10 · m)!'); }
    } else if (lid === 'vl6_b45') {
      if (!d.tested.air) { d.mode = 'air'; d.tested.air = true; d.run.air = true; }
      else if (!d.tested.small && ad.t > 0.8) { d.mode = 'small'; d.tested.small = true; }
      else if (!d.tested.large && ad.t > 1.6) { d.mode = 'large'; d.tested.large = true; d.run.water = true; helpers.unlock('vl6_b45_tn1', 'Lực cản của nước lớn hơn không khí và tăng theo diện tích mặt cản!'); }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'vl6_b5_8' && expId === 'tn1') {
      if (Math.hypot(d.pencil.x - 350, d.pencil.y - 295) < 42) {
        d.pencil.x = damp(d.pencil.x, 350, 9, dt); d.pencil.y = damp(d.pencil.y, 295, 9, dt);
        d.aligned = true; d.run.aligned = true;
        if (!d.run.read) { d.run.read = true; helpers.unlock('vl6_b5_8_tn1', 'Căn đúng vạch 0! Chiều dài bút chì là 12,4 cm.'); }
      }
    } else if (lid === 'vl6_b5_8' && expId === 'tn2') {
      if (!d.obj.placed && Math.hypot(d.obj.x - 500, d.obj.y - 315) < 75) {
        if (d.zeroed) {
          d.obj.placed = true; d.obj.x = 500; d.obj.y = 315; d.mass = 150;
          d.run.weighed = true; helpers.unlock('vl6_b5_8_tn2', 'Khối lượng vật mẫu đo được là 150 g!');
        } else {
          if (!d.warnedTare) {
            d.warnedTare = true;
            helpers.showToast('Hãy bấm "Về 0" để hiệu chỉnh cân trước nhé!', 'warn');
          }
          if (dragTarget !== 'vl6_obj' && !autoActive) {
            d.obj.x = damp(d.obj.x, d.obj.hx, 5.5, dt); d.obj.y = damp(d.obj.y, d.obj.hy, 5.5, dt);
          }
        }
      } else if (!d.obj.placed && dragTarget !== 'vl6_obj' && !autoActive) {
        d.warnedTare = false;
        d.obj.x = damp(d.obj.x, d.obj.hx, 5.5, dt); d.obj.y = damp(d.obj.y, d.obj.hy, 5.5, dt);
      }
    } else if (lid === 'vl6_b5_8' && expId === 'tn3' && d.running) {
      d.t += dt;
      d.ballX = Math.min(780, d.ballX + dt * 210);
      if (d.ballX >= 780) d.ballX = 220;
    } else if (lid === 'vl6_b5_8' && expId === 'tn4') {
      let targetTemp = 26;
      if (d.therm.y > 270) {
        if (Math.abs(d.therm.x - 260) < 60) { targetTemp = 10; d.tested.cold = true; }
        else if (Math.abs(d.therm.x - 500) < 60) { targetTemp = 26; d.tested.room = true; }
        else if (Math.abs(d.therm.x - 740) < 60) { targetTemp = 52; d.tested.warm = true; }
      }
      d.temp = damp(d.temp, targetTemp, 4, dt);
      if (d.tested.cold && d.tested.room && d.tested.warm && !d.run.all) {
        d.run.all = true;
        helpers.unlock('vl6_b5_8_tn4', 'Đã đo chính xác 3 cốc nước: Lạnh 10°C · Thường 26°C · Ấm 52°C!');
      }
    } else if (lid === 'vl6_b40') {
      d.cartX = Math.min(350, d.cartX + d.cartV * dt);
      d.cartV = damp(d.cartV, 0, 2.2, dt);
      d.springComp = damp(d.springComp, 0, 2.5, dt);
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'vl6_b5_8' && expId === 'tn1') {
      // Ruler (0..15 cm at x=226..706, 32px/cm)
      ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#ca8a04'; ctx.lineWidth = 2;
      roundRect(ctx, 210, 325, 560, 54, 6, true, true);
      ctx.fillStyle = '#1e293b'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
      for (let i = 0; i <= 15; i++) {
        const x = 226 + i * 32;
        ctx.beginPath(); ctx.moveTo(x, 325); ctx.lineTo(x, 344); ctx.stroke();
        ctx.fillText(String(i), x, 362);
      }
      // Pencil (12.4 cm -> ~397 px long, centered so left tip at x-124)
      ctx.save(); ctx.translate(d.pencil.x, d.pencil.y);
      ctx.fillStyle = '#f97316'; roundRect(ctx, -124, -14, 370, 28, 4, true, false);
      ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.moveTo(246, -14); ctx.lineTo(273, 0); ctx.lineTo(246, 14); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f43f5e'; roundRect(ctx, -124, -14, 24, 28, 4, true, false);
      ctx.restore();
      drawReadoutPill(ctx, 500, 440, d.aligned ? 'Kết quả: 12,4 cm (GHĐ 15 cm · ĐCNN 1 mm)' : 'Kéo đầu bút chì trùng vạch 0', d.aligned ? 'success' : 'normal', isDark, 270);
    } else if (lid === 'vl6_b5_8' && expId === 'tn2') {
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1'; roundRect(ctx, 370, 330, 260, 62, 12, true, false);
      ctx.fillStyle = '#0f172a'; roundRect(ctx, 415, 344, 170, 34, 8, true, false);
      ctx.fillStyle = '#34d399'; ctx.font = `800 18px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(`${d.zeroed ? d.mass.toFixed(1) : '12.5'} g`, 500, 367);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, 420, 405, 160, 42, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.fillText(d.zeroed ? 'Đã về 0 g ✓' : 'Về 0 (Tare)', 500, 431);
      ctx.fillStyle = '#8b5cf6'; roundRect(ctx, d.obj.x - 36, d.obj.y - 36, 72, 72, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.fillText('Vật mẫu', d.obj.x, d.obj.y + 5);
    } else if (lid === 'vl6_b5_8' && expId === 'tn3') {
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(190, 300); ctx.lineTo(810, 300); ctx.stroke();
      ctx.strokeStyle = '#10b981'; ctx.beginPath(); ctx.moveTo(220, 255); ctx.lineTo(220, 315); ctx.stroke();
      ctx.strokeStyle = '#f43f5e'; ctx.beginPath(); ctx.moveTo(740, 255); ctx.lineTo(740, 315); ctx.stroke();
      ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.arc(d.ballX, 282, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; roundRect(ctx, 415, 175, 170, 56, 14, true, false);
      ctx.fillStyle = '#38bdf8'; ctx.font = `800 24px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(`${d.t.toFixed(2)} s`, 500, 211);
      ctx.fillStyle = '#10b981'; roundRect(ctx, 325, 400, 150, 48, 12, true, false);
      ctx.fillStyle = '#ef4444'; roundRect(ctx, 525, 400, 150, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 14px ${FONT}`;
      ctx.fillText('Bắt đầu', 400, 429); ctx.fillText('Dừng', 600, 429);
    } else if (lid === 'vl6_b5_8' && expId === 'tn4') {
      const cups = [{ x: 260, c: 'rgba(56,189,248,0.55)', lbl: 'Nước lạnh (10°C)', ok: d.tested.cold }, { x: 500, c: 'rgba(186,230,253,0.45)', lbl: 'Nước nguội (26°C)', ok: d.tested.room }, { x: 740, c: 'rgba(251,146,60,0.55)', lbl: 'Nước ấm (52°C)', ok: d.tested.warm }];
      cups.forEach(cu => {
        ctx.fillStyle = cu.c; ctx.fillRect(cu.x - 45, 315, 90, 95);
        ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(cu.x - 47, 290); ctx.lineTo(cu.x - 47, 412); ctx.lineTo(cu.x + 47, 412); ctx.lineTo(cu.x + 47, 290); ctx.stroke();
        drawReadoutPill(ctx, cu.x, 444, cu.lbl, cu.ok ? 'success' : 'normal', isDark, 145);
      });
      drawLabThermometer(ctx, d.therm.x, d.therm.y, d.temp, isDark);
    } else if (lid === 'vl6_b40') {
      // 3 interactive zones
      ctx.fillStyle = '#0284c7'; roundRect(ctx, d.cartX - 42, 330, 84, 38, 10, true, false);
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(d.cartX - 24, 372, 11, 0, Math.PI * 2); ctx.arc(d.cartX + 24, 372, 11, 0, Math.PI * 2); ctx.fill();
      drawReadoutPill(ctx, 240, 426, d.run.cart ? '✓ Đổi tốc độ' : 'Chạm đẩy xe lăn', d.run.cart ? 'success' : 'normal', isDark, 160);
      // Leaf spring
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(500, 355 + d.springComp * 14, 52, Math.max(12, 36 - d.springComp * 16), 0, 0, Math.PI * 2); ctx.stroke();
      drawReadoutPill(ctx, 500, 426, d.run.spring ? '✓ Biến dạng' : 'Chạm ép lò xo', d.run.spring ? 'success' : 'normal', isDark, 160);
      // Magnet & steel ball
      ctx.fillStyle = '#ef4444'; roundRect(ctx, d.magX - 30, 335, 36, 36, 6, true, false);
      ctx.fillStyle = '#3b82f6'; roundRect(ctx, d.magX + 6, 335, 36, 36, 6, true, false);
      ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(d.ballX, 353, 14, 0, Math.PI * 2); ctx.fill();
      drawReadoutPill(ctx, 810, 426, d.run.magnet ? '✓ Lực từ hút bi' : 'Chạm nam châm', d.run.magnet ? 'success' : 'normal', isDark, 160);
    } else if (lid === 'vl6_b42') {
      const l = 100 + d.weights * 34;
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(260, 120); ctx.lineTo(420, 120); ctx.stroke();
      // Coil spring
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(340, 120);
      for (let i = 1; i <= 10; i++) ctx.lineTo(340 + (i % 2 === 0 ? -18 : 18), 120 + (l * i) / 10);
      ctx.stroke();
      for (let i = 0; i < d.weights; i++) {
        ctx.fillStyle = '#f59e0b'; roundRect(ctx, 316, 120 + l + i * 32, 48, 28, 6, true, false);
        ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('50g', 340, 138 + l + i * 32);
      }
      // Data table & button
      ctx.fillStyle = isDark ? '#1e293b' : '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      roundRect(ctx, 560, 150, 280, 135, 14, true, true);
      ctx.fillStyle = txt; ctx.font = `700 14px ${FONT}`; ctx.textAlign = 'left';
      ctx.fillText(`0 quả: l₀ = 10 cm (Δl = 0)`, 580, 182);
      ctx.fillText(`1 quả: l = 12 cm (Δl = 2 cm) ${d.log[0] ? '✓' : ''}`, 580, 210);
      ctx.fillText(`2 quả: l = 14 cm (Δl = 4 cm) ${d.log[1] ? '✓' : ''}`, 580, 238);
      ctx.fillText(`3 quả: l = 16 cm (Δl = 6 cm) ${d.log[2] ? '✓' : ''}`, 580, 266);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, 590, 300, 220, 50, 14, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 14px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.weights < 3 ? '+ Treo quả nặng 50 g' : 'Tháo hết quả nặng', 700, 330);
    } else if (lid === 'vl6_b43') {
      const vals = { pen: { n: 1.5, m: 150, lbl: 'Hộp bút (150 g)' }, book: { n: 3.0, m: 300, lbl: 'Quyển sách (300 g)' }, weight: { n: 2.0, m: 200, lbl: 'Quả nặng (200 g)' } };
      const cur = d.item ? vals[d.item] : null;
      ctx.fillStyle = isDark ? '#334155' : '#e2e8f0'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5;
      roundRect(ctx, 305, 130, 90, 210, 18, true, true);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(318, 170 + (cur ? cur.n * 38 : (d.zeroed ? 0 : 18)), 64, 6);
      ctx.fillStyle = txt; ctx.font = `800 18px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(cur ? `${cur.n.toFixed(1)} N` : (d.zeroed ? '0.0 N' : '0.4 N'), 350, 370);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, 265, 400, 170, 46, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.fillText(d.zeroed ? 'Đã hiệu chỉnh 0 N ✓' : 'Hiệu chỉnh 0 N', 350, 428);
      Object.entries(vals).forEach(([k, v], idx) => {
        const y = 205 + idx * 65;
        ctx.fillStyle = d.item === k ? '#10b981' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
        roundRect(ctx, 580, y - 24, 200, 48, 12, true, true);
        ctx.fillStyle = d.item === k ? '#fff' : txt; ctx.font = `700 13px ${FONT}`;
        ctx.fillText(`${v.lbl} → ${v.n.toFixed(1)} N`, 680, y + 5);
      });
    } else if (lid === 'vl6_b45') {
      const fMap = { air: '0,4 N (Không khí)', small: '1,2 N (Tấm nhỏ trong nước)', large: '2,6 N (Tấm lớn trong nước)' };
      ctx.fillStyle = d.mode === 'air' ? 'rgba(148,163,184,0.14)' : 'rgba(56,189,248,0.34)';
      roundRect(ctx, 200, 210, 600, 140, 14, true, true);
      const sz = d.mode === 'large' ? 78 : 42;
      ctx.fillStyle = '#f59e0b'; roundRect(ctx, 485 - 6, 280 - sz * 0.5, 16, sz, 4, true, false);
      drawReadoutPill(ctx, 500, 170, d.mode ? `Lực kế chỉ: ${fMap[d.mode]}` : 'Chọn môi trường để kéo thử', d.mode === 'large' ? 'warn' : (d.mode ? 'success' : 'normal'), isDark, 280);
      const btns = [{ id: 'air', x: 240, l: 'Kéo trong không khí' }, { id: 'small', x: 500, l: 'Tấm nhỏ (nước)' }, { id: 'large', x: 760, l: 'Tấm lớn (nước)' }];
      btns.forEach(b => {
        ctx.fillStyle = d.mode === b.id ? '#0284c7' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = d.tested[b.id] ? '#10b981' : '#94a3b8'; ctx.lineWidth = 2;
        roundRect(ctx, b.x - 100, 390, 200, 48, 12, true, true);
        ctx.fillStyle = d.mode === b.id ? '#fff' : txt; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(b.l, b.x, 419);
      });
    }
  }
};
