/* ==========================================================================
   SinHoLab v2.0 — Bài 27: Acetic acid (CH₃COOH 10%) — 5 Phép thử SGK tr.124
   t1: Giấy quỳ tím → đỏ
   t2: Tác dụng kim loại Mg → tan dần, sủi bọt khí H₂
   t3: Tác dụng bột CuO đen (đun nhẹ đèn cồn) → tan dần, dung dịch xanh lam
   t4: Trung hòa NaOH 10% + Phenolphthalein (hồng → mất màu)
   t5: Tác dụng đá vôi CaCO₃ → tan dần, sủi bọt khí CO₂
   ========================================================================== */

const LabBai27 = {
  s: {},

  init(expId) {
    if (!expId || expId === 't1') {
      this.s.t1 = {
        bottle: { x: 245, y: 360, hx: 245, hy: 360, angle: 0, capOpen: false, capX: 245, capY: 274 },
        pipette: { x: 430, y: 366, hx: 430, hy: 366, fill: 0, squeezing: false, dropCooldown: 0 },
        watch: { x: 675, y: 416, drops: 0, redness: 0, targetRed: 0 }
      };
    }
    if (!expId || expId === 't2') {
      this.s.t2 = {
        bottle: { x: 195, y: 360, hx: 195, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 195, capY: 274 },
        tube: { x: 475, y: 334, ml: 0, solid: null, mgIn: false, reacting: false, done: false, popFlash: 0, temp: 25 },
        mgDish: { x: 670, y: 418, kind: 'mg', label: 'Mảnh Mg' },
        forceps: { x: 825, y: 418, hx: 825, hy: 418, holding: null }
      };
    }
    if (!expId || expId === 't3') {
      this.s.t3 = {
        bottle: { x: 170, y: 360, hx: 170, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 170, capY: 274 },
        cuoDish: { x: 325, y: 420, kind: 'cuo', label: 'Bột CuO đen' },
        tube: { x: 515, y: 334, ml: 0, solid: null, cuoIn: false, temp: 25, blueProgress: 0, noHeatTimer: 0, noHeatEgg: false, reacting: false, done: false },
        spatula: { x: 695, y: 422, hx: 695, hy: 422, hasCuO: false },
        lamp: { x: 842, y: 400, hx: 842, hy: 400, on: false }
      };
    }
    if (!expId || expId === 't4') {
      this.s.t4 = {
        naoh: { x: 165, y: 360, hx: 165, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 165, capY: 274 },
        pheno: { x: 315, y: 374, hx: 315, hy: 374, angle: 0, capOpen: false, capX: 315, capY: 298, dropCooldown: 0 },
        tube: { x: 505, y: 334, ml: 0, naohMl: 0, acidMl: 0, hasPheno: false, pinkLevel: 0, neutralized: false, temp: 25 },
        acid: { x: 705, y: 360, hx: 705, hy: 360, angle: 0, capOpen: false, capX: 705, capY: 274 },
        pipette: { x: 855, y: 366, hx: 855, hy: 366, fill: 0, squeezing: false, dropCooldown: 0 }
      };
    }
    if (!expId || expId === 't5') {
      this.s.t5 = {
        bottle: { x: 195, y: 360, hx: 195, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 195, capY: 274 },
        tube: { x: 475, y: 334, ml: 0, solid: null, stoneIn: false, reacting: false, done: false, temp: 25 },
        stoneDish: { x: 670, y: 418, kind: 'caco3', label: 'Đá vôi CaCO₃' },
        forceps: { x: 825, y: 418, hx: 825, hy: 418, holding: null }
      };
    }
  },

  getChecklist(expId, unlocked) {
    const d = this.s[expId];
    if (expId === 't1') {
      return [
        { label: 'Mở nắp lọ Acetic acid 10%', done: !!(d.bottle.capOpen || d.pipette.fill > 0 || unlocked.b27_litmus) },
        { label: 'Kéo ống hút vào lọ để hút acetic acid', done: !!(d.pipette.fill > 0.1 || d.watch.drops > 0 || unlocked.b27_litmus) },
        { label: 'Nhỏ vài giọt acid lên giấy quỳ tím', done: !!unlocked.b27_litmus }
      ];
    }
    if (expId === 't2') {
      return [
        { label: 'Mở nắp & rót ~2 mL CH₃COOH 10% vào ống nghiệm', done: !!(d.tube.ml >= 1.5 || unlocked.b27_mg) },
        { label: 'Dùng panh gắp mảnh Mg thả vào ống nghiệm', done: !!(d.tube.mgIn || unlocked.b27_mg) },
        { label: 'Quan sát Mg tan dần và sủi bọt khí H₂', done: !!unlocked.b27_mg }
      ];
    }
    if (expId === 't3') {
      return [
        { label: 'Dùng thìa lấy bột CuO đen cho vào ống nghiệm', done: !!(d.tube.cuoIn || unlocked.b27_cuo) },
        { label: 'Rót ~2 mL CH₃COOH 10% vào ống nghiệm', done: !!(d.tube.ml >= 1.5 || unlocked.b27_cuo) },
        { label: 'Chạm đèn cồn để bật lửa & kéo đun nhẹ đáy ống', done: !!unlocked.b27_cuo }
      ];
    }
    if (expId === 't4') {
      return [
        { label: 'Mở nắp & rót ~1 mL NaOH 10% vào ống nghiệm', done: !!(d.tube.naohMl >= 0.8 || unlocked.b27_naoh) },
        { label: 'Mở lọ Phenolphthalein & nhỏ vào ống (hóa hồng)', done: !!(d.tube.hasPheno || unlocked.b27_naoh) },
        { label: 'Hút CH₃COOH 10% nhỏ từ từ đến khi mất màu hồng', done: !!unlocked.b27_naoh }
      ];
    }
    return [
      { label: 'Dùng panh gắp mẫu đá vôi CaCO₃ thả vào ống nghiệm', done: !!(d.tube.stoneIn || unlocked.b27_caco3) },
      { label: 'Mở nắp & rót CH₃COOH 10% vào ống nghiệm', done: !!(d.tube.ml >= 1.5 || unlocked.b27_caco3) },
      { label: 'Quan sát đá vôi tan dần và sủi bọt khí CO₂', done: !!unlocked.b27_caco3 }
    ];
  },

  isCompleted(expId, unlocked) {
    // Allow quiz once at least 2 of the 5 tests (or current test) are completed!
    const count = ['b27_litmus', 'b27_mg', 'b27_cuo', 'b27_naoh', 'b27_caco3'].filter(k => unlocked[k]).length;
    return count >= 2;
  },

  isTabDone(expId, unlocked) {
    const map = { t1: 'b27_litmus', t2: 'b27_mg', t3: 'b27_cuo', t4: 'b27_naoh', t5: 'b27_caco3' };
    return !!unlocked[map[expId]];
  },

  getNextStep(expId, unlocked) {
    const d = this.s[expId];
    if (expId === 't1') {
      if (!d.bottle.capOpen && d.pipette.fill < 0.1) return { text: 'Chạm vào nắp lọ Acetic acid 10% để mở nắp.', from: { x: d.bottle.capX, y: d.bottle.capY }, to: null };
      if (d.pipette.fill < 0.1 && !unlocked.b27_litmus) return { text: 'Kéo ống hút nhỏ giọt nhúng vào miệng lọ Acetic acid để hút dung dịch.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: d.bottle.x, y: d.bottle.y - 82 } };
      if (!unlocked.b27_litmus) return { text: 'Kéo đầu ống hút lên trên mẩu giấy quỳ tím để nhỏ vài giọt acid.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: d.watch.x, y: d.watch.y - 85 } };
      return { text: 'Giấy quỳ tím đã hóa đỏ! Chuyển sang Phép thử 2 (+ Mg) trên thanh phía trên.', from: null, to: null };
    }
    if (expId === 't2') {
      if (!d.bottle.capOpen && d.tube.ml < 1.5) return { text: 'Chạm nắp lọ CH₃COOH 10% để mở nắp.', from: { x: d.bottle.capX, y: d.bottle.capY }, to: null };
      if (d.tube.ml < 1.5) return { text: 'Kéo lọ CH₃COOH 10% lên miệng ống nghiệm để rót khoảng 2 mL.', from: { x: d.bottle.x, y: d.bottle.y }, to: { x: d.tube.x - 45, y: d.tube.y - 150 } };
      if (!d.forceps.holding && !d.tube.mgIn) return { text: 'Kéo panh kẹp lại đĩa Mg để gắp một mảnh Magie.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.mgDish.x + 48, y: d.mgDish.y } };
      if (d.forceps.holding) return { text: 'Kéo panh đang kẹp mảnh Mg lên miệng ống nghiệm rồi thả ra.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.tube.x + 48, y: d.tube.y - 110 } };
      return { text: 'Mg phản ứng mạnh tạo bọt khí H₂! Chuyển sang Phép thử 3 (+ CuO).', from: null, to: null };
    }
    if (expId === 't3') {
      if (!d.spatula.hasCuO && !d.tube.cuoIn) return { text: 'Kéo thìa thủy tinh chạm vào đĩa bột CuO màu đen để lấy 1/3 thìa bột.', from: { x: d.spatula.x, y: d.spatula.y }, to: { x: d.cuoDish.x + 48, y: d.cuoDish.y } };
      if (d.spatula.hasCuO) return { text: 'Kéo thìa bột CuO lên miệng ống nghiệm rồi thả vào đáy ống.', from: { x: d.spatula.x, y: d.spatula.y }, to: { x: d.tube.x + 46, y: d.tube.y - 112 } };
      if (!d.bottle.capOpen && d.tube.ml < 1.5) return { text: 'Chạm nắp lọ CH₃COOH 10% để mở nắp.', from: { x: d.bottle.capX, y: d.bottle.capY }, to: null };
      if (d.tube.ml < 1.5) return { text: 'Kéo lọ CH₃COOH 10% lên miệng ống nghiệm để rót ~2 mL acid.', from: { x: d.bottle.x, y: d.bottle.y }, to: { x: d.tube.x - 48, y: d.tube.y - 150 } };
      if (!d.lamp.on && !unlocked.b27_cuo) return { text: 'Chạm vào đèn cồn để châm lửa trước khi đun nhẹ.', from: { x: d.lamp.x, y: d.lamp.y }, to: null };
      if (!unlocked.b27_cuo) return { text: 'Kéo đèn cồn đang cháy lại gần đáy ống nghiệm để đun nhẹ hỗn hợp.', from: { x: d.lamp.x, y: d.lamp.y }, to: { x: d.tube.x, y: d.tube.y + 135 } };
      return { text: 'Bột CuO đen đã tan tạo dung dịch xanh lam (CH₃COO)₂Cu! Sang Phép thử 4 (+ NaOH).', from: null, to: null };
    }
    if (expId === 't4') {
      if (!d.naoh.capOpen && d.tube.naohMl < 0.8) return { text: 'Chạm nắp lọ NaOH 10% để mở nắp.', from: { x: d.naoh.capX, y: d.naoh.capY }, to: null };
      if (d.tube.naohMl < 0.8) return { text: 'Kéo lọ NaOH 10% lên miệng ống nghiệm để rót ~1 mL dung dịch kiềm.', from: { x: d.naoh.x, y: d.naoh.y }, to: { x: d.tube.x - 48, y: d.tube.y - 150 } };
      if (!d.pheno.capOpen && !d.tube.hasPheno) return { text: 'Chạm nắp lọ Phenolphthalein để mở nắp.', from: { x: d.pheno.capX, y: d.pheno.capY }, to: null };
      if (!d.tube.hasPheno) return { text: 'Kéo lọ Phenolphthalein lên miệng ống nghiệm để nhỏ vài giọt chỉ thị.', from: { x: d.pheno.x, y: d.pheno.y }, to: { x: d.tube.x - 42, y: d.tube.y - 148 } };
      if (!d.acid.capOpen && d.pipette.fill < 0.1 && !unlocked.b27_naoh) return { text: 'Chạm nắp lọ CH₃COOH 10% bên phải để mở nắp.', from: { x: d.acid.capX, y: d.acid.capY }, to: null };
      if (d.pipette.fill < 0.1 && !unlocked.b27_naoh) return { text: 'Kéo ống hút nhỏ giọt nhúng vào lọ CH₃COOH 10% để hút dung dịch.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: d.acid.x, y: d.acid.y - 82 } };
      if (!unlocked.b27_naoh) return { text: 'Kéo đầu ống hút lên miệng ống nghiệm màu hồng để nhỏ từ từ CH₃COOH tới khi mất màu.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: d.tube.x, y: d.tube.y - 140 } };
      return { text: 'Dung dịch đã mất màu hồng hoàn toàn do phản ứng trung hòa! Sang Phép thử 5 (+ Đá vôi).', from: null, to: null };
    }
    // t5
    if (!d.forceps.holding && !d.tube.stoneIn) return { text: 'Kéo panh kẹp lại đĩa đá vôi để gắp mẫu CaCO₃.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.stoneDish.x + 48, y: d.stoneDish.y } };
    if (d.forceps.holding) return { text: 'Kéo panh kẹp đá vôi lên miệng ống nghiệm rồi thả vào.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.tube.x + 48, y: d.tube.y - 110 } };
    if (!d.bottle.capOpen && d.tube.ml < 1.5) return { text: 'Chạm nắp lọ CH₃COOH 10% để mở nắp.', from: { x: d.bottle.capX, y: d.bottle.capY }, to: null };
    if (d.tube.ml < 1.5) return { text: 'Kéo lọ CH₃COOH 10% lên miệng ống nghiệm rót vào đá vôi để quan sát khí CO₂.', from: { x: d.bottle.x, y: d.bottle.y }, to: { x: d.tube.x - 48, y: d.tube.y - 150 } };
    return { text: 'Hoàn thành Bài 27! Mở mục "Câu hỏi" ở thanh công cụ để ôn tập kiến thức.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (expId === 't1') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 48 * pad, 38 * pad)) {
        d.bottle.capOpen = !d.bottle.capOpen; LabAudio.playGlassClick();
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
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'b27_1_pip') { this.s.t1.pipette.x = nx; this.s.t1.pipette.y = ny; }
    else if (target === 'b27_2_bottle') { this.s.t2.bottle.x = nx; this.s.t2.bottle.y = ny; }
    else if (target === 'b27_2_forceps') { this.s.t2.forceps.x = nx; this.s.t2.forceps.y = ny; }
    else if (target === 'b27_3_bottle') { this.s.t3.bottle.x = nx; this.s.t3.bottle.y = ny; }
    else if (target === 'b27_3_spatula') { this.s.t3.spatula.x = nx; this.s.t3.spatula.y = ny; }
    else if (target === 'b27_3_lamp') { this.s.t3.lamp.x = nx; this.s.t3.lamp.y = ny; }
    else if (target === 'b27_4_naoh') { this.s.t4.naoh.x = nx; this.s.t4.naoh.y = ny; }
    else if (target === 'b27_4_pheno') { this.s.t4.pheno.x = nx; this.s.t4.pheno.y = ny; }
    else if (target === 'b27_4_pip') { this.s.t4.pipette.x = nx; this.s.t4.pipette.y = ny; }
    else if (target === 'b27_5_bottle') { this.s.t5.bottle.x = nx; this.s.t5.bottle.y = ny; }
    else if (target === 'b27_5_forceps') { this.s.t5.forceps.x = nx; this.s.t5.forceps.y = ny; }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'b27_2_forceps' && this.s.t2.forceps.holding === 'mg') {
      const f = this.s.t2.forceps, tu = this.s.t2.tube;
      if (helpers.hitBox(f.x - 52, f.y, tu.x, tu.y - 90, 82, 110) && !tu.mgIn) {
        f.holding = null; tu.mgIn = true; tu.solid = { kind: 'mg', y: tu.y - 92, amount: 1.0 };
        LabAudio.playMetalClink();
      }
    } else if (target === 'b27_3_spatula' && this.s.t3.spatula.hasCuO) {
      const sp = this.s.t3.spatula, tu = this.s.t3.tube;
      if (helpers.hitBox(sp.x - 48, sp.y, tu.x, tu.y - 90, 84, 110) && !tu.cuoIn) {
        sp.hasCuO = false; tu.cuoIn = true; tu.solid = { kind: 'cuo', y: tu.y + 82, amount: 1.0 };
        LabAudio.playGlassClick();
        helpers.showToast('Đã cho 1/3 thìa bột CuO đen vào ống nghiệm', 'info');
      }
    } else if (target === 'b27_3_lamp' && !moved) {
      this.s.t3.lamp.on = !this.s.t3.lamp.on;
      LabAudio.playIgnite();
    } else if (target === 'b27_5_forceps' && this.s.t5.forceps.holding === 'caco3') {
      const f = this.s.t5.forceps, tu = this.s.t5.tube;
      if (helpers.hitBox(f.x - 52, f.y, tu.x, tu.y - 90, 82, 110) && !tu.stoneIn) {
        f.holding = null; tu.stoneIn = true; tu.solid = { kind: 'caco3', y: tu.y - 92, amount: 1.0 };
        LabAudio.playMetalClink();
      }
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s[expId];
    if (expId === 't1') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 44, 34)) return { text: d.bottle.capOpen ? 'Nắp lọ (Chạm đậy)' : 'Nắp lọ (Chạm mở)', x: d.bottle.capX, y: d.bottle.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 44, 155)) return { text: 'Ống hút nhỏ giọt (Kéo hút & nhỏ acid)', x: d.pipette.x, y: d.pipette.y - 88, grab: true };
      if (helpers.hitBox(p.x, p.y, d.watch.x, d.watch.y, 170, 62)) return { text: 'Đĩa kính đựng giấy quỳ tím', x: d.watch.x, y: d.watch.y - 42, grab: false };
    } else if (expId === 't2') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 44, 34)) return { text: d.bottle.capOpen ? 'Nắp lọ (Chạm đậy)' : 'Nắp lọ (Chạm mở)', x: d.bottle.capX, y: d.bottle.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.bottle.x, d.bottle.y, 86, 158)) return { text: 'Acetic acid 10% (Kéo để rót)', x: d.bottle.x, y: d.bottle.y - 95, grab: true };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 126, 52)) return { text: 'Panh kẹp inox (Gắp mảnh Mg)', x: d.forceps.x, y: d.forceps.y - 34, grab: true };
    } else if (expId === 't3') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 44, 34)) return { text: d.bottle.capOpen ? 'Nắp lọ (Chạm đậy)' : 'Nắp lọ (Chạm mở)', x: d.bottle.capX, y: d.bottle.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.bottle.x, d.bottle.y, 86, 158)) return { text: 'Acetic acid 10%', x: d.bottle.x, y: d.bottle.y - 95, grab: true };
      if (helpers.hitBox(p.x, p.y, d.spatula.x, d.spatula.y, 128, 46)) return { text: 'Thìa thủy tinh (Lấy bột CuO)', x: d.spatula.x, y: d.spatula.y - 30, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y, 84, 108)) return { text: 'Đèn cồn (Chạm bật/tắt · Kéo đun nóng)', x: d.lamp.x, y: d.lamp.y - 68, grab: true };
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
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s[expId];
    if (expId === 't1') {
      if (ad.phase === 0) {
        if (ad.t > 0.7) { d.bottle.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        d.pipette.x = damp(d.pipette.x, d.bottle.x, 3.0, dt);
        d.pipette.y = damp(d.pipette.y, d.bottle.y - 108, 3.0, dt);
        if (d.pipette.fill >= 0.85 && ad.t > 0.9) { ad.phase = 2; ad.t = 0; }
      } else if (ad.phase === 2) {
        d.pipette.x = damp(d.pipette.x, d.watch.x, 2.8, dt);
        d.pipette.y = damp(d.pipette.y, d.watch.y - 104, 2.8, dt);
        if (d.watch.redness > 0.85 && ad.t > 1.8) helpers.stopAutoDemo();
      }
      return;
    }
    if (expId === 't2') {
      if (ad.phase === 0) {
        if (ad.t > 0.7) { d.bottle.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        d.bottle.x = damp(d.bottle.x, d.tube.x - 52, 2.8, dt); d.bottle.y = damp(d.bottle.y, d.tube.y - 152, 2.8, dt);
        if (d.tube.ml >= 2.2) { ad.phase = 2; ad.t = 0; }
      } else if (ad.phase === 2) {
        d.bottle.x = damp(d.bottle.x, d.bottle.hx, 3.2, dt); d.bottle.y = damp(d.bottle.y, d.bottle.hy, 3.2, dt);
        d.forceps.x = damp(d.forceps.x, d.mgDish.x + 52, 2.8, dt); d.forceps.y = damp(d.forceps.y, d.mgDish.y, 2.8, dt);
        if (d.forceps.holding === 'mg' && ad.t > 0.9) { ad.phase = 3; ad.t = 0; }
      } else if (ad.phase === 3) {
        d.forceps.x = damp(d.forceps.x, d.tube.x + 50, 2.8, dt); d.forceps.y = damp(d.forceps.y, d.tube.y - 110, 2.8, dt);
        if (Math.hypot(d.forceps.x - (d.tube.x + 50), d.forceps.y - (d.tube.y - 110)) < 16 && d.forceps.holding) {
          d.forceps.holding = null; d.tube.mgIn = true; d.tube.solid = { kind: 'mg', y: d.tube.y - 92, amount: 1.0 };
          LabAudio.playMetalClink(); ad.phase = 4; ad.t = 0;
        }
      } else if (ad.phase === 4) {
        d.forceps.x = damp(d.forceps.x, d.forceps.hx, 3.2, dt); d.forceps.y = damp(d.forceps.y, d.forceps.hy, 3.2, dt);
        if (ad.t > 2.4) helpers.stopAutoDemo();
      }
      return;
    }
    if (expId === 't3') {
      if (ad.phase === 0) {
        d.spatula.x = damp(d.spatula.x, d.cuoDish.x + 48, 2.8, dt); d.spatula.y = damp(d.spatula.y, d.cuoDish.y, 2.8, dt);
        if (d.spatula.hasCuO && ad.t > 0.9) { ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        d.spatula.x = damp(d.spatula.x, d.tube.x + 46, 2.8, dt); d.spatula.y = damp(d.spatula.y, d.tube.y - 112, 2.8, dt);
        if (Math.hypot(d.spatula.x - (d.tube.x + 46), d.spatula.y - (d.tube.y - 112)) < 16 && d.spatula.hasCuO) {
          d.spatula.hasCuO = false; d.tube.cuoIn = true; d.tube.solid = { kind: 'cuo', y: d.tube.y + 82, amount: 1.0 };
          LabAudio.playGlassClick(); d.bottle.capOpen = true; ad.phase = 2; ad.t = 0;
        }
      } else if (ad.phase === 2) {
        d.spatula.x = damp(d.spatula.x, d.spatula.hx, 3.2, dt); d.spatula.y = damp(d.spatula.y, d.spatula.hy, 3.2, dt);
        d.bottle.x = damp(d.bottle.x, d.tube.x - 52, 2.8, dt); d.bottle.y = damp(d.bottle.y, d.tube.y - 152, 2.8, dt);
        if (d.tube.ml >= 2.2) { ad.phase = 3; ad.t = 0; }
      } else if (ad.phase === 3) {
        d.bottle.x = damp(d.bottle.x, d.bottle.hx, 3.2, dt); d.bottle.y = damp(d.bottle.y, d.bottle.hy, 3.2, dt);
        if (!d.lamp.on && ad.t > 0.7) { d.lamp.on = true; LabAudio.playIgnite(); }
        if (d.lamp.on) {
          d.lamp.x = damp(d.lamp.x, d.tube.x, 2.6, dt); d.lamp.y = damp(d.lamp.y, d.tube.y + 148, 2.6, dt);
        }
        if (d.tube.blueProgress >= 0.92 && ad.t > 2.8) helpers.stopAutoDemo();
      }
      return;
    }
    if (expId === 't4') {
      if (ad.phase === 0) {
        if (ad.t > 0.65) { d.naoh.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        d.naoh.x = damp(d.naoh.x, d.tube.x - 50, 2.8, dt); d.naoh.y = damp(d.naoh.y, d.tube.y - 150, 2.8, dt);
        if (d.tube.naohMl >= 1.2) { d.pheno.capOpen = true; ad.phase = 2; ad.t = 0; }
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
        if (d.tube.neutralized && ad.t > 1.8) helpers.stopAutoDemo();
      }
      return;
    }
    // t5
    if (ad.phase === 0) {
      d.forceps.x = damp(d.forceps.x, d.stoneDish.x + 52, 2.8, dt); d.forceps.y = damp(d.forceps.y, d.stoneDish.y, 2.8, dt);
      if (d.forceps.holding === 'caco3' && ad.t > 0.85) { ad.phase = 1; ad.t = 0; }
    } else if (ad.phase === 1) {
      d.forceps.x = damp(d.forceps.x, d.tube.x + 50, 2.8, dt); d.forceps.y = damp(d.forceps.y, d.tube.y - 110, 2.8, dt);
      if (Math.hypot(d.forceps.x - (d.tube.x + 50), d.forceps.y - (d.tube.y - 110)) < 16 && d.forceps.holding) {
        d.forceps.holding = null; d.tube.stoneIn = true; d.tube.solid = { kind: 'caco3', y: d.tube.y - 92, amount: 1.0 };
        LabAudio.playMetalClink(); d.bottle.capOpen = true; ad.phase = 2; ad.t = 0;
      }
    } else if (ad.phase === 2) {
      d.forceps.x = damp(d.forceps.x, d.forceps.hx, 3.2, dt); d.forceps.y = damp(d.forceps.y, d.forceps.hy, 3.2, dt);
      d.bottle.x = damp(d.bottle.x, d.tube.x - 52, 2.8, dt); d.bottle.y = damp(d.bottle.y, d.tube.y - 152, 2.8, dt);
      if (d.tube.ml >= 2.2) { ad.phase = 3; ad.t = 0; }
    } else if (ad.phase === 3) {
      d.bottle.x = damp(d.bottle.x, d.bottle.hx, 3.2, dt); d.bottle.y = damp(d.bottle.y, d.bottle.hy, 3.2, dt);
      if (ad.t > 2.5) helpers.stopAutoDemo();
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s[expId];

    // Helper for bottle cap follow
    const updateCap = (b, dx = -54) => {
      if (b.capOpen) {
        b.capX = damp(b.capX, b.hx + dx, 6.0, dt);
        b.capY = damp(b.capY, b.hy + 66, 6.0, dt);
      } else {
        b.capX = b.x + Math.sin(b.angle || 0) * 82;
        b.capY = b.y - Math.cos(b.angle || 0) * 82;
      }
    };

    if (expId === 't1') {
      updateCap(d.bottle);
      const pip = d.pipette, w = d.watch;
      if (dragTarget !== 'b27_1_pip' && !autoActive) {
        pip.x = damp(pip.x, pip.hx, 4.2, dt); pip.y = damp(pip.y, pip.hy, 4.2, dt);
      }
      pip.dropCooldown = Math.max(0, pip.dropCooldown - dt);
      pip.squeezing = false;

      // Sucking acid from open bottle
      if (d.bottle.capOpen && helpers.hitBox(pip.x, pip.y + 66, d.bottle.x, d.bottle.y - 44, 48, 86)) {
        if (pip.fill < 1.0) {
          pip.fill = Math.min(1.0, pip.fill + dt * 1.15);
          pip.squeezing = true;
          if (pip.fill >= 0.96) LabAudio.playDrop();
        }
      } else if (!d.bottle.capOpen && dragTarget === 'b27_1_pip' && helpers.hitBox(pip.x, pip.y + 66, d.bottle.x, d.bottle.y - 78, 52, 46) && helpers.canEaster()) {
        helpers.setEasterCooldown(1.8);
        helpers.showToast('Chạm nắp xanh lọ Acetic acid để mở nắp trước khi hút!', 'warn');
      }

      // Dripping onto purple litmus paper -> Top-Down Precision Minigame (manual mode)
      if (pip.fill > 0.05 && helpers.hitBox(pip.x, pip.y + 68, w.x, w.y - 34, 130, 80)) {
        if (!autoActive && dragTarget === 'b27_1_pip' && w.drops < 3 && !LabMinigame.active) {
          helpers.cancelDrag();
          pip.x = pip.hx; pip.y = pip.hy;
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
              if (w.drops >= 2) helpers.unlockDiscovery('b27_litmus', 'Acetic acid làm quỳ tím hóa đỏ');
            }
          });
          return;
        }
        if (autoActive) {
          pip.squeezing = true;
          if (pip.dropCooldown <= 0) {
            pip.dropCooldown = 0.42;
            pip.fill = Math.max(0, pip.fill - 0.16);
            w.drops++;
            w.targetRed = Math.min(1.0, w.targetRed + 0.34);
            LabAudio.playDrop();
            helpers.spawn({ type: 'drop', x: pip.x, y: pip.y + 68, vx: 0, vy: 115, size: 3.1, life: 0.7, decay: 1.4, targetY: w.y + 2 });
            if (w.drops >= 2) helpers.unlockDiscovery('b27_litmus', 'Acetic acid làm quỳ tím hóa đỏ');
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

      const overTube = b.x > tu.x - 125 && b.x < tu.x + 90 && b.y < tu.y - 76;
      if (overTube && b.capOpen) { b.angle = damp(b.angle, 0.9, 5.2, dt); b.pouring = b.angle > 0.56; }
      else { b.angle = damp(b.angle, 0, 5.8, dt); b.pouring = false; }

      LabAudio.setPour(b.pouring);
      if (b.pouring && tu.ml < 4.5) {
        tu.ml = Math.min(4.5, tu.ml + dt * 1.05);
        const sx = b.x + Math.sin(b.angle) * 82, sy = b.y - Math.cos(b.angle) * 82;
        if (Math.random() < 0.7) {
          helpers.spawn({ type: 'drop', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 140, size: 3, life: 0.8, decay: 1.25, targetY: tu.y + 84 - tu.ml * 28 });
        }
      }

      if (!f.holding && !tu.mgIn && helpers.hitBox(f.x - 52, f.y, d.mgDish.x, d.mgDish.y, 76, 48)) {
        if (!autoActive && dragTarget === 'b27_2_forceps' && !LabMinigame.active) {
          helpers.cancelDrag();
          f.x = f.hx; f.y = f.hy;
          LabMinigame.open({
            mode: 'dish_solid_topdown',
            solidKind: 'mg',
            title: 'Gắp mảnh kim loại Magie (Mg)',
            subtitle: 'Góc nhìn từ trên xuống · Chạm vùng xanh lá để kẹp mảnh Mg',
            actionLabel: 'GẮP MẢNH Mg',
            hitText: 'Đã gắp chắc mảnh Magie!',
            needed: 1,
            speed: 0.90,
            zoneWidth: 0.30,
            onHit: () => {
              f.holding = 'mg';
              LabAudio.playMetalClink();
              helpers.showToast('Đã gắp mảnh Magie (Mg)', 'info');
            }
          });
          return;
        }
        f.holding = 'mg'; LabAudio.playMetalClink();
        helpers.showToast('Đã gắp mảnh Magie (Mg)', 'info');
      }

      if (tu.mgIn && tu.solid) {
        const botY = tu.y + 80;
        if (tu.solid.y < botY) tu.solid.y = Math.min(botY, tu.solid.y + dt * 190);
        else if (tu.ml >= 0.8 && !tu.done) {
          tu.reacting = true;
          LabAudio.setFizz(true, true);
          helpers.unlockDiscovery('b27_mg', 'Acetic acid tác dụng với kim loại Mg giải phóng H₂');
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
            helpers.showToast('Mảnh Mg đã tan hoàn toàn tạo dung dịch (CH₃COO)₂Mg!', 'check');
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
      if (dragTarget !== 'b27_3_bottle' && !autoActive) { b.x = damp(b.x, b.hx, 4.2, dt); b.y = damp(b.y, b.hy, 4.2, dt); }
      if (dragTarget !== 'b27_3_spatula' && !autoActive) { sp.x = damp(sp.x, sp.hx, 4.2, dt); sp.y = damp(sp.y, sp.hy, 4.2, dt); }
      if (dragTarget !== 'b27_3_lamp' && !autoActive) { lamp.x = damp(lamp.x, lamp.hx, 4.0, dt); lamp.y = damp(lamp.y, lamp.hy, 4.0, dt); }
      updateCap(b);

      const overTube = b.x > tu.x - 125 && b.x < tu.x + 90 && b.y < tu.y - 76;
      if (overTube && b.capOpen) { b.angle = damp(b.angle, 0.9, 5.2, dt); b.pouring = b.angle > 0.56; }
      else { b.angle = damp(b.angle, 0, 5.8, dt); b.pouring = false; }

      LabAudio.setPour(b.pouring);
      LabAudio.setFlame(lamp.on, false);
      LabAudio.setFizz(false);

      if (b.pouring && tu.ml < 4.5) {
        tu.ml = Math.min(4.5, tu.ml + dt * 1.05);
        const sx = b.x + Math.sin(b.angle) * 82, sy = b.y - Math.cos(b.angle) * 82;
        if (Math.random() < 0.7) {
          helpers.spawn({ type: 'drop', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 140, size: 3, life: 0.8, decay: 1.25, targetY: tu.y + 84 - tu.ml * 28 });
        }
      }

      if (!sp.hasCuO && !tu.cuoIn && helpers.hitBox(sp.x - 48, sp.y, d.cuoDish.x, d.cuoDish.y, 76, 48)) {
        if (!autoActive && dragTarget === 'b27_3_spatula' && !LabMinigame.active) {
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
            }
          });
          return;
        }
        sp.hasCuO = true; LabAudio.playGlassClick();
        helpers.showToast('Đã xúc 1/3 thìa bột CuO màu đen', 'info');
      }

      // Heating tube gently with spirit lamp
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
            helpers.unlockDiscovery('b27_cuo', 'CuO đen tan tạo dung dịch (CH₃COO)₂Cu màu xanh lam');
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

      // Smoothly tint liquid from clear to gorgeous copper(II) acetate cyan-blue!
      const p = tu.blueProgress;
      const r1 = Math.round(186 - p * 168), g1 = Math.round(230 - p * 84), b1 = Math.round(253 - p * 28);
      const r2 = Math.round(125 - p * 115), g2 = Math.round(211 - p * 98), b2 = Math.round(252 - p * 44);
      tu.liquidTop = `rgba(${r1},${g1},${b1},${0.54 + p * 0.28})`;
      tu.liquidBot = `rgba(${r2},${g2},${b2},${0.36 + p * 0.44})`;
      return;
    }

    if (expId === 't4') {
      const naoh = d.naoh, pheno = d.pheno, tu = d.tube, acid = d.acid, pip = d.pipette;
      if (dragTarget !== 'b27_4_naoh' && !autoActive) { naoh.x = damp(naoh.x, naoh.hx, 4.2, dt); naoh.y = damp(naoh.y, naoh.hy, 4.2, dt); }
      if (dragTarget !== 'b27_4_pheno' && !autoActive) { pheno.x = damp(pheno.x, pheno.hx, 4.2, dt); pheno.y = damp(pheno.y, pheno.hy, 4.2, dt); }
      if (dragTarget !== 'b27_4_pip' && !autoActive) { pip.x = damp(pip.x, pip.hx, 4.2, dt); pip.y = damp(pip.y, pip.hy, 4.2, dt); }

      updateCap(naoh, -50);
      updateCap(acid, 52);
      if (pheno.capOpen) {
        pheno.capX = damp(pheno.capX, pheno.hx - 44, 6.0, dt); pheno.capY = damp(pheno.capY, pheno.hy + 54, 6.0, dt);
      } else {
        pheno.capX = pheno.x + Math.sin(pheno.angle || 0) * 68; pheno.capY = pheno.y - Math.cos(pheno.angle || 0) * 68;
      }

      // Pouring NaOH 10%
      const overNaOH = naoh.x > tu.x - 125 && naoh.x < tu.x + 85 && naoh.y < tu.y - 76;
      if (overNaOH && naoh.capOpen) { naoh.angle = damp(naoh.angle, 0.9, 5.2, dt); naoh.pouring = naoh.angle > 0.56; }
      else { naoh.angle = damp(naoh.angle, 0, 5.8, dt); naoh.pouring = false; }

      LabAudio.setPour(naoh.pouring);
      if (naoh.pouring && tu.naohMl < 2.2) {
        tu.naohMl = Math.min(2.2, tu.naohMl + dt * 0.95);
        tu.ml = tu.naohMl + tu.acidMl;
        const sx = naoh.x + Math.sin(naoh.angle) * 82, sy = naoh.y - Math.cos(naoh.angle) * 82;
        if (Math.random() < 0.7) helpers.spawn({ type: 'drop', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 140, size: 2.9, life: 0.75, decay: 1.3, targetY: tu.y + 84 - tu.ml * 28 });
      }

      // Adding Phenolphthalein drops
      pheno.dropCooldown = Math.max(0, pheno.dropCooldown - dt);
      const overPheno = pheno.x > tu.x - 115 && pheno.x < tu.x + 85 && pheno.y < tu.y - 76;
      if (overPheno && pheno.capOpen) {
        pheno.angle = damp(pheno.angle, 0.95, 5.2, dt);
        if (pheno.angle > 0.6 && pheno.dropCooldown <= 0) {
          pheno.dropCooldown = 0.45;
          LabAudio.playDrop();
          const sx = pheno.x + Math.sin(pheno.angle) * 68, sy = pheno.y - Math.cos(pheno.angle) * 68;
          helpers.spawn({ type: 'drop', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 130, size: 2.8, life: 0.75, decay: 1.35, targetY: tu.y + 84 - tu.ml * 28 });
          if (tu.naohMl >= 0.4) {
            tu.hasPheno = true;
            if (!tu.neutralized) tu.pinkLevel = Math.min(1.0, tu.pinkLevel + 0.55);
          } else if (helpers.canEaster()) {
            helpers.setEasterCooldown(2.5);
            helpers.showEasterBanner('Chưa có dung dịch base!', 'Phenolphthalein không đổi màu khi chưa có NaOH (môi trường kiềm). Hãy rót NaOH 10% trước nhé!');
            helpers.unlockEasterEgg('phenolph_in_acid');
          }
        }
      } else {
        pheno.angle = damp(pheno.angle, 0, 5.8, dt);
      }

      // Pipette sucking CH3COOH 10% & titrating into pink tube
      pip.dropCooldown = Math.max(0, pip.dropCooldown - dt);
      pip.squeezing = false;
      if (acid.capOpen && helpers.hitBox(pip.x, pip.y + 66, acid.x, acid.y - 44, 48, 86)) {
        if (pip.fill < 1.0) { pip.fill = Math.min(1.0, pip.fill + dt * 1.15); pip.squeezing = true; }
      }
      if (pip.fill > 0.05 && helpers.hitBox(pip.x, pip.y + 68, tu.x, tu.y - 98, 66, 70)) {
        if (!autoActive && dragTarget === 'b27_4_pip' && tu.hasPheno && !tu.neutralized && !LabMinigame.active) {
          helpers.cancelDrag();
          pip.x = pip.hx; pip.y = pip.hy;
          LabMinigame.open({
            mode: 'tube_topdown',
            title: 'Chuẩn độ CH₃COOH vào NaOH',
            subtitle: 'Nhìn từ miệng ống nghiệm · Nhỏ từng giọt tới khi dung dịch mất màu hồng',
            actionLabel: 'NHỎ CHUẨN ĐỘ',
            hitText: 'Màu hồng đang nhạt dần!',
            needed: 4,
            initialHits: Math.round((1 - tu.pinkLevel) * 4),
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
                tu.pinkLevel = 0; tu.neutralized = true;
                helpers.unlockDiscovery('b27_naoh', 'Phản ứng trung hòa CH₃COOH + NaOH làm mất màu hồng');
              }
            }
          });
          return;
        }
        if (autoActive) {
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
                tu.pinkLevel = 0; tu.neutralized = true;
                helpers.unlockDiscovery('b27_naoh', 'Phản ứng trung hòa CH₃COOH + NaOH làm mất màu hồng');
              }
            }
          }
        }
      }

      const pk = tu.pinkLevel;
      tu.liquidTop = `rgba(${Math.round(186 + pk * 58)}, ${Math.round(230 - pk * 168)}, ${Math.round(253 - pk * 105)}, ${0.55 + pk * 0.28})`;
      tu.liquidBot = `rgba(${Math.round(125 + pk * 100)}, ${Math.round(211 - pk * 182)}, ${Math.round(252 - pk * 124)}, ${0.38 + pk * 0.44})`;
      LabAudio.setFizz(false); LabAudio.setFlame(false);
      return;
    }

    // t5: Đá vôi CaCO3 + CH3COOH
    const b = d.bottle, tu = d.tube, f = d.forceps;
    if (dragTarget !== 'b27_5_bottle' && !autoActive) { b.x = damp(b.x, b.hx, 4.2, dt); b.y = damp(b.y, b.hy, 4.2, dt); }
    if (dragTarget !== 'b27_5_forceps' && !autoActive) { f.x = damp(f.x, f.hx, 4.2, dt); f.y = damp(f.y, f.hy, 4.2, dt); }
    updateCap(b);

    const overTube = b.x > tu.x - 125 && b.x < tu.x + 90 && b.y < tu.y - 76;
    if (overTube && b.capOpen) { b.angle = damp(b.angle, 0.9, 5.2, dt); b.pouring = b.angle > 0.56; }
    else { b.angle = damp(b.angle, 0, 5.8, dt); b.pouring = false; }

    LabAudio.setPour(b.pouring);
    if (b.pouring && tu.ml < 4.5) {
      tu.ml = Math.min(4.5, tu.ml + dt * 1.05);
      const sx = b.x + Math.sin(b.angle) * 82, sy = b.y - Math.cos(b.angle) * 82;
      if (Math.random() < 0.7) helpers.spawn({ type: 'drop', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 140, size: 3, life: 0.8, decay: 1.25, targetY: tu.y + 84 - tu.ml * 28 });
    }

    if (!f.holding && !tu.stoneIn && helpers.hitBox(f.x - 52, f.y, d.stoneDish.x, d.stoneDish.y, 76, 48)) {
      if (!autoActive && dragTarget === 'b27_5_forceps' && !LabMinigame.active) {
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
          }
        });
        return;
      }
      f.holding = 'caco3'; LabAudio.playMetalClink();
      helpers.showToast('Đã gắp mẫu đá vôi (CaCO₃)', 'info');
    }

    if (tu.stoneIn && tu.solid) {
      const botY = tu.y + 80;
      if (tu.solid.y < botY) tu.solid.y = Math.min(botY, tu.solid.y + dt * 190);
      else if (tu.ml >= 0.8 && !tu.done) {
        tu.reacting = true;
        LabAudio.setFizz(true, true);
        helpers.unlockDiscovery('b27_caco3', 'Acetic acid hòa tan đá vôi CaCO₃ giải phóng khí CO₂');
        tu.solid.amount = Math.max(0, tu.solid.amount - dt * 0.032);
        const surfY = Math.max(tu.y - 88, tu.y + 84 - tu.ml * 28);
        if (Math.random() < 0.7) {
          helpers.spawn({
            type: 'bubble', x: tu.x + (Math.random() - 0.5) * 18, y: botY - 4,
            vx: (Math.random() - 0.5) * 10, vy: -(42 + Math.random() * 34),
            size: 2.2 + Math.random() * 2.6, life: 1.0, decay: 0.6, surfaceY: surfY
          });
        }
        if (tu.solid.amount <= 0.02) {
          tu.solid.amount = 0; tu.reacting = false; tu.done = true; LabAudio.setFizz(false);
          helpers.unlockEasterEgg('acid_excess_fizz');
          helpers.showToast('Đá vôi CaCO₃ đã tan hoàn toàn — ứng dụng tẩy cặn ấm đun nước!', 'check');
        }
      }
    } else {
      LabAudio.setFizz(false);
    }
    LabAudio.setFlame(false);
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
      drawSolidDish(ctx, d.mgDish, isDark);
      drawTestTubeInRack(ctx, d.tube, isDark, true);
      if (dragTarget !== 'b27_2_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      if (dragTarget !== 'b27_2_forceps') drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
      if (dragTarget === 'b27_2_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      if (dragTarget === 'b27_2_forceps') drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
      return;
    }
    if (expId === 't3') {
      drawSolidDish(ctx, d.cuoDish, isDark);
      drawTestTubeInRack(ctx, d.tube, isDark, true);
      if (dragTarget !== 'b27_3_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      if (dragTarget !== 'b27_3_spatula') drawGlassSpatula(ctx, d.spatula.x, d.spatula.y, d.spatula.hasCuO, isDark);
      if (dragTarget !== 'b27_3_lamp') drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
      if (dragTarget === 'b27_3_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
      if (dragTarget === 'b27_3_spatula') drawGlassSpatula(ctx, d.spatula.x, d.spatula.y, d.spatula.hasCuO, isDark);
      if (dragTarget === 'b27_3_lamp') drawSpiritLamp(ctx, d.lamp, isDark, nowMs);
      return;
    }
    if (expId === 't4') {
      const naohOpts = { labelMain: 'BASE NaOH', formula: 'NaOH', subNote: '10%', accent: '#0ea5e9' };
      const phenoOpts = { labelMain: 'CHỈ THỊ', formula: 'Phenolphthalein', subNote: 'Nhỏ giọt', accent: '#ec4899', scale: 0.84, capColor1: '#be185d', capColor2: '#f472b6', capColor3: '#831843' };
      drawTestTubeInRack(ctx, d.tube, isDark, true);
      if (dragTarget !== 'b27_4_naoh') drawReagentBottle(ctx, d.naoh, naohOpts, isDark);
      if (dragTarget !== 'b27_4_pheno') drawReagentBottle(ctx, d.pheno, phenoOpts, isDark);
      drawReagentBottle(ctx, d.acid, acidOpts, isDark);
      if (dragTarget !== 'b27_4_pip') drawPipette(ctx, d.pipette, isDark);
      if (dragTarget === 'b27_4_naoh') drawReagentBottle(ctx, d.naoh, naohOpts, isDark);
      if (dragTarget === 'b27_4_pheno') drawReagentBottle(ctx, d.pheno, phenoOpts, isDark);
      if (dragTarget === 'b27_4_pip') drawPipette(ctx, d.pipette, isDark);
      return;
    }
    // t5
    drawSolidDish(ctx, d.stoneDish, isDark);
    drawTestTubeInRack(ctx, d.tube, isDark, true);
    if (dragTarget !== 'b27_5_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
    if (dragTarget !== 'b27_5_forceps') drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
    if (dragTarget === 'b27_5_bottle') drawReagentBottle(ctx, d.bottle, acidOpts, isDark);
    if (dragTarget === 'b27_5_forceps') drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
  }
};
