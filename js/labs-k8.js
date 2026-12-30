/* ==========================================================================
   AR LAB — Khối 8: Khoa học tự nhiên 8 (Kết nối tri thức với cuộc sống)
   3 thí nghiệm Hóa học trọng tâm:
   - k8_puhh     (tn1): Đun nóng hỗn hợp Sắt (Fe) + Lưu huỳnh (S) → Iron(II) sulfide (FeS) không bị nam châm hút
   - k8_xuctac   (tn1): Xúc tác MnO₂ phân hủy nhanh H₂O₂ giải phóng khí O₂ làm bùng cháy que đóm tàn đỏ
   - k8_acidbase (tn1): Nhận biết dung dịch Acid (HCl) và Base (NaOH) bằng Phenolphthalein & Quỳ tím
   ========================================================================== */

const LabK8 = {
  s: {},

  init(expId) {
    const only = expId ? (typeof app !== 'undefined' ? app.activeLessonId : null) : null;
    // 1. Bài 2: Biến đổi hóa học — Đun Fe + S tạo FeS, kiểm tra bằng nam châm (có bật lửa, giá đỡ, nam châm chuẩn)
    if (!only || only === 'k8_puhh') this.s.k8_puhh = {
      tube: { x: 485, y: 272, temp: 25, glow: 0, reacted: 0 },
      lighter: { x: 115, y: 392, hx: 115, hy: 392, on: false, spark: 0 },
      lamp: { x: 225, y: 392, hx: 225, hy: 392, on: false, under: false },
      magnet: { x: 785, y: 330, hx: 785, hy: 330 },
      run: { lampLit: false, fesFormed: false, magnetChecked: false }
    };

    // 2. Bài 6: Tốc độ phản ứng & Chất xúc tác — H₂O₂ + MnO₂ + Bật lửa + Que đóm tàn đỏ
    if (!only || only === 'k8_xuctac') this.s.k8_xuctac = {
      h2o2: { x: 145, y: 362, hx: 145, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 145, capY: 280 },
      spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
      tube: {
        x: 425, y: 338, hx: 425, hy: 338,
        ml: 0, targetMl: 3.0, targetTag: '3 mL', pxPerMl: 30,
        hasMno2: false, o2Rate: 0
      },
      dish: { x: 615, y: 400 },
      spatula: { x: 615, y: 346, hx: 615, hy: 346, hasPowder: false },
      lighter: { x: 745, y: 392, hx: 745, hy: 392, on: false, spark: 0 },
      splint: { x: 875, y: 350, hx: 875, hy: 350, ember: false, flaming: false, flareT: 0 },
      mgDone: false,
      run: { poured: false, catalyzed: false, emberLit: false, o2Flared: false }
    };

    // 3. Bài 8 & 9: Acid & Base — Quỳ tím + Phenolphthalein vào HCl và NaOH
    if (!only || only === 'k8_acidbase') this.s.k8_acidbase = {
      tubeHcl:  { x: 325, y: 338, hx: 325, hy: 338, ml: 2.0, targetMl: 2.0, targetTag: '2 mL', pxPerMl: 30, tagText: '1·HCl', tagColor: '#dc2626', phenoAdded: false },
      tubeNaoh: { x: 535, y: 338, hx: 535, hy: 338, ml: 2.0, targetMl: 2.0, targetTag: '2 mL', pxPerMl: 30, tagText: '2·NaOH', tagColor: '#2563eb', phenoAdded: false, pink: 0 },
      litmus:   { x: 155, y: 340, hx: 155, hy: 340, colorState: 'purple' },
      pheno:    { x: 785, y: 362, hx: 785, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 785, capY: 280, _capWarned: false },
      spill:    { active: false, x: 0, y: 486, ml: 0, warned: false },
      mgDone: false,
      run: { litmusAcid: false, litmusBase: false, phenoBase: false, unlocked: false }
    };
  },

  _key() {
    return app.activeLessonId || 'k8_puhh';
  },

  getChecklist() {
    const lid = this._key();
    if (lid === 'k8_xuctac') {
      const r = this.s.k8_xuctac.run;
      return [
        { label: 'Mở nắp & rót 3 mL dung dịch H₂O₂ (oxy già) vào ống nghiệm', done: !!r.poured },
        { label: 'Dùng thìa lấy bột đen MnO₂ thả vào ống làm xúc tác sủi bọt mạnh', done: !!r.catalyzed },
        { label: 'Bật lửa châm đầu que đóm tạo tàn đỏ', done: !!r.emberLit },
        { label: 'Đưa que đóm còn tàn đỏ lên miệng ống thấy bùng cháy sáng (khí O₂)', done: !!r.o2Flared }
      ];
    }
    if (lid === 'k8_acidbase') {
      const r = this.s.k8_acidbase.run;
      return [
        { label: 'Kéo mẩu giấy quỳ tím nhúng thử miệng Ống 1 (HCl) → hóa đỏ', done: !!r.litmusAcid },
        { label: 'Kéo mẩu giấy quỳ tím nhúng thử miệng Ống 2 (NaOH) → hóa xanh', done: !!r.litmusBase },
        { label: 'Mở nắp & nhỏ Phenolphthalein vào Ống 2 (NaOH) → hóa hồng tươi', done: !!r.phenoBase }
      ];
    }
    const r = this.s.k8_puhh.run;
    return [
      { label: 'Bật lửa châm đèn cồn & kéo vào dưới ống nghiệm đựng bột Fe + S', done: !!r.lampLit },
      { label: 'Đun nóng đến khi hỗn hợp nóng đỏ tạo chất rắn xám đen FeS', done: !!r.fesFormed },
      { label: 'Đưa thanh nam châm lại gần đáy ống: chất mới FeS không bị hút', done: !!r.magnetChecked }
    ];
  },

  isCompleted(expId, unlocked, lessonIdOverride) {
    const lid = lessonIdOverride || this._key();
    if (lid === 'k8_xuctac') return !!unlocked.k8_mno2;
    if (lid === 'k8_acidbase') return !!unlocked.k8_indicator;
    return !!unlocked.k8_fes;
  },

  getNextStep() {
    const lid = this._key();
    if (lid === 'k8_xuctac') {
      const d = this.s.k8_xuctac, r = d.run;
      if (!d.h2o2.capOpen && d.tube.ml < 2.6) return { text: 'Chạm vào nắp lọ H₂O₂ (Oxy già) để mở nắp.', from: { x: d.h2o2.capX, y: d.h2o2.capY }, to: null };
      if (d.tube.ml < 2.6) return { text: `Kéo lọ H₂O₂ lên miệng ống nghiệm rót 3,0 mL (hiện có ${d.tube.ml.toFixed(1)} / 3,0 mL).`, from: { x: d.h2o2.x, y: d.h2o2.y }, to: { x: d.tube.x - 42, y: d.tube.y - 135 } };
      if (!d.spatula.hasPowder && !d.tube.hasMno2) return { text: 'Lúc chưa có xúc tác, H₂O₂ phân hủy rất chậm. Hãy kéo thìa lấy bột đen MnO₂.', from: { x: d.spatula.x, y: d.spatula.y }, to: { x: d.dish.x, y: d.dish.y - 8 } };
      if (!d.tube.hasMno2) return { text: 'Kéo thìa có bột MnO₂ thả vào ống nghiệm để tăng vọt tốc độ phản ứng!', from: { x: d.spatula.x, y: d.spatula.y }, to: { x: d.tube.x, y: d.tube.y - 108 } };
      if (!r.emberLit) {
        if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa châm que đóm.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
        return { text: 'Kéo bật lửa đang cháy châm đầu que đóm tạo tàn đỏ.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.splint.x - 61, y: d.splint.y } };
      }
      if (!r.o2Flared) return { text: 'Bọt khí thoát mạnh! Kéo que đóm tàn đỏ lại miệng ống thử khí O₂.', from: { x: d.splint.x - 50, y: d.splint.y }, to: { x: d.tube.x, y: d.tube.y - 110 } };
      return { text: 'Hoàn thành! Xúc tác MnO₂ làm H₂O₂ phân hủy nhanh tạo O₂.', from: null, to: null };
    }
    if (lid === 'k8_acidbase') {
      const d = this.s.k8_acidbase, r = d.run;
      if (!r.litmusAcid) return { text: 'Kéo dải giấy quỳ tím chạm vào miệng Ống 1 (dung dịch Acid HCl).', from: { x: d.litmus.x, y: d.litmus.y }, to: { x: d.tubeHcl.x, y: d.tubeHcl.y - 105 } };
      if (!r.litmusBase) return { text: 'Quỳ tím gặp HCl hóa đỏ! Tiếp theo kéo dải quỳ tím chạm vào miệng Ống 2 (Base NaOH).', from: { x: d.litmus.x, y: d.litmus.y }, to: { x: d.tubeNaoh.x, y: d.tubeNaoh.y - 105 } };
      if (!d.pheno.capOpen && !r.phenoBase) return { text: 'Quỳ tím gặp NaOH hóa xanh! Giờ hãy chạm mở nắp lọ Phenolphthalein.', from: { x: d.pheno.capX, y: d.pheno.capY }, to: null };
      if (!r.phenoBase) return { text: 'Kéo lọ Phenolphthalein lên miệng Ống 2 (NaOH) để nhỏ vài giọt chỉ thị.', from: { x: d.pheno.x, y: d.pheno.y }, to: { x: d.tubeNaoh.x + 42, y: d.tubeNaoh.y - 135 } };
      return { text: 'Hoàn thành! Acid làm quỳ tím hóa đỏ; Base làm quỳ tím hóa xanh và Phenolphthalein hóa hồng.', from: null, to: null };
    }
    const d = this.s.k8_puhh, r = d.run;
    if (!d.lamp.on && !r.fesFormed) {
      if (!d.lighter.on) return { text: 'Chạm vào bật lửa để bật ngọn lửa.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
      return { text: 'Kéo bật lửa đang cháy lại bấc đèn cồn để châm lửa.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.lamp.x, y: d.lamp.y - 40 } };
    }
    if (!r.fesFormed) return { text: 'Kéo đèn cồn đang cháy đặt dưới đáy ống nghiệm chứa bột Fe + S để đun nóng.', from: { x: d.lamp.x, y: d.lamp.y }, to: { x: d.tube.x, y: 392 } };
    if (!r.magnetChecked) return { text: 'Đã tạo chất rắn FeS! Kéo nam châm lại gần đáy ống kiểm tra từ tính.', from: { x: d.magnet.x, y: d.magnet.y }, to: { x: d.tube.x + 56, y: d.tube.y + 42 } };
    return { text: 'Hoàn thành! Chất mới FeS không còn bị nam châm hút như sắt.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._key();
    if (lid === 'k8_xuctac') {
      const d = this.s.k8_xuctac;
      if (helpers.hitBox(p.x, p.y, d.h2o2.capX, d.h2o2.capY, 50 * pad, 38 * pad)) {
        d.h2o2.capOpen = !d.h2o2.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.h2o2.x, d.h2o2.y, 82 * pad, 155 * pad)) return { target: 'k8_h2o2', obj: d.h2o2 };
      if (helpers.hitBox(p.x, p.y, d.spatula.x, d.spatula.y, 126 * pad, 52 * pad)) return { target: 'k8_spatula', obj: d.spatula };
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) return { target: 'k8_xuc_lighter', obj: d.lighter };
      if (helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 130 * pad, 56 * pad)) return { target: 'k8_splint', obj: d.splint };
      return null;
    }
    if (lid === 'k8_acidbase') {
      const d = this.s.k8_acidbase;
      if (helpers.hitBox(p.x, p.y, d.pheno.capX, d.pheno.capY, 50 * pad, 38 * pad)) {
        d.pheno.capOpen = !d.pheno.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.litmus.x, d.litmus.y, 78 * pad, 110 * pad)) return { target: 'k8_litmus', obj: d.litmus };
      if (helpers.hitBox(p.x, p.y, d.pheno.x, d.pheno.y, 82 * pad, 155 * pad)) return { target: 'k8_pheno', obj: d.pheno };
      return null;
    }
    const d = this.s.k8_puhh;
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) return { target: 'k8_puhh_lighter', obj: d.lighter };
    if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y - 8, 92 * pad, 124 * pad)) return { target: 'k8_lamp', obj: d.lamp };
    if (helpers.hitBox(p.x, p.y, d.magnet.x, d.magnet.y, 124 * pad, 60 * pad)) return { target: 'k8_magnet', obj: d.magnet };
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'k8_lamp') { this.s.k8_puhh.lamp.x = nx; this.s.k8_puhh.lamp.y = ny; }
    else if (target === 'k8_puhh_lighter') { this.s.k8_puhh.lighter.x = nx; this.s.k8_puhh.lighter.y = ny; }
    else if (target === 'k8_xuc_lighter') { this.s.k8_xuctac.lighter.x = nx; this.s.k8_xuctac.lighter.y = ny; }
    else if (target === 'k8_magnet') { this.s.k8_puhh.magnet.x = nx; this.s.k8_puhh.magnet.y = ny; }
    else if (target === 'k8_h2o2') { this.s.k8_xuctac.h2o2.x = nx; this.s.k8_xuctac.h2o2.y = ny; }
    else if (target === 'k8_spatula') {
      const d = this.s.k8_xuctac, sp = d.spatula;
      sp.x = nx; sp.y = ny;
      if (!sp.hasPowder && !d.tube.hasMno2 && Math.hypot((nx - 48) - d.dish.x, ny - d.dish.y) < 56) {
        sp.hasPowder = true;
        LabAudio.playGlassClick();
      }
    }
    else if (target === 'k8_splint') { this.s.k8_xuctac.splint.x = nx; this.s.k8_xuctac.splint.y = ny; }
    else if (target === 'k8_litmus') { this.s.k8_acidbase.litmus.x = nx; this.s.k8_acidbase.litmus.y = ny; }
    else if (target === 'k8_pheno') { this.s.k8_acidbase.pheno.x = nx; this.s.k8_acidbase.pheno.y = ny; }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'k8_puhh_lighter' && !moved) {
      const l = this.s.k8_puhh.lighter; l.on = !l.on;
      if (l.on) { l.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'k8_xuc_lighter' && !moved) {
      const l = this.s.k8_xuctac.lighter; l.on = !l.on;
      if (l.on) { l.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'k8_lamp' && !moved) {
      const lp = this.s.k8_puhh.lamp;
      if (lp.on) { lp.on = false; LabAudio.playGlassClick(); }
      else helpers.showToast('Hãy bật bật lửa rồi kéo lại gần bấc đèn cồn để châm lửa!', 'info');
    } else if (target === 'k8_spatula') {
      const d = this.s.k8_xuctac, sp = d.spatula, tu = d.tube;
      if (!sp.hasPowder && !tu.hasMno2 && !moved && Math.hypot(sp.x - d.dish.x, sp.y - d.dish.y) < 70) {
        sp.hasPowder = true;
        LabAudio.playGlassClick();
      } else if (sp.hasPowder && (Math.hypot((sp.x - 48) - tu.x, sp.y - (tu.y - 108)) < 82 || Math.hypot(sp.x - tu.x, sp.y - (tu.y - 108)) < 72)) {
        if (tu.ml < 2.6) {
          helpers.showToast('Hãy rót khoảng 3 mL H₂O₂ vào ống nghiệm trước!', 'warn');
        } else {
          sp.hasPowder = false;
          tu.hasMno2 = true;
          d.run.catalyzed = true;
          LabAudio.playDrop();
          helpers.showToast('Đã cho xúc tác MnO₂: H₂O₂ phân hủy sủi bọt khí O₂ mãnh liệt!', 'info');
        }
      }
    }
  },

  onHover(expId, p, helpers) {
    const lid = this._key();
    if (lid === 'k8_xuctac') {
      const d = this.s.k8_xuctac;
      if (helpers.hitBox(p.x, p.y, d.h2o2.capX, d.h2o2.capY, 44, 34)) return { text: d.h2o2.capOpen ? 'Nắp lọ H₂O₂ (Chạm đậy)' : 'Nắp lọ H₂O₂ (Chạm mở)', x: d.h2o2.capX, y: d.h2o2.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.h2o2.x, d.h2o2.y, 78, 150)) return { text: 'Dung dịch Hydrogen peroxide (H₂O₂)', x: d.h2o2.x, y: d.h2o2.y - 92, grab: true };
      if (helpers.hitBox(p.x, p.y, d.spatula.x, d.spatula.y, 120, 46)) return { text: 'Thìa lấy xúc tác MnO₂', x: d.spatula.x, y: d.spatula.y - 30, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm que đóm)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
      if (helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 124, 48)) return { text: d.splint.ember ? 'Que đóm còn tàn đỏ' : 'Que đóm gỗ (Châm lửa trước)', x: d.splint.x, y: d.splint.y - 32, grab: true };
      return null;
    }
    if (lid === 'k8_acidbase') {
      const d = this.s.k8_acidbase;
      if (helpers.hitBox(p.x, p.y, d.litmus.x, d.litmus.y, 72, 102)) return { text: 'Dải giấy quỳ tím (Kéo thử Acid / Base)', x: d.litmus.x, y: d.litmus.y - 60, grab: true };
      if (helpers.hitBox(p.x, p.y, d.pheno.capX, d.pheno.capY, 44, 34)) return { text: d.pheno.capOpen ? 'Nắp lọ Phenolphthalein (Chạm đậy)' : 'Nắp lọ Phenolphthalein (Chạm mở)', x: d.pheno.capX, y: d.pheno.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.pheno.x, d.pheno.y, 78, 150)) return { text: 'Dung dịch Phenolphthalein', x: d.pheno.x, y: d.pheno.y - 92, grab: true };
      return null;
    }
    const d = this.s.k8_puhh;
    if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm đèn cồn)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
    if (helpers.hitBox(p.x, p.y, d.lamp.x, d.lamp.y - 8, 86, 114)) return { text: d.lamp.on ? 'Đèn cồn đang cháy (Kéo đun nóng)' : 'Đèn cồn (Dùng bật lửa để châm)', x: d.lamp.x, y: d.lamp.y - 70, grab: true };
    if (helpers.hitBox(p.x, p.y, d.magnet.x, d.magnet.y, 120, 56)) return { text: 'Thanh nam châm kiểm tra từ tính', x: d.magnet.x, y: d.magnet.y - 38, grab: true };
    return null;
  },

  updateAutoDemo(expId, autoDemo, dt, helpers) {
    const lid = this._key();
    if (lid === 'k8_xuctac') {
      const d = this.s.k8_xuctac, r = d.run;
      if (!d.h2o2.capOpen && d.tube.ml < 2.7) { d.h2o2.capOpen = true; LabAudio.playGlassClick(); return; }
      if (d.tube.ml < 2.8) {
        d.h2o2.x = damp(d.h2o2.x, d.tube.x - 42, 4.5, dt);
        d.h2o2.y = damp(d.h2o2.y, d.tube.y - 135, 4.5, dt);
        return;
      }
      if (d.h2o2.capOpen) d.h2o2.capOpen = false;
      d.h2o2.x = damp(d.h2o2.x, d.h2o2.hx, 5.5, dt);
      d.h2o2.y = damp(d.h2o2.y, d.h2o2.hy, 5.5, dt);
      if (!d.spatula.hasPowder && !d.tube.hasMno2) {
        d.spatula.x = damp(d.spatula.x, d.dish.x + 48, 5, dt);
        d.spatula.y = damp(d.spatula.y, d.dish.y - 4, 5, dt);
        if (Math.hypot((d.spatula.x - 48) - d.dish.x, d.spatula.y - (d.dish.y - 4)) < 16) {
          d.spatula.hasPowder = true; LabAudio.playGlassClick();
        }
        return;
      }
      if (!d.tube.hasMno2) {
        d.spatula.x = damp(d.spatula.x, d.tube.x + 48, 4.5, dt);
        d.spatula.y = damp(d.spatula.y, d.tube.y - 108, 4.5, dt);
        if (Math.hypot((d.spatula.x - 48) - d.tube.x, d.spatula.y - (d.tube.y - 108)) < 18) {
          d.spatula.hasPowder = false; d.tube.hasMno2 = true; r.catalyzed = true; LabAudio.playDrop();
        }
        return;
      }
      d.spatula.x = damp(d.spatula.x, d.spatula.hx, 5.5, dt);
      d.spatula.y = damp(d.spatula.y, d.spatula.hy, 5.5, dt);
      if (!d.splint.ember) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
        d.lighter.x = damp(d.lighter.x, d.splint.x - 54, 4.6, dt);
        d.lighter.y = damp(d.lighter.y, d.splint.y + 40, 4.6, dt);
        return;
      }
      d.lighter.on = false;
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      if (!r.o2Flared) {
        d.splint.x = damp(d.splint.x, d.tube.x + 60, 4.5, dt);
        d.splint.y = damp(d.splint.y, d.tube.y - 108, 4.5, dt);
        return;
      }
      d.splint.x = damp(d.splint.x, d.splint.hx, 5.5, dt);
      d.splint.y = damp(d.splint.y, d.splint.hy, 5.5, dt);
      if (Math.hypot(d.splint.x - d.splint.hx, d.splint.y - d.splint.hy) < 16) {
        helpers.stopAutoDemo();
      }
      return;
    }
    if (lid === 'k8_acidbase') {
      const d = this.s.k8_acidbase, r = d.run;
      if (!r.litmusAcid) {
        d.litmus.x = damp(d.litmus.x, d.tubeHcl.x, 4.5, dt);
        d.litmus.y = damp(d.litmus.y, d.tubeHcl.y - 96, 4.5, dt);
        return;
      }
      if (!r.litmusBase) {
        d.litmus.x = damp(d.litmus.x, d.tubeNaoh.x, 4.5, dt);
        d.litmus.y = damp(d.litmus.y, d.tubeNaoh.y - 96, 4.5, dt);
        return;
      }
      d.litmus.x = damp(d.litmus.x, d.litmus.hx, 5.5, dt);
      d.litmus.y = damp(d.litmus.y, d.litmus.hy, 5.5, dt);
      if (!d.pheno.capOpen && !r.phenoBase) { d.pheno.capOpen = true; LabAudio.playGlassClick(); return; }
      if (!r.phenoBase) {
        d.pheno.x = damp(d.pheno.x, d.tubeNaoh.x + 42, 4.5, dt);
        d.pheno.y = damp(d.pheno.y, d.tubeNaoh.y - 135, 4.5, dt);
        return;
      }
      if (d.pheno.capOpen) d.pheno.capOpen = false;
      d.pheno.x = damp(d.pheno.x, d.pheno.hx, 5.5, dt);
      d.pheno.y = damp(d.pheno.y, d.pheno.hy, 5.5, dt);
      if (Math.hypot(d.pheno.x - d.pheno.hx, d.pheno.y - d.pheno.hy) < 16) {
        helpers.stopAutoDemo();
      }
      return;
    }
    const d = this.s.k8_puhh, r = d.run;
    if (!d.lamp.on && !r.fesFormed) {
      if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
      d.lighter.x = damp(d.lighter.x, d.lamp.x + 4, 4.6, dt);
      d.lighter.y = damp(d.lighter.y, d.lamp.y - 4, 4.6, dt);
      return;
    }
    d.lighter.on = false;
    d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
    d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    if (!r.fesFormed) {
      d.lamp.x = damp(d.lamp.x, d.tube.x, 4.5, dt);
      d.lamp.y = damp(d.lamp.y, 392, 4.5, dt);
      return;
    }
    d.lamp.x = damp(d.lamp.x, d.lamp.hx, 5.5, dt);
    d.lamp.y = damp(d.lamp.y, d.lamp.hy, 5.5, dt);
    if (!r.magnetChecked) {
      d.magnet.x = damp(d.magnet.x, d.tube.x + 56, 4.5, dt);
      d.magnet.y = damp(d.magnet.y, d.tube.y + 42, 4.5, dt);
      return;
    }
    d.magnet.x = damp(d.magnet.x, d.magnet.hx, 5.5, dt);
    d.magnet.y = damp(d.magnet.y, d.magnet.hy, 5.5, dt);
    if (Math.hypot(d.magnet.x - d.magnet.hx, d.magnet.y - d.magnet.hy) < 16) {
      helpers.stopAutoDemo();
    }
  },

  update(expId, dt, dragTarget, isAutoDemo, helpers) {
    const lid = this._key();

    if (lid === 'k8_xuctac') {
      const d = this.s.k8_xuctac, h = d.h2o2, tu = d.tube, sp = d.spatula, spl = d.splint, r = d.run;
      d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lighter.on && !spl.ember && Math.hypot(d.lighter.x - 4 - (spl.x - 61), (d.lighter.y - 52) - spl.y) < 58) {
        spl.ember = true; r.emberLit = true; LabAudio.playIgnite();
      }
      if (dragTarget !== 'k8_xuc_lighter' && !isAutoDemo) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
        d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      if (h.capOpen) { h.capX = damp(h.capX, h.hx + 52, 8, dt); h.capY = damp(h.capY, 412, 8, dt); }
      else { h.capX = h.x; h.capY = h.y - 82; }

      if (dragTarget !== 'k8_h2o2' && !isAutoDemo) { h.x = damp(h.x, h.hx, 5.5, dt); h.y = damp(h.y, h.hy, 5.5, dt); }
      if (dragTarget !== 'k8_spatula' && !isAutoDemo) { sp.x = damp(sp.x, sp.hx, 5.5, dt); sp.y = damp(sp.y, sp.hy, 5.5, dt); }

      const overTube = Math.abs(h.x - tu.x) < 92 && h.y < tu.y - 76 && h.y > 70;
      if (overTube && h.capOpen && !isAutoDemo && helpers.minigameEnabled && dragTarget === 'k8_h2o2' && !LabMinigame.active && !d.mgDone && tu.ml < 2.6) {
        helpers.cancelDrag();
        h.x = h.hx; h.y = h.hy; h.angle = 0; h.pouring = false;
        LabMinigame.open({
          mode: 'measure_closeup',
          title: 'Đong 3,0 mL dung dịch H₂O₂',
          subtitle: 'Góc nhìn cận cảnh · Chạm đúng vùng xanh lá để rót đủ 3,0 mL H₂O₂',
          actionLabel: 'RÓT H₂O₂',
          hitText: 'Chuẩn! Đã rót thêm 1,5 mL H₂O₂.',
          needed: 2,
          speed: 0.88,
          zoneWidth: 0.30,
          onHit: () => {
            tu.ml = Math.min(3.0, tu.ml + 1.5);
            LabAudio.playDrop();
            if (tu.ml >= 2.6 && !r.poured) {
              r.poured = true;
              helpers.showToast('Đã rót 3 mL H₂O₂! Hiện tại bọt khí thoát ra rất chậm.', 'info');
            }
          },
          onComplete: () => { d.mgDone = true; },
          onDismiss: () => { d.mgDone = true; }
        });
        return;
      }
      const pouring = helpers.updateBottlePour({
        bottle: h, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 30),
        overTarget: overTube, isDragging: dragTarget === 'k8_h2o2', isFull: tu.ml >= 3.4,
        spill: d.spill, dt,
        spillTitle: 'Tràn dung dịch H₂O₂ ra bàn!',
        spillDesc: 'Oxy già H₂O₂ dễ gây kích ứng da khi tràn — hãy nhấc chai lên cao qua miệng ống nghiệm rồi mới đưa vào rót!',
        onPour: () => {
          tu.ml = Math.min(3.4, tu.ml + dt * 1.65);
          if (tu.ml >= 2.6 && !r.poured) {
            r.poured = true;
            helpers.showToast('Đã rót 3 mL H₂O₂! Hiện tại bọt khí thoát ra rất chậm.', 'info');
          }
        }
      });
      LabAudio.setPour(pouring);

      if (tu.hasMno2) {
        tu.o2Rate = Math.min(1, tu.o2Rate + dt * 1.5);
        LabAudio.setFizz(!r.o2Flared, true);
        if (Math.random() < (r.o2Flared ? 0.42 : 0.72)) {
          const surfaceY = Math.max(tu.y - 90, tu.y + 86 - tu.ml * 30);
          helpers.spawn({ type: 'bubble', x: tu.x + (Math.random() - 0.5) * 18, y: tu.y + 68, vx: (Math.random() - 0.5) * 16, vy: -65 - Math.random() * 35, surfaceY, size: 2.5 + Math.random() * 1.8, life: 0.85, decay: 1.1 });
        }
      } else {
        LabAudio.setFizz(false);
      }

      const tipX = spl.x - 61, tipY = spl.y;
      const nearMouth = spl.ember && tu.hasMno2 && Math.hypot(tipX - tu.x, tipY - (tu.y - 108)) < 54;
      if (dragTarget !== 'k8_splint' && !isAutoDemo) {
        spl.x = damp(spl.x, nearMouth && !r.o2Flared ? tu.x + 60 : spl.hx, 5.5, dt);
        spl.y = damp(spl.y, nearMouth && !r.o2Flared ? tu.y - 108 : spl.hy, 5.5, dt);
      }
      if (nearMouth) {
        if (!spl.flaming) { spl.flaming = true; LabAudio.playIgnite(); LabAudio.setFlame(true, true); }
        if (!r.o2Flared) {
          spl.flareT = (spl.flareT || 0) + dt;
          if (spl.flareT >= 0.8) {
            r.o2Flared = true;
            helpers.unlockDiscovery('k8_mno2', 'Xúc tác MnO₂ tăng vọt tốc độ phân hủy H₂O₂ sinh khí O₂ làm bùng cháy que đóm!');
          }
        }
      } else {
        if (spl.flaming) { spl.flaming = false; LabAudio.setFlame(false); }
      }

      tu.liquidTop = 'rgba(224,242,254,0.68)';
      tu.liquidBot = tu.hasMno2 ? 'rgba(71,85,105,0.62)' : 'rgba(186,230,253,0.45)';
      tu.volumeLabel = tu.hasMno2 ? 'Sủi bọt khí O₂ mạnh!' : `Ống H₂O₂ (${fmtMl(tu.ml)} / 3,0 mL)`;
      tu.volumeMode = tu.hasMno2 ? 'success' : (r.poured ? 'success' : 'normal');
      return;
    }

    if (lid === 'k8_acidbase') {
      const d = this.s.k8_acidbase, lit = d.litmus, ph = d.pheno, r = d.run;
      if (ph.capOpen) { ph.capX = damp(ph.capX, ph.hx + 52, 8, dt); ph.capY = damp(ph.capY, 412, 8, dt); }
      else { ph.capX = ph.x; ph.capY = ph.y - 82; }

      if (dragTarget !== 'k8_litmus' && !isAutoDemo) {
        lit.x = damp(lit.x, lit.hx, 5.5, dt);
        lit.y = damp(lit.y, lit.hy, 5.5, dt);
      }
      if (Math.hypot(lit.x - d.tubeHcl.x, (lit.y + 30) - (d.tubeHcl.y - 85)) < 55) {
        lit.colorState = 'red';
        lit._baseDwell = 0;
        if (!r.litmusAcid) {
          lit._acidDwell = (lit._acidDwell || 0) + dt;
          if (lit._acidDwell >= 0.65) {
            r.litmusAcid = true;
            LabAudio.playDrop();
            helpers.showToast('Dung dịch Acid (HCl) làm giấy quỳ tím chuyển sang màu ĐỎ!', 'info');
          }
        }
      } else if (Math.hypot(lit.x - d.tubeNaoh.x, (lit.y + 30) - (d.tubeNaoh.y - 85)) < 55) {
        lit.colorState = 'blue';
        lit._acidDwell = 0;
        if (!r.litmusBase) {
          lit._baseDwell = (lit._baseDwell || 0) + dt;
          if (lit._baseDwell >= 0.65) {
            r.litmusBase = true;
            LabAudio.playDrop();
            helpers.showToast('Dung dịch Base (NaOH) làm giấy quỳ tím chuyển sang màu XANH!', 'info');
          }
        }
      } else {
        lit._acidDwell = 0;
        lit._baseDwell = 0;
      }

      const overNaohZone = Math.abs(ph.x - d.tubeNaoh.x) < 92 && ph.y < d.tubeNaoh.y - 76 && ph.y > 70;
      const overHclZone  = Math.abs(ph.x - d.tubeHcl.x) < 92 && ph.y < d.tubeHcl.y - 76 && ph.y > 70;
      const targetTube = overNaohZone ? d.tubeNaoh : (overHclZone ? d.tubeHcl : d.tubeNaoh);
      const overAny = overNaohZone || overHclZone;

      if (overNaohZone && ph.capOpen && !isAutoDemo && helpers.minigameEnabled && dragTarget === 'k8_pheno' && !LabMinigame.active && !d.mgDone && d.tubeNaoh.pink < 0.85) {
        helpers.cancelDrag();
        ph.x = ph.hx; ph.y = ph.hy; ph.angle = 0; ph.pouring = false;
        LabMinigame.open({
          mode: 'tube_topdown',
          title: 'Nhỏ Phenolphthalein vào dung dịch NaOH',
          subtitle: 'Nhìn từ miệng ống nghiệm · Nhỏ 2 giọt chỉ thị vào ống 2',
          actionLabel: 'NHỎ CHỈ THỊ',
          hitText: 'Dung dịch chuyển màu hồng cánh sen!',
          needed: 2,
          speed: 0.88,
          zoneWidth: 0.30,
          getColor: () => {
            const pk = d.tubeNaoh.pink;
            return `rgba(${Math.round(224 * (1 - pk) + 244 * pk)},${Math.round(242 * (1 - pk) + 63 * pk)},${Math.round(254 * (1 - pk) + 148 * pk)},${0.65 + pk * 0.28})`;
          },
          onHit: () => {
            d.tubeNaoh.pink = Math.min(1, d.tubeNaoh.pink + 0.55);
            LabAudio.playDrop();
            if (d.tubeNaoh.pink >= 0.85 && !r.phenoBase) {
              r.phenoBase = true;
            }
          },
          onComplete: () => { d.mgDone = true; },
          onDismiss: () => { d.mgDone = true; }
        });
        return;
      }

      if (overAny && !ph.capOpen && dragTarget === 'k8_pheno' && !ph._capWarned) {
        ph._capWarned = true;
        helpers.showToast('Hãy chạm mở nắp lọ Phenolphthalein trước khi nhỏ vào ống nghiệm!', 'warn');
      } else if (!overAny || ph.capOpen) {
        ph._capWarned = false;
      }

      const pouring = helpers.updateBottlePour({
        bottle: ph,
        targetX: targetTube.x,
        targetY: targetTube.y + 24,
        overTarget: overAny,
        isDragging: dragTarget === 'k8_pheno',
        isFull: overNaohZone ? d.tubeNaoh.pink >= 0.99 : false,
        spill: d.spill,
        dt,
        streamColor: 'rgba(241,245,249,0.72)',
        dropColor: 'rgba(241,245,249,0.9)',
        spillColor: 'rgba(226,232,240,0.6)',
        spillTitle: 'Đổ chỉ thị Phenolphthalein ra bàn!',
        spillDesc: 'Hãy đưa miệng lọ vào đúng phía trên miệng ống nghiệm để nhỏ từng giọt chỉ thị!',
        onPour: () => {
          if (overHclZone && !d.tubeHcl.phenoAdded) {
            d.tubeHcl.phenoAdded = true;
            LabAudio.playDrop();
            helpers.showToast('Phenolphthalein nhỏ vào Acid (HCl) vẫn giữ nguyên không màu.', 'info');
          } else if (overNaohZone) {
            d.tubeNaoh.pink = Math.min(1, d.tubeNaoh.pink + dt * 0.9);
            if (d.tubeNaoh.pink >= 0.85 && !r.phenoBase) {
              r.phenoBase = true;
              if (!r.litmusAcid || !r.litmusBase) {
                helpers.showToast('Phenolphthalein hóa hồng tươi trong NaOH! Hãy thử đủ giấy quỳ tím với cả 2 ống để hoàn thành.', 'info');
              }
            }
          }
        }
      });
      LabAudio.setPour(pouring);
      if (dragTarget !== 'k8_pheno' && !isAutoDemo) { ph.x = damp(ph.x, ph.hx, 5.5, dt); ph.y = damp(ph.y, ph.hy, 5.5, dt); }

      if (r.litmusAcid && r.litmusBase && r.phenoBase && !r.unlocked) {
        r.unlocked = true;
        helpers.unlockDiscovery('k8_indicator', 'Phân biệt hoàn tất: HCl hóa đỏ quỳ tím; NaOH hóa xanh quỳ tím & hóa hồng Phenolphthalein!');
      }

      d.tubeHcl.liquidTop = 'rgba(224,242,254,0.65)';
      d.tubeHcl.liquidBot = 'rgba(186,230,253,0.42)';
      const pk = d.tubeNaoh.pink;
      const rC = Math.round(224 * (1 - pk) + 244 * pk);
      const gC = Math.round(242 * (1 - pk) + 63 * pk);
      const bC = Math.round(254 * (1 - pk) + 148 * pk);
      d.tubeNaoh.liquidTop = `rgba(${rC},${gC},${bC},${(0.62 + 0.28 * pk).toFixed(2)})`;
      d.tubeNaoh.liquidBot = `rgba(${rC},${gC},${bC},${(0.42 + 0.42 * pk).toFixed(2)})`;
      return;
    }

    // k8_puhh: Fe + S -> FeS
    const d = this.s.k8_puhh, tu = d.tube, lp = d.lamp, m = d.magnet, r = d.run;
    d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
    if (d.lighter.on && !lp.on && Math.hypot(d.lighter.x - 4 - lp.x, (d.lighter.y - 52) - (lp.y - 42)) < 56) {
      lp.on = true; LabAudio.playIgnite();
    }
    if (dragTarget !== 'k8_puhh_lighter' && !isAutoDemo) {
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt);
      d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
    }
    const under = lp.on && Math.hypot(lp.x - tu.x, lp.y - 392) < 72;
    lp.under = under;
    if (under) r.lampLit = true;
    if (dragTarget !== 'k8_lamp' && !isAutoDemo) {
      lp.x = damp(lp.x, under && !r.fesFormed ? tu.x : lp.hx, 5.5, dt);
      lp.y = damp(lp.y, lp.hy, 5.5, dt);
    }
    if (dragTarget !== 'k8_magnet' && !isAutoDemo) {
      m.x = damp(m.x, m.hx, 5.5, dt);
      m.y = damp(m.y, m.hy, 5.5, dt);
    }
    LabAudio.setFlame(lp.on, false);

    if (under && !r.fesFormed) {
      tu.temp = Math.min(350, tu.temp + dt * 110);
      if (tu.temp >= 220) {
        tu.glow = Math.min(1, tu.glow + dt * 0.9);
        tu.reacted = Math.min(1, tu.reacted + dt * 0.45);
        if (tu.reacted >= 0.98) {
          r.fesFormed = true;
          lp.on = false;
          helpers.showToast('Hỗn hợp nóng sáng rực, tạo chất rắn xám đen mới là Iron(II) sulfide (FeS)!', 'check');
        }
      }
    } else {
      tu.glow = Math.max(0, tu.glow - dt * 0.7);
      tu.temp = Math.max(25, tu.temp - dt * 30);
    }

    const nearBottom = Math.hypot((m.x - 52) - tu.x, m.y - (tu.y + 46)) < 68 || Math.hypot(m.x - tu.x, m.y - (tu.y + 46)) < 75;
    if (nearBottom && r.fesFormed && !r.magnetChecked) {
      r.magnetChecked = true;
      LabAudio.playGlassClick();
      helpers.unlockDiscovery('k8_fes', 'Phản ứng hóa học tạo chất mới FeS không còn bị nam châm hút (khác hẳn hỗn hợp Fe + S ban đầu)!');
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._key();

    if (lid === 'k8_xuctac') {
      const d = this.s.k8_xuctac, h = d.h2o2, tu = d.tube, sp = d.spatula, dish = d.dish, spl = d.splint;
      drawTestTubeInRack(ctx, tu, isDark, true);
      if (tu.hasMno2) {
        ctx.save();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath(); ctx.ellipse(tu.x, tu.y + 76, 13, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      drawBenchSpill(ctx, d.spill);
      if (dragTarget === 'k8_h2o2') drawActiveHalo(ctx, h.x, h.y, 50);
      drawBottlePourEffects(ctx, h, nowMs);
      drawReagentBottle(ctx, h, { labelMain: 'OXY GIÀ', formula: 'H₂O₂ 5%', subNote: 'Dung dịch 5%', accent: '#0284c7', liquidColor: 'rgba(224,242,254,0.75)', liquidDeep: 'rgba(186,230,253,0.48)', capColor1: '#0369a1', capColor2: '#38bdf8', capColor3: '#0c4a6e' }, isDark);

      // MnO2 dish & spatula
      drawContactShadow(ctx, dish.x, 422, 38, 6, false);
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#ffffff';
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(dish.x, dish.y + 10, 38, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.ellipse(dish.x, dish.y + 9, 22, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawReadoutPill(ctx, dish.x, 448, 'Xúc tác MnO₂', 'normal', isDark, 108);

      if (dragTarget === 'k8_spatula') drawActiveHalo(ctx, sp.x, sp.y, 44);
      drawGlassSpatula(ctx, sp.x, sp.y, sp.hasPowder, isDark);

      if (dragTarget === 'k8_xuc_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 42);
      drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.96, 0, 0, nowMs);
      if (Math.abs(d.lighter.x - dish.x) > 105 && Math.abs(d.lighter.x - tu.x) > 130) {
        drawReadoutPill(ctx, d.lighter.x, 448, d.lighter.on ? 'Bật lửa cháy' : 'Bật lửa', d.lighter.on ? 'hot' : 'normal', isDark, 84);
      }

      if (dragTarget === 'k8_splint') drawActiveHalo(ctx, spl.x, spl.y, 48);
      drawWoodenSplint(ctx, spl.x, spl.y, spl.flaming, 122, 1.0, false, nowMs);
      if (spl.ember && !spl.flaming) {
        ctx.save();
        const pulse = 0.75 + 0.25 * Math.sin(nowMs * 0.012);
        ctx.fillStyle = `rgba(239,68,68,${pulse})`;
        ctx.beginPath(); ctx.arc(spl.x - 61, spl.y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(spl.x - 61, spl.y, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (spl.flaming && ParticleSprites.warmFlame) {
        ctx.save(); ctx.globalAlpha = 0.9;
        ctx.drawImage(ParticleSprites.warmFlame, spl.x - 61 - 34, spl.y - 12 - 34, 68, 68);
        ctx.restore();
      }
      if (spl.x > 800 && Math.abs(spl.x - d.lighter.x) > 110) {
        drawReadoutPill(ctx, spl.x, 448, spl.flaming ? 'Bùng cháy (O₂)!' : (spl.ember ? 'Đóm tàn đỏ' : 'Que đóm gỗ'), spl.flaming ? 'hot' : 'normal', isDark, 108);
      }
      return;
    }

    if (lid === 'k8_acidbase') {
      const d = this.s.k8_acidbase, lit = d.litmus, ph = d.pheno;
      drawTestTubeInRack(ctx, d.tubeHcl, isDark, false);
      drawReadoutPill(ctx, d.tubeHcl.x, 474, d.run.litmusAcid ? 'Ống 1: HCl (Quỳ đỏ)' : 'Ống 1: Acid HCl', d.run.litmusAcid ? 'hot' : 'normal', isDark, 140);

      drawTestTubeInRack(ctx, d.tubeNaoh, isDark, false);
      drawReadoutPill(ctx, d.tubeNaoh.x, 474, d.run.phenoBase ? 'Ống 2: NaOH (Hóa hồng!)' : 'Ống 2: Base NaOH', d.run.phenoBase ? 'success' : 'normal', isDark, 148);

      drawBenchSpill(ctx, d.spill);

      // Litmus paper strip
      if (dragTarget === 'k8_litmus') drawActiveHalo(ctx, lit.x, lit.y, 46);
      ctx.save();
      ctx.translate(lit.x, lit.y);
      roundRectPath(ctx, -11, -38, 22, 76, 4);
      ctx.fillStyle = '#a855f7'; ctx.fill();
      if (lit.colorState !== 'purple') {
        roundRectPath(ctx, -11, 4, 22, 34, 4);
        ctx.fillStyle = lit.colorState === 'red' ? '#ef4444' : '#2563eb';
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(15,23,42,0.25)'; ctx.lineWidth = 1.4;
      roundRectPath(ctx, -11, -38, 22, 76, 4); ctx.stroke();
      ctx.restore();
      if (lit.x < 230) {
        drawReadoutPill(ctx, lit.x, 448, lit.colorState === 'red' ? 'Quỳ tím → ĐỎ' : (lit.colorState === 'blue' ? 'Quỳ tím → XANH' : 'Giấy quỳ tím'), 'normal', isDark, 118);
      }

      if (dragTarget === 'k8_pheno') drawActiveHalo(ctx, ph.x, ph.y, 50);
      drawBottlePourEffects(ctx, ph, nowMs);
      drawReagentBottle(ctx, ph, { labelMain: 'PHENOLPHTHALEIN', formula: 'Chỉ thị PP', subNote: 'Không màu', accent: '#db2777', liquidColor: 'rgba(241,245,249,0.75)', liquidDeep: 'rgba(226,232,240,0.45)', capColor1: '#be185d', capColor2: '#f472b6', capColor3: '#831843' }, isDark);
      return;
    }

    // k8_puhh: Spirit lamp + lighter drawn before retort stand & test tube
    const d = this.s.k8_puhh, tu = d.tube, lp = d.lamp, m = d.magnet;
    if (dragTarget === 'k8_puhh_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 42);
    drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.96, 0, 0, nowMs);
    if (Math.abs(d.lighter.x - lp.x) > 105 && Math.abs(d.lighter.x - tu.x) > 130) {
      drawReadoutPill(ctx, d.lighter.x, 464, d.lighter.on ? 'Bật lửa cháy' : 'Bật lửa', d.lighter.on ? 'hot' : 'normal', isDark, 86);
    }

    if (dragTarget === 'k8_lamp') drawActiveHalo(ctx, lp.x, lp.y, 48);
    drawSpiritLamp(ctx, lp, isDark, nowMs);
    if (Math.abs(lp.x - tu.x) > 145 && Math.abs(lp.x - d.lighter.x) > 105) {
      drawReadoutPill(ctx, lp.x, 464, lp.on ? 'Đèn cồn đang cháy' : 'Đèn cồn', lp.on ? 'hot' : 'normal', isDark, 108);
    }

    drawRetortStand(ctx, { x: tu.x - 86, y: 422, h: 270, armY: 205, clampX: tu.x - 24, clampType: 'jaw' }, isDark);

    ctx.save();
    // Clamped heat-resistant test tube
    ctx.translate(tu.x, tu.y);
    ctx.beginPath();
    ctx.moveTo(-19, -92); ctx.lineTo(19, -92); ctx.lineTo(19, 52);
    ctx.arc(0, 52, 19, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = isDark ? 'rgba(203,213,225,0.1)' : 'rgba(255,255,255,0.58)';
    ctx.fill();

    // Solid mixture at bottom: yellow-grey Fe+S -> glowing red -> dark FeS
    ctx.save();
    ctx.clip();
    const rx = tu.reacted;
    const rS = Math.round(185 * (1 - rx) + 38 * rx + tu.glow * 210);
    const gS = Math.round(168 * (1 - rx) + 42 * rx + tu.glow * 45);
    const bS = Math.round(52 * (1 - rx) + 48 * rx);
    ctx.fillStyle = `rgb(${Math.min(255, rS)},${Math.min(255, gS)},${Math.min(255, bS)})`;
    ctx.fillRect(-20, 26, 40, 48);
    ctx.restore();

    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.72)' : 'rgba(71,85,105,0.72)';
    ctx.lineWidth = 2.3;
    ctx.stroke();
    ctx.restore();

    drawReadoutPill(ctx, tu.x, 464, d.run.fesFormed ? 'Chất mới: FeS xám đen' : 'Hỗn hợp bột Fe + S', d.run.fesFormed ? 'success' : (tu.glow > 0.2 ? 'hot' : 'normal'), isDark, 150);

    // Bar magnet
    if (dragTarget === 'k8_magnet') drawActiveHalo(ctx, m.x, m.y, 56);
    drawBarMagnet(ctx, { x: m.x, y: m.y, labelN: 'N', labelS: 'S' }, isDark);
    if (Math.abs(m.x - tu.x) > 155) {
      drawReadoutPill(ctx, m.x, 464, d.run.magnetChecked ? 'Không hút FeS!' : 'Nam châm thử từ tính', d.run.magnetChecked ? 'success' : 'normal', isDark, 138);
    }
  }
};
