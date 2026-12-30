/* ==========================================================================
   SinHoLab v2.2 — Bài 27: Acetic acid (CH₃COOH) — 6 Thí nghiệm KHTN 9 SGK
   t1: Giấy quỳ tím → đỏ
   t2: Tác dụng kim loại Magnesium (Mg) → tan dần, sủi bọt khí H₂
   t3: Tác dụng bột CuO đen (đun nhẹ đèn cồn) → tan dần, dung dịch xanh lam
   t4: Trung hòa NaOH 10% + Phenolphthalein (hồng → mất màu)
   t5: Tác dụng đá vôi CaCO₃ + kiểm chứng khí CO₂ bằng đũa nhúng nước vôi trong Ca(OH)₂
   t6: Phản ứng Ester hóa: C₂H₅OH + CH₃COOH (xúc tác H₂SO₄ đặc, đun nóng) → Ethyl acetate tách lớp mùi thơm
   ========================================================================== */

const LabBai27 = {
  s: {},

  init(expId) {
    if (!expId || expId === 't1') {
      this.s.t1 = {
        bottle: { x: 245, y: 360, hx: 245, hy: 360, angle: 0, capOpen: false, capX: 245, capY: 274 },
        pipette: { x: 430, y: 366, hx: 430, hy: 366, fill: 0, squeezing: false, dropCooldown: 0 },
        watch: { x: 675, y: 416, drops: 0, redness: 0, targetRed: 0 },
        mgDone: false,
        run: { opened: false, sucked: false, reddened: false }
      };
    }
    if (!expId || expId === 't2') {
      this.s.t2 = {
        bottle: { x: 195, y: 360, hx: 195, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 195, capY: 274 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        tube: { x: 475, y: 334, ml: 0, targetMl: 2.0, solid: null, mgIn: false, reacting: false, done: false, popFlash: 0, temp: 25 },
        mgDish: { x: 670, y: 418, kind: 'mg', label: 'Mảnh Mg' },
        forceps: { x: 825, y: 418, hx: 825, hy: 418, holding: null },
        mgDone: false,
        run: { poured: false, mgAdded: false, reacted: false }
      };
    }
    if (!expId || expId === 't3') {
      this.s.t3 = {
        bottle: { x: 170, y: 360, hx: 170, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 170, capY: 274 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        cuoDish: { x: 325, y: 420, kind: 'cuo', label: 'Bột CuO đen' },
        tube: { x: 515, y: 334, ml: 0, targetMl: 2.0, solid: null, cuoIn: false, temp: 25, blueProgress: 0, noHeatTimer: 0, noHeatEgg: false, reacting: false, done: false },
        spatula: { x: 675, y: 422, hx: 675, hy: 422, hasCuO: false },
        lamp: { x: 795, y: 400, hx: 795, hy: 400, on: false },
        lighter: { x: 905, y: 400, hx: 905, hy: 400, on: false, spark: 0 },
        mgDone: false,
        run: { cuoAdded: false, poured: false, blueDone: false }
      };
    }
    if (!expId || expId === 't4') {
      this.s.t4 = {
        naoh: { x: 165, y: 360, hx: 165, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 165, capY: 274 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        pheno: { x: 315, y: 374, hx: 315, hy: 374, angle: 0, capOpen: false, capX: 315, capY: 306, dropCooldown: 0 },
        tube: { x: 505, y: 334, ml: 0, targetMl: 1.0, targetTag: '1 mL NaOH', naohMl: 0, acidMl: 0, hasPheno: false, pinkLevel: 0, neutralized: false, temp: 25 },
        acid: { x: 705, y: 360, hx: 705, hy: 360, angle: 0, capOpen: false, capX: 705, capY: 274 },
        pipette: { x: 855, y: 366, hx: 855, hy: 366, fill: 0, squeezing: false, dropCooldown: 0 },
        mgDone: false,
        run: { naohPoured: false, phenoAdded: false, neutralized: false }
      };
    }
    if (!expId || expId === 't5') {
      this.s.t5 = {
        bottle: { x: 165, y: 360, hx: 165, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 165, capY: 274 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        tube: { x: 425, y: 334, ml: 0, targetMl: 2.0, solid: null, stoneIn: false, reacting: false, done: false, temp: 25 },
        stoneDish: { x: 610, y: 418, kind: 'caco3', label: 'Đá vôi CaCO₃' },
        forceps: { x: 748, y: 426, hx: 748, hy: 426, holding: null },
        limeRod: { x: 858, y: 368, hx: 858, hy: 368, turbidity: 0 },
        mgDone: false,
        run: { stoneAdded: false, poured: false, co2Tested: false }
      };
    }
    if (!expId || expId === 't6') {
      this.s.t6 = {
        alcohol: { x: 132, y: 362, hx: 132, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 132, capY: 288 },
        acid: { x: 266, y: 362, hx: 266, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 266, capY: 288 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        h2so4: { x: 400, y: 374, hx: 400, hy: 374, angle: 0, capOpen: false, capX: 400, capY: 308, dropCooldown: 0 },
        tube: {
          x: 575, y: 334, ml: 0, targetMl: 1.5, targetTag: '1,5 mL', alcMl: 0, acidMl: 0, h2so4Drops: 0,
          temp: 25, esterLayer: 0, noCatTimer: 0, noCatWarned: false, done: false
        },
        lamp: { x: 785, y: 400, hx: 785, hy: 400, on: false },
        lighter: { x: 895, y: 400, hx: 895, hy: 400, on: false, spark: 0 },
        mgDone: false,
        run: { mixed: false, catalyst: false, esterFormed: false }
      };
    }
  },

  getChecklist(expId) {
    const d = this.s[expId];
    const r = d.run;
    if (expId === 't1') {
      return [
        { label: 'Mở nắp lọ Acetic acid 10%', done: !!r.opened },
        { label: 'Kéo ống hút nhúng vào lọ để hút acetic acid', done: !!r.sucked },
        { label: 'Nhỏ vài giọt acid lên giấy quỳ tím', done: !!r.reddened }
      ];
    }
    if (expId === 't2') {
      return [
        { label: 'Mở nắp & rót ~2 mL CH₃COOH 10% vào ống nghiệm', done: !!r.poured },
        { label: 'Dùng panh gắp mảnh Magnesium (Mg) thả vào ống', done: !!r.mgAdded },
        { label: 'Quan sát Mg tan dần và sủi bọt khí H₂', done: !!r.reacted }
      ];
    }
    if (expId === 't3') {
      return [
        { label: 'Dùng thìa lấy bột CuO đen cho vào ống nghiệm', done: !!r.cuoAdded },
        { label: 'Rót ~2 mL CH₃COOH 10% vào ống nghiệm', done: !!r.poured },
        { label: 'Bật đèn cồn & đun nhẹ đến khi tạo dung dịch xanh lam', done: !!r.blueDone }
      ];
    }
    if (expId === 't4') {
      return [
        { label: 'Mở nắp & rót ~1 mL NaOH 10% vào ống nghiệm', done: !!r.naohPoured },
        { label: 'Nhỏ vài giọt Phenolphthalein (dung dịch hóa hồng)', done: !!r.phenoAdded },
        { label: 'Hút CH₃COOH 10% nhỏ từ từ đến khi mất màu hồng', done: !!r.neutralized }
      ];
    }
    if (expId === 't5') {
      return [
        { label: 'Dùng panh gắp mẫu đá vôi CaCO₃ thả vào ống nghiệm', done: !!r.stoneAdded },
        { label: 'Rót CH₃COOH 10% hòa tan đá vôi sủi bọt khí', done: !!r.poured },
        { label: 'Đưa đũa nhúng Ca(OH)₂ lên miệng ống kiểm chứng khí CO₂', done: !!r.co2Tested }
      ];
    }
    return [
      { label: 'Rót ~1,5 mL C₂H₅OH và ~1,5 mL CH₃COOH đặc vào ống', done: !!r.mixed },
      { label: 'Nhỏ vài giọt xúc tác H₂SO₄ đặc vào hỗn hợp', done: !!r.catalyst },
      { label: 'Bật đèn cồn đun nóng nhẹ tạo lớp Ethyl acetate mùi thơm', done: !!r.esterFormed }
    ];
  },

  // Unlock Quiz button as soon as the current test (or any test in Bài 27) is completed!
  isCompleted(expId, unlocked) {
    return this.isTabDone(expId, unlocked);
  },

  isAllTestsCompleted(unlocked) {
    return ['b27_litmus', 'b27_mg', 'b27_cuo', 'b27_naoh', 'b27_caco3', 'b27_ester'].every(k => unlocked[k]);
  },

  isTabDone(expId, unlocked) {
    const map = { t1: 'b27_litmus', t2: 'b27_mg', t3: 'b27_cuo', t4: 'b27_naoh', t5: 'b27_caco3', t6: 'b27_ester' };
    return !!unlocked[map[expId]];
  },

  getNextStep(expId) {
    const d = this.s[expId], r = d.run;
    if (expId === 't1') {
      if (!d.bottle.capOpen && d.pipette.fill < 0.1 && !r.reddened) return { text: 'Chạm vào nắp lọ Acetic acid 10% để mở nắp.', from: { x: d.bottle.capX, y: d.bottle.capY }, to: null };
      if (d.pipette.fill < 0.1 && !r.reddened) return { text: 'Kéo ống hút nhỏ giọt nhúng vào miệng lọ Acetic acid để hút dung dịch.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: d.bottle.x, y: d.bottle.y - 82 } };
      if (!r.reddened) return { text: 'Kéo đầu ống hút lên trên mẩu giấy quỳ tím để nhỏ vài giọt acid.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: d.watch.x, y: d.watch.y - 85 } };
      return { text: 'Giấy quỳ tím đã hóa đỏ! Chuyển sang Phép thử 2 (+ Mg) trên thanh trên hoặc mở Câu hỏi.', from: null, to: null };
    }
    if (expId === 't2') {
      if (!d.bottle.capOpen && d.tube.ml < 1.75) return { text: 'Chạm nắp lọ CH₃COOH 10% để mở nắp.', from: { x: d.bottle.capX, y: d.bottle.capY }, to: null };
      if (d.tube.ml < 1.75) return { text: `Kéo lọ CH₃COOH 10% lên miệng ống nghiệm rót tới vạch 2,0 mL (hiện có ${fmtMl(d.tube.ml)} / 2,0 mL).`, from: { x: d.bottle.x, y: d.bottle.y }, to: { x: d.tube.x - 45, y: d.tube.y - 150 } };
      if (!d.forceps.holding && !d.tube.mgIn) return { text: 'Kéo panh kẹp lại đĩa Mg để gắp một mảnh kim loại Mg.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.mgDish.x + 48, y: d.mgDish.y } };
      if (d.forceps.holding) return { text: 'Kéo panh đang kẹp mảnh Mg lên miệng ống nghiệm rồi thả ra.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.tube.x + 48, y: d.tube.y - 110 } };
      return { text: 'Mảnh Mg tan dần và có bọt khí H₂! Chuyển sang Phép thử 3 (+ CuO).', from: null, to: null };
    }
    if (expId === 't3') {
      if (!d.spatula.hasCuO && !d.tube.cuoIn) return { text: 'Kéo thìa thủy tinh chạm vào đĩa bột CuO màu đen để lấy 1/3 thìa bột.', from: { x: d.spatula.x, y: d.spatula.y }, to: { x: d.cuoDish.x + 48, y: d.cuoDish.y } };
      if (d.spatula.hasCuO) return { text: 'Kéo thìa bột CuO lên miệng ống nghiệm rồi thả vào đáy ống.', from: { x: d.spatula.x, y: d.spatula.y }, to: { x: d.tube.x + 46, y: d.tube.y - 112 } };
      if (!d.bottle.capOpen && d.tube.ml < 1.75) return { text: 'Chạm nắp lọ CH₃COOH 10% để mở nắp.', from: { x: d.bottle.capX, y: d.bottle.capY }, to: null };
      if (d.tube.ml < 1.75) return { text: `Kéo lọ CH₃COOH 10% lên miệng ống nghiệm rót tới vạch 2,0 mL (hiện có ${fmtMl(d.tube.ml)} / 2,0 mL).`, from: { x: d.bottle.x, y: d.bottle.y }, to: { x: d.tube.x - 48, y: d.tube.y - 150 } };
      if (!d.lamp.on && !r.blueDone) {
        if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa trước khi châm đèn cồn.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
        return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
      }
      if (!r.blueDone) return { text: 'Kéo đèn cồn đang cháy lại gần đáy ống nghiệm để đun nhẹ.', from: { x: d.lamp.x, y: d.lamp.y }, to: { x: d.tube.x, y: d.tube.y + 135 } };
      return { text: 'Bột CuO đen tan dần tạo dung dịch màu xanh! Sang Phép thử 4 (+ NaOH).', from: null, to: null };
    }
    if (expId === 't4') {
      if (!d.naoh.capOpen && d.tube.naohMl < 0.85) return { text: 'Chạm nắp lọ NaOH 10% để mở nắp.', from: { x: d.naoh.capX, y: d.naoh.capY }, to: null };
      if (d.tube.naohMl < 0.85) return { text: `Kéo lọ NaOH 10% lên miệng ống nghiệm rót tới vạch 1,0 mL (hiện có ${fmtMl(d.tube.naohMl)} / 1,0 mL).`, from: { x: d.naoh.x, y: d.naoh.y }, to: { x: d.tube.x - 48, y: d.tube.y - 150 } };
      if (!d.pheno.capOpen && !d.tube.hasPheno) return { text: 'Chạm nắp lọ Phenolphthalein để mở nắp.', from: { x: d.pheno.capX, y: d.pheno.capY }, to: null };
      if (!d.tube.hasPheno) return { text: 'Kéo lọ Phenolphthalein lên miệng ống nghiệm nhỏ vài giọt để dung dịch hóa hồng.', from: { x: d.pheno.x, y: d.pheno.y }, to: { x: d.tube.x - 42, y: d.tube.y - 148 } };
      if (!d.acid.capOpen && d.pipette.fill < 0.1 && !r.neutralized) return { text: 'Chạm nắp lọ CH₃COOH 10% bên phải để mở nắp.', from: { x: d.acid.capX, y: d.acid.capY }, to: null };
      if (d.pipette.fill < 0.1 && !r.neutralized) return { text: 'Kéo ống hút nhỏ giọt nhúng vào lọ CH₃COOH 10% để hút dung dịch.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: d.acid.x, y: d.acid.y - 82 } };
      if (!r.neutralized) return { text: 'Kéo đầu ống hút lên miệng ống nghiệm màu hồng để nhỏ từ từ CH₃COOH tới khi mất màu.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: d.tube.x, y: d.tube.y - 140 } };
      return { text: 'Dung dịch đã mất màu hồng hoàn toàn! Sang Phép thử 5 (+ Đá vôi CaCO₃).', from: null, to: null };
    }
    if (expId === 't5') {
      if (!d.forceps.holding && !d.tube.stoneIn) return { text: 'Kéo panh kẹp lại đĩa đá vôi để gắp mẫu CaCO₃.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.stoneDish.x + 48, y: d.stoneDish.y } };
      if (d.forceps.holding) return { text: 'Kéo panh kẹp đá vôi lên miệng ống nghiệm rồi thả vào.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.tube.x + 48, y: d.tube.y - 110 } };
      if (!d.bottle.capOpen && d.tube.ml < 1.75) return { text: 'Chạm nắp lọ CH₃COOH 10% để mở nắp.', from: { x: d.bottle.capX, y: d.bottle.capY }, to: null };
      if (d.tube.ml < 1.75) return { text: `Kéo lọ CH₃COOH 10% lên miệng ống nghiệm rót tới vạch 2,0 mL (hiện có ${fmtMl(d.tube.ml)} / 2,0 mL).`, from: { x: d.bottle.x, y: d.bottle.y }, to: { x: d.tube.x - 48, y: d.tube.y - 150 } };
      if (!r.co2Tested) return { text: 'Kéo đũa thủy tinh có giọt nước vôi trong Ca(OH)₂ lên miệng ống để thử khí CO₂!', from: { x: d.limeRod.x, y: d.limeRod.y }, to: { x: d.tube.x + 54, y: d.tube.y - 102 } };
      return { text: 'Giọt nước vôi trong hóa đục trắng chứng tỏ có khí CO₂! Sang mục 6. Tạo mùi Ester.', from: null, to: null };
    }
    // t6: Esterification
    if (!d.alcohol.capOpen && d.tube.alcMl < 1.3) return { text: 'Chạm nắp xanh lọ Cồn (C₂H₅OH) để mở nắp.', from: { x: d.alcohol.capX, y: d.alcohol.capY }, to: null };
    if (d.tube.alcMl < 1.3) return { text: `Kéo lọ Cồn lên miệng ống nghiệm rót 1,5 mL (hiện có ${fmtMl(d.tube.alcMl)} / 1,5 mL).`, from: { x: d.alcohol.x, y: d.alcohol.y }, to: { x: d.tube.x - 48, y: d.tube.y - 148 } };
    if (!d.acid.capOpen && d.tube.acidMl < 1.3) return { text: 'Chạm nắp lọ Acetic acid (CH₃COOH) để mở nắp.', from: { x: d.acid.capX, y: d.acid.capY }, to: null };
    if (d.tube.acidMl < 1.3) return { text: `Kéo lọ Acetic acid lên miệng ống nghiệm rót thêm 1,5 mL (hiện có ${fmtMl(d.tube.acidMl)} / 1,5 mL).`, from: { x: d.acid.x, y: d.acid.y }, to: { x: d.tube.x - 48, y: d.tube.y - 148 } };
    if (!d.h2so4.capOpen && d.tube.h2so4Drops < 3) return { text: 'Chạm nắp đỏ lọ H₂SO₄ đặc để mở nắp.', from: { x: d.h2so4.capX, y: d.h2so4.capY }, to: null };
    if (d.tube.h2so4Drops < 3) return { text: 'Kéo lọ H₂SO₄ đặc lên miệng ống nghiệm nhỏ từ từ vài giọt làm xúc tác.', from: { x: d.h2so4.x, y: d.h2so4.y }, to: { x: d.tube.x - 42, y: d.tube.y - 145 } };
    if (!d.lamp.on && !r.esterFormed) {
      if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa châm đèn cồn.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
      return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
    }
    if (!r.esterFormed) return { text: 'Kéo đèn cồn đun nóng nhẹ đáy ống nghiệm để tạo ester Ethyl acetate mùi thơm tách lớp!', from: { x: d.lamp.x, y: d.lamp.y }, to: { x: d.tube.x, y: d.tube.y + 136 } };
    return { text: 'Hoàn thành phản ứng Ester hóa! Lớp ethyl acetate mùi thơm nổi lên trên.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (expId === 't1') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 48 * pad, 38 * pad)) {
        d.bottle.capOpen = !d.bottle.capOpen;
        if (d.bottle.capOpen) d.run.opened = true;
        LabAudio.playGlassClick();
        helpers.showToast(d.bottle.capOpen ? 'Đã mở nắp lọ CH₃COOH 10%' : 'Đã đậy nắp lọ CH₃COOH 10%', 'info');
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 48 * pad, 165 * pad)) return { target: 'b27_1_pip', obj: d.pipette };
      return null;
    }
    if (expId === 't2') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 48 * pad, 38 * pad)) {
        d.bottle.capOpen = !d.bottle.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.bottle.x, d.bottle.y, 92 * pad, 165 * pad)) return { target: 'b27_2_bottle', obj: d.bottle };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 130 * pad, 56 * pad)) return { target: 'b27_2_forceps', obj: d.forceps };
      return null;
    }
    if (expId === 't3') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 48 * pad, 38 * pad)) {
        d.bottle.capOpen = !d.bottle.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.bottle.x, d.bottle.y, 92 * pad, 165 * pad)) return { target: 'b27_3_bottle', obj: d.bottle };
      if (helpers.hitBox(p.x, p.y, d.spatula.x, d.spatula.y, 135 * pad, 50 * pad)) return { target: 'b27_3_spatula', obj: d.spatula };
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) return { target: 'b27_3_lighter', obj: d.lighter };
      if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 92 * pad, 115 * pad)) return { target: 'b27_3_lamp', obj: d.lamp };
      return null;
    }
    if (expId === 't4') {
      if (helpers.hitBox(p.x, p.y, d.naoh.capX, d.naoh.capY, 48 * pad, 38 * pad)) {
        d.naoh.capOpen = !d.naoh.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.pheno.capX, d.pheno.capY, 48 * pad, 38 * pad)) {
        d.pheno.capOpen = !d.pheno.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.acid.capX, d.acid.capY, 48 * pad, 38 * pad)) {
        d.acid.capOpen = !d.acid.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.naoh.x, d.naoh.y, 90 * pad, 162 * pad)) return { target: 'b27_4_naoh', obj: d.naoh };
      if (helpers.hitBox(p.x, p.y, d.pheno.x, d.pheno.y, 76 * pad, 138 * pad)) return { target: 'b27_4_pheno', obj: d.pheno };
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 48 * pad, 165 * pad)) return { target: 'b27_4_pip', obj: d.pipette };
      return null;
    }
    if (expId === 't5') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 48 * pad, 38 * pad)) {
        d.bottle.capOpen = !d.bottle.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.bottle.x, d.bottle.y, 92 * pad, 165 * pad)) return { target: 'b27_5_bottle', obj: d.bottle };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 130 * pad, 56 * pad)) return { target: 'b27_5_forceps', obj: d.forceps };
      if (helpers.hitBox(p.x, p.y, d.limeRod.x, d.limeRod.y, 130 * pad, 52 * pad)) return { target: 'b27_5_limerod', obj: d.limeRod };
      return null;
    }
    if (expId === 't6') {
      if (helpers.hitBox(p.x, p.y, d.alcohol.capX, d.alcohol.capY, 46 * pad, 36 * pad)) {
        d.alcohol.capOpen = !d.alcohol.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.acid.capX, d.acid.capY, 46 * pad, 36 * pad)) {
        d.acid.capOpen = !d.acid.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.h2so4.capX, d.h2so4.capY, 46 * pad, 36 * pad)) {
        d.h2so4.capOpen = !d.h2so4.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.alcohol.x, d.alcohol.y, 82 * pad, 152 * pad)) return { target: 'b27_6_alc', obj: d.alcohol };
      if (helpers.hitBox(p.x, p.y, d.acid.x, d.acid.y, 82 * pad, 152 * pad)) return { target: 'b27_6_acid', obj: d.acid };
      if (helpers.hitBox(p.x, p.y, d.h2so4.x, d.h2so4.y, 74 * pad, 136 * pad)) return { target: 'b27_6_h2so4', obj: d.h2so4 };
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) return { target: 'b27_6_lighter', obj: d.lighter };
      if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 92 * pad, 115 * pad)) return { target: 'b27_6_lamp', obj: d.lamp };
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'b27_1_pip') { this.s.t1.pipette.x = nx; this.s.t1.pipette.y = ny; }
    else if (target === 'b27_2_bottle') { this.s.t2.bottle.x = nx; this.s.t2.bottle.y = ny; }
    else if (target === 'b27_2_forceps') { this.s.t2.forceps.x = nx; this.s.t2.forceps.y = ny; }
    else if (target === 'b27_3_bottle') { this.s.t3.bottle.x = nx; this.s.t3.bottle.y = ny; }
    else if (target === 'b27_3_spatula') { this.s.t3.spatula.x = nx; this.s.t3.spatula.y = ny; }
    else if (target === 'b27_3_lighter') { this.s.t3.lighter.x = nx; this.s.t3.lighter.y = ny; }
    else if (target === 'b27_3_lamp') { this.s.t3.lamp.x = nx; this.s.t3.lamp.y = ny; }
    else if (target === 'b27_4_naoh') { this.s.t4.naoh.x = nx; this.s.t4.naoh.y = ny; }
    else if (target === 'b27_4_pheno') { this.s.t4.pheno.x = nx; this.s.t4.pheno.y = ny; }
    else if (target === 'b27_4_pip') { this.s.t4.pipette.x = nx; this.s.t4.pipette.y = ny; }
    else if (target === 'b27_5_bottle') { this.s.t5.bottle.x = nx; this.s.t5.bottle.y = ny; }
    else if (target === 'b27_5_forceps') { this.s.t5.forceps.x = nx; this.s.t5.forceps.y = ny; }
    else if (target === 'b27_5_limerod') { this.s.t5.limeRod.x = nx; this.s.t5.limeRod.y = ny; }
    else if (target === 'b27_6_alc') { this.s.t6.alcohol.x = nx; this.s.t6.alcohol.y = ny; }
    else if (target === 'b27_6_acid') { this.s.t6.acid.x = nx; this.s.t6.acid.y = ny; }
    else if (target === 'b27_6_h2so4') { this.s.t6.h2so4.x = nx; this.s.t6.h2so4.y = ny; }
    else if (target === 'b27_6_lighter') { this.s.t6.lighter.x = nx; this.s.t6.lighter.y = ny; }
    else if (target === 'b27_6_lamp') { this.s.t6.lamp.x = nx; this.s.t6.lamp.y = ny; }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'b27_2_forceps' && this.s.t2.forceps.holding === 'mg') {
      const f = this.s.t2.forceps, tu = this.s.t2.tube;
      if (helpers.hitBox(f.x - 52, f.y, tu.x, tu.y - 90, 82, 110) && (!tu.mgIn || tu.done)) {
        f.holding = null; tu.mgIn = true; tu.done = false; this.s.t2.run.mgAdded = true;
        tu.solid = { kind: 'mg', y: tu.y - 92, amount: 1.0 };
        LabAudio.playMetalClink();
      }
    } else if (target === 'b27_3_spatula' && this.s.t3.spatula.hasCuO) {
      const sp = this.s.t3.spatula, tu = this.s.t3.tube;
      if (helpers.hitBox(sp.x - 48, sp.y, tu.x, tu.y - 90, 84, 110) && !tu.cuoIn) {
        sp.hasCuO = false; tu.cuoIn = true; this.s.t3.run.cuoAdded = true;
        tu.solid = { kind: 'cuo', y: tu.y + 82, amount: 1.0 };
        LabAudio.playGlassClick();
        helpers.showToast('Đã cho 1/3 thìa bột CuO đen vào ống nghiệm', 'info');
      }
    } else if (target === 'b27_3_lighter' && !moved) {
      const l = this.s.t3.lighter; l.on = !l.on;
      if (l.on) { l.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'b27_3_lamp' && !moved) {
      if (this.s.t3.lamp.on) { this.s.t3.lamp.on = false; LabAudio.playGlassClick(); }
      else helpers.showToast('Hãy bật bật lửa rồi kéo lại gần bấc đèn cồn để châm lửa!', 'info');
    } else if (target === 'b27_5_forceps' && this.s.t5.forceps.holding === 'caco3') {
      const f = this.s.t5.forceps, tu = this.s.t5.tube;
      if (helpers.hitBox(f.x - 52, f.y, tu.x, tu.y - 90, 82, 110) && (!tu.stoneIn || tu.done)) {
        f.holding = null; tu.stoneIn = true; tu.done = false; this.s.t5.run.stoneAdded = true;
        tu.solid = { kind: 'caco3', y: tu.y - 92, amount: 1.0 };
        LabAudio.playMetalClink();
      }
    } else if (target === 'b27_6_lighter' && !moved) {
      const l = this.s.t6.lighter; l.on = !l.on;
      if (l.on) { l.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'b27_6_lamp' && !moved) {
      if (this.s.t6.lamp.on) { this.s.t6.lamp.on = false; LabAudio.playGlassClick(); }
      else helpers.showToast('Hãy bật bật lửa rồi kéo lại gần bấc đèn cồn để châm lửa!', 'info');
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s[expId];
    if (expId === 't1') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 44, 34)) return { text: d.bottle.capOpen ? 'Nắp lọ (Chạm đậy)' : 'Nắp lọ (Chạm mở)', x: d.bottle.capX, y: d.bottle.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 44, 155)) return { text: 'Ống hút nhỏ giọt (Kéo hút & nhỏ acid)', x: d.pipette.x, y: d.pipette.y - 88, grab: true };
      if (helpers.hitBox(p.x, p.y, d.watch.x, d.watch.y, 170, 62)) return { text: 'Mặt kính đồng hồ đựng giấy quỳ tím', x: d.watch.x, y: d.watch.y - 42, grab: false };
    } else if (expId === 't2') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 44, 34)) return { text: d.bottle.capOpen ? 'Nắp lọ (Chạm đậy)' : 'Nắp lọ (Chạm mở)', x: d.bottle.capX, y: d.bottle.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.bottle.x, d.bottle.y, 86, 158)) return { text: 'Acetic acid 10% (Kéo để rót)', x: d.bottle.x, y: d.bottle.y - 95, grab: true };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 126, 52)) return { text: 'Panh kẹp inox (Gắp mảnh Magnesium)', x: d.forceps.x, y: d.forceps.y - 34, grab: true };
    } else if (expId === 't3') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 44, 34)) return { text: d.bottle.capOpen ? 'Nắp lọ (Chạm đậy)' : 'Nắp lọ (Chạm mở)', x: d.bottle.capX, y: d.bottle.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.bottle.x, d.bottle.y, 86, 158)) return { text: 'Acetic acid 10%', x: d.bottle.x, y: d.bottle.y - 95, grab: true };
      if (helpers.hitBox(p.x, p.y, d.spatula.x, d.spatula.y, 128, 46)) return { text: 'Thìa thủy tinh (Lấy bột CuO đen)', x: d.spatula.x, y: d.spatula.y - 30, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm đèn cồn)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 84, 108)) return { text: d.lamp.on ? 'Đèn cồn đang cháy (Kéo đun nóng)' : 'Đèn cồn (Dùng bật lửa để châm)', x: d.lamp.x, y: d.lamp.y - 68, grab: true };
    } else if (expId === 't4') {
      if (helpers.hitBox(p.x, p.y, d.naoh.capX, d.naoh.capY, 44, 34)) return { text: 'Nắp lọ NaOH 10%', x: d.naoh.capX, y: d.naoh.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.pheno.capX, d.pheno.capY, 44, 34)) return { text: 'Nắp lọ Phenolphthalein', x: d.pheno.capX, y: d.pheno.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.acid.capX, d.acid.capY, 44, 34)) return { text: 'Nắp lọ CH₃COOH 10%', x: d.acid.capX, y: d.acid.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.naoh.x, d.naoh.y, 84, 155)) return { text: 'Dung dịch NaOH 10%', x: d.naoh.x, y: d.naoh.y - 95, grab: true };
      if (helpers.hitBox(p.x, p.y, d.pheno.x, d.pheno.y, 72, 130)) return { text: 'Chất chỉ thị Phenolphthalein', x: d.pheno.x, y: d.pheno.y - 84, grab: true };
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 44, 155)) return { text: 'Ống hút nhỏ giọt (Hút & nhỏ CH₃COOH)', x: d.pipette.x, y: d.pipette.y - 88, grab: true };
    } else if (expId === 't5') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 44, 34)) return { text: d.bottle.capOpen ? 'Nắp lọ (Chạm đậy)' : 'Nắp lọ (Chạm mở)', x: d.bottle.capX, y: d.bottle.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.bottle.x, d.bottle.y, 86, 158)) return { text: 'Acetic acid 10%', x: d.bottle.x, y: d.bottle.y - 95, grab: true };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 126, 52)) return { text: 'Panh kẹp inox (Gắp đá vôi CaCO₃)', x: d.forceps.x, y: d.forceps.y - 34, grab: true };
      if (helpers.hitBox(p.x, p.y, d.limeRod.x, d.limeRod.y, 126, 48)) return { text: 'Đũa thủy tinh nhúng nước vôi trong Ca(OH)₂ (Thử khí CO₂)', x: d.limeRod.x, y: d.limeRod.y - 30, grab: true };
    } else if (expId === 't6') {
      if (helpers.hitBox(p.x, p.y, d.alcohol.capX, d.alcohol.capY, 42, 34)) return { text: 'Nắp lọ C₂H₅OH', x: d.alcohol.capX, y: d.alcohol.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.acid.capX, d.acid.capY, 42, 34)) return { text: 'Nắp lọ CH₃COOH đặc', x: d.acid.capX, y: d.acid.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.h2so4.capX, d.h2so4.capY, 42, 34)) return { text: 'Nắp lọ H₂SO₄ đặc', x: d.h2so4.capX, y: d.h2so4.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.alcohol.x, d.alcohol.y, 78, 148)) return { text: 'Ethylic alcohol (C₂H₅OH)', x: d.alcohol.x, y: d.alcohol.y - 92, grab: true };
      if (helpers.hitBox(p.x, p.y, d.acid.x, d.acid.y, 78, 148)) return { text: 'Acetic acid nguyên chất (CH₃COOH)', x: d.acid.x, y: d.acid.y - 92, grab: true };
      if (helpers.hitBox(p.x, p.y, d.h2so4.x, d.h2so4.y, 70, 130)) return { text: 'Sulfuric acid đặc (H₂SO₄ đặc · Xúc tác)', x: d.h2so4.x, y: d.h2so4.y - 84, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm đèn cồn)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 84, 108)) return { text: d.lamp.on ? 'Đèn cồn đang cháy (Kéo đun nóng)' : 'Đèn cồn (Dùng bật lửa để châm)', x: d.lamp.x, y: d.lamp.y - 68, grab: true };
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s[expId];
    if (expId === 't1') {
      if (ad.phase === 0) {
        if (ad.t > 0.65) { d.bottle.capOpen = true; d.run.opened = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        d.pipette.x = damp(d.pipette.x, d.bottle.x, 3.0, dt);
        d.pipette.y = damp(d.pipette.y, d.bottle.y - 108, 3.0, dt);
        if (d.pipette.fill >= 0.85 && ad.t > 0.9) { ad.phase = 2; ad.t = 0; }
      } else if (ad.phase === 2) {
        d.pipette.x = damp(d.pipette.x, d.watch.x, 2.8, dt);
        d.pipette.y = damp(d.pipette.y, d.watch.y - 104, 2.8, dt);
        if (d.watch.redness > 0.85 && ad.t > 1.6) helpers.stopAutoDemo();
      }
      return;
    }
    if (expId === 't2') {
      if (ad.phase === 0) {
        if (ad.t > 0.65) { d.bottle.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        d.bottle.x = damp(d.bottle.x, d.tube.x - 52, 2.8, dt); d.bottle.y = damp(d.bottle.y, d.tube.y - 152, 2.8, dt);
        if (d.tube.ml >= 2.0) { ad.phase = 2; ad.t = 0; }
      } else if (ad.phase === 2) {
        d.bottle.x = damp(d.bottle.x, d.bottle.hx, 3.2, dt); d.bottle.y = damp(d.bottle.y, d.bottle.hy, 3.2, dt);
        d.forceps.x = damp(d.forceps.x, d.mgDish.x + 52, 2.8, dt); d.forceps.y = damp(d.forceps.y, d.mgDish.y, 2.8, dt);
        if (d.forceps.holding === 'mg' && ad.t > 0.85) { ad.phase = 3; ad.t = 0; }
      } else if (ad.phase === 3) {
        d.forceps.x = damp(d.forceps.x, d.tube.x + 50, 2.8, dt); d.forceps.y = damp(d.forceps.y, d.tube.y - 110, 2.8, dt);
        if (Math.hypot(d.forceps.x - (d.tube.x + 50), d.forceps.y - (d.tube.y - 110)) < 16 && d.forceps.holding) {
          d.forceps.holding = null; d.tube.mgIn = true; d.run.mgAdded = true;
          d.tube.solid = { kind: 'mg', y: d.tube.y - 92, amount: 1.0 };
          LabAudio.playMetalClink(); ad.phase = 4; ad.t = 0;
        }
      } else if (ad.phase === 4) {
        d.forceps.x = damp(d.forceps.x, d.forceps.hx, 3.2, dt); d.forceps.y = damp(d.forceps.y, d.forceps.hy, 3.2, dt);
        if (ad.t > 2.2) helpers.stopAutoDemo();
      }
      return;
    }
    if (expId === 't3') {
      if (ad.phase === 0) {
        d.spatula.x = damp(d.spatula.x, d.cuoDish.x + 48, 2.8, dt); d.spatula.y = damp(d.spatula.y, d.cuoDish.y, 2.8, dt);
        if (d.spatula.hasCuO && ad.t > 0.85) { ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        d.spatula.x = damp(d.spatula.x, d.tube.x + 46, 2.8, dt); d.spatula.y = damp(d.spatula.y, d.tube.y - 112, 2.8, dt);
        if (Math.hypot(d.spatula.x - (d.tube.x + 46), d.spatula.y - (d.tube.y - 112)) < 16 && d.spatula.hasCuO) {
          d.spatula.hasCuO = false; d.tube.cuoIn = true; d.run.cuoAdded = true;
          d.tube.solid = { kind: 'cuo', y: d.tube.y + 82, amount: 1.0 };
          LabAudio.playGlassClick(); d.bottle.capOpen = true; ad.phase = 2; ad.t = 0;
        }
      } else if (ad.phase === 2) {
        d.spatula.x = damp(d.spatula.x, d.spatula.hx, 3.2, dt); d.spatula.y = damp(d.spatula.y, d.spatula.hy, 3.2, dt);
        d.bottle.x = damp(d.bottle.x, d.tube.x - 52, 2.8, dt); d.bottle.y = damp(d.bottle.y, d.tube.y - 152, 2.8, dt);
        if (d.tube.ml >= 2.0) { ad.phase = 3; ad.t = 0; }
      } else if (ad.phase === 3) {
        d.bottle.x = damp(d.bottle.x, d.bottle.hx, 3.2, dt); d.bottle.y = damp(d.bottle.y, d.bottle.hy, 3.2, dt);
        if (!d.lamp.on && !d.run.blueDone) {
          if (!d.lighter.on && ad.t > 0.4) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); }
          if (d.lighter.on) {
            d.lighter.x = damp(d.lighter.x, d.lamp.x + 4, 4.2, dt); d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.2, dt);
          }
        }
        if (d.lamp.on) {
          d.lighter.on = false;
          d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.0, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.0, dt);
          d.lamp.x = damp(d.lamp.x, d.tube.x, 2.6, dt); d.lamp.y = damp(d.lamp.y, d.tube.y + 148, 2.6, dt);
        }
        if (d.tube.blueProgress >= 0.92 && ad.t > 2.6) { d.lamp.on = false; helpers.stopAutoDemo(); }
      }
      return;
    }
    if (expId === 't4') {
      if (ad.phase === 0) {
        if (ad.t > 0.65) { d.naoh.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        d.naoh.x = damp(d.naoh.x, d.tube.x - 50, 2.8, dt); d.naoh.y = damp(d.naoh.y, d.tube.y - 150, 2.8, dt);
        if (d.tube.naohMl >= 1.0) { d.pheno.capOpen = true; ad.phase = 2; ad.t = 0; }
      } else if (ad.phase === 2) {
        d.naoh.x = damp(d.naoh.x, d.naoh.hx, 3.2, dt); d.naoh.y = damp(d.naoh.y, d.naoh.hy, 3.2, dt);
        d.pheno.x = damp(d.pheno.x, d.tube.x - 42, 2.8, dt); d.pheno.y = damp(d.pheno.y, d.tube.y - 148, 2.8, dt);
        if (d.tube.hasPheno && ad.t > 1.2) { d.acid.capOpen = true; ad.phase = 3; ad.t = 0; }
      } else if (ad.phase === 3) {
        d.pheno.x = damp(d.pheno.x, d.pheno.hx, 3.2, dt); d.pheno.y = damp(d.pheno.y, d.pheno.hy, 3.2, dt);
        d.pipette.x = damp(d.pipette.x, d.acid.x, 2.8, dt); d.pipette.y = damp(d.pipette.y, d.acid.y - 108, 2.8, dt);
        if (d.pipette.fill >= 0.9 && ad.t > 0.9) { ad.phase = 4; ad.t = 0; }
      } else if (ad.phase === 4) {
        d.pipette.x = damp(d.pipette.x, d.tube.x, 2.8, dt); d.pipette.y = damp(d.pipette.y, d.tube.y - 148, 2.8, dt);
        if (d.tube.neutralized && ad.t > 1.6) helpers.stopAutoDemo();
      }
      return;
    }
    if (expId === 't5') {
      if (ad.phase === 0) {
        d.forceps.x = damp(d.forceps.x, d.stoneDish.x + 52, 2.8, dt); d.forceps.y = damp(d.forceps.y, d.stoneDish.y, 2.8, dt);
        if (d.forceps.holding === 'caco3' && ad.t > 0.85) { ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        d.forceps.x = damp(d.forceps.x, d.tube.x + 50, 2.8, dt); d.forceps.y = damp(d.forceps.y, d.tube.y - 110, 2.8, dt);
        if (Math.hypot(d.forceps.x - (d.tube.x + 50), d.forceps.y - (d.tube.y - 110)) < 16 && d.forceps.holding) {
          d.forceps.holding = null; d.tube.stoneIn = true; d.run.stoneAdded = true;
          d.tube.solid = { kind: 'caco3', y: d.tube.y - 92, amount: 1.0 };
          LabAudio.playMetalClink(); d.bottle.capOpen = true; ad.phase = 2; ad.t = 0;
        }
      } else if (ad.phase === 2) {
        d.forceps.x = damp(d.forceps.x, d.forceps.hx, 3.2, dt); d.forceps.y = damp(d.forceps.y, d.forceps.hy, 3.2, dt);
        d.bottle.x = damp(d.bottle.x, d.tube.x - 52, 2.8, dt); d.bottle.y = damp(d.bottle.y, d.tube.y - 152, 2.8, dt);
        if (d.tube.ml >= 2.0) { ad.phase = 3; ad.t = 0; }
      } else if (ad.phase === 3) {
        d.bottle.x = damp(d.bottle.x, d.bottle.hx, 3.2, dt); d.bottle.y = damp(d.bottle.y, d.bottle.hy, 3.2, dt);
        d.limeRod.x = damp(d.limeRod.x, d.tube.x + 54, 2.8, dt); d.limeRod.y = damp(d.limeRod.y, d.tube.y - 102, 2.8, dt);
        if (d.run.co2Tested && ad.t > 2.2) helpers.stopAutoDemo();
      }
      return;
    }
    // t6: Esterification auto-demo
    if (ad.phase === 0) {
      if (ad.t > 0.6) { d.alcohol.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
    } else if (ad.phase === 1) {
      d.alcohol.x = damp(d.alcohol.x, d.tube.x - 48, 2.8, dt); d.alcohol.y = damp(d.alcohol.y, d.tube.y - 148, 2.8, dt);
      if (d.tube.alcMl >= 1.5) { d.alcohol.capOpen = false; d.acid.capOpen = true; ad.phase = 2; ad.t = 0; }
    } else if (ad.phase === 2) {
      d.alcohol.x = damp(d.alcohol.x, d.alcohol.hx, 3.2, dt); d.alcohol.y = damp(d.alcohol.y, d.alcohol.hy, 3.2, dt);
      d.acid.x = damp(d.acid.x, d.tube.x - 48, 2.8, dt); d.acid.y = damp(d.acid.y, d.tube.y - 148, 2.8, dt);
      if (d.tube.acidMl >= 1.5) { d.acid.capOpen = false; d.h2so4.capOpen = true; ad.phase = 3; ad.t = 0; }
    } else if (ad.phase === 3) {
      d.acid.x = damp(d.acid.x, d.acid.hx, 3.2, dt); d.acid.y = damp(d.acid.y, d.acid.hy, 3.2, dt);
      d.h2so4.x = damp(d.h2so4.x, d.tube.x - 42, 2.8, dt); d.h2so4.y = damp(d.h2so4.y, d.tube.y - 145, 2.8, dt);
      if (d.tube.h2so4Drops >= 3 && ad.t > 1.2) { d.h2so4.capOpen = false; ad.phase = 4; ad.t = 0; }
    } else if (ad.phase === 4) {
      d.h2so4.x = damp(d.h2so4.x, d.h2so4.hx, 3.2, dt); d.h2so4.y = damp(d.h2so4.y, d.h2so4.hy, 3.2, dt);
      if (!d.lamp.on && !d.run.esterFormed) {
        if (!d.lighter.on && ad.t > 0.4) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); }
        if (d.lighter.on) {
          d.lighter.x = damp(d.lighter.x, d.lamp.x + 4, 4.2, dt); d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.2, dt);
        }
      }
      if (d.lamp.on) {
        d.lighter.on = false;
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.0, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.0, dt);
        d.lamp.x = damp(d.lamp.x, d.tube.x, 2.6, dt); d.lamp.y = damp(d.lamp.y, d.tube.y + 148, 2.6, dt);
      }
      if (d.run.esterFormed && ad.t > 2.4) { d.lamp.on = false; helpers.stopAutoDemo(); }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s[expId];
    const useMg = !!helpers.minigameEnabled && !autoActive;

    const updateCap = (b, dx = -54, dy = 66, neck = 82) => {
      if (b.capOpen) {
        b.capX = damp(b.capX, b.hx + dx, 6.0, dt);
        b.capY = damp(b.capY, b.hy + dy, 6.0, dt);
      } else {
        b.capX = b.x + Math.sin(b.angle || 0) * neck;
        b.capY = b.y - Math.cos(b.angle || 0) * neck;
      }
    };

    if (expId === 't1') {
      if (d.bottle.capOpen) d.run.opened = true;
      updateCap(d.bottle);
      const pip = d.pipette, w = d.watch;
      if (dragTarget !== 'b27_1_pip' && !autoActive) {
        pip.x = damp(pip.x, pip.hx, 4.2, dt); pip.y = damp(pip.y, pip.hy, 4.2, dt);
      }
      pip.dropCooldown = Math.max(0, pip.dropCooldown - dt);
      pip.squeezing = false;

      if (d.bottle.capOpen && helpers.hitBox(pip.x, pip.y + 66, d.bottle.x, d.bottle.y - 44, 48, 86)) {
        if (pip.fill < 1.0) {
          pip.fill = Math.min(1.0, pip.fill + dt * 1.15);
          pip.squeezing = true;
          if (pip.fill >= 0.25) d.run.sucked = true;
          if (pip.fill >= 0.96) LabAudio.playDrop();
        }
      } else if (!d.bottle.capOpen && dragTarget === 'b27_1_pip' && helpers.hitBox(pip.x, pip.y + 66, d.bottle.x, d.bottle.y - 78, 52, 46) && helpers.canEaster()) {
        helpers.setEasterCooldown(1.8);
        helpers.showToast('Chạm nắp lọ Acetic acid để mở nắp trước khi hút!', 'warn');
      }

      if (pip.fill > 0.05 && helpers.hitBox(pip.x, pip.y + 68, w.x, w.y - 34, 130, 80)) {
        if (useMg && dragTarget === 'b27_1_pip' && w.drops < 3 && !LabMinigame.active && !d.mgDone) {
          helpers.cancelDrag();
          pip.x = pip.hx; pip.y = pip.hy;
          pip.fill = Math.max(pip.fill, 0.85);
          LabMinigame.open({
            mode: 'litmus_topdown',
            title: 'Nhỏ giọt CH₃COOH lên giấy quỳ tím',
            subtitle: 'Góc nhìn từ trên xuống · Canh vạch vào vùng xanh lá để nhỏ chuẩn xác',
            actionLabel: 'NHỎ 1 GIỌT',
            hitText: 'Chuẩn! Acid thấm lên giấy quỳ tím.',
            needed: 3,
            initialHits: w.drops,
            speed: 0.88,
            zoneWidth: 0.30,
            getRedness: () => w.targetRed,
            onHit: () => {
              w.drops++;
              pip.fill = Math.max(0, pip.fill - 0.28);
              w.targetRed = Math.min(1.0, w.drops / 3);
              LabAudio.playDrop();
              if (w.drops >= 2) {
                d.run.reddened = true;
                helpers.unlockDiscovery('b27_litmus', 'Acetic acid làm giấy quỳ tím hóa đỏ');
              }
            },
            onComplete: () => { d.mgDone = true; },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        pip.squeezing = true;
        if (pip.dropCooldown <= 0) {
          pip.dropCooldown = 0.42;
          pip.fill = Math.max(0, pip.fill - 0.16);
          w.drops++;
          w.targetRed = Math.min(1.0, w.targetRed + 0.34);
          LabAudio.playDrop();
          helpers.spawn({ type: 'drop', x: pip.x, y: pip.y + 68, vx: 0, vy: 115, size: 3.1, life: 0.7, decay: 1.4, targetY: w.y + 2 });
          if (w.drops >= 2) {
            d.run.reddened = true;
            helpers.unlockDiscovery('b27_litmus', 'Acetic acid làm giấy quỳ tím hóa đỏ');
          }
        }
      }
      w.redness = damp(w.redness, w.targetRed, 1.9, dt);
      LabAudio.setPour(false); LabAudio.setFizz(false); LabAudio.setFlame(false);
      return;
    }

    if (expId === 't2') {
      const b = d.bottle, tu = d.tube, f = d.forceps;
      if (dragTarget !== 'b27_2_bottle' && !autoActive) { b.x = damp(b.x, b.hx, 4.2, dt); b.y = damp(b.y, b.hy, 4.2, dt); }
      if (dragTarget !== 'b27_2_forceps' && !autoActive) { f.x = damp(f.x, f.hx, 4.2, dt); f.y = damp(f.y, f.hy, 4.2, dt); }
      updateCap(b);

      const overTube = Math.abs(b.x - tu.x) < 92 && b.y < tu.y - 76 && b.y > 70;
      const pouring = helpers.updateBottlePour({
        bottle: b, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 28),
        overTarget: overTube, isDragging: dragTarget === 'b27_2_bottle', isFull: tu.ml >= 4.5,
        spill: d.spill, dt,
        spillTitle: 'Tràn Acetic acid ra mặt bàn!',
        spillDesc: 'Đừng hạ thấp chai acid khi đang mở nắp — hãy nhấc chai lên cao qua miệng ống nghiệm rồi mới rót!',
        onPour: () => {
          tu.ml = Math.min(4.5, tu.ml + dt * 1.05);
          if (tu.ml >= 1.75) d.run.poured = true;
        }
      });
      LabAudio.setPour(pouring);

      if (!f.holding && (!tu.mgIn || tu.done) && helpers.hitBox(f.x - 52, f.y, d.mgDish.x, d.mgDish.y, 76, 48)) {
        if (useMg && dragTarget === 'b27_2_forceps' && !LabMinigame.active && !d.mgDone) {
          helpers.cancelDrag();
          f.x = f.hx; f.y = f.hy;
          LabMinigame.open({
            mode: 'dish_solid_topdown',
            solidKind: 'mg',
            title: 'Gắp mảnh kim loại Magnesium (Mg)',
            subtitle: 'Góc nhìn từ trên xuống · Chạm vùng xanh lá để kẹp mảnh Mg',
            actionLabel: 'GẮP MẢNH Mg',
            hitText: 'Đã gắp chắc mảnh Magnesium!',
            needed: 1,
            speed: 0.90,
            zoneWidth: 0.30,
            onHit: () => {
              f.holding = 'mg';
              LabAudio.playMetalClink();
              helpers.showToast('Đã gắp mảnh Magnesium (Mg)', 'info');
            },
            onComplete: () => { d.mgDone = true; },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        f.holding = 'mg'; LabAudio.playMetalClink();
        helpers.showToast('Đã gắp mảnh Magnesium (Mg)', 'info');
      }

      if (tu.mgIn && tu.solid) {
        d.run.mgAdded = true;
        const botY = tu.y + 80;
        if (tu.solid.y < botY) tu.solid.y = Math.min(botY, tu.solid.y + dt * 190);
        else if (tu.ml >= 0.8 && !tu.done) {
          tu.reacting = true;
          d.run.poured = true;
          d.run.reacted = true;
          LabAudio.setFizz(true, true);
          helpers.unlockDiscovery('b27_mg', 'Acetic acid tác dụng với kim loại Magnesium (Mg) giải phóng khí H₂');
          tu.solid.amount = Math.max(0, tu.solid.amount - dt * 0.032);
          const surfY = Math.max(tu.y - 88, tu.y + 84 - tu.ml * 28);
          if (Math.random() < 0.65) {
            helpers.spawn({
              type: 'bubble', x: tu.x + (Math.random() - 0.5) * 18, y: botY - 4,
              vx: (Math.random() - 0.5) * 10, vy: -(40 + Math.random() * 34),
              size: 2.0 + Math.random() * 2.5, life: 1.0, decay: 0.6, surfaceY: surfY
            });
          }
          if (tu.solid.amount <= 0.02) {
            tu.solid.amount = 0; tu.reacting = false; tu.done = true; LabAudio.setFizz(false);
            helpers.showToast('Mảnh Mg đã tan hoàn toàn tạo dung dịch magnesium acetate!', 'check');
          }
        }
      } else {
        LabAudio.setFizz(false);
      }
      LabAudio.setFlame(false);
      return;
    }

    if (expId === 't3') {
      const b = d.bottle, tu = d.tube, sp = d.spatula, lamp = d.lamp;
      d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lighter.on && !lamp.on && Math.hypot(d.lighter.x - 4 - lamp.x, (d.lighter.y - 52) - (lamp.y - 42)) < 56) {
        lamp.on = true; LabAudio.playIgnite();
      }
      if (dragTarget !== 'b27_3_lighter' && !autoActive) { d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.0, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.0, dt); }
      if (dragTarget !== 'b27_3_bottle' && !autoActive) { b.x = damp(b.x, b.hx, 4.2, dt); b.y = damp(b.y, b.hy, 4.2, dt); }
      if (dragTarget !== 'b27_3_spatula' && !autoActive) { sp.x = damp(sp.x, sp.hx, 4.2, dt); sp.y = damp(sp.y, sp.hy, 4.2, dt); }
      if (dragTarget !== 'b27_3_lamp' && !autoActive) { lamp.x = damp(lamp.x, lamp.hx, 4.0, dt); lamp.y = damp(lamp.y, lamp.hy, 4.0, dt); }
      updateCap(b);

      const overTube = Math.abs(b.x - tu.x) < 92 && b.y < tu.y - 76 && b.y > 70;
      const pouring = helpers.updateBottlePour({
        bottle: b, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 28),
        overTarget: overTube, isDragging: dragTarget === 'b27_3_bottle', isFull: tu.ml >= 4.5,
        spill: d.spill, dt,
        spillTitle: 'Tràn Acetic acid ra mặt bàn!',
        spillDesc: 'Hãy nhấc chai acid lên cao qua miệng ống nghiệm rồi mới đưa vào rót để không đổ hóa chất ra bàn!',
        onPour: () => {
          tu.ml = Math.min(4.5, tu.ml + dt * 1.05);
          if (tu.ml >= 1.75) d.run.poured = true;
        }
      });
      LabAudio.setPour(pouring);
      LabAudio.setFlame(lamp.on, false);
      LabAudio.setFizz(false);

      if (!sp.hasCuO && !tu.cuoIn && helpers.hitBox(sp.x - 48, sp.y, d.cuoDish.x, d.cuoDish.y, 76, 48)) {
        if (useMg && dragTarget === 'b27_3_spatula' && !LabMinigame.active && !d.mgDone) {
          helpers.cancelDrag();
          sp.x = sp.hx; sp.y = sp.hy;
          LabMinigame.open({
            mode: 'dish_solid_topdown',
            solidKind: 'cuo',
            title: 'Xúc 1/3 thìa bột CuO đen',
            subtitle: 'Góc nhìn cận cảnh · Chạm đúng vùng xanh lá để lấy vừa đủ lượng bột CuO',
            actionLabel: 'XÚC BỘT CuO',
            hitText: 'Tuyệt vời! Đã lấy vừa đủ 1/3 thìa CuO.',
            needed: 1,
            speed: 0.92,
            zoneWidth: 0.28,
            onHit: () => {
              sp.hasCuO = true;
              LabAudio.playGlassClick();
              helpers.showToast('Đã xúc 1/3 thìa bột CuO màu đen', 'info');
            },
            onComplete: () => { d.mgDone = true; },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        sp.hasCuO = true; LabAudio.playGlassClick();
        helpers.showToast('Đã xúc 1/3 thìa bột CuO màu đen', 'info');
      }

      const heating = lamp.on && helpers.hitCircle(lamp.x, lamp.y - 60, tu.x, tu.y + 88, 72);
      tu.temp = heating && tu.ml >= 0.8 ? Math.min(76, tu.temp + dt * 11.5) : damp(tu.temp, 25, 0.55, dt);

      if (tu.cuoIn && tu.ml >= 0.8) {
        if (tu.temp >= 46) {
          tu.blueProgress = Math.min(1.0, tu.blueProgress + dt * 0.16);
          if (tu.solid) tu.solid.amount = Math.max(0, 1 - tu.blueProgress);
          if (Math.random() < 0.22) {
            helpers.spawn({ type: 'steam', x: tu.x + (Math.random() - 0.5) * 14, y: tu.y - 102, vx: (Math.random() - 0.5) * 8, vy: -(22 + Math.random() * 14), size: 7 + Math.random() * 4, life: 0.7, decay: 0.65 });
          }
          if (tu.blueProgress >= 0.55) {
            d.run.poured = true;
            d.run.blueDone = true;
            helpers.unlockDiscovery('b27_cuo', 'Bột CuO đen tan tạo dung dịch (CH₃COO)₂Cu màu xanh lam');
          }
        } else if (!tu.noHeatEgg && tu.blueProgress < 0.1) {
          tu.noHeatTimer += dt;
          if (tu.noHeatTimer > 4.5) {
            tu.noHeatEgg = true;
            helpers.showEasterBanner('Cần đun nhẹ trên đèn cồn!', 'Ở nhiệt độ thường CuO phản ứng với acetic acid rất chậm. Hãy chạm bật đèn cồn và kéo lại gần đáy ống nghiệm.');
            helpers.unlockEasterEgg('cuo_no_heat');
          }
        }
      }

      const p = tu.blueProgress;
      if (tu._lastBlue !== p) {
        tu._lastBlue = p;
        const r1 = Math.round(186 - p * 168), g1 = Math.round(230 - p * 84), b1 = Math.round(253 - p * 28);
        const r2 = Math.round(125 - p * 115), g2 = Math.round(211 - p * 98), b2 = Math.round(252 - p * 44);
        tu.liquidTop = `rgba(${r1},${g1},${b1},${0.54 + p * 0.28})`;
        tu.liquidBot = `rgba(${r2},${g2},${b2},${0.36 + p * 0.44})`;
      }
      return;
    }

    if (expId === 't4') {
      const naoh = d.naoh, pheno = d.pheno, tu = d.tube, acid = d.acid, pip = d.pipette;
      if (dragTarget !== 'b27_4_naoh' && !autoActive) { naoh.x = damp(naoh.x, naoh.hx, 4.2, dt); naoh.y = damp(naoh.y, naoh.hy, 4.2, dt); }
      if (dragTarget !== 'b27_4_pheno' && !autoActive) { pheno.x = damp(pheno.x, pheno.hx, 4.2, dt); pheno.y = damp(pheno.y, pheno.hy, 4.2, dt); }
      if (dragTarget !== 'b27_4_pip' && !autoActive) { pip.x = damp(pip.x, pip.hx, 4.2, dt); pip.y = damp(pip.y, pip.hy, 4.2, dt); }

      updateCap(naoh, -50);
      updateCap(acid, 52);
      updateCap(pheno, -44, 54, 68);

      const overNaOH = Math.abs(naoh.x - tu.x) < 90 && naoh.y < tu.y - 76 && naoh.y > 70;
      const pouringNaOH = helpers.updateBottlePour({
        bottle: naoh, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 28),
        overTarget: overNaOH, isDragging: dragTarget === 'b27_4_naoh', isFull: tu.naohMl >= 2.2,
        spill: d.spill, dt,
        spillTitle: 'CẢNH BÁO: Tràn dung dịch kiềm NaOH!',
        spillDesc: 'Dung dịch NaOH 10% có tính ăn mòn da — hãy nhấc chai lên cao qua miệng ống nghiệm trước khi rót!',
        onPour: () => {
          tu.naohMl = Math.min(2.2, tu.naohMl + dt * 0.95);
          tu.ml = tu.naohMl + tu.acidMl;
          if (tu.naohMl >= 0.85) d.run.naohPoured = true;
          if (tu.neutralized && tu.hasPheno) { tu.neutralized = false; tu.pinkLevel = Math.min(1.0, tu.pinkLevel + dt * 0.8); }
        }
      });
      LabAudio.setPour(pouringNaOH);

      pheno.dropCooldown = Math.max(0, pheno.dropCooldown - dt);
      const overPheno = Math.abs(pheno.x - tu.x) < 95 && pheno.y < tu.y - 76 && pheno.y > 70;
      if (overPheno && pheno.capOpen) {
        const dir = pheno.x <= tu.x ? 1 : -1;
        pheno.angle = damp(pheno.angle, dir * 0.95, 5.2, dt);
        if (Math.abs(pheno.angle) > 0.6 && pheno.dropCooldown <= 0) {
          pheno.dropCooldown = 0.45;
          LabAudio.playDrop();
          const sx = pheno.x + Math.sin(pheno.angle) * 68, sy = pheno.y - Math.cos(pheno.angle) * 68;
          helpers.spawn({ type: 'drop', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 130, size: 2.8, life: 0.75, decay: 1.35, targetY: tu.y + 84 - tu.ml * 28 });
          if (tu.naohMl >= 0.4) {
            tu.hasPheno = true;
            d.run.phenoAdded = true;
            if (!tu.neutralized) tu.pinkLevel = Math.min(1.0, tu.pinkLevel + 0.55);
          } else if (helpers.canEaster()) {
            helpers.setEasterCooldown(2.5);
            helpers.showEasterBanner('Chưa có dung dịch base!', 'Phenolphthalein không màu trong môi trường trung tính/acid. Hãy rót dung dịch kiềm NaOH 10% trước.');
            helpers.unlockEasterEgg('phenolph_in_acid');
          }
        }
      } else {
        pheno.angle = damp(pheno.angle, 0, 5.8, dt);
        if (overPheno && !pheno.capOpen && dragTarget === 'b27_4_pheno' && helpers.canEaster()) {
          helpers.setEasterCooldown(1.8);
          helpers.showToast('Chạm nắp hồng lọ Phenolphthalein để mở nắp trước khi nhỏ!', 'warn');
        }
      }

      pip.dropCooldown = Math.max(0, pip.dropCooldown - dt);
      pip.squeezing = false;
      if (acid.capOpen && helpers.hitBox(pip.x, pip.y + 66, acid.x, acid.y - 44, 48, 86)) {
        if (pip.fill < 1.0) { pip.fill = Math.min(1.0, pip.fill + dt * 1.15); pip.squeezing = true; }
      } else if (!acid.capOpen && dragTarget === 'b27_4_pip' && helpers.hitBox(pip.x, pip.y + 66, acid.x, acid.y - 78, 52, 46) && helpers.canEaster()) {
        helpers.setEasterCooldown(1.8);
        helpers.showToast('Chạm nắp lọ Acetic acid để mở nắp trước khi hút!', 'warn');
      }
      if (pip.fill > 0.05 && helpers.hitBox(pip.x, pip.y + 68, tu.x, tu.y - 98, 66, 70)) {
        if (useMg && dragTarget === 'b27_4_pip' && tu.hasPheno && !tu.neutralized && !LabMinigame.active && !d.mgDone) {
          helpers.cancelDrag();
          pip.x = pip.hx; pip.y = pip.hy;
          pip.fill = Math.max(pip.fill, 0.85);
          LabMinigame.open({
            mode: 'tube_topdown',
            title: 'Chuẩn độ CH₃COOH vào NaOH',
            subtitle: 'Nhìn từ miệng ống nghiệm · Nhỏ từng giọt tới khi dung dịch mất màu hồng',
            actionLabel: 'NHỎ CHUẨN ĐỘ',
            hitText: 'Màu hồng đang nhạt dần!',
            needed: 4,
            initialHits: Math.min(3, Math.floor((1 - tu.pinkLevel) * 4)),
            speed: 0.94,
            zoneWidth: 0.28,
            getColor: () => {
              const pk = tu.pinkLevel;
              return `rgba(${Math.round(186 + pk * 58)}, ${Math.round(230 - pk * 168)}, ${Math.round(253 - pk * 105)}, ${0.65 + pk * 0.28})`;
            },
            onHit: () => {
              pip.fill = Math.max(0, pip.fill - 0.18);
              tu.acidMl += 0.3;
              tu.ml = Math.min(5.2, tu.naohMl + tu.acidMl);
              LabAudio.playDrop();
              tu.pinkLevel = Math.max(0, tu.pinkLevel - 0.26);
              if (tu.pinkLevel <= 0.05) {
                tu.pinkLevel = 0; tu.neutralized = true; d.run.neutralized = true;
                helpers.unlockDiscovery('b27_naoh', 'Phản ứng trung hòa CH₃COOH + NaOH làm mất màu hồng');
              }
            },
            onComplete: () => { d.mgDone = true; },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        pip.squeezing = true;
        if (pip.dropCooldown <= 0) {
          pip.dropCooldown = 0.36;
          pip.fill = Math.max(0, pip.fill - 0.14);
          tu.acidMl += 0.25;
          tu.ml = Math.min(5.2, tu.naohMl + tu.acidMl);
          LabAudio.playDrop();
          helpers.spawn({ type: 'drop', x: pip.x, y: pip.y + 68, vx: (tu.x - pip.x) * 1.6, vy: 135, size: 2.9, life: 0.72, decay: 1.4, targetY: tu.y + 84 - tu.ml * 28 });
          if (tu.hasPheno && tu.pinkLevel > 0) {
            tu.pinkLevel = Math.max(0, tu.pinkLevel - 0.24);
            if (tu.pinkLevel <= 0.04) {
              tu.pinkLevel = 0; tu.neutralized = true; d.run.neutralized = true;
              helpers.unlockDiscovery('b27_naoh', 'Phản ứng trung hòa CH₃COOH + NaOH làm mất màu hồng');
            }
          }
        }
      }

      const pk = tu.pinkLevel;
      if (tu._lastPink !== pk) {
        tu._lastPink = pk;
        tu.liquidTop = `rgba(${Math.round(186 + pk * 58)}, ${Math.round(230 - pk * 168)}, ${Math.round(253 - pk * 105)}, ${0.55 + pk * 0.28})`;
        tu.liquidBot = `rgba(${Math.round(125 + pk * 100)}, ${Math.round(211 - pk * 182)}, ${Math.round(252 - pk * 124)}, ${0.38 + pk * 0.44})`;
      }
      // Update exact mL readout pill for NaOH -> Titration stages
      if (!tu.hasPheno) {
        tu.targetMl = 1.0;
        tu.targetTag = '1 mL NaOH';
        const ok = tu.naohMl >= 0.85 && tu.naohMl <= 1.35;
        tu.volumeLabel = `NaOH: ${fmtMl(tu.naohMl)} / 1,0 mL${ok ? ' ✓' : ''}`;
        tu.volumeMode = ok ? 'success' : (tu.naohMl > 1.35 ? 'warn' : 'normal');
      } else {
        tu.targetMl = 0;
        tu.volumeLabel = tu.neutralized
          ? `Đã mất màu (${fmtMl(tu.ml)} mL) ✓`
          : `Acid nhỏ vào: ${fmtMl(tu.acidMl)} mL`;
        tu.volumeMode = tu.neutralized ? 'success' : 'normal';
      }
      LabAudio.setFizz(false); LabAudio.setFlame(false);
      return;
    }

    if (expId === 't5') {
      const b = d.bottle, tu = d.tube, f = d.forceps, rod = d.limeRod;
      if (dragTarget !== 'b27_5_bottle' && !autoActive) { b.x = damp(b.x, b.hx, 4.2, dt); b.y = damp(b.y, b.hy, 4.2, dt); }
      if (dragTarget !== 'b27_5_forceps' && !autoActive) { f.x = damp(f.x, f.hx, 4.2, dt); f.y = damp(f.y, f.hy, 4.2, dt); }
      if (dragTarget !== 'b27_5_limerod' && !autoActive) { rod.x = damp(rod.x, rod.hx, 4.2, dt); rod.y = damp(rod.y, rod.hy, 4.2, dt); }
      updateCap(b);

      const overTube = Math.abs(b.x - tu.x) < 90 && b.y < tu.y - 76 && b.y > 70;
      const pouring = helpers.updateBottlePour({
        bottle: b, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 28),
        overTarget: overTube, isDragging: dragTarget === 'b27_5_bottle', isFull: tu.ml >= 4.5,
        spill: d.spill, dt,
        spillTitle: 'Tràn Acetic acid ra mặt bàn!',
        spillDesc: 'Hãy nhấc chai acid lên cao qua miệng ống nghiệm rồi mới đưa vào rót để tránh đổ ra bàn!',
        onPour: () => {
          tu.ml = Math.min(4.5, tu.ml + dt * 1.05);
          if (tu.ml >= 1.75) d.run.poured = true;
        }
      });
      LabAudio.setPour(pouring);

      if (!f.holding && (!tu.stoneIn || tu.done) && helpers.hitBox(f.x - 52, f.y, d.stoneDish.x, d.stoneDish.y, 76, 48)) {
        if (useMg && dragTarget === 'b27_5_forceps' && !LabMinigame.active && !d.mgDone) {
          helpers.cancelDrag();
          f.x = f.hx; f.y = f.hy;
          LabMinigame.open({
            mode: 'dish_solid_topdown',
            solidKind: 'caco3',
            title: 'Gắp mẫu đá vôi (CaCO₃)',
            subtitle: 'Góc nhìn từ trên xuống · Chạm vùng xanh lá để kẹp chắc viên đá vôi',
            actionLabel: 'GẮP ĐÁ VÔI',
            hitText: 'Đã kẹp chắc mẫu đá vôi!',
            needed: 1,
            speed: 0.90,
            zoneWidth: 0.30,
            onHit: () => {
              f.holding = 'caco3';
              LabAudio.playMetalClink();
              helpers.showToast('Đã gắp mẫu đá vôi (CaCO₃)', 'info');
            },
            onComplete: () => { d.mgDone = true; },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        f.holding = 'caco3'; LabAudio.playMetalClink();
        helpers.showToast('Đã gắp mẫu đá vôi (CaCO₃)', 'info');
      }

      if (tu.stoneIn && tu.solid) {
        d.run.stoneAdded = true;
        const botY = tu.y + 80;
        if (tu.solid.y < botY) tu.solid.y = Math.min(botY, tu.solid.y + dt * 190);
        else if (tu.ml >= 0.8 && !tu.done) {
          d.run.poured = true;
          tu.reacting = true;
          LabAudio.setFizz(true, true);
          tu.solid.amount = Math.max(0, tu.solid.amount - dt * 0.022);
          const surfY = Math.max(tu.y - 88, tu.y + 84 - tu.ml * 28);
          if (Math.random() < 0.7) {
            helpers.spawn({
              type: 'bubble', x: tu.x + (Math.random() - 0.5) * 18, y: botY - 4,
              vx: (Math.random() - 0.5) * 10, vy: -(42 + Math.random() * 34),
              size: 2.2 + Math.random() * 2.6, life: 1.0, decay: 0.6, surfaceY: surfY
            });
          }

          // Limewater Ca(OH)2 droplet testing CO2 gas at test tube mouth!
          if (helpers.hitCircle(rod.x - 53, rod.y + 6, tu.x, tu.y - 98, 48)) {
            rod.turbidity = Math.min(1.0, rod.turbidity + dt * 0.75);
            if (rod.turbidity >= 0.7 && !d.run.co2Tested) {
              d.run.co2Tested = true;
              LabAudio.playQuizChime(true);
              helpers.unlockDiscovery('b27_caco3', 'Acetic acid hòa tan CaCO₃ giải phóng khí CO₂ (làm đục nước vôi trong)');
            }
          }

          if (tu.solid.amount <= 0.02) {
            tu.solid.amount = 0; tu.reacting = false; tu.done = true; LabAudio.setFizz(false);
            helpers.unlockEasterEgg('acid_excess_fizz');
            helpers.unlockDiscovery('b27_caco3', 'Acetic acid hòa tan CaCO₃ giải phóng khí CO₂ (làm đục nước vôi trong)');
            d.run.co2Tested = true;
            helpers.showToast('Đá vôi CaCO₃ đã tan hoàn toàn — ứng dụng tẩy cặn ấm đun nước!', 'check');
          }
        }
      } else {
        LabAudio.setFizz(false);
      }
      LabAudio.setFlame(false);
      return;
    }

    // --- t6: Esterification (C2H5OH + CH3COOH <=>(H2SO4 đặc, t°) CH3COOC2H5 + H2O) ---
    const alc = d.alcohol, ac = d.acid, h2 = d.h2so4, tu = d.tube, lamp = d.lamp;
    d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
    if (d.lighter.on && !lamp.on && Math.hypot(d.lighter.x - 4 - lamp.x, (d.lighter.y - 52) - (lamp.y - 42)) < 56) {
      lamp.on = true; LabAudio.playIgnite();
    }
    if (dragTarget !== 'b27_6_lighter' && !autoActive) { d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.0, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.0, dt); }
    if (dragTarget !== 'b27_6_alc' && !autoActive) { alc.x = damp(alc.x, alc.hx, 4.2, dt); alc.y = damp(alc.y, alc.hy, 4.2, dt); }
    if (dragTarget !== 'b27_6_acid' && !autoActive) { ac.x = damp(ac.x, ac.hx, 4.2, dt); ac.y = damp(ac.y, ac.hy, 4.2, dt); }
    if (dragTarget !== 'b27_6_h2so4' && !autoActive) { h2.x = damp(h2.x, h2.hx, 4.2, dt); h2.y = damp(h2.y, h2.hy, 4.2, dt); }
    if (dragTarget !== 'b27_6_lamp' && !autoActive) { lamp.x = damp(lamp.x, lamp.hx, 4.0, dt); lamp.y = damp(lamp.y, lamp.hy, 4.0, dt); }

    updateCap(alc, -48, 62, 74);
    updateCap(ac, -48, 62, 74);
    updateCap(h2, -46, 56, 66);

    const overAlc = Math.abs(alc.x - tu.x) < 88 && alc.y < tu.y - 74 && alc.y > 70;
    helpers.updateBottlePour({
      bottle: alc, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 28),
      overTarget: overAlc, isDragging: dragTarget === 'b27_6_alc', isFull: tu.alcMl >= 1.8,
      spill: d.spill, dt, spoutLen: 70,
      spillTitle: 'Đổ cồn tuyệt đối ra mặt bàn!',
      spillDesc: 'Cồn tuyệt đối rất dễ cháy — hãy nhấc chai lên cao qua miệng ống nghiệm rồi mới rót!',
      onPour: () => {
        tu.alcMl = Math.min(1.8, tu.alcMl + dt * 0.95);
        tu.ml = tu.alcMl + tu.acidMl + tu.h2so4Drops * 0.08;
      }
    });

    const overAc = Math.abs(ac.x - tu.x) < 88 && ac.y < tu.y - 74 && ac.y > 70;
    helpers.updateBottlePour({
      bottle: ac, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 28),
      overTarget: overAc, isDragging: dragTarget === 'b27_6_acid', isFull: tu.acidMl >= 1.8,
      spill: d.spill, dt, spoutLen: 70,
      spillTitle: 'CẢNH BÁO: Tràn Acetic acid đặc!',
      spillDesc: 'Acetic acid đặc ăn mòn mạnh và mùi hắc — hãy nhấc chai lên cao qua miệng ống nghiệm trước khi rót!',
      onPour: () => {
        tu.acidMl = Math.min(1.8, tu.acidMl + dt * 0.95);
        tu.ml = tu.alcMl + tu.acidMl + tu.h2so4Drops * 0.08;
      }
    });

    if (tu.alcMl >= 1.3 && tu.acidMl >= 1.3) d.run.mixed = true;

    // Dynamic target mL readout for Esterification (1.5 mL C2H5OH + 1.5 mL CH3COOH + H2SO4)
    if (tu.alcMl < 1.3) {
      tu.targetMl = Number((tu.acidMl + 1.5).toFixed(1));
      tu.targetTag = tu.acidMl > 0.1 ? '+1,5 mL Cồn' : '1,5 mL Cồn';
      tu.volumeLabel = `Cồn: ${fmtMl(tu.alcMl)} / 1,5 mL`;
      tu.volumeMode = 'normal';
    } else if (tu.acidMl < 1.3) {
      tu.targetMl = Number((tu.alcMl + 1.5).toFixed(1));
      tu.targetTag = '+1,5 mL Acid';
      tu.volumeLabel = `Acid: ${fmtMl(tu.acidMl)} / 1,5 mL`;
      tu.volumeMode = 'normal';
    } else if (tu.h2so4Drops < 3) {
      tu.targetMl = 0;
      tu.volumeLabel = `H₂SO₄: ${tu.h2so4Drops}/3 giọt`;
      tu.volumeMode = 'warn';
    } else {
      tu.targetMl = 0;
      tu.volumeLabel = `Đủ hóa chất (${fmtMl(tu.ml)} mL) ✓`;
      tu.volumeMode = 'success';
    }

    h2.dropCooldown = Math.max(0, h2.dropCooldown - dt);
    const overH2 = Math.abs(h2.x - tu.x) < 95 && h2.y < tu.y - 74 && h2.y > 70;
    if (overH2 && h2.capOpen && useMg && dragTarget === 'b27_6_h2so4' && tu.alcMl >= 1.0 && tu.acidMl >= 1.0 && tu.h2so4Drops < 3 && !LabMinigame.active && !d.mgDone) {
      helpers.cancelDrag();
      h2.x = h2.hx; h2.y = h2.hy; h2.angle = 0;
      LabMinigame.open({
        mode: 'tube_topdown',
        title: 'Nhỏ xúc tác H₂SO₄ đặc',
        subtitle: 'Nhìn từ miệng ống nghiệm · Nhỏ đủ 3 giọt H₂SO₄ đặc thật chậm',
        actionLabel: 'NHỎ XÚC TÁC',
        hitText: 'Đã nhỏ 1 giọt H₂SO₄ đặc chuẩn xác!',
        needed: 3,
        initialHits: tu.h2so4Drops,
        speed: 0.90,
        zoneWidth: 0.30,
        dropColor: 'rgba(253,224,71,0.9)',
        onHit: () => {
          tu.h2so4Drops++;
          tu.ml = tu.alcMl + tu.acidMl + tu.h2so4Drops * 0.08;
          if (tu.h2so4Drops >= 3) d.run.catalyst = true;
          LabAudio.playDrop();
        },
        onComplete: () => { d.mgDone = true; },
        onDismiss: () => { d.mgDone = true; }
      });
      return;
    }
    if (overH2 && h2.capOpen) {
      const dir = h2.x <= tu.x ? 1 : -1;
      h2.angle = damp(h2.angle, dir * 0.94, 5.2, dt);
      if (Math.abs(h2.angle) > 0.58 && h2.dropCooldown <= 0 && tu.h2so4Drops < 5) {
        h2.dropCooldown = 0.45;
        tu.h2so4Drops++;
        tu.ml = tu.alcMl + tu.acidMl + tu.h2so4Drops * 0.08;
        if (tu.h2so4Drops >= 3) d.run.catalyst = true;
        LabAudio.playDrop();
        const sx = h2.x + Math.sin(h2.angle) * 66, sy = h2.y - Math.cos(h2.angle) * 66;
        helpers.spawn({ type: 'drop', color: 'rgba(253,224,71,0.9)', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 135, size: 2.8, life: 0.75, decay: 1.35, targetY: tu.y + 84 - tu.ml * 28 });
      }
    } else {
      h2.angle = damp(h2.angle, 0, 5.8, dt);
      if (overH2 && !h2.capOpen && dragTarget === 'b27_6_h2so4' && helpers.canEaster()) {
        helpers.setEasterCooldown(1.8);
        helpers.showToast('Chạm nắp đỏ lọ H₂SO₄ đặc để mở nắp trước khi nhỏ!', 'warn');
      }
    }

    LabAudio.setPour(alc.pouring || ac.pouring);
    LabAudio.setFlame(lamp.on, false);
    LabAudio.setFizz(false);

    const heating = lamp.on && helpers.hitCircle(lamp.x, lamp.y - 60, tu.x, tu.y + 88, 72);
    tu.temp = heating && tu.ml >= 1.2 ? Math.min(75, tu.temp + dt * 11) : damp(tu.temp, 25, 0.55, dt);

    if (heating && tu.alcMl >= 0.8 && tu.acidMl >= 0.8 && tu.h2so4Drops < 1) {
      tu.noCatTimer += dt;
      if (tu.noCatTimer > 2.2 && !tu.noCatWarned) {
        tu.noCatWarned = true;
        helpers.showEasterBanner('Thiếu xúc tác H₂SO₄ đặc!', 'Phản ứng ester hóa là phản ứng thuận nghịch xảy ra rất chậm nếu không có vài giọt H₂SO₄ đặc làm xúc tác và hút nước.');
        helpers.unlockEasterEgg('ester_no_h2so4');
      }
    }

    if (tu.temp >= 52 && tu.alcMl >= 1.0 && tu.acidMl >= 1.0 && tu.h2so4Drops >= 2) {
      tu.esterLayer = Math.min(1.0, tu.esterLayer + dt * 0.22);
      if (Math.random() < 0.24) {
        helpers.spawn({
          type: 'aroma', x: tu.x + (Math.random() - 0.5) * 18, y: tu.y - 102,
          vx: (Math.random() - 0.5) * 14, vy: -(22 + Math.random() * 16),
          size: 5 + Math.random() * 6, life: 0.9, decay: 0.55
        });
      }
      if (tu.esterLayer >= 0.75 && !tu.done) {
        tu.done = true;
        d.run.mixed = true;
        d.run.catalyst = true;
        d.run.esterFormed = true;
        LabAudio.playQuizChime(true);
        helpers.unlockDiscovery('b27_ester', 'Phản ứng Ester hóa tạo Ethyl acetate mùi thơm tách lớp');
        helpers.showToast('Tạo thành Ethyl acetate (CH₃COOC₂H₅) mùi thơm nổi tách lớp phía trên!', 'check');
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const d = this.s[expId];
    const acidOpts = { labelMain: 'ACETIC ACID', formula: 'CH₃COOH', subNote: '10%', accent: '#f59e0b', capColor1: '#b45309', capColor2: '#fbbf24', capColor3: '#78350f' };

    if (expId === 't1') {
      drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      drawWatchGlassLitmus(ctx, d.watch, isDark);
      drawPipette(ctx, d.pipette, isDark);
      return;
    }
    if (expId === 't2') {
      drawBenchSpill(ctx, d.spill);
      drawSolidDish(ctx, d.mgDish, isDark);
      drawTestTubeInRack(ctx, d.tube, isDark, true);
      drawBottlePourEffects(ctx, d.bottle, nowMs);
      if (dragTarget !== 'b27_2_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      if (dragTarget !== 'b27_2_forceps') drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
      if (dragTarget === 'b27_2_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      if (dragTarget === 'b27_2_forceps') drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
      return;
    }
    if (expId === 't3') {
      drawBenchSpill(ctx, d.spill);
      drawSolidDish(ctx, d.cuoDish, isDark);
      drawTestTubeInRack(ctx, d.tube, isDark, true);
      drawBottlePourEffects(ctx, d.bottle, nowMs);
      if (dragTarget !== 'b27_3_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      if (dragTarget !== 'b27_3_spatula') drawGlassSpatula(ctx, d.spatula.x, d.spatula.y, d.spatula.hasCuO, isDark);
      if (dragTarget !== 'b27_3_lamp') drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
      if (dragTarget !== 'b27_3_lighter') drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.94, 0, 0, nowMs);
      if (dragTarget === 'b27_3_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      if (dragTarget === 'b27_3_spatula') drawGlassSpatula(ctx, d.spatula.x, d.spatula.y, d.spatula.hasCuO, isDark);
      if (dragTarget === 'b27_3_lamp') drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
      if (dragTarget === 'b27_3_lighter') drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.94, 0, 0, nowMs);
      return;
    }
    if (expId === 't4') {
      const naohOpts = { labelMain: 'BASE NaOH', formula: 'NaOH', subNote: '10%', accent: '#0ea5e9' };
      const phenoOpts = { labelMain: 'CHỈ THỊ', formula: 'Phenolphthalein', subNote: 'Nhỏ giọt', accent: '#ec4899', scale: 0.84, capColor1: '#be185d', capColor2: '#f472b6', capColor3: '#831843' };
      drawBenchSpill(ctx, d.spill);
      drawTestTubeInRack(ctx, d.tube, isDark, true);
      drawBottlePourEffects(ctx, d.naoh, nowMs);
      if (dragTarget !== 'b27_4_naoh') drawReagentBottle(ctx, d.naoh, naohOpts, isDark);
      if (dragTarget !== 'b27_4_pheno') drawReagentBottle(ctx, d.pheno, phenoOpts, isDark);
      drawReagentBottle(ctx, d.acid, acidOpts, isDark);
      if (dragTarget !== 'b27_4_pip') drawPipette(ctx, d.pipette, isDark);
      if (dragTarget === 'b27_4_naoh') drawReagentBottle(ctx, d.naoh, naohOpts, isDark);
      if (dragTarget === 'b27_4_pheno') drawReagentBottle(ctx, d.pheno, phenoOpts, isDark);
      if (dragTarget === 'b27_4_pip') drawPipette(ctx, d.pipette, isDark);
      return;
    }
    if (expId === 't5') {
      drawBenchSpill(ctx, d.spill);
      drawSolidDish(ctx, d.stoneDish, isDark);
      drawTestTubeInRack(ctx, d.tube, isDark, true);
      drawBottlePourEffects(ctx, d.bottle, nowMs);
      if (dragTarget !== 'b27_5_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      if (dragTarget !== 'b27_5_forceps') drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
      if (dragTarget !== 'b27_5_limerod') drawLimewaterRod(ctx, d.limeRod, isDark);
      if (dragTarget === 'b27_5_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      if (dragTarget === 'b27_5_forceps') drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
      if (dragTarget === 'b27_5_limerod') drawLimewaterRod(ctx, d.limeRod, isDark);
      return;
    }
    // t6: Esterification
    const alcOpts = { labelMain: 'CỒN TUYỆT ĐỐI', formula: 'C₂H₅OH', subNote: 'Tinh khiết', accent: '#0284c7', scale: 0.88 };
    const acPureOpts = { labelMain: 'ACETIC ACID', formula: 'CH₃COOH', subNote: 'Đặc', accent: '#f59e0b', scale: 0.88, capColor1: '#b45309', capColor2: '#fbbf24', capColor3: '#78350f' };
    const h2Opts = { labelMain: 'XÚC TÁC', formula: 'H₂SO₄ đặc', subNote: 'Nhỏ giọt', accent: '#e11d48', scale: 0.82, amber: true, capColor1: '#9f1239', capColor2: '#fb7185', capColor3: '#4c0519' };

    drawBenchSpill(ctx, d.spill);
    drawTestTubeInRack(ctx, d.tube, isDark, true);
    drawBottlePourEffects(ctx, d.alcohol, nowMs);
    drawBottlePourEffects(ctx, d.acid, nowMs);
    if (d.tube.esterLayer >= 0.45) {
      drawReadoutPill(ctx, d.tube.x, d.tube.y - 126, 'Lớp Ester mùi thơm nổi lên', 'success', isDark, 174);
    }
    if (dragTarget !== 'b27_6_alc') drawReagentBottle(ctx, d.alcohol, alcOpts, isDark);
    if (dragTarget !== 'b27_6_acid') drawReagentBottle(ctx, d.acid, acPureOpts, isDark);
    if (dragTarget !== 'b27_6_h2so4') drawReagentBottle(ctx, d.h2so4, h2Opts, isDark);
    if (dragTarget !== 'b27_6_lamp') drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
    if (dragTarget !== 'b27_6_lighter') drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.94, 0, 0, nowMs);

    if (dragTarget === 'b27_6_alc') drawReagentBottle(ctx, d.alcohol, alcOpts, isDark);
    if (dragTarget === 'b27_6_acid') drawReagentBottle(ctx, d.acid, acPureOpts, isDark);
    if (dragTarget === 'b27_6_h2so4') drawReagentBottle(ctx, d.h2so4, h2Opts, isDark);
    if (dragTarget === 'b27_6_lamp') drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
    if (dragTarget === 'b27_6_lighter') drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.94, 0, 0, nowMs);
  }
};
