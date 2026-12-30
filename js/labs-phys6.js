/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 6 · 5 bài · 8 thí nghiệm
   Chuẩn đồ họa draw-props.js · Kéo–thả trực tiếp & tự động căn vạch:
   - vl6_b5_8 (tn1..tn4): Thước mm (snap 0 cm), Cân điện tử, Đồng hồ bấm giây, 3 cốc nhiệt độ
   - vl6_b40  (tn1):      Xe lăn, lò xo lá tròn, nam châm chữ nhật hút bi sắt
   - vl6_b42  (tn1):      Giá thí nghiệm + lò xo + thước đứng + 3 quả nặng 50 g kéo treo
   - vl6_b43  (tn1):      Lực kế lò xo + hiệu chỉnh 0 N + 3 vật mẫu kéo treo vào móc
   - vl6_b45  (tn1):      Bể nước + lực kế kéo ngang đo lực cản không khí / tấm nhỏ / tấm lớn
   ========================================================================== */

const LabPhys6 = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'vl6_b5_8'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'vl6_b5_8') {
      // Ruler at x=210, zeroPx=30, cmMax=15, lengthPx=560 => pxPerCm = 500/15 = 33.333, 0 cm at x=240
      // Pencil left tip is at pencil.x - 160 => aligned at x=400, y=292
      this.s.vl6_b5_8_tn1 = {
        pencil: { x: 640, y: 248, hx: 640, hy: 248 },
        aligned: false,
        snapped: false,
        mgDone: false,
        run: { aligned: false, read: false }
      };
      this.s.vl6_b5_8_tn2 = {
        zeroed: false,
        obj: { x: 760, y: 365, hx: 760, hy: 365, placed: false },
        mass: 0,
        warnedTare: false,
        run: { zeroed: false, weighed: false }
      };
      this.s.vl6_b5_8_tn3 = {
        running: false,
        ballX: 220,
        t: 0,
        run: { started: false, stopped: false }
      };
      this.s.vl6_b5_8_tn4 = {
        therm: { x: 500, y: 155, hx: 500, hy: 155 },
        temp: 26,
        tested: { cold: false, room: false, warm: false },
        run: { all: false }
      };
    }
    if (!only || only === 'vl6_b40') {
      this.s.vl6_b40_tn1 = {
        cartX: 165,
        cartV: 0,
        springComp: 0,
        ballX: 745,
        magnet: { x: 865, y: 350, hx: 865, hy: 350 },
        run: { cart: false, spring: false, magnet: false }
      };
    }
    if (!only || only === 'vl6_b42') {
      this.s.vl6_b42_tn1 = {
        weights: [
          { id: 0, x: 590, y: 400, hx: 590, hy: 400, hung: false },
          { id: 1, x: 675, y: 400, hx: 675, hy: 400, hung: false },
          { id: 2, x: 760, y: 400, hx: 760, hy: 400, hung: false }
        ],
        hungCount: 0,
        log: [false, false, false],
        run: { done: false }
      };
    }
    if (!only || only === 'vl6_b43') {
      this.s.vl6_b43_tn1 = {
        zeroed: false,
        item: null,
        objects: [
          { id: 'pen', label: 'Hộp bút', m: 150, n: 1.5, x: 585, y: 386, hx: 585, hy: 386, col: '#0ea5e9' },
          { id: 'book', label: 'Quyển sách', m: 300, n: 3.0, x: 710, y: 386, hx: 710, hy: 386, col: '#8b5cf6' },
          { id: 'weight', label: 'Quả nặng', m: 200, n: 2.0, x: 835, y: 386, hx: 835, hy: 386, col: '#f59e0b' }
        ],
        tested: { pen: false, book: false, weight: false },
        run: { zeroed: false, measured: false }
      };
    }
    if (!only || only === 'vl6_b45') {
      this.s.vl6_b45_tn1 = {
        mode: 'air',
        pullX: 330,
        pulling: false,
        tested: { air: false, small: false, large: false },
        run: { air: false, water: false }
      };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    const r = d.run;
    if (lid === 'vl6_b5_8' && expId === 'tn1') return [
      { label: 'Kéo bút chì căn trùng vạch 0 cm của thước mm', done: r.aligned },
      { label: 'Đọc chiều dài cây bút chì (12,4 cm)', done: r.read }
    ];
    if (lid === 'vl6_b5_8' && expId === 'tn2') return [
      { label: 'Bấm nút "Về 0" trên cân điện tử để hiệu chỉnh về 0,0 g', done: r.zeroed },
      { label: 'Kéo vật mẫu đặt lên đĩa cân và đọc kết quả (150,0 g)', done: r.weighed }
    ];
    if (lid === 'vl6_b5_8' && expId === 'tn3') return [
      { label: 'Bấm nút "BẮT ĐẦU" trên đồng hồ bấm giây để thả bi lăn A → B', done: r.started },
      { label: 'Bấm "DỪNG" khi bi qua vạch B để ghi thời gian', done: r.stopped }
    ];
    if (lid === 'vl6_b5_8' && expId === 'tn4') return [
      { label: 'Nhúng nhiệt kế đo cốc nước lạnh (10 °C)', done: d.tested.cold },
      { label: 'Nhúng nhiệt kế đo cốc nước nguội (26 °C)', done: d.tested.room },
      { label: 'Nhúng nhiệt kế đo cốc nước ấm (52 °C)', done: d.tested.warm }
    ];
    if (lid === 'vl6_b40') return [
      { label: 'Đẩy xe lăn (làm biến đổi chuyển động)', done: r.cart },
      { label: 'Ép lò xo lá tròn (làm vật biến dạng)', done: r.spring },
      { label: 'Kéo nam châm lại gần hút bi sắt (tác dụng không tiếp xúc)', done: r.magnet }
    ];
    if (lid === 'vl6_b42') return [
      { label: 'Kéo treo quả nặng 50 g thứ 1 vào móc lò xo', done: d.log[0] },
      { label: 'Kéo treo quả nặng 50 g thứ 2 (tổng 100 g)', done: d.log[1] },
      { label: 'Kéo treo quả nặng 50 g thứ 3 (tổng 150 g)', done: d.log[2] }
    ];
    if (lid === 'vl6_b43') return [
      { label: 'Chạm ốc chỉnh 0 N trên lực kế để hiệu chỉnh vạch 0', done: r.zeroed },
      { label: 'Kéo vật mẫu treo vào móc lực kế và đọc trọng lượng (P = 10·m)', done: r.measured }
    ];
    if (lid === 'vl6_b45') return [
      { label: 'Kéo lực kế đo lực cản trong không khí', done: d.tested.air },
      { label: 'Chọn tấm nhỏ (nước) và kéo lực kế đo lực cản', done: d.tested.small },
      { label: 'Chọn tấm lớn (nước) và kéo lực kế so sánh lực cản', done: d.tested.large }
    ];
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    const r = d.run;
    if (lid === 'vl6_b5_8' && expId === 'tn1') {
      return r.read
        ? { text: 'Hoàn thành! Chiều dài bút chì là 12,4 cm.', from: null, to: null }
        : { text: 'Kéo đầu trái bút chì trùng vào vạch 0 cm của thước thẳng.', from: { x: d.pencil.x, y: d.pencil.y }, to: { x: 400, y: 292 } };
    }
    if (lid === 'vl6_b5_8' && expId === 'tn2') {
      if (!r.zeroed) return { text: 'Chạm nút "Về 0" trên cân để đưa số chỉ về 0,0 g.', from: { x: 566, y: 395 }, to: null };
      if (!r.weighed) return { text: 'Kéo vật mẫu đặt lên đĩa cân điện tử.', from: { x: d.obj.x, y: d.obj.y }, to: { x: 500, y: 334 } };
      return { text: 'Hoàn thành! Khối lượng vật mẫu đo được là 150,0 g.', from: null, to: null };
    }
    if (lid === 'vl6_b5_8' && expId === 'tn3') {
      if (!r.started) return { text: 'Chạm vào đồng hồ bấm giây ("BẮT ĐẦU") để thả bi lăn từ vạch A.', from: { x: 825, y: 200 }, to: null };
      if (!r.stopped) return { text: 'Chạm vào đồng hồ bấm giây ("DỪNG") khi bi lăn qua vạch B.', from: { x: 825, y: 200 }, to: null };
      return { text: `Hoàn thành! Thời gian đo được là ${d.t.toFixed(2)} s.`, from: null, to: null };
    }
    if (lid === 'vl6_b5_8' && expId === 'tn4') {
      if (r.all) return { text: 'Hoàn thành! Cảm giác tay không chính xác bằng nhiệt kế.', from: null, to: null };
      if (!d.tested.cold) return { text: 'Kéo bầu nhiệt kế nhúng vào cốc nước lạnh (10 °C).', from: { x: d.therm.x, y: d.therm.y }, to: { x: 260, y: 335 } };
      if (!d.tested.room) return { text: 'Kéo bầu nhiệt kế nhúng vào cốc nước nguội (26 °C).', from: { x: d.therm.x, y: d.therm.y }, to: { x: 500, y: 335 } };
      return { text: 'Kéo bầu nhiệt kế nhúng vào cốc nước ấm (52 °C).', from: { x: d.therm.x, y: d.therm.y }, to: { x: 740, y: 335 } };
    }
    if (lid === 'vl6_b40') {
      if (!r.cart) return { text: 'Chạm hoặc đẩy xe lăn sang phải để làm biến đổi chuyển động.', from: { x: d.cartX, y: 350 }, to: { x: 320, y: 350 } };
      if (!r.spring) return { text: 'Chạm vào lò xo lá tròn để ép làm vật biến dạng.', from: { x: 500, y: 350 }, to: null };
      if (!r.magnet) return { text: 'Kéo thanh nam châm lại gần viên bi sắt để hút bi.', from: { x: d.magnet.x, y: d.magnet.y }, to: { x: d.ballX + 55, y: 350 } };
      return { text: 'Hoàn thành! Lực làm vật biến dạng hoặc đổi chuyển động.', from: null, to: null };
    }
    if (lid === 'vl6_b42') {
      if (r.done) return { text: 'Hoàn thành! Độ dãn Δl tỉ lệ thuận với khối lượng vật treo.', from: null, to: null };
      const nextW = d.weights.find(w => !w.hung);
      const hookY = 148 + 75 + d.hungCount * 28;
      if (nextW) return { text: `Kéo quả nặng 50 g trên bàn treo vào móc lò xo (${d.hungCount}/3 quả).`, from: { x: nextW.x, y: nextW.y }, to: { x: 365, y: hookY } };
      return { text: 'Hoàn thành! Độ dãn Δl tỉ lệ thuận với khối lượng vật treo.', from: null, to: null };
    }
    if (lid === 'vl6_b43') {
      if (!r.zeroed) return { text: 'Chạm ốc chỉnh vàng trên đầu lực kế ("Hiệu chỉnh 0 N").', from: { x: 355, y: 126 }, to: null };
      if (!r.measured) {
        const wObj = d.objects[2];
        return { text: 'Kéo một vật mẫu trên bàn treo vào móc lực kế để đo trọng lượng.', from: { x: wObj.x, y: wObj.y }, to: { x: 355, y: 300 }, allowRadius: 175 };
      }
      return { text: 'Hoàn thành! Đã đo trọng lượng bằng lực kế (P = 10 · m).', from: null, to: null };
    }
    if (lid === 'vl6_b45') {
      if (d.run.air && d.run.water) return { text: 'Hoàn thành! Lực cản nước lớn hơn không khí và tăng theo diện tích cản.', from: null, to: null };
      if (!d.tested.air) {
        if (d.mode !== 'air') return { text: 'Chạm chọn thẻ "Không khí" ở phía dưới.', from: { x: 240, y: 425 }, to: null };
        return { text: 'Kéo lực kế lò xo sang phải để đo lực cản trong không khí.', from: { x: d.pullX + 125, y: 268 }, to: { x: 640, y: 268 } };
      }
      if (!d.tested.small) {
        if (d.mode !== 'small') return { text: 'Chạm chọn thẻ "Tấm nhỏ (nước)" ở phía dưới.', from: { x: 500, y: 425 }, to: null };
        return { text: 'Kéo lực kế lò xo sang phải để đo lực cản tấm nhỏ trong nước.', from: { x: d.pullX + 125, y: 268 }, to: { x: 640, y: 268 } };
      }
      if (!d.tested.large) {
        if (d.mode !== 'large') return { text: 'Chạm chọn thẻ "Tấm lớn (nước)" ở phía dưới.', from: { x: 760, y: 425 }, to: null };
        return { text: 'Kéo lực kế lò xo sang phải để đo lực cản tấm lớn trong nước.', from: { x: d.pullX + 125, y: 268 }, to: { x: 640, y: 268 } };
      }
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl6_b5_8' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.pencil.x + 40, d.pencil.y, 440 * pad, 68 * pad)) {
        return { target: 'vl6_pencil', obj: d.pencil };
      }
    }
    if (lid === 'vl6_b5_8' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 566, 395, 86 * pad, 54 * pad)) {
        d.zeroed = true; d.run.zeroed = true; LabAudio.playGlassClick();
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.obj.x, d.obj.y, 95 * pad, 95 * pad)) {
        d.obj.placed = false; d.mass = 0;
        return { target: 'vl6_obj', obj: d.obj };
      }
    }
    if (lid === 'vl6_b5_8' && expId === 'tn3') {
      if (helpers.hitBox(p.x, p.y, 825, 200, 130 * pad, 140 * pad)) {
        if (!d.running) {
          d.running = true; d.ballX = 220; d.t = 0; d.run.started = true;
          LabAudio.playGlassClick();
        } else {
          d.running = false; d.run.stopped = true;
          LabAudio.playGlassClick();
          helpers.unlock('vl6_b5_8_tn3', `Đã đo thời gian chuyển động: ${d.t.toFixed(2)} s!`);
        }
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.ballX, 275, 70 * pad, 70 * pad) && !d.running) {
        d.running = true; d.ballX = 220; d.t = 0; d.run.started = true;
        LabAudio.playGlassClick();
        return { consumed: true };
      }
    }
    if (lid === 'vl6_b5_8' && expId === 'tn4') {
      if (helpers.hitBox(p.x, p.y, d.therm.x, d.therm.y, 90 * pad, 165 * pad)) {
        return { target: 'vl6_therm', obj: d.therm };
      }
    }
    if (lid === 'vl6_b40') {
      if (helpers.hitBox(p.x, p.y, d.cartX, 345, 120 * pad, 90 * pad)) {
        if (d.cartX >= 335) d.cartX = 165;
        d.cartV = 190; d.run.cart = true; LabAudio.playGlassClick();
      } else if (helpers.hitBox(p.x, p.y, 500, 350, 125 * pad, 95 * pad)) {
        d.springComp = 1; d.run.spring = true; LabAudio.playMetalClink();
      } else if (helpers.hitBox(p.x, p.y, d.magnet.x, d.magnet.y, 130 * pad, 70 * pad)) {
        return { target: 'vl6_b40_magnet', obj: d.magnet };
      } else return null;
      if (d.run.cart && d.run.spring && d.run.magnet) {
        helpers.unlock('vl6_b40_tn1', 'Lực có thể làm vật biến đổi chuyển động hoặc biến dạng!');
      }
      return { consumed: true };
    }
    if (lid === 'vl6_b42') {
      const springLen = 75 + d.hungCount * 28;
      for (let i = d.hungCount - 1; i >= 0; i--) {
        const my = 152 + springLen + i * 30 + 13;
        if (helpers.hitBox(p.x, p.y, 365, my, 64 * pad, 34 * pad)) {
          const hungItem = d.weights.find(w => w.hung);
          if (hungItem) {
            hungItem.hung = false;
            hungItem.x = hungItem.hx; hungItem.y = hungItem.hy;
            d.hungCount = d.weights.filter(w => w.hung).length;
            LabAudio.playMetalClink();
            return { consumed: true };
          }
        }
      }
      for (const w of d.weights) {
        if (!w.hung && helpers.hitBox(p.x, p.y, w.x, w.y, 72 * pad, 64 * pad)) {
          return { target: `vl6_b42_w_${w.id}`, obj: w };
        }
      }
    }
    if (lid === 'vl6_b43') {
      if (helpers.hitBox(p.x, p.y, 355, 122, 110 * pad, 56 * pad)) {
        d.zeroed = true; d.run.zeroed = true; LabAudio.playGlassClick();
        return { consumed: true };
      }
      if (d.item) {
        const curObj = d.objects.find(o => o.id === d.item);
        const hookY = 305 + ((curObj ? curObj.n : 0) / 5) * 22;
        if (curObj && helpers.hitBox(p.x, p.y, 355, hookY + 34, 84 * pad, 64 * pad)) {
          d.item = null;
          curObj.x = 355; curObj.y = hookY + 34;
          return { target: `vl6_b43_obj_${curObj.id}`, obj: curObj };
        }
      }
      for (const it of d.objects) {
        if (d.item !== it.id && helpers.hitBox(p.x, p.y, it.x, it.y, 92 * pad, 82 * pad)) {
          return { target: `vl6_b43_obj_${it.id}`, obj: it };
        }
      }
    }
    if (lid === 'vl6_b45') {
      if (helpers.hitBox(p.x, p.y, d.pullX + 125, 268, 185 * pad, 76 * pad)) {
        d.pulling = true;
        return { target: 'vl6_b45_pull', obj: { x: d.pullX + 125, y: 268 } };
      }
      const tabs = [{ id: 'air', x: 240 }, { id: 'small', x: 500 }, { id: 'large', x: 760 }];
      for (const tb of tabs) {
        if (helpers.hitBox(p.x, p.y, tb.x, 425, 200 * pad, 48 * pad)) {
          d.mode = tb.id; d.pullX = 330; LabAudio.playGlassClick();
          return { consumed: true };
        }
      }
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'vl6_pencil') {
      const d = this.s.vl6_b5_8_tn1;
      const prevSnap = d.snapped;
      d.pencil.x = nx; d.pencil.y = ny;
      d.snapped = Math.abs((nx - 160) - 240) <= 18 && Math.abs(ny - 292) <= 28;
      if (d.snapped && !prevSnap) LabAudio.playGlassClick();
    } else if (target === 'vl6_obj') {
      this.s.vl6_b5_8_tn2.obj.x = nx; this.s.vl6_b5_8_tn2.obj.y = ny;
    } else if (target === 'vl6_therm') {
      this.s.vl6_b5_8_tn4.therm.x = nx; this.s.vl6_b5_8_tn4.therm.y = ny;
    } else if (target === 'vl6_b40_magnet') {
      const d = this.s.vl6_b40_tn1;
      d.magnet.x = Math.max(660, Math.min(900, nx));
      d.magnet.y = Math.max(250, Math.min(390, ny));
    } else if (target && target.startsWith('vl6_b42_w_')) {
      const id = Number(target.slice('vl6_b42_w_'.length));
      const w = this.s.vl6_b42_tn1.weights[id];
      if (w && !w.hung) { w.x = nx; w.y = ny; }
    } else if (target && target.startsWith('vl6_b43_obj_')) {
      const id = target.slice('vl6_b43_obj_'.length);
      const obj = this.s.vl6_b43_tn1.objects.find(o => o.id === id);
      if (obj) { obj.x = nx; obj.y = ny; }
    } else if (target === 'vl6_b45_pull') {
      const d = this.s.vl6_b45_tn1;
      d.pullX = Math.max(330, Math.min(545, nx - 125));
    }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'vl6_pencil') {
      const d = this.s.vl6_b5_8_tn1;
      if (d.snapped) { d.pencil.x = 400; d.pencil.y = 292; }
    } else if (target === 'vl6_b40_magnet') {
      const d = this.s.vl6_b40_tn1;
      if (!moved) {
        d.magnet.x = d.ballX + 70; d.run.magnet = true; LabAudio.playMetalClink();
        if (d.run.cart && d.run.spring && d.run.magnet) {
          helpers.unlock('vl6_b40_tn1', 'Lực có thể làm vật biến đổi chuyển động hoặc biến dạng!');
        }
      }
    } else if (target === 'vl6_b45_pull') {
      this.s.vl6_b45_tn1.pulling = false;
    }
  },

  onHover(expId, p, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl6_b5_8' && expId === 'tn1' && helpers.hitBox(p.x, p.y, d.pencil.x + 40, d.pencil.y, 430, 62)) {
      return { text: 'Bút chì (Kéo căn đầu trái vào vạch 0 cm)', x: d.pencil.x, y: d.pencil.y - 36, grab: true };
    }
    if (lid === 'vl6_b5_8' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 566, 395, 76, 44)) return { text: 'Nút Về 0 (Chạm chỉnh cân về 0,0 g)', x: 566, y: 360, grab: true };
      if (helpers.hitBox(p.x, p.y, d.obj.x, d.obj.y, 90, 90)) return { text: d.obj.placed ? 'Vật mẫu 150 g (Kéo nhấc khỏi cân)' : 'Vật mẫu 150 g (Kéo đặt lên đĩa cân)', x: d.obj.x, y: d.obj.y - 54, grab: true };
    }
    if (lid === 'vl6_b5_8' && expId === 'tn3' && helpers.hitBox(p.x, p.y, 825, 200, 120, 125)) {
      return { text: d.running ? 'Đồng hồ bấm giây (Chạm để DỪNG)' : 'Đồng hồ bấm giây (Chạm BẮT ĐẦU)', x: 825, y: 130, grab: true };
    }
    if (lid === 'vl6_b5_8' && expId === 'tn4' && helpers.hitBox(p.x, p.y, d.therm.x, d.therm.y, 85, 155)) {
      return { text: 'Nhiệt kế (Kéo nhúng lần lượt 3 cốc nước)', x: d.therm.x, y: d.therm.y - 80, grab: true };
    }
    if (lid === 'vl6_b40') {
      if (helpers.hitBox(p.x, p.y, d.cartX, 345, 115, 80)) return { text: 'Xe lăn (Chạm đẩy làm đổi chuyển động)', x: d.cartX, y: 295, grab: true };
      if (helpers.hitBox(p.x, p.y, 500, 350, 115, 85)) return { text: 'Lò xo lá tròn (Chạm ép làm biến dạng)', x: 500, y: 295, grab: true };
      if (helpers.hitBox(p.x, p.y, d.magnet.x, d.magnet.y, 125, 62)) return { text: 'Nam châm (Kéo lại gần hút bi sắt)', x: d.magnet.x, y: d.magnet.y - 40, grab: true };
    }
    if (lid === 'vl6_b42') {
      const springLen = 75 + d.hungCount * 28;
      if (d.hungCount > 0 && helpers.hitBox(p.x, p.y, 365, 152 + springLen + (d.hungCount - 1) * 30 + 13, 60, 32)) {
        return { text: 'Chạm tháo quả nặng khỏi lò xo', x: 365, y: 140 + springLen, grab: true };
      }
      for (const w of d.weights) {
        if (!w.hung && helpers.hitBox(p.x, p.y, w.x, w.y, 68, 58)) {
          return { text: 'Quả nặng 50 g (Kéo treo vào móc lò xo)', x: w.x, y: w.y - 42, grab: true };
        }
      }
    }
    if (lid === 'vl6_b43') {
      if (helpers.hitBox(p.x, p.y, 355, 122, 100, 48)) return { text: 'Ốc chỉnh 0 N (Chạm hiệu chỉnh lực kế)', x: 355, y: 92, grab: true };
      if (d.item) {
        const curObj = d.objects.find(o => o.id === d.item);
        const hookY = 305 + ((curObj ? curObj.n : 0) / 5) * 22;
        if (curObj && helpers.hitBox(p.x, p.y, 355, hookY + 34, 80, 58)) {
          return { text: `${curObj.label} (Kéo tháo khỏi móc lực kế)`, x: 355, y: hookY - 6, grab: true };
        }
      }
      for (const it of d.objects) {
        if (d.item !== it.id && helpers.hitBox(p.x, p.y, it.x, it.y, 88, 76)) {
          return { text: `${it.label} ${it.m} g (Kéo treo vào móc lực kế)`, x: it.x, y: it.y - 48, grab: true };
        }
      }
    }
    if (lid === 'vl6_b45') {
      if (helpers.hitBox(p.x, p.y, d.pullX + 125, 268, 175, 66)) {
        return { text: 'Lực kế lò xo (Kéo sang phải để đo lực cản)', x: d.pullX + 125, y: 218, grab: true };
      }
      const tabs = [{ id: 'air', x: 240, l: 'Không khí' }, { id: 'small', x: 500, l: 'Tấm nhỏ (nước)' }, { id: 'large', x: 760, l: 'Tấm lớn (nước)' }];
      for (const tb of tabs) {
        if (helpers.hitBox(p.x, p.y, tb.x, 425, 195, 44)) return { text: `Chọn chế độ: ${tb.l}`, x: tb.x, y: 392, grab: true };
      }
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'vl6_b5_8' && expId === 'tn1') {
      d.pencil.x = damp(d.pencil.x, 400, 5.2, dt);
      d.pencil.y = damp(d.pencil.y, 292, 5.2, dt);
    } else if (lid === 'vl6_b5_8' && expId === 'tn2') {
      if (!d.zeroed) { d.zeroed = true; d.run.zeroed = true; LabAudio.playGlassClick(); return; }
      d.obj.x = damp(d.obj.x, 500, 5.0, dt);
      d.obj.y = damp(d.obj.y, 334, 5.0, dt);
    } else if (lid === 'vl6_b5_8' && expId === 'tn3') {
      if (!d.running) { d.running = true; d.run.started = true; LabAudio.playGlassClick(); }
      else if (d.ballX >= 690) {
        d.running = false; d.run.stopped = true; LabAudio.playGlassClick();
        helpers.unlock('vl6_b5_8_tn3', `Đã đo thời gian chuyển động: ${d.t.toFixed(2)} s!`);
        helpers.stopAutoDemo();
      }
    } else if (lid === 'vl6_b5_8' && expId === 'tn4') {
      const targetX = !d.tested.cold ? 260 : (!d.tested.room ? 500 : 740);
      d.therm.x = damp(d.therm.x, targetX, 4.8, dt);
      d.therm.y = damp(d.therm.y, 332, 4.8, dt);
    } else if (lid === 'vl6_b40') {
      if (!d.run.cart) { d.cartV = 190; d.run.cart = true; LabAudio.playGlassClick(); }
      else if (!d.run.spring && ad.t > 0.7) { d.springComp = 1; d.run.spring = true; LabAudio.playMetalClink(); }
      else if (!d.run.magnet && ad.t > 1.3) {
        d.magnet.x = damp(d.magnet.x, d.ballX + 70, 5.5, dt);
      }
    } else if (lid === 'vl6_b42') {
      const nextW = d.weights.find(w => !w.hung);
      if (nextW) {
        const hookY = 148 + 75 + d.hungCount * 28;
        nextW.x = damp(nextW.x, 365, 5.5, dt);
        nextW.y = damp(nextW.y, hookY, 5.5, dt);
      }
    } else if (lid === 'vl6_b43') {
      if (!d.zeroed) { d.zeroed = true; d.run.zeroed = true; LabAudio.playGlassClick(); return; }
      const obj = d.objects[2];
      obj.x = damp(obj.x, 355, 5.2, dt);
      obj.y = damp(obj.y, 305, 5.2, dt);
    } else if (lid === 'vl6_b45') {
      const targetMode = !d.tested.air ? 'air' : (!d.tested.small ? 'small' : 'large');
      if (d.mode !== targetMode) { d.mode = targetMode; d.pullX = 330; return; }
      d.pullX = damp(d.pullX, 535, 4.2, dt);
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'vl6_b5_8' && expId === 'tn1') {
      if (dragTarget !== 'vl6_pencil' && Math.abs((d.pencil.x - 160) - 240) <= 18 && Math.abs(d.pencil.y - 292) <= 28) {
        d.pencil.x = damp(d.pencil.x, 400, 14, dt);
        d.pencil.y = damp(d.pencil.y, 292, 14, dt);
        d.snapped = true; d.aligned = true; d.run.aligned = true;
        if (!d.run.read) {
          d.run.read = true;
          helpers.unlock('vl6_b5_8_tn1', 'Căn đúng vạch 0 cm! Chiều dài bút chì là 12,4 cm.');
          if (!autoActive && helpers.minigameEnabled && !LabMinigame.active && !d.mgDone) {
            d.mgDone = true;
            helpers.cancelDrag();
            LabMinigame.open({
              mode: 'measure_closeup',
              title: 'Đặt mắt vuông góc đọc thước mm',
              subtitle: 'Chạm nút khi vạch trượt vào vùng xanh để đọc chiều dài 12,4 cm',
              actionLabel: 'ĐỌC THƯỚC',
              hitText: 'Chính xác! Chiều dài bút chì = 12,4 cm!',
              needed: 1,
              speed: 0.85,
              zoneWidth: 0.30,
              onDismiss: () => { d.mgDone = true; },
              onComplete: () => { d.mgDone = true; }
            });
          }
        }
      }
    } else if (lid === 'vl6_b5_8' && expId === 'tn2') {
      if (dragTarget !== 'vl6_obj' && Math.hypot(d.obj.x - 500, d.obj.y - 334) < 72) {
        if (d.zeroed) {
          d.obj.placed = true; d.obj.x = 500; d.obj.y = 334; d.mass = 150.0;
          if (!d.run.weighed) {
            d.run.weighed = true; LabAudio.playGlassClick();
            helpers.unlock('vl6_b5_8_tn2', 'Khối lượng vật mẫu đo được là 150,0 g!');
          }
        } else {
          if (!d.warnedTare) {
            d.warnedTare = true;
            helpers.showToast('Hãy bấm nút "Về 0" trên cân trước nhé!', 'warn');
          }
          if (!autoActive) {
            d.obj.x = damp(d.obj.x, d.obj.hx, 5.5, dt); d.obj.y = damp(d.obj.y, d.obj.hy, 5.5, dt);
          }
        }
      } else if (dragTarget !== 'vl6_obj' && !autoActive) {
        d.warnedTare = false; d.obj.placed = false; d.mass = 0;
        d.obj.x = damp(d.obj.x, d.obj.hx, 5.5, dt); d.obj.y = damp(d.obj.y, d.obj.hy, 5.5, dt);
      }
    } else if (lid === 'vl6_b5_8' && expId === 'tn3' && d.running) {
      d.t += dt;
      d.ballX = Math.min(735, d.ballX + dt * 195);
      if (d.ballX >= 735) d.ballX = 220;
    } else if (lid === 'vl6_b5_8' && expId === 'tn4') {
      let targetTemp = 26;
      if (d.therm.y > 275) {
        if (Math.abs(d.therm.x - 260) < 62) { targetTemp = 10; d.tested.cold = true; }
        else if (Math.abs(d.therm.x - 500) < 62) { targetTemp = 26; d.tested.room = true; }
        else if (Math.abs(d.therm.x - 740) < 62) { targetTemp = 52; d.tested.warm = true; }
      }
      d.temp = damp(d.temp, targetTemp, 4.2, dt);
      if (d.tested.cold && d.tested.room && d.tested.warm && !d.run.all) {
        d.run.all = true;
        helpers.unlock('vl6_b5_8_tn4', 'Đã đo chính xác 3 cốc nước: Lạnh 10°C · Thường 26°C · Ấm 52°C!');
      }
    } else if (lid === 'vl6_b40') {
      d.cartX = Math.min(350, d.cartX + d.cartV * dt);
      d.cartV = damp(d.cartV, 0, 2.2, dt);
      d.springComp = damp(d.springComp, 0, 2.5, dt);
      if (Math.hypot(d.magnet.x - d.ballX, d.magnet.y - 350) < 110 && !d.run.magnet) {
        d.ballX = d.magnet.x - 66;
        d.run.magnet = true;
        LabAudio.playMetalClink();
        if (d.run.cart && d.run.spring && d.run.magnet) {
          helpers.unlock('vl6_b40_tn1', 'Lực có thể làm vật biến đổi chuyển động hoặc biến dạng!');
        }
      }
      if (d.run.magnet && Math.abs(d.magnet.x - d.ballX) < 110) {
        d.ballX = damp(d.ballX, d.magnet.x - 66, 10, dt);
      }
    } else if (lid === 'vl6_b42') {
      const hookY = 148 + 75 + d.hungCount * 28;
      for (const w of d.weights) {
        if (!w.hung) {
          if (Math.hypot(w.x - 365, w.y - hookY) < 62) {
            w.hung = true;
            d.log[d.hungCount] = true;
            d.hungCount++;
            LabAudio.playMetalClink();
            if (d.hungCount === 3 && !d.run.done) {
              d.run.done = true;
              helpers.unlock('vl6_b42_tn1', 'Độ dãn lò xo Δl = l − l₀ tỉ lệ thuận với khối lượng vật treo!');
            }
          } else if (dragTarget !== `vl6_b42_w_${w.id}` && !autoActive) {
            w.x = damp(w.x, w.hx, 6, dt); w.y = damp(w.y, w.hy, 6, dt);
          }
        }
      }
    } else if (lid === 'vl6_b43') {
      for (const obj of d.objects) {
        if (d.item === obj.id) continue;
        const isDraggingThis = dragTarget === `vl6_b43_obj_${obj.id}`;
        if (!isDraggingThis && Math.hypot(obj.x - 355, obj.y - 305) < 68) {
          if (d.zeroed) {
            if (d.item) {
              const prev = d.objects.find(o => o.id === d.item);
              if (prev) { prev.x = prev.hx; prev.y = prev.hy; }
            }
            d.item = obj.id;
            d.tested[obj.id] = true;
            d.run.measured = true;
            LabAudio.playMetalClink();
            helpers.unlock('vl6_b43_tn1', `Đã đo trọng lượng ${obj.label}: P = ${obj.n.toFixed(1).replace('.', ',')} N!`);
          } else {
            if (!d.warnedZero) {
              d.warnedZero = true;
              helpers.showToast('Hãy chạm ốc chỉnh về 0 N trên đầu lực kế trước nhé!', 'warn');
            }
            if (!autoActive) {
              obj.x = damp(obj.x, obj.hx, 6, dt); obj.y = damp(obj.y, obj.hy, 6, dt);
            }
          }
        } else if (!isDraggingThis && !autoActive) {
          obj.x = damp(obj.x, obj.hx, 6, dt); obj.y = damp(obj.y, obj.hy, 6, dt);
        }
      }
    } else if (lid === 'vl6_b45') {
      if (d.pullX >= 490) {
        if (!d.tested[d.mode]) {
          d.tested[d.mode] = true;
          LabAudio.playGlassClick();
          if (d.mode === 'air') d.run.air = true;
          if (d.tested.small && d.tested.large) d.run.water = true;
          if (d.run.air && d.run.water) {
            helpers.unlock('vl6_b45_tn1', 'Lực cản của nước lớn hơn không khí và tăng theo diện tích mặt cản!');
          }
        }
      }
      if (dragTarget !== 'vl6_b45_pull' && !autoActive) {
        d.pullX = damp(d.pullX, 330, 5, dt);
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'vl6_b5_8' && expId === 'tn1') {
      drawRuler(ctx, {
        x: 210, y: 345, lengthPx: 560, cmMax: 15, zeroPx: 30,
        snapCm: d.snapped ? 0 : null,
        activeCm: d.snapped ? 12.4 : null
      }, isDark);

      // Perpendicular eye-sight guide when snapped at 0 cm
      if (d.snapped) {
        const readX = 240 + 12.4 * (500 / 15);
        ctx.save();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(240, 270); ctx.lineTo(240, 345);
        ctx.moveTo(readX, 238); ctx.lineTo(readX, 345);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#10b981';
        ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText('Vạch 0 cm ✓', 240, 260);
        ctx.fillText('Nhìn vuông góc: 12,4 cm', readX, 228);
        ctx.restore();
      }

      // Detailed wooden pencil (413.3 px total = 12.4 cm at 33.33 px/cm, left tip at x-160)
      ctx.save();
      ctx.translate(d.pencil.x, d.pencil.y);
      drawContactShadow(ctx, 45, 22, 200, 6, dragTarget === 'vl6_pencil');
      // Eraser + ferrule
      ctx.fillStyle = '#f43f5e';
      roundRect(ctx, -160, -11, 22, 22, [6, 2, 2, 6], true, false);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-138, -11, 14, 22);
      // Hexagonal painted barrel
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-124, -11, 346, 22);
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(-124, -4, 346, 8);
      // Sharpened wood cone + graphite tip reaching x = -160 + 413.3 = +253.3
      ctx.fillStyle = '#fde68a';
      ctx.beginPath(); ctx.moveTo(222, -11); ctx.lineTo(253.3, 0); ctx.lineTo(222, 11); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.beginPath(); ctx.moveTo(243, -3.7); ctx.lineTo(253.3, 0); ctx.lineTo(243, 3.7); ctx.closePath(); ctx.fill();
      ctx.restore();

      drawReadoutPill(ctx, 500, 440, d.snapped ? 'Vạch 0 cm ✓ · Kết quả: 12,4 cm (ĐCNN 1 mm)' : 'Kéo đầu tẩy bút chì căn trùng vạch 0 cm', d.snapped ? 'success' : 'normal', isDark, 290);
    } else if (lid === 'vl6_b5_8' && expId === 'tn2') {
      drawDigitalScale(ctx, {
        x: 500, y: 378,
        grams: d.zeroed ? d.mass : 12.5,
        tared: d.zeroed,
        label: 'Cân điện tử (Độ chia nhỏ nhất 0,1 g)'
      }, isDark);

      // Metallic sample block (150.0 g)
      ctx.save();
      ctx.translate(d.obj.x, d.obj.y);
      if (!d.obj.placed) drawContactShadow(ctx, 0, 42, 42, 7, dragTarget === 'vl6_obj');
      const bg = ctx.createLinearGradient(-34, -34, 34, 34);
      bg.addColorStop(0, '#a78bfa'); bg.addColorStop(0.5, '#7c3aed'); bg.addColorStop(1, '#5b21b6');
      ctx.fillStyle = bg;
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(15,23,42,0.28)';
      ctx.lineWidth = 1.6;
      roundRect(ctx, -36, -36, 72, 72, 10, true, true);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      roundRect(ctx, -30, -30, 60, 14, 5, true, false);
      ctx.fillStyle = '#ffffff'; ctx.font = `800 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Vật mẫu', 0, 4);
      ctx.restore();

      drawReadoutPill(ctx, 500, 180, d.run.weighed ? 'Khối lượng đo được: m = 150,0 g ✓' : (d.zeroed ? 'Đã về 0,0 g · Kéo vật mẫu đặt lên đĩa cân' : 'Bấm nút "Về 0" trên cân để đưa về 0,0 g'), d.run.weighed ? 'success' : 'normal', isDark, 300);
    } else if (lid === 'vl6_b5_8' && expId === 'tn3') {
      // Inclined aluminum track with gates A & B
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#94a3b8';
      roundRect(ctx, 180, 294, 565, 14, 5, true, false);
      ctx.strokeStyle = '#10b981'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(220, 245); ctx.lineTo(220, 316); ctx.stroke();
      ctx.strokeStyle = '#f43f5e';
      ctx.beginPath(); ctx.moveTo(690, 245); ctx.lineTo(690, 316); ctx.stroke();
      ctx.fillStyle = txt; ctx.font = `800 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Vạch A', 220, 232);
      ctx.fillText('Vạch B', 690, 232);
      // Shiny steel ball
      ctx.fillStyle = '#0369a1';
      ctx.beginPath(); ctx.arc(d.ballX, 276, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath(); ctx.arc(d.ballX - 5, 270, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      drawStopwatch(ctx, { x: 825, y: 200, seconds: d.t, running: d.running, label: 'Đồng hồ bấm giây' }, isDark);
      drawReadoutPill(ctx, 450, 368, d.run.stopped ? `Thời gian chuyển động A → B: t = ${d.t.toFixed(2)} s ✓` : (d.running ? (d.ballX >= 675 ? 'Bi qua vạch B! Chạm đồng hồ để DỪNG' : 'Đang đo thời gian bi lăn...') : 'Chạm đồng hồ bấm giây để BẮT ĐẦU'), d.run.stopped ? 'success' : (d.running && d.ballX >= 675 ? 'warn' : 'normal'), isDark, 300);
    } else if (lid === 'vl6_b5_8' && expId === 'tn4') {
      const dipCold = d.therm.y > 240 && Math.abs(d.therm.x - 260) < 65;
      const dipRoom = d.therm.y > 240 && Math.abs(d.therm.x - 500) < 65;
      const dipWarm = d.therm.y > 240 && Math.abs(d.therm.x - 740) < 65;
      drawGlassBeaker(ctx, { x: 260, y: 350, w: 96, h: 120, ml: 180, maxMl: 250, liquidColor: 'rgba(125,211,252,0.58)', liquidDeep: 'rgba(56,189,248,0.44)', iceCubes: 3, temp: dipCold ? undefined : 10, label: 'Nước lạnh' }, isDark);
      drawGlassBeaker(ctx, { x: 500, y: 350, w: 96, h: 120, ml: 180, maxMl: 250, liquidColor: 'rgba(186,230,253,0.48)', liquidDeep: 'rgba(125,211,252,0.34)', temp: dipRoom ? undefined : 26, label: 'Nước nguội' }, isDark);
      drawGlassBeaker(ctx, { x: 740, y: 350, w: 96, h: 120, ml: 180, maxMl: 250, liquidColor: 'rgba(253,186,116,0.56)', liquidDeep: 'rgba(249,115,22,0.40)', steam: true, nowMs, temp: dipWarm ? undefined : 52, label: 'Nước ấm' }, isDark);
      drawLabThermometer(ctx, d.therm.x, d.therm.y, d.temp, isDark);
    } else if (lid === 'vl6_b40') {
      // Wheeled lab cart on track
      ctx.save();
      ctx.strokeStyle = isDark ? '#475569' : '#94a3b8'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(115, 384); ctx.lineTo(390, 384); ctx.stroke();
      ctx.fillStyle = '#0369a1';
      roundRect(ctx, d.cartX - 42, 326, 84, 40, 8, true, false);
      ctx.fillStyle = '#334155';
      ctx.beginPath(); ctx.arc(d.cartX - 24, 372, 11, 0, Math.PI * 2); ctx.arc(d.cartX + 24, 372, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Xe lăn', d.cartX, 350);
      ctx.restore();
      drawReadoutPill(ctx, 250, 428, d.run.cart ? '✓ Đổi chuyển động' : 'Chạm đẩy xe lăn', d.run.cart ? 'success' : 'normal', isDark, 160);

      // Elastic leaf spring
      ctx.save();
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.ellipse(500, 352 + d.springComp * 14, 52, Math.max(12, 36 - d.springComp * 16), 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      drawReadoutPill(ctx, 500, 428, d.run.spring ? '✓ Biến dạng lò xo' : 'Chạm ép lò xo', d.run.spring ? 'success' : 'normal', isDark, 160);

      // Steel ball + Bar Magnet
      ctx.save();
      ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(d.ballX, 350, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawBarMagnet(ctx, { x: d.magnet.x, y: d.magnet.y, labelN: 'N', labelS: 'S', holdingFe: d.run.magnet }, isDark);
      drawReadoutPill(ctx, 790, 428, d.run.magnet ? '✓ Lực từ hút bi sắt' : 'Kéo nam châm hút bi', d.run.magnet ? 'success' : 'normal', isDark, 170);
    } else if (lid === 'vl6_b42') {
      drawRetortStand(ctx, { x: 245, y: 428, h: 310, armY: 130, clampX: 365, clampType: 'jaw' }, isDark);
      drawRuler(ctx, { x: 438, y: 392, lengthPx: 255, cmMax: 20, vertical: true, zeroPx: 15, activeCm: 10 + d.hungCount * 2 }, isDark);

      const springLen = 75 + d.hungCount * 28;
      // Helical coil spring
      ctx.save();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(365, 134);
      for (let i = 1; i <= 10; i++) ctx.lineTo(365 + (i % 2 === 0 ? -16 : 16), 134 + (springLen * i) / 10);
      ctx.lineTo(365, 134 + springLen);
      ctx.stroke();
      // Hook
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(365, 142 + springLen, 7, -Math.PI * 0.5, Math.PI * 0.9); ctx.stroke();
      ctx.restore();

      // Hung slotted masses
      for (let i = 0; i < d.hungCount; i++) {
        const my = 152 + springLen + i * 30;
        ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 1.4;
        roundRect(ctx, 341, my, 48, 26, 5, true, true);
        ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText('50 g', 365, my + 17);
      }
      // Draggable unhung masses on bench
      for (const w of d.weights) {
        if (!w.hung) {
          ctx.save();
          ctx.translate(w.x, w.y);
          drawContactShadow(ctx, 0, 18, 28, 5, dragTarget === `vl6_b42_w_${w.id}`);
          ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 1.5;
          roundRect(ctx, -24, -14, 48, 28, 6, true, true);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(0, -19, 5, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
          ctx.fillText('50 g', 0, 4);
          ctx.restore();
        }
      }

      // Data table card
      ctx.save();
      ctx.fillStyle = isDark ? 'rgba(15,23,42,0.88)' : '#f8fafc';
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.35)' : '#94a3b8'; ctx.lineWidth = 1.8;
      roundRect(ctx, 545, 145, 300, 150, 14, true, true);
      ctx.fillStyle = txt; ctx.font = `700 13.5px ${FONT}`; ctx.textAlign = 'left';
      ctx.fillText(`0 quả: l₀ = 10 cm (Δl = 0)`, 566, 178);
      ctx.fillText(`1 quả: l = 12 cm (Δl = 2 cm) ${d.log[0] ? '✓' : ''}`, 566, 208);
      ctx.fillText(`2 quả: l = 14 cm (Δl = 4 cm) ${d.log[1] ? '✓' : ''}`, 566, 238);
      ctx.fillText(`3 quả: l = 16 cm (Δl = 6 cm) ${d.log[2] ? '✓' : ''}`, 566, 268);
      ctx.restore();
    } else if (lid === 'vl6_b43') {
      drawRetortStand(ctx, { x: 165, y: 428, h: 315, armY: 120, clampX: 355, clampType: 'jaw' }, isDark);
      const curObj = d.item ? d.objects.find(o => o.id === d.item) : null;
      const curN = curObj ? curObj.n : 0;
      drawSpringScale(ctx, {
        x: 355, y: 215,
        newtons: curN, maxN: 5,
        zeroOffset: d.zeroed ? 0 : 0.4,
        label: 'Lực kế 5 N',
        pillPos: 'left',
        pillDx: -10,
        pillDy: -10
      }, isDark);

      drawReadoutPill(ctx, 355, 86, d.zeroed ? 'Đã hiệu chỉnh 0,0 N ✓' : 'Chạm ốc vàng hiệu chỉnh 0 N', d.zeroed ? 'success' : 'warn', isDark, 210);

      const hookY = 305 + (curN / 5) * 22;
      if (curObj) {
        ctx.save();
        ctx.translate(355, hookY + 34);
        ctx.fillStyle = curObj.col; ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.5;
        roundRect(ctx, -34, -22, 68, 44, 8, true, true);
        ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(`${curObj.label}`, 0, -2);
        ctx.fillText(`${curObj.m} g`, 0, 14);
        ctx.restore();
      }

      for (const obj of d.objects) {
        if (d.item === obj.id) continue;
        ctx.save();
        ctx.translate(obj.x, obj.y);
        drawContactShadow(ctx, 0, 26, 36, 6, dragTarget === `vl6_b43_obj_${obj.id}`);
        ctx.fillStyle = obj.col; ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.38)' : 'rgba(15,23,42,0.28)'; ctx.lineWidth = 1.5;
        roundRect(ctx, -36, -24, 72, 48, 9, true, true);
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(0, -30, 5.5, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = `700 11.5px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(obj.label, 0, -3);
        ctx.fillText(`${obj.m} g`, 0, 14);
        ctx.restore();
      }
      drawReadoutPill(ctx, 710, 220, curObj ? `${curObj.label} (${curObj.m} g) → Trọng lượng P = ${curObj.n.toFixed(1).replace('.', ',')} N` : 'Kéo 1 vật mẫu treo vào móc lực kế', curObj ? 'success' : 'normal', isDark, 290);
    } else if (lid === 'vl6_b45') {
      const fMap = {
        air: { n: 0.4, lbl: '0,40 N (Không khí)' },
        small: { n: 1.2, lbl: '1,20 N (Tấm nhỏ trong nước)' },
        large: { n: 2.6, lbl: '2,60 N (Tấm lớn trong nước)' }
      };
      const cur = fMap[d.mode];
      drawGlassBeaker(ctx, {
        x: 470, y: 270, w: 460, h: 155,
        ml: d.mode === 'air' ? 0 : 210, maxMl: 250,
        liquidColor: 'rgba(125,211,252,0.44)', liquidDeep: 'rgba(56,189,248,0.30)',
        meniscus: d.mode !== 'air',
        label: ''
      }, isDark);

      // Baffle plate pulled across tank + connecting string
      const baffleX = d.pullX;
      const sz = d.mode === 'large' ? 78 : 42;
      ctx.save();
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(baffleX + 8, 268); ctx.lineTo(baffleX + 52, 268); ctx.stroke();
      ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 1.5;
      roundRect(ctx, baffleX - 8, 268 - sz * 0.5, 16, sz, 4, true, true);
      ctx.restore();

      const liveN = d.pullX > 338 ? cur.n : 0;
      drawSpringScale(ctx, {
        x: d.pullX + 125, y: 268,
        newtons: liveN, maxN: 5,
        horizontal: true,
        label: 'Lực kéo',
        pillPos: 'top',
        pillDy: -12
      }, isDark);

      drawReadoutPill(ctx, 500, 118, d.pullX > 345 ? `Lực kế chỉ: ${cur.lbl}` : 'Kéo lực kế lò xo sang phải để đo lực cản', d.tested[d.mode] ? 'success' : 'normal', isDark, 300);

      const btns = [{ id: 'air', x: 240, l: 'Không khí' }, { id: 'small', x: 500, l: 'Tấm nhỏ (nước)' }, { id: 'large', x: 760, l: 'Tấm lớn (nước)' }];
      btns.forEach(b => {
        ctx.fillStyle = d.mode === b.id ? '#0369a1' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = d.tested[b.id] ? '#10b981' : '#94a3b8'; ctx.lineWidth = 2;
        roundRect(ctx, b.x - 100, 401, 200, 48, 12, true, true);
        ctx.fillStyle = d.mode === b.id ? '#fff' : txt; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(b.l + (d.tested[b.id] ? ' ✓' : ''), b.x, 430);
      });
    }
  }
};
