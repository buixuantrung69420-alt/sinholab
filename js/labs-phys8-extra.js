/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 8 (Mở rộng theo docs/TONG_HOP_KHTN_6_9_KNTT.md)
   Chuẩn đồ họa draw-props.js · Kéo–thả trực tiếp & tự động căn vạch:
   - vl8_b13_14, vl8_b15, vl8_b16, vl8_b17, vl8_b18_19 (kéo quả nặng + snap 1..6),
     vl8_b20, vl8_b27 (Joulemeter + que khuấy), vl8_b28_29 (bật lửa + đèn cồn + 2 cốc nóng/lạnh)
   ========================================================================== */

const LabPhys8Extra = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'vl8_b13_14'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'vl8_b13_14') {
      this.s.vl8_b13_14_tn1 = {
        block: { x: 405, y: 392, hx: 405, hy: 392, state: 'bench' },
        mDone: false, vDone: false, vLevel: 0,
        run: { done: false }
      };
    }
    if (!only || only === 'vl8_b15') {
      this.s.vl8_b15_tn1 = {
        block1: { x: 180, y: 388, hx: 180, hy: 388, onTray: false },
        block2: { x: 285, y: 388, hx: 285, hy: 388, onTray: false },
        mode: 'none', // 'flat' | 'stack' | 'stand'
        tested: { flat: false, stack: false, stand: false },
        run: { done: false }
      };
    }
    if (!only || only === 'vl8_b16') {
      this.s.vl8_b16_tn1 = {
        pitcher: { x: 750, y: 345, hx: 750, hy: 345, angle: 0, pouring: false },
        level: 0,
        run: { done: false }
      };
    }
    if (!only || only === 'vl8_b17') {
      this.s.vl8_b17_tn1 = {
        block: { x: 585, y: 392, hx: 585, hy: 392, hung: false },
        scaleY: 148,
        submerged: false,
        cup: { x: 462, y: 400, hx: 462, hy: 400, ml: 0, onScale: false },
        step: 0,
        mgDone: false,
        run: { air: false, water: false, cup: false }
      };
    }
    if (!only || only === 'vl8_b18_19') {
      // Beam fulcrum at (500, 268), 40 px per notch (1..6)
      this.s.vl8_b18_19_tn1 = {
        pos: 2,
        localX: 80, // 40..240
        snappedPos: 2,
        run: { done: false }
      };
    }
    if (!only || only === 'vl8_b20') {
      this.s.vl8_b20_tn1 = {
        wool: { x: 220, y: 375, hx: 220, hy: 375 },
        rod: { x: 420, y: 265, hx: 420, hy: 265 },
        rubDist: 0,
        rubbed: false,
        tested: false,
        repelled: false,
        repelAngle: 0,
        run: { rubbed: false, done: false }
      };
    }
    if (!only || only === 'vl8_b27') {
      this.s.vl8_b27_tn1 = {
        heating: false,
        stir: { x: 395, y: 230, hx: 395, hy: 230 },
        stirred: 0,
        dtC: 0,
        q: 0,
        run: { done: false }
      };
    }
    if (!only || only === 'vl8_b28_29') {
      this.s.vl8_b28_29_tn1 = {
        lighter: { x: 145, y: 385, hx: 145, hy: 385, on: false, spark: 0 },
        lamp: { x: 785, y: 385, hx: 785, hy: 385, on: false, placed: false },
        lampOn: false,
        t: 0,
        dropped: [false, false, false, false],
        run: { done: false }
      };
      this.s.vl8_b28_29_tn2 = {
        flask: { x: 500, y: 235, hx: 500, hy: 235 },
        bath: 'room',
        level: 0.45,
        tested: { hot: false, cold: false },
        run: { done: false }
      };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  _b18WeightPos(d) {
    const tilt = (d.localX / 40 - 4) * 0.075;
    return {
      x: 500 + d.localX * Math.cos(tilt),
      y: 268 + d.localX * Math.sin(tilt) + 28,
      tilt
    };
  },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    if (lid === 'vl8_b13_14') return [
      { label: 'Kéo khối nhôm đặt lên cân điện tử đo m = 270,0 g', done: d.mDone },
      { label: 'Kéo khối nhôm thả vào bình tràn đo V = 100 cm³', done: d.vDone }
    ];
    if (lid === 'vl8_b15') return [
      { label: 'Kéo khối sắt 1 đặt nằm ngang lên khay bột mịn', done: d.tested.flat },
      { label: 'Kéo khối sắt 2 chồng lên khối 1 (tăng áp lực F)', done: d.tested.stack },
      { label: 'Chạm khối sắt trên khay để dựng đứng (giảm diện tích S)', done: d.tested.stand }
    ];
    if (lid === 'vl8_b16') return [{ label: 'Kéo cốc nước rót vào bình trụ và quan sát 3 màng cao su', done: d.run.done }];
    if (lid === 'vl8_b17') return [
      { label: 'Bước 1: Kéo vật nặng treo lên lực kế đo P₁ = 1,50 N', done: d.run.air },
      { label: 'Bước 2: Kéo lực kế hạ vật chìm vào bình tràn đo P₂ = 1,00 N', done: d.run.water },
      { label: 'Bước 3: Kéo cốc nước tràn đặt lên cân điện tử đo Pₙ = 0,50 N', done: d.run.cup }
    ];
    if (lid === 'vl8_b18_19') return [{ label: 'Kéo quả nặng 1 N bên phải tới đúng vạch 4 để cân bằng (F₁·d₁ = F₂·d₂)', done: d.run.done }];
    if (lid === 'vl8_b20') return [
      { label: 'Kéo mảnh len chà xát qua lại lên đũa nhựa để nhiễm điện', done: d.run.rubbed },
      { label: 'Kéo đũa nhựa lại gần giấy vụn và đũa cùng dấu đang treo', done: d.run.done }
    ];
    if (lid === 'vl8_b27') return [
      { label: 'Đóng công tắc K cấp nguồn 12 V đun nóng nhiệt lượng kế', done: d.heating || d.dtC > 0 || d.run.done },
      { label: 'Khuấy đều & đun nước tăng thêm 9,0 °C đọc Joulemeter (7560 J)', done: d.run.done }
    ];
    if (lid === 'vl8_b28_29') {
      if (expId === 'tn1') return [
        { label: 'Bật lửa châm đèn cồn rồi kéo đèn đặt dưới đầu thanh đồng', done: (d.lamp.on && d.lamp.placed) || d.t > 0 || d.run.done },
        { label: 'Quan sát 4 đinh sắt rơi lần lượt 1 → 4', done: d.run.done }
      ];
      return [
        { label: 'Kéo bình nước màu nhúng vào cốc nước nóng (75 °C)', done: d.tested.hot },
        { label: 'Kéo bình nước màu nhúng vào cốc nước đá lạnh (5 °C)', done: d.tested.cold }
      ];
    }
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    if (d.run.done || d.run.cup) return { text: 'Hoàn thành thí nghiệm! Mở mục "Câu hỏi" để ôn kiến thức.', from: null, to: null };
    if (lid === 'vl8_b13_14') {
      if (!d.mDone) return { text: 'Kéo khối nhôm đặt lên cân điện tử để đo khối lượng m.', from: { x: d.block.x, y: d.block.y }, to: { x: 240, y: 335 } };
      return { text: 'Kéo khối nhôm thả vào bình tràn để đo thể tích nước tràn V.', from: { x: d.block.x, y: d.block.y }, to: { x: 560, y: 270 } };
    }
    if (lid === 'vl8_b15') {
      if (!d.tested.flat) return { text: 'Kéo khối sắt thứ 1 đặt nằm ngang lên khay bột mịn.', from: { x: d.block1.x, y: d.block1.y }, to: { x: 500, y: 275 } };
      if (!d.tested.stack) return { text: 'Kéo khối sắt thứ 2 chồng lên khối 1 để tăng áp lực F.', from: { x: d.block2.x, y: d.block2.y }, to: { x: 500, y: 235 } };
      return { text: 'Chạm vào khối sắt trên khay để dựng đứng (giảm diện tích tiếp xúc S).', from: { x: 500, y: 265 }, to: null };
    }
    if (lid === 'vl8_b16') {
      return { text: 'Kéo cốc nước lên miệng bình trụ để rót nước.', from: { x: d.pitcher.x, y: d.pitcher.y }, to: { x: 420, y: 150 } };
    }
    if (lid === 'vl8_b17') {
      if (!d.run.air) return { text: 'Bước 1: Kéo vật nặng treo lên móc lực kế để đo P₁ ngoài không khí.', from: { x: d.block.x, y: d.block.y }, to: { x: 355, y: 265 } };
      if (!d.run.water) return { text: 'Bước 2: Kéo lực kế xuống để nhúng chìm vật vào bình tràn đo P₂.', from: { x: 355, y: d.scaleY }, to: { x: 355, y: 230 } };
      return { text: 'Bước 3: Kéo cốc nước tràn đặt lên cân điện tử để đo Pₙ.', from: { x: d.cup.x, y: d.cup.y }, to: { x: 725, y: 338 } };
    }
    if (lid === 'vl8_b18_19') {
      const wp = this._b18WeightPos(d);
      return { text: `Kéo quả nặng 1 N bên phải tới vạch 4 (đang ở vạch ${d.snappedPos || (d.localX / 40).toFixed(1)}) để cân bằng.`, from: { x: wp.x, y: wp.y }, to: { x: 660, y: 296 } };
    }
    if (lid === 'vl8_b20') {
      if (!d.run.rubbed) return { text: 'Kéo mảnh len chà qua lại lên thanh đũa nhựa để làm đũa nhiễm điện.', from: { x: d.wool.x, y: d.wool.y }, to: { x: d.rod.x, y: d.rod.y } };
      if (!d.tested) return { text: 'Kéo đũa nhựa xuống gần giấy vụn để hút các mảnh giấy nhẹ.', from: { x: d.rod.x, y: d.rod.y }, to: { x: 420, y: 375 } };
      return { text: 'Kéo đũa nhựa lại gần đũa nhựa đang treo để quan sát lực đẩy cùng dấu.', from: { x: d.rod.x, y: d.rod.y }, to: { x: 620, y: 265 } };
    }
    if (lid === 'vl8_b27') {
      if (d.heating) return { text: `Đang đun nóng nước (Δt = +${d.dtC.toFixed(1)} / 9,0 °C) · Có thể kéo đũa khuấy đều.`, from: null, to: null };
      return { text: 'Chạm đóng công tắc K để cấp điện 12 V cho nhiệt lượng kế.', from: { x: 215, y: 385 }, to: null };
    }
    if (lid === 'vl8_b28_29') {
      if (expId === 'tn1') {
        if (!d.lamp.on) {
          if (!d.lighter.on) return { text: 'Chạm vào bật lửa để đánh lửa trước khi châm đèn cồn.', from: { x: d.lighter.x, y: d.lighter.y }, to: null };
          return { text: 'Kéo bật lửa đang cháy tới bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y }, to: { x: d.lamp.x, y: d.lamp.y - 36 } };
        }
        if (!d.lamp.placed) return { text: 'Kéo đèn cồn đang cháy đặt vào dưới đầu trái thanh đồng.', from: { x: d.lamp.x, y: d.lamp.y }, to: { x: 345, y: 335 } };
        return { text: 'Đang đun nóng đầu thanh đồng, quan sát 4 đinh sắt rơi lần lượt 1 → 4...', from: null, to: null };
      }
      if (!d.tested.hot) return { text: 'Kéo bình cầu ống mao dẫn nhúng vào cốc nước nóng (75 °C).', from: { x: d.flask.x, y: d.flask.y }, to: { x: 285, y: 310 } };
      return { text: 'Kéo bình cầu ống mao dẫn nhúng vào cốc nước đá lạnh (5 °C).', from: { x: d.flask.x, y: d.flask.y }, to: { x: 715, y: 310 } };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl8_b13_14') {
      if (helpers.hitBox(p.x, p.y, d.block.x, d.block.y, 90 * pad, 85 * pad)) {
        return { target: 'vl8_b13_block', obj: d.block };
      }
    }
    if (lid === 'vl8_b15') {
      if (!d.block1.onTray && helpers.hitBox(p.x, p.y, d.block1.x, d.block1.y, 120 * pad, 65 * pad)) {
        return { target: 'vl8_b15_b1', obj: d.block1 };
      }
      if (d.block1.onTray && !d.block2.onTray && helpers.hitBox(p.x, p.y, d.block2.x, d.block2.y, 120 * pad, 65 * pad)) {
        return { target: 'vl8_b15_b2', obj: d.block2 };
      }
      if (d.block1.onTray && helpers.hitBox(p.x, p.y, 500, 265, 165 * pad, 130 * pad)) {
        d.mode = d.mode === 'stand' ? 'flat' : 'stand';
        if (d.mode === 'stand') { d.block2.onTray = false; d.block2.x = d.block2.hx; d.block2.y = d.block2.hy; d.tested.stand = true; }
        LabAudio.playMetalClink();
        if (d.tested.flat && d.tested.stack && d.tested.stand && !d.run.done) {
          d.run.done = true;
          helpers.unlock('vl8_b15_tn1', 'Áp suất p = F / S tăng khi tăng áp lực F hoặc giảm diện tích S!');
        }
        return { consumed: true };
      }
    }
    if (lid === 'vl8_b16') {
      if (helpers.hitBox(p.x, p.y, d.pitcher.x, d.pitcher.y, 120 * pad, 135 * pad)) {
        return { target: 'vl8_b16_pitcher', obj: d.pitcher };
      }
      if (d.level > 0.1 && helpers.hitBox(p.x, p.y, 420, 272, 180 * pad, 185 * pad)) {
        d.level = 0; LabAudio.playDrop();
        return { consumed: true };
      }
    }
    if (lid === 'vl8_b17') {
      if (d.block.hung) {
        const curN = d.submerged ? 1.0 : 1.5;
        const by = d.scaleY + 91 + (curN / 3) * 22;
        if (helpers.hitBox(p.x, p.y, 355, by + 20, 72 * pad, 62 * pad)) {
          d.block.hung = false; d.submerged = false;
          d.block.x = 355; d.block.y = by + 20;
          return { target: 'vl8_b17_block', obj: d.block };
        }
        if (helpers.hitBox(p.x, p.y, 355, d.scaleY, 100 * pad, 165 * pad)) {
          return { target: 'vl8_b17_scale', obj: { x: 355, y: d.scaleY } };
        }
      } else if (helpers.hitBox(p.x, p.y, d.block.x, d.block.y, 90 * pad, 85 * pad)) {
        return { target: 'vl8_b17_block', obj: d.block };
      }
      if (helpers.hitBox(p.x, p.y, d.cup.x, d.cup.y, 95 * pad, 110 * pad)) {
        d.cup.onScale = false;
        return { target: 'vl8_b17_cup', obj: d.cup };
      }
    }
    if (lid === 'vl8_b18_19') {
      const wp = this._b18WeightPos(d);
      if (helpers.hitBox(p.x, p.y, wp.x, wp.y, 95 * pad, 95 * pad) || (p.x > 515 && helpers.hitBox(p.x, p.y, 635, 280, 250 * pad, 115 * pad))) {
        return { target: 'vl8_b18_weight', obj: { x: wp.x, y: wp.y } };
      }
    }
    if (lid === 'vl8_b20') {
      if (helpers.hitBox(p.x, p.y, d.wool.x, d.wool.y, 105 * pad, 85 * pad)) {
        return { target: 'vl8_b20_wool', obj: d.wool };
      }
      if (helpers.hitBox(p.x, p.y, d.rod.x, d.rod.y, 240 * pad, 75 * pad)) {
        return { target: 'vl8_b20_rod', obj: d.rod };
      }
    }
    if (lid === 'vl8_b27') {
      if (helpers.hitBox(p.x, p.y, 215, 385, 120 * pad, 85 * pad)) {
        d.heating = !d.heating; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.stir.x, d.stir.y, 80 * pad, 140 * pad)) {
        return { target: 'vl8_b27_stir', obj: d.stir };
      }
    }
    if (lid === 'vl8_b28_29' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y, 85 * pad, 120 * pad)) {
        return { target: 'vl8_b28_lighter', obj: d.lighter };
      }
      if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 100 * pad, 115 * pad)) {
        return { target: 'vl8_b28_lamp', obj: d.lamp };
      }
    }
    if (lid === 'vl8_b28_29' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, d.flask.x, d.flask.y, 110 * pad, 175 * pad)) {
        return { target: 'vl8_b28_flask', obj: d.flask };
      }
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'vl8_b13_block') {
      const d = this.s.vl8_b13_14_tn1;
      d.block.x = nx; d.block.y = ny; d.block.state = 'drag';
    } else if (target === 'vl8_b15_b1') {
      this.s.vl8_b15_tn1.block1.x = nx; this.s.vl8_b15_tn1.block1.y = ny;
    } else if (target === 'vl8_b15_b2') {
      this.s.vl8_b15_tn1.block2.x = nx; this.s.vl8_b15_tn1.block2.y = ny;
    } else if (target === 'vl8_b16_pitcher') {
      this.s.vl8_b16_tn1.pitcher.x = nx; this.s.vl8_b16_tn1.pitcher.y = ny;
    } else if (target === 'vl8_b17_block') {
      this.s.vl8_b17_tn1.block.x = nx; this.s.vl8_b17_tn1.block.y = ny;
    } else if (target === 'vl8_b17_scale') {
      const d = this.s.vl8_b17_tn1;
      d.scaleY = Math.max(148, Math.min(232, ny));
    } else if (target === 'vl8_b17_cup') {
      this.s.vl8_b17_tn1.cup.x = nx; this.s.vl8_b17_tn1.cup.y = ny;
    } else if (target === 'vl8_b18_weight') {
      const d = this.s.vl8_b18_19_tn1;
      const rawLocal = Math.max(32, Math.min(248, nx - 500));
      let snapK = null;
      for (let k = 1; k <= 6; k++) {
        if (Math.abs(rawLocal - k * 40) <= 18) { snapK = k; break; }
      }
      const prevSnap = d.snappedPos;
      d.localX = rawLocal;
      d.snappedPos = snapK;
      if (snapK !== null) d.pos = snapK;
      if (snapK !== null && snapK !== prevSnap) LabAudio.playMetalClink();
    } else if (target === 'vl8_b20_wool') {
      const d = this.s.vl8_b20_tn1;
      const dx = Math.hypot(nx - d.wool.x, ny - d.wool.y);
      d.wool.x = nx; d.wool.y = ny;
      if (Math.hypot(nx - d.rod.x, ny - d.rod.y) < 120) {
        d.rubDist += dx;
        if (d.rubDist >= 110 && !d.rubbed) {
          d.rubbed = true; d.run.rubbed = true; LabAudio.playGlassClick();
        }
      }
    } else if (target === 'vl8_b20_rod') {
      const d = this.s.vl8_b20_tn1;
      d.rod.x = nx; d.rod.y = ny;
    } else if (target === 'vl8_b27_stir') {
      const d = this.s.vl8_b27_tn1;
      const dx = Math.abs(nx - d.stir.x);
      d.stir.x = Math.max(375, Math.min(475, nx));
      d.stir.y = Math.max(195, Math.min(285, ny));
      d.stirred += dx * 0.01;
    } else if (target === 'vl8_b28_lighter') {
      this.s.vl8_b28_29_tn1.lighter.x = nx; this.s.vl8_b28_29_tn1.lighter.y = ny;
    } else if (target === 'vl8_b28_lamp') {
      const d = this.s.vl8_b28_29_tn1;
      d.lamp.x = nx; d.lamp.y = ny;
      d.lamp.placed = Math.hypot(d.lamp.x - 345, d.lamp.y - 335) < 75;
    } else if (target === 'vl8_b28_flask') {
      const d = this.s.vl8_b28_29_tn2;
      d.flask.x = nx; d.flask.y = ny;
      if (Math.abs(nx - 500) < 110 && ny < 255) d.bath = 'room';
    }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'vl8_b18_weight') {
      const d = this.s.vl8_b18_19_tn1;
      if (d.snappedPos !== null) d.localX = d.snappedPos * 40;
      if (d.snappedPos === 4 && !d.run.done) {
        d.run.done = true;
        helpers.unlock('vl8_b18_19_tn1', 'Đòn bẩy cân bằng khi F₁ · d₁ = F₂ · d₂ (2 × 2 = 1 × 4)!');
      }
    } else if (target === 'vl8_b28_lighter' && !moved) {
      const d = this.s.vl8_b28_29_tn1;
      d.lighter.on = !d.lighter.on;
      if (d.lighter.on) { d.lighter.spark = 1.0; LabAudio.playIgnite(); }
      else LabAudio.playGlassClick();
    } else if (target === 'vl8_b28_lamp' && !moved) {
      const d = this.s.vl8_b28_29_tn1;
      if (d.lamp.on) { d.lamp.on = false; LabAudio.playGlassClick(); }
    }
  },

  onHover(expId, p, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl8_b13_14') {
      if (helpers.hitBox(p.x, p.y, d.block.x, d.block.y, 85, 80)) {
        return { text: !d.mDone ? 'Khối nhôm (Kéo đặt lên cân điện tử)' : 'Khối nhôm (Kéo thả vào bình tràn hoặc lên cân)', x: d.block.x, y: d.block.y - 48, grab: true };
      }
    }
    if (lid === 'vl8_b15') {
      if (!d.block1.onTray && helpers.hitBox(p.x, p.y, d.block1.x, d.block1.y, 115, 60)) return { text: 'Khối sắt 1 (Kéo đặt lên khay bột)', x: d.block1.x, y: d.block1.y - 36, grab: true };
      if (d.block1.onTray && !d.block2.onTray && helpers.hitBox(p.x, p.y, d.block2.x, d.block2.y, 115, 60)) return { text: 'Khối sắt 2 (Kéo chồng lên khối 1)', x: d.block2.x, y: d.block2.y - 36, grab: true };
      if (d.block1.onTray && helpers.hitBox(p.x, p.y, 500, 265, 160, 125)) return { text: d.mode === 'stand' ? 'Chạm đặt nằm lại khối sắt' : 'Chạm dựng đứng khối sắt (giảm diện tích S)', x: 500, y: 195, grab: true };
    }
    if (lid === 'vl8_b16') {
      if (helpers.hitBox(p.x, p.y, d.pitcher.x, d.pitcher.y, 115, 130)) return { text: 'Cốc nước (Kéo lên miệng bình trụ để rót)', x: d.pitcher.x, y: d.pitcher.y - 72, grab: true };
      if (d.level > 0.1 && helpers.hitBox(p.x, p.y, 420, 272, 175, 180)) return { text: 'Bình trụ (Chạm xả nước để rót lại)', x: 420, y: 170, grab: true };
    }
    if (lid === 'vl8_b17') {
      if (!d.block.hung && helpers.hitBox(p.x, p.y, d.block.x, d.block.y, 85, 80)) return { text: 'Vật nặng (Kéo treo lên móc lực kế)', x: d.block.x, y: d.block.y - 45, grab: true };
      if (d.block.hung) {
        const curN = d.submerged ? 1.0 : 1.5;
        const by = d.scaleY + 91 + (curN / 3) * 22;
        if (helpers.hitBox(p.x, p.y, 355, by + 20, 68, 58)) return { text: 'Vật nặng (Kéo tháo khỏi móc lực kế)', x: 355, y: by - 12, grab: true };
        if (helpers.hitBox(p.x, p.y, 355, d.scaleY, 95, 160)) return { text: d.submerged ? 'Lực kế (Kéo lên nhấc vật khỏi nước)' : 'Lực kế (Kéo xuống nhúng vật vào bình tràn)', x: 355, y: d.scaleY - 75, grab: true };
      }
      if (helpers.hitBox(p.x, p.y, d.cup.x, d.cup.y, 90, 105)) return { text: d.cup.onScale ? 'Cốc nước tràn (Kéo nhấc khỏi cân)' : 'Cốc nước tràn (Kéo đặt lên cân điện tử)', x: d.cup.x, y: d.cup.y - 58, grab: true };
    }
    if (lid === 'vl8_b18_19') {
      const wp = this._b18WeightPos(d);
      if (helpers.hitBox(p.x, p.y, wp.x, wp.y, 90, 90)) return { text: 'Quả nặng 1 N (Kéo dọc cánh tay đòn phải tới vạch 1..6)', x: wp.x, y: wp.y - 44, grab: true };
    }
    if (lid === 'vl8_b20') {
      if (helpers.hitBox(p.x, p.y, d.wool.x, d.wool.y, 100, 80)) return { text: 'Mảnh len (Kéo cọ xát lên đũa nhựa)', x: d.wool.x, y: d.wool.y - 46, grab: true };
      if (helpers.hitBox(p.x, p.y, d.rod.x, d.rod.y, 230, 70)) return { text: 'Đũa nhựa (Kéo gần giấy vụn và đũa treo)', x: d.rod.x, y: d.rod.y - 42, grab: true };
    }
    if (lid === 'vl8_b27') {
      if (helpers.hitBox(p.x, p.y, 215, 385, 110, 80)) return { text: d.heating ? 'Công tắc K (Chạm ngắt)' : 'Công tắc K (Chạm đóng cấp 12 V)', x: 215, y: 335, grab: true };
      if (helpers.hitBox(p.x, p.y, d.stir.x, d.stir.y, 75, 130)) return { text: 'Đũa khuấy thủy tinh (Kéo khuấy đều nước)', x: d.stir.x, y: d.stir.y - 68, grab: true };
    }
    if (lid === 'vl8_b28_29' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y, 80, 110)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm đèn cồn)' : 'Bật lửa (Chạm đánh lửa)', x: d.lighter.x, y: d.lighter.y - 64, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 95, 110)) return { text: d.lamp.on ? 'Đèn cồn đang cháy (Kéo đặt dưới thanh đồng)' : 'Đèn cồn (Châm lửa trước rồi kéo vào thanh đồng)', x: d.lamp.x, y: d.lamp.y - 62, grab: true };
    }
    if (lid === 'vl8_b28_29' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, d.flask.x, d.flask.y, 105, 165)) return { text: 'Bình nước màu ống mao dẫn (Kéo nhúng cốc nóng & lạnh)', x: d.flask.x, y: d.flask.y - 88, grab: true };
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'vl8_b13_14') {
      if (!d.mDone) {
        d.block.x = damp(d.block.x, 240, 5.0, dt); d.block.y = damp(d.block.y, 335, 5.0, dt);
      } else if (!d.vDone) {
        d.block.x = damp(d.block.x, 560, 4.8, dt); d.block.y = damp(d.block.y, 285, 4.8, dt);
      }
    } else if (lid === 'vl8_b15') {
      if (!d.tested.flat) {
        d.block1.x = damp(d.block1.x, 500, 5.2, dt); d.block1.y = damp(d.block1.y, 275, 5.2, dt);
      } else if (!d.tested.stack) {
        d.block2.x = damp(d.block2.x, 500, 5.2, dt); d.block2.y = damp(d.block2.y, 235, 5.2, dt);
      } else if (!d.tested.stand && ad.t > 1.8) {
        d.mode = 'stand'; d.block2.onTray = false; d.block2.x = d.block2.hx; d.block2.y = d.block2.hy;
        d.tested.stand = true; d.run.done = true; LabAudio.playMetalClink();
        helpers.unlock('vl8_b15_tn1', 'Áp suất p = F / S tăng khi tăng áp lực F hoặc giảm diện tích S!');
        helpers.stopAutoDemo();
      }
    } else if (lid === 'vl8_b16') {
      d.pitcher.x = damp(d.pitcher.x, 420, 4.8, dt);
      d.pitcher.y = damp(d.pitcher.y, 150, 4.8, dt);
    } else if (lid === 'vl8_b17') {
      if (!d.run.air) {
        d.block.x = damp(d.block.x, 355, 5.2, dt); d.block.y = damp(d.block.y, 265, 5.2, dt);
      } else if (!d.run.water) {
        d.scaleY = damp(d.scaleY, 230, 4.5, dt);
      } else if (!d.run.cup) {
        d.cup.x = damp(d.cup.x, 725, 5.0, dt); d.cup.y = damp(d.cup.y, 338, 5.0, dt);
      }
    } else if (lid === 'vl8_b18_19') {
      d.localX = damp(d.localX, 160, 4.5, dt);
      if (Math.abs(d.localX - 160) <= 6) {
        d.localX = 160; d.snappedPos = 4; d.pos = 4;
        d.run.done = true; LabAudio.playMetalClink();
        helpers.unlock('vl8_b18_19_tn1', 'Đòn bẩy cân bằng khi F₁ · d₁ = F₂ · d₂ (2 × 2 = 1 × 4)!');
        helpers.stopAutoDemo();
      }
    } else if (lid === 'vl8_b20') {
      if (!d.rubbed) {
        d.wool.x = damp(d.wool.x, 420 + Math.sin(ad.t * 8) * 55, 8, dt);
        d.wool.y = damp(d.wool.y, 265, 8, dt);
        d.rubDist += dt * 130;
        if (d.rubDist >= 110) { d.rubbed = true; d.run.rubbed = true; LabAudio.playGlassClick(); }
      } else if (!d.tested) {
        d.wool.x = damp(d.wool.x, d.wool.hx, 6, dt); d.wool.y = damp(d.wool.y, d.wool.hy, 6, dt);
        d.rod.x = damp(d.rod.x, 420, 5.2, dt); d.rod.y = damp(d.rod.y, 370, 5.2, dt);
      } else if (!d.repelled) {
        d.rod.x = damp(d.rod.x, 620, 5.2, dt); d.rod.y = damp(d.rod.y, 265, 5.2, dt);
      }
    } else if (lid === 'vl8_b27') {
      if (!d.heating) { d.heating = true; LabAudio.playGlassClick(); }
      d.stir.x = 425 + Math.sin(ad.t * 5) * 18;
    } else if (lid === 'vl8_b28_29' && expId === 'tn1') {
      if (!d.lamp.on) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playIgnite(); return; }
        d.lighter.x = damp(d.lighter.x, d.lamp.x, 5.2, dt);
        d.lighter.y = damp(d.lighter.y, d.lamp.y - 38, 5.2, dt);
      } else if (!d.lamp.placed) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 6, dt);
        d.lighter.y = damp(d.lighter.y, d.lighter.hy, 6, dt);
        d.lamp.x = damp(d.lamp.x, 345, 5.0, dt);
        d.lamp.y = damp(d.lamp.y, 335, 5.0, dt);
      }
    } else if (lid === 'vl8_b28_29' && expId === 'tn2') {
      if (!d.tested.hot) {
        d.flask.x = damp(d.flask.x, 285, 5.0, dt); d.flask.y = damp(d.flask.y, 300, 5.0, dt);
      } else if (!d.tested.cold && ad.t > 1.3) {
        d.flask.x = damp(d.flask.x, 715, 5.0, dt); d.flask.y = damp(d.flask.y, 300, 5.0, dt);
      }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'vl8_b13_14') {
      if (dragTarget !== 'vl8_b13_block' && !autoActive) {
        if (Math.hypot(d.block.x - 240, d.block.y - 335) < 70) {
          d.block.state = 'scale'; d.block.x = 240; d.block.y = 335;
          if (!d.mDone) {
            d.mDone = true; LabAudio.playGlassClick();
            helpers.showToast('Đã cân được m = 270,0 g! Tiếp theo kéo khối nhôm thả vào bình tràn.', 'info');
          }
        } else if (Math.hypot(d.block.x - 560, d.block.y - 315) < 78) {
          d.block.state = 'can'; d.block.x = 560; d.block.y = 365;
          if (!d.vDone) {
            d.vDone = true; LabAudio.playDrop();
            if (d.mDone) {
              d.run.done = true;
              helpers.unlock('vl8_b13_14_tn1', 'Khối lượng riêng nhôm: D = m / V = 270 / 100 = 2,7 g/cm³!');
            }
          }
        } else {
          d.block.state = 'bench';
          d.block.x = damp(d.block.x, d.block.hx, 6, dt); d.block.y = damp(d.block.y, d.block.hy, 6, dt);
        }
      } else if (autoActive) {
        if (!d.mDone && Math.hypot(d.block.x - 240, d.block.y - 335) < 70) {
          d.mDone = true; d.block.state = 'scale'; d.block.x = 240; d.block.y = 335; LabAudio.playGlassClick();
        } else if (d.mDone && !d.vDone && Math.hypot(d.block.x - 560, d.block.y - 290) < 75) {
          d.vDone = true; d.block.state = 'can'; d.block.x = 560; d.block.y = 365; LabAudio.playDrop();
          d.run.done = true;
          helpers.unlock('vl8_b13_14_tn1', 'Khối lượng riêng nhôm: D = m / V = 270 / 100 = 2,7 g/cm³!');
        }
      }
      if (d.vDone) d.vLevel = damp(d.vLevel, 1.0, 3.5, dt);
    } else if (lid === 'vl8_b15') {
      if (!d.block1.onTray && Math.hypot(d.block1.x - 500, d.block1.y - 280) < 85) {
        d.block1.onTray = true; d.mode = 'flat'; d.tested.flat = true; LabAudio.playMetalClink();
      } else if (!d.block1.onTray && dragTarget !== 'vl8_b15_b1' && !autoActive) {
        d.block1.x = damp(d.block1.x, d.block1.hx, 6, dt); d.block1.y = damp(d.block1.y, d.block1.hy, 6, dt);
      }
      if (d.block1.onTray && !d.block2.onTray && d.mode !== 'stand' && Math.hypot(d.block2.x - 500, d.block2.y - 240) < 85) {
        d.block2.onTray = true; d.mode = 'stack'; d.tested.stack = true; LabAudio.playMetalClink();
      } else if (!d.block2.onTray && dragTarget !== 'vl8_b15_b2' && !autoActive) {
        d.block2.x = damp(d.block2.x, d.block2.hx, 6, dt); d.block2.y = damp(d.block2.y, d.block2.hy, 6, dt);
      }
    } else if (lid === 'vl8_b16') {
      const overCylinder = Math.hypot(d.pitcher.x - 420, d.pitcher.y - 155) < 95;
      d.pitcher.angle = damp(d.pitcher.angle, overCylinder ? -0.78 : 0, 6, dt);
      d.pitcher.pouring = overCylinder && d.level < 1;
      if (d.pitcher.pouring) {
        d.level = Math.min(1, d.level + dt * 0.55);
        if (d.level >= 0.98 && !d.run.done) {
          d.run.done = true; LabAudio.playDrop();
          helpers.unlock('vl8_b16_tn1', 'Áp suất chất lỏng tác dụng mọi phương và tăng theo độ sâu!');
        }
      }
      if (dragTarget !== 'vl8_b16_pitcher' && !autoActive) {
        d.pitcher.x = damp(d.pitcher.x, d.pitcher.hx, 5.5, dt); d.pitcher.y = damp(d.pitcher.y, d.pitcher.hy, 5.5, dt);
      }
    } else if (lid === 'vl8_b17') {
      if (!d.block.hung && dragTarget !== 'vl8_b17_block' && Math.hypot(d.block.x - 355, d.block.y - (d.scaleY + 110)) < 68) {
        d.block.hung = true; d.run.air = true; d.step = Math.max(d.step, 1); LabAudio.playMetalClink();
      } else if (!d.block.hung && autoActive && Math.hypot(d.block.x - 355, d.block.y - 265) < 68) {
        d.block.hung = true; d.run.air = true; d.step = Math.max(d.step, 1); LabAudio.playMetalClink();
      } else if (!d.block.hung && dragTarget !== 'vl8_b17_block' && !autoActive) {
        d.block.x = damp(d.block.x, d.block.hx, 6, dt); d.block.y = damp(d.block.y, d.block.hy, 6, dt);
      }
      const nowSubmerged = d.block.hung && d.scaleY >= 216;
      if (nowSubmerged && !d.submerged) {
        d.submerged = true;
        if (!d.run.water) {
          d.run.water = true; d.step = Math.max(d.step, 2); LabAudio.playDrop();
        }
        if (!autoActive && helpers.minigameEnabled && !LabMinigame.active && !d.mgDone) {
          d.mgDone = true;
          helpers.cancelDrag();
          LabMinigame.open({
            mode: 'measure_closeup',
            title: 'Đọc lực kế khi vật chìm trong nước',
            subtitle: 'Chạm nút khi vạch trượt vào vùng xanh để chốt số đo P₂ = 1,00 N',
            actionLabel: 'GHI SỐ ĐO P₂',
            hitText: 'Chính xác! P₂ = 1,00 N!',
            needed: 1,
            speed: 0.85,
            zoneWidth: 0.30,
            onDismiss: () => { d.mgDone = true; },
            onComplete: () => {
              d.mgDone = true;
              helpers.showToast('P₂ = 1,00 N · Lực đẩy Ác-si-mét Fₐ = P₁ − P₂ = 0,50 N!', 'info');
            }
          });
        }
      } else if (!nowSubmerged && d.submerged) {
        d.submerged = false;
      }
      if (d.submerged) d.cup.ml = damp(d.cup.ml, 50, 4, dt);
      if (dragTarget !== 'vl8_b17_cup' && Math.hypot(d.cup.x - 725, d.cup.y - 338) < 75) {
        d.cup.onScale = true; d.cup.x = 725; d.cup.y = 338;
        if (d.run.water && !d.run.cup) {
          d.run.cup = true; d.step = 3;
          LabAudio.playGlassClick();
          helpers.unlock('vl8_b17_tn1', 'Kiểm chứng lực đẩy Archimedes: Fₐ = P₁ − P₂ = 0,5 N = P nước tràn!');
        }
      } else if (dragTarget !== 'vl8_b17_cup' && !autoActive) {
        d.cup.onScale = false;
        d.cup.x = damp(d.cup.x, d.cup.hx, 6, dt); d.cup.y = damp(d.cup.y, d.cup.hy, 6, dt);
      }
    } else if (lid === 'vl8_b18_19') {
      if (d.snappedPos === 4 && !d.run.done && !autoActive && dragTarget !== 'vl8_b18_weight') {
        d.run.done = true;
        helpers.unlock('vl8_b18_19_tn1', 'Đòn bẩy cân bằng khi F₁ · d₁ = F₂ · d₂ (2 × 2 = 1 × 4)!');
      }
    } else if (lid === 'vl8_b20') {
      if (d.rubbed && Math.hypot(d.rod.x - 420, d.rod.y - 372) < 90 && !d.tested) {
        d.tested = true; LabAudio.playPop();
      }
      if (d.rubbed && Math.hypot(d.rod.x - 670, d.rod.y - 265) < 110) {
        d.repelled = true;
      }
      d.repelAngle = damp(d.repelAngle, d.repelled ? -0.35 : 0, 5, dt);
      if (d.rubbed && (d.tested || d.repelled) && !d.run.done) {
        if (d.tested && d.repelled) {
          d.run.done = true;
          helpers.unlock('vl8_b20_tn1', 'Vật nhiễm điện hút vật nhẹ; điện tích cùng dấu đẩy, trái dấu hút!');
        }
      }
      if (dragTarget !== 'vl8_b20_wool' && !autoActive) {
        d.wool.x = damp(d.wool.x, d.wool.hx, 5.5, dt); d.wool.y = damp(d.wool.y, d.wool.hy, 5.5, dt);
      }
      if (dragTarget !== 'vl8_b20_rod' && !autoActive) {
        d.rod.x = damp(d.rod.x, d.rod.hx, 5.5, dt); d.rod.y = damp(d.rod.y, d.rod.hy, 5.5, dt);
      }
    } else if (lid === 'vl8_b27') {
      if (d.heating) {
        const rate = d.stirred > 0.2 ? 4.2 : 3.5;
        d.dtC = Math.min(9, d.dtC + dt * rate);
        d.q = Math.round(d.dtC * 840);
        if (d.dtC >= 9 && !d.run.done) {
          d.run.done = true; d.heating = false;
          helpers.unlock('vl8_b27_tn1', 'Đo năng lượng nhiệt bằng joulemeter: Δt = 9 °C → Q = 7560 J!');
        }
      }
    } else if (lid === 'vl8_b28_29' && expId === 'tn1') {
      if (d.lighter.spark > 0) d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lighter.on && !d.lamp.on && Math.hypot(d.lighter.x - d.lamp.x, d.lighter.y - (d.lamp.y - 36)) < 55) {
        d.lamp.on = true;
        if (autoActive) d.lighter.on = false;
        LabAudio.playIgnite();
      }
      if (dragTarget !== 'vl8_b28_lighter' && !autoActive) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      if (dragTarget !== 'vl8_b28_lamp' && !autoActive) {
        if (d.lamp.on && Math.hypot(d.lamp.x - 345, d.lamp.y - 335) < 75) {
          d.lamp.placed = true; d.lamp.x = 345; d.lamp.y = 335; d.lampOn = true;
        } else {
          d.lamp.placed = false;
          d.lamp.x = damp(d.lamp.x, d.lamp.hx, 5.5, dt); d.lamp.y = damp(d.lamp.y, d.lamp.hy, 5.5, dt);
        }
      } else if (autoActive && d.lamp.on && !d.lamp.placed && Math.hypot(d.lamp.x - 345, d.lamp.y - 335) < 75) {
        d.lamp.placed = true; d.lamp.x = 345; d.lamp.y = 335; d.lampOn = true; LabAudio.playGlassClick();
      }
      if (d.lamp.on && d.lamp.placed) {
        d.t += dt;
        for (let i = 0; i < 4; i++) if (d.t > 0.65 * (i + 1)) d.dropped[i] = true;
        if (d.dropped[3] && !d.run.done) {
          d.run.done = true;
          helpers.unlock('vl8_b28_29_tn1', 'Nhiệt dẫn dọc theo thanh đồng: các đinh rơi lần lượt 1 → 2 → 3 → 4!');
        }
      }
    } else if (lid === 'vl8_b28_29' && expId === 'tn2') {
      if (d.flask.y > 235 && Math.abs(d.flask.x - 285) < 75) {
        d.bath = 'hot'; d.tested.hot = true;
      } else if (d.flask.y > 235 && Math.abs(d.flask.x - 715) < 75) {
        d.bath = 'cold'; d.tested.cold = true;
      }
      const target = d.bath === 'hot' ? 0.88 : (d.bath === 'cold' ? 0.16 : 0.45);
      d.level = damp(d.level, target, 3.5, dt);
      if (d.tested.hot && d.tested.cold && !d.run.done) {
        d.run.done = true;
        helpers.unlock('vl8_b28_29_tn2', 'Chất lỏng nở ra khi nóng lên (mực dâng) và co lại khi lạnh đi!');
      }
      if (dragTarget !== 'vl8_b28_flask' && !autoActive) {
        const tx = d.bath === 'hot' ? 285 : (d.bath === 'cold' ? 715 : d.flask.hx);
        const ty = d.bath === 'room' ? d.flask.hy : 300;
        d.flask.x = damp(d.flask.x, tx, 5.0, dt); d.flask.y = damp(d.flask.y, ty, 5.0, dt);
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'vl8_b13_14') {
      const onScale = d.block.state === 'scale' || (dragTarget === 'vl8_b13_block' && Math.hypot(d.block.x - 240, d.block.y - 335) < 70);
      drawDigitalScale(ctx, { x: 240, y: 382, grams: onScale ? 270.0 : 0.0, tared: true, label: 'Cân điện tử' }, isDark);
      drawOverflowCan(ctx, { x: 560, y: 342, w: 100, h: 145, level: d.block.state === 'can' ? 0.82 : 0.70, dripping: d.block.state === 'can' && d.vLevel < 0.95, isDark, label: 'Bình tràn' }, isDark);
      drawGraduatedCylinder(ctx, { x: 715, y: 342, w: 50, h: 165, ml: d.vLevel * 100, maxMl: 150, label: 'Ống đong (cm³)' }, isDark);

      // Aluminum block
      ctx.save();
      ctx.translate(d.block.x, d.block.y);
      ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6;
      roundRect(ctx, -24, -24, 48, 48, 6, true, true);
      ctx.fillStyle = '#0f172a'; ctx.font = `800 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Nhôm', 0, 4);
      ctx.restore();

      drawReadoutPill(ctx, 500, 140, d.run.done ? 'D = m / V = 270 / 100 = 2,70 g/cm³ ✓' : (d.mDone ? 'm = 270,0 g · Kéo khối nhôm thả vào bình tràn' : 'Kéo khối nhôm đặt lên cân điện tử'), d.run.done ? 'success' : 'normal', isDark, 310);
    } else if (lid === 'vl8_b15') {
      const sink = d.mode === 'flat' ? 14 : (d.mode === 'stack' ? 30 : (d.mode === 'stand' ? 48 : 0));
      // Flour tray
      ctx.save();
      ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
      roundRect(ctx, 350, 305, 300, 76, 10, true, true);
      ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Khay bột mịn', 500, 398);
      ctx.restore();

      drawRuler(ctx, { x: 695, y: 382, lengthPx: 140, cmMax: 10, vertical: true, zeroPx: 12, activeCm: sink / 6 }, isDark);

      if (d.block1.onTray) {
        ctx.save();
        ctx.fillStyle = '#475569'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.6;
        if (d.mode === 'stand') {
          roundRect(ctx, 481, 175 + sink, 38, 130, 6, true, true);
        } else {
          roundRect(ctx, 435, 267 + sink, 130, 38, 6, true, true);
          if (d.block2.onTray) roundRect(ctx, 435, 227 + sink, 130, 38, 6, true, true);
        }
        ctx.restore();
      }
      if (!d.block1.onTray) {
        ctx.save(); ctx.translate(d.block1.x, d.block1.y);
        ctx.fillStyle = '#475569'; roundRect(ctx, -55, -18, 110, 36, 6, true, false);
        ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('Khối 1', 0, 4);
        ctx.restore();
      }
      if (!d.block2.onTray) {
        ctx.save(); ctx.translate(d.block2.x, d.block2.y);
        ctx.fillStyle = '#64748b'; roundRect(ctx, -55, -18, 110, 36, 6, true, false);
        ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('Khối 2', 0, 4);
        ctx.restore();
      }
      const lbl = d.mode === 'flat' ? 'Độ lún nhỏ (p = 1×) · Kéo khối 2 chồng lên' : (d.mode === 'stack' ? 'Độ lún vừa (p = 2×) · Chạm khối sắt để dựng đứng' : (d.mode === 'stand' ? 'Độ lún sâu nhất (p ≈ 3,7×) ✓' : 'Kéo khối sắt 1 đặt lên khay bột'));
      drawReadoutPill(ctx, 500, 135, lbl, d.run.done ? 'success' : 'normal', isDark, 320);
    } else if (lid === 'vl8_b16') {
      // Liquid pressure cylinder + 3 rubber membranes
      ctx.save();
      ctx.fillStyle = `rgba(56,189,248,${0.12 + d.level * 0.45})`;
      const waterH = Math.max(12, d.level * 175);
      ctx.fillRect(330, 365 - waterH, 180, waterH);
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155'; ctx.lineWidth = 3;
      ctx.strokeRect(330, 180, 180, 185);
      [220, 275, 330].forEach((y, i) => {
        const bulge = 2 + d.level * (i + 1) * 11;
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath(); ctx.ellipse(512, y, bulge, 15, 0, -Math.PI / 2, Math.PI / 2); ctx.fill();
      });
      ctx.restore();

      if (d.pitcher.pouring) {
        drawPouringStream(ctx, d.pitcher.x - 40, d.pitcher.y - 25, 420, 355 - d.level * 165, 'rgba(125,211,252,0.78)', 4.5, nowMs);
      }
      drawGlassBeaker(ctx, {
        x: d.pitcher.x, y: d.pitcher.y, w: 92, h: 112,
        ml: Math.max(0, 240 * (1 - d.level * 0.8)), maxMl: 250,
        angle: d.pitcher.angle,
        label: 'Cốc nước'
      }, isDark);
      drawReadoutPill(ctx, 480, 128, d.run.done ? 'Càng xuống sâu, màng cao su càng phồng mạnh ✓' : 'Kéo cốc nước lên trên bình trụ để rót nước', d.run.done ? 'success' : 'normal', isDark, 320);
    } else if (lid === 'vl8_b17') {
      drawRetortStand(ctx, { x: 165, y: 428, h: 356, armY: 72, clampX: 355, clampType: 'jaw' }, isDark);
      drawOverflowCan(ctx, { x: 355, y: 376, w: 96, h: 118, level: d.submerged ? 0.82 : 0.72, dripping: d.submerged && d.cup.ml < 48, isDark, label: 'Bình tràn' }, isDark);
      const curN = !d.block.hung ? 0 : (d.submerged ? 1.0 : 1.5);
      drawSpringScale(ctx, { x: 355, y: d.scaleY, newtons: curN, maxN: 3, label: 'Lực kế', pillPos: 'left', pillDx: -6, pillDy: 0 }, isDark);

      if (d.block.hung) {
        const by = d.scaleY + 91 + (curN / 3) * 22;
        ctx.save();
        ctx.fillStyle = '#64748b'; roundRect(ctx, 335, by, 40, 40, 6, true, false);
        ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('Vật', 355, by + 24);
        ctx.restore();
      } else {
        ctx.save(); ctx.translate(d.block.x, d.block.y);
        ctx.fillStyle = '#64748b'; roundRect(ctx, -20, -20, 40, 40, 6, true, false);
        ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('Vật', 0, 4);
        ctx.restore();
      }

      drawGlassBeaker(ctx, { x: d.cup.x, y: d.cup.y, w: 66, h: 82, ml: d.cup.ml, maxMl: 100, label: 'Nước tràn' }, isDark);
      drawDigitalScale(ctx, { x: 725, y: 382, grams: d.cup.onScale ? Number(d.cup.ml.toFixed(1)) : 0.0, tared: true, label: 'Cân nước tràn' }, isDark);

      const msgs = [
        'Bước 1: Kéo vật treo lên móc lực kế đo P₁',
        'P₁ = 1,50 N · Bước 2: Kéo lực kế hạ vật vào bình tràn',
        'P₁ = 1,50 N · P₂ = 1,00 N · Bước 3: Kéo cốc nước tràn lên cân',
        'Fₐ = P₁ − P₂ = 0,50 N = P nước tràn ✓'
      ];
      drawReadoutPill(ctx, 625, 118, msgs[d.step], d.step === 3 ? 'success' : 'normal', isDark, 330);
    } else if (lid === 'vl8_b18_19') {
      drawRetortStand(ctx, { x: 500, y: 428, h: 170, armY: 268, clampX: 500, clampType: 'jaw' }, isDark);
      const wp = this._b18WeightPos(d);

      ctx.save();
      ctx.translate(500, 268);
      ctx.rotate(wp.tilt);
      ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 1.5;
      roundRect(ctx, -260, -8, 520, 16, 6, true, true);
      // Notch markings 1..6 left & right
      ctx.font = `700 10px ${FONT}`; ctx.textAlign = 'center';
      for (let k = 1; k <= 6; k++) {
        ctx.fillStyle = k === d.snappedPos ? '#10b981' : '#0f172a';
        ctx.beginPath(); ctx.arc(k * 40, 0, k === d.snappedPos ? 5 : 3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(-k * 40, 0, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
        ctx.fillText(String(k), k * 40, -14);
        ctx.fillText(String(k), -k * 40, -14);
      }
      // Left 2 N weight fixed at notch 2 (-80 px)
      ctx.fillStyle = '#0369a1'; roundRect(ctx, -104, 14, 48, 44, 6, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 12px ${FONT}`; ctx.fillText('2 N', -80, 40);
      // Right 1 N draggable weight
      ctx.fillStyle = d.snappedPos === 4 ? '#10b981' : '#f43f5e';
      roundRect(ctx, d.localX - 24, 14, 48, 36, 6, true, false);
      ctx.fillStyle = '#fff'; ctx.fillText('1 N', d.localX, 36);
      ctx.restore();

      const notchStr = d.snappedPos !== null ? `vạch ${d.snappedPos}` : `${(d.localX / 40).toFixed(1)}`;
      drawReadoutPill(ctx, 500, 145, d.snappedPos === 4 ? 'Vạch 4 ✓ · CÂN BẰNG: 2 N × 2 = 1 N × 4' : `Kéo quả 1 N trên đòn phải (đang ở ${notchStr}, cần vạch 4)`, d.snappedPos === 4 ? 'success' : 'normal', isDark, 330);
    } else if (lid === 'vl8_b20') {
      drawRetortStand(ctx, { x: 755, y: 428, h: 250, armY: 185, clampX: 700, clampType: 'jaw' }, isDark);
      // Suspended plastic rod
      ctx.save();
      ctx.translate(700, 185);
      ctx.rotate(d.repelAngle);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 75); ctx.stroke();
      ctx.fillStyle = '#a855f7'; roundRect(ctx, -55, 75, 110, 18, 8, true, false);
      ctx.restore();

      // Paper scraps on bench
      ctx.fillStyle = '#facc15';
      for (let i = 0; i < 6; i++) {
        const y = d.tested ? 310 + (i % 2) * 8 : 395;
        roundRect(ctx, 360 + i * 24, y, 16, 10, 3, true, false);
      }

      // Draggable plastic rod
      ctx.save();
      ctx.translate(d.rod.x, d.rod.y);
      ctx.fillStyle = d.rubbed ? '#a855f7' : '#38bdf8';
      roundRect(ctx, -110, -12, 220, 24, 10, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.rubbed ? 'Đũa nhiễm điện (−)' : 'Đũa nhựa', 0, 4);
      ctx.restore();

      // Draggable wool cloth
      ctx.save();
      ctx.translate(d.wool.x, d.wool.y);
      ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.6;
      roundRect(ctx, -45, -28, 90, 56, 12, true, true);
      ctx.fillStyle = '#78350f'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Mảnh len', 0, 4);
      ctx.restore();

      drawReadoutPill(ctx, 480, 130, d.run.done ? 'Nhiễm điện hút giấy & đẩy đũa cùng dấu ✓' : (d.rubbed ? 'Đũa đã nhiễm điện! Kéo gần giấy vụn & đũa treo' : 'Kéo mảnh len chà qua lại lên đũa nhựa'), d.run.done ? 'success' : 'normal', isDark, 330);
    } else if (lid === 'vl8_b27') {
      drawGlassBeaker(ctx, { x: 430, y: 325, w: 135, h: 145, ml: 185, maxMl: 250, steam: d.dtC > 3.5, nowMs, label: 'Nhiệt lượng kế' }, isDark);
      drawLabThermometer(ctx, 466, 232, 25 + d.dtC, isDark);
      // Draggable glass stirring rod
      ctx.save();
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#64748b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(d.stir.x, d.stir.y - 52); ctx.lineTo(d.stir.x, d.stir.y + 68); ctx.stroke();
      ctx.restore();

      drawPhysSwitch(ctx, 215, 385, d.heating, d.heating ? 'Đang cấp 12 V' : 'Đóng K (12 V)', isDark);
      drawJoulemeter(ctx, { x: 720, y: 285, joules: d.q, volts: d.heating ? 12.0 : 0, active: d.heating }, isDark);
      drawReadoutPill(ctx, 500, 458, d.run.done ? 'Đo hoàn tất: Δt = +9,0 °C → Q = 7560 J ✓' : `Δt = +${d.dtC.toFixed(1)} °C  ·  Q = ${d.q} J`, d.run.done ? 'success' : 'normal', isDark, 300);
    } else if (lid === 'vl8_b28_29') {
      if (expId === 'tn1') {
        drawRetortStand(ctx, { x: 245, y: 428, h: 245, armY: 225, clampX: 280, clampType: 'jaw' }, isDark);
        ctx.save();
        ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 1.5;
        roundRect(ctx, 280, 217, 455, 16, 6, true, true);
        for (let i = 0; i < 4; i++) {
          const nx = 420 + i * 95;
          ctx.fillStyle = '#fef3c7'; ctx.fillRect(nx - 2, 233, 12, 5);
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(nx, d.dropped[i] ? 375 : 237, 7, 34);
        }
        ctx.restore();
        drawSpiritLamp(ctx, { x: d.lamp.x, y: d.lamp.y, on: d.lamp.on }, isDark, nowMs);
        drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 1.0, 0, 0, nowMs);
        drawReadoutPill(ctx, 500, 130, d.run.done ? 'Nhiệt truyền dọc thanh đồng: đinh rơi 1 → 4 ✓' : (!d.lamp.on ? 'Bật lửa châm bấc đèn cồn' : (!d.lamp.placed ? 'Kéo đèn cồn đặt dưới đầu trái thanh đồng' : 'Quan sát 4 đinh sắt rơi lần lượt...')), d.run.done ? 'success' : 'normal', isDark, 330);
      } else {
        const inHot = d.flask.y > 210 && Math.abs(d.flask.x - 285) < 85;
        const inCold = d.flask.y > 210 && Math.abs(d.flask.x - 715) < 85;
        drawGlassBeaker(ctx, { x: 285, y: 345, w: 145, h: 130, ml: 190, maxMl: 250, liquidColor: 'rgba(251,146,60,0.52)', liquidDeep: 'rgba(234,88,12,0.38)', temp: inHot ? undefined : 75, steam: true, nowMs, label: 'Nước nóng (75°C)' }, isDark);
        drawGlassBeaker(ctx, { x: 715, y: 345, w: 145, h: 130, ml: 190, maxMl: 250, liquidColor: 'rgba(125,211,252,0.56)', liquidDeep: 'rgba(56,189,248,0.40)', iceCubes: 3, temp: inCold ? undefined : 5, label: 'Nước đá (5°C)' }, isDark);
        // Draggable capillary flask
        ctx.save();
        ctx.translate(d.flask.x, d.flask.y);
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath(); ctx.arc(0, 42, 30, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(-7, -75 + (1 - d.level) * 90, 14, 105 - (1 - d.level) * 90);
        ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155'; ctx.lineWidth = 2.2;
        ctx.strokeRect(-9, -85, 18, 102);
        ctx.beginPath(); ctx.arc(0, 42, 31, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
        drawReadoutPill(ctx, 500, 128, d.run.done ? 'Nóng nở ra (mực dâng), lạnh co lại (mực tụt) ✓' : 'Kéo bình nước màu nhúng vào cốc nóng & cốc lạnh', d.run.done ? 'success' : 'normal', isDark, 330);
      }
    }
  }
};
