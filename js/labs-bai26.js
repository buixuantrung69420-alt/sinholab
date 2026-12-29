/* ==========================================================================
   SinHoLab v2.2 — Bài 26: Ethylic alcohol (KHTN 9 – Kết nối tri thức)
   - TN1: Auto-demo tuân thủ chuẩn an toàn SGK (đậy nắp cồn -> châm que đóm dài -> đốt)
   - TN1 & TN2: Checklist tách độc lập theo từng lượt thực hành (Làm lại -> 0/4)
   - Chuẩn hóa danh pháp Sodium (Na) & Ethylic alcohol
   ========================================================================== */

const LabBai26 = {
  tn1: {},
  tn2: {},

  init(expId) {
    if (!expId || expId === 'tn1') {
      this.tn1 = {
        bottle: { x: 175, y: 360, hx: 175, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 175, capY: 274, flare: 0 },
        lighter: { x: 315, y: 398, hx: 315, hy: 398, on: false, spark: 0, scorched: 0, angle: 0 },
        dish: { x: 500, y: 418, ml: 0, targetMl: 1.0, spillMl: 0, overflowing: false, spillWarned: false, burning: false, overburn: false, warned: false, directLitWarned: false, directIgniteAt: 0 },
        benchSpill: { active: false, x: 0, y: 486, ml: 0, burning: false, warned: false },
        splint: { x: 685, y: 422, hx: 685, hy: 422, lit: false, fuel: 1.0, burntOut: false },
        thermo: { x: 845, y: 340, hx: 845, hy: 340, temp: 25.0, cracked: false },
        run: { opened: false, poured: false, burned: false, exothermic: false }
      };
    }
    if (!expId || expId === 'tn2') {
      this.tn2 = {
        bottle: { x: 162, y: 360, hx: 162, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 162, capY: 274, flare: 0 },
        jar: { x: 306, y: 390, lidOpen: false, lidX: 306, lidY: 332, flare: 0 },
        tube: {
          x: 500, y: 334, ml: 0, targetMl: 5.0,
          overflowing: false, spillAmount: 0, overflowWarned: false,
          temp: 25.0, boiling: false, boiledEggDone: false,
          solid: null, naInTube: false, reacting: false, done: false, popFlash: 0
        },
        benchSpill: { active: false, x: 0, y: 492, ml: 0, burning: false, warned: false },
        forceps: { x: 676, y: 418, hx: 676, hy: 418, holdingNa: false },
        lighter: { x: 804, y: 402, hx: 804, hy: 402, on: false, spark: 0, scorched: 0, angle: 0 },
        splint: { x: 892, y: 420, hx: 892, hy: 420, lit: false, fuel: 1.0, burntOut: false },
        run: { poured: false, jarOpened: false, reacted: false, h2Pop: false }
      };
    }
  },

  getChecklist(expId) {
    if (expId === 'tn1') {
      const r = this.tn1.run;
      return [
        { label: 'Mở nắp chai cồn 96° (ethylic alcohol)', done: !!r.opened },
        { label: 'Rót khoảng 1,0 mL cồn vào bát sứ (không lấy nhiều hơn)', done: !!r.poured },
        { label: 'Dùng que đóm dài đốt cháy cồn trong bát sứ', done: !!r.burned },
        { label: 'Đưa nhiệt kế lại gần kiểm tra nhiệt độ tăng', done: !!r.exothermic }
      ];
    }
    const r = this.tn2.run;
    return [
      { label: 'Mở nắp & rót khoảng 5,0 mL cồn tuyệt đối vào ống nghiệm', done: !!r.poured },
      { label: 'Mở nắp lọ thủy tinh đựng kim loại natri (Na)', done: !!r.jarOpened },
      { label: 'Dùng panh kẹp 1 mẩu natri bằng hạt ngô thả vào ống', done: !!r.reacted },
      { label: 'Đưa que đóm cháy thử khí H₂ thoát ra ở miệng ống', done: !!r.h2Pop }
    ];
  },

  isCompleted(expId, unlocked) {
    if (expId === 'tn1') return !!(unlocked.b26_blueFlame && unlocked.b26_exothermic);
    return !!(unlocked.b26_naReaction && unlocked.b26_h2Pop);
  },

  getNextStep(expId) {
    if (expId === 'tn1') {
      const s = this.tn1, r = s.run;
      if (s.dish.overburn) return { text: 'CẢNH BÁO CHÁY NỔ: Lượng cồn vượt mức an toàn! Hãy bấm "Làm lại" và chỉ rót ~1,0 mL.', from: null, to: null };
      if (r.burned && r.exothermic) return { text: 'Hoàn thành Thí nghiệm 1! Hãy bấm "Câu hỏi" ở thanh công cụ để rút ra kiến thức.', from: null, to: null };
      if (!s.dish.burning && s.dish.ml < 0.8) {
        if (!s.bottle.capOpen) return { text: 'Chạm vào nắp xanh của chai cồn 96° để mở nắp.', from: { x: s.bottle.capX, y: s.bottle.capY }, to: null };
        return { text: `Kéo chai cồn 96° lên bát sứ để rót khoảng 1,0 mL (hiện có ${fmtMl(s.dish.ml)} / 1,0 mL).`, from: { x: s.bottle.x, y: s.bottle.y }, to: { x: s.dish.x, y: s.dish.y - 108 } };
      }
      if (!s.dish.burning) {
        if (s.splint.burntOut) return { text: 'Que đóm gỗ đã cháy hết. Chạm vào que đóm để lấy que mới.', from: { x: s.splint.x, y: s.splint.y }, to: null };
        if (!s.lighter.on && !s.splint.lit) return { text: 'Chạm vào bật lửa để bật lửa, sau đó châm vào đầu que đóm gỗ dài để đảm bảo an toàn.', from: { x: s.lighter.x, y: s.lighter.y }, to: null };
        if (s.lighter.on && !s.splint.lit) return { text: 'Kéo đầu que đóm gỗ chạm vào ngọn lửa bật lửa để châm đóm (tránh dùng bật lửa đốt trực tiếp).', from: { x: s.splint.x, y: s.splint.y }, to: { x: s.lighter.x, y: s.lighter.y - 54 } };
        return { text: 'Kéo đầu que đóm đang cháy lại sát miệng bát sứ để đốt cháy ethylic alcohol.', from: { x: s.splint.x, y: s.splint.y }, to: { x: s.dish.x, y: s.dish.y - 18 }, allowRadius: 170 };
      }
      return { text: 'Kéo bầu nhiệt kế lại gần phía trên ngọn lửa xanh lam nhạt để kiểm chứng phản ứng tỏa nhiệt.', from: { x: s.thermo.x, y: s.thermo.y }, to: { x: s.dish.x + 28, y: s.dish.y - 98 } };
    }
    const s = this.tn2, r = s.run;
    if (r.reacted && r.h2Pop) return { text: 'Hoàn thành Thí nghiệm 2! Mở mục "Câu hỏi" để tổng kết kiến thức Bài 26.', from: null, to: null };
    if (!s.bottle.capOpen && s.tube.ml < 4.5) return { text: 'Chạm vào nắp xanh của chai cồn tuyệt đối để mở nắp.', from: { x: s.bottle.capX, y: s.bottle.capY }, to: null };
    if (s.tube.ml < 4.5) return { text: `Kéo chai cồn tuyệt đối lên miệng ống nghiệm rót tới vạch 5,0 mL (hiện có ${fmtMl(s.tube.ml)} / 5,0 mL).`, from: { x: s.bottle.x, y: s.bottle.y }, to: { x: s.tube.x + 12, y: s.tube.y - 155 } };
    if (!s.jar.lidOpen && !s.tube.naInTube) return { text: 'Chạm vào nắp đen của lọ natri (Na) ngâm dầu hỏa để mở nắp.', from: { x: s.jar.lidX, y: s.jar.lidY }, to: null };
    if (!s.forceps.holdingNa && !s.tube.naInTube) return { text: 'Kéo chiếc panh kẹp vào lọ natri đang mở để gắp 1 mẩu natri bằng hạt ngô.', from: { x: s.forceps.x, y: s.forceps.y }, to: { x: s.jar.x, y: s.jar.y - 14 } };
    if (s.forceps.holdingNa) return { text: 'Kéo panh đang kẹp mẩu natri lên miệng ống nghiệm rồi thả vào cồn tuyệt đối.', from: { x: s.forceps.x, y: s.forceps.y }, to: { x: s.tube.x, y: s.tube.y - 108 } };
    if (s.tube.naInTube && !s.tube.reacting && !s.tube.done) {
      return { text: 'Đợi mẩu Sodium rơi xuống tiếp xúc với cồn tuyệt đối...', from: null, to: null };
    }
    if (s.tube.done && !r.h2Pop) {
      return { text: 'Mẩu Sodium đã tan hết trước khi thử khí H₂! Hãy bấm "Làm lại" để thực hiện bước thử khí H₂.', from: null, to: null };
    }
    if (s.tube.reacting && !r.h2Pop) {
      if (s.splint.burntOut) return { text: 'Que đóm cháy hết. Chạm que đóm để thay que mới.', from: { x: s.splint.x, y: s.splint.y }, to: null };
      if (!s.lighter.on && !s.splint.lit) return { text: 'Chạm bật lửa rồi châm que đóm để thử khí H₂ thoát ra ở miệng ống.', from: { x: s.lighter.x, y: s.lighter.y }, to: null };
      if (!s.splint.lit) return { text: 'Kéo đầu que đóm chạm ngọn lửa bật lửa để châm cháy.', from: { x: s.splint.x, y: s.splint.y }, to: { x: s.lighter.x, y: s.lighter.y - 46 } };
      return { text: 'Đưa đầu que đóm cháy sát miệng ống nghiệm để nghe tiếng nổ "PỐP!" của khí H₂.', from: { x: s.splint.x - 50, y: s.splint.y }, to: { x: s.tube.x, y: s.tube.y - 100 } };
    }
    return { text: 'Hoàn thành Thí nghiệm 2! Mở mục "Câu hỏi" để tổng kết kiến thức Bài 26.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    if (expId === 'tn1') {
      const s = this.tn1, b = s.bottle;
      if (helpers.hitBox(p.x, p.y, b.capX, b.capY, 48 * pad, 38 * pad)) {
        b.capOpen = !b.capOpen;
        if (b.capOpen) s.run.opened = true;
        LabAudio.playGlassClick();
        helpers.showToast(b.capOpen ? 'Đã mở nắp chai cồn 96°' : 'Đã đậy nắp chai cồn 96° (An toàn!)', 'info');
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, b.x, b.y, 92 * pad, 165 * pad)) return { target: 'b26_1_bottle', obj: b };
      if (helpers.hitBox(p.x, p.y, s.lighter.x, s.lighter.y, 68 * pad, 118 * pad)) return { target: 'b26_1_lighter', obj: s.lighter };
      if (helpers.hitBox(p.x, p.y, s.splint.x, s.splint.y, 165 * pad, 52 * pad)) {
        if (s.splint.burntOut) {
          s.splint.fuel = 1.0; s.splint.burntOut = false; s.splint.lit = false;
          LabAudio.playGlassClick(); helpers.showToast('Đã thay que đóm gỗ mới', 'info');
          return { consumed: true };
        }
        return { target: 'b26_1_splint', obj: s.splint };
      }
      if (helpers.hitBox(p.x, p.y, s.thermo.x, s.thermo.y, 62 * pad, 195 * pad)) return { target: 'b26_1_thermo', obj: s.thermo };
      return null;
    }

    const s = this.tn2, b = s.bottle, j = s.jar;
    if (helpers.hitBox(p.x, p.y, b.capX, b.capY, 48 * pad, 38 * pad)) {
      b.capOpen = !b.capOpen; LabAudio.playGlassClick();
      helpers.showToast(b.capOpen ? 'Đã mở nắp chai cồn tuyệt đối' : 'Đã đậy nắp chai cồn tuyệt đối', 'info');
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, j.lidX, j.lidY, 72 * pad, 38 * pad)) {
      j.lidOpen = !j.lidOpen;
      if (j.lidOpen) s.run.jarOpened = true;
      LabAudio.playGlassClick();
      helpers.showToast(j.lidOpen ? 'Đã mở nắp lọ Sodium (Na)' : 'Đã đậy nắp lọ Sodium (Na)', 'info');
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, b.x, b.y, 92 * pad, 165 * pad)) return { target: 'b26_2_bottle', obj: b };
    if (helpers.hitBox(p.x, p.y, s.forceps.x, s.forceps.y, 132 * pad, 56 * pad)) return { target: 'b26_2_forceps', obj: s.forceps };
    if (helpers.hitBox(p.x, p.y, s.lighter.x, s.lighter.y, 62 * pad, 108 * pad)) return { target: 'b26_2_lighter', obj: s.lighter };
    if (helpers.hitBox(p.x, p.y, s.splint.x, s.splint.y, 122 * pad, 48 * pad)) {
      if (s.splint.burntOut) {
        s.splint.fuel = 1.0; s.splint.burntOut = false; s.splint.lit = false;
        LabAudio.playGlassClick(); helpers.showToast('Đã thay que đóm gỗ mới', 'info');
        return { consumed: true };
      }
      return { target: 'b26_2_splint', obj: s.splint };
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'b26_1_bottle') { this.tn1.bottle.x = nx; this.tn1.bottle.y = ny; }
    else if (target === 'b26_1_lighter') { this.tn1.lighter.x = nx; this.tn1.lighter.y = ny; }
    else if (target === 'b26_1_splint') { this.tn1.splint.x = nx; this.tn1.splint.y = ny; }
    else if (target === 'b26_1_thermo') { this.tn1.thermo.x = nx; this.tn1.thermo.y = ny; }
    else if (target === 'b26_2_bottle') { this.tn2.bottle.x = nx; this.tn2.bottle.y = ny; }
    else if (target === 'b26_2_forceps') { this.tn2.forceps.x = nx; this.tn2.forceps.y = ny; }
    else if (target === 'b26_2_lighter') { this.tn2.lighter.x = nx; this.tn2.lighter.y = ny; }
    else if (target === 'b26_2_splint') { this.tn2.splint.x = nx; this.tn2.splint.y = ny; }
  },

  onHover(expId, p, helpers) {
    if (expId === 'tn1') {
      const s = this.tn1, b = s.bottle;
      if (helpers.hitBox(p.x, p.y, b.capX, b.capY, 44, 34)) return { text: b.capOpen ? 'Nắp chai (Chạm đậy)' : 'Nắp chai (Chạm mở)', x: b.capX, y: b.capY - 24, grab: true };
      if (helpers.hitBox(p.x, p.y, b.x, b.y, 88, 160)) return { text: b.capOpen ? 'Ethylic alcohol 96° (Kéo để rót)' : 'Ethylic alcohol 96° (Mở nắp trước)', x: b.x, y: b.y - 98, grab: true };
      if (helpers.hitBox(p.x, p.y, s.lighter.x, s.lighter.y, 64, 112)) return { text: 'Bật lửa (Chạm bật · Nên châm qua que đóm dài)', x: s.lighter.x, y: s.lighter.y - 66, grab: true };
      if (helpers.hitBox(p.x, p.y, s.dish.x, s.dish.y, 145, 70)) return { text: 'Bát sứ chịu nhiệt', x: s.dish.x, y: s.dish.y - 44, grab: false };
      if (helpers.hitBox(p.x, p.y, s.splint.x, s.splint.y, 160, 45)) return { text: s.splint.burntOut ? 'Que đóm cháy hết (Chạm thay)' : 'Que đóm gỗ dài (Dụng cụ mồi lửa an toàn)', x: s.splint.x, y: s.splint.y - 30, grab: true };
      if (helpers.hitBox(p.x, p.y, s.thermo.x, s.thermo.y, 56, 185)) return { text: 'Nhiệt kế phòng thí nghiệm (GHĐ 100°C)', x: s.thermo.x, y: s.thermo.y - 108, grab: true };
      return null;
    }
    const s = this.tn2, b = s.bottle, j = s.jar;
    if (helpers.hitBox(p.x, p.y, b.capX, b.capY, 44, 34)) return { text: b.capOpen ? 'Nắp chai (Chạm đậy)' : 'Nắp chai (Chạm mở)', x: b.capX, y: b.capY - 24, grab: true };
    if (helpers.hitBox(p.x, p.y, b.x, b.y, 88, 160)) return { text: b.capOpen ? 'Cồn tuyệt đối 99,9% (Kéo để rót vào ống)' : 'Cồn tuyệt đối (Mở nắp trước)', x: b.x, y: b.y - 98, grab: true };
    if (helpers.hitBox(p.x, p.y, j.lidX, j.lidY, 70, 34)) return { text: j.lidOpen ? 'Nắp lọ Sodium (Chạm đậy)' : 'Nắp lọ Sodium (Chạm mở)', x: j.lidX, y: j.lidY - 24, grab: true };
    if (helpers.hitBox(p.x, p.y, j.x, j.y, 82, 118)) return { text: 'Lọ kim loại Sodium (Na) ngâm dầu hỏa', x: j.x, y: j.y - 76, grab: false };
    if (helpers.hitBox(p.x, p.y, s.tube.x, s.tube.y, 70, 220)) return { text: 'Ống nghiệm trên giá gỗ', x: s.tube.x, y: s.tube.y - 118, grab: false };
    if (helpers.hitBox(p.x, p.y, s.forceps.x, s.forceps.y, 128, 52)) return { text: 'Panh kẹp inox (Tuyệt đối không cầm Na bằng tay)', x: s.forceps.x, y: s.forceps.y - 36, grab: true };
    if (helpers.hitBox(p.x, p.y, s.lighter.x, s.lighter.y, 56, 95)) return { text: 'Bật lửa (Chạm bật/tắt)', x: s.lighter.x, y: s.lighter.y - 60, grab: true };
    if (helpers.hitBox(p.x, p.y, s.splint.x, s.splint.y, 114, 42)) return { text: s.splint.burntOut ? 'Que đóm cháy hết (Chạm thay)' : 'Que đóm thử khí H₂', x: s.splint.x, y: s.splint.y - 30, grab: true };
    return null;
  },

  onPointerUp(target, moved, helpers) {
    if (!moved) {
      if (target === 'b26_1_lighter') {
        this.tn1.lighter.on = !this.tn1.lighter.on;
        this.tn1.lighter.spark = 0.28; LabAudio.playLighter();
      } else if (target === 'b26_2_lighter') {
        this.tn2.lighter.on = !this.tn2.lighter.on;
        this.tn2.lighter.spark = 0.28; LabAudio.playLighter();
      }
    }
    if (target === 'b26_2_forceps' && this.tn2.forceps.holdingNa) {
      const f = this.tn2.forceps, tu = this.tn2.tube;
      const tipX = f.x - 52, tipY = f.y + 4;
      if (helpers.hitBox(tipX, tipY, tu.x, tu.y - 94, 80, 105) && !tu.naInTube) {
        f.holdingNa = false; tu.naInTube = true; tu.done = false;
        tu.solid = { kind: 'na', y: tu.y - 95, amount: 1.0 };
        LabAudio.playGlassClick();
      }
    }
  },

  // Exemplar Textbook Safety Auto-Demo: Close ethanol bottle cap -> Light wooden splint -> Turn off lighter -> Ignite safely!
  updateAutoDemo(expId, ad, dt, helpers) {
    if (expId === 'tn1') {
      const s = this.tn1, b = s.bottle, l = s.lighter, d = s.dish, sp = s.splint, th = s.thermo;
      if (ad.phase === 0) {
        if (ad.t > 0.65) { b.capOpen = true; s.run.opened = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        b.x = damp(b.x, d.x - 52, 2.8, dt); b.y = damp(b.y, d.y - 112, 2.8, dt);
        if (d.ml >= 1.0) { ad.phase = 2; ad.t = 0; }
      } else if (ad.phase === 2) {
        b.x = damp(b.x, b.hx, 3.4, dt); b.y = damp(b.y, b.hy, 3.4, dt);
        if (ad.t > 0.75) {
          b.capOpen = false; // Exemplary lab safety: close alcohol cap before igniting!
          l.on = true; LabAudio.playLighter();
          ad.phase = 3; ad.t = 0;
        }
      } else if (ad.phase === 3) {
        // Move wooden splint tip to lighter flame
        sp.x = damp(sp.x, l.x + 64, 3.0, dt); sp.y = damp(sp.y, l.y - 56, 3.0, dt);
        if (sp.lit && ad.t > 0.8) { l.on = false; ad.phase = 4; ad.t = 0; }
      } else if (ad.phase === 4) {
        // Ignite ethanol dish safely using the long burning wooden splint
        sp.x = damp(sp.x, d.x + 66, 2.8, dt); sp.y = damp(sp.y, d.y - 14, 2.8, dt);
        if (d.burning && ad.t > 0.85) { ad.phase = 5; ad.t = 0; }
      } else if (ad.phase === 5) {
        sp.lit = false;
        sp.x = damp(sp.x, sp.hx, 3.2, dt); sp.y = damp(sp.y, sp.hy, 3.2, dt);
        th.x = damp(th.x, d.x + 28, 2.6, dt); th.y = damp(th.y, d.y - 110, 2.6, dt);
        if (s.run.exothermic && ad.t > 2.0) helpers.stopAutoDemo();
      }
      return;
    }

    const s = this.tn2, b = s.bottle, j = s.jar, tu = s.tube, f = s.forceps, l = s.lighter, sp = s.splint;
    if (ad.phase === 0) {
      if (ad.t > 0.65) { b.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
    } else if (ad.phase === 1) {
      b.x = damp(b.x, tu.x - 54, 2.8, dt); b.y = damp(b.y, tu.y - 155, 2.8, dt);
      if (tu.ml >= 5.0) { ad.phase = 2; ad.t = 0; }
    } else if (ad.phase === 2) {
      b.x = damp(b.x, b.hx, 3.2, dt); b.y = damp(b.y, b.hy, 3.2, dt);
      if (ad.t > 0.8) { b.capOpen = false; j.lidOpen = true; s.run.jarOpened = true; LabAudio.playGlassClick(); ad.phase = 3; ad.t = 0; }
    } else if (ad.phase === 3) {
      f.x = damp(f.x, j.x + 52, 2.8, dt); f.y = damp(f.y, j.y - 12, 2.8, dt);
      if (f.holdingNa && ad.t > 0.85) { j.lidOpen = false; ad.phase = 4; ad.t = 0; }
    } else if (ad.phase === 4) {
      f.x = damp(f.x, tu.x + 48, 2.7, dt); f.y = damp(f.y, tu.y - 112, 2.7, dt);
      if (Math.hypot(f.x - (tu.x + 48), f.y - (tu.y - 112)) < 16 && f.holdingNa) {
        f.holdingNa = false; tu.naInTube = true; tu.solid = { kind: 'na', y: tu.y - 95, amount: 1.0 };
        LabAudio.playGlassClick();
      }
      if (!f.holdingNa && tu.naInTube && ad.t > 1.05) { ad.phase = 5; ad.t = 0; }
    } else if (ad.phase === 5) {
      f.x = damp(f.x, f.hx, 3.2, dt); f.y = damp(f.y, f.hy, 3.2, dt);
      if (ad.t > 0.8) { l.on = true; LabAudio.playLighter(); ad.phase = 6; ad.t = 0; }
    } else if (ad.phase === 6) {
      sp.x = damp(sp.x, l.x + 54, 2.7, dt); sp.y = damp(sp.y, l.y - 46, 2.7, dt);
      if (sp.lit && ad.t > 0.9) { l.on = false; ad.phase = 7; ad.t = 0; }
    } else if (ad.phase === 7) {
      sp.x = damp(sp.x, tu.x + 54, 2.7, dt); sp.y = damp(sp.y, tu.y - 100, 2.7, dt);
      if (s.run.h2Pop && ad.t > 1.3) { sp.lit = false; helpers.stopAutoDemo(); }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    if (expId === 'tn1') {
      const s = this.tn1, b = s.bottle, l = s.lighter, d = s.dish, sp = s.splint, th = s.thermo, bs = s.benchSpill;

      if (dragTarget !== 'b26_1_bottle' && !autoActive) {
        b.x = damp(b.x, b.hx, 4.2, dt); b.y = damp(b.y, b.hy, 4.2, dt);
      }
      if (b.flare > 0) b.flare = Math.max(0, b.flare - dt * 1.4);

      const overDish = Math.abs(b.x - d.x) < (d.burning ? 124 : 96) && b.y < d.y - 38 && b.y > 70;
      const movedAway = Math.hypot(b.x - b.hx, b.y - b.hy) > 105;
      const knockbackSafe = (b._knockbackT || 0) > 0;
      if (b._knockbackT > 0) b._knockbackT = Math.max(0, b._knockbackT - dt);
      if (!overDish && !d.burning && !knockbackSafe && dragTarget === 'b26_1_bottle' && b.capOpen && movedAway && b.y > 280) {
        b._offTargetDwell = (b._offTargetDwell || 0) + dt;
      } else {
        b._offTargetDwell = 0;
      }
      const overBenchSpill = !overDish && !d.burning && !knockbackSafe && dragTarget === 'b26_1_bottle' && b.capOpen && movedAway && (b.y > 386 || b._offTargetDwell >= 0.26);

      if ((overDish || overBenchSpill) && b.capOpen) {
        if (overDish) {
          if (!b.pourDir) b.pourDir = 1;
          if (b.x < d.x - 18) b.pourDir = 1;
          else if (b.x > d.x + 18) b.pourDir = -1;
        } else {
          b.pourDir = b.pourDir || 1;
        }
        b.angle = damp(b.angle, b.pourDir * 0.92, 5.2, dt);
        b.pouring = Math.abs(b.angle) > 0.56;
      } else {
        b.angle = damp(b.angle, 0, 5.8, dt);
        b.pouring = false;
        if (Math.abs(b.angle) < 0.08) b.pourDir = b.x <= d.x ? 1 : -1;
        if (overDish && !b.capOpen && dragTarget === 'b26_1_bottle' && helpers.canEaster()) {
          helpers.setEasterCooldown(1.8);
          helpers.showToast('Chai cồn đang đóng nắp! Chạm nắp xanh để mở.', 'warn');
        }
      }

      if (b.capOpen) {
        s.run.opened = true;
        b.capX = damp(b.capX, b.hx - 56, 6.2, dt); b.capY = damp(b.capY, b.hy + 66, 6.2, dt);
      } else {
        b.capX = b.x + Math.sin(b.angle) * 82; b.capY = b.y - Math.cos(b.angle) * 82;
      }

      LabAudio.setPour(b.pouring && !(overDish && d.burning));
      d.overflowing = false;

      if (b.pouring && overBenchSpill) {
        const spoutX = b.x + Math.sin(b.angle) * 76;
        const targetSpillX = Math.max(110, Math.min(890, spoutX));
        bs.active = true;
        bs.x = bs.x ? damp(bs.x, targetSpillX, 5.4, dt) : targetSpillX;
        bs.ml = Math.min(1.3, bs.ml + dt * 0.48);
        if (Math.random() < 0.45) {
          helpers.spawn({ type: 'drop', x: bs.x + (Math.random() - 0.5) * 6, y: bs.y - 6, vx: (Math.random() - 0.5) * 18, vy: -14, size: 2.3, life: 0.34, decay: 2.4, targetY: bs.y + 2 });
        }
        if (!bs.warned && bs.ml >= 0.22) {
          bs.warned = true;
          helpers.showEasterBanner('Làm đổ cồn 96° ra mặt bàn!', 'Đừng hạ thấp chai khi đang mở nắp — hãy nhấc chai lên cao qua bát sứ rồi mới rót để tránh tràn cồn dễ cháy!');
          helpers.unlockEasterEgg('bench_alcohol_spill');
        }
      } else if (b.pouring && overDish) {
        if (d.burning) {
          b.pouring = false;
          b.angle = 0;
          b._offTargetDwell = 0;
          b._knockbackT = 0.85;
          if (helpers.canEaster()) {
            helpers.setEasterCooldown(2.6);
            b.flare = 1.0; d.overburn = true; d.ml = Math.min(2.6, d.ml + 0.65);
            helpers.shake(0.85); LabAudio.playBoom(0.9); LabAudio.setFlame(true, true);
            helpers.presentTopBanner('dangerBanner');
            helpers.cancelDrag(); b.x = b.hx - 35; b.y = b.hy - 28;
            for (let k = 0; k < 26; k++) {
              helpers.spawn({
                type: k % 3 === 0 ? 'spark' : 'dangerFlame',
                x: d.x + (Math.random() - 0.5) * 38, y: d.y - 24,
                vx: (Math.random() - 0.5) * 145, vy: -(70 + Math.random() * 125),
                size: 10 + Math.random() * 14, life: 1.0, decay: 0.9 + Math.random() * 0.4
              });
            }
            helpers.showEasterBanner('CẢNH BÁO CHÁY NỔ: Cháy lan ngược!', 'Không bao giờ rót thêm cồn khi đang có lửa — hơi cồn bốc lên dẫn lửa cháy ngược vào chai chứa!');
            helpers.unlockEasterEgg('pour_on_fire');
          }
        } else {
          if (d.ml < 2.6) {
            d.ml = Math.min(2.6, d.ml + dt * 0.52);
          } else {
            d.overflowing = true;
            d.spillMl = Math.min(1.6, d.spillMl + dt * 0.45);
            if (!d.spillWarned && d.spillMl >= 0.14) {
              d.spillWarned = true;
              helpers.showEasterBanner('Cồn tràn khỏi bát sứ ra mặt bàn!', 'Dung tích bát sứ đã đầy (~2,6 mL). Rót tiếp làm cồn tràn ra mặt bàn cực kỳ nguy hiểm nếu bắt lửa!');
              helpers.unlockEasterEgg('bench_alcohol_spill');
            }
          }
          if (d.ml >= 0.8) s.run.poured = true;
          const spoutX = b.x + Math.sin(b.angle) * 76, spoutY = b.y - Math.cos(b.angle) * 76;
          const targetX = d.x + Math.max(-18, Math.min(18, (spoutX - d.x) * 0.35));
          if (Math.random() < 0.45) {
            helpers.spawn({
              type: 'drop', x: targetX + (Math.random() - 0.5) * 4, y: d.y - 10,
              vx: (Math.random() - 0.5) * 24, vy: -18 - Math.random() * 20,
              size: 2.3, life: 0.38, decay: 2.4, targetY: d.overflowing ? d.y + 28 : d.y - 6
            });
          }
          if (d.ml > 1.8 && !d.warned) {
            d.warned = true;
            helpers.showToast('Cảnh báo an toàn: Lượng cồn vượt quá 1,8 mL sẽ bùng cháy rất lớn!', 'warn');
          }
        }
      }

      if (l.spark > 0) l.spark = Math.max(0, l.spark - dt);
      if (l.scorched > 0) l.scorched = Math.max(0, l.scorched - dt * 0.12);
      if (dragTarget !== 'b26_1_lighter' && !autoActive) {
        l.x = damp(l.x, l.hx, 4.0, dt); l.y = damp(l.y, l.hy, 4.0, dt); l.angle = damp(l.angle, 0, 4.0, dt);
      }

      // Direct ignition with lighter (allowed in manual mode, triggers safety warning!)
      if (l.on && !d.burning && d.ml >= 0.25 && helpers.hitCircle(l.x - 4, l.y - 54, d.x, d.y - 14, 62)) {
        d.burning = true;
        s.run.poured = true;
        d.directIgniteAt = performance.now();
        LabAudio.playIgnite();
        if (d.ml > 1.8) {
          d.overburn = true; helpers.shake(0.7); LabAudio.setFlame(true, true);
          helpers.presentTopBanner('dangerBanner');
        } else {
          s.run.burned = true;
          LabAudio.setFlame(true, false);
          helpers.unlockDiscovery('b26_blueFlame', 'Ngọn lửa xanh lam nhạt của Ethylic alcohol');
          if (!d.directLitWarned && !autoActive) {
            d.directLitWarned = true;
            if (helpers.recordSafetyWarn) helpers.recordSafetyWarn();
            helpers.showEasterBanner('Lưu ý an toàn phòng thí nghiệm!', 'Em vừa đốt trực tiếp bằng bật lửa! Trong thực hành thực tế, hơi cồn bén lửa rất nhanh dễ gây bỏng tay — SGK quy định dùng que đóm dài.');
          }
        }
      }

      // Lighter held inside already-burning dish (>0.65s after direct ignition) -> gas lighter explosion!
      const elapsedSinceDirect = performance.now() - (d.directIgniteAt || 0);
      if (d.burning && d.ml > 0.2 && dragTarget === 'b26_1_lighter' && elapsedSinceDirect > 650 && helpers.hitCircle(l.x, l.y, d.x, d.y - 22, 50) && helpers.canEaster()) {
        helpers.setEasterCooldown(2.8);
        helpers.cancelDrag();
        l.on = false; l.scorched = 1.0; l.x = l.hx - 82; l.y = l.hy - 88; l.angle = -1.0;
        helpers.shake(1.0); LabAudio.playBoom(1.05);
        for (let k = 0; k < 36; k++) {
          const ang = Math.random() * Math.PI * 2, spd = 60 + Math.random() * 170;
          helpers.spawn({
            type: k % 3 === 0 ? 'spark' : (k % 3 === 1 ? 'dangerFlame' : 'smoke'),
            x: d.x, y: d.y - 24, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 72,
            size: k % 3 === 0 ? 4 + Math.random() * 3 : 12 + Math.random() * 13,
            life: 1.0, decay: 0.78 + Math.random() * 0.45
          });
        }
        helpers.showEasterBanner('CẢNH BÁO NỔ BẬT LỬA GAS!', 'Đưa bật lửa gas vào ngọn lửa đang cháy khiến bình gas nén tăng áp suất đột ngột và phát nổ!');
        helpers.unlockEasterEgg('lighter_in_fire');
      }

      const burnedPx1 = Math.max(0, Math.min(140 * 0.34, (1 - sp.fuel) * 140 * 0.34));
      const tipX = sp.x - 70 + burnedPx1, tipY = sp.y;

      if (bs.active && bs.ml > 0.05) {
        const flameNearSpill = (l.on && Math.abs(l.x - bs.x) < 72 && l.y > 395) ||
          (sp.lit && Math.abs(tipX - bs.x) < 72 && sp.y > 400);
        if (flameNearSpill && !bs.burning) {
          bs.burning = true; helpers.shake(0.65); LabAudio.playBoom(0.7); LabAudio.setFlame(true, true);
          helpers.showEasterBanner('CHÁY VŨNG CỒN TRÀN TRÊN BÀN!', 'Vũng cồn 96° đổ ra mặt bàn đã bắt lửa! Tuyệt đối lau khô cồn tràn trước khi bật lửa.');
          helpers.unlockEasterEgg('bench_alcohol_spill');
        }
        if (bs.burning) {
          bs.ml = Math.max(0, bs.ml - dt * 0.24);
          if (Math.random() < 0.72) {
            helpers.spawn({ type: 'dangerFlame', x: bs.x + (Math.random() - 0.5) * (35 + bs.ml * 60), y: bs.y - 6, vx: (Math.random() - 0.5) * 28, vy: -(45 + Math.random() * 65), size: 9 + Math.random() * 9, life: 0.72, decay: 1.5 });
          }
          if (bs.ml <= 0.01) {
            bs.active = false; bs.burning = false; bs.ml = 0; bs.x = 0;
            if (!d.burning) LabAudio.setFlame(false);
          }
        }
      }

      const neckX = b.x + Math.sin(b.angle) * 78, neckY = b.y - Math.cos(b.angle) * 78;
      if (b.capOpen && helpers.canEaster() && (
        (l.on && helpers.hitCircle(l.x - 4, l.y - 54, neckX, neckY, 44)) ||
        (sp.lit && helpers.hitCircle(tipX, tipY, neckX, neckY, 44))
      )) {
        helpers.setEasterCooldown(2.4); b.flare = 1.0; helpers.shake(0.45); LabAudio.playPop();
        for (let k = 0; k < 14; k++) {
          helpers.spawn({ type: 'blueFlame', x: neckX + (Math.random() - 0.5) * 14, y: neckY - 8, vx: (Math.random() - 0.5) * 50, vy: -(65 + Math.random() * 75), size: 11 + Math.random() * 10, life: 0.9, decay: 1.25 });
        }
        helpers.showEasterBanner('Bắt cháy hơi cồn ở miệng chai!', 'Hơi cồn thoát ra từ miệng chai đang mở bắt lửa ngay lập tức. Hãy luôn đậy nắp chai cồn trước khi châm lửa.');
        helpers.unlockEasterEgg('alcohol_neck_flash');
      }

      if (dragTarget !== 'b26_1_splint' && !autoActive) {
        sp.x = damp(sp.x, sp.hx, 4.2, dt); sp.y = damp(sp.y, sp.hy, 4.2, dt);
      }
      if (l.on && !sp.lit && !sp.burntOut && helpers.hitCircle(tipX, tipY, l.x - 4, l.y - 58, 38)) {
        sp.lit = true; LabAudio.playIgnite();
      }
      if (sp.lit) {
        sp.fuel = Math.max(0, sp.fuel - dt * 0.055);
        if (sp.fuel <= 0) {
          sp.fuel = 0; sp.lit = false; sp.burntOut = true;
          helpers.showToast('Que đóm gỗ đã cháy hết! Chạm để lấy que mới.', 'info');
        }
      }

      if (sp.lit && !d.burning && d.ml >= 0.25 && helpers.hitCircle(tipX, tipY, d.x, d.y - 12, 62)) {
        d.burning = true; s.run.poured = true; LabAudio.playIgnite();
        if (d.ml > 1.8) {
          d.overburn = true; helpers.shake(0.65); LabAudio.setFlame(true, true);
          helpers.presentTopBanner('dangerBanner');
        } else {
          s.run.burned = true;
          LabAudio.setFlame(true, false);
          helpers.unlockDiscovery('b26_blueFlame', 'Ngọn lửa xanh lam nhạt của Ethylic alcohol');
        }
      }

      if (d.burning) {
        const burnRate = d.overburn ? 0.14 : 0.048;
        d.ml = Math.max(0, d.ml - dt * burnRate);
        if (d.spillMl > 0) {
          if (!d.overburn) {
            d.overburn = true;
            LabAudio.setFlame(true, true);
            helpers.presentTopBanner('dangerBanner');
          }
          d.spillMl = Math.max(0, d.spillMl - dt * 0.18);
          if (Math.random() < 0.65) {
            helpers.spawn({
              type: 'dangerFlame',
              x: d.x + (Math.random() - 0.5) * (95 + d.spillMl * 50),
              y: d.y + 26,
              vx: (Math.random() - 0.5) * 22,
              vy: -(52 + Math.random() * 55),
              size: 13 + Math.random() * 11,
              life: 0.9, decay: 0.9
            });
          }
        }
        if (d.ml <= 0.005 && d.spillMl <= 0.005) {
          d.ml = 0; d.spillMl = 0; d.spillWarned = false; d.burning = false; d.overburn = false; d.warned = false; d.directLitWarned = false;
          if (!bs.burning) LabAudio.setFlame(false);
          helpers.dismissTopBanner('dangerBanner');
          helpers.showToast('Cồn trong bát sứ đã cháy hết!', 'info');
        } else {
          const fuelScale = Math.min(1, 0.4 + (d.ml / 0.45) * 0.6);
          const rate = (d.overburn ? 0.72 : 0.52) * fuelScale;
          if (Math.random() < rate) {
            helpers.spawn({
              type: d.overburn ? 'dangerFlame' : 'blueFlame',
              x: d.x + (Math.random() - 0.5) * (d.overburn ? 44 : 26) * fuelScale, y: d.y - 12,
              vx: (Math.random() - 0.5) * (d.overburn ? 22 : 12),
              vy: -(d.overburn ? 92 + Math.random() * 65 : 54 + Math.random() * 42) * fuelScale,
              size: (d.overburn ? 16 + Math.random() * 14 : 12 + Math.random() * 12) * fuelScale,
              life: 1.0, decay: d.overburn ? 0.76 + Math.random() * 0.35 : 0.85 + Math.random() * 0.35
            });
          }
        }
      }

      if (dragTarget !== 'b26_1_thermo' && !autoActive) {
        th.x = damp(th.x, th.hx, 3.8, dt); th.y = damp(th.y, th.hy, 3.8, dt);
      }
      const bulbX = th.x, bulbY = th.y + 78;
      let targetTemp = 25.0;
      if (d.burning) {
        const dist = Math.hypot(bulbX - d.x, bulbY - (d.y - 44));
        if (dist < 150) targetTemp = 25 + Math.max(0, 1 - dist / 150) * (d.overburn ? 85 : 56);
      }
      if (l.on && helpers.hitCircle(bulbX, bulbY, l.x - 4, l.y - 56, 44)) targetTemp = 122;
      th.temp = damp(th.temp, targetTemp, 1.8, dt);

      if (th.temp >= 45 && d.burning && !d.overburn) {
        s.run.exothermic = true;
        helpers.unlockDiscovery('b26_exothermic', 'Phản ứng cháy tỏa nhiều nhiệt');
      }
      if (th.temp >= 100.5 && !th.cracked) {
        th.cracked = true; l.on = false; helpers.shake(1.0);
        LabAudio.playBoom(0.9); LabAudio.playGlassShatter();
        helpers.unlockEasterEgg('crack_thermo');
        helpers.triggerCriticalIncident(
          'Nổ vỡ bầu nhiệt kế!',
          'Nhiệt độ vượt quá giới hạn đo 100°C làm bầu thủy tinh giãn nở đột ngột và nổ vỡ.'
        );
      }
      return;
    }

    // --- TN2: Ethylic alcohol tuyệt đối + Sodium (Na) ---
    const s = this.tn2, b = s.bottle, j = s.jar, tu = s.tube, f = s.forceps, l = s.lighter, sp = s.splint, bs = s.benchSpill;
    if (b.flare > 0) b.flare = Math.max(0, b.flare - dt * 1.4);
    if (j.flare > 0) j.flare = Math.max(0, j.flare - dt * 1.1);
    if (l.spark > 0) l.spark = Math.max(0, l.spark - dt);
    if (tu.popFlash > 0) tu.popFlash = Math.max(0, tu.popFlash - dt * 1.8);

    if (dragTarget !== 'b26_2_bottle' && !autoActive) {
      b.x = damp(b.x, b.hx, 4.2, dt); b.y = damp(b.y, b.hy, 4.2, dt);
    }

    const overTube = Math.abs(b.x - tu.x) < 92 && b.y < tu.y - 78 && b.y > 70;
    const movedAway2 = Math.hypot(b.x - b.hx, b.y - b.hy) > 105;
    if (!overTube && dragTarget === 'b26_2_bottle' && b.capOpen && movedAway2 && b.y > 280) {
      b._offTargetDwell = (b._offTargetDwell || 0) + dt;
    } else {
      b._offTargetDwell = 0;
    }
    const overBenchSpill = !overTube && dragTarget === 'b26_2_bottle' && b.capOpen && movedAway2 && (b.y > 386 || b._offTargetDwell >= 0.26);

    if ((overTube || overBenchSpill) && b.capOpen) {
      if (overTube) {
        if (!b.pourDir) b.pourDir = 1;
        if (b.x < tu.x - 18) b.pourDir = 1;
        else if (b.x > tu.x + 18) b.pourDir = -1;
      } else {
        b.pourDir = b.pourDir || 1;
      }
      b.angle = damp(b.angle, b.pourDir * 0.92, 5.2, dt);
      b.pouring = Math.abs(b.angle) > 0.56;
    } else {
      b.angle = damp(b.angle, 0, 5.8, dt);
      b.pouring = false;
      if (Math.abs(b.angle) < 0.08) b.pourDir = b.x <= tu.x ? 1 : -1;
      if (overTube && !b.capOpen && dragTarget === 'b26_2_bottle' && helpers.canEaster()) {
        helpers.setEasterCooldown(1.8);
        helpers.showToast('Chai cồn tuyệt đối đang đóng nắp! Chạm nắp xanh để mở trước.', 'warn');
      }
    }

    if (b.capOpen) {
      b.capX = damp(b.capX, b.hx - 54, 6.2, dt); b.capY = damp(b.capY, b.hy + 66, 6.2, dt);
    } else {
      b.capX = b.x + Math.sin(b.angle) * 82; b.capY = b.y - Math.cos(b.angle) * 82;
    }

    LabAudio.setPour(b.pouring);
    tu.overflowing = false;

    if (b.pouring && overBenchSpill) {
      const spoutX = b.x + Math.sin(b.angle) * 76, spoutY = b.y - Math.cos(b.angle) * 76;
      const targetSpillX = Math.max(120, Math.min(860, spoutX));
      bs.active = true;
      bs.x = bs.x ? damp(bs.x, targetSpillX, 5.0, dt) : targetSpillX;
      bs.ml = Math.min(1.0, bs.ml + dt * 0.45);
      if (Math.random() < 0.45) {
        helpers.spawn({ type: 'drop', x: spoutX, y: spoutY + 4, vx: (Math.random() - 0.5) * 14, vy: 150, size: 2.8, life: 0.72, decay: 1.35, targetY: bs.y });
      }
      if (!bs.warned && bs.ml > 0.28) {
        bs.warned = true;
        helpers.showEasterBanner('Tràn cồn tuyệt đối ra bàn!', 'Cồn tuyệt đối bay hơi rất nhanh và cực kỳ dễ bén lửa nếu gặp nguồn nhiệt trên mặt bàn!');
        helpers.unlockEasterEgg('bench_alcohol_spill');
      }
    } else if (b.pouring && overTube) {
      const spoutX = b.x + Math.sin(b.angle) * 76;
      const targetX = tu.x + Math.max(-7, Math.min(7, (spoutX - tu.x) * 0.2));
      const targetY = Math.max(tu.y - 92, tu.y + 84 - tu.ml * 28);
      if (Math.random() < 0.42) {
        helpers.spawn({
          type: 'drop', x: targetX + (Math.random() - 0.5) * 3, y: targetY,
          vx: (Math.random() - 0.5) * 16, vy: -14 - Math.random() * 14,
          size: 2.2, life: 0.34, decay: 2.6,
          targetY
        });
      }
      if (tu.ml < 6.3) {
        tu.ml = Math.min(6.3, tu.ml + dt * 1.35);
        if (tu.ml >= 4.5) s.run.poured = true;
      } else {
        tu.overflowing = true;
        tu.spillAmount = Math.min(1.0, tu.spillAmount + dt * 0.35);
        if (!tu.overflowWarned) {
          tu.overflowWarned = true;
          helpers.showEasterBanner('Tràn ống nghiệm!', 'Rót quá thể tích an toàn (~6 mL) làm cồn tuyệt đối tràn qua miệng ống đọng trên mặt bàn.');
          helpers.unlockEasterEgg('tube_alcohol_overflow');
        }
      }
    }

    if (j.lidOpen) s.run.jarOpened = true;
    j.lidX = damp(j.lidX, j.lidOpen ? j.x + 74 : j.x, 6.0, dt);
    j.lidY = damp(j.lidY, j.lidOpen ? j.y + 42 : j.y - 59, 6.0, dt);

    if (dragTarget !== 'b26_2_forceps' && !autoActive) {
      f.x = damp(f.x, f.hx, 4.2, dt); f.y = damp(f.y, f.hy, 4.2, dt);
    }
    const fTipX = f.x - 52, fTipY = f.y + 4;
    if (j.lidOpen && !f.holdingNa && !tu.naInTube && helpers.hitBox(fTipX, fTipY, j.x, j.y - 8, 58, 82)) {
      if (!autoActive && helpers.minigameEnabled && dragTarget === 'b26_2_forceps' && !LabMinigame.active) {
        helpers.cancelDrag();
        f.x = f.hx; f.y = f.hy;
        LabMinigame.open({
          mode: 'dish_solid_topdown',
          solidKind: 'na',
          title: 'Dùng panh gắp mẩu Sodium (Na)',
          subtitle: 'Góc nhìn cận cảnh · Gắp mẩu Na bằng hạt ngô (tuyệt đối không dùng tay)',
          actionLabel: 'GẮP SODIUM',
          hitText: 'Đã kẹp chắc mẩu Sodium (Na)!',
          needed: 1,
          speed: 0.88,
          zoneWidth: 0.32,
          onHit: () => {
            f.holdingNa = true;
            LabAudio.playMetalClink();
            helpers.showToast('Đã gắp một mẩu Sodium (Na) bằng hạt ngô', 'info');
          }
        });
        return;
      }
      f.holdingNa = true; LabAudio.playMetalClink();
      helpers.showToast('Đã gắp một mẩu Sodium (Na)', 'info');
    }

    if (dragTarget !== 'b26_2_lighter' && !autoActive) {
      l.x = damp(l.x, l.hx, 4.0, dt); l.y = damp(l.y, l.hy, 4.0, dt);
    }
    if (dragTarget !== 'b26_2_splint' && !autoActive) {
      sp.x = damp(sp.x, sp.hx, 4.0, dt); sp.y = damp(sp.y, sp.hy, 4.0, dt);
    }

    const burnedPx2 = Math.max(0, Math.min(108 * 0.34, (1 - sp.fuel) * 108 * 0.34));
    const tipX = sp.x - 54 + burnedPx2, tipY = sp.y;
    if (l.on && !sp.lit && !sp.burntOut && helpers.hitCircle(tipX, tipY, l.x - 4, l.y - 48, 36)) {
      sp.lit = true; LabAudio.playIgnite();
    }
    if (sp.lit) {
      sp.fuel = Math.max(0, sp.fuel - dt * 0.055);
      if (sp.fuel <= 0) { sp.fuel = 0; sp.lit = false; sp.burntOut = true; }
    }

    if (bs.active && bs.ml > 0.1 && !bs.burning && (
      (l.on && helpers.hitCircle(l.x - 4, l.y - 48, bs.x, bs.y, 70)) ||
      (sp.lit && helpers.hitCircle(tipX, tipY, bs.x, bs.y, 70))
    )) {
      bs.burning = true;
      LabAudio.playBoom(0.75);
      LabAudio.setFlame(true, true);
      helpers.shake(0.65);
      helpers.showEasterBanner('CẢNH BÁO CHÁY LAN TRÊN MẶT BÀN!', 'Vũng cồn tuyệt đối đổ ra bàn vừa bén lửa bùng cháy! Cần dập lửa ngay và bấm Làm lại.');
      helpers.unlockEasterEgg('bench_alcohol_spill');
    }

    if (bs.burning) {
      bs.ml = Math.max(0, bs.ml - dt * 0.12);
      if (Math.random() < 0.65) {
        helpers.spawn({
          type: 'dangerFlame', x: bs.x + (Math.random() - 0.5) * 65 * bs.ml, y: bs.y - 6,
          vx: (Math.random() - 0.5) * 24, vy: -(55 + Math.random() * 55),
          size: 13 + Math.random() * 12, life: 0.9, decay: 0.95
        });
      }
      if (bs.ml <= 0.02) { bs.ml = 0; bs.x = 0; bs.burning = false; bs.active = false; LabAudio.setFlame(false); }
    } else {
      LabAudio.setFlame(false);
    }

    const heatingTube =
      (l.on && helpers.hitCircle(l.x - 4, l.y - 48, tu.x, tu.y + 84, 56)) ||
      (sp.lit && helpers.hitCircle(tipX, tipY, tu.x, tu.y + 84, 56));
    tu.temp = heatingTube && tu.ml >= 0.8 ? Math.min(82, tu.temp + dt * 11) : damp(tu.temp, 25, 0.7, dt);

    if (tu.temp >= 68 && tu.ml >= 0.8) {
      tu.boiling = true;
      if (Math.random() < 0.42) {
        helpers.spawn({ type: 'bubble', x: tu.x + (Math.random() - 0.5) * 20, y: tu.y + 78, vx: (Math.random() - 0.5) * 10, vy: -(48 + Math.random() * 35), size: 2.3 + Math.random() * 2.5, life: 0.95, decay: 0.7, surfaceY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 28) });
      }
      if (!tu.boiledEggDone) {
        tu.boiledEggDone = true; LabAudio.playPop();
        helpers.showEasterBanner('Sôi bay hơi Ethylic alcohol (78,3 °C)!', 'Ethylic alcohol sôi ở 78,3 °C — không cần đun nóng khi cho phản ứng với Sodium vì hơi cồn nóng rất dễ bốc cháy ở miệng ống.');
        helpers.unlockEasterEgg('tube_heated_boil');
      }
    } else {
      tu.boiling = false;
    }

    if (tu.naInTube && tu.solid) {
      const bottomY = tu.y + 80;
      if (tu.solid.y < bottomY) {
        tu.solid.y = Math.min(bottomY, tu.solid.y + dt * 195);
        if (tu.solid.y >= bottomY && tu.ml < 1.2) {
          LabAudio.playMetalClink();
          helpers.showEasterBanner('Ống nghiệm đang khô!', 'Chưa có ethylic alcohol tuyệt đối bên trong nên mẩu Sodium (Na) chỉ nằm yên dưới đáy ống.');
          helpers.unlockEasterEgg('dry_tube_clink');
        }
      } else if (tu.ml >= 1.2 && !tu.done) {
        tu.reacting = true;
        s.run.poured = true;
        s.run.reacted = true;
        LabAudio.setFizz(true, tu.temp > 45);
        helpers.unlockDiscovery('b26_naReaction', 'Phản ứng giữa Sodium (Na) và Ethylic alcohol');
        const boost = tu.temp > 45 ? 1.7 : 1.0;
        tu.solid.amount = Math.max(0, tu.solid.amount - dt * 0.025 * boost);
        const surfY = Math.max(tu.y - 90, tu.y + 84 - tu.ml * 28);
        if (Math.random() < Math.min(0.85, 0.52 * boost)) {
          helpers.spawn({ type: 'bubble', x: tu.x + (Math.random() - 0.5) * 16, y: bottomY - 4, vx: (Math.random() - 0.5) * 9, vy: -(36 + Math.random() * 30) * Math.sqrt(boost), size: 2.0 + Math.random() * 2.6, life: 1.0, decay: 0.58, surfaceY: surfY });
        }
        if (tu.solid.amount <= 0.02) {
          tu.solid.amount = 0; tu.reacting = false; tu.done = true; LabAudio.setFizz(false);
          helpers.showToast('Mẩu Sodium (Na) đã tan hết tạo dung dịch C₂H₅ONa!', 'check');
        }
      }
    } else {
      LabAudio.setFizz(false);
    }

    if (tu.reacting && ((sp.lit && helpers.hitCircle(tipX, tipY, tu.x, tu.y - 96, 46)) || (l.on && helpers.hitCircle(l.x - 4, l.y - 48, tu.x, tu.y - 96, 46)))) {
      if (tu.popFlash <= 0.05) {
        tu.popFlash = 1.0;
        s.run.h2Pop = true;
        LabAudio.playPop();
        for (let k = 0; k < 14; k++) {
          helpers.spawn({ type: 'blueFlame', x: tu.x + (Math.random() - 0.5) * 18, y: tu.y - 98, vx: (Math.random() - 0.5) * 65, vy: -(45 + Math.random() * 65), size: 10 + Math.random() * 9, life: 0.85, decay: 1.4 });
        }
        helpers.unlockDiscovery('b26_h2Pop', 'Tiếng nổ "PỐP!" nhận biết khí Hydrogen (H₂)');
      }
    }

    const neckX = b.x + Math.sin(b.angle) * 78, neckY = b.y - Math.cos(b.angle) * 78;
    if (b.capOpen && helpers.canEaster() && (
      (l.on && helpers.hitCircle(l.x - 4, l.y - 48, neckX, neckY, 44)) ||
      (sp.lit && helpers.hitCircle(tipX, tipY, neckX, neckY, 44))
    )) {
      helpers.setEasterCooldown(2.4); b.flare = 1.0; helpers.shake(0.45); LabAudio.playPop();
      helpers.showEasterBanner('Bắt cháy hơi cồn ở miệng chai!', 'Hơi cồn tuyệt đối bay ra từ miệng chai đang mở rất dễ bắt lửa!');
      helpers.unlockEasterEgg('alcohol_neck_flash');
    }

    if (j.lidOpen && helpers.canEaster() && (
      (l.on && helpers.hitCircle(l.x - 4, l.y - 48, j.x, j.y - 54, 48)) ||
      (sp.lit && helpers.hitCircle(tipX, tipY, j.x, j.y - 54, 48))
    )) {
      helpers.setEasterCooldown(2.6); j.flare = 1.0; helpers.shake(0.65); LabAudio.playBoom(0.8);
      for (let k = 0; k < 22; k++) {
        helpers.spawn({ type: k % 3 === 0 ? 'smoke' : 'dangerFlame', x: j.x + (Math.random() - 0.5) * 26, y: j.y - 54, vx: (Math.random() - 0.5) * 75, vy: -(55 + Math.random() * 95), size: 10 + Math.random() * 12, life: 1.0, decay: 0.85 + Math.random() * 0.4 });
      }
      helpers.showEasterBanner('CẢNH BÁO CHÁY DẦU HỎA!', 'Sodium bảo quản trong dầu hỏa rất dễ bốc cháy — tuyệt đối tránh xa nguồn lửa khi mở lọ!');
      helpers.unlockEasterEgg('sodium_oil_flare');
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    if (expId === 'tn1') {
      const s = this.tn1, bs = s.benchSpill;
      const bOpts = { labelMain: 'CỒN 96°', formula: 'C₂H₅OH', subNote: '100 mL', accent: '#0284c7' };
      drawBenchSpill(ctx, bs);
      drawPorcelainDish(ctx, s.dish, isDark);
      if (s.bottle.pouring && s.dish.burning === false) {
        const sx = s.bottle.x + Math.sin(s.bottle.angle) * 76;
        const sy = s.bottle.y - Math.cos(s.bottle.angle) * 76;
        const overDish = Math.abs(s.bottle.x - s.dish.x) < 96 && s.bottle.y < s.dish.y - 38 && s.bottle.y > 70;
        if (overDish) {
          const tx = s.dish.x + Math.max(-18, Math.min(18, (sx - s.dish.x) * 0.35));
          drawPouringStream(ctx, sx, sy, tx, s.dish.y - 8, 'rgba(186,230,253,0.74)', 4.2, nowMs);
        } else if (bs.active && Math.hypot(s.bottle.x - s.bottle.hx, s.bottle.y - s.bottle.hy) > 105) {
          drawPouringStream(ctx, sx, sy, bs.x, bs.y, 'rgba(186,230,253,0.68)', 3.8, nowMs);
        }
      }
      if (dragTarget !== 'b26_1_bottle') drawReagentBottle(ctx, s.bottle, bOpts, isDark);
      if (dragTarget !== 'b26_1_lighter') drawUtilityLighter(ctx, s.lighter.x, s.lighter.y, s.lighter.on, s.lighter.spark, 1.0, s.lighter.angle, s.lighter.scorched, nowMs);
      if (dragTarget !== 'b26_1_splint') drawWoodenSplint(ctx, s.splint.x, s.splint.y, s.splint.lit, 140, s.splint.fuel, s.splint.burntOut, nowMs);
      if (dragTarget !== 'b26_1_thermo') drawLabThermometer(ctx, s.thermo.x, s.thermo.y, s.thermo.temp, isDark, s.thermo.cracked);

      if (dragTarget === 'b26_1_bottle') drawReagentBottle(ctx, s.bottle, bOpts, isDark);
      else if (dragTarget === 'b26_1_lighter') drawUtilityLighter(ctx, s.lighter.x, s.lighter.y, s.lighter.on, s.lighter.spark, 1.0, s.lighter.angle, s.lighter.scorched, nowMs);
      else if (dragTarget === 'b26_1_splint') drawWoodenSplint(ctx, s.splint.x, s.splint.y, s.splint.lit, 140, s.splint.fuel, s.splint.burntOut, nowMs);
      else if (dragTarget === 'b26_1_thermo') drawLabThermometer(ctx, s.thermo.x, s.thermo.y, s.thermo.temp, isDark, s.thermo.cracked);
      return;
    }

    const s = this.tn2, bs = s.benchSpill;
    drawBenchSpill(ctx, bs);

    const bOpts = { labelMain: 'CỒN KHAN', formula: 'C₂H₅OH', subNote: '99,9%', accent: '#0ea5e9' };
    drawAmberSodiumJar(ctx, s.jar);
    drawTestTubeInRack(ctx, s.tube, isDark, true);
    if (s.bottle.pouring) {
      const sx = s.bottle.x + Math.sin(s.bottle.angle) * 76;
      const sy = s.bottle.y - Math.cos(s.bottle.angle) * 76;
      const overTube = Math.abs(s.bottle.x - s.tube.x) < 92 && s.bottle.y < s.tube.y - 78 && s.bottle.y > 70;
      if (overTube) {
        const tx = s.tube.x + Math.max(-7, Math.min(7, (sx - s.tube.x) * 0.2));
        const ty = Math.max(s.tube.y - 92, s.tube.y + 84 - s.tube.ml * 28);
        drawPouringStream(ctx, sx, sy, tx, ty, 'rgba(186,230,253,0.74)', 3.8, nowMs);
      } else if (bs.active) {
        drawPouringStream(ctx, sx, sy, bs.x, bs.y, 'rgba(186,230,253,0.68)', 3.8, nowMs);
      }
    }
    if (dragTarget !== 'b26_2_bottle') drawReagentBottle(ctx, s.bottle, bOpts, isDark);
    if (dragTarget !== 'b26_2_lighter') drawUtilityLighter(ctx, s.lighter.x, s.lighter.y, s.lighter.on, s.lighter.spark, 0.88, s.lighter.angle, s.lighter.scorched, nowMs);
    if (dragTarget !== 'b26_2_forceps') drawStainlessForceps(ctx, s.forceps.x, s.forceps.y, s.forceps.holdingNa ? 'na' : null);
    if (dragTarget !== 'b26_2_splint') drawWoodenSplint(ctx, s.splint.x, s.splint.y, s.splint.lit, 108, s.splint.fuel, s.splint.burntOut, nowMs);

    if (dragTarget === 'b26_2_bottle') drawReagentBottle(ctx, s.bottle, bOpts, isDark);
    else if (dragTarget === 'b26_2_lighter') drawUtilityLighter(ctx, s.lighter.x, s.lighter.y, s.lighter.on, s.lighter.spark, 0.88, s.lighter.angle, s.lighter.scorched, nowMs);
    else if (dragTarget === 'b26_2_forceps') drawStainlessForceps(ctx, s.forceps.x, s.forceps.y, s.forceps.holdingNa ? 'na' : null);
    else if (dragTarget === 'b26_2_splint') drawWoodenSplint(ctx, s.splint.x, s.splint.y, s.splint.lit, 108, s.splint.fuel, s.splint.burntOut, nowMs);
  }
};
