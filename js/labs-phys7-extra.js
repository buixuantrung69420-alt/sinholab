/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 7 (Mở rộng theo docs/TONG_HOP_KHTN_6_9_KNTT.md)
   Chuẩn đồ họa draw-props.js · Kéo–thả trực tiếp & tự động căn vạch:
   - vl7_b9, vl7_b12, vl7_b13 (snap 10/15/20 cm + kéo bật), vl7_b14, vl7_b15,
     vl7_b16 (kéo góc trên thước đo độ + snap 20/30/40/45/60°),
     vl7_b17 (bật lửa châm nến A + kéo nến B snap 14.0 cm + màn chắn), k7_b20
   ========================================================================== */

const LabPhys7Extra = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'vl7_b9'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'vl7_b9') {
      this.s.vl7_b9_tn1 = { runs: [], ball: { x: 190, y: 212 }, moving: false, curT: 0, run: { done: false } };
    }
    if (!only || only === 'vl7_b12') {
      this.s.vl7_b12_tn1 = {
        mallet: { x: 155, y: 265, hx: 155, hy: 265 },
        jar: { x: 685, y: 170, hx: 685, hy: 170 },
        ringT: 0,
        submerged: false,
        run: { fork: false, water: false }
      };
    }
    if (!only || only === 'vl7_b13') {
      this.s.vl7_b13_tn1 = {
        len: 210, // 110 (10cm), 160 (15cm), 210 (20cm)
        snappedLen: 210,
        pluckDy: 0,
        amp: 0,
        vibT: 0,
        initialLen: 210,
        changedLen: false,
        run: { loud: false, pitch: false }
      };
    }
    if (!only || only === 'vl7_b14') {
      this.s.vl7_b14_tn1 = {
        panel: null,
        panels: [
          { id: 'smooth', label: 'Gỗ nhẵn', x: 260, y: 408, hx: 260, hy: 408, col: '#d97706', db: 84 },
          { id: 'rough', label: 'Gỗ sần sùi', x: 500, y: 408, hx: 500, hy: 408, col: '#92400e', db: 62 },
          { id: 'foam', label: 'Xốp mềm', x: 740, y: 408, hx: 740, hy: 408, col: '#0369a1', db: 34 }
        ],
        tested: { smooth: false, rough: false, foam: false },
        run: { done: false }
      };
    }
    if (!only || only === 'vl7_b15') {
      this.s.vl7_b15_tn1 = {
        lampOn: false,
        block: { x: 480, y: 412, hx: 480, hy: 412, placed: false },
        blockIn: false,
        run: { solar: false, shadow: false }
      };
    }
    if (!only || only === 'vl7_b16') {
      this.s.vl7_b16_tn1 = {
        angle: 30,
        snappedDeg: 30,
        tested: { 20: false, 40: false, 60: false },
        run: { done: false }
      };
    }
    if (!only || only === 'vl7_b17') {
      this.s.vl7_b17_tn1 = {
        lighter: { x: 185, y: 385, hx: 185, hy: 385, on: false, spark: 0 },
        candleALit: false,
        candleB: { x: 720, y: 315 }, // 5..24 cm => x = 550..740 (mirror at 500, 10 px/cm)
        snapped: false,
        screen: { x: 840, y: 315, hx: 840, hy: 315, placed: false },
        screenOn: false,
        mgDone: false,
        run: { lit: false, aligned: false, screen: false }
      };
    }
    if (!only || only === 'k7_b20') {
      this.s.k7_b20_tn1 = { switchOn: false, boost: false, clipsUp: 0, run: { attracted: false, boosted: false } };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  _b16EmitPos(angleDeg) {
    const cx = 500, cy = 325, r = 165;
    const rad = (angleDeg * Math.PI) / 180;
    return { x: cx - Math.sin(rad) * r, y: cy - Math.cos(rad) * r };
  },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    const r = d.run;
    if (lid === 'vl7_b9') return [
      { label: 'Thả bi lăn qua 2 cổng quang điện lần 1', done: d.runs.length >= 1 },
      { label: 'Thả bi lăn qua 2 cổng quang điện lần 2', done: d.runs.length >= 2 },
      { label: 'Thả bi lăn qua 2 cổng quang điện lần 3', done: d.runs.length >= 3 }
    ];
    if (lid === 'vl7_b12') return [
      { label: 'Kéo dùi cao su gõ âm thoa tạo sóng âm', done: r.fork },
      { label: 'Kéo hộp đồng hồ nhúng vào chậu nước kiểm chứng truyền âm', done: r.water }
    ];
    if (lid === 'vl7_b13') return [
      { label: 'Kéo dọc / bật đầu thước thép khảo sát biên độ & độ to (dB)', done: r.loud },
      { label: 'Kéo ngang đổi chiều dài thước (10 / 15 / 20 cm) khảo sát tần số (Hz)', done: r.pitch }
    ];
    if (lid === 'vl7_b14') return [
      { label: 'Kéo tấm gỗ nhẵn lên khe phản xạ đo âm phản xạ', done: d.tested.smooth },
      { label: 'Kéo tấm gỗ sần sùi lên khe phản xạ so sánh', done: d.tested.rough },
      { label: 'Kéo tấm xốp mềm lên khe phản xạ kiểm chứng cách âm', done: d.tested.foam }
    ];
    if (lid === 'vl7_b15') return [
      { label: 'Chạm bật đèn chiếu pin mặt trời làm lệch điện kế', done: r.solar },
      { label: 'Kéo vật cản sáng đặt lên băng quang học tạo vùng tối', done: r.shadow }
    ];
    if (lid === 'vl7_b16') return [
      { label: 'Kéo đèn tia tới tới góc i = 20° (i′ = 20°)', done: d.tested[20] },
      { label: 'Kéo đèn tia tới tới góc i = 40° (i′ = 40°)', done: d.tested[40] },
      { label: 'Kéo đèn tia tới tới góc i = 60° (i′ = 60°)', done: d.tested[60] }
    ];
    if (lid === 'vl7_b17') return [
      { label: 'Bật lửa và châm nến A phía trước gương phẳng', done: r.lit },
      { label: 'Kéo nến B dọc thước tới vạch d′ = 14,0 cm trùng ảnh ảo', done: r.aligned },
      { label: 'Kéo màn chắn ra sau gương kiểm tra ảnh ảo không hứng được', done: r.screen }
    ];
    if (lid === 'k7_b20') return [
      { label: 'Đóng công tắc K để nam châm điện hút kẹp giấy', done: r.attracted },
      { label: 'Chạm tăng số pin / vòng dây thấy lực hút mạnh hơn', done: r.boosted }
    ];
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    const r = d.run;
    if (lid === 'vl7_b9') {
      if (r.done) return { text: 'Hoàn thành! Tốc độ trung bình được tính bằng v = s / t̄.', from: null, to: null };
      if (d.moving) return { text: 'Viên bi đang lăn qua 2 cổng quang điện, chờ ghi thời gian...', from: null, to: null };
      return { text: `Chạm viên bi hoặc nút "Thả viên bi" (${d.runs.length}/3 lần đo).`, from: { x: d.ball.x, y: d.ball.y }, to: { x: 790, y: 318 } };
    }
    if (lid === 'vl7_b12') {
      if (r.fork && r.water) return { text: 'Hoàn thành! Sóng âm truyền qua chất rắn, lỏng và khí.', from: null, to: null };
      if (!r.fork) return { text: 'Kéo dùi cao su gõ vào nhánh âm thoa để phát sóng âm.', from: { x: d.mallet.x, y: d.mallet.y }, to: { x: 280, y: 235 } };
      return { text: 'Kéo hộp đồng hồ nhúng xuống chậu nước để kiểm chứng âm truyền qua chất lỏng.', from: { x: d.jar.x, y: d.jar.y }, to: { x: 685, y: 325 } };
    }
    if (lid === 'vl7_b13') {
      if (r.loud && r.pitch) return { text: 'Hoàn thành! Biên độ ↔ độ to (dB); Tần số ↔ độ cao (Hz).', from: null, to: null };
      const tipX = 355 + d.len;
      if (!r.loud) return { text: 'Kéo dọc đầu thước thép xuống rồi thả (hoặc chạm bật) để đo độ to.', from: { x: tipX, y: 256 }, to: { x: tipX, y: 300 } };
      const targetLen = d.len > 150 ? 110 : 210;
      return { text: `Kéo ngang đầu thước tới vạch ${targetLen === 110 ? '10 cm' : '20 cm'} rồi bật để đổi tần số.`, from: { x: tipX, y: 256 }, to: { x: 355 + targetLen, y: 256 } };
    }
    if (lid === 'vl7_b14') {
      if (r.done) return { text: 'Hoàn thành! Vật mềm xốp hấp thụ âm tốt, vật cứng nhẵn phản xạ tốt.', from: null, to: null };
      const nextP = d.panels.find(pn => !d.tested[pn.id]);
      if (nextP) return { text: `Kéo tấm "${nextP.label}" đặt vào khe phản xạ ở giữa.`, from: { x: nextP.x, y: nextP.y }, to: { x: 500, y: 235 } };
      return { text: 'Hoàn thành! Vật mềm xốp hấp thụ âm tốt.', from: null, to: null };
    }
    if (lid === 'vl7_b15') {
      if (r.solar && r.shadow) return { text: 'Hoàn thành! Ánh sáng mang năng lượng và truyền thẳng.', from: null, to: null };
      if (!d.lampOn) return { text: 'Chạm công tắc trên đèn pin để chiếu sáng vào pin mặt trời.', from: { x: 205, y: 278 }, to: null };
      return { text: 'Kéo vật cản sáng đặt lên băng quang học để tạo vùng tối trên màn.', from: { x: d.block.x, y: d.block.y }, to: { x: 480, y: 278 } };
    }
    if (lid === 'vl7_b16') {
      if (r.done) return { text: 'Hoàn thành! Định luật phản xạ ánh sáng: i′ = i.', from: null, to: null };
      const cur = this._b16EmitPos(d.angle);
      const targetDeg = !d.tested[20] ? 20 : (!d.tested[40] ? 40 : 60);
      const dest = this._b16EmitPos(targetDeg);
      return { text: `Kéo đèn tia tới dọc thước đo độ tới góc i = ${targetDeg}° (i′ = i).`, from: cur, to: dest };
    }
    if (lid === 'vl7_b17') {
      if (!r.lit) {
        if (!d.lighter.on) return { text: 'Chạm bật lửa để đánh lửa trước khi châm nến A.', from: { x: d.lighter.x, y: d.lighter.y }, to: null };
        return { text: 'Kéo bật lửa đang cháy tới tim nến A để thắp sáng nến A.', from: { x: d.lighter.x, y: d.lighter.y }, to: { x: 360, y: 256 } };
      }
      if (!r.aligned) return { text: 'Kéo nến B chưa đốt tới vạch 14,0 cm trùng ảnh ảo (d′ = d).', from: { x: d.candleB.x, y: d.candleB.y }, to: { x: 640, y: 315 } };
      if (!r.screen) return { text: 'Kéo màn chắn đặt ra sau gương kiểm tra ảnh ảo không hứng được.', from: { x: d.screen.x, y: d.screen.y }, to: { x: 685, y: 315 } };
      return { text: 'Hoàn thành! Ảnh qua gương phẳng là ảnh ảo, d′ = d.', from: null, to: null };
    }
    if (lid === 'k7_b20') {
      if (r.attracted && r.boosted) return { text: 'Hoàn thành! Lực từ tăng khi tăng I hoặc số vòng dây.', from: null, to: null };
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để cấp điện cho nam châm điện.', from: { x: 650, y: 405 }, to: null };
      return { text: 'Chạm vào bộ nguồn pin để tăng số pin & vòng dây cuộn cảm.', from: { x: 350, y: 405 }, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl7_b9') {
      if (helpers.hitBox(p.x, p.y, 500, 425, 220 * pad, 50 * pad) || helpers.hitBox(p.x, p.y, d.ball.x, d.ball.y, 70 * pad, 70 * pad)) {
        if (!d.moving) { d.moving = true; d.ball.x = 190; d.curT = 0; LabAudio.playGlassClick(); }
        return { consumed: true };
      }
    }
    if (lid === 'vl7_b12') {
      if (helpers.hitBox(p.x, p.y, d.mallet.x, d.mallet.y, 90 * pad, 95 * pad)) {
        return { target: 'vl7_b12_mallet', obj: d.mallet };
      }
      if (helpers.hitBox(p.x, p.y, d.jar.x, d.jar.y, 110 * pad, 95 * pad)) {
        return { target: 'vl7_b12_jar', obj: d.jar };
      }
    }
    if (lid === 'vl7_b13') {
      const tipX = 355 + d.len, tipY = 256 + d.pluckDy;
      if (helpers.hitBox(p.x, p.y, tipX, tipY, 95 * pad, 95 * pad) || helpers.hitBox(p.x, p.y, 460, 256, 230 * pad, 65 * pad)) {
        return { target: 'vl7_b13_ruler', obj: { x: tipX, y: tipY } };
      }
    }
    if (lid === 'vl7_b14') {
      for (const pn of d.panels) {
        if (helpers.hitBox(p.x, p.y, pn.x, pn.y, 150 * pad, 85 * pad)) {
          return { target: `vl7_b14_${pn.id}`, obj: pn };
        }
      }
    }
    if (lid === 'vl7_b15') {
      if (helpers.hitBox(p.x, p.y, 205, 278, 115 * pad, 90 * pad)) {
        d.lampOn = !d.lampOn;
        if (d.lampOn) {
          d.run.solar = true;
          if (d.blockIn) d.run.shadow = true;
        }
        LabAudio.playGlassClick();
        if (d.run.solar && d.run.shadow) helpers.unlock('vl7_b15_tn1', 'Ánh sáng mang năng lượng và truyền thẳng tạo vùng tối sau vật cản!');
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.block.x, d.block.y, 90 * pad, 120 * pad)) {
        return { target: 'vl7_b15_block', obj: d.block };
      }
    }
    if (lid === 'vl7_b16') {
      const emit = this._b16EmitPos(d.angle);
      if (helpers.hitBox(p.x, p.y, emit.x, emit.y, 115 * pad, 115 * pad) || (p.y < 325 && helpers.hitCircle(p.x, p.y, 500, 325, 205 * pad))) {
        return { target: 'vl7_b16_lamp', obj: { x: emit.x, y: emit.y } };
      }
    }
    if (lid === 'vl7_b17') {
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y, 85 * pad, 120 * pad)) {
        return { target: 'vl7_b17_lighter', obj: d.lighter };
      }
      if (helpers.hitBox(p.x, p.y, d.candleB.x, d.candleB.y, 90 * pad, 140 * pad)) {
        return { target: 'vl7_candleB', obj: d.candleB };
      }
      if (helpers.hitBox(p.x, p.y, d.screen.x, d.screen.y, 95 * pad, 165 * pad)) {
        return { target: 'vl7_b17_screen', obj: d.screen };
      }
    }
    if (lid === 'k7_b20') {
      if (helpers.hitBox(p.x, p.y, 650, 405, 120 * pad, 85 * pad)) {
        d.switchOn = !d.switchOn;
        if (d.switchOn) { d.run.attracted = true; if (d.boost) d.run.boosted = true; }
        LabAudio.playGlassClick();
      } else if (helpers.hitBox(p.x, p.y, 350, 405, 140 * pad, 85 * pad)) {
        d.boost = !d.boost;
        if (d.boost && d.switchOn) d.run.boosted = true;
        LabAudio.playMetalClink();
      } else return null;
      if (d.run.attracted && d.run.boosted) helpers.unlock('k7_b20_tn1', 'Nam châm điện hút mạnh hơn khi tăng số vòng dây hoặc dòng điện!');
      return { consumed: true };
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'vl7_b12_mallet') {
      const d = this.s.vl7_b12_tn1;
      d.mallet.x = nx; d.mallet.y = ny;
    } else if (target === 'vl7_b12_jar') {
      const d = this.s.vl7_b12_tn1;
      d.jar.x = nx; d.jar.y = ny;
    } else if (target === 'vl7_b13_ruler') {
      const d = this.s.vl7_b13_tn1;
      const rawLen = Math.max(95, Math.min(225, nx - 355));
      const notches = [110, 160, 210];
      let snap = null;
      for (const n of notches) {
        if (Math.abs(rawLen - n) <= 16) { snap = n; break; }
      }
      const prevSnap = d.snappedLen;
      d.len = rawLen;
      d.snappedLen = snap;
      if (snap !== null && snap !== prevSnap) {
        LabAudio.playGlassClick();
        if (snap !== d.initialLen) d.changedLen = true;
      }
      d.pluckDy = Math.max(-44, Math.min(44, ny - 256));
    } else if (target && target.startsWith('vl7_b14_')) {
      const id = target.slice('vl7_b14_'.length);
      const pn = this.s.vl7_b14_tn1.panels.find(p => p.id === id);
      if (pn) { pn.x = nx; pn.y = ny; }
    } else if (target === 'vl7_b15_block') {
      const d = this.s.vl7_b15_tn1;
      d.block.x = Math.max(330, Math.min(640, nx));
      d.block.y = ny;
    } else if (target === 'vl7_b16_lamp') {
      const d = this.s.vl7_b16_tn1;
      const dx = 500 - nx;
      const dy = Math.max(12, 325 - ny);
      const rawDeg = Math.max(5, Math.min(80, (Math.atan2(dx, dy) * 180) / Math.PI));
      const notches = [20, 30, 40, 45, 60];
      const candidates = notches.filter(n => Math.abs(rawDeg - n) <= 2.2);
      let snap = null;
      if (candidates.length > 0) {
        snap = candidates.reduce((a, b) => Math.abs(rawDeg - a) <= Math.abs(rawDeg - b) ? a : b);
      }
      const prevSnap = d.snappedDeg;
      d.angle = rawDeg;
      d.snappedDeg = snap;
      if (snap !== null && snap !== prevSnap) LabAudio.playGlassClick();
    } else if (target === 'vl7_b17_lighter') {
      const d = this.s.vl7_b17_tn1;
      d.lighter.x = nx; d.lighter.y = ny;
    } else if (target === 'vl7_candleB') {
      const d = this.s.vl7_b17_tn1;
      const clamped = Math.max(550, Math.min(740, nx));
      const prevSnap = d.snapped;
      d.candleB.x = clamped;
      d.snapped = Math.abs(clamped - 640) <= 12;
      if (d.snapped && !prevSnap) LabAudio.playGlassClick();
    } else if (target === 'vl7_b17_screen') {
      const d = this.s.vl7_b17_tn1;
      d.screen.x = Math.max(560, Math.min(860, nx));
      d.screen.y = ny;
    }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'vl7_b13_ruler') {
      const d = this.s.vl7_b13_tn1;
      if (d.snappedLen !== null) d.len = d.snappedLen;
      const pluckStrength = !moved ? 0.95 : Math.min(1, Math.abs(d.pluckDy) / 36);
      d.pluckDy = 0;
      if (pluckStrength >= 0.35 || !moved) {
        d.amp = Math.max(0.6, pluckStrength);
        d.vibT = 1.8;
        d.run.loud = true;
        LabAudio.playMetalClink();
        if (d.changedLen) d.run.pitch = true;
        if (d.run.loud && d.run.pitch) {
          helpers.unlock('vl7_b13_tn1', 'Biên độ lớn → âm to (dB); Tần số lớn → âm bổng (Hz)!');
        }
      }
    } else if (target === 'vl7_b16_lamp') {
      const d = this.s.vl7_b16_tn1;
      if (d.snappedDeg !== null) d.angle = d.snappedDeg;
    } else if (target === 'vl7_candleB') {
      const d = this.s.vl7_b17_tn1;
      if (d.snapped) d.candleB.x = 640;
    } else if (target === 'vl7_b17_lighter' && !moved) {
      const d = this.s.vl7_b17_tn1;
      d.lighter.on = !d.lighter.on;
      if (d.lighter.on) { d.lighter.spark = 1.0; LabAudio.playIgnite(); }
      else LabAudio.playGlassClick();
    }
  },

  onHover(expId, p, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl7_b9') {
      if (helpers.hitBox(p.x, p.y, d.ball.x, d.ball.y, 65, 65) || helpers.hitBox(p.x, p.y, 500, 425, 210, 46)) {
        return { text: 'Thả viên bi lăn qua 2 cổng quang điện', x: 500, y: 385, grab: true };
      }
    }
    if (lid === 'vl7_b12') {
      if (helpers.hitBox(p.x, p.y, d.mallet.x, d.mallet.y, 85, 90)) return { text: 'Dùi cao su (Kéo gõ vào âm thoa)', x: d.mallet.x, y: d.mallet.y - 54, grab: true };
      if (helpers.hitBox(p.x, p.y, d.jar.x, d.jar.y, 105, 90)) return { text: 'Hộp đồng hồ báo thức (Kéo nhúng vào chậu nước)', x: d.jar.x, y: d.jar.y - 54, grab: true };
    }
    if (lid === 'vl7_b13') {
      const tipX = 355 + d.len;
      if (helpers.hitBox(p.x, p.y, tipX, 256, 90, 90) || helpers.hitBox(p.x, p.y, 460, 256, 220, 60)) {
        return { text: 'Thước thép (Kéo ngang đổi 10/15/20 cm · Kéo dọc hoặc chạm để bật)', x: tipX, y: 210, grab: true };
      }
    }
    if (lid === 'vl7_b14') {
      for (const pn of d.panels) {
        if (helpers.hitBox(p.x, p.y, pn.x, pn.y, 145, 78)) {
          return { text: `Tấm ${pn.label} (Kéo vào khe phản xạ)`, x: pn.x, y: pn.y - 46, grab: true };
        }
      }
    }
    if (lid === 'vl7_b15') {
      if (helpers.hitBox(p.x, p.y, 205, 278, 110, 82)) return { text: d.lampOn ? 'Đèn chiếu (Chạm tắt)' : 'Đèn chiếu (Chạm bật)', x: 205, y: 222, grab: true };
      if (helpers.hitBox(p.x, p.y, d.block.x, d.block.y, 85, 115)) return { text: 'Vật cản sáng (Kéo lên băng quang học)', x: d.block.x, y: d.block.y - 62, grab: true };
    }
    if (lid === 'vl7_b16') {
      const emit = this._b16EmitPos(d.angle);
      if (helpers.hitBox(p.x, p.y, emit.x, emit.y, 105, 105)) {
        return { text: 'Đèn tia tới (Kéo dọc thước đo độ: 20°, 40°, 60°)', x: emit.x, y: emit.y - 34, grab: true };
      }
    }
    if (lid === 'vl7_b17') {
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y, 80, 110)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm nến A)' : 'Bật lửa (Chạm đánh lửa)', x: d.lighter.x, y: d.lighter.y - 64, grab: true };
      if (helpers.hitBox(p.x, p.y, d.candleB.x, d.candleB.y, 85, 130)) return { text: 'Nến B chưa đốt (Kéo dọc thước tới 14,0 cm)', x: d.candleB.x, y: d.candleB.y - 72, grab: true };
      if (helpers.hitBox(p.x, p.y, d.screen.x, d.screen.y, 85, 155)) return { text: 'Màn chắn (Kéo ra sau gương kiểm tra)', x: d.screen.x, y: d.screen.y - 82, grab: true };
    }
    if (lid === 'k7_b20') {
      if (helpers.hitBox(p.x, p.y, 650, 405, 110, 80)) return { text: d.switchOn ? 'Công tắc K (Chạm mở)' : 'Công tắc K (Chạm đóng)', x: 650, y: 355, grab: true };
      if (helpers.hitBox(p.x, p.y, 350, 405, 130, 80)) return { text: 'Chạm tăng số pin & vòng dây cuộn cảm', x: 350, y: 355, grab: true };
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'vl7_b9' && !d.moving && d.runs.length < 3) {
      d.moving = true; d.ball.x = 190; d.curT = 0; LabAudio.playGlassClick();
    } else if (lid === 'vl7_b12') {
      if (!d.run.fork) {
        d.mallet.x = damp(d.mallet.x, 280, 5.5, dt); d.mallet.y = damp(d.mallet.y, 235, 5.5, dt);
      } else if (!d.run.water) {
        d.jar.x = damp(d.jar.x, 685, 5.0, dt); d.jar.y = damp(d.jar.y, 325, 5.0, dt);
      }
    } else if (lid === 'vl7_b13') {
      if (!d.run.loud) {
        d.amp = 1; d.vibT = 1.6; d.run.loud = true; LabAudio.playMetalClink();
      } else if (!d.run.pitch && ad.t > 0.8) {
        d.len = damp(d.len, 110, 5.0, dt);
        if (Math.abs(d.len - 110) < 4) {
          d.len = 110; d.snappedLen = 110; d.changedLen = true;
          d.amp = 0.85; d.vibT = 1.6; d.run.pitch = true; LabAudio.playMetalClink();
          helpers.unlock('vl7_b13_tn1', 'Biên độ lớn → âm to (dB); Tần số lớn → âm bổng (Hz)!');
          helpers.stopAutoDemo();
        }
      }
    } else if (lid === 'vl7_b14') {
      const nextP = d.panels.find(pn => !d.tested[pn.id]);
      if (nextP) {
        nextP.x = damp(nextP.x, 500, 5.2, dt); nextP.y = damp(nextP.y, 235, 5.2, dt);
      }
    } else if (lid === 'vl7_b15') {
      if (!d.lampOn) { d.lampOn = true; d.run.solar = true; LabAudio.playGlassClick(); }
      else if (!d.blockIn) {
        d.block.x = damp(d.block.x, 480, 5.2, dt); d.block.y = damp(d.block.y, 278, 5.2, dt);
      }
    } else if (lid === 'vl7_b16') {
      const target = !d.tested[20] ? 20 : (!d.tested[40] ? 40 : 60);
      d.angle = damp(d.angle, target, 4.5, dt);
      if (Math.abs(d.angle - target) < 1.2) {
        d.angle = target; d.snappedDeg = target;
      }
    } else if (lid === 'vl7_b17') {
      if (!d.candleALit) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playIgnite(); return; }
        d.lighter.x = damp(d.lighter.x, 360, 5.2, dt); d.lighter.y = damp(d.lighter.y, 285, 5.2, dt);
      } else if (!d.run.aligned) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
        d.candleB.x = damp(d.candleB.x, 640, 4.8, dt);
      } else if (!d.run.screen) {
        d.screen.x = damp(d.screen.x, 685, 5.2, dt); d.screen.y = damp(d.screen.y, 315, 5.2, dt);
      }
    } else if (lid === 'k7_b20') {
      if (!d.switchOn) { d.switchOn = true; d.run.attracted = true; LabAudio.playGlassClick(); }
      else if (!d.boost && ad.t > 0.8) {
        d.boost = true; d.run.boosted = true; LabAudio.playMetalClink();
        helpers.unlock('k7_b20_tn1', 'Nam châm điện hút mạnh hơn khi tăng số vòng dây hoặc dòng điện!');
        helpers.stopAutoDemo();
      }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'vl7_b9' && d.moving) {
      d.curT += dt;
      d.ball.x += dt * 360;
      if (d.ball.x >= 790) {
        d.moving = false;
        d.ball.x = 190;
        const measured = +(1.18 + Math.random() * 0.06).toFixed(2);
        d.runs.push(measured);
        if (d.runs.length >= 3 && !d.run.done) {
          d.run.done = true;
          helpers.unlock('vl7_b9_tn1', 'Đo tốc độ thành công bằng cổng quang điện: v = s / t̄!');
        }
      }
    } else if (lid === 'vl7_b12') {
      if (d.ringT > 0) d.ringT = Math.max(0, d.ringT - dt);
      if (Math.hypot(d.mallet.x - 280, d.mallet.y - 235) < 55 && d.ringT < 1.2) {
        d.ringT = 2.2; d.run.fork = true; LabAudio.playMetalClink();
        if (d.run.fork && d.run.water) helpers.unlock('vl7_b12_tn1', 'Âm thanh truyền tốt qua chất rắn, lỏng và khí (không truyền trong chân không)!');
      }
      if (dragTarget !== 'vl7_b12_mallet' && !autoActive) {
        d.mallet.x = damp(d.mallet.x, d.mallet.hx, 5.5, dt); d.mallet.y = damp(d.mallet.y, d.mallet.hy, 5.5, dt);
      }
      if (dragTarget !== 'vl7_b12_jar' && Math.hypot(d.jar.x - 685, d.jar.y - 325) < 75) {
        d.submerged = true; d.jar.x = 685; d.jar.y = 325;
        if (!d.run.water) {
          d.run.water = true; LabAudio.playDrop();
          if (d.run.fork && d.run.water) helpers.unlock('vl7_b12_tn1', 'Âm thanh truyền tốt qua chất rắn, lỏng và khí (không truyền trong chân không)!');
        }
      } else if (dragTarget !== 'vl7_b12_jar' && !autoActive) {
        d.submerged = false;
        d.jar.x = damp(d.jar.x, d.jar.hx, 5.5, dt); d.jar.y = damp(d.jar.y, d.jar.hy, 5.5, dt);
      } else if (dragTarget === 'vl7_b12_jar') {
        d.submerged = Math.hypot(d.jar.x - 685, d.jar.y - 325) < 75;
      }
    } else if (lid === 'vl7_b13') {
      if (d.vibT > 0) d.vibT = Math.max(0, d.vibT - dt);
    } else if (lid === 'vl7_b14') {
      for (const pn of d.panels) {
        if (d.panel !== pn.id && Math.hypot(pn.x - 500, pn.y - 235) < 72) {
          if (d.panel) {
            const prev = d.panels.find(p => p.id === d.panel);
            if (prev) { prev.x = prev.hx; prev.y = prev.hy; }
          }
          d.panel = pn.id;
          d.tested[pn.id] = true;
          pn.x = 500; pn.y = 235;
          LabAudio.playGlassClick();
          if (d.tested.smooth && d.tested.rough && d.tested.foam && !d.run.done) {
            d.run.done = true;
            helpers.unlock('vl7_b14_tn1', 'Gỗ nhẵn phản xạ âm tốt; xốp mềm hấp thụ âm tốt (cách âm)!');
          }
        } else if (d.panel !== pn.id && dragTarget !== `vl7_b14_${pn.id}` && !autoActive) {
          pn.x = damp(pn.x, pn.hx, 6, dt); pn.y = damp(pn.y, pn.hy, 6, dt);
        }
      }
    } else if (lid === 'vl7_b15') {
      const onBench = Math.abs(d.block.y - 278) < 58 && d.block.x >= 320 && d.block.x <= 650;
      if (onBench) {
        if (!d.blockIn) LabAudio.playGlassClick();
        d.blockIn = true;
        if (dragTarget !== 'vl7_b15_block') d.block.y = damp(d.block.y, 278, 12, dt);
        if (d.lampOn && !d.run.shadow) {
          d.run.shadow = true;
          helpers.unlock('vl7_b15_tn1', 'Ánh sáng mang năng lượng và truyền thẳng tạo vùng tối sau vật cản!');
        }
      } else {
        d.blockIn = false;
        if (dragTarget !== 'vl7_b15_block' && !autoActive) {
          d.block.x = damp(d.block.x, d.block.hx, 6, dt); d.block.y = damp(d.block.y, d.block.hy, 6, dt);
        }
      }
    } else if (lid === 'vl7_b16') {
      if (d.snappedDeg !== null && (d.snappedDeg === 20 || d.snappedDeg === 40 || d.snappedDeg === 60)) {
        if (!d.tested[d.snappedDeg]) {
          d.tested[d.snappedDeg] = true;
          if (d.tested[20] && d.tested[40] && d.tested[60] && !d.run.done) {
            d.run.done = true;
            helpers.unlock('vl7_b16_tn1', 'Kiểm chứng định luật phản xạ ánh sáng: i′ = i tại mọi góc tới!');
          }
        }
      }
    } else if (lid === 'vl7_b17') {
      if (d.lighter.spark > 0) d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lighter.on && !d.candleALit && Math.hypot(d.lighter.x - 360, d.lighter.y - 285) < 55) {
        d.candleALit = true; d.run.lit = true;
        if (autoActive) d.lighter.on = false;
        LabAudio.playIgnite();
        helpers.showToast('Đã châm nến A! Kéo nến B dọc thước tới 14,0 cm trùng ảnh ảo.', 'info');
      }
      if (dragTarget !== 'vl7_b17_lighter' && !autoActive) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      if (d.candleALit && Math.abs(d.candleB.x - 640) <= 12 && dragTarget !== 'vl7_candleB') {
        d.candleB.x = damp(d.candleB.x, 640, 14, dt);
        d.snapped = true;
        if (!d.run.aligned) {
          d.run.aligned = true;
          if (d.screenOn) {
            d.run.screen = true;
            helpers.unlock('vl7_b17_tn1', 'Ảnh qua gương phẳng là ảnh ảo, cao bằng vật và d′ = d!');
          } else {
            helpers.showToast('Nến B đã trùng khít ảnh ảo (14,0 cm)! Kéo màn chắn ra sau gương kiểm tra.', 'info');
          }
          if (!autoActive && helpers.minigameEnabled && !LabMinigame.active && !d.mgDone) {
            d.mgDone = true;
            helpers.cancelDrag();
            LabMinigame.open({
              mode: 'optics_closeup',
              title: 'Đặt nến B trùng khít ảnh ảo A′',
              subtitle: 'Chạm nút khi vạch trượt vào vùng xanh để chốt d′ = d = 14,0 cm',
              actionLabel: 'CHỐT VỊ TRÍ',
              hitText: 'Chuẩn xác! d′ = d = 14,0 cm!',
              needed: 1,
              speed: 0.88,
              zoneWidth: 0.30,
              onDismiss: () => { d.mgDone = true; },
              onComplete: () => { d.mgDone = true; }
            });
          }
        }
      }
      if (dragTarget !== 'vl7_b17_screen' && Math.hypot(d.screen.x - 685, d.screen.y - 315) < 62) {
        d.screenOn = true; d.screen.placed = true; d.screen.x = 685; d.screen.y = 315;
        if (d.run.lit && d.run.aligned && !d.run.screen) {
          d.run.screen = true; LabAudio.playGlassClick();
          helpers.unlock('vl7_b17_tn1', 'Ảnh qua gương phẳng là ảnh ảo, cao bằng vật và d′ = d!');
        }
      } else if (dragTarget !== 'vl7_b17_screen' && !autoActive) {
        d.screenOn = false; d.screen.placed = false;
        d.screen.x = damp(d.screen.x, d.screen.hx, 5.5, dt); d.screen.y = damp(d.screen.y, d.screen.hy, 5.5, dt);
      } else if (dragTarget === 'vl7_b17_screen') {
        d.screenOn = Math.hypot(d.screen.x - 685, d.screen.y - 315) < 62;
      }
    } else if (lid === 'k7_b20') {
      const targetClips = d.switchOn ? (d.boost ? 6 : 3) : 0;
      d.clipsUp = damp(d.clipsUp, targetClips, 8, dt);
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'vl7_b9') {
      // Inclined ramp + support stand + 2 photogates + digital timer
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#64748b';
      roundRect(ctx, 165, 226, 26, 170, 5, true, false);
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(170, 220); ctx.lineTo(820, 325); ctx.stroke();
      [300, 710].forEach((gx, i) => {
        ctx.fillStyle = '#0369a1'; roundRect(ctx, gx - 8, 195 + i * 70, 16, 62, 4, true, false);
        ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(`Cổng ${i + 1}`, gx, 185 + i * 70);
      });
      const by = 212 + ((d.ball.x - 170) / 650) * 105;
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(d.ball.x, by, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.arc(d.ball.x - 4, by - 4, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      const avg = d.runs.length ? (0.6 / (d.runs.reduce((a, b) => a + b, 0) / d.runs.length)).toFixed(2) : '—';
      drawReadoutPill(ctx, 500, 368, `s = 0,60 m · Đo ${d.runs.length}/3 lần · v̄ = ${avg} m/s`, d.run.done ? 'success' : 'normal', isDark, 300);
      ctx.fillStyle = '#0369a1'; roundRect(ctx, 390, 400, 220, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 14px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('Thả viên bi', 500, 429);
    } else if (lid === 'vl7_b12') {
      // Resonance box + tuning fork
      const vib = d.ringT > 0 ? Math.sin(nowMs * 0.06) * 5 : 0;
      ctx.save();
      ctx.fillStyle = isDark ? '#78350f' : '#d97706';
      roundRect(ctx, 220, 320, 120, 52, 8, true, false);
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(260 + vib, 210); ctx.lineTo(260, 320); ctx.lineTo(300, 320); ctx.lineTo(300 - vib, 210); ctx.stroke();
      if (d.ringT > 0) {
        ctx.strokeStyle = `rgba(56,189,248,${Math.min(1, d.ringT)})`; ctx.lineWidth = 2.4;
        for (let r = 1; r <= 3; r++) { ctx.beginPath(); ctx.arc(280, 240, 38 + r * 24 + ((nowMs * 0.06) % 24), 0, Math.PI * 2); ctx.stroke(); }
      }
      // Draggable rubber mallet
      ctx.translate(d.mallet.x, d.mallet.y);
      ctx.strokeStyle = '#a16207'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(0, 36); ctx.lineTo(0, -14); ctx.stroke();
      ctx.fillStyle = '#1e293b'; roundRect(ctx, -18, -28, 36, 20, 8, true, false);
      ctx.restore();

      // Water tank + draggable waterproof jar
      drawGlassBeaker(ctx, { x: 685, y: 318, w: 215, h: 145, ml: 195, maxMl: 250, liquidColor: 'rgba(125,211,252,0.48)', liquidDeep: 'rgba(56,189,248,0.34)', label: 'Chậu nước' }, isDark);
      ctx.save();
      ctx.translate(d.jar.x, d.jar.y);
      ctx.fillStyle = isDark ? 'rgba(226,232,240,0.16)' : 'rgba(255,255,255,0.72)';
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 2;
      roundRect(ctx, -46, -34, 92, 68, 12, true, true);
      ctx.fillStyle = '#f59e0b'; roundRect(ctx, -32, -20, 64, 40, 8, true, false);
      ctx.fillStyle = '#0f172a'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Đồng hồ', 0, 4);
      if (d.submerged) {
        ctx.strokeStyle = 'rgba(56,189,248,0.65)'; ctx.lineWidth = 2;
        const rp = (nowMs * 0.04) % 28;
        ctx.beginPath(); ctx.arc(0, 0, 48 + rp, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
      drawReadoutPill(ctx, 455, 112, d.run.fork && d.run.water ? 'Âm truyền qua rắn, lỏng và khí ✓' : 'Kéo dùi gõ âm thoa · Kéo hộp đồng hồ vào nước', d.run.fork && d.run.water ? 'success' : 'normal', isDark, 310);
    } else if (lid === 'vl7_b13') {
      // Desk clamp + ruler with 10 / 15 / 20 cm snap notches
      ctx.save();
      ctx.fillStyle = isDark ? '#475569' : '#64748b';
      roundRect(ctx, 195, 252, 165, 110, 10, true, false);
      ctx.fillStyle = '#334155'; roundRect(ctx, 336, 240, 22, 34, 4, true, false);

      // Extension snap notches rail (10, 15, 20 cm)
      [{ len: 110, lbl: '10 cm' }, { len: 160, lbl: '15 cm' }, { len: 210, lbl: '20 cm' }].forEach(n => {
        const nx = 355 + n.len;
        const active = d.snappedLen === n.len;
        ctx.fillStyle = active ? '#10b981' : '#f59e0b';
        ctx.beginPath(); ctx.arc(nx, 232, active ? 5.5 : 3.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = isDark ? '#cbd5e1' : '#334155'; ctx.font = `700 10.5px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(n.lbl, nx, 220);
      });

      const freq = d.len < 135 ? 0.095 : (d.len < 185 ? 0.06 : 0.032);
      const sway = d.vibT > 0 ? Math.sin(nowMs * freq) * (24 * d.amp) : d.pluckDy;
      ctx.strokeStyle = d.snappedLen !== null ? '#10b981' : '#38bdf8'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(355, 256);
      ctx.quadraticCurveTo(355 + d.len * 0.5, 256 + sway * 0.45, 355 + d.len, 256 + sway);
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.arc(355 + d.len, 256 + sway, 9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      const hz = Math.round(46200 / d.len);
      const cmVal = Math.round((d.len - 10) / 10);
      drawReadoutPill(ctx, 500, 160, `Chiều dài ${cmVal} cm · Tần số ~${hz} Hz · ${d.vibT > 0 ? (d.amp > 0.7 ? 'Âm TO (biên độ lớn)' : 'Âm vừa') : 'Kéo dọc đầu thước để bật'}`, d.run.loud && d.run.pitch ? 'success' : 'normal', isDark, 350);
    } else if (lid === 'vl7_b14') {
      const cur = d.panel ? d.panels.find(p => p.id === d.panel) : null;
      // Reflector slot frame
      ctx.save();
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]);
      roundRect(ctx, 425, 172, 150, 126, 12, false, true);
      ctx.setLineDash([]);
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      if (!cur) ctx.fillText('Khe đặt tấm phản xạ', 500, 240);
      ctx.restore();

      // Draggable panels
      for (const pn of d.panels) {
        ctx.save();
        ctx.translate(pn.x, pn.y);
        drawContactShadow(ctx, 0, 32, 65, 7, dragTarget === `vl7_b14_${pn.id}`);
        ctx.fillStyle = pn.col;
        ctx.strokeStyle = d.tested[pn.id] ? '#10b981' : (isDark ? 'rgba(255,255,255,0.4)' : 'rgba(15,23,42,0.3)');
        ctx.lineWidth = 2.2;
        roundRect(ctx, -68, -28, 136, 56, 10, true, true);
        ctx.fillStyle = '#ffffff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(pn.label + (d.tested[pn.id] ? ' ✓' : ''), 0, 5);
        ctx.restore();
      }
      drawReadoutPill(ctx, 500, 132, cur ? `${cur.label}: Âm phản xạ ${cur.db} dB` : 'Kéo từng tấm vật liệu đặt vào khe phản xạ', d.run.done ? 'success' : 'normal', isDark, 290);
    } else if (lid === 'vl7_b15') {
      drawOpticalBench(ctx, { x: 140, y: 375, width: 720, cmMin: 0, cmMax: 35 }, isDark);
      // Ray lamp + switch
      ctx.save();
      ctx.fillStyle = d.lampOn ? '#facc15' : '#64748b';
      roundRect(ctx, 160, 248, 90, 60, 12, true, false);
      ctx.fillStyle = d.lampOn ? '#059669' : '#0369a1';
      roundRect(ctx, 174, 266, 62, 24, 6, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `800 10px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.lampOn ? 'ĐÈN BẬT' : 'BẬT ĐÈN', 205, 282);
      if (d.lampOn) {
        const endX = 760;
        ctx.fillStyle = 'rgba(250,204,21,0.28)';
        ctx.beginPath(); ctx.moveTo(250, 260); ctx.lineTo(endX, 185); ctx.lineTo(endX, 368); ctx.lineTo(250, 296); ctx.closePath(); ctx.fill();
        if (d.blockIn) {
          const t = (d.block.x - 250) / (endX - 250);
          const halfH = 44 / Math.max(0.2, t);
          ctx.fillStyle = 'rgba(15,23,42,0.78)';
          ctx.fillRect(746, Math.max(185, 278 - halfH), 20, Math.min(180, halfH * 2));
        }
      }
      // Solar cell + screen
      ctx.fillStyle = '#1e3a8a'; roundRect(ctx, 748, 185, 24, 180, 6, true, false);
      ctx.restore();
      drawPhysMeter(ctx, 845, 278, 'mA', d.lampOn ? (d.blockIn ? '40 mA' : '120 mA') : '0 mA', '#f59e0b', isDark);

      // Draggable opaque obstacle
      ctx.save();
      ctx.translate(d.block.x, d.block.y);
      ctx.fillStyle = '#334155'; ctx.strokeStyle = d.blockIn ? '#10b981' : '#94a3b8'; ctx.lineWidth = 2;
      roundRect(ctx, -15, -48, 30, 96, 6, true, true);
      ctx.fillStyle = '#fff'; ctx.font = `700 10px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Vật cản', 0, 4);
      ctx.restore();

      drawReadoutPill(ctx, 500, 140, d.lampOn ? (d.blockIn ? 'Tạo vùng tối trên màn chắn · Pin giảm dòng ✓' : 'Ánh sáng chiếu thẳng vào pin mặt trời (120 mA)') : 'Chạm bật đèn chiếu sáng trên băng quang học', d.run.solar && d.run.shadow ? 'success' : 'normal', isDark, 330);
    } else if (lid === 'vl7_b16') {
      const cx = 500, cy = 325, r = 165;
      drawProtractorDial(ctx, {
        cx, cy, r,
        startDeg: -90, endDeg: 90, stepDeg: 5,
        normalAxis: 'vertical',
        notchesDeg: [-60, -45, -40, -30, -20],
        activeDeg: -d.angle,
        snappedDeg: d.snappedDeg !== null ? d.snappedDeg : null
      }, isDark);

      // Flat silvered mirror
      ctx.save();
      ctx.strokeStyle = isDark ? '#e2e8f0' : '#334155'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(300, cy); ctx.lineTo(700, cy); ctx.stroke();
      ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8'; ctx.lineWidth = 1.5;
      for (let mx = 310; mx < 700; mx += 14) {
        ctx.beginPath(); ctx.moveTo(mx, cy + 2); ctx.lineTo(mx - 8, cy + 12); ctx.stroke();
      }

      // Incident & reflected rays
      const rad = (d.angle * Math.PI) / 180;
      const sx = cx - Math.sin(rad) * r, sy = cy - Math.cos(rad) * r;
      const rx = cx + Math.sin(rad) * r, ry = cy - Math.cos(rad) * r;
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(cx, cy); ctx.stroke();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(rx, ry); ctx.stroke();

      // Draggable incident ray lamp handle
      ctx.fillStyle = d.snappedDeg !== null ? '#10b981' : '#f59e0b';
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(sx, sy, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (d.snappedDeg !== null) {
        ctx.strokeStyle = 'rgba(16,185,129,0.55)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(sx, sy, 21, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      const iTxt = Number.isInteger(d.angle) ? `${d.angle}°` : `${d.angle.toFixed(1)}°`;
      drawReadoutPill(ctx, 500, 414, `Góc tới i = ${iTxt}  |  Góc phản xạ i′ = ${iTxt}  ${d.snappedDeg !== null ? '· i = i′ ✓' : ''}`, d.snappedDeg !== null ? 'success' : 'normal', isDark, 300);
      drawReadoutPill(ctx, 500, 452, `Các mốc đã đo: 20° ${d.tested[20] ? '✓' : '·'}  |  40° ${d.tested[40] ? '✓' : '·'}  |  60° ${d.tested[60] ? '✓' : '·'}`, d.run.done ? 'success' : 'normal', isDark, 310);
    } else if (lid === 'vl7_b17') {
      // Plane glass mirror at x=500
      ctx.save();
      ctx.fillStyle = 'rgba(186,230,253,0.38)'; ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 3;
      ctx.fillRect(496, 165, 8, 200); ctx.strokeRect(496, 165, 8, 200);
      ctx.restore();

      // Ruler along right side (mirror x=500 = 0 cm, 10 px/cm)
      drawRuler(ctx, {
        x: 485, y: 394, lengthPx: 270, cmMax: 24, zeroPx: 15,
        snapCm: d.snapped ? 14 : null,
        activeCm: Number(((d.candleB.x - 500) / 10).toFixed(1))
      }, isDark);

      // Candle A (left, d = 14.0 cm)
      drawCandle(ctx, { x: 360, y: 318, h: 90, lit: d.candleALit }, isDark, nowMs);
      ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Nến A (d = 14 cm)', 360, 384);

      // Virtual image A' behind mirror at x=640 when Candle A is lit
      if (d.candleALit) {
        ctx.save();
        ctx.globalAlpha = 0.42;
        drawCandle(ctx, { x: 640, y: 318, h: 90, lit: true }, isDark, nowMs);
        ctx.restore();
      }

      // Draggable unlit Candle B
      drawCandle(ctx, { x: d.candleB.x, y: d.candleB.y, h: 90, lit: false }, isDark, nowMs);
      if (d.snapped) {
        ctx.save();
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.4; ctx.setLineDash([5, 4]);
        roundRect(ctx, 622, 240, 36, 130, 8, false, true);
        ctx.restore();
      }

      // Draggable white screen
      ctx.save();
      ctx.translate(d.screen.x, d.screen.y);
      drawContactShadow(ctx, 0, 58, 22, 6, dragTarget === 'vl7_b17_screen');
      ctx.fillStyle = isDark ? '#e2e8f0' : '#f8fafc';
      ctx.strokeStyle = d.screenOn ? '#10b981' : '#64748b'; ctx.lineWidth = 2.4;
      roundRect(ctx, -10, -70, 20, 125, 4, true, true);
      ctx.fillStyle = '#475569'; roundRect(ctx, -20, 50, 40, 10, 3, true, false);
      ctx.fillStyle = txt; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Màn chắn', 0, -78);
      ctx.restore();

      drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 1.0, 0, 0, nowMs);

      const dPrime = ((d.candleB.x - 500) / 10).toFixed(1).replace('.', ',');
      drawReadoutPill(ctx, 500, 126, `d = 14,0 cm  ·  d′ = ${dPrime} cm  ${d.snapped ? '· Trùng ảnh ảo ✓' : ''}${d.screenOn ? ' · Màn: Không hứng được!' : ''}`, d.run.screen ? 'success' : (d.snapped ? 'success' : 'normal'), isDark, 330);
    } else if (lid === 'k7_b20') {
      // Electromagnet circuit with switch K and battery/coil toggle
      ctx.save();
      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(240, 405); ctx.lineTo(240, 225); ctx.lineTo(482, 225);
      ctx.moveTo(518, 225); ctx.lineTo(760, 225); ctx.lineTo(760, 405); ctx.lineTo(678, 405);
      ctx.moveTo(622, 405); ctx.lineTo(395, 405); ctx.moveTo(310, 405); ctx.lineTo(240, 405);
      ctx.stroke();

      ctx.fillStyle = '#64748b'; roundRect(ctx, 482, 160, 36, 150, 8, true, false);
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = d.boost ? 6 : 3.5;
      for (let i = 0; i < (d.boost ? 8 : 5); i++) {
        const y = 175 + i * (d.boost ? 15 : 22);
        ctx.beginPath(); ctx.moveTo(472, y); ctx.lineTo(528, y + 8); ctx.stroke();
      }
      const nClips = Math.round(d.clipsUp);
      for (let i = 0; i < 6; i++) {
        const up = i < nClips;
        ctx.fillStyle = '#94a3b8';
        roundRect(ctx, 445 + (i % 3) * 44, up ? 318 + Math.floor(i / 3) * 16 : 368, 22, 10, 4, true, false);
      }
      ctx.restore();

      drawPhysBattery(ctx, 352, 405, d.boost ? '2 Pin (6V)' : '1 Pin (3V)', isDark);
      drawPhysSwitch(ctx, 650, 405, d.switchOn, null, isDark);
      drawReadoutPill(ctx, 500, 128, d.switchOn ? `Hút ${nClips} ghim giấy (${d.boost ? 'Tăng pin & vòng dây ✓' : 'Chạm nguồn pin để tăng lực hút'})` : 'Chạm đóng công tắc K để thử nam châm điện', d.run.attracted && d.run.boosted ? 'success' : 'normal', isDark, 330);
    }
  }
};
