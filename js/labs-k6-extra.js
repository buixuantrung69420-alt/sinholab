/* ==========================================================================
   AR LAB — KHTN 6 (Mở rộng theo docs/TONG_HOP_KHTN_6_9_KNTT.md)
   6 bài · 11 thí nghiệm:
   - k6_b3      (tn1, tn2): Kính lúp & Kính hiển vi quang học
   - k6_b8      (tn1, tn2): Nóng chảy paraffin & Đun sôi nước 100 °C
   - k6_b11_kk  (tn1, tn2): Hơi nước trong không khí & % thể tích Oxygen
   - k6_b12     (tn1, tn2): Dẫn nhiệt & Dẫn điện của vật liệu
   - k6_b13     (tn1):      Tính chất đá vôi CaCO₃
   - k6_b15     (tn1, tn2): Phương pháp lọc & Phương pháp chiết
   ========================================================================== */

const LabK6Extra = {
  s: {},

  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'k6_b3'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'k6_b3') {
      this.s.k6_b3_tn1 = {
        lens: { x: 250, y: 295, hx: 250, hy: 295 },
        leaf: { x: 540, y: 345 },
        inspected: false,
        dwell: 0,
        run: { moved: false, inspected: false }
      };
      this.s.k6_b3_tn2 = {
        focus: 18, // 0..100, sharp at 68..82
        fine: 20,  // 0..100, sharp at 62..78
        lampOn: false,
        dwell: 0,
        run: { lamp: false, sharp: false }
      };
    }
    if (!only || only === 'k6_b8') {
      this.s.k6_b8_tn1 = {
        lamp: { x: 500, y: 405, on: false },
        temp: 25,
        melted: 0, // 0..1
        solidified: false,
        run: { melted: false, cooled: false }
      };
      this.s.k6_b8_tn2 = {
        lamp: { x: 500, y: 405, on: false },
        temp: 25,
        boiledT: 0,
        run: { boiling: false, plateau: false }
      };
    }
    if (!only || only === 'k6_b11_kk') {
      this.s.k6_b11_kk_tn1 = {
        ice: { x: 760, y: 365, hx: 760, hy: 365, inTube: false },
        mist: 0,
        run: { added: false, mist: false }
      };
      this.s.k6_b11_kk_tn2 = {
        candleOn: false,
        jar: { x: 770, y: 290, hx: 770, hy: 290, placed: false },
        o2: 1.0,
        waterRise: 0, // 0..1 -> 20% mark
        run: { lit: false, covered: false, done: false }
      };
    }
    if (!only || only === 'k6_b12') {
      this.s.k6_b12_tn1 = {
        dipped: false,
        heat: { metal: 26, plastic: 26, wood: 26, ceramic: 26 },
        t: 0,
        run: { dipped: false, compared: false }
      };
      this.s.k6_b12_tn2 = {
        selected: null,
        tested: { metal: false, plastic: false, wood: false, rubber: false },
        samples: [
          { id: 'metal', label: 'Đồng (Kim loại)', x: 200, y: 415, color: '#d97706', cond: true },
          { id: 'plastic', label: 'Nhựa', x: 380, y: 415, color: '#38bdf8', cond: false },
          { id: 'wood', label: 'Gỗ', x: 560, y: 415, color: '#a16207', cond: false },
          { id: 'rubber', label: 'Cao su', x: 740, y: 415, color: '#334155', cond: false }
        ],
        run: { metal: false, insul: false }
      };
    }
    if (!only || only === 'k6_b13') {
      this.s.k6_b13_tn1 = {
        nail: { x: 230, y: 365, hx: 230, hy: 365 },
        scratched: false,
        hcl: { x: 770, y: 345, hx: 770, hy: 345, angle: 0, squeezing: false },
        fizzT: 0,
        run: { scratched: false, fizzed: false }
      };
    }
    if (!only || only === 'k6_b15') {
      this.s.k6_b15_tn1 = {
        mud: { x: 215, y: 345, hx: 215, hy: 345, angle: 0, pouring: false, left: 1.0 },
        filtered: 0,
        run: { poured: false, done: false }
      };
      this.s.k6_b15_tn2 = {
        valveOpen: false,
        water: 1.0, // 0..1
        oil: 1.0,
        drained: false,
        warnedOil: false,
        run: { opened: false, separated: false }
      };
    }
  },

  _st(expId, lid) {
    return this.s[this._key(lid, expId)];
  },

  isCompleted(expId, unlocked, lessonIdOverride) {
    return !!unlocked[this._key(lessonIdOverride, expId)];
  },

  getChecklist(expId) {
    const lid = this._lid();
    const d = this._st(expId, lid);
    if (!d) return [];
    const r = d.run;
    if (lid === 'k6_b3' && expId === 'tn1') return [
      { label: 'Kéo kính lúp di chuyển lại trên mẫu lá cây', done: r.moved },
      { label: 'Quan sát rõ hệ gân lá phóng đại qua thấu kính', done: r.inspected }
    ];
    if (lid === 'k6_b3' && expId === 'tn2') return [
      { label: 'Bật đèn soi tiêu bản trên kính hiển vi', done: d.lampOn || r.sharp },
      { label: 'Chỉnh ốc sơ cấp (+) đưa ảnh vào vùng rõ', done: (Math.abs(d.focus - 75) <= 10) || r.sharp },
      { label: 'Chỉnh ốc vi cấp (+) lấy nét căng tế bào vảy hành', done: r.sharp }
    ];
    if (lid === 'k6_b8' && expId === 'tn1') return [
      { label: 'Bật đèn cồn đun nóng chảy sáp nến (paraffin) > 55 °C', done: r.melted },
      { label: 'Tắt đèn cồn để nguội quan sát sáp đông đặc lại', done: r.cooled }
    ];
    if (lid === 'k6_b8' && expId === 'tn2') return [
      { label: 'Đun nóng nước tới khi bắt đầu sôi sủi bọt', done: r.boiling },
      { label: 'Ghi nhận nhiệt độ nước giữ ổn định ở 100 °C', done: r.plateau }
    ];
    if (lid === 'k6_b11_kk' && expId === 'tn1') return [
      { label: 'Thả viên nước đá vào ống nghiệm A', done: r.added },
      { label: 'Quan sát hơi nước ngưng tụ bên ngoài thành ống A', done: r.mist }
    ];
    if (lid === 'k6_b11_kk' && expId === 'tn2') return [
      { label: 'Châm lửa đốt cây nến trong chậu nước', done: r.lit },
      { label: 'Úp ngược cốc thủy tinh có vạch chia lên cây nến', done: r.covered },
      { label: 'Nến tắt, mực nước dâng lên khoảng 1/5 (20%) thể tích cốc', done: r.done }
    ];
    if (lid === 'k6_b12' && expId === 'tn1') return [
      { label: 'Nhúng đồng thời 4 thìa (kim loại, nhựa, gỗ, sứ) vào nước nóng', done: r.dipped },
      { label: 'So sánh nhiệt độ đầu thìa (kim loại dẫn nhiệt nhanh nhất)', done: r.compared }
    ];
    if (lid === 'k6_b12' && expId === 'tn2') return [
      { label: 'Kẹp mẫu kim loại (đồng) vào mạch → đèn sáng', done: r.metal },
      { label: 'Thử thêm ít nhất 1 mẫu cách điện (nhựa/gỗ/cao su) → đèn tắt', done: r.insul }
    ];
    if (lid === 'k6_b13') return [
      { label: 'Dùng đinh sắt vạch thử độ cứng lên viên đá vôi CaCO₃', done: r.scratched },
      { label: 'Nhỏ giọt dung dịch HCl loãng thấy sủi bọt khí CO₂', done: r.fizzed }
    ];
    if (lid === 'k6_b15' && expId === 'tn1') return [
      { label: 'Rót hỗn hợp nước lẫn cát qua phễu có giấy lọc', done: r.poured },
      { label: 'Thu nước trong ở cốc dưới, giữ lại cát trên giấy lọc', done: r.done }
    ];
    if (lid === 'k6_b15' && expId === 'tn2') return [
      { label: 'Mở khóa phễu chiết cho lớp nước chảy xuống cốc hứng', done: r.opened },
      { label: 'Khóa lại đúng lúc tách riêng lớp nước và lớp dầu ăn', done: r.separated }
    ];
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid();
    const d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    const r = d.run;
    if (lid === 'k6_b3' && expId === 'tn1') {
      if (!r.inspected && Math.hypot(d.lens.x - d.leaf.x, d.lens.y - d.leaf.y) < 75) {
        return { text: 'Giữ yên kính lúp trên lá để quan sát rõ hệ gân lá...', from: null, to: null };
      }
      if (!r.inspected) return { text: 'Kéo kính lúp đặt lên trên chiếc lá để soi rõ các đường gân lá.', from: { x: d.lens.x, y: d.lens.y }, to: { x: d.leaf.x, y: d.leaf.y } };
      return { text: 'Hoàn thành! Kính lúp phóng đại rõ chi tiết gân lá (3×–20×).', from: null, to: null };
    }
    if (lid === 'k6_b3' && expId === 'tn2') {
      if (!d.lampOn && !r.sharp) return { text: 'Chạm nút Bật đèn soi tiêu bản trên kính hiển vi.', from: { x: 240, y: 405 }, to: null };
      if (Math.abs(d.focus - 75) > 10 && !r.sharp) return { text: 'Chạm chỉnh ốc sơ cấp (+) tới khi ảnh bắt đầu rõ.', from: { x: 750, y: 270 }, to: null };
      if (Math.abs(d.fine - 70) > 10 && !r.sharp) return { text: 'Chạm chỉnh ốc vi cấp (+) để lấy nét căng tế bào.', from: { x: 750, y: 340 }, to: null };
      if (!r.sharp) return { text: 'Đang ổn định ảnh nét căng tế bào biểu bì vảy hành...', from: null, to: null };
      return { text: 'Hoàn thành! Đã lấy nét rõ tiêu bản tế bào biểu bì vảy hành.', from: null, to: null };
    }
    if (lid === 'k6_b8' && expId === 'tn1') {
      if (!r.melted) return { text: d.lamp.on ? 'Đang đun nóng chảy sáp paraffin (> 55 °C)...' : 'Chạm vào đèn cồn để bật lửa đun nóng chảy sáp paraffin.', from: d.lamp.on ? null : { x: d.lamp.x, y: d.lamp.y - 10 }, to: null };
      if (!r.cooled) return { text: d.lamp.on ? 'Sáp đã chảy lỏng! Chạm tắt đèn cồn để xem sáp đông đặc lại.' : 'Đang để nguội cho sáp đông đặc lại...', from: d.lamp.on ? { x: d.lamp.x, y: d.lamp.y - 10 } : null, to: null };
      return { text: 'Hoàn thành! Nóng chảy (rắn → lỏng) và đông đặc (lỏng → rắn) đều là biến đổi vật lí.', from: null, to: null };
    }
    if (lid === 'k6_b8' && expId === 'tn2') {
      if (!d.lamp.on && !r.plateau) return { text: 'Chạm bật đèn cồn để đun sôi cốc nước.', from: { x: d.lamp.x, y: d.lamp.y - 10 }, to: null };
      if (!r.plateau) return { text: 'Quan sát nhiệt kế tăng tới 100 °C và giữ ổn định khi nước đang sôi.', from: null, to: null };
      return { text: 'Hoàn thành! Trong suốt quá trình sôi, nước giữ ổn định ở 100 °C.', from: null, to: null };
    }
    if (lid === 'k6_b11_kk' && expId === 'tn1') {
      if (!r.added) return { text: 'Kéo viên nước đá thả vào ống nghiệm A (bên trái).', from: { x: d.ice.x, y: d.ice.y }, to: { x: 380, y: 240 } };
      if (!r.mist) return { text: 'Quan sát thành ngoài ống nghiệm A xuất hiện các giọt nước ngưng tụ...', from: null, to: null };
      return { text: 'Hoàn thành! Chứng tỏ trong không khí có chứa hơi nước.', from: null, to: null };
    }
    if (lid === 'k6_b11_kk' && expId === 'tn2') {
      if (!r.lit) return { text: 'Chạm vào cây nến trong chậu nước để thắp lửa.', from: { x: 470, y: 345 }, to: null };
      if (!r.covered) return { text: 'Kéo cốc thủy tinh có vạch chia úp lên trên cây nến đang cháy.', from: { x: d.jar.x, y: d.jar.y }, to: { x: 470, y: 325 } };
      if (!r.done) return { text: 'Chờ nến tắt và quan sát mực nước dâng lên vạch 1/5 (20%)...', from: null, to: null };
      return { text: 'Hoàn thành! Oxygen chiếm khoảng 1/5 (~21%) thể tích không khí.', from: null, to: null };
    }
    if (lid === 'k6_b12' && expId === 'tn1') {
      if (!r.dipped) return { text: 'Chạm nút "Nhúng 4 thìa vào nước nóng" để bắt đầu thí nghiệm.', from: { x: 500, y: 425 }, to: null };
      if (!r.compared) return { text: 'Chờ vài giây để so sánh nhiệt độ đầu 4 thìa...', from: null, to: null };
      return { text: 'Hoàn thành! Kim loại dẫn nhiệt tốt nhất, nhựa/gỗ/sứ dẫn nhiệt kém.', from: null, to: null };
    }
    if (lid === 'k6_b12' && expId === 'tn2') {
      if (!r.metal) return { text: 'Chạm chọn mẫu Đồng (Kim loại) để kẹp vào mạch thử dẫn điện.', from: { x: 200, y: 415 }, to: null };
      if (!r.insul) return { text: 'Chạm chọn mẫu Nhựa, Gỗ hoặc Cao su để so sánh.', from: { x: 380, y: 415 }, to: null };
      return { text: 'Hoàn thành! Kim loại dẫn điện; nhựa, gỗ, cao su cách điện.', from: null, to: null };
    }
    if (lid === 'k6_b13') {
      if (!r.scratched) return { text: 'Kéo chiếc đinh sắt vạch lên bề mặt viên đá vôi CaCO₃.', from: { x: d.nail.x, y: d.nail.y }, to: { x: 500, y: 345 } };
      if (!r.fizzed) return { text: 'Kéo ống nhỏ giọt HCl loãng đưa lên viên đá vôi để nhỏ giọt.', from: { x: d.hcl.x, y: d.hcl.y }, to: { x: 500, y: 280 } };
      return { text: 'Hoàn thành! Đá vôi sủi bọt khí CO₂ khi tác dụng với dung dịch acid.', from: null, to: null };
    }
    if (lid === 'k6_b15' && expId === 'tn1') {
      if (!r.done && d.mud.pouring) return { text: 'Đang rót hỗn hợp qua giấy lọc, giữ yên để lọc hết nước trong...', from: null, to: null };
      if (!r.done) return { text: 'Kéo cốc nước lẫn cát lên miệng phễu giấy lọc để rót từ từ.', from: { x: d.mud.x, y: d.mud.y }, to: { x: 520, y: 185 } };
      return { text: 'Hoàn thành! Cát giữ lại trên giấy lọc, nước trong chảy xuống cốc hứng.', from: null, to: null };
    }
    if (lid === 'k6_b15' && expId === 'tn2') {
      if (!r.separated && d.oil <= 0.75) return { text: 'Dầu ăn đã chảy lẫn xuống cốc! Hãy bấm "Làm lại" và đóng khóa sớm hơn khi nước vừa chảy hết.', from: null, to: null };
      if (!r.opened) return { text: 'Chạm vào khóa phễu chiết để mở cho lớp nước chảy xuống cốc.', from: { x: 500, y: 305 }, to: null };
      if (!r.separated) return { text: d.water > 0.16 ? 'Đợi lớp nước chảy gần hết rồi chạm đóng khóa trước khi dầu chảy!' : 'Chạm đóng khóa phễu chiết ngay để giữ lớp dầu ở trên!', from: { x: 500, y: 305 }, to: null };
      return { text: 'Hoàn thành! Đã tách riêng dầu ăn (nổi trên) và nước (ở dưới).', from: null, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid();
    const d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'k6_b3' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.lens.x, d.lens.y, 130 * pad, 140 * pad)) return { target: 'k6b3_lens', obj: d.lens };
    } else if (lid === 'k6_b3' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 240, 405, 160 * pad, 56 * pad)) {
        d.lampOn = !d.lampOn; d.run.lamp = d.lampOn || d.run.lamp; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, 750, 270, 180 * pad, 54 * pad)) {
        d.focus = d.focus < 75 ? Math.min(75, d.focus + 20) : 25; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, 750, 340, 180 * pad, 54 * pad)) {
        d.fine = d.fine < 70 ? Math.min(70, d.fine + 18) : 25; LabAudio.playGlassClick(); return { consumed: true };
      }
    } else if (lid === 'k6_b8') {
      if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 110 * pad, 110 * pad)) {
        d.lamp.on = !d.lamp.on;
        if (d.lamp.on) LabAudio.playIgnite(); else LabAudio.playGlassClick();
        return { consumed: true };
      }
    } else if (lid === 'k6_b11_kk' && expId === 'tn1') {
      if (!d.ice.inTube && helpers.hitBox(p.x, p.y, d.ice.x, d.ice.y, 110 * pad, 100 * pad)) return { target: 'k6b11_ice', obj: d.ice };
    } else if (lid === 'k6_b11_kk' && expId === 'tn2') {
      if (!d.jar.placed && !d.candleOn && helpers.hitBox(p.x, p.y, 470, 345, 95 * pad, 115 * pad)) {
        d.candleOn = true; d.run.lit = true; LabAudio.playIgnite(); return { consumed: true };
      }
      if (!d.jar.placed && helpers.hitBox(p.x, p.y, d.jar.x, d.jar.y, 130 * pad, 180 * pad)) return { target: 'k6b11_jar', obj: d.jar };
    } else if (lid === 'k6_b12' && expId === 'tn1') {
      if (!d.dipped && helpers.hitBox(p.x, p.y, 500, 425, 280 * pad, 56 * pad)) {
        d.dipped = true; d.run.dipped = true; LabAudio.playGlassClick(); return { consumed: true };
      }
    } else if (lid === 'k6_b12' && expId === 'tn2') {
      for (const sm of d.samples) {
        if (helpers.hitBox(p.x, p.y, sm.x, sm.y, 150 * pad, 56 * pad)) {
          d.selected = sm.id;
          d.tested[sm.id] = true;
          if (sm.cond) d.run.metal = true; else d.run.insul = true;
          LabAudio.playMetalClink();
          if (d.run.metal && d.run.insul) helpers.unlock('k6_b12_tn2', 'Kim loại dẫn điện tốt; nhựa, gỗ, cao su là vật liệu cách điện!');
          return { consumed: true };
        }
      }
    } else if (lid === 'k6_b13') {
      if (helpers.hitBox(p.x, p.y, d.nail.x, d.nail.y, 130 * pad, 70 * pad)) return { target: 'k6b13_nail', obj: d.nail };
      if (helpers.hitBox(p.x, p.y, d.hcl.x, d.hcl.y, 110 * pad, 140 * pad)) return { target: 'k6b13_hcl', obj: d.hcl };
    } else if (lid === 'k6_b15' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.mud.x, d.mud.y, 120 * pad, 130 * pad)) return { target: 'k6b15_mud', obj: d.mud };
    } else if (lid === 'k6_b15' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 500, 305, 110 * pad, 64 * pad)) {
        d.valveOpen = !d.valveOpen;
        if (d.valveOpen) d.run.opened = true;
        LabAudio.playGlassClick();
        if (!d.valveOpen && d.water <= 0.2 && d.oil > 0.75) {
          d.run.separated = true;
          helpers.unlock('k6_b15_tn2', 'Chiết thành công! Tách riêng lớp nước phía dưới và lớp dầu ăn nổi phía trên.');
        }
        return { consumed: true };
      }
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'k6b3_lens') { const d = this.s.k6_b3_tn1; d.lens.x = nx; d.lens.y = ny; d.run.moved = true; }
    else if (target === 'k6b11_ice') { const d = this.s.k6_b11_kk_tn1; d.ice.x = nx; d.ice.y = ny; }
    else if (target === 'k6b11_jar') { const d = this.s.k6_b11_kk_tn2; d.jar.x = nx; d.jar.y = ny; }
    else if (target === 'k6b13_nail') { const d = this.s.k6_b13_tn1; d.nail.x = nx; d.nail.y = ny; }
    else if (target === 'k6b13_hcl') { const d = this.s.k6_b13_tn1; d.hcl.x = nx; d.hcl.y = ny; }
    else if (target === 'k6b15_mud') { const d = this.s.k6_b15_tn1; d.mud.x = nx; d.mud.y = ny; }
  },

  onPointerUp() {},

  onHover(expId, p, helpers) {
    const lid = this._lid();
    const d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'k6_b3' && expId === 'tn1' && helpers.hitBox(p.x, p.y, d.lens.x, d.lens.y, 120, 120)) return { text: 'Kính lúp cầm tay (Kéo đặt lên lá)', x: d.lens.x, y: d.lens.y - 68, grab: true };
    if (lid === 'k6_b8' && helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 100, 100)) return { text: d.lamp.on ? 'Chạm tắt đèn cồn' : 'Chạm bật đèn cồn', x: d.lamp.x, y: d.lamp.y - 62, grab: true };
    if (lid === 'k6_b11_kk' && expId === 'tn1' && !d.ice.inTube && helpers.hitBox(p.x, p.y, d.ice.x, d.ice.y, 100, 90)) return { text: 'Viên nước đá (Kéo vào ống A)', x: d.ice.x, y: d.ice.y - 52, grab: true };
    if (lid === 'k6_b11_kk' && expId === 'tn2' && !d.jar.placed && helpers.hitBox(p.x, p.y, d.jar.x, d.jar.y, 120, 160)) return { text: 'Cốc vạch chia (Kéo úp lên nến)', x: d.jar.x, y: d.jar.y - 88, grab: true };
    if (lid === 'k6_b13' && helpers.hitBox(p.x, p.y, d.nail.x, d.nail.y, 120, 60)) return { text: 'Đinh sắt (Kéo vạch đá vôi)', x: d.nail.x, y: d.nail.y - 42, grab: true };
    if (lid === 'k6_b13' && helpers.hitBox(p.x, p.y, d.hcl.x, d.hcl.y, 100, 130)) return { text: 'Ống nhỏ giọt HCl loãng', x: d.hcl.x, y: d.hcl.y - 72, grab: true };
    if (lid === 'k6_b15' && expId === 'tn1' && helpers.hitBox(p.x, p.y, d.mud.x, d.mud.y, 110, 120)) return { text: 'Cốc nước lẫn cát (Kéo rót qua phễu)', x: d.mud.x, y: d.mud.y - 70, grab: true };
    if (lid === 'k6_b15' && expId === 'tn2' && helpers.hitBox(p.x, p.y, 500, 305, 100, 60)) return { text: d.valveOpen ? 'Chạm khóa phễu chiết' : 'Chạm mở khóa phễu chiết', x: 500, y: 270, grab: true };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid();
    const d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'k6_b3' && expId === 'tn1') {
      d.lens.x = damp(d.lens.x, d.leaf.x, 4.5, dt); d.lens.y = damp(d.lens.y, d.leaf.y, 4.5, dt); d.run.moved = true;
    } else if (lid === 'k6_b3' && expId === 'tn2') {
      if (!d.lampOn) { d.lampOn = true; d.run.lamp = true; return; }
      d.focus = damp(d.focus, 75, 4, dt); d.fine = damp(d.fine, 70, 4, dt);
    } else if (lid === 'k6_b8' && expId === 'tn1') {
      if (!d.run.melted && !d.lamp.on) d.lamp.on = true;
      else if (d.run.melted && d.lamp.on) d.lamp.on = false;
    } else if (lid === 'k6_b8' && expId === 'tn2') {
      if (!d.lamp.on) d.lamp.on = true;
    } else if (lid === 'k6_b11_kk' && expId === 'tn1') {
      if (!d.ice.inTube) { d.ice.x = damp(d.ice.x, 380, 4.5, dt); d.ice.y = damp(d.ice.y, 240, 4.5, dt); }
    } else if (lid === 'k6_b11_kk' && expId === 'tn2') {
      if (!d.candleOn && !d.jar.placed) { d.candleOn = true; d.run.lit = true; return; }
      if (!d.jar.placed) { d.jar.x = damp(d.jar.x, 470, 4.5, dt); d.jar.y = damp(d.jar.y, 325, 4.5, dt); }
    } else if (lid === 'k6_b12' && expId === 'tn1') {
      if (!d.dipped) { d.dipped = true; d.run.dipped = true; }
    } else if (lid === 'k6_b12' && expId === 'tn2') {
      if (!d.run.metal && ad.t > 0.6) { d.selected = 'metal'; d.tested.metal = true; d.run.metal = true; }
      else if (d.run.metal && !d.run.insul && ad.t > 1.8) { d.selected = 'plastic'; d.tested.plastic = true; d.run.insul = true; helpers.unlock('k6_b12_tn2', 'Kim loại dẫn điện tốt; nhựa, gỗ, cao su là vật liệu cách điện!'); }
    } else if (lid === 'k6_b13') {
      if (!d.run.scratched) { d.nail.x = damp(d.nail.x, 500, 4.5, dt); d.nail.y = damp(d.nail.y, 345, 4.5, dt); }
      else if (!d.run.fizzed) { d.hcl.x = damp(d.hcl.x, 500, 4.5, dt); d.hcl.y = damp(d.hcl.y, 275, 4.5, dt); }
    } else if (lid === 'k6_b15' && expId === 'tn1') {
      d.mud.x = damp(d.mud.x, 520, 4.5, dt); d.mud.y = damp(d.mud.y, 185, 4.5, dt);
    } else if (lid === 'k6_b15' && expId === 'tn2') {
      if (!d.valveOpen && d.water > 0.14) { d.valveOpen = true; d.run.opened = true; }
      else if (d.valveOpen && d.water <= 0.14) {
        d.valveOpen = false; d.run.separated = true;
        helpers.unlock('k6_b15_tn2', 'Chiết thành công! Tách riêng lớp nước phía dưới và lớp dầu ăn nổi phía trên.');
      }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid();
    const d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'k6_b3' && expId === 'tn1') {
      const over = Math.hypot(d.lens.x - d.leaf.x, d.lens.y - d.leaf.y) < 75;
      if (over) {
        d.dwell += dt;
        if (d.dwell >= 0.65 && !d.run.inspected) {
          d.run.inspected = true; d.inspected = true;
          helpers.unlock('k6_b3_tn1', 'Đã quan sát rõ cấu tạo gân lá qua kính lúp!');
        }
      } else d.dwell = 0;
    } else if (lid === 'k6_b3' && expId === 'tn2') {
      const sharp = d.lampOn && Math.abs(d.focus - 75) <= 10 && Math.abs(d.fine - 70) <= 10;
      if (sharp && !d.run.sharp) {
        d.dwell += dt;
        if (d.dwell >= 0.6) {
          d.run.sharp = true;
          helpers.unlock('k6_b3_tn2', 'Lấy nét chuẩn xác! Quan sát rõ các tế bào biểu bì vảy hành.');
        }
      } else d.dwell = 0;
    } else if (lid === 'k6_b8' && expId === 'tn1') {
      LabAudio.setFlame(d.lamp.on, false);
      if (d.lamp.on) {
        d.temp = Math.min(72, d.temp + dt * 16);
        if (d.temp >= 55) d.melted = Math.min(1, d.melted + dt * 0.45);
        if (d.melted >= 0.98 && !d.run.melted) { d.run.melted = true; helpers.showToast('Sáp paraffin đã nóng chảy hoàn toàn! Tắt đèn cồn để xem đông đặc.', 'info'); }
      } else {
        d.temp = Math.max(25, d.temp - dt * 14);
        if (d.temp <= 42) d.melted = Math.max(0, d.melted - dt * 0.4);
        if (d.run.melted && d.melted <= 0.05 && !d.run.cooled) {
          d.run.cooled = true;
          helpers.unlock('k6_b8_tn1', 'Nóng chảy và đông đặc của paraffin đều là biến đổi vật lí!');
        }
      }
    } else if (lid === 'k6_b8' && expId === 'tn2') {
      LabAudio.setFlame(d.lamp.on, false);
      if (d.lamp.on) {
        d.temp = Math.min(100, d.temp + dt * 20);
        if (d.temp >= 99.5) {
          d.run.boiling = true;
          d.boiledT += dt;
          if (Math.random() < 0.6) helpers.spawnParticle(495 + (Math.random() - 0.5) * 70, 315, 'bubble');
          if (Math.random() < 0.35) helpers.spawn({ type: 'steam', x: 500 + (Math.random() - 0.5) * 60, y: 210, vx: (Math.random() - 0.5) * 14, vy: -35, size: 9, life: 0.75, decay: 0.9 });
          if (d.boiledT >= 2.0 && !d.run.plateau) {
            d.run.plateau = true;
            helpers.unlock('k6_b8_tn2', 'Nhiệt độ nước giữ ổn định ở 100 °C suốt quá trình sôi!');
          }
        }
      } else d.temp = Math.max(25, d.temp - dt * 10);
    } else if (lid === 'k6_b11_kk' && expId === 'tn1') {
      if (!d.ice.inTube && Math.hypot(d.ice.x - 380, d.ice.y - 255) < 75) {
        d.ice.inTube = true; d.run.added = true; LabAudio.playGlassClick();
      }
      if (d.ice.inTube) {
        d.mist = Math.min(1, d.mist + dt * 0.42);
        if (d.mist >= 0.95 && !d.run.mist) {
          d.run.mist = true;
          helpers.unlock('k6_b11_kk_tn1', 'Hơi nước trong không khí gặp lạnh ngưng tụ ngoài thành ống nghiệm A!');
        }
      } else if (dragTarget !== 'k6b11_ice' && !autoActive) {
        d.ice.x = damp(d.ice.x, d.ice.hx, 5.5, dt); d.ice.y = damp(d.ice.y, d.ice.hy, 5.5, dt);
      }
    } else if (lid === 'k6_b11_kk' && expId === 'tn2') {
      if (!d.jar.placed && Math.hypot(d.jar.x - 470, d.jar.y - 325) < 85 && d.candleOn) {
        d.jar.placed = true; d.jar.x = 470; d.jar.y = 325; d.run.covered = true; LabAudio.playGlassClick();
      }
      if (d.jar.placed) {
        if (d.o2 > 0) {
          d.o2 = Math.max(0, d.o2 - dt * 0.36);
          if (d.o2 <= 0) { d.candleOn = false; helpers.showToast('Hết khí Oxygen nên nến tắt! Mực nước đang dâng lên...', 'info'); }
        }
        d.waterRise = Math.min(1, d.waterRise + dt * 0.35);
        if (d.waterRise >= 0.98 && !d.run.done) {
          d.run.done = true;
          helpers.unlock('k6_b11_kk_tn2', 'Nước dâng khoảng 1/5 thể tích cốc (~20%–21% khí Oxygen trong không khí)!');
        }
      } else if (dragTarget !== 'k6b11_jar' && !autoActive) {
        d.jar.x = damp(d.jar.x, d.jar.hx, 5.5, dt); d.jar.y = damp(d.jar.y, d.jar.hy, 5.5, dt);
      }
    } else if (lid === 'k6_b12' && expId === 'tn1') {
      if (d.dipped) {
        d.t += dt;
        d.heat.metal = Math.min(72, d.heat.metal + dt * 22);
        d.heat.ceramic = Math.min(40, d.heat.ceramic + dt * 4.5);
        d.heat.plastic = Math.min(34, d.heat.plastic + dt * 2.5);
        d.heat.wood = Math.min(31, d.heat.wood + dt * 1.4);
        if (d.t >= 2.2 && !d.run.compared) {
          d.run.compared = true;
          helpers.unlock('k6_b12_tn1', 'Kim loại dẫn nhiệt nhanh nhất; nhựa, gỗ và sứ dẫn nhiệt kém!');
        }
      }
    } else if (lid === 'k6_b13') {
      if (!d.run.scratched && Math.hypot(d.nail.x - 500, d.nail.y - 345) < 75) {
        d.scratched = true; d.run.scratched = true; LabAudio.playMetalClink();
        helpers.showToast('Đinh sắt để lại vết xước trên đá vôi (CaCO₃ có độ cứng vừa phải).', 'info');
      }
      if (dragTarget !== 'k6b13_nail' && !autoActive) { d.nail.x = damp(d.nail.x, d.nail.hx, 5.5, dt); d.nail.y = damp(d.nail.y, d.nail.hy, 5.5, dt); }
      const overAcid = Math.hypot(d.hcl.x - 500, d.hcl.y - 285) < 95;
      if (overAcid) {
        d.hcl.angle = damp(d.hcl.angle, -0.55, 6, dt);
        d.fizzT += dt;
        LabAudio.setFizz(true, false);
        if (Math.random() < 0.6) helpers.spawnParticle(500 + (Math.random() - 0.5) * 60, 352, 'bubble');
        if (d.fizzT >= 1.1 && !d.run.fizzed) {
          d.run.fizzed = true;
          helpers.unlock('k6_b13_tn1', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑ (đá vôi sủi bọt mạnh)!');
        }
      } else {
        d.hcl.angle = damp(d.hcl.angle, 0, 6, dt);
        LabAudio.setFizz(false);
        if (dragTarget !== 'k6b13_hcl' && !autoActive) { d.hcl.x = damp(d.hcl.x, d.hcl.hx, 5.5, dt); d.hcl.y = damp(d.hcl.y, d.hcl.hy, 5.5, dt); }
      }
    } else if (lid === 'k6_b15' && expId === 'tn1') {
      const over = Math.hypot(d.mud.x - 520, d.mud.y - 195) < 105;
      if (over && d.mud.left > 0.02) {
        d.mud.angle = damp(d.mud.angle, 0.9, 6, dt);
        d.mud.pouring = true;
        d.mud.left = Math.max(0, d.mud.left - dt * 0.42);
        d.filtered = Math.min(1, d.filtered + dt * 0.42);
        d.run.poured = true;
        LabAudio.setPour(true);
        if (Math.random() < 0.45) helpers.spawn({ type: 'drop', x: 500, y: 295, vx: 0, vy: 110, size: 2.8, color: 'rgba(186,230,253,0.9)', life: 0.5, decay: 1.8, targetY: 390 });
        if (d.filtered >= 0.95 && !d.run.done) {
          d.run.done = true;
          helpers.unlock('k6_b15_tn1', 'Lọc thành công! Cát giữ trên giấy lọc, nước trong chảy xuống cốc.');
        }
      } else {
        d.mud.angle = damp(d.mud.angle, 0, 6, dt);
        d.mud.pouring = false;
        LabAudio.setPour(false);
        if (dragTarget !== 'k6b15_mud' && !autoActive) { d.mud.x = damp(d.mud.x, d.mud.hx, 5.5, dt); d.mud.y = damp(d.mud.y, d.mud.hy, 5.5, dt); }
      }
    } else if (lid === 'k6_b15' && expId === 'tn2') {
      if (d.valveOpen) {
        LabAudio.setPour(d.water > 0 || d.oil > 0);
        if (d.water > 0) d.water = Math.max(0, d.water - dt * 0.34);
        else {
          d.oil = Math.max(0, d.oil - dt * 0.2);
          if (!d.warnedOil) { d.warnedOil = true; helpers.showToast('Cẩn thận! Hãy đóng khóa lại trước khi dầu ăn chảy xuống cốc.', 'warn'); }
        }
        if (Math.random() < 0.5) helpers.spawn({ type: 'drop', x: 500, y: 332, vx: 0, vy: 120, size: 2.8, color: d.water > 0 ? 'rgba(125,211,252,0.9)' : 'rgba(250,204,21,0.9)', life: 0.45, decay: 2.0, targetY: 405 });
      } else LabAudio.setPour(false);
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._lid();
    const d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    const sub = isDark ? '#94a3b8' : '#475569';

    if (lid === 'k6_b3' && expId === 'tn1') {
      // Leaf on bench
      drawContactShadow(ctx, d.leaf.x, d.leaf.y + 42, 115, 16, false);
      ctx.save();
      ctx.translate(d.leaf.x, d.leaf.y);
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.ellipse(0, 0, 108, 48, -0.08, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#15803d'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-112, 8); ctx.lineTo(100, -8); ctx.stroke();
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath(); ctx.moveTo(i * 22, -i * 1.5); ctx.lineTo(i * 22 + 16, -28); ctx.moveTo(i * 22, -i * 1.5); ctx.lineTo(i * 22 + 16, 26); ctx.stroke();
      }
      ctx.restore();
      // Magnifying glass
      const lx = d.lens.x, ly = d.lens.y;
      const over = Math.hypot(lx - d.leaf.x, ly - d.leaf.y) < 80;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(38, 38); ctx.lineTo(82, 82); ctx.stroke();
      ctx.fillStyle = over ? 'rgba(134,239,172,0.55)' : 'rgba(186,230,253,0.32)';
      ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.fill();
      if (over) {
        ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.clip();
        ctx.strokeStyle = '#14532d'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(58, 0);
        for (let i = -2; i <= 2; i++) {
          ctx.moveTo(i * 20, 0); ctx.lineTo(i * 20 + 22, -40);
          ctx.moveTo(i * 20, 0); ctx.lineTo(i * 20 + 22, 40);
        }
        ctx.stroke(); ctx.restore();
      }
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      drawReadoutPill(ctx, 540, 445, over ? 'Phóng đại 10×: Thấy rõ gân lá!' : 'Kéo kính lúp lên lá cây', over ? 'success' : 'normal', isDark, 230);
    } else if (lid === 'k6_b3' && expId === 'tn2') {
      // Microscope stylized + circular eyepiece view
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      roundRect(ctx, 180, 385, 130, 46, 10, true, false);
      ctx.fillStyle = d.lampOn ? '#10b981' : '#64748b';
      roundRect(ctx, 165, 385, 150, 40, 10, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.lampOn ? 'Đèn soi: BẬT' : 'Bật đèn soi', 240, 410);
      // Eyepiece circle
      const blurAmt = d.lampOn ? Math.min(1, (Math.abs(d.focus - 75) + Math.abs(d.fine - 70)) / 90) : 1;
      ctx.fillStyle = d.lampOn ? '#ecfdf5' : '#1e293b';
      ctx.beginPath(); ctx.arc(490, 290, 128, 0, Math.PI * 2); ctx.fill();
      if (d.lampOn) {
        ctx.save(); ctx.beginPath(); ctx.arc(490, 290, 124, 0, Math.PI * 2); ctx.clip();
        ctx.globalAlpha = Math.max(0.18, 1 - blurAmt * 0.85);
        ctx.strokeStyle = '#166534'; ctx.lineWidth = 1.6 + blurAmt * 5;
        for (let r = -3; r <= 3; r++) {
          for (let c = -2; c <= 2; c++) {
            const ox = 490 + c * 52 + (r % 2) * 26, oy = 290 + r * 30;
            roundRect(ctx, ox - 24, oy - 13, 48, 26, 6, false, true);
            ctx.fillStyle = '#7e22ce';
            ctx.beginPath(); ctx.arc(ox + 6, oy, 3.8 + blurAmt * 2, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.restore();
      }
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(490, 290, 128, 0, Math.PI * 2); ctx.stroke();
      // Controls
      ctx.fillStyle = '#0284c7'; roundRect(ctx, 665, 245, 170, 48, 12, true, false);
      ctx.fillStyle = '#7c3aed'; roundRect(ctx, 665, 315, 170, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`;
      ctx.fillText(`Ốc sơ cấp: ${Math.round(d.focus)}%`, 750, 274);
      ctx.fillText(`Ốc vi cấp: ${Math.round(d.fine)}%`, 750, 344);
      ctx.restore();
      drawReadoutPill(ctx, 490, 452, blurAmt < 0.2 ? 'Rõ nét! Tế bào biểu bì vảy hành' : (d.lampOn ? 'Chỉnh 2 ốc để lấy nét ảnh' : 'Bật đèn soi tiêu bản trước'), blurAmt < 0.2 ? 'success' : 'normal', isDark, 240);
    } else if (lid === 'k6_b8' && expId === 'tn1') {
      drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
      // Tripod + dish with paraffin
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(425, 330); ctx.lineTo(575, 330); ctx.moveTo(445, 330); ctx.lineTo(430, 435); ctx.moveTo(555, 330); ctx.lineTo(570, 435); ctx.stroke();
      drawPorcelainDish(ctx, { x: 500, y: 312, ml: 0.6 + d.melted * 1.1, spillMl: 0, burning: false }, isDark);
      ctx.fillStyle = d.melted > 0.5 ? 'rgba(253,230,138,0.82)' : '#fef3c7';
      ctx.beginPath(); ctx.ellipse(500, 302, 42, 11, 0, 0, Math.PI * 2); ctx.fill();
      drawLabThermometer(ctx, 645, 290, d.temp, isDark);
      drawReadoutPill(ctx, 500, 456, `${Math.round(d.temp)} °C · ${d.melted > 0.85 ? 'Lỏng (đã nóng chảy)' : (d.melted < 0.15 ? 'Rắn' : 'Đang chuyển thể')}`, d.melted > 0.85 ? 'warn' : 'normal', isDark, 240);
    } else if (lid === 'k6_b8' && expId === 'tn2') {
      drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(425, 330); ctx.lineTo(575, 330); ctx.moveTo(445, 330); ctx.lineTo(430, 435); ctx.moveTo(555, 330); ctx.lineTo(570, 435); ctx.stroke();
      drawHotWaterBeakerBack(ctx, { x: 500, y: 270, temp: d.temp, boiling: d.temp >= 99.5 }, isDark);
      drawLabThermometer(ctx, 500, 240, d.temp, isDark);
      drawHotWaterBeakerFront(ctx, { x: 500, y: 270, temp: d.temp, boiling: d.temp >= 99.5 }, isDark);
      drawReadoutPill(ctx, 500, 456, `Nhiệt độ: ${Math.round(d.temp)} °C${d.temp >= 99.5 ? ' (Đang sôi — ổn định!)' : ''}`, d.temp >= 99.5 ? 'success' : 'normal', isDark, 240);
    } else if (lid === 'k6_b11_kk' && expId === 'tn1') {
      drawTestTubeInRack(ctx, { x: 380, y: 315, ml: d.ice.inTube ? 2.6 : 0.6, pxPerMl: 30, liquidTop: 'rgba(186,230,253,0.75)', liquidBot: 'rgba(56,189,248,0.65)', tagText: 'A · Đá', tagColor: '#0284c7', volumeLabel: d.mist > 0.4 ? 'Có giọt nước ngoài thành!' : 'Ống A (lạnh)', volumeMode: d.mist > 0.4 ? 'success' : 'normal' }, isDark, true);
      drawTestTubeInRack(ctx, { x: 590, y: 315, ml: 1.8, pxPerMl: 30, liquidTop: 'rgba(226,232,240,0.55)', liquidBot: 'rgba(148,163,184,0.35)', tagText: 'B · Thường', tagColor: '#64748b', volumeLabel: 'Ống B (đối chứng)', volumeMode: 'normal' }, isDark, true);
      if (d.mist > 0.05) {
        ctx.fillStyle = `rgba(186,230,253,${0.3 + d.mist * 0.6})`;
        for (let i = 0; i < 14; i++) {
          ctx.beginPath(); ctx.arc(380 + (i % 2 === 0 ? -23 : 23), 260 + (i * 11) % 105, 3 + (i % 2), 0, Math.PI * 2); ctx.fill();
        }
      }
      if (!d.ice.inTube) {
        ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        roundRect(ctx, d.ice.x - 24, d.ice.y - 20, 48, 40, 8, true, true);
        ctx.fillStyle = '#0369a1'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText('Nước đá', d.ice.x, d.ice.y + 4);
      }
    } else if (lid === 'k6_b11_kk' && expId === 'tn2') {
      // Water trough + candle + graduated glass cylinder
      ctx.fillStyle = isDark ? 'rgba(56,189,248,0.22)' : 'rgba(125,211,252,0.42)';
      roundRect(ctx, 290, 380, 360, 58, 8, true, false);
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(290, 355); ctx.lineTo(290, 438); ctx.lineTo(650, 438); ctx.lineTo(650, 355); ctx.stroke();
      // Candle
      ctx.fillStyle = '#fef3c7'; roundRect(ctx, 456, 330, 28, 72, 4, true, false);
      ctx.fillStyle = '#78350f'; ctx.fillRect(468, 320, 4, 12);
      if (d.candleOn) {
        const sw = Math.sin(nowMs * 0.014) * 2.5;
        ctx.fillStyle = '#f97316';
        ctx.beginPath(); ctx.moveTo(470, 320); ctx.quadraticCurveTo(458, 295, 470 + sw, 278); ctx.quadraticCurveTo(482, 295, 470, 320); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(470 + sw * 0.4, 307, 6, 0, Math.PI * 2); ctx.fill();
      }
      // Graduated jar
      ctx.save(); ctx.translate(d.jar.x, d.jar.y);
      const waterH = d.jar.placed ? d.waterRise * 36 : 0;
      if (waterH > 0) {
        ctx.fillStyle = 'rgba(56,189,248,0.42)';
        ctx.fillRect(-52, 92 - waterH, 104, waterH);
      }
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.65)' : 'rgba(51,65,85,0.55)'; ctx.lineWidth = 2.5;
      roundRect(ctx, -54, -88, 108, 180, [14, 14, 2, 2], false, true);
      for (let i = 1; i <= 4; i++) {
        const y = 92 - i * 36;
        ctx.beginPath(); ctx.moveTo(-54, y); ctx.lineTo(-34, y); ctx.stroke();
        ctx.fillStyle = txt; ctx.font = `700 10px ${FONT}`; ctx.textAlign = 'left';
        ctx.fillText(`${i}/5`, -30, y + 4);
      }
      ctx.restore();
      drawReadoutPill(ctx, 470, 462, d.jar.placed ? `Mực nước dâng: ${Math.round(d.waterRise * 20)}% thể tích (~1/5 O₂)` : 'Bật nến rồi úp cốc vạch chia', d.waterRise > 0.9 ? 'success' : 'normal', isDark, 260);
    } else if (lid === 'k6_b12' && expId === 'tn1') {
      // Hot water bath + 4 spoons
      ctx.fillStyle = isDark ? 'rgba(251,146,60,0.22)' : 'rgba(254,215,170,0.65)';
      roundRect(ctx, 250, 290, 500, 102, 12, true, false);
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 2.5;
      roundRect(ctx, 250, 250, 500, 142, 12, false, true);
      const spoons = [
        { k: 'metal', name: 'Kim loại', x: 325, c: '#94a3b8' },
        { k: 'plastic', name: 'Nhựa', x: 440, c: '#38bdf8' },
        { k: 'wood', name: 'Gỗ', x: 555, c: '#a16207' },
        { k: 'ceramic', name: 'Sứ', x: 670, c: '#e2e8f0' }
      ];
      spoons.forEach(sp => {
        const yOff = d.dipped ? 118 : 28;
        ctx.fillStyle = sp.c;
        roundRect(ctx, sp.x - 10, yOff, 20, 185, 9, true, false);
        ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(sp.name, sp.x, yOff - 12);
        ctx.fillStyle = d.heat[sp.k] > 50 ? '#ef4444' : sub;
        ctx.fillText(`${Math.round(d.heat[sp.k])}°C`, sp.x, yOff - 28);
      });
      ctx.fillStyle = '#0284c7'; roundRect(ctx, 360, 405, 280, 44, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 14px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.dipped ? 'Đã nhúng · Quan sát nhiệt độ' : 'Nhúng 4 thìa vào nước nóng', 500, 432);
    } else if (lid === 'k6_b12' && expId === 'tn2') {
      const activeSample = d.samples.find(x => x.id === d.selected);
      const lit = !!(activeSample && activeSample.cond);
      drawPhysBattery(ctx, 260, 265, 'Pin 3V', isDark);
      drawPhysBulb(ctx, 720, 265, lit ? 1 : 0, 'Đèn', isDark);
      ctx.strokeStyle = lit ? '#f59e0b' : (isDark ? '#64748b' : '#475569'); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(260, 240); ctx.lineTo(260, 190); ctx.lineTo(720, 190); ctx.lineTo(720, 240);
      ctx.moveTo(260, 290); ctx.lineTo(260, 325); ctx.lineTo(410, 325);
      ctx.moveTo(570, 325); ctx.lineTo(720, 325); ctx.lineTo(720, 290); ctx.stroke();
      ctx.fillStyle = activeSample ? activeSample.color : 'rgba(148,163,184,0.22)';
      roundRect(ctx, 410, 307, 160, 36, 8, true, true);
      ctx.fillStyle = '#fff'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(activeSample ? activeSample.label : 'Chọn mẫu vật liệu bên dưới', 490, 329);
      d.samples.forEach(sm => {
        ctx.fillStyle = d.selected === sm.id ? '#0284c7' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = d.tested[sm.id] ? '#10b981' : '#94a3b8'; ctx.lineWidth = 2;
        roundRect(ctx, sm.x - 72, sm.y - 24, 144, 48, 12, true, true);
        ctx.fillStyle = d.selected === sm.id ? '#fff' : txt; ctx.font = `700 12px ${FONT}`;
        ctx.fillText(sm.label, sm.x, sm.y + 5);
      });
    } else if (lid === 'k6_b13') {
      drawContactShadow(ctx, 500, 410, 100, 16, false);
      ctx.fillStyle = '#d6d3d1'; ctx.strokeStyle = '#78716c'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(415, 395); ctx.lineTo(435, 325); ctx.lineTo(540, 315); ctx.lineTo(585, 375); ctx.lineTo(555, 405); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (d.scratched) {
        ctx.strokeStyle = '#57534e'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(465, 345); ctx.lineTo(535, 362); ctx.stroke();
      }
      ctx.fillStyle = txt; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Đá vôi (CaCO₃)', 500, 434);
      // Nail
      ctx.save(); ctx.translate(d.nail.x, d.nail.y); ctx.rotate(-0.4);
      ctx.fillStyle = '#64748b'; roundRect(ctx, -45, -5, 90, 10, 3, true, false);
      ctx.fillRect(-48, -14, 10, 28); ctx.restore();
      // HCl dropper
      drawPipette(ctx, { x: d.hcl.x, y: d.hcl.y, hx: d.hcl.hx, hy: d.hcl.hy, angle: d.hcl.angle, squeezing: d.fizzT > 0 }, isDark);
      drawReadoutPill(ctx, 500, 464, d.run.fizzed ? 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑' : 'Vạch thử độ cứng rồi nhỏ HCl loãng', d.run.fizzed ? 'success' : 'normal', isDark, 260);
    } else if (lid === 'k6_b15' && expId === 'tn1') {
      // Filter funnel + beaker
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(430, 200); ctx.lineTo(570, 200); ctx.lineTo(510, 285); ctx.lineTo(510, 325); ctx.lineTo(490, 325); ctx.lineTo(490, 285); ctx.closePath(); ctx.stroke();
      ctx.fillStyle = d.filtered > 0.1 ? '#b45309' : 'rgba(248,250,252,0.85)';
      ctx.beginPath(); ctx.moveTo(445, 205); ctx.lineTo(555, 205); ctx.lineTo(500, 275); ctx.closePath(); ctx.fill();
      // Clear beaker below
      const h = d.filtered * 72;
      if (h > 2) { ctx.fillStyle = 'rgba(125,211,252,0.68)'; ctx.fillRect(452, 412 - h, 96, h); }
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(450, 325); ctx.lineTo(450, 414); ctx.lineTo(550, 414); ctx.lineTo(550, 325); ctx.stroke();
      // Muddy water cup
      ctx.save(); ctx.translate(d.mud.x, d.mud.y); ctx.rotate(d.mud.angle);
      if (d.mud.left > 0.02) { ctx.fillStyle = 'rgba(146,64,14,0.72)'; ctx.fillRect(-30, 36 - d.mud.left * 54, 60, d.mud.left * 54); }
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-32, -26); ctx.lineTo(-32, 38); ctx.lineTo(32, 38); ctx.lineTo(32, -26); ctx.stroke();
      ctx.restore();
      drawReadoutPill(ctx, 500, 456, d.run.done ? 'Nước trong dưới cốc · Cát giữ trên giấy lọc' : 'Kéo cốc nước cát rót qua phễu lọc', d.run.done ? 'success' : 'normal', isDark, 260);
    } else if (lid === 'k6_b15' && expId === 'tn2') {
      // Separatory funnel with water + oil
      ctx.save();
      const wh = d.water * 62, oh = d.oil * 48;
      if (oh > 1) { ctx.fillStyle = 'rgba(250,204,21,0.82)'; ctx.fillRect(450, 250 - wh - oh, 100, oh); }
      if (wh > 1) { ctx.fillStyle = 'rgba(56,189,248,0.72)'; ctx.fillRect(450, 250 - wh, 100, wh); }
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(445, 130); ctx.lineTo(555, 130); ctx.lineTo(555, 225); ctx.lineTo(510, 290); ctx.lineTo(510, 332); ctx.lineTo(490, 332); ctx.lineTo(490, 290); ctx.lineTo(445, 225); ctx.closePath(); ctx.stroke();
      // Stopcock valve
      ctx.fillStyle = d.valveOpen ? '#10b981' : '#ef4444';
      roundRect(ctx, 472, 295, 56, 18, 6, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 10px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.valveOpen ? 'MỞ' : 'KHÓA', 500, 308);
      // Lower beaker
      const ch = (1 - d.water) * 58 + (1 - d.oil) * 28;
      if (ch > 1) { ctx.fillStyle = d.oil < 0.92 ? 'rgba(250,204,21,0.68)' : 'rgba(56,189,248,0.68)'; ctx.fillRect(452, 412 - ch, 96, ch); }
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(450, 345); ctx.lineTo(450, 414); ctx.lineTo(550, 414); ctx.lineTo(550, 345); ctx.stroke();
      ctx.restore();
      drawReadoutPill(ctx, 500, 456, d.run.separated ? 'Đã chiết tách riêng Dầu ăn & Nước!' : 'Mở khóa xả hết lớp nước dưới, rồi đóng khóa', d.run.separated ? 'success' : 'normal', isDark, 280);
    }
  }
};
