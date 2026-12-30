/* ==========================================================================
   AR LAB — KHTN 6 (Mở rộng theo docs/TONG_HOP_KHTN_6_9_KNTT.md)
   6 bài · 11 thí nghiệm — Chuẩn đồ họa draw-props.js & quy trình thực tế:
   - k6_b3      (tn1, tn2): Kính lúp & Kính hiển vi quang học
   - k6_b8      (tn1, tn2): Nóng chảy paraffin & Đun sôi nước 100 °C (có bật lửa)
   - k6_b11_kk  (tn1, tn2): Hơi nước (panh gắp đá) & % thể tích O₂ (bật lửa + nến + ống đong)
   - k6_b12     (tn1, tn2): Dẫn nhiệt (giá 4 thìa kéo nhúng) & Dẫn điện (kéo mẫu vào kẹp cá sấu)
   - k6_b13     (tn1):      Tính chất đá vôi CaCO₃ (đinh sắt + lọ HCl có nắp + pipette)
   - k6_b15     (tn1, tn2): Phương pháp lọc & Phương pháp chiết (giá đỡ + kẹp vòng + cốc thủy tinh)
   ========================================================================== */

const LabK6Extra = {
  s: {},

  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'k6_b3'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'k6_b3') {
      this.s.k6_b3_tn1 = {
        lens: { x: 250, y: 290, hx: 250, hy: 290 },
        leaf: { x: 560, y: 345 },
        inspected: false,
        dwell: 0,
        run: { moved: false, inspected: false }
      };
      this.s.k6_b3_tn2 = {
        mc: { x: 245, y: 325 },
        focus: 18, // 0..100, snap 75% (sharp 68..82)
        fine: 20,  // 0..100, snap 70% (sharp 62..78)
        coarseHandle: { x: 760, y: 258 },
        fineHandle: { x: 760, y: 338 },
        lampOn: false,
        dwell: 0,
        run: { lamp: false, coarse: false, sharp: false }
      };
    }
    if (!only || only === 'k6_b8') {
      this.s.k6_b8_tn1 = {
        lighter: { x: 220, y: 392, hx: 220, hy: 392, on: false, spark: 0 },
        lamp: { x: 500, y: 395, on: false },
        temp: 25,
        melted: 0,
        run: { lit: false, melted: false, cooled: false }
      };
      this.s.k6_b8_tn2 = {
        lighter: { x: 220, y: 392, hx: 220, hy: 392, on: false, spark: 0 },
        lamp: { x: 500, y: 395, on: false },
        temp: 25,
        boiledT: 0,
        run: { lit: false, boiling: false, plateau: false }
      };
    }
    if (!only || only === 'k6_b11_kk') {
      this.s.k6_b11_kk_tn1 = {
        iceDish: { x: 760, y: 404 },
        forceps: { x: 760, y: 344, hx: 760, hy: 344, holding: null },
        iceInTube: false,
        mist: 0,
        run: { picked: false, added: false, mist: false }
      };
      this.s.k6_b11_kk_tn2 = {
        lighter: { x: 185, y: 392, hx: 185, hy: 392, on: false, spark: 0 },
        candleOn: false,
        jar: { x: 775, y: 295, hx: 775, hy: 295, placed: false },
        o2: 1.0,
        waterRise: 0,
        run: { lit: false, covered: false, done: false }
      };
    }
    if (!only || only === 'k6_b12') {
      this.s.k6_b12_tn1 = {
        rack: { x: 500, y: 170, hx: 500, hy: 170 },
        dipped: false,
        heat: { metal: 26, plastic: 26, wood: 26, ceramic: 26 },
        t: 0,
        run: { dipped: false, compared: false }
      };
      this.s.k6_b12_tn2 = {
        selected: null,
        tested: { metal: false, plastic: false, wood: false, rubber: false },
        samples: [
          { id: 'metal', label: 'Đồng (Kim loại)', x: 205, y: 416, hx: 205, hy: 416, color: '#d97706', cond: true },
          { id: 'plastic', label: 'Nhựa', x: 395, y: 416, hx: 395, hy: 416, color: '#38bdf8', cond: false },
          { id: 'wood', label: 'Gỗ', x: 585, y: 416, hx: 585, hy: 416, color: '#a16207', cond: false },
          { id: 'rubber', label: 'Cao su', x: 775, y: 416, hx: 775, hy: 416, color: '#334155', cond: false }
        ],
        run: { metal: false, insul: false }
      };
    }
    if (!only || only === 'k6_b13') {
      this.s.k6_b13_tn1 = {
        nail: { x: 215, y: 368, hx: 215, hy: 368 },
        scratched: false,
        bottle: { x: 785, y: 364, hx: 785, hy: 364, angle: 0, capOpen: false, capX: 785, capY: 282 },
        pipette: { x: 675, y: 360, hx: 675, hy: 360, fill: 0, squeezing: false, dropCooldown: 0 },
        fizzT: 0,
        mgDone: false,
        run: { scratched: false, capOpened: false, drawn: false, fizzed: false }
      };
    }
    if (!only || only === 'k6_b15') {
      this.s.k6_b15_tn1 = {
        mud: { x: 215, y: 362, hx: 215, hy: 362, angle: 0, pouring: false, left: 1.0 },
        filtered: 0,
        mgDone: false,
        run: { poured: false, done: false }
      };
      this.s.k6_b15_tn2 = {
        valveOpen: false,
        water: 1.0,
        oil: 1.0,
        drained: false,
        warnedOil: false,
        run: { opened: false, separated: false }
      };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lessonIdOverride) { return !!unlocked[this._key(lessonIdOverride, expId)]; },

  getChecklist(expId) {
    const lid = this._lid();
    const d = this._st(expId, lid);
    if (!d) return [];
    const r = d.run;
    if (lid === 'k6_b3' && expId === 'tn1') return [
      { label: 'Kéo kính lúp đặt lên trên mẫu lá cây trên khay', done: r.moved },
      { label: 'Quan sát rõ hệ gân lá phóng đại qua thấu kính', done: r.inspected }
    ];
    if (lid === 'k6_b3' && expId === 'tn2') return [
      { label: 'Chạm công tắc bật đèn soi tiêu bản trên thân kính hiển vi', done: d.lampOn || r.sharp },
      { label: 'Kéo/chỉnh ốc sơ cấp đạt mốc ~75% đưa ảnh vào vùng rõ', done: (Math.abs(d.focus - 75) <= 7) || r.sharp },
      { label: 'Kéo/chỉnh ốc vi cấp đạt mốc ~70% lấy nét căng tế bào', done: r.sharp }
    ];
    if (lid === 'k6_b8' && expId === 'tn1') return [
      { label: 'Bật lửa và châm lửa vào bấc đèn cồn', done: r.lit },
      { label: 'Đun nóng chảy hoàn toàn sáp paraffin (> 55 °C)', done: r.melted },
      { label: 'Chạm tắt đèn cồn, để nguội cho sáp đông đặc lại', done: r.cooled }
    ];
    if (lid === 'k6_b8' && expId === 'tn2') return [
      { label: 'Bật lửa và châm lửa đèn cồn trên kiềng 3 chân', done: r.lit },
      { label: 'Đun nóng cốc nước đến khi sôi sủi bọt (100 °C)', done: r.boiling },
      { label: 'Ghi nhận nhiệt độ nước giữ ổn định ở 100 °C khi sôi', done: r.plateau }
    ];
    if (lid === 'k6_b11_kk' && expId === 'tn1') return [
      { label: 'Kéo panh kẹp gắp viên nước đá trên đĩa', done: r.picked },
      { label: 'Thả viên nước đá vào ống nghiệm A', done: r.added },
      { label: 'Quan sát hơi nước ngưng tụ bên ngoài thành ống A', done: r.mist }
    ];
    if (lid === 'k6_b11_kk' && expId === 'tn2') return [
      { label: 'Bật lửa châm nến cháy trong chậu nước', done: r.lit },
      { label: 'Kéo ống đong chia vạch úp ngược lên cây nến đang cháy', done: r.covered },
      { label: 'Nến tắt, mực nước dâng lên khoảng 1/5 (20%) thể tích', done: r.done }
    ];
    if (lid === 'k6_b12' && expId === 'tn1') return [
      { label: 'Kéo giá giữ 4 thìa (đồng, nhựa, gỗ, sứ) nhúng vào nước nóng', done: r.dipped },
      { label: 'So sánh nhiệt độ đầu 4 thìa (kim loại dẫn nhiệt nhanh nhất)', done: r.compared }
    ];
    if (lid === 'k6_b12' && expId === 'tn2') return [
      { label: 'Kéo mẫu Đồng (kim loại) kẹp vào mạch → đèn sáng', done: r.metal },
      { label: 'Kéo thêm mẫu cách điện (Nhựa/Gỗ/Cao su) vào kẹp → đèn tắt', done: r.insul }
    ];
    if (lid === 'k6_b13') return [
      { label: 'Kéo đinh sắt vạch thử độ cứng lên viên đá vôi CaCO₃', done: r.scratched },
      { label: 'Mở nắp lọ HCl 1 M và dùng ống nhỏ giọt hút dung dịch', done: r.drawn },
      { label: 'Nhỏ HCl lên đá vôi quan sát sủi bọt khí CO₂', done: r.fizzed }
    ];
    if (lid === 'k6_b15' && expId === 'tn1') return [
      { label: 'Kéo cốc nước lẫn cát rót qua phễu có giấy lọc trên giá đỡ', done: r.poured },
      { label: 'Thu nước trong ở cốc dưới, giữ lại cát trên giấy lọc', done: r.done }
    ];
    if (lid === 'k6_b15' && expId === 'tn2') return [
      { label: 'Chạm mở khóa phễu chiết trên giá đỡ cho lớp nước chảy xuống', done: r.opened },
      { label: 'Đóng khóa đúng lúc tách riêng lớp nước và lớp dầu ăn', done: r.separated }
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
      if (!d.lampOn && !r.sharp) return { text: 'Chạm công tắc Đèn soi trên chân đế kính hiển vi để bật đèn.', from: { x: d.mc.x - 28, y: d.mc.y + 87 }, to: null };
      if (Math.abs(d.focus - 75) > 7 && !r.sharp) return { text: 'Kéo thanh trượt (hoặc chạm ốc sơ cấp trên thân kính) tới mốc ~75%.', from: { x: 690 + (d.focus / 100) * 140, y: 258 }, to: { x: 690 + 0.75 * 140, y: 258 } };
      if (Math.abs(d.fine - 70) > 8 && !r.sharp) return { text: 'Kéo thanh trượt (hoặc chạm ốc vi cấp) tới mốc ~70% để lấy nét căng.', from: { x: 690 + (d.fine / 100) * 140, y: 338 }, to: { x: 690 + 0.70 * 140, y: 338 } };
      if (!r.sharp) return { text: 'Đang ổn định ảnh nét căng tế bào biểu bì vảy hành...', from: null, to: null };
      return { text: 'Hoàn thành! Đã lấy nét rõ tiêu bản tế bào biểu bì vảy hành.', from: null, to: null };
    }
    if (lid === 'k6_b8' && expId === 'tn1') {
      if (!d.lamp.on && !r.lit) {
        if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
        return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
      }
      if (!r.melted) return { text: 'Đang đun nóng chảy sáp paraffin (> 55 °C)...', from: null, to: null };
      if (!r.cooled) return { text: d.lamp.on ? 'Sáp đã chảy lỏng! Chạm tắt đèn cồn để xem sáp đông đặc lại.' : 'Đang để nguội cho sáp đông đặc lại...', from: d.lamp.on ? { x: d.lamp.x, y: d.lamp.y - 10 } : null, to: null };
      return { text: 'Hoàn thành! Nóng chảy (rắn → lỏng) và đông đặc (lỏng → rắn) đều là biến đổi vật lí.', from: null, to: null };
    }
    if (lid === 'k6_b8' && expId === 'tn2') {
      if (!d.lamp.on && !r.plateau) {
        if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
        return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa đun nước.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
      }
      if (!r.plateau) return { text: 'Quan sát nhiệt kế kẹp trên giá đỡ tăng tới 100 °C và giữ ổn định.', from: null, to: null };
      return { text: 'Hoàn thành! Trong suốt quá trình sôi, nước giữ ổn định ở 100 °C.', from: null, to: null };
    }
    if (lid === 'k6_b11_kk' && expId === 'tn1') {
      if (!d.forceps.holding && !d.iceInTube) return { text: 'Kéo panh kẹp inox chạm vào đĩa nước đá để gắp 1 viên đá.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.iceDish.x + 42, y: d.iceDish.y } };
      if (d.forceps.holding && !d.iceInTube) return { text: 'Kéo panh đang kẹp viên nước đá thả vào miệng ống nghiệm A.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: 380, y: 215 } };
      if (!r.mist) return { text: 'Quan sát thành ngoài ống nghiệm A xuất hiện các giọt nước ngưng tụ...', from: null, to: null };
      return { text: 'Hoàn thành! Chứng tỏ trong không khí có chứa hơi nước.', from: null, to: null };
    }
    if (lid === 'k6_b11_kk' && expId === 'tn2') {
      if (!r.lit) {
        if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
        return { text: 'Kéo bật lửa đang cháy lại bấc nến trong chậu nước để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: 470, y: 292 } };
      }
      if (!r.covered) return { text: 'Kéo ống đong thủy tinh có vạch chia úp lên trên cây nến đang cháy.', from: { x: d.jar.x, y: d.jar.y }, to: { x: 470, y: 318 } };
      if (!r.done) return { text: 'Chờ nến tắt và quan sát mực nước dâng lên vạch 1/5 (20%)...', from: null, to: null };
      return { text: 'Hoàn thành! Oxygen chiếm khoảng 1/5 (~21%) thể tích không khí.', from: null, to: null };
    }
    if (lid === 'k6_b12' && expId === 'tn1') {
      if (!r.dipped) return { text: 'Kéo thanh giữ 4 thìa (đồng, nhựa, gỗ, sứ) xuống nhúng vào cốc nước nóng.', from: { x: d.rack.x, y: d.rack.y }, to: { x: 500, y: 265 } };
      if (!r.compared) return { text: 'Chờ vài giây để so sánh nhiệt độ đầu 4 thìa...', from: null, to: null };
      return { text: 'Hoàn thành! Kim loại dẫn nhiệt tốt nhất, nhựa/gỗ/sứ dẫn nhiệt kém.', from: null, to: null };
    }
    if (lid === 'k6_b12' && expId === 'tn2') {
      if (!r.metal) {
        const cu = d.samples[0];
        return { text: 'Kéo mẫu Đồng (Kim loại) đặt vào giữa 2 kẹp cá sấu để kiểm tra dẫn điện.', from: { x: cu.x, y: cu.y }, to: { x: 490, y: 315 } };
      }
      if (!r.insul) {
        const pl = d.samples[1];
        return { text: 'Kéo thêm mẫu Nhựa, Gỗ hoặc Cao su vào giữa 2 kẹp cá sấu để so sánh.', from: { x: pl.x, y: pl.y }, to: { x: 490, y: 315 } };
      }
      return { text: 'Hoàn thành! Kim loại dẫn điện; nhựa, gỗ, cao su cách điện.', from: null, to: null };
    }
    if (lid === 'k6_b13') {
      if (!r.scratched) return { text: 'Kéo chiếc đinh sắt vạch lên bề mặt viên đá vôi CaCO₃.', from: { x: d.nail.x, y: d.nail.y }, to: { x: 480, y: 345 } };
      if (!d.bottle.capOpen && d.pipette.fill < 0.2) return { text: 'Chạm nắp lọ dung dịch HCl 1 M để mở nắp.', from: { x: d.bottle.capX, y: d.bottle.capY }, to: null };
      if (d.pipette.fill < 0.2 && !r.fizzed) return { text: 'Kéo ống nhỏ giọt nhúng vào miệng lọ HCl 1 M để hút acid.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: d.bottle.x, y: d.bottle.y - 84 } };
      if (!r.fizzed) return { text: 'Kéo ống nhỏ giọt chứa HCl đưa lên viên đá vôi để nhỏ từng giọt.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: 480, y: 290 } };
      return { text: 'Hoàn thành! Đá vôi sủi bọt khí CO₂ khi tác dụng với dung dịch acid.', from: null, to: null };
    }
    if (lid === 'k6_b15' && expId === 'tn1') {
      if (!r.done && d.mud.pouring) return { text: 'Đang rót hỗn hợp qua giấy lọc, giữ yên để lọc hết nước trong...', from: null, to: null };
      if (!r.done) return { text: 'Kéo cốc nước lẫn cát lên miệng phễu giấy lọc để rót từ từ.', from: { x: d.mud.x, y: d.mud.y }, to: { x: 525, y: 150 } };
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
      if (helpers.hitBox(p.x, p.y, d.mc.x - 28, d.mc.y + 87, 74 * pad, 34 * pad)) {
        d.lampOn = !d.lampOn; d.run.lamp = d.lampOn || d.run.lamp; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.mc.x - 42, d.mc.y + 16, 48 * pad, 34 * pad)) {
        d.focus = d.focus < 75 ? Math.min(75, d.focus + 19) : 25;
        d.coarseHandle.x = 690 + (d.focus / 100) * 140;
        if (Math.abs(d.focus - 75) <= 7) d.run.coarse = true;
        LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.mc.x - 42, d.mc.y + 44, 42 * pad, 28 * pad)) {
        d.fine = d.fine < 70 ? Math.min(70, d.fine + 17) : 25;
        d.fineHandle.x = 690 + (d.fine / 100) * 140;
        LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, 760, 258, 175 * pad, 46 * pad)) {
        const clamped = Math.max(690, Math.min(830, p.x));
        d.coarseHandle.x = clamped; d.coarseHandle.y = 258;
        d.focus = ((clamped - 690) / 140) * 100;
        if (Math.abs(d.focus - 75) <= 7) d.run.coarse = true;
        return { target: 'k6b3_coarse', obj: d.coarseHandle };
      }
      if (helpers.hitBox(p.x, p.y, 760, 338, 175 * pad, 46 * pad)) {
        const clamped = Math.max(690, Math.min(830, p.x));
        d.fineHandle.x = clamped; d.fineHandle.y = 338;
        d.fine = ((clamped - 690) / 140) * 100;
        return { target: 'k6b3_fine', obj: d.fineHandle };
      }
    } else if (lid === 'k6_b8') {
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) {
        return { target: `k6b8_${expId}_lighter`, obj: d.lighter };
      }
      if (d.lamp.on && helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 110 * pad, 110 * pad)) {
        d.lamp.on = false; LabAudio.playGlassClick(); return { consumed: true };
      }
    } else if (lid === 'k6_b11_kk' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 130 * pad, 60 * pad)) {
        return { target: 'k6b11_forceps', obj: d.forceps };
      }
    } else if (lid === 'k6_b11_kk' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) {
        return { target: 'k6b11_lighter', obj: d.lighter };
      }
      if (helpers.hitBox(p.x, p.y, d.jar.x, d.jar.y, 120 * pad, 195 * pad)) return { target: 'k6b11_jar', obj: d.jar };
    } else if (lid === 'k6_b12' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.rack.x, d.rack.y + 40, 380 * pad, 160 * pad)) {
        return { target: 'k6b12_rack', obj: d.rack };
      }
    } else if (lid === 'k6_b12' && expId === 'tn2') {
      for (const sm of d.samples) {
        if (helpers.hitBox(p.x, p.y, sm.x, sm.y, 150 * pad, 56 * pad)) {
          return { target: `k6b12_sample_${sm.id}`, obj: sm };
        }
      }
    } else if (lid === 'k6_b13') {
      if (helpers.hitBox(p.x, p.y, d.nail.x, d.nail.y, 130 * pad, 70 * pad)) return { target: 'k6b13_nail', obj: d.nail };
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 50 * pad, 38 * pad)) {
        d.bottle.capOpen = !d.bottle.capOpen;
        if (d.bottle.capOpen) d.run.capOpened = true;
        LabAudio.playGlassClick();
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 58 * pad, 165 * pad)) return { target: 'k6b13_pip', obj: d.pipette };
    } else if (lid === 'k6_b15' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.mud.x, d.mud.y, 120 * pad, 135 * pad)) return { target: 'k6b15_mud', obj: d.mud };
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
    else if (target === 'k6b3_coarse') {
      const d = this.s.k6_b3_tn2;
      const clamped = Math.max(690, Math.min(830, nx));
      d.focus = ((clamped - 690) / 140) * 100;
      if (Math.abs(d.focus - 75) <= 7) d.run.coarse = true;
      d.coarseHandle.x = clamped;
    } else if (target === 'k6b3_fine') {
      const d = this.s.k6_b3_tn2;
      const clamped = Math.max(690, Math.min(830, nx));
      d.fine = ((clamped - 690) / 140) * 100;
      d.fineHandle.x = clamped;
    }
    else if (target === 'k6b8_tn1_lighter') { const d = this.s.k6_b8_tn1; d.lighter.x = nx; d.lighter.y = ny; }
    else if (target === 'k6b8_tn2_lighter') { const d = this.s.k6_b8_tn2; d.lighter.x = nx; d.lighter.y = ny; }
    else if (target === 'k6b11_forceps') {
      const d = this.s.k6_b11_kk_tn1;
      d.forceps.x = nx; d.forceps.y = ny;
      if (!d.forceps.holding && Math.hypot((nx - 52) - d.iceDish.x, ny - d.iceDish.y) < 58) {
        d.forceps.holding = 'ice'; d.run.picked = true; LabAudio.playGlassClick();
      }
    }
    else if (target === 'k6b11_lighter') { const d = this.s.k6_b11_kk_tn2; d.lighter.x = nx; d.lighter.y = ny; }
    else if (target === 'k6b11_jar') {
      const d = this.s.k6_b11_kk_tn2;
      if (d.jar.placed && Math.hypot(nx - 470, ny - 318) > 85) {
        d.jar.placed = false; d.o2 = 1.0; d.waterRise = 0;
      }
      d.jar.x = nx; d.jar.y = ny;
    }
    else if (target === 'k6b12_rack') {
      const d = this.s.k6_b12_tn1;
      d.rack.x = Math.max(440, Math.min(560, nx));
      d.rack.y = Math.max(150, Math.min(285, ny));
      d.dipped = d.rack.y >= 245;
      if (d.dipped) d.run.dipped = true;
    }
    else if (target && target.startsWith('k6b12_sample_')) {
      const id = target.replace('k6b12_sample_', '');
      const d = this.s.k6_b12_tn2;
      const sm = d.samples.find(x => x.id === id);
      if (sm) { sm.x = nx; sm.y = ny; }
    }
    else if (target === 'k6b13_nail') { const d = this.s.k6_b13_tn1; d.nail.x = nx; d.nail.y = ny; }
    else if (target === 'k6b13_pip') { const d = this.s.k6_b13_tn1; d.pipette.x = nx; d.pipette.y = ny; }
    else if (target === 'k6b15_mud') { const d = this.s.k6_b15_tn1; d.mud.x = nx; d.mud.y = ny; }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'k6b3_coarse') {
      const d = this.s.k6_b3_tn2;
      if (Math.abs(d.focus - 75) <= 4) {
        d.focus = 75; d.coarseHandle.x = 690 + 0.75 * 140; d.run.coarse = true; LabAudio.playGlassClick();
      }
    } else if (target === 'k6b3_fine') {
      const d = this.s.k6_b3_tn2;
      if (Math.abs(d.fine - 70) <= 4) {
        d.fine = 70; d.fineHandle.x = 690 + 0.70 * 140; LabAudio.playGlassClick();
      }
    } else if (target === 'k6b12_rack') {
      const d = this.s.k6_b12_tn1;
      if (d.rack.y >= 245) {
        d.dipped = true; d.run.dipped = true; d.rack.x = 500; d.rack.y = 268; LabAudio.playGlassClick();
      } else {
        d.dipped = false;
      }
    } else if ((target === 'k6b8_tn1_lighter' || target === 'k6b8_tn2_lighter') && !moved) {
      const d = target === 'k6b8_tn1_lighter' ? this.s.k6_b8_tn1 : this.s.k6_b8_tn2;
      d.lighter.on = !d.lighter.on;
      if (d.lighter.on) { d.lighter.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'k6b11_lighter' && !moved) {
      const d = this.s.k6_b11_kk_tn2;
      d.lighter.on = !d.lighter.on;
      if (d.lighter.on) { d.lighter.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'k6b11_forceps') {
      const d = this.s.k6_b11_kk_tn1;
      if (d.forceps.holding === 'ice' && Math.hypot((d.forceps.x - 52) - 380, d.forceps.y - 215) < 76) {
        d.forceps.holding = null; d.iceInTube = true; d.run.added = true; LabAudio.playDrop();
      }
    } else if (target && target.startsWith('k6b12_sample_')) {
      const id = target.replace('k6b12_sample_', '');
      const d = this.s.k6_b12_tn2;
      const sm = d.samples.find(x => x.id === id);
      if (sm && Math.hypot(sm.x - 490, sm.y - 315) < 110) {
        if (d.selected && d.selected !== sm.id) {
          const prev = d.samples.find(x => x.id === d.selected);
          if (prev) { prev.x = prev.hx; prev.y = prev.hy; }
        }
        d.selected = sm.id;
        sm.x = 490; sm.y = 315;
        d.tested[sm.id] = true;
        if (sm.cond) d.run.metal = true; else d.run.insul = true;
        LabAudio.playMetalClink();
        if (d.run.metal && d.run.insul) helpers.unlock('k6_b12_tn2', 'Kim loại dẫn điện tốt; nhựa, gỗ, cao su là vật liệu cách điện!');
      } else if (sm && d.selected === sm.id) {
        d.selected = null;
        LabAudio.playGlassClick();
      }
    }
  },

  onHover(expId, p, helpers) {
    const lid = this._lid();
    const d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'k6_b3' && expId === 'tn1' && helpers.hitBox(p.x, p.y, d.lens.x, d.lens.y, 120, 120)) return { text: 'Kính lúp cầm tay (Kéo đặt lên lá)', x: d.lens.x, y: d.lens.y - 68, grab: true };
    if (lid === 'k6_b3' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, d.mc.x - 28, d.mc.y + 87, 70, 32)) return { text: d.lampOn ? 'Tắt đèn soi' : 'Bật đèn soi tiêu bản', x: d.mc.x - 28, y: d.mc.y + 58, grab: true };
      if (helpers.hitBox(p.x, p.y, 760, 258, 175, 44)) return { text: 'Ốc sơ cấp (Kéo chỉnh tới mốc ~75%)', x: 760, y: 224, grab: true };
      if (helpers.hitBox(p.x, p.y, 760, 338, 175, 44)) return { text: 'Ốc vi cấp (Kéo chỉnh tới mốc ~70%)', x: 760, y: 304, grab: true };
    }
    if (lid === 'k6_b8') {
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm đèn cồn)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 76, grab: true };
      if (d.lamp.on && helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 100, 100)) return { text: 'Đèn cồn đang cháy (Chạm tắt)', x: d.lamp.x, y: d.lamp.y - 62, grab: true };
    }
    if (lid === 'k6_b11_kk' && expId === 'tn1' && helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 124, 54)) return { text: d.forceps.holding ? 'Panh kẹp viên nước đá (Thả vào ống A)' : 'Panh kẹp inox (Kéo gắp đá)', x: d.forceps.x, y: d.forceps.y - 38, grab: true };
    if (lid === 'k6_b11_kk' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm nến)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 76, grab: true };
      if (helpers.hitBox(p.x, p.y, d.jar.x, d.jar.y, 116, 190)) return { text: d.jar.placed ? 'Ống đong chia vạch (Kéo nhấc lên để làm lại)' : 'Ống đong chia vạch (Kéo úp lên nến)', x: d.jar.x, y: d.jar.y - 98, grab: true };
    }
    if (lid === 'k6_b12' && expId === 'tn1' && helpers.hitBox(p.x, p.y, d.rack.x, d.rack.y + 40, 360, 150)) return { text: d.dipped ? 'Giá giữ 4 thìa (Kéo nhấc lên)' : 'Giá giữ 4 thìa (Kéo xuống nhúng nước nóng)', x: d.rack.x, y: d.rack.y - 32, grab: true };
    if (lid === 'k6_b12' && expId === 'tn2') {
      for (const sm of d.samples) {
        if (helpers.hitBox(p.x, p.y, sm.x, sm.y, 146, 52)) return { text: `${sm.label} (Kéo vào kẹp cá sấu)`, x: sm.x, y: sm.y - 36, grab: true };
      }
    }
    if (lid === 'k6_b13') {
      if (helpers.hitBox(p.x, p.y, d.nail.x, d.nail.y, 120, 60)) return { text: 'Đinh sắt (Kéo vạch đá vôi)', x: d.nail.x, y: d.nail.y - 42, grab: true };
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 44, 34)) return { text: d.bottle.capOpen ? 'Nắp lọ HCl (Chạm đậy)' : 'Nắp lọ HCl 1 M (Chạm mở)', x: d.bottle.capX, y: d.bottle.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 54, 155)) return { text: 'Ống nhỏ giọt (Hút HCl rồi nhỏ lên đá vôi)', x: d.pipette.x, y: d.pipette.y - 82, grab: true };
    }
    if (lid === 'k6_b15' && expId === 'tn1' && helpers.hitBox(p.x, p.y, d.mud.x, d.mud.y, 110, 125)) return { text: 'Cốc nước lẫn cát (Kéo rót qua phễu)', x: d.mud.x, y: d.mud.y - 75, grab: true };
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
      d.focus = damp(d.focus, 75, 4, dt);
      d.fine = damp(d.fine, 70, 4, dt);
      d.coarseHandle.x = 690 + (d.focus / 100) * 140;
      d.fineHandle.x = 690 + (d.fine / 100) * 140;
      if (Math.abs(d.focus - 75) <= 7) d.run.coarse = true;
    } else if (lid === 'k6_b8' && expId === 'tn1') {
      if (!d.lamp.on && !d.run.melted) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
        d.lighter.x = damp(d.lighter.x, d.lamp.x + 6, 4.5, dt);
        d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.5, dt);
        return;
      }
      d.lighter.on = false;
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      if (d.run.melted && d.lamp.on) d.lamp.on = false;
    } else if (lid === 'k6_b8' && expId === 'tn2') {
      if (!d.lamp.on) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
        d.lighter.x = damp(d.lighter.x, d.lamp.x + 6, 4.5, dt);
        d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.5, dt);
        return;
      }
      d.lighter.on = false;
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    } else if (lid === 'k6_b11_kk' && expId === 'tn1') {
      if (!d.forceps.holding && !d.iceInTube) {
        d.forceps.x = damp(d.forceps.x, d.iceDish.x + 42, 4.8, dt);
        d.forceps.y = damp(d.forceps.y, d.iceDish.y, 4.8, dt);
        if (Math.hypot((d.forceps.x - 52) - d.iceDish.x, d.forceps.y - d.iceDish.y) < 28) {
          d.forceps.holding = 'ice'; d.run.picked = true; LabAudio.playGlassClick();
        }
        return;
      }
      if (d.forceps.holding && !d.iceInTube) {
        d.forceps.x = damp(d.forceps.x, 428, 4.8, dt);
        d.forceps.y = damp(d.forceps.y, 215, 4.8, dt);
        if (Math.hypot((d.forceps.x - 52) - 380, d.forceps.y - 215) < 26) {
          d.forceps.holding = null; d.iceInTube = true; d.run.added = true; LabAudio.playDrop();
        }
        return;
      }
      d.forceps.x = damp(d.forceps.x, d.forceps.hx, 5.5, dt);
      d.forceps.y = damp(d.forceps.y, d.forceps.hy, 5.5, dt);
    } else if (lid === 'k6_b11_kk' && expId === 'tn2') {
      if (!d.candleOn && !d.jar.placed) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
        d.lighter.x = damp(d.lighter.x, 474, 4.6, dt);
        d.lighter.y = damp(d.lighter.y, 336, 4.6, dt);
        return;
      }
      d.lighter.on = false;
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      if (!d.jar.placed) { d.jar.x = damp(d.jar.x, 470, 4.5, dt); d.jar.y = damp(d.jar.y, 318, 4.5, dt); }
    } else if (lid === 'k6_b12' && expId === 'tn1') {
      if (!d.dipped) {
        d.rack.y = damp(d.rack.y, 268, 4.2, dt);
        if (d.rack.y >= 248) { d.dipped = true; d.run.dipped = true; d.rack.y = 268; }
      }
    } else if (lid === 'k6_b12' && expId === 'tn2') {
      if (!d.run.metal) {
        const cu = d.samples[0];
        cu.x = damp(cu.x, 490, 4.8, dt); cu.y = damp(cu.y, 315, 4.8, dt);
        if (Math.hypot(cu.x - 490, cu.y - 315) < 16) {
          d.selected = 'metal'; d.tested.metal = true; d.run.metal = true; LabAudio.playMetalClink();
        }
        return;
      }
      const cu = d.samples[0];
      cu.x = damp(cu.x, cu.hx, 5.5, dt); cu.y = damp(cu.y, cu.hy, 5.5, dt);
      if (!d.run.insul) {
        const pl = d.samples[1];
        pl.x = damp(pl.x, 490, 4.8, dt); pl.y = damp(pl.y, 315, 4.8, dt);
        if (Math.hypot(pl.x - 490, pl.y - 315) < 16) {
          d.selected = 'plastic'; d.tested.plastic = true; d.run.insul = true;
          helpers.unlock('k6_b12_tn2', 'Kim loại dẫn điện tốt; nhựa, gỗ, cao su là vật liệu cách điện!');
        }
      }
    } else if (lid === 'k6_b13') {
      if (!d.run.scratched) { d.nail.x = damp(d.nail.x, 480, 4.5, dt); d.nail.y = damp(d.nail.y, 345, 4.5, dt); return; }
      d.nail.x = damp(d.nail.x, d.nail.hx, 5.5, dt); d.nail.y = damp(d.nail.y, d.nail.hy, 5.5, dt);
      if (!d.bottle.capOpen) { d.bottle.capOpen = true; d.run.capOpened = true; LabAudio.playGlassClick(); return; }
      if (!d.run.fizzed) {
        if (d.pipette.fill < 0.25) d.pipette._autoFilling = true;
        if (d.pipette._autoFilling) {
          d.pipette.x = damp(d.pipette.x, d.bottle.x, 4.8, dt); d.pipette.y = damp(d.pipette.y, d.bottle.y - 102, 4.8, dt);
          if (d.pipette.fill >= 0.75) d.pipette._autoFilling = false;
          return;
        }
        d.pipette.x = damp(d.pipette.x, 480, 4.8, dt); d.pipette.y = damp(d.pipette.y, 265, 4.8, dt);
      }
    } else if (lid === 'k6_b15' && expId === 'tn1') {
      d.mud.x = damp(d.mud.x, 525, 4.5, dt); d.mud.y = damp(d.mud.y, 150, 4.5, dt);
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
      const sharp = d.lampOn && Math.abs(d.focus - 75) <= 7 && Math.abs(d.fine - 70) <= 8;
      if (sharp && !d.run.sharp) {
        d.dwell += dt;
        if (d.dwell >= 0.6) {
          d.run.sharp = true;
          helpers.unlock('k6_b3_tn2', 'Lấy nét chuẩn xác! Quan sát rõ các tế bào biểu bì vảy hành.');
        }
      } else d.dwell = 0;
    } else if (lid === 'k6_b8' && expId === 'tn1') {
      d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lighter.on && !d.lamp.on && Math.hypot(d.lighter.x - 4 - d.lamp.x, (d.lighter.y - 52) - (d.lamp.y - 42)) < 56) {
        d.lamp.on = true; d.run.lit = true; LabAudio.playIgnite();
      }
      if (dragTarget !== 'k6b8_tn1_lighter' && !autoActive) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      LabAudio.setFlame(d.lamp.on, false);
      if (d.lamp.on) {
        d.temp = Math.min(72, d.temp + dt * 16);
        if (d.temp >= 55) d.melted = Math.min(1, d.melted + dt * 0.45);
        if (d.melted >= 0.98 && !d.run.melted) { d.run.melted = true; helpers.showToast('Sáp paraffin đã nóng chảy hoàn toàn! Chạm tắt đèn cồn để xem đông đặc.', 'info'); }
      } else {
        d.temp = Math.max(25, d.temp - dt * 14);
        if (d.temp <= 42) d.melted = Math.max(0, d.melted - dt * 0.4);
        if (d.run.melted && d.melted <= 0.05 && !d.run.cooled) {
          d.run.cooled = true;
          helpers.unlock('k6_b8_tn1', 'Nóng chảy và đông đặc của paraffin đều là biến đổi vật lí!');
        }
      }
    } else if (lid === 'k6_b8' && expId === 'tn2') {
      d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lighter.on && !d.lamp.on && Math.hypot(d.lighter.x - 4 - d.lamp.x, (d.lighter.y - 52) - (d.lamp.y - 42)) < 56) {
        d.lamp.on = true; d.run.lit = true; LabAudio.playIgnite();
      }
      if (dragTarget !== 'k6b8_tn2_lighter' && !autoActive) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      LabAudio.setFlame(d.lamp.on, false);
      if (d.lamp.on) {
        d.temp = Math.min(100, d.temp + dt * 20);
        if (d.temp >= 99.5) {
          d.run.boiling = true;
          d.boiledT += dt;
          if (Math.random() < 0.6) helpers.spawnParticle(495 + (Math.random() - 0.5) * 70, 295, 'bubble');
          if (Math.random() < 0.35) helpers.spawn({ type: 'steam', x: 500 + (Math.random() - 0.5) * 60, y: 190, vx: (Math.random() - 0.5) * 14, vy: -35, size: 9, life: 0.75, decay: 0.9 });
          if (d.boiledT >= 2.0 && !d.run.plateau) {
            d.run.plateau = true;
            helpers.unlock('k6_b8_tn2', 'Nhiệt độ nước giữ ổn định ở 100 °C suốt quá trình sôi!');
          }
        }
      } else d.temp = Math.max(25, d.temp - dt * 10);
    } else if (lid === 'k6_b11_kk' && expId === 'tn1') {
      if (dragTarget !== 'k6b11_forceps' && !autoActive) {
        d.forceps.x = damp(d.forceps.x, d.forceps.hx, 5.5, dt);
        d.forceps.y = damp(d.forceps.y, d.forceps.hy, 5.5, dt);
      }
      if (d.iceInTube) {
        d.mist = Math.min(1, d.mist + dt * 0.42);
        if (d.mist >= 0.95 && !d.run.mist) {
          d.run.mist = true;
          helpers.unlock('k6_b11_kk_tn1', 'Hơi nước trong không khí gặp lạnh ngưng tụ ngoài thành ống nghiệm A!');
        }
      }
    } else if (lid === 'k6_b11_kk' && expId === 'tn2') {
      d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lighter.on && !d.candleOn && !d.jar.placed && Math.hypot(d.lighter.x - 4 - 470, (d.lighter.y - 52) - 294) < 56) {
        d.candleOn = true; d.run.lit = true; LabAudio.playIgnite();
      }
      if (dragTarget !== 'k6b11_lighter' && !autoActive) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      if (!d.jar.placed && dragTarget !== 'k6b11_jar' && Math.hypot(d.jar.x - 470, d.jar.y - 318) < 85 && d.candleOn) {
        d.jar.placed = true; d.jar.x = 470; d.jar.y = 318; d.run.covered = true; LabAudio.playGlassClick();
      }
      if (d.jar.placed) {
        if (d.o2 > 0) {
          d.o2 = Math.max(0, d.o2 - dt * 0.36);
          if (d.o2 <= 0) { d.candleOn = false; helpers.showToast('Hết khí Oxygen nên nến tắt! Mực nước đang dâng lên...', 'info'); }
        }
        d.waterRise = Math.min(1, d.waterRise + dt * 0.35);
        if (d.waterRise >= 0.98 && !d.run.done) {
          d.run.done = true;
          helpers.unlock('k6_b11_kk_tn2', 'Nước dâng khoảng 1/5 thể tích (~20%–21% khí Oxygen trong không khí)!');
        }
      } else if (dragTarget !== 'k6b11_jar' && !autoActive) {
        d.jar.x = damp(d.jar.x, d.jar.hx, 5.5, dt); d.jar.y = damp(d.jar.y, d.jar.hy, 5.5, dt);
      }
    } else if (lid === 'k6_b12' && expId === 'tn1') {
      if (!d.dipped && dragTarget !== 'k6b12_rack' && !autoActive) {
        d.rack.x = damp(d.rack.x, d.rack.hx, 5.5, dt);
        d.rack.y = damp(d.rack.y, d.rack.hy, 5.5, dt);
      }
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
      } else {
        d.heat.metal = Math.max(26, d.heat.metal - dt * 12);
        d.heat.ceramic = Math.max(26, d.heat.ceramic - dt * 6);
        d.heat.plastic = Math.max(26, d.heat.plastic - dt * 5);
        d.heat.wood = Math.max(26, d.heat.wood - dt * 4);
      }
    } else if (lid === 'k6_b12' && expId === 'tn2') {
      d.samples.forEach(sm => {
        const isGrabbed = dragTarget === `k6b12_sample_${sm.id}`;
        if (!isGrabbed && !autoActive && d.selected !== sm.id) {
          sm.x = damp(sm.x, sm.hx, 6, dt);
          sm.y = damp(sm.y, sm.hy, 6, dt);
        }
      });
    } else if (lid === 'k6_b13') {
      if (d.bottle.capOpen) { d.bottle.capX = damp(d.bottle.capX, d.bottle.hx + 52, 8, dt); d.bottle.capY = damp(d.bottle.capY, 412, 8, dt); }
      else { d.bottle.capX = d.bottle.x; d.bottle.capY = d.bottle.y - 82; }

      if (!d.run.scratched && Math.hypot(d.nail.x - 470, d.nail.y - 345) < 75) {
        d.scratched = true; d.run.scratched = true; LabAudio.playMetalClink();
        helpers.showToast('Đinh sắt để lại vết xước trên đá vôi (CaCO₃ có độ cứng vừa phải).', 'info');
      }
      if (dragTarget !== 'k6b13_nail' && !autoActive) { d.nail.x = damp(d.nail.x, d.nail.hx, 5.5, dt); d.nail.y = damp(d.nail.y, d.nail.hy, 5.5, dt); }

      const pip = d.pipette;
      pip.dropCooldown = Math.max(0, pip.dropCooldown - dt);
      pip.squeezing = false;
      if (d.bottle.capOpen && helpers.hitBox(pip.x, pip.y + 66, d.bottle.x, d.bottle.y - 46, 52, 86)) {
        if (pip.fill < 1.0) {
          pip.fill = Math.min(1.0, pip.fill + dt * 1.2);
          pip.squeezing = true;
          if (pip.fill >= 0.2) d.run.drawn = true;
          if (pip.fill >= 0.96) LabAudio.playDrop();
        }
      }
      const overLimestone = pip.fill > 0.08 && Math.hypot(pip.x - 475, (pip.y + 66) - 345) < 82;
      if (overLimestone) {
        if (!autoActive && helpers.minigameEnabled && dragTarget === 'k6b13_pip' && !LabMinigame.active && !d.mgDone) {
          helpers.cancelDrag();
          pip.x = pip.hx; pip.y = pip.hy;
          LabMinigame.open({
            mode: 'dropper_topdown',
            title: 'Nhỏ HCl 1 M lên đá vôi CaCO₃',
            subtitle: 'Góc nhìn cận cảnh · Chạm đúng vùng xanh lá để nhỏ từng giọt acid',
            actionLabel: 'NHỎ HCl',
            hitText: 'Sủi bọt khí CO₂ mạnh!',
            needed: 3,
            speed: 0.90,
            zoneWidth: 0.30,
            dropColor: 'rgba(186,230,253,0.9)',
            onHit: () => {
              pip.fill = Math.max(0, pip.fill - 0.25);
              d.fizzT += 0.4;
              LabAudio.playDrop();
              if (d.fizzT >= 1.0 && !d.run.fizzed) {
                d.run.fizzed = true;
                helpers.unlock('k6_b13_tn1', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑ (đá vôi sủi bọt mạnh)!');
              }
            },
            onComplete: () => { d.mgDone = true; },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        pip.squeezing = true;
        if (pip.dropCooldown <= 0) {
          pip.dropCooldown = 0.26;
          pip.fill = Math.max(0, pip.fill - 0.12);
          LabAudio.playDrop();
          helpers.spawn({ type: 'drop', x: pip.x, y: pip.y + 68, vx: 0, vy: 115, size: 3, life: 0.55, decay: 1.5, targetY: 355 });
        }
        d.fizzT += dt;
        LabAudio.setFizz(true, false);
        if (Math.random() < 0.65) helpers.spawnParticle(475 + (Math.random() - 0.5) * 60, 348, 'bubble');
        if (d.fizzT >= 1.0 && !d.run.fizzed) {
          d.run.fizzed = true;
          helpers.unlock('k6_b13_tn1', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑ (đá vôi sủi bọt mạnh)!');
        }
      } else {
        LabAudio.setFizz(false);
        if (dragTarget !== 'k6b13_pip' && !autoActive) { pip.x = damp(pip.x, pip.hx, 5.5, dt); pip.y = damp(pip.y, pip.hy, 5.5, dt); }
      }
    } else if (lid === 'k6_b15' && expId === 'tn1') {
      const over = Math.hypot(d.mud.x - 525, d.mud.y - 155) < 105;
      if (over && d.mud.left > 0.02) {
        if (!autoActive && helpers.minigameEnabled && dragTarget === 'k6b15_mud' && !LabMinigame.active && !d.mgDone) {
          helpers.cancelDrag();
          d.mud.x = d.mud.hx; d.mud.y = d.mud.hy; d.mud.angle = 0; d.mud.pouring = false;
          LabMinigame.open({
            mode: 'measure_closeup',
            title: 'Rót từ từ hỗn hợp nước + cát qua phễu lọc',
            subtitle: 'Góc nhìn cận cảnh · Chạm vùng xanh lá để rót đều không tràn giấy lọc',
            actionLabel: 'RÓT QUA PHỄU',
            hitText: 'Nước trong đang chảy xuống cốc!',
            needed: 2,
            speed: 0.88,
            zoneWidth: 0.30,
            onHit: () => {
              d.mud.left = Math.max(0, d.mud.left - 0.5);
              d.filtered = Math.min(1, d.filtered + 0.5);
              d.run.poured = true;
              LabAudio.playDrop();
              if (d.filtered >= 0.95 && !d.run.done) {
                d.run.done = true;
                helpers.unlock('k6_b15_tn1', 'Lọc thành công! Cát giữ trên giấy lọc, nước trong chảy xuống cốc.');
              }
            },
            onComplete: () => { d.mgDone = true; },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        d.mud.angle = damp(d.mud.angle, 0.85, 6, dt);
        d.mud.pouring = true;
        d.mud.left = Math.max(0, d.mud.left - dt * 0.42);
        d.filtered = Math.min(1, d.filtered + dt * 0.42);
        d.run.poured = true;
        LabAudio.setPour(true);
        if (Math.random() < 0.45) helpers.spawn({ type: 'drop', x: 500, y: 278, vx: 0, vy: 110, size: 2.8, color: 'rgba(186,230,253,0.9)', life: 0.5, decay: 1.8, targetY: 392 });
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
        if (Math.random() < 0.5) helpers.spawn({ type: 'drop', x: 500, y: 326, vx: 0, vy: 120, size: 2.8, color: d.water > 0 ? 'rgba(125,211,252,0.9)' : 'rgba(250,204,21,0.9)', life: 0.45, decay: 2.0, targetY: 405 });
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
      // Specimen tray + botanical leaf
      drawContactShadow(ctx, d.leaf.x, d.leaf.y + 52, 130, 14, false);
      ctx.save();
      ctx.fillStyle = isDark ? '#1e293b' : '#f8fafc';
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.35)' : 'rgba(71,85,105,0.35)';
      ctx.lineWidth = 1.6;
      roundRect(ctx, d.leaf.x - 135, d.leaf.y - 60, 270, 118, 12, true, true);
      ctx.translate(d.leaf.x, d.leaf.y);
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.ellipse(0, 0, 108, 44, -0.06, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#15803d'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-112, 6); ctx.lineTo(100, -6); ctx.stroke();
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath(); ctx.moveTo(i * 22, -i * 1.4); ctx.lineTo(i * 22 + 16, -26); ctx.moveTo(i * 22, -i * 1.4); ctx.lineTo(i * 22 + 16, 24); ctx.stroke();
      }
      ctx.restore();

      const lx = d.lens.x, ly = d.lens.y;
      const over = Math.hypot(lx - d.leaf.x, ly - d.leaf.y) < 80;
      if (dragTarget === 'k6b3_lens') drawActiveHalo(ctx, lx, ly, 68);
      ctx.save();
      ctx.translate(lx, ly);
      // Handle with metallic ferrule
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(38, 38); ctx.lineTo(84, 84); ctx.stroke();
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(35, 35); ctx.lineTo(46, 46); ctx.stroke();

      ctx.fillStyle = over ? 'rgba(134,239,172,0.52)' : 'rgba(186,230,253,0.34)';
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
      // Glass refraction sheen arc
      ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 44, -Math.PI * 0.85, -Math.PI * 0.35); ctx.stroke();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      drawReadoutPill(ctx, 560, 452, over ? 'Phóng đại 10×: Thấy rõ gân lá!' : 'Kéo kính lúp đặt lên lá cây', over ? 'success' : 'normal', isDark, 235);
    } else if (lid === 'k6_b3' && expId === 'tn2') {
      const sharp = d.lampOn && Math.abs(d.focus - 75) <= 7 && Math.abs(d.fine - 70) <= 8;
      drawCompoundMicroscope(ctx, { x: d.mc.x, y: d.mc.y, lampOn: d.lampOn, coarsePct: d.focus, finePct: d.fine, sharp }, isDark);

      // Circular eyepiece view
      const blurAmt = d.lampOn ? Math.min(1, (Math.abs(d.focus - 75) + Math.abs(d.fine - 70)) / 90) : 1;
      ctx.save();
      ctx.fillStyle = d.lampOn ? '#ecfdf5' : '#1e293b';
      ctx.beginPath(); ctx.arc(510, 285, 126, 0, Math.PI * 2); ctx.fill();
      if (d.lampOn) {
        ctx.save(); ctx.beginPath(); ctx.arc(510, 285, 122, 0, Math.PI * 2); ctx.clip();
        ctx.globalAlpha = Math.max(0.18, 1 - blurAmt * 0.85);
        ctx.strokeStyle = '#166534'; ctx.lineWidth = 1.6 + blurAmt * 5;
        for (let r = -3; r <= 3; r++) {
          for (let c = -2; c <= 2; c++) {
            const ox = 510 + c * 52 + (r % 2) * 26, oy = 285 + r * 30;
            roundRect(ctx, ox - 24, oy - 13, 48, 26, 6, false, true);
            ctx.fillStyle = '#7e22ce';
            ctx.beginPath(); ctx.arc(ox + 6, oy, 3.8 + blurAmt * 2, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.restore();
      }
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(510, 285, 126, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Thị kính quan sát tiêu bản', 510, 146);

      // Focus dial sliders on right with snap notch at 75% / 70%
      const drawDialSlider = (lbl, val, snapPct, sy, col) => {
        ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
        ctx.strokeStyle = Math.abs(val - snapPct) <= 7 ? '#10b981' : col;
        ctx.lineWidth = 2;
        roundRect(ctx, 672, sy - 34, 176, 68, 12, true, true);
        ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(`${lbl}: ${Math.round(val)}%${Math.abs(val - snapPct) <= 7 ? ' ✓' : ''}`, 760, sy - 14);
        // Track
        ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
        roundRect(ctx, 690, sy + 6, 140, 8, 4, true, false);
        // Snap detent marker
        const sx = 690 + (snapPct / 100) * 140;
        ctx.fillStyle = '#10b981';
        ctx.beginPath(); ctx.arc(sx, sy + 10, 4, 0, Math.PI * 2); ctx.fill();
        // Thumb
        const kx = 690 + (val / 100) * 140;
        ctx.fillStyle = Math.abs(val - snapPct) <= 7 ? '#10b981' : col;
        ctx.beginPath(); ctx.arc(kx, sy + 10, 10, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
      };
      drawDialSlider('Ốc sơ cấp', d.focus, 75, 258, '#0369a1');
      drawDialSlider('Ốc vi cấp', d.fine, 70, 338, '#7c3aed');
      ctx.restore();
      drawReadoutPill(ctx, 510, 452, blurAmt < 0.2 ? 'Rõ nét! Tế bào biểu bì vảy hành' : (d.lampOn ? 'Kéo 2 ốc vào mốc xanh để lấy nét' : 'Chạm nút BẬT ĐÈN trên thân kính'), blurAmt < 0.2 ? 'success' : 'normal', isDark, 255);
    } else if (lid === 'k6_b8' && expId === 'tn1') {
      drawTripodGauze(ctx, 500, 330, 140, 98, isDark);
      drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
      drawPorcelainDish(ctx, { x: 500, y: 308, ml: 0.6 + d.melted * 1.1, spillMl: 0, burning: false }, isDark);
      ctx.save();
      ctx.fillStyle = d.melted > 0.5 ? 'rgba(253,230,138,0.82)' : '#fef3c7';
      ctx.beginPath(); ctx.ellipse(500, 298, 42, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLabThermometer(ctx, 645, 285, d.temp, isDark);
      if (dragTarget === 'k6b8_tn1_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 44);
      drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 1.0, 0, 0, nowMs);
      if (Math.abs(d.lighter.x - 500) > 185) {
        drawReadoutPill(ctx, d.lighter.x, 456, d.lighter.on ? 'Bật lửa đang cháy' : 'Bật lửa', d.lighter.on ? 'hot' : 'normal', isDark, 108);
      }
      drawReadoutPill(ctx, 500, 456, `${Math.round(d.temp)} °C · ${d.melted > 0.85 ? 'Lỏng (đã nóng chảy)' : (d.melted < 0.15 ? 'Rắn' : 'Đang chuyển thể')}`, d.melted > 0.85 ? 'warn' : 'normal', isDark, 240);
    } else if (lid === 'k6_b8' && expId === 'tn2') {
      drawRetortStand(ctx, { x: 645, y: 428, h: 275, armY: 195, clampX: 552, clampType: 'jaw' }, isDark);
      drawTripodGauze(ctx, 500, 330, 144, 98, isDark);
      drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
      drawGlassBeaker(ctx, { x: 500, y: 262, w: 112, h: 128, ml: 160, maxMl: 250, steam: d.temp >= 75, nowMs }, isDark);
      drawLabThermometer(ctx, 540, 222, d.temp, isDark);
      if (dragTarget === 'k6b8_tn2_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 44);
      drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 1.0, 0, 0, nowMs);
      if (Math.abs(d.lighter.x - 500) > 185) {
        drawReadoutPill(ctx, d.lighter.x, 456, d.lighter.on ? 'Bật lửa đang cháy' : 'Bật lửa', d.lighter.on ? 'hot' : 'normal', isDark, 108);
      }
      drawReadoutPill(ctx, 500, 456, `Nhiệt độ: ${Math.round(d.temp)} °C${d.temp >= 99.5 ? ' (Đang sôi — ổn định!)' : ''}`, d.temp >= 99.5 ? 'success' : 'normal', isDark, 245);
    } else if (lid === 'k6_b11_kk' && expId === 'tn1') {
      drawTestTubeInRack(ctx, { x: 380, y: 315, ml: d.iceInTube ? 2.6 : 0.6, pxPerMl: 30, liquidTop: 'rgba(186,230,253,0.75)', liquidBot: 'rgba(56,189,248,0.65)', tagText: 'A · Đá', tagColor: '#0369a1', volumeLabel: d.mist > 0.4 ? 'Có giọt nước ngoài thành!' : 'Ống A (lạnh)', volumeMode: d.mist > 0.4 ? 'success' : 'normal' }, isDark, true);
      drawTestTubeInRack(ctx, { x: 585, y: 315, ml: 1.8, pxPerMl: 30, liquidTop: 'rgba(226,232,240,0.55)', liquidBot: 'rgba(148,163,184,0.35)', tagText: 'B · Thường', tagColor: '#64748b', volumeLabel: 'Ống B (đối chứng)', volumeMode: 'normal' }, isDark, true);
      if (d.mist > 0.05) {
        ctx.save();
        ctx.fillStyle = `rgba(186,230,253,${0.32 + d.mist * 0.6})`;
        for (let i = 0; i < 16; i++) {
          ctx.beginPath(); ctx.arc(380 + (i % 2 === 0 ? -23 : 23), 258 + (i * 11) % 108, 2.8 + (i % 2), 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      // Ice dish
      ctx.save();
      drawContactShadow(ctx, d.iceDish.x, 426, 48, 8, false);
      ctx.fillStyle = isDark ? 'rgba(226,232,240,0.14)' : 'rgba(255,255,255,0.82)';
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(100,116,139,0.4)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(d.iceDish.x, d.iceDish.y + 8, 48, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Ice cubes on dish
      [[-14, 6], [10, 8], [-2, 1]].forEach(([ox, oy]) => {
        ctx.fillStyle = 'rgba(224,242,254,0.88)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.2;
        roundRect(ctx, d.iceDish.x + ox - 10, d.iceDish.y + oy - 8, 20, 16, 4, true, true);
      });
      ctx.restore();
      drawReadoutPill(ctx, d.iceDish.x, 448, 'Đĩa nước đá', 'normal', isDark, 102);

      if (dragTarget === 'k6b11_forceps') drawActiveHalo(ctx, d.forceps.x, d.forceps.y, 46);
      drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, null);
      if (d.forceps.holding === 'ice') {
        ctx.save();
        ctx.fillStyle = 'rgba(224,242,254,0.92)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5;
        roundRect(ctx, d.forceps.x - 62, d.forceps.y - 8, 18, 16, 4, true, true);
        ctx.restore();
      }
    } else if (lid === 'k6_b11_kk' && expId === 'tn2') {
      // Water trough + candle + graduated cylinder
      drawGlassBeaker(ctx, { x: 470, y: 392, w: 320, h: 92, ml: 140, maxMl: 250, liquidColor: 'rgba(125,211,252,0.48)', liquidDeep: 'rgba(56,189,248,0.34)' }, isDark);
      drawCandle(ctx, { x: 470, y: 355, h: 72, lit: d.candleOn }, isDark, nowMs);
      // Inverted graduated cylinder
      if (dragTarget === 'k6b11_jar') drawActiveHalo(ctx, d.jar.x, d.jar.y, 70);
      ctx.save(); ctx.translate(d.jar.x, d.jar.y);
      const waterH = d.jar.placed ? d.waterRise * 36 : 0;
      if (waterH > 0) {
        ctx.fillStyle = 'rgba(56,189,248,0.48)';
        ctx.fillRect(-52, 92 - waterH, 104, waterH);
      }
      ctx.fillStyle = isDark ? 'rgba(226,232,240,0.08)' : 'rgba(255,255,255,0.32)';
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.68)' : 'rgba(51,65,85,0.58)'; ctx.lineWidth = 2.4;
      roundRect(ctx, -54, -88, 108, 180, [14, 14, 2, 2], true, true);
      for (let i = 1; i <= 4; i++) {
        const y = 92 - i * 36;
        ctx.beginPath(); ctx.moveTo(-54, y); ctx.lineTo(-34, y); ctx.stroke();
        ctx.fillStyle = txt; ctx.font = `700 10px ${FONT}`; ctx.textAlign = 'left';
        ctx.fillText(`${i}/5`, -30, y + 4);
      }
      ctx.restore();
      if (dragTarget === 'k6b11_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 44);
      drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 1.0, 0, 0, nowMs);
      if (Math.abs(d.lighter.x - 470) > 190) {
        drawReadoutPill(ctx, d.lighter.x, 462, d.lighter.on ? 'Bật lửa đang cháy' : 'Bật lửa', d.lighter.on ? 'hot' : 'normal', isDark, 102);
      }
      drawReadoutPill(ctx, 470, 462, d.jar.placed ? `Mực nước dâng: ${Math.round(d.waterRise * 20)}% thể tích (~1/5 O₂)` : 'Châm nến rồi úp ống đong vạch chia', d.waterRise > 0.9 ? 'success' : 'normal', isDark, 260);
    } else if (lid === 'k6_b12' && expId === 'tn1') {
      // Hot water bath + draggable 4-spoon rack
      drawGlassBeaker(ctx, { x: 500, y: 345, w: 460, h: 145, ml: 190, maxMl: 250, liquidColor: 'rgba(253,186,116,0.52)', liquidDeep: 'rgba(251,146,60,0.40)', steam: true, nowMs }, isDark);
      drawReadoutPill(ctx, 815, 330, 'Nước nóng 80°C', 'hot', isDark, 126);
      const spoons = [
        { k: 'metal', name: 'Kim loại', dx: -156, c: '#94a3b8' },
        { k: 'plastic', name: 'Nhựa', dx: -52, c: '#38bdf8' },
        { k: 'wood', name: 'Gỗ', dx: 52, c: '#a16207' },
        { k: 'ceramic', name: 'Sứ', dx: 156, c: '#e2e8f0' }
      ];
      if (dragTarget === 'k6b12_rack') drawActiveHalo(ctx, d.rack.x, d.rack.y, 70);
      ctx.save();
      ctx.fillStyle = isDark ? '#475569' : '#64748b';
      roundRect(ctx, d.rack.x - 196, d.rack.y - 10, 392, 14, 7, true, false);
      spoons.forEach(sp => {
        const sx = d.rack.x + sp.dx;
        const sy = d.rack.y;
        ctx.fillStyle = sp.c;
        roundRect(ctx, sx - 9, sy + 2, 18, 128, 8, true, false);
        // Heat-sensitive wax bead at tip
        ctx.fillStyle = d.heat[sp.k] > 50 ? '#ef4444' : '#f59e0b';
        ctx.beginPath(); ctx.arc(sx, sy + 14, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(sp.name, sx, sy - 18);
        ctx.fillStyle = d.heat[sp.k] > 50 ? '#ef4444' : sub;
        ctx.fillText(`${Math.round(d.heat[sp.k])}°C`, sx, sy - 34);
      });
      ctx.restore();
      drawReadoutPill(ctx, 500, 456, d.dipped ? 'Đã nhúng 4 thìa · Quan sát nhiệt độ truyền lên đầu thìa' : 'Kéo thanh giữ 4 thìa xuống nhúng vào nước nóng', d.run.compared ? 'success' : 'normal', isDark, 290);
    } else if (lid === 'k6_b12' && expId === 'tn2') {
      const activeSample = d.samples.find(x => x.id === d.selected);
      const lit = !!(activeSample && activeSample.cond);
      drawPhysBattery(ctx, 250, 255, 'Pin 3V', isDark);
      drawPhysBulb(ctx, 730, 255, lit ? 1 : 0, 'Đèn', isDark);
      ctx.save();
      ctx.strokeStyle = lit ? '#f59e0b' : (isDark ? '#64748b' : '#475569'); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(250, 230); ctx.lineTo(250, 175); ctx.lineTo(730, 175); ctx.lineTo(730, 230);
      ctx.moveTo(250, 280); ctx.lineTo(250, 315); ctx.lineTo(410, 315);
      ctx.moveTo(570, 315); ctx.lineTo(730, 315); ctx.lineTo(730, 280); ctx.stroke();
      // Alligator clips
      ctx.fillStyle = '#dc2626'; roundRect(ctx, 398, 307, 18, 16, 4, true, false);
      ctx.fillStyle = '#2563eb'; roundRect(ctx, 564, 307, 18, 16, 4, true, false);
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(71,85,105,0.45)';
      ctx.setLineDash([5, 4]); ctx.lineWidth = 2;
      roundRect(ctx, 418, 292, 144, 46, 8, false, true);
      ctx.setLineDash([]);
      if (!activeSample) {
        ctx.fillStyle = sub; ctx.font = `700 11.5px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText('Kéo mẫu vào đây', 490, 319);
      }
      ctx.restore();
      d.samples.forEach(sm => {
        const isGrabbed = dragTarget === `k6b12_sample_${sm.id}`;
        if (isGrabbed) drawActiveHalo(ctx, sm.x, sm.y, 58);
        ctx.save();
        ctx.fillStyle = d.selected === sm.id ? '#0369a1' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = d.tested[sm.id] ? '#10b981' : '#94a3b8'; ctx.lineWidth = 2;
        roundRect(ctx, sm.x - 72, sm.y - 24, 144, 48, 12, true, true);
        ctx.fillStyle = d.selected === sm.id ? '#fff' : txt; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(sm.label, sm.x, sm.y + 5);
        ctx.restore();
      });
    } else if (lid === 'k6_b13') {
      drawContactShadow(ctx, 475, 412, 100, 16, false);
      ctx.save();
      ctx.fillStyle = '#d6d3d1'; ctx.strokeStyle = '#78716c'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(390, 395); ctx.lineTo(410, 325); ctx.lineTo(515, 315); ctx.lineTo(560, 375); ctx.lineTo(530, 405); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (d.scratched) {
        ctx.strokeStyle = '#57534e'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(440, 345); ctx.lineTo(510, 362); ctx.stroke();
      }
      ctx.fillStyle = txt; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Đá vôi (CaCO₃)', 475, 434);
      ctx.restore();
      // Nail
      if (dragTarget === 'k6b13_nail') drawActiveHalo(ctx, d.nail.x, d.nail.y, 48);
      ctx.save(); ctx.translate(d.nail.x, d.nail.y); ctx.rotate(-0.4);
      ctx.fillStyle = '#64748b'; roundRect(ctx, -45, -5, 90, 10, 3, true, false);
      ctx.fillRect(-48, -14, 10, 28); ctx.restore();
      // Capped HCl bottle + Pipette
      drawReagentBottle(ctx, d.bottle, { labelMain: 'ACID HCl', formula: 'HCl 1 M', subNote: '100 mL', accent: '#f59e0b', capColor1: '#b45309', capColor2: '#fbbf24', capColor3: '#78350f' }, isDark);
      if (dragTarget === 'k6b13_pip') drawActiveHalo(ctx, d.pipette.x, d.pipette.y, 44);
      drawPipette(ctx, d.pipette, isDark);
      drawReadoutPill(ctx, 475, 464, d.run.fizzed ? 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑' : 'Vạch thử độ cứng rồi hút HCl nhỏ lên đá vôi', d.run.fizzed ? 'success' : 'normal', isDark, 290);
    } else if (lid === 'k6_b15' && expId === 'tn1') {
      // Retort stand + ring clamp + filter funnel + clear beaker
      drawRetortStand(ctx, { x: 405, y: 428, h: 270, armY: 222, clampX: 500, clampType: 'ring', ringW: 48 }, isDark);
      // Glass funnel + filter paper cone
      ctx.save();
      ctx.fillStyle = d.filtered > 0.1 ? '#b45309' : 'rgba(248,250,252,0.88)';
      ctx.beginPath(); ctx.moveTo(445, 194); ctx.lineTo(555, 194); ctx.lineTo(500, 266); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.68)' : '#475569'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(435, 188); ctx.lineTo(565, 188); ctx.lineTo(510, 272); ctx.lineTo(510, 312); ctx.lineTo(490, 312); ctx.lineTo(490, 272); ctx.closePath(); ctx.stroke();
      ctx.restore();
      drawGlassBeaker(ctx, { x: 500, y: 372, w: 108, h: 112, ml: d.filtered * 180, maxMl: 250, liquidColor: 'rgba(125,211,252,0.68)', liquidDeep: 'rgba(56,189,248,0.48)' }, isDark);
      if (d.mud.pouring) {
        drawPouringStream(ctx, d.mud.x + 30, d.mud.y - 10, 500, 200, 'rgba(146,64,14,0.72)', 4.5, nowMs);
      }
      if (dragTarget === 'k6b15_mud') drawActiveHalo(ctx, d.mud.x, d.mud.y, 56);
      drawGlassBeaker(ctx, { x: d.mud.x, y: d.mud.y, w: 86, h: 102, ml: d.mud.left * 180, maxMl: 250, angle: d.mud.angle, liquidColor: 'rgba(146,64,14,0.78)', liquidDeep: 'rgba(120,53,15,0.85)', label: 'Nước + Cát' }, isDark);
      drawReadoutPill(ctx, 500, 460, d.run.done ? 'Nước trong dưới cốc · Cát giữ trên giấy lọc' : 'Kéo cốc nước cát rót qua phễu lọc', d.run.done ? 'success' : 'normal', isDark, 265);
    } else if (lid === 'k6_b15' && expId === 'tn2') {
      // Retort stand + ring clamp + separatory funnel with stopper & PTFE stopcock + lower beaker
      drawRetortStand(ctx, { x: 392, y: 428, h: 295, armY: 235, clampX: 500, clampType: 'ring', ringW: 52 }, isDark);
      ctx.save();
      const wh = d.water * 62, oh = d.oil * 48;
      if (oh > 1) { ctx.fillStyle = 'rgba(250,204,21,0.82)'; ctx.fillRect(450, 250 - wh - oh, 100, oh); }
      if (wh > 1) { ctx.fillStyle = 'rgba(56,189,248,0.72)'; ctx.fillRect(450, 250 - wh, 100, wh); }
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(445, 130); ctx.lineTo(555, 130); ctx.lineTo(555, 225); ctx.lineTo(510, 290); ctx.lineTo(510, 332); ctx.lineTo(490, 332); ctx.lineTo(490, 290); ctx.lineTo(445, 225); ctx.closePath(); ctx.stroke();
      // Glass stopper
      ctx.fillStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(255,255,255,0.88)';
      roundRect(ctx, 480, 114, 40, 16, 4, true, true);
      // PTFE Stopcock valve
      ctx.fillStyle = d.valveOpen ? '#10b981' : '#ef4444';
      roundRect(ctx, 472, 295, 56, 18, 6, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 10px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.valveOpen ? 'MỞ' : 'KHÓA', 500, 308);
      ctx.restore();
      if (d.valveOpen && (d.water > 0 || d.oil > 0)) {
        drawPouringStream(ctx, 500, 332, 500, 396, d.water > 0 ? 'rgba(56,189,248,0.82)' : 'rgba(250,204,21,0.85)', 3.2, nowMs);
      }
      const lowerMl = (1 - d.water) * 120 + (1 - d.oil) * 60;
      drawGlassBeaker(ctx, { x: 500, y: 380, w: 108, h: 96, ml: lowerMl, maxMl: 200, liquidColor: d.oil < 0.92 ? 'rgba(250,204,21,0.72)' : 'rgba(56,189,248,0.68)', liquidDeep: d.oil < 0.92 ? 'rgba(234,179,8,0.62)' : 'rgba(14,165,233,0.52)' }, isDark);
      drawReadoutPill(ctx, 500, 460, d.run.separated ? 'Đã chiết tách riêng Dầu ăn & Nước!' : 'Mở khóa xả hết lớp nước dưới, rồi đóng khóa', d.run.separated ? 'success' : 'normal', isDark, 285);
    }
  }
};
