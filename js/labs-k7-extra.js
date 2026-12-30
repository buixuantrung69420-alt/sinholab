/* ==========================================================================
   AR LAB — KHTN 7 Thực hành Sinh–Hóa (docs/TONG_HOP_KHTN_6_9_KNTT.md)
   4 thí nghiệm với dụng cụ chuẩn draw-props.js & thao tác kéo–thả thực tế:
   - k7_b23 (tn1, tn2): Quang hợp tạo tinh bột (băng đen, đèn, bật lửa, đèn cồn, panh, lọ Iodine + pipette) & thải O₂ (bật lửa châm que đóm tàn đỏ)
   - k7_b28 (tn1, tn2): Kéo 2 hoa trắng vào cốc nước màu & kéo 2 túi nylon trùm lên 2 chậu cây
   ========================================================================== */

const LabK7Extra = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'k7_b23'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'k7_b23') {
      this.s.k7_b23_tn1 = {
        strip: { x: 165, y: 270, hx: 165, hy: 270, placed: false },
        deskLampOn: false,
        stripOn: false,
        lighter: { x: 130, y: 400, hx: 130, hy: 400, on: false, spark: 0 },
        spiritLamp: { x: 375, y: 396, on: false },
        bleachT: 0,
        bleached: false,
        forceps: { x: 535, y: 392, hx: 535, hy: 392, holdingLeaf: false },
        leafInDish: false,
        iodineBottle: { x: 845, y: 364, hx: 845, hy: 364, angle: 0, capOpen: false, capX: 845, capY: 282 },
        pipette: { x: 745, y: 356, hx: 745, hy: 356, fill: 0, squeezing: false, dropCooldown: 0 },
        iodine: false,
        mgDone: false,
        run: { strip: false, bleach: false, iodine: false }
      };
      this.s.k7_b23_tn2 = {
        lampOn: false,
        o2: 0,
        lighter: { x: 675, y: 392, hx: 675, hy: 392, on: false, spark: 0 },
        splint: { x: 825, y: 345, hx: 825, hy: 345, ember: false, flared: false },
        run: { o2: false, ember: false, flared: false }
      };
    }
    if (!only || only === 'k7_b28') {
      this.s.k7_b28_tn1 = {
        f1: { x: 205, y: 235, hx: 205, hy: 235, inCup: false },
        f2: { x: 795, y: 235, hx: 795, hy: 235, inCup: false },
        dyeProgress: 0,
        run: { in: false, dyed: false }
      };
      this.s.k7_b28_tn2 = {
        b1: { x: 185, y: 235, hx: 185, hy: 235, onPot: false },
        b2: { x: 815, y: 235, hx: 815, hy: 235, onPot: false },
        mist: 0,
        run: { bagged: false, done: false }
      };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    const r = d.run;
    if (lid === 'k7_b23' && expId === 'tn1') return [
      { label: 'Kéo băng giấy đen che 1 phần lá và bật đèn bàn chiếu sáng', done: r.strip },
      { label: 'Châm đèn cồn đun tẩy diệp lục & dùng panh gắp lá ra đĩa petri', done: r.bleach && d.leafInDish },
      { label: 'Mở nắp lọ Iodine, hút bằng ống nhỏ giọt và nhỏ lên lá → xanh tím', done: r.iodine }
    ];
    if (lid === 'k7_b23' && expId === 'tn2') return [
      { label: 'Bật đèn chiếu sáng 500 W và thu đầy bọt khí O₂ trong ống nghiệm', done: r.o2 },
      { label: 'Bật lửa châm que đóm tạo tàn đỏ', done: r.ember },
      { label: 'Đưa que đóm tàn đỏ lên miệng ống → bùng cháy sáng', done: r.flared }
    ];
    if (lid === 'k7_b28' && expId === 'tn1') return [
      { label: 'Kéo 2 cành hoa trắng cắm vào 2 cốc nước màu đỏ và xanh', done: r.in },
      { label: 'Quan sát cánh hoa nhuộm màu & bó mạch gỗ dẫn nước', done: r.dyed }
    ];
    if (lid === 'k7_b28' && expId === 'tn2') return [
      { label: 'Kéo 2 túi nylon trong suốt trùm lên cả 2 chậu cây', done: r.bagged },
      { label: 'Quan sát hơi nước đọng bên trong túi chậu B (còn nguyên lá)', done: r.done }
    ];
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    const r = d.run;
    if (lid === 'k7_b23' && expId === 'tn1') {
      if (!d.strip.placed) return { text: 'Kéo băng giấy đen đặt che lên giữa chiếc lá trên khay.', from: { x: d.strip.x, y: d.strip.y }, to: { x: 255, y: 205 } };
      if (!d.deskLampOn && !r.strip) return { text: 'Chạm đèn bàn chiếu sáng để lá quang hợp tổng hợp tinh bột.', from: { x: 255, y: 120 }, to: null };
      if (!d.spiritLamp.on && !r.bleach) {
        if (!d.lighter.on) return { text: 'Chạm bật lửa để bật ngọn lửa.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
        return { text: 'Kéo bật lửa lại bấc đèn cồn để đun cách thủy tẩy diệp lục.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.spiritLamp.x, y: d.spiritLamp.y - 40 } };
      }
      if (!r.bleach) return { text: 'Đang đun cách thủy tẩy diệp lục trong ống cồn 90°...', from: null, to: null };
      if (!d.leafInDish && !d.forceps.holdingLeaf) return { text: 'Kéo panh kẹp gắp lá đã tẩy diệp lục từ ống cồn.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: 375, y: 215 } };
      if (d.forceps.holdingLeaf && !d.leafInDish) return { text: 'Kéo panh đặt chiếc lá vào đĩa petri để thử tinh bột.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: 615, y: 392 } };
      if (!d.iodineBottle.capOpen && d.pipette.fill < 0.2) return { text: 'Chạm nắp lọ dung dịch Iodine để mở nắp.', from: { x: d.iodineBottle.capX, y: d.iodineBottle.capY }, to: null };
      if (d.pipette.fill < 0.2 && !r.iodine) return { text: 'Kéo ống nhỏ giọt nhúng vào lọ Iodine để hút dung dịch.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: d.iodineBottle.x, y: d.iodineBottle.y - 84 } };
      if (!r.iodine) return { text: 'Kéo ống nhỏ giọt đưa lên lá trong đĩa petri để nhỏ vài giọt Iodine.', from: { x: d.pipette.x, y: d.pipette.y }, to: { x: 615, y: 342 } };
      return { text: 'Hoàn thành! Phần lá nhận ánh sáng tạo tinh bột (hóa xanh tím với Iodine).', from: null, to: null };
    }
    if (lid === 'k7_b23' && expId === 'tn2') {
      if (!d.lampOn && !r.o2) return { text: 'Chạm bật đèn chiếu sáng 500 W để rong quang hợp sinh khí O₂.', from: { x: 205, y: 300 }, to: null };
      if (!r.o2) return { text: 'Đang thu bọt khí O₂ trong ống nghiệm ngược...', from: null, to: null };
      if (!r.ember) {
        if (!d.lighter.on) return { text: 'Chạm bật lửa để bật ngọn lửa châm que đóm.', from: { x: d.lighter.x, y: d.lighter.y - 12 }, to: null };
        return { text: 'Kéo bật lửa lại đầu que đóm để tạo que đóm còn tàn đỏ.', from: { x: d.lighter.x, y: d.lighter.y - 36 }, to: { x: d.splint.x - 56, y: d.splint.y } };
      }
      if (!r.flared) return { text: 'Kéo que đóm tàn đỏ lên miệng ống nghiệm để thử khí O₂.', from: { x: d.splint.x - 45, y: d.splint.y }, to: { x: 475, y: 175 } };
      return { text: 'Hoàn thành! Quang hợp ở thực vật giải phóng khí Oxygen (O₂).', from: null, to: null };
    }
    if (lid === 'k7_b28' && expId === 'tn1') {
      if (!d.f1.inCup) return { text: 'Kéo cành hoa trắng thứ nhất cắm vào cốc nước màu đỏ.', from: { x: d.f1.x, y: d.f1.y }, to: { x: 350, y: 270 } };
      if (!d.f2.inCup) return { text: 'Kéo cành hoa trắng thứ hai cắm vào cốc nước màu xanh.', from: { x: d.f2.x, y: d.f2.y }, to: { x: 650, y: 270 } };
      if (!r.dyed) return { text: 'Quan sát màu thấm dần lên cánh hoa và bó mạch gỗ...', from: null, to: null };
      return { text: 'Hoàn thành! Nước vận chuyển từ dưới lên qua bó mạch gỗ.', from: null, to: null };
    }
    if (lid === 'k7_b28' && expId === 'tn2') {
      if (!d.b1.onPot) return { text: 'Kéo túi nylon thứ nhất trùm lên chậu A (ngắt hết lá).', from: { x: d.b1.x, y: d.b1.y }, to: { x: 350, y: 248 } };
      if (!d.b2.onPot) return { text: 'Kéo túi nylon thứ hai trùm lên chậu B (còn nguyên lá).', from: { x: d.b2.x, y: d.b2.y }, to: { x: 650, y: 248 } };
      if (!r.done) return { text: 'Quan sát hơi nước đọng bên trong túi chậu B (có lá)...', from: null, to: null };
      return { text: 'Hoàn thành! Lá cây thực hiện quá trình thoát hơi nước.', from: null, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'k7_b23' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.strip.x, d.strip.y, 90 * pad, 90 * pad)) return { target: 'k7b23_strip', obj: d.strip };
      if (helpers.hitBox(p.x, p.y, 255, 120, 120 * pad, 70 * pad)) {
        d.deskLampOn = !d.deskLampOn; if (d.strip.placed && d.deskLampOn) d.run.strip = true; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (d.spiritLamp.on && helpers.hitBox(p.x, p.y, d.spiritLamp.x, d.spiritLamp.y, 92 * pad, 110 * pad)) {
        d.spiritLamp.on = false; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) return { target: 'k7b23_tn1_lighter', obj: d.lighter };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 130 * pad, 60 * pad)) return { target: 'k7b23_forceps', obj: d.forceps };
      if (helpers.hitBox(p.x, p.y, d.iodineBottle.capX, d.iodineBottle.capY, 50 * pad, 38 * pad)) {
        d.iodineBottle.capOpen = !d.iodineBottle.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 58 * pad, 165 * pad)) return { target: 'k7b23_pip', obj: d.pipette };
    } else if (lid === 'k7_b23' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 205, 300, 130 * pad, 80 * pad)) { d.lampOn = !d.lampOn; LabAudio.playGlassClick(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 70 * pad, 120 * pad)) return { target: 'k7b23_tn2_lighter', obj: d.lighter };
      if (helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 130 * pad, 58 * pad)) return { target: 'k7b23_splint', obj: d.splint };
    } else if (lid === 'k7_b28' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.f1.x, d.f1.y, 100 * pad, 150 * pad)) return { target: 'k7b28_f1', obj: d.f1 };
      if (helpers.hitBox(p.x, p.y, d.f2.x, d.f2.y, 100 * pad, 150 * pad)) return { target: 'k7b28_f2', obj: d.f2 };
    } else if (lid === 'k7_b28' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, d.b1.x, d.b1.y, 140 * pad, 160 * pad)) return { target: 'k7b28_b1', obj: d.b1 };
      if (helpers.hitBox(p.x, p.y, d.b2.x, d.b2.y, 140 * pad, 160 * pad)) return { target: 'k7b28_b2', obj: d.b2 };
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'k7b23_strip') {
      const d = this.s.k7_b23_tn1;
      d.strip.x = nx; d.strip.y = ny;
      d.strip.placed = Math.hypot(nx - 255, ny - 205) < 62;
    }
    else if (target === 'k7b23_tn1_lighter') { const d = this.s.k7_b23_tn1; d.lighter.x = nx; d.lighter.y = ny; }
    else if (target === 'k7b23_forceps') {
      const d = this.s.k7_b23_tn1;
      d.forceps.x = nx; d.forceps.y = ny;
      if (d.bleached && !d.forceps.holdingLeaf && !d.leafInDish && Math.hypot((nx - 50) - 375, ny - 215) < 64) {
        d.forceps.holdingLeaf = true; LabAudio.playGlassClick();
      }
    }
    else if (target === 'k7b23_pip') { const d = this.s.k7_b23_tn1; d.pipette.x = nx; d.pipette.y = ny; }
    else if (target === 'k7b23_tn2_lighter') { const d = this.s.k7_b23_tn2; d.lighter.x = nx; d.lighter.y = ny; }
    else if (target === 'k7b23_splint') { this.s.k7_b23_tn2.splint.x = nx; this.s.k7_b23_tn2.splint.y = ny; }
    else if (target === 'k7b28_f1') {
      const f1 = this.s.k7_b28_tn1.f1;
      f1.x = nx; f1.y = ny;
      if (Math.hypot(nx - 350, ny - 270) > 85) f1.inCup = false;
    }
    else if (target === 'k7b28_f2') {
      const f2 = this.s.k7_b28_tn1.f2;
      f2.x = nx; f2.y = ny;
      if (Math.hypot(nx - 650, ny - 270) > 85) f2.inCup = false;
    }
    else if (target === 'k7b28_b1') {
      const b1 = this.s.k7_b28_tn2.b1;
      b1.x = nx; b1.y = ny;
      if (Math.hypot(nx - 350, ny - 248) > 95) b1.onPot = false;
    }
    else if (target === 'k7b28_b2') {
      const b2 = this.s.k7_b28_tn2.b2;
      b2.x = nx; b2.y = ny;
      if (Math.hypot(nx - 650, ny - 248) > 95) b2.onPot = false;
    }
  },

  onPointerUp(target, moved) {
    if (target === 'k7b23_tn1_lighter' && !moved) {
      const d = this.s.k7_b23_tn1;
      d.lighter.on = !d.lighter.on;
      if (d.lighter.on) { d.lighter.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'k7b23_tn2_lighter' && !moved) {
      const d = this.s.k7_b23_tn2;
      d.lighter.on = !d.lighter.on;
      if (d.lighter.on) { d.lighter.spark = 1; LabAudio.playLighter(); } else LabAudio.playGlassClick();
    } else if (target === 'k7b23_forceps') {
      const d = this.s.k7_b23_tn1;
      if (d.forceps.holdingLeaf && Math.hypot((d.forceps.x - 50) - 615, d.forceps.y - 392) < 76) {
        d.forceps.holdingLeaf = false; d.leafInDish = true; LabAudio.playDrop();
      }
    }
  },

  onHover(expId, p, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'k7_b23' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.strip.x, d.strip.y, 84, 84)) return { text: 'Băng giấy đen (Kéo che lên lá)', x: d.strip.x, y: d.strip.y - 48, grab: true };
      if (helpers.hitBox(p.x, p.y, 255, 120, 114, 64)) return { text: d.deskLampOn ? 'Tắt đèn chiếu sáng' : 'Chạm bật đèn chiếu sáng', x: 255, y: 80, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm đèn cồn)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 124, 54)) return { text: d.forceps.holdingLeaf ? 'Panh kẹp lá (Đặt vào đĩa petri)' : 'Panh kẹp lá sang đĩa petri', x: d.forceps.x, y: d.forceps.y - 36, grab: true };
      if (helpers.hitBox(p.x, p.y, d.iodineBottle.capX, d.iodineBottle.capY, 44, 34)) return { text: d.iodineBottle.capOpen ? 'Nắp lọ Iodine (Chạm đậy)' : 'Nắp lọ Iodine (Chạm mở)', x: d.iodineBottle.capX, y: d.iodineBottle.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 54, 155)) return { text: 'Ống nhỏ giọt Iodine', x: d.pipette.x, y: d.pipette.y - 82, grab: true };
    } else if (lid === 'k7_b23' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 205, 300, 124, 74)) return { text: d.lampOn ? 'Đèn 500 W đang bật' : 'Chạm bật đèn 500 W', x: 205, y: 248, grab: true };
      if (helpers.hitBox(p.x, p.y, d.lighter.x, d.lighter.y - 16, 66, 114)) return { text: d.lighter.on ? 'Bật lửa đang cháy (Kéo châm que đóm)' : 'Bật lửa (Chạm bật lửa)', x: d.lighter.x, y: d.lighter.y - 74, grab: true };
      if (helpers.hitBox(p.x, p.y, d.splint.x, d.splint.y, 124, 52)) return { text: d.splint.ember ? 'Que đóm tàn đỏ (Kéo lên ống O₂)' : 'Que đóm gỗ (Châm lửa trước)', x: d.splint.x, y: d.splint.y - 36, grab: true };
    } else if (lid === 'k7_b28' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.f1.x, d.f1.y, 96, 144)) return { text: d.f1.inCup ? 'Cành hoa 1 (Kéo nhấc khỏi cốc)' : 'Cành hoa trắng 1 (Kéo cắm vào cốc đỏ)', x: d.f1.x, y: d.f1.y - 68, grab: true };
      if (helpers.hitBox(p.x, p.y, d.f2.x, d.f2.y, 96, 144)) return { text: d.f2.inCup ? 'Cành hoa 2 (Kéo nhấc khỏi cốc)' : 'Cành hoa trắng 2 (Kéo cắm vào cốc xanh)', x: d.f2.x, y: d.f2.y - 68, grab: true };
    } else if (lid === 'k7_b28' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, d.b1.x, d.b1.y, 136, 154)) return { text: d.b1.onPot ? 'Túi nylon 1 (Kéo nhấc ra)' : 'Túi nylon 1 (Kéo trùm chậu A)', x: d.b1.x, y: d.b1.y - 78, grab: true };
      if (helpers.hitBox(p.x, p.y, d.b2.x, d.b2.y, 136, 154)) return { text: d.b2.onPot ? 'Túi nylon 2 (Kéo nhấc ra)' : 'Túi nylon 2 (Kéo trùm chậu B)', x: d.b2.x, y: d.b2.y - 78, grab: true };
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'k7_b23' && expId === 'tn1') {
      if (!d.strip.placed) { d.strip.x = damp(d.strip.x, 255, 4.8, dt); d.strip.y = damp(d.strip.y, 205, 4.8, dt); return; }
      if (!d.deskLampOn) { d.deskLampOn = true; d.run.strip = true; LabAudio.playGlassClick(); return; }
      if (!d.spiritLamp.on && !d.run.bleach) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
        d.lighter.x = damp(d.lighter.x, d.spiritLamp.x + 4, 4.6, dt); d.lighter.y = damp(d.lighter.y, d.spiritLamp.y - 4, 4.6, dt); return;
      }
      d.lighter.on = false;
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      if (!d.run.bleach) return;
      if (!d.leafInDish && !d.forceps.holdingLeaf) {
        d.forceps.x = damp(d.forceps.x, 425, 4.6, dt); d.forceps.y = damp(d.forceps.y, 215, 4.6, dt);
        if (Math.hypot((d.forceps.x - 50) - 375, d.forceps.y - 215) < 28) { d.forceps.holdingLeaf = true; LabAudio.playGlassClick(); }
        return;
      }
      if (!d.leafInDish) {
        d.forceps.x = damp(d.forceps.x, 665, 4.6, dt); d.forceps.y = damp(d.forceps.y, 392, 4.6, dt);
        if (Math.hypot((d.forceps.x - 50) - 615, d.forceps.y - 392) < 28) { d.forceps.holdingLeaf = false; d.leafInDish = true; LabAudio.playDrop(); }
        return;
      }
      d.forceps.x = damp(d.forceps.x, d.forceps.hx, 5.5, dt); d.forceps.y = damp(d.forceps.y, d.forceps.hy, 5.5, dt);
      if (!d.iodineBottle.capOpen) { d.iodineBottle.capOpen = true; LabAudio.playGlassClick(); return; }
      if (d.pipette.fill < 0.7 && !d.run.iodine) {
        d.pipette.x = damp(d.pipette.x, d.iodineBottle.x, 4.6, dt); d.pipette.y = damp(d.pipette.y, d.iodineBottle.y - 102, 4.6, dt); return;
      }
      if (!d.run.iodine) {
        d.pipette.x = damp(d.pipette.x, 615, 4.6, dt); d.pipette.y = damp(d.pipette.y, 326, 4.6, dt);
      }
    } else if (lid === 'k7_b23' && expId === 'tn2') {
      if (!d.lampOn) { d.lampOn = true; return; }
      if (!d.run.o2) return;
      if (!d.splint.ember) {
        if (!d.lighter.on) { d.lighter.on = true; d.lighter.spark = 1; LabAudio.playLighter(); return; }
        d.lighter.x = damp(d.lighter.x, d.splint.x - 52, 4.6, dt); d.lighter.y = damp(d.lighter.y, d.splint.y + 40, 4.6, dt); return;
      }
      d.lighter.on = false;
      d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      if (!d.run.flared) { d.splint.x = damp(d.splint.x, 525, 4.5, dt); d.splint.y = damp(d.splint.y, 175, 4.5, dt); }
    } else if (lid === 'k7_b28' && expId === 'tn1') {
      if (!d.f1.inCup) { d.f1.x = damp(d.f1.x, 350, 4.6, dt); d.f1.y = damp(d.f1.y, 270, 4.6, dt); return; }
      if (!d.f2.inCup) { d.f2.x = damp(d.f2.x, 650, 4.6, dt); d.f2.y = damp(d.f2.y, 270, 4.6, dt); }
    } else if (lid === 'k7_b28' && expId === 'tn2') {
      if (!d.b1.onPot) { d.b1.x = damp(d.b1.x, 350, 4.6, dt); d.b1.y = damp(d.b1.y, 248, 4.6, dt); return; }
      if (!d.b2.onPot) { d.b2.x = damp(d.b2.x, 650, 4.6, dt); d.b2.y = damp(d.b2.y, 248, 4.6, dt); }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'k7_b23' && expId === 'tn1') {
      d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (dragTarget !== 'k7b23_strip' && !autoActive) {
        if (!d.strip.placed && Math.hypot(d.strip.x - 255, d.strip.y - 205) < 62) {
          d.strip.placed = true; d.stripOn = true; LabAudio.playGlassClick();
        }
        if (d.strip.placed) { d.strip.x = damp(d.strip.x, 255, 6.5, dt); d.strip.y = damp(d.strip.y, 205, 6.5, dt); }
        else { d.strip.x = damp(d.strip.x, d.strip.hx, 5.5, dt); d.strip.y = damp(d.strip.y, d.strip.hy, 5.5, dt); }
      }
      if (d.lighter.on && !d.spiritLamp.on && Math.hypot(d.lighter.x - 4 - d.spiritLamp.x, (d.lighter.y - 52) - (d.spiritLamp.y - 42)) < 56) {
        d.spiritLamp.on = true; LabAudio.playIgnite();
      }
      if (dragTarget !== 'k7b23_tn1_lighter' && !autoActive) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      LabAudio.setFlame(d.spiritLamp.on, false);
      if (d.spiritLamp.on && !d.bleached) {
        d.bleachT = Math.min(1, d.bleachT + dt * 0.65);
        if (Math.random() < 0.45) helpers.spawnParticle(375 + (Math.random() - 0.5) * 45, 285, 'bubble');
        if (d.bleachT >= 0.98) {
          d.bleached = true; d.run.bleach = true; d.spiritLamp.on = false;
          helpers.showToast('Đã tẩy hết diệp lục! Dùng panh gắp lá đặt vào đĩa petri.', 'info');
        }
      }
      if (dragTarget !== 'k7b23_forceps' && !autoActive) {
        d.forceps.x = damp(d.forceps.x, d.forceps.hx, 5.5, dt); d.forceps.y = damp(d.forceps.y, d.forceps.hy, 5.5, dt);
      }
      if (d.iodineBottle.capOpen) {
        d.iodineBottle.capX = damp(d.iodineBottle.capX, d.iodineBottle.hx + 52, 8, dt);
        d.iodineBottle.capY = damp(d.iodineBottle.capY, 412, 8, dt);
      } else {
        d.iodineBottle.capX = d.iodineBottle.x; d.iodineBottle.capY = d.iodineBottle.y - 82;
      }
      const pip = d.pipette;
      pip.dropCooldown = Math.max(0, pip.dropCooldown - dt);
      pip.squeezing = false;
      if (d.iodineBottle.capOpen && helpers.hitBox(pip.x, pip.y + 66, d.iodineBottle.x, d.iodineBottle.y - 46, 52, 86)) {
        if (pip.fill < 1.0) {
          pip.fill = Math.min(1.0, pip.fill + dt * 1.25);
          pip.squeezing = true;
          if (pip.fill >= 0.96) LabAudio.playDrop();
        }
      }
      if (d.leafInDish && pip.fill > 0.1 && Math.hypot(pip.x - 615, (pip.y + 66) - 392) < 76) {
        if (!autoActive && helpers.minigameEnabled && dragTarget === 'k7b23_pip' && !LabMinigame.active && !d.mgDone) {
          helpers.cancelDrag();
          pip.x = pip.hx; pip.y = pip.hy;
          LabMinigame.open({
            mode: 'dropper_topdown',
            title: 'Nhỏ dung dịch Iodine lên lá đã tẩy diệp lục',
            subtitle: 'Góc nhìn cận cảnh · Canh đúng vùng xanh lá để nhỏ Iodine thử tinh bột',
            actionLabel: 'NHỎ IODINE',
            hitText: 'Phần lá lộ sáng bắt đầu hóa xanh tím!',
            needed: 2,
            speed: 0.90,
            zoneWidth: 0.30,
            dropColor: 'rgba(180,83,9,0.9)',
            onHit: () => {
              pip.fill = Math.max(0, pip.fill - 0.35);
              LabAudio.playDrop();
            },
            onComplete: () => {
              d.mgDone = true;
              d.iodine = true; d.run.iodine = true;
              helpers.unlock('k7_b23_tn1', 'Phần lá được chiếu sáng hóa xanh tím → Quang hợp tạo tinh bột!');
            },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        pip.squeezing = true;
        if (pip.dropCooldown <= 0) {
          pip.dropCooldown = 0.28;
          pip.fill = Math.max(0, pip.fill - 0.25);
          LabAudio.playDrop();
          helpers.spawn({ type: 'drop', x: pip.x, y: pip.y + 68, vx: 0, vy: 110, size: 2.8, color: 'rgba(180,83,9,0.9)', life: 0.5, decay: 1.5, targetY: 392 });
          if (!d.iodine) {
            d.iodine = true; d.run.iodine = true;
            helpers.unlock('k7_b23_tn1', 'Phần lá được chiếu sáng hóa xanh tím → Quang hợp tạo tinh bột!');
          }
        }
      } else if (dragTarget !== 'k7b23_pip' && !autoActive) {
        pip.x = damp(pip.x, pip.hx, 5.5, dt); pip.y = damp(pip.y, pip.hy, 5.5, dt);
      }
    } else if (lid === 'k7_b23' && expId === 'tn2') {
      d.lighter.spark = Math.max(0, d.lighter.spark - dt * 3);
      if (d.lampOn) {
        d.o2 = Math.min(1, d.o2 + dt * 0.36);
        if (Math.random() < 0.45) helpers.spawnParticle(475 + (Math.random() - 0.5) * 18, 300, 'bubble');
        if (d.o2 >= 0.85 && !d.run.o2) { d.run.o2 = true; helpers.showToast('Đã thu đầy khí O₂! Bật lửa châm que đóm tạo tàn đỏ.', 'info'); }
      }
      if (d.lighter.on && !d.splint.ember && Math.hypot(d.lighter.x - 4 - (d.splint.x - 62), (d.lighter.y - 52) - d.splint.y) < 58) {
        d.splint.ember = true; d.run.ember = true; LabAudio.playIgnite();
      }
      if (dragTarget !== 'k7b23_tn2_lighter' && !autoActive) {
        d.lighter.x = damp(d.lighter.x, d.lighter.hx, 5.5, dt); d.lighter.y = damp(d.lighter.y, d.lighter.hy, 5.5, dt);
      }
      const nearO2Mouth = d.o2 >= 0.85 && d.splint.ember && Math.hypot(d.splint.x - 525, d.splint.y - 175) < 90;
      if (nearO2Mouth) {
        if (!d.splint.flared) {
          d.splint.flared = true; LabAudio.playIgnite();
        }
        if (!d.run.flared) {
          d.run.flared = true;
          helpers.unlock('k7_b23_tn2', 'Que đóm bùng cháy! Quang hợp giải phóng khí Oxygen (O₂).');
        }
      } else {
        d.splint.flared = false;
        if (dragTarget !== 'k7b23_splint' && !autoActive) {
          d.splint.x = damp(d.splint.x, d.splint.hx, 5.5, dt); d.splint.y = damp(d.splint.y, d.splint.hy, 5.5, dt);
        }
      }
    } else if (lid === 'k7_b28' && expId === 'tn1') {
      if (dragTarget !== 'k7b28_f1' && !autoActive) {
        if (Math.hypot(d.f1.x - 350, d.f1.y - 270) < 76) {
          if (!d.f1.inCup) LabAudio.playDrop();
          d.f1.inCup = true; d.f1.x = damp(d.f1.x, 350, 7, dt); d.f1.y = damp(d.f1.y, 260, 7, dt);
        } else {
          d.f1.inCup = false; d.f1.x = damp(d.f1.x, d.f1.hx, 5.5, dt); d.f1.y = damp(d.f1.y, d.f1.hy, 5.5, dt);
        }
      }
      if (dragTarget !== 'k7b28_f2' && !autoActive) {
        if (Math.hypot(d.f2.x - 650, d.f2.y - 270) < 76) {
          if (!d.f2.inCup) LabAudio.playDrop();
          d.f2.inCup = true; d.f2.x = damp(d.f2.x, 650, 7, dt); d.f2.y = damp(d.f2.y, 260, 7, dt);
        } else {
          d.f2.inCup = false; d.f2.x = damp(d.f2.x, d.f2.hx, 5.5, dt); d.f2.y = damp(d.f2.y, d.f2.hy, 5.5, dt);
        }
      }
      if (d.f1.inCup && d.f2.inCup) {
        d.run.in = true;
        d.dyeProgress = Math.min(1, d.dyeProgress + dt * 0.34);
        if (d.dyeProgress >= 0.95 && !d.run.dyed) {
          d.run.dyed = true;
          helpers.unlock('k7_b28_tn1', 'Cánh hoa đổi màu và bó mạch gỗ nhuộm màu rõ nét!');
        }
      }
    } else if (lid === 'k7_b28' && expId === 'tn2') {
      if (dragTarget !== 'k7b28_b1' && !autoActive) {
        if (Math.hypot(d.b1.x - 350, d.b1.y - 248) < 88) {
          if (!d.b1.onPot) LabAudio.playGlassClick();
          d.b1.onPot = true; d.b1.x = damp(d.b1.x, 350, 7, dt); d.b1.y = damp(d.b1.y, 248, 7, dt);
        } else {
          d.b1.onPot = false; d.b1.x = damp(d.b1.x, d.b1.hx, 5.5, dt); d.b1.y = damp(d.b1.y, d.b1.hy, 5.5, dt);
        }
      }
      if (dragTarget !== 'k7b28_b2' && !autoActive) {
        if (Math.hypot(d.b2.x - 650, d.b2.y - 248) < 88) {
          if (!d.b2.onPot) LabAudio.playGlassClick();
          d.b2.onPot = true; d.b2.x = damp(d.b2.x, 650, 7, dt); d.b2.y = damp(d.b2.y, 248, 7, dt);
        } else {
          d.b2.onPot = false; d.b2.x = damp(d.b2.x, d.b2.hx, 5.5, dt); d.b2.y = damp(d.b2.y, d.b2.hy, 5.5, dt);
        }
      }
      if (d.b1.onPot && d.b2.onPot) {
        d.run.bagged = true;
        d.mist = Math.min(1, d.mist + dt * 0.38);
        if (d.mist >= 0.95 && !d.run.done) {
          d.run.done = true;
          helpers.unlock('k7_b28_tn2', 'Chậu B (còn lá) đọng hơi nước bên trong túi nylon!');
        }
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'k7_b23' && expId === 'tn1') {
      // Desk lamp + specimen tray with leaf
      ctx.save();
      ctx.fillStyle = d.deskLampOn ? '#facc15' : '#334155';
      roundRect(ctx, 200, 96, 110, 44, 12, true, false);
      ctx.fillStyle = d.deskLampOn ? '#0f172a' : '#f8fafc'; ctx.font = `700 11.5px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.deskLampOn ? 'Đèn bàn: BẬT' : 'Bật đèn bàn', 255, 122);
      if (d.deskLampOn) {
        ctx.fillStyle = 'rgba(254,240,138,0.22)';
        ctx.beginPath(); ctx.moveTo(215, 140); ctx.lineTo(295, 140); ctx.lineTo(325, 225); ctx.lineTo(185, 225); ctx.closePath(); ctx.fill();
      }
      // Leaf on tray (before moved into bath)
      ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
      roundRect(ctx, 185, 172, 140, 68, 10, true, true);
      if (!d.bleached && !d.leafInDish) {
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.ellipse(255, 205, 52, 22, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      // Draggable black paper strip
      if (dragTarget === 'k7b23_strip') drawActiveHalo(ctx, d.strip.x, d.strip.y, 44);
      ctx.save();
      ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
      roundRect(ctx, d.strip.x - 16, d.strip.y - 28, 32, 56, 4, true, true);
      ctx.restore();

      // Tripod + Spirit lamp + Water bath beaker + Alcohol tube
      drawTripodGauze(ctx, 375, 326, 128, 98, isDark);
      drawSpiritLamp(ctx, d.spiritLamp, isDark, nowMs);
      drawGlassBeaker(ctx, { x: 375, y: 262, w: 102, h: 118, ml: 150, maxMl: 250, steam: d.spiritLamp.on, nowMs }, isDark);
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.68)' : '#475569'; ctx.lineWidth = 2;
      roundRect(ctx, 355, 175, 40, 120, [4, 4, 18, 18], false, true);
      ctx.fillStyle = d.bleached ? 'rgba(134,239,172,0.55)' : 'rgba(226,232,240,0.35)';
      roundRect(ctx, 357, 215, 36, 78, [2, 2, 16, 16], true, false);
      ctx.restore();

      // Petri dish for iodine staining
      ctx.save();
      drawContactShadow(ctx, 615, 412, 68, 10, false);
      ctx.fillStyle = isDark ? 'rgba(226,232,240,0.12)' : 'rgba(255,255,255,0.8)';
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.5)' : '#64748b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(615, 392, 68, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (d.leafInDish) {
        ctx.fillStyle = d.iodine ? '#312e81' : '#fef3c7';
        ctx.beginPath(); ctx.ellipse(615, 392, 52, 18, 0, 0, Math.PI * 2); ctx.fill();
        if (d.iodine) {
          ctx.fillStyle = '#eab308'; ctx.fillRect(601, 374, 28, 36);
        }
      }
      ctx.restore();
      drawReadoutPill(ctx, 615, 446, d.iodine ? 'Phần lộ sáng hóa xanh tím!' : 'Đĩa petri thử Iodine', d.iodine ? 'success' : 'normal', isDark, 170);

      // Lighter, Forceps, Iodine bottle & Pipette
      if (dragTarget === 'k7b23_tn1_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 42);
      drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 0.95, 0, 0, nowMs);
      if (dragTarget === 'k7b23_forceps') drawActiveHalo(ctx, d.forceps.x, d.forceps.y, 44);
      drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, null);
      if (d.forceps.holdingLeaf) {
        ctx.save(); ctx.fillStyle = '#fef3c7';
        ctx.beginPath(); ctx.ellipse(d.forceps.x - 55, d.forceps.y, 18, 8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      drawReagentBottle(ctx, d.iodineBottle, { labelMain: 'IODINE', formula: 'I₂ / KI', subNote: 'Thuốc thử', accent: '#b45309', amber: true, scale: 0.92, capColor1: '#78350f', capColor2: '#f59e0b', capColor3: '#451a03' }, isDark);
      if (dragTarget === 'k7b23_pip') drawActiveHalo(ctx, d.pipette.x, d.pipette.y, 42);
      drawPipette(ctx, { ...d.pipette, liquidColor: 'rgba(180,83,9,0.85)' }, isDark);
    } else if (lid === 'k7_b23' && expId === 'tn2') {
      ctx.save();
      ctx.fillStyle = d.lampOn ? '#facc15' : '#334155'; roundRect(ctx, 145, 266, 120, 68, 16, true, false);
      ctx.fillStyle = d.lampOn ? '#0f172a' : '#f8fafc'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.lampOn ? 'Đèn 500W: BẬT' : 'Bật đèn 500W', 205, 305);
      ctx.restore();

      drawGlassBeaker(ctx, { x: 475, y: 318, w: 204, h: 178, ml: 185, maxMl: 250, liquidColor: 'rgba(125,211,252,0.42)', liquidDeep: 'rgba(56,189,248,0.32)' }, isDark);
      ctx.save();
      // Funnel + aquatic plant + inverted test tube
      ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 4;
      for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(475 + i * 16, 396); ctx.quadraticCurveTo(475 + i * 22, 345, 475 + i * 10, 308); ctx.stroke(); }
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.58)' : '#475569'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(420, 392); ctx.lineTo(465, 295); ctx.moveTo(530, 392); ctx.lineTo(485, 295); ctx.stroke();
      roundRect(ctx, 453, 145, 44, 150, [18, 18, 2, 2], false, true);
      if (d.o2 > 0) { ctx.fillStyle = 'rgba(254,249,195,0.68)'; ctx.fillRect(455, 147, 40, d.o2 * 70); }
      ctx.restore();

      if (dragTarget === 'k7b23_tn2_lighter') drawActiveHalo(ctx, d.lighter.x, d.lighter.y, 42);
      drawUtilityLighter(ctx, d.lighter.x, d.lighter.y, d.lighter.on, d.lighter.spark, 1.0, 0, 0, nowMs);
      if (dragTarget === 'k7b23_splint') drawActiveHalo(ctx, d.splint.x, d.splint.y, 46);
      drawWoodenSplint(ctx, d.splint.x, d.splint.y, d.splint.flared, 130, 1, false, nowMs);
      if (d.splint.ember && !d.splint.flared) {
        ctx.save();
        ctx.fillStyle = 'rgba(239,68,68,0.92)';
        ctx.beginPath(); ctx.arc(d.splint.x - 65, d.splint.y, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(d.splint.x - 65, d.splint.y, 2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      if (d.splint.x > 640) {
        drawReadoutPill(ctx, d.splint.x, 446, d.splint.flared ? 'Bùng cháy (Khí O₂)!' : (d.splint.ember ? 'Que đóm tàn đỏ' : 'Que đóm (Châm lửa trước)'), d.splint.flared ? 'hot' : 'normal', isDark, 165);
      }
    } else if (lid === 'k7_b28' && expId === 'tn1') {
      const cups = [
        { x: 350, c: 'rgba(244,63,94,0.68)', d: 'rgba(225,29,72,0.58)', r: 244, g: 63, b: 94, fl: d.f1, lbl: 'Nước đỏ', t: 'k7b28_f1' },
        { x: 650, c: 'rgba(56,189,248,0.68)', d: 'rgba(14,165,233,0.58)', r: 56, g: 189, b: 248, fl: d.f2, lbl: 'Nước xanh', t: 'k7b28_f2' }
      ];
      cups.forEach(cu => {
        drawGlassBeaker(ctx, { x: cu.x, y: 342, w: 96, h: 112, ml: 150, maxMl: 250, liquidColor: cu.c, liquidDeep: cu.d, label: cu.lbl }, isDark);
        const fx = cu.fl.x, fy = cu.fl.y;
        if (dragTarget === cu.t) drawActiveHalo(ctx, fx, fy, 50);
        ctx.save();
        ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(fx, fy + 85); ctx.lineTo(fx, fy - 20); ctx.stroke();
        const col = (cu.fl.inCup && d.dyeProgress > 0.05) ? `rgba(${cu.r},${cu.g},${cu.b},${0.25 + d.dyeProgress * 0.72})` : '#f8fafc';
        ctx.fillStyle = col;
        ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.55)' : 'rgba(100,116,139,0.45)';
        ctx.lineWidth = 1.2;
        for (let a = 0; a < 6; a++) {
          const ang = (a / 6) * Math.PI * 2;
          ctx.beginPath(); ctx.arc(fx + Math.cos(ang) * 20, fy - 20 + Math.sin(ang) * 20, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(fx, fy - 20, 10, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });
      drawReadoutPill(ctx, 500, 456, d.run.dyed ? 'Cánh hoa nhuộm màu · Bó mạch gỗ dẫn nước!' : 'Kéo 2 cành hoa trắng cắm vào 2 cốc nước màu', d.run.dyed ? 'success' : 'normal', isDark, 290);
    } else if (lid === 'k7_b28' && expId === 'tn2') {
      const pots = [
        { cx: 350, leafy: false, bag: d.b1, t: 'k7b28_b1', lbl: 'Chậu A (ngắt hết lá)' },
        { cx: 650, leafy: true, bag: d.b2, t: 'k7b28_b2', lbl: 'Chậu B (còn nguyên lá)' }
      ];
      pots.forEach(pt => {
        ctx.save();
        drawContactShadow(ctx, pt.cx, 398, 42, 8, false);
        ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.moveTo(pt.cx - 48, 325); ctx.lineTo(pt.cx + 48, 325); ctx.lineTo(pt.cx + 34, 394); ctx.lineTo(pt.cx - 34, 394); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#15803d'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(pt.cx, 325); ctx.lineTo(pt.cx, 235); ctx.stroke();
        if (pt.leafy) {
          ctx.fillStyle = '#22c55e';
          [[-32, 265], [32, 265], [-24, 225], [24, 225], [0, 200]].forEach(([dx, y]) => {
            ctx.beginPath(); ctx.ellipse(pt.cx + dx, y, 22, 11, dx < 0 ? -0.4 : 0.4, 0, Math.PI * 2); ctx.fill();
          });
        }
        ctx.fillStyle = txt; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(pt.lbl, pt.cx, 138);
        ctx.restore();

        // Draggable plastic bag
        if (dragTarget === pt.t) drawActiveHalo(ctx, pt.bag.x, pt.bag.y, 70);
        ctx.save();
        ctx.fillStyle = (pt.leafy && pt.bag.onPot) ? `rgba(186,230,253,${0.22 + d.mist * 0.46})` : 'rgba(226,232,240,0.22)';
        ctx.strokeStyle = 'rgba(148,163,184,0.75)'; ctx.lineWidth = 2;
        roundRect(ctx, pt.bag.x - 68, pt.bag.y - 82, 136, 160, [44, 44, 8, 8], true, true);
        if (pt.leafy && pt.bag.onPot && d.mist > 0.2) {
          ctx.fillStyle = `rgba(186,230,253,${d.mist * 0.85})`;
          for (let i = 0; i < 12; i++) {
            ctx.beginPath(); ctx.arc(pt.bag.x - 42 + (i * 19) % 84, pt.bag.y - 45 + (i * 23) % 90, 2.8, 0, Math.PI * 2); ctx.fill();
          }
        }
        if (!pt.bag.onPot) {
          ctx.fillStyle = txt; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center';
          ctx.fillText('Túi nylon', pt.bag.x, pt.bag.y + 4);
        }
        ctx.restore();
      });
      drawReadoutPill(ctx, 500, 456, d.run.done ? 'Chậu B (còn lá) đọng hơi nước bên trong túi!' : 'Kéo 2 túi nylon trùm lên 2 chậu cây', d.run.done ? 'success' : 'normal', isDark, 285);
    }
  }
};
