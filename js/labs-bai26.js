/* ==========================================================================
   SinHoLab v2.0 — Bài 26: Ethylic alcohol (TN1 Phản ứng cháy · TN2 + Natri)
   Calm framerate-independent damping, natural CC0 audio & touch ergonomics
   ========================================================================== */

const LabBai26 = {
  tn1: {},
  tn2: {},

  init(expId) {
    if (!expId || expId === 'tn1') {
      this.tn1 = {
        bottle: { x: 175, y: 360, hx: 175, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 175, capY: 274, flare: 0 },
        lighter: { x: 315, y: 398, hx: 315, hy: 398, on: false, spark: 0, scorched: 0, angle: 0 },
        dish: { x: 500, y: 418, ml: 0, burning: false, overburn: false, warned: false },
        splint: { x: 685, y: 422, hx: 685, hy: 422, lit: false, fuel: 1.0, burntOut: false },
        thermo: { x: 845, y: 340, hx: 845, hy: 340, temp: 25.0, cracked: false }
      };
    }
    if (!expId || expId === 'tn2') {
      this.tn2 = {
        bottle: { x: 162, y: 360, hx: 162, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 162, capY: 274, flare: 0 },
        jar: { x: 306, y: 390, lidOpen: false, lidX: 306, lidY: 332, flare: 0 },
        tube: {
          x: 500, y: 334, ml: 0,
          overflowing: false, spillAmount: 0, overflowWarned: false,
          temp: 25.0, boiling: false, boiledEggDone: false, mouthFlame: 0,
          solid: null, naInTube: false, reacting: false, done: false, popFlash: 0
        },
        forceps: { x: 676, y: 418, hx: 676, hy: 418, holdingNa: false },
        lighter: { x: 804, y: 402, hx: 804, hy: 402, on: false, spark: 0, scorched: 0, angle: 0 },
        splint: { x: 892, y: 420, hx: 892, hy: 420, lit: false, fuel: 1.0, burntOut: false }
      };
    }
  },

  getChecklist(expId, unlocked) {
    if (expId === 'tn1') {
      const s = this.tn1;
      return [
        { label: 'Mở nắp chai cồn 96°', done: !!(s.bottle.capOpen || s.dish.ml >= 0.35 || unlocked.b26_blueFlame) },
        { label: 'Rót khoảng 1 mL cồn vào bát sứ', done: !!(s.dish.ml >= 0.35 || unlocked.b26_blueFlame) },
        { label: 'Bật lửa và châm cháy que đóm gỗ', done: !!(s.splint.lit || s.dish.burning || unlocked.b26_blueFlame) },
        { label: 'Đốt cồn quan sát ngọn lửa xanh lam', done: !!unlocked.b26_blueFlame },
        { label: 'Đưa nhiệt kế lại gần kiểm chứng tỏa nhiệt', done: !!unlocked.b26_exothermic }
      ];
    }
    const s = this.tn2;
    return [
      { label: 'Mở nắp chai cồn khan và rót ~5 mL vào ống', done: !!(s.tube.ml >= 2.0 || unlocked.b26_naReaction) },
      { label: 'Mở nắp lọ thủy tinh đựng Natri', done: !!(s.jar.lidOpen || s.tube.naInTube || unlocked.b26_naReaction) },
      { label: 'Dùng panh gắp mẩu Na thả vào ống nghiệm', done: !!unlocked.b26_naReaction },
      { label: 'Thử khí H₂ thoát ra bằng que đóm cháy', done: !!unlocked.b26_h2Pop }
    ];
  },

  isCompleted(expId, unlocked) {
    if (expId === 'tn1') return !!(unlocked.b26_blueFlame && unlocked.b26_exothermic);
    return !!unlocked.b26_naReaction;
  },

  getNextStep(expId, unlocked) {
    if (expId === 'tn1') {
      const s = this.tn1;
      if (s.dish.overburn) return { text: 'Lượng cồn vượt mức an toàn (>1.8 mL). Hãy bấm "Làm lại" và chỉ rót khoảng 1.0 mL.', from: null, to: null };
      if (!s.bottle.capOpen && s.dish.ml < 0.5) return { text: 'Chạm vào nắp xanh của chai cồn 96° để mở nắp trước khi rót.', from: { x: s.bottle.capX, y: s.bottle.capY }, to: null };
      if (s.dish.ml < 0.5) return { text: 'Kéo chai cồn 96° lên trên miệng bát sứ và giữ nhẹ để rót khoảng 1.0 mL.', from: { x: s.bottle.x, y: s.bottle.y }, to: { x: s.dish.x, y: s.dish.y - 108 } };
      if (!s.dish.burning && s.splint.burntOut) return { text: 'Que đóm gỗ đã cháy hết. Chạm vào que đóm để thay que mới.', from: { x: s.splint.x, y: s.splint.y }, to: null };
      if (!s.dish.burning && !s.lighter.on && !s.splint.lit) return { text: 'Chạm vào chiếc bật lửa để bật ngọn lửa.', from: { x: s.lighter.x, y: s.lighter.y }, to: null };
      if (!s.dish.burning && !s.splint.lit) return { text: 'Kéo đầu que đóm gỗ chạm vào ngọn lửa bật lửa để châm cháy.', from: { x: s.splint.x, y: s.splint.y }, to: { x: s.lighter.x, y: s.lighter.y - 54 } };
      if (!s.dish.burning && s.splint.lit) return { text: 'Kéo đầu que đóm đang cháy lại sát miệng bát sứ để đốt cháy cồn.', from: { x: s.splint.x - 65, y: s.splint.y }, to: { x: s.dish.x, y: s.dish.y - 18 } };
      if (s.dish.burning && !unlocked.b26_exothermic) return { text: 'Kéo bầu nhiệt kế lại gần phía trên ngọn lửa xanh lam để đo tỏa nhiệt.', from: { x: s.thermo.x, y: s.thermo.y }, to: { x: s.dish.x + 28, y: s.dish.y - 98 } };
      return { text: 'Hoàn thành Thí nghiệm 1! Mở mục "Câu hỏi" hoặc chuyển sang Thí nghiệm 2.', from: null, to: null };
    }
    const s = this.tn2;
    if (!s.bottle.capOpen && s.tube.ml < 2.5) return { text: 'Chạm vào nắp xanh của chai cồn khan để mở nắp.', from: { x: s.bottle.capX, y: s.bottle.capY }, to: null };
    if (s.tube.ml < 2.5) return { text: 'Kéo chai cồn khan lên trên miệng ống nghiệm để rót khoảng 5 mL.', from: { x: s.bottle.x, y: s.bottle.y }, to: { x: s.tube.x + 12, y: s.tube.y - 155 } };
    if (!s.jar.lidOpen && !s.tube.naInTube) return { text: 'Chạm vào nắp đen của lọ Natri ngâm dầu hỏa để mở nắp.', from: { x: s.jar.lidX, y: s.jar.lidY }, to: null };
    if (!s.forceps.holdingNa && !s.tube.naInTube) return { text: 'Kéo chiếc panh kẹp đưa vào trong lọ Natri đang mở để gắp 1 mẩu Na.', from: { x: s.forceps.x, y: s.forceps.y }, to: { x: s.jar.x, y: s.jar.y - 14 } };
    if (s.forceps.holdingNa) return { text: 'Kéo panh đang kẹp mẩu Natri lên miệng ống nghiệm rồi thả vào cồn khan.', from: { x: s.forceps.x, y: s.forceps.y }, to: { x: s.tube.x, y: s.tube.y - 108 } };
    if (s.tube.reacting && !unlocked.b26_h2Pop) {
      if (s.splint.burntOut) return { text: 'Que đóm gỗ đã cháy hết. Chạm vào que đóm để thay que mới.', from: { x: s.splint.x, y: s.splint.y }, to: null };
      if (!s.lighter.on && !s.splint.lit) return { text: 'Chạm vào bật lửa rồi châm que đóm để thử khí H₂ thoát ra ở miệng ống.', from: { x: s.lighter.x, y: s.lighter.y }, to: null };
      if (!s.splint.lit) return { text: 'Kéo đầu que đóm chạm ngọn lửa bật lửa để châm cháy.', from: { x: s.splint.x, y: s.splint.y }, to: { x: s.lighter.x, y: s.lighter.y - 46 } };
      return { text: 'Đưa đầu que đóm đang cháy sát miệng ống nghiệm để nghe tiếng "PỐP!" của H₂.', from: { x: s.splint.x - 50, y: s.splint.y }, to: { x: s.tube.x, y: s.tube.y - 100 } };
    }
    return { text: 'Hoàn thành Thí nghiệm 2! Hãy mở mục "Câu hỏi" ở thanh công cụ bên dưới.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    if (expId === 'tn1') {
      const s = this.tn1;
      const b = s.bottle;
      if (helpers.hitBox(p.x, p.y, b.capX, b.capY, 48 * pad, 38 * pad)) {
        b.capOpen = !b.capOpen;
        LabAudio.playGlassClick();
        helpers.showToast(b.capOpen ? 'Đã mở nắp chai cồn 96°' : 'Đã đậy nắp chai cồn 96°', 'info');
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, b.x, b.y, 92 * pad, 165 * pad)) return { target: 'b26_1_bottle', obj: b };
      if (helpers.hitBox(p.x, p.y, s.lighter.x, s.lighter.y, 68 * pad, 118 * pad)) return { target: 'b26_1_lighter', obj: s.lighter };
      if (helpers.hitBox(p.x, p.y, s.splint.x, s.splint.y, 165 * pad, 52 * pad)) {
        if (s.splint.burntOut) {
          s.splint.fuel = 1.0; s.splint.burntOut = false; s.splint.lit = false;
          LabAudio.playGlassClick();
          helpers.showToast('Đã thay que đóm gỗ mới', 'info');
          return { consumed: true };
        }
        return { target: 'b26_1_splint', obj: s.splint };
      }
      if (helpers.hitBox(p.x, p.y, s.thermo.x, s.thermo.y, 62 * pad, 195 * pad)) return { target: 'b26_1_thermo', obj: s.thermo };
      return null;
    }

    const s = this.tn2;
    const b = s.bottle, j = s.jar;
    if (helpers.hitBox(p.x, p.y, b.capX, b.capY, 48 * pad, 38 * pad)) {
      b.capOpen = !b.capOpen;
      LabAudio.playGlassClick();
      helpers.showToast(b.capOpen ? 'Đã mở nắp chai cồn khan' : 'Đã đậy nắp chai cồn khan', 'info');
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, j.lidX, j.lidY, 72 * pad, 38 * pad)) {
      j.lidOpen = !j.lidOpen;
      LabAudio.playGlassClick();
      helpers.showToast(j.lidOpen ? 'Đã mở nắp lọ Natri' : 'Đã đậy nắp lọ Natri', 'info');
      return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, b.x, b.y, 92 * pad, 165 * pad)) return { target: 'b26_2_bottle', obj: b };
    if (helpers.hitBox(p.x, p.y, s.forceps.x, s.forceps.y, 132 * pad, 56 * pad)) return { target: 'b26_2_forceps', obj: s.forceps };
    if (helpers.hitBox(p.x, p.y, s.lighter.x, s.lighter.y, 62 * pad, 108 * pad)) return { target: 'b26_2_lighter', obj: s.lighter };
    if (helpers.hitBox(p.x, p.y, s.splint.x, s.splint.y, 122 * pad, 48 * pad)) {
      if (s.splint.burntOut) {
        s.splint.fuel = 1.0; s.splint.burntOut = false; s.splint.lit = false;
        LabAudio.playGlassClick();
        helpers.showToast('Đã thay que đóm gỗ mới', 'info');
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
      if (helpers.hitBox(p.x, p.y, b.capX, b.capY, 44, 34)) return { text: b.capOpen ? 'Nắp chai (Chạm để đậy)' : 'Nắp chai (Chạm để mở)', x: b.capX, y: b.capY - 24, grab: true };
      if (helpers.hitBox(p.x, p.y, b.x, b.y, 88, 160)) return { text: b.capOpen ? 'Cồn 96° (Kéo để rót)' : 'Cồn 96° (Mở nắp trước khi rót)', x: b.x, y: b.y - 98, grab: true };
      if (helpers.hitBox(p.x, p.y, s.lighter.x, s.lighter.y, 64, 112)) return { text: 'Bật lửa (Chạm bật/tắt · Kéo di chuyển)', x: s.lighter.x, y: s.lighter.y - 66, grab: true };
      if (helpers.hitBox(p.x, p.y, s.dish.x, s.dish.y, 145, 70)) return { text: 'Bát sứ', x: s.dish.x, y: s.dish.y - 44, grab: false };
      if (helpers.hitBox(p.x, p.y, s.splint.x, s.splint.y, 160, 45)) return { text: s.splint.burntOut ? 'Que đóm cháy hết (Chạm thay mới)' : 'Que đóm gỗ', x: s.splint.x, y: s.splint.y - 30, grab: true };
      if (helpers.hitBox(p.x, p.y, s.thermo.x, s.thermo.y, 56, 185)) return { text: 'Nhiệt kế phòng thí nghiệm', x: s.thermo.x, y: s.thermo.y - 108, grab: true };
      return null;
    }
    const s = this.tn2, b = s.bottle, j = s.jar;
    if (helpers.hitBox(p.x, p.y, b.capX, b.capY, 44, 34)) return { text: b.capOpen ? 'Nắp chai (Chạm để đậy)' : 'Nắp chai (Chạm để mở)', x: b.capX, y: b.capY - 24, grab: true };
    if (helpers.hitBox(p.x, p.y, b.x, b.y, 88, 160)) return { text: b.capOpen ? 'Cồn khan (Kéo để rót)' : 'Cồn khan (Mở nắp trước)', x: b.x, y: b.y - 98, grab: true };
    if (helpers.hitBox(p.x, p.y, j.lidX, j.lidY, 70, 34)) return { text: j.lidOpen ? 'Nắp lọ Natri (Chạm đậy)' : 'Nắp lọ Natri (Chạm mở)', x: j.lidX, y: j.lidY - 24, grab: true };
    if (helpers.hitBox(p.x, p.y, j.x, j.y, 82, 118)) return { text: 'Lọ Natri ngâm dầu hỏa', x: j.x, y: j.y - 76, grab: false };
    if (helpers.hitBox(p.x, p.y, s.tube.x, s.tube.y, 70, 220)) return { text: 'Ống nghiệm trên giá', x: s.tube.x, y: s.tube.y - 118, grab: false };
    if (helpers.hitBox(p.x, p.y, s.forceps.x, s.forceps.y, 128, 52)) return { text: 'Panh kẹp inox', x: s.forceps.x, y: s.forceps.y - 36, grab: true };
    if (helpers.hitBox(p.x, p.y, s.lighter.x, s.lighter.y, 56, 95)) return { text: 'Bật lửa (Chạm bật/tắt)', x: s.lighter.x, y: s.lighter.y - 60, grab: true };
    if (helpers.hitBox(p.x, p.y, s.splint.x, s.splint.y, 114, 42)) return { text: s.splint.burntOut ? 'Que đóm cháy hết (Chạm thay)' : 'Que đóm thử khí H₂', x: s.splint.x, y: s.splint.y - 30, grab: true };
    return null;
  },

  onPointerUp(target, moved, helpers) {
    if (!moved) {
      if (target === 'b26_1_lighter') {
        this.tn1.lighter.on = !this.tn1.lighter.on;
        this.tn1.lighter.spark = 0.28;
        LabAudio.playLighter();
      } else if (target === 'b26_2_lighter') {
        this.tn2.lighter.on = !this.tn2.lighter.on;
        this.tn2.lighter.spark = 0.28;
        LabAudio.playLighter();
      }
    }
    if (target === 'b26_2_forceps' && this.tn2.forceps.holdingNa) {
      const f = this.tn2.forceps, tu = this.tn2.tube;
      const tipX = f.x - 52, tipY = f.y + 4;
      if (helpers.hitBox(tipX, tipY, tu.x, tu.y - 94, 80, 105) && !tu.naInTube) {
        f.holdingNa = false;
        tu.naInTube = true;
        tu.done = false;
        tu.solid = { kind: 'na', y: tu.y - 95, amount: 1.0 };
        LabAudio.playGlassClick();
      }
    }
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    if (expId === 'tn1') {
      const s = this.tn1, b = s.bottle, l = s.lighter, d = s.dish, sp = s.splint, th = s.thermo;
      if (ad.phase === 0) {
        if (ad.t > 0.75) { b.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        b.x = damp(b.x, d.x - 52, 2.8, dt); b.y = damp(b.y, d.y - 112, 2.8, dt);
        if (d.ml >= 1.1) { ad.phase = 2; ad.t = 0; }
      } else if (ad.phase === 2) {
        b.x = damp(b.x, b.hx, 3.2, dt); b.y = damp(b.y, b.hy, 3.2, dt);
        if (ad.t > 0.95) { l.on = true; LabAudio.playLighter(); ad.phase = 3; ad.t = 0; }
      } else if (ad.phase === 3) {
        sp.x = damp(sp.x, l.x + 68, 2.7, dt); sp.y = damp(sp.y, l.y - 54, 2.7, dt);
        if (sp.lit && ad.t > 1.0) { ad.phase = 4; ad.t = 0; }
      } else if (ad.phase === 4) {
        sp.x = damp(sp.x, d.x + 68, 2.6, dt); sp.y = damp(sp.y, d.y - 18, 2.6, dt);
        if (d.burning && ad.t > 1.0) { l.on = false; ad.phase = 5; ad.t = 0; }
      } else if (ad.phase === 5) {
        sp.x = damp(sp.x, sp.hx, 3.2, dt); sp.y = damp(sp.y, sp.hy, 3.2, dt);
        th.x = damp(th.x, d.x + 28, 2.5, dt); th.y = damp(th.y, d.y - 110, 2.5, dt);
        if (helpers.unlocked.b26_exothermic && ad.t > 2.4) helpers.stopAutoDemo();
      }
      return;
    }

    const s = this.tn2, b = s.bottle, j = s.jar, tu = s.tube, f = s.forceps, l = s.lighter, sp = s.splint;
    if (ad.phase === 0) {
      if (ad.t > 0.75) { b.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
    } else if (ad.phase === 1) {
      b.x = damp(b.x, tu.x - 54, 2.8, dt); b.y = damp(b.y, tu.y - 155, 2.8, dt);
      if (tu.ml >= 4.7) { ad.phase = 2; ad.t = 0; }
    } else if (ad.phase === 2) {
      b.x = damp(b.x, b.hx, 3.2, dt); b.y = damp(b.y, b.hy, 3.2, dt);
      if (ad.t > 0.9) { j.lidOpen = true; LabAudio.playGlassClick(); ad.phase = 3; ad.t = 0; }
    } else if (ad.phase === 3) {
      f.x = damp(f.x, j.x + 30, 2.8, dt); f.y = damp(f.y, j.y - 34, 2.8, dt);
      if (f.holdingNa && ad.t > 0.95) { ad.phase = 4; ad.t = 0; }
    } else if (ad.phase === 4) {
      f.x = damp(f.x, tu.x + 48, 2.7, dt); f.y = damp(f.y, tu.y - 112, 2.7, dt);
      if (Math.hypot(f.x - (tu.x + 48), f.y - (tu.y - 112)) < 16 && f.holdingNa) {
        f.holdingNa = false; tu.naInTube = true; tu.solid = { kind: 'na', y: tu.y - 95, amount: 1.0 };
        LabAudio.playGlassClick();
      }
      if (!f.holdingNa && tu.naInTube && ad.t > 1.2) { ad.phase = 5; ad.t = 0; }
    } else if (ad.phase === 5) {
      f.x = damp(f.x, f.hx, 3.2, dt); f.y = damp(f.y, f.hy, 3.2, dt);
      if (ad.t > 0.85) { l.on = true; LabAudio.playLighter(); ad.phase = 6; ad.t = 0; }
    } else if (ad.phase === 6) {
      sp.x = damp(sp.x, l.x + 54, 2.7, dt); sp.y = damp(sp.y, l.y - 46, 2.7, dt);
      if (sp.lit && ad.t > 1.0) { ad.phase = 7; ad.t = 0; }
    } else if (ad.phase === 7) {
      sp.x = damp(sp.x, tu.x + 54, 2.7, dt); sp.y = damp(sp.y, tu.y - 100, 2.7, dt);
      if (helpers.unlocked.b26_h2Pop && ad.t > 1.5) { l.on = false; helpers.stopAutoDemo(); }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    if (expId === 'tn1') {
      const s = this.tn1, b = s.bottle, l = s.lighter, d = s.dish, sp = s.splint, th = s.thermo;

      if (dragTarget !== 'b26_1_bottle' && !autoActive) {
        b.x = damp(b.x, b.hx, 4.2, dt);
        b.y = damp(b.y, b.hy, 4.2, dt);
      }
      if (b.flare > 0) b.flare = Math.max(0, b.flare - dt * 1.4);

      const overDish = b.x > d.x - 135 && b.x < d.x + 115 && b.y < d.y - 42;
      if (overDish && b.capOpen) {
        b.angle = damp(b.angle, 0.92, 5.2, dt);
        b.pouring = b.angle > 0.56;
      } else {
        b.angle = damp(b.angle, 0, 5.8, dt);
        b.pouring = false;
        if (overDish && !b.capOpen && dragTarget === 'b26_1_bottle' && helpers.canEaster()) {
          helpers.setEasterCooldown(1.8);
          helpers.showToast('Chai cồn đang đóng nắp! Chạm vào nắp xanh để mở trước khi rót.', 'warn');
        }
      }

      if (b.capOpen) {
        b.capX = damp(b.capX, b.hx - 56, 6.2, dt);
        b.capY = damp(b.capY, b.hy + 66, 6.2, dt);
      } else {
        b.capX = b.x + Math.sin(b.angle) * 82;
        b.capY = b.y - Math.cos(b.angle) * 82;
      }

      LabAudio.setPour(b.pouring && !d.burning);

      if (b.pouring) {
        if (d.burning) {
          if (helpers.canEaster()) {
            helpers.setEasterCooldown(2.6);
            b.flare = 1.0; d.overburn = true; d.ml = Math.min(2.6, d.ml + 0.65);
            helpers.shake(0.8);
            LabAudio.playBoom(0.85);
            LabAudio.setFlame(true, true);
            helpers.cancelDrag();
            b.x = b.hx - 35; b.y = b.hy - 28;
            for (let k = 0; k < 24; k++) {
              helpers.spawn({
                type: k % 3 === 0 ? 'spark' : 'dangerFlame',
                x: d.x + (Math.random() - 0.5) * 38, y: d.y - 24,
                vx: (Math.random() - 0.5) * 140, vy: -(70 + Math.random() * 120),
                size: 10 + Math.random() * 14, life: 1.0, decay: 0.9 + Math.random() * 0.4
              });
            }
            helpers.showEasterBanner('Cháy ngược nguy hiểm!', 'Không bao giờ rót thêm cồn khi đang có lửa — hơi cồn sẽ bắt lửa lan ngược vào chai.');
            helpers.unlockEasterEgg('pour_on_fire');
          }
        } else {
          // Measured, smooth pouring speed (~0.45 mL/s)
          d.ml = Math.min(2.6, d.ml + dt * 0.45);
          const spoutX = b.x + Math.sin(b.angle) * 82;
          const spoutY = b.y - Math.cos(b.angle) * 82;
          if (Math.random() < 0.72) {
            helpers.spawn({
              type: 'drop',
              x: spoutX + (Math.random() - 0.5) * 2.5, y: spoutY + 4,
              vx: (d.x - spoutX) * 1.9 + (Math.random() - 0.5) * 6, vy: 135 + Math.random() * 40,
              size: 3.1, life: 0.85, decay: 1.15, targetY: d.y - 8
            });
          }
          if (d.ml > 1.8 && !d.warned) {
            d.warned = true;
            helpers.showToast('Chú ý: Lượng cồn đã vượt mức an toàn (~1.0 mL)!', 'warn');
          }
        }
      }

      if (l.spark > 0) l.spark = Math.max(0, l.spark - dt);
      if (l.scorched > 0) l.scorched = Math.max(0, l.scorched - dt * 0.12);
      if (dragTarget !== 'b26_1_lighter' && !autoActive) {
        l.x = damp(l.x, l.hx, 4.0, dt); l.y = damp(l.y, l.hy, 4.0, dt); l.angle = damp(l.angle, 0, 4.0, dt);
      }

      if (d.burning && helpers.hitCircle(l.x, l.y, d.x, d.y - 22, 60) && helpers.canEaster()) {
        helpers.setEasterCooldown(2.8);
        helpers.cancelDrag();
        l.on = false; l.scorched = 1.0; l.x = l.hx - 82; l.y = l.hy - 88; l.angle = -1.0;
        helpers.shake(0.95);
        LabAudio.playBoom(1.0);
        for (let k = 0; k < 34; k++) {
          const ang = Math.random() * Math.PI * 2, spd = 55 + Math.random() * 165;
          helpers.spawn({
            type: k % 3 === 0 ? 'spark' : (k % 3 === 1 ? 'dangerFlame' : 'smoke'),
            x: d.x, y: d.y - 24,
            vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 70,
            size: k % 3 === 0 ? 4 + Math.random() * 3 : 12 + Math.random() * 13,
            life: 1.0, decay: 0.78 + Math.random() * 0.45
          });
        }
        helpers.showEasterBanner('Bùm! Pháo hoa bất đắc dĩ!', 'Đưa bật lửa gas vào ngọn lửa cồn làm áp suất bình gas tăng đột ngột và phát nổ.');
        helpers.unlockEasterEgg('lighter_in_fire');
      }

      const neckX = b.x + Math.sin(b.angle) * 78;
      const neckY = b.y - Math.cos(b.angle) * 78;
      const tipX = sp.x - 68, tipY = sp.y;
      if (b.capOpen && helpers.canEaster() && (
        (l.on && helpers.hitCircle(l.x, l.y - 54, neckX, neckY, 44)) ||
        (sp.lit && helpers.hitCircle(tipX, tipY, neckX, neckY, 44))
      )) {
        helpers.setEasterCooldown(2.4);
        b.flare = 1.0; helpers.shake(0.4); LabAudio.playPop();
        for (let k = 0; k < 14; k++) {
          helpers.spawn({
            type: 'blueFlame', x: neckX + (Math.random() - 0.5) * 14, y: neckY - 8,
            vx: (Math.random() - 0.5) * 50, vy: -(65 + Math.random() * 75),
            size: 11 + Math.random() * 10, life: 0.9, decay: 1.25
          });
        }
        helpers.showEasterBanner('Chớp xanh miệng chai!', 'Hơi cồn thoát từ miệng chai đang mở bắt lửa chớp xanh ngay lập tức.');
        helpers.unlockEasterEgg('alcohol_neck_flash');
      }

      if (dragTarget !== 'b26_1_splint' && !autoActive) {
        sp.x = damp(sp.x, sp.hx, 4.2, dt); sp.y = damp(sp.y, sp.hy, 4.2, dt);
      }
      if (l.on && !sp.lit && !sp.burntOut && helpers.hitCircle(tipX, tipY, l.x - 4, l.y - 58, 36)) {
        sp.lit = true;
        LabAudio.playIgnite();
      }
      if (sp.lit) {
        // Slower, comfortable splint burn (~18s)
        sp.fuel = Math.max(0, sp.fuel - dt * 0.055);
        const burnOffset = (1 - sp.fuel) * 42;
        if (Math.random() < 0.25) {
          helpers.spawn({ type: 'smoke', x: tipX + burnOffset - 2, y: tipY - 12, vx: (Math.random() - 0.5) * 10, vy: -22 - Math.random() * 16, size: 5 + Math.random() * 4, life: 0.72, decay: 0.68 });
        }
        if (sp.fuel <= 0) {
          sp.fuel = 0; sp.lit = false; sp.burntOut = true;
          helpers.showToast('Que đóm gỗ đã cháy hết! Chạm vào que đóm để lấy que mới.', 'info');
        }
      }

      if (sp.lit && !d.burning && d.ml >= 0.25 && helpers.hitCircle(tipX, tipY, d.x, d.y - 12, 62)) {
        d.burning = true;
        LabAudio.playIgnite();
        if (d.ml > 1.8) {
          d.overburn = true; helpers.shake(0.65);
          LabAudio.setFlame(true, true);
          helpers.presentTopBanner('dangerBanner');
        } else {
          LabAudio.setFlame(true, false);
          helpers.unlockDiscovery('b26_blueFlame', 'Ngọn lửa xanh lam của Ethylic alcohol');
        }
      }

      if (d.burning) {
        // Calm burn rate (~20s for 1 mL) so student can easily observe & measure temperature
        const burnRate = d.overburn ? 0.14 : 0.052;
        d.ml = Math.max(0, d.ml - dt * burnRate);
        if (d.ml <= 0.005) {
          d.ml = 0; d.burning = false; d.overburn = false; d.warned = false;
          LabAudio.setFlame(false);
          helpers.dismissTopBanner('dangerBanner');
          for (let k = 0; k < 10; k++) {
            helpers.spawn({ type: 'smoke', x: d.x + (Math.random() - 0.5) * 24, y: d.y - 14, vx: (Math.random() - 0.5) * 14, vy: -(18 + Math.random() * 20), size: 7 + Math.random() * 5, life: 0.85, decay: 0.6 });
          }
          helpers.showToast('Cồn trong bát sứ đã cháy hết!', 'info');
        } else {
          const fuelScale = Math.min(1, 0.4 + (d.ml / 0.45) * 0.6);
          const rate = (d.overburn ? 0.72 : 0.52) * fuelScale;
          if (Math.random() < rate) {
            helpers.spawn({
              type: d.overburn ? 'dangerFlame' : 'blueFlame',
              x: d.x + (Math.random() - 0.5) * (d.overburn ? 44 : 26) * fuelScale,
              y: d.y - 12,
              vx: (Math.random() - 0.5) * (d.overburn ? 22 : 12),
              vy: -(d.overburn ? 92 + Math.random() * 65 : 54 + Math.random() * 42) * fuelScale,
              size: (d.overburn ? 16 + Math.random() * 14 : 12 + Math.random() * 12) * fuelScale,
              life: 1.0,
              decay: d.overburn ? 0.76 + Math.random() * 0.35 : 0.85 + Math.random() * 0.35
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
        helpers.unlockDiscovery('b26_exothermic', 'Phản ứng tỏa nhiệt');
      }
      if (th.temp >= 100.5 && !th.cracked) {
        th.cracked = true; l.on = false; helpers.shake(1.0);
        LabAudio.playBoom(0.9); LabAudio.playGlassShatter();
        helpers.unlockEasterEgg('crack_thermo');
        for (let k = 0; k < 34; k++) {
          const ang = Math.random() * Math.PI * 2, spd = 65 + Math.random() * 190;
          helpers.spawn({
            type: k % 3 === 0 ? 'glassShard' : (k % 3 === 1 ? 'spark' : 'smoke'),
            x: bulbX, y: bulbY, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 85,
            size: k % 3 === 0 ? 5 + Math.random() * 4 : 8 + Math.random() * 8,
            rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 10,
            life: 1.1, decay: 0.65 + Math.random() * 0.35
          });
        }
        helpers.triggerCriticalIncident(
          'Nổ vỡ bầu nhiệt kế!',
          'Nhiệt độ vượt quá giới hạn đo 100°C làm bầu thủy tinh giãn nở đột ngột và nổ tung. Em hãy dọn dẹp mảnh vỡ và làm lại thí nghiệm.'
        );
      }
      return;
    }

    // --- TN2: Ethylic alcohol tuyệt đối + Na ---
    const s = this.tn2, b = s.bottle, j = s.jar, tu = s.tube, f = s.forceps, l = s.lighter, sp = s.splint;
    if (b.flare > 0) b.flare = Math.max(0, b.flare - dt * 1.4);
    if (j.flare > 0) j.flare = Math.max(0, j.flare - dt * 1.1);
    if (l.spark > 0) l.spark = Math.max(0, l.spark - dt);
    if (tu.popFlash > 0) tu.popFlash = Math.max(0, tu.popFlash - dt * 1.8);

    if (dragTarget !== 'b26_2_bottle' && !autoActive) {
      b.x = damp(b.x, b.hx, 4.2, dt); b.y = damp(b.y, b.hy, 4.2, dt);
    }
    const overTube = b.x > tu.x - 125 && b.x < tu.x + 95 && b.y < tu.y - 78;
    if (overTube && b.capOpen) {
      b.angle = damp(b.angle, 0.9, 5.2, dt);
      b.pouring = b.angle > 0.56;
    } else {
      b.angle = damp(b.angle, 0, 5.8, dt);
      b.pouring = false;
      if (overTube && !b.capOpen && dragTarget === 'b26_2_bottle' && helpers.canEaster()) {
        helpers.setEasterCooldown(1.8);
        helpers.showToast('Chai cồn khan đang đóng nắp! Chạm nắp xanh để mở trước.', 'warn');
      }
    }

    if (b.capOpen) {
      b.capX = damp(b.capX, b.hx - 54, 6.2, dt); b.capY = damp(b.capY, b.hy + 66, 6.2, dt);
    } else {
      b.capX = b.x + Math.sin(b.angle) * 82; b.capY = b.y - Math.cos(b.angle) * 82;
    }

    LabAudio.setPour(b.pouring);
    tu.overflowing = false;

    if (b.pouring) {
      const spoutX = b.x + Math.sin(b.angle) * 82;
      const spoutY = b.y - Math.cos(b.angle) * 82;
      if (Math.random() < 0.72) {
        helpers.spawn({
          type: 'drop', x: spoutX + (Math.random() - 0.5) * 2.2, y: spoutY + 4,
          vx: (tu.x - spoutX) * 2.0, vy: 145 + Math.random() * 35,
          size: 3.0, life: 0.78, decay: 1.25,
          targetY: Math.max(tu.y - 92, tu.y + 84 - tu.ml * 28)
        });
      }
      if (tu.ml < 6.3) {
        tu.ml = Math.min(6.3, tu.ml + dt * 1.35);
      } else {
        tu.overflowing = true;
        tu.spillAmount = Math.min(1.0, tu.spillAmount + dt * 0.35);
        for (const side of [-1, 1]) {
          if (Math.random() < 0.45) {
            helpers.spawn({
              type: 'drop', x: tu.x + side * 20, y: tu.y - 94,
              vx: side * (14 + Math.random() * 12), vy: 75 + Math.random() * 40,
              size: 2.6, life: 0.9, decay: 0.8, targetY: tu.y + 114
            });
          }
        }
        if (!tu.overflowWarned) {
          tu.overflowWarned = true;
          helpers.showEasterBanner('Tràn ống nghiệm!', 'Rót quá ~6 mL làm cồn khan tràn qua miệng ống đọng vũng trên mặt bàn.');
          helpers.unlockEasterEgg('tube_alcohol_overflow');
        }
      }
    }

    j.lidX = damp(j.lidX, j.lidOpen ? j.x + 74 : j.x, 6.0, dt);
    j.lidY = damp(j.lidY, j.lidOpen ? j.y + 42 : j.y - 59, 6.0, dt);

    if (dragTarget !== 'b26_2_forceps' && !autoActive) {
      f.x = damp(f.x, f.hx, 4.2, dt); f.y = damp(f.y, f.hy, 4.2, dt);
    }
    const fTipX = f.x - 52, fTipY = f.y + 4;
    if (j.lidOpen && !f.holdingNa && !tu.naInTube && helpers.hitBox(fTipX, fTipY, j.x, j.y - 8, 58, 82)) {
      f.holdingNa = true;
      LabAudio.playMetalClink();
      helpers.showToast('Đã gắp được một mẩu Natri', 'info');
    }

    if (dragTarget !== 'b26_2_lighter' && !autoActive) {
      l.x = damp(l.x, l.hx, 4.0, dt); l.y = damp(l.y, l.hy, 4.0, dt);
    }
    if (dragTarget !== 'b26_2_splint' && !autoActive) {
      sp.x = damp(sp.x, sp.hx, 4.0, dt); sp.y = damp(sp.y, sp.hy, 4.0, dt);
    }

    const tipX = sp.x - 54, tipY = sp.y;
    if (l.on && !sp.lit && !sp.burntOut && helpers.hitCircle(tipX, tipY, l.x - 4, l.y - 48, 36)) {
      sp.lit = true; LabAudio.playIgnite();
    }
    if (sp.lit) {
      sp.fuel = Math.max(0, sp.fuel - dt * 0.055);
      if (sp.fuel <= 0) {
        sp.fuel = 0; sp.lit = false; sp.burntOut = true;
        helpers.showToast('Que đóm gỗ đã cháy hết! Chạm để lấy que mới.', 'info');
      }
    }

    // Heating bottom of test tube
    const heatingTube =
      (l.on && helpers.hitCircle(l.x - 4, l.y - 48, tu.x, tu.y + 84, 56)) ||
      (sp.lit && helpers.hitCircle(tipX, tipY, tu.x, tu.y + 84, 56));
    tu.temp = heatingTube && tu.ml >= 0.8 ? Math.min(82, tu.temp + dt * 11) : damp(tu.temp, 25, 0.7, dt);

    if (tu.temp >= 68 && tu.ml >= 0.8) {
      tu.boiling = true;
      if (Math.random() < 0.42) {
        helpers.spawn({
          type: 'bubble', x: tu.x + (Math.random() - 0.5) * 20, y: tu.y + 78,
          vx: (Math.random() - 0.5) * 10, vy: -(48 + Math.random() * 35),
          size: 2.3 + Math.random() * 2.5, life: 0.95, decay: 0.7,
          surfaceY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 28)
        });
      }
      if (!tu.boiledEggDone) {
        tu.boiledEggDone = true; LabAudio.playPop();
        helpers.showEasterBanner('Đun nóng ống nghiệm!', 'Nhiệt độ gần 78°C làm cồn sôi sục, đẩy nhanh tốc độ phản ứng với Natri!');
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
          helpers.showEasterBanner('Keng! Ống nghiệm đang khô!', 'Chưa có ethylic alcohol bên trong nên mẩu Natri chỉ nằm im dưới đáy ống.');
          helpers.unlockEasterEgg('dry_tube_clink');
        }
      } else if (tu.ml >= 1.2 && !tu.done) {
        tu.reacting = true;
        LabAudio.setFizz(true, tu.temp > 45);
        helpers.unlockDiscovery('b26_naReaction', 'Phản ứng giữa Natri và Ethylic alcohol');
        const boost = tu.temp > 45 ? 1.7 : 1.0;
        tu.solid.amount = Math.max(0, tu.solid.amount - dt * 0.028 * boost);
        const surfY = Math.max(tu.y - 90, tu.y + 84 - tu.ml * 28);
        if (Math.random() < Math.min(0.85, 0.52 * boost)) {
          helpers.spawn({
            type: 'bubble', x: tu.x + (Math.random() - 0.5) * 16, y: bottomY - 4,
            vx: (Math.random() - 0.5) * 9, vy: -(36 + Math.random() * 30) * Math.sqrt(boost),
            size: 2.0 + Math.random() * 2.6, life: 1.0, decay: 0.58, surfaceY: surfY
          });
        }
        if (tu.solid.amount <= 0.02) {
          tu.solid.amount = 0; tu.reacting = false; tu.done = true;
          LabAudio.setFizz(false);
          helpers.showToast('Mẩu Natri đã tan hết hoàn toàn trong ethylic alcohol!', 'check');
        }
      }
    } else {
      LabAudio.setFizz(false);
    }

    if (tu.reacting && ((sp.lit && helpers.hitCircle(tipX, tipY, tu.x, tu.y - 96, 46)) || (l.on && helpers.hitCircle(l.x - 4, l.y - 48, tu.x, tu.y - 96, 46)))) {
      if (tu.popFlash <= 0.05) {
        tu.popFlash = 1.0; LabAudio.playPop();
        for (let k = 0; k < 14; k++) {
          helpers.spawn({
            type: 'blueFlame', x: tu.x + (Math.random() - 0.5) * 18, y: tu.y - 98,
            vx: (Math.random() - 0.5) * 65, vy: -(45 + Math.random() * 65),
            size: 10 + Math.random() * 9, life: 0.85, decay: 1.4
          });
        }
        helpers.unlockDiscovery('b26_h2Pop', 'Tiếng "PỐP!" nhận biết khí H₂');
      }
    }

    const neckX = b.x + Math.sin(b.angle) * 78, neckY = b.y - Math.cos(b.angle) * 78;
    if (b.capOpen && helpers.canEaster() && (
      (l.on && helpers.hitCircle(l.x - 4, l.y - 48, neckX, neckY, 44)) ||
      (sp.lit && helpers.hitCircle(tipX, tipY, neckX, neckY, 44))
    )) {
      helpers.setEasterCooldown(2.4); b.flare = 1.0; helpers.shake(0.4); LabAudio.playPop();
      helpers.showEasterBanner('Chớp xanh miệng chai!', 'Hơi cồn khan bay ra từ miệng chai đang mở rất dễ bắt lửa!');
      helpers.unlockEasterEgg('alcohol_neck_flash');
    }

    if (j.lidOpen && helpers.canEaster() && (
      (l.on && helpers.hitCircle(l.x - 4, l.y - 48, j.x, j.y - 54, 48)) ||
      (sp.lit && helpers.hitCircle(tipX, tipY, j.x, j.y - 54, 48))
    )) {
      helpers.setEasterCooldown(2.6); j.flare = 1.0; helpers.shake(0.65); LabAudio.playBoom(0.8);
      for (let k = 0; k < 22; k++) {
        helpers.spawn({
          type: k % 3 === 0 ? 'smoke' : 'dangerFlame',
          x: j.x + (Math.random() - 0.5) * 26, y: j.y - 54,
          vx: (Math.random() - 0.5) * 75, vy: -(55 + Math.random() * 95),
          size: 10 + Math.random() * 12, life: 1.0, decay: 0.85 + Math.random() * 0.4
        });
      }
      helpers.showEasterBanner('Dầu hỏa bùng cháy!', 'Natri được bảo quản trong dầu hỏa dễ cháy — tuyệt đối tránh xa nguồn lửa khi mở lọ.');
      helpers.unlockEasterEgg('sodium_oil_flare');
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    if (expId === 'tn1') {
      const s = this.tn1;
      const bOpts = { labelMain: 'CỒN 96°', formula: 'C₂H₅OH', subNote: '100 mL', accent: '#0284c7' };
      drawPorcelainDish(ctx, s.dish, isDark);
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

    const s = this.tn2;
    const bOpts = { labelMain: 'CỒN KHAN', formula: 'C₂H₅OH', subNote: '99.9%', accent: '#0ea5e9' };
    drawAmberSodiumJar(ctx, s.jar);
    drawTestTubeInRack(ctx, s.tube, isDark, true);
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
