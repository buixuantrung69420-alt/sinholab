/* ==========================================================================
   SinHoLab v2.2 — Bài 29: Carbohydrate. Glucose & Saccharose (SGK tr.132)
   - t1: Phản ứng tráng bạc của Glucose (AgNO₃ 1% + NH₃ 5% + Glucose 10%, 70–80 °C)
         + Quy tắc giữ tĩnh ống nghiệm khi tráng gương
   - t2: Thí nghiệm đối chứng phân biệt Glucose và Saccharose trong cùng điều kiện
   ========================================================================== */

const LabBai29 = {
  s: {},

  init(expId) {
    if (!expId || expId === 't1') {
      this.s.t1 = {
        agno3: { x: 142, y: 362, hx: 142, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 142, capY: 288 },
        nh3: { x: 276, y: 362, hx: 276, hy: 362, angle: 0, capOpen: false, capX: 276, capY: 288, dropCooldown: 0 },
        glucose: { x: 410, y: 362, hx: 410, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 410, capY: 288 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        tube: {
          x: 590, y: 342, hx: 590, hy: 342,
          ml: 0, targetMl: 1.0, targetTag: '1 mL', agno3Ml: 0, nh3Drops: 0, glucoseMl: 0,
          cloudiness: 0, targetCloud: 0, tollensReady: false,
          inBath: false, bathTime: 0, silverMirror: 0, done: false, shakeWarned: false, disturbedMidBath: false,
          pxPerMl: 34
        },
        beaker: { x: 822, y: 378, temp: 76 },
        mgDone: false,
        run: { agno3: false, tollens: false, glucose: false, silver: false }
      };
    }
    if (!expId || expId === 't2') {
      this.s.t2 = {
        glucose: { x: 155, y: 362, hx: 155, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 155, capY: 288 },
        saccharose: { x: 292, y: 362, hx: 292, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 292, capY: 288 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        tube1: {
          x: 470, y: 342, hx: 470, hy: 342,
          ml: 1.5, targetMl: 2.5, targetTag: '+1 mL', addedMl: 0, inBath: false, silverMirror: 0, pxPerMl: 32,
          tagText: '1 · GLU', tagColor: '#059669'
        },
        tube2: {
          x: 640, y: 342, hx: 640, hy: 342,
          ml: 1.5, targetMl: 2.5, targetTag: '+1 mL', addedMl: 0, inBath: false, silverMirror: 0, pxPerMl: 32,
          tagText: '2 · SAC', tagColor: '#7c3aed'
        },
        beaker: { x: 830, y: 378, temp: 76 },
        bathTime: 0,
        done: false,
        mgDone: false,
        run: { gluAdded: false, sacAdded: false, bothInBath: false, compared: false }
      };
    }
  },

  getChecklist(expId) {
    if (expId === 't2') {
      const r = this.s.t2.run;
      return [
        { label: 'Rót ~1 mL Glucose 10% vào Ống 1 (chứa sẵn AgNO₃/NH₃)', done: !!r.gluAdded },
        { label: 'Rót ~1 mL Saccharose 10% vào Ống 2 (chứa sẵn AgNO₃/NH₃)', done: !!r.sacAdded },
        { label: 'Đặt đồng thời cả 2 ống vào cốc nước nóng (70–80 °C)', done: !!r.bothInBath },
        { label: 'Đối chứng: Ống 1 tráng bạc sáng bóng, Ống 2 không phản ứng', done: !!r.compared }
      ];
    }
    const r = this.s.t1.run;
    return [
      { label: 'Mở nắp & rót ~1 mL dung dịch AgNO₃ 1% vào ống nghiệm', done: !!r.agno3 },
      { label: 'Nhỏ từ từ NH₃ 5% đến khi kết tủa vừa tan hết (trong suốt)', done: !!r.tollens },
      { label: 'Thêm ~1 mL dung dịch Glucose 10% vào ống nghiệm', done: !!r.glucose },
      { label: 'Đặt yên ống nghiệm trong cốc nước nóng (70–80 °C) tạo gương bạc', done: !!r.silver }
    ];
  },

  isCompleted(expId, unlocked) {
    if (expId === 't2') return !!unlocked.b29_compare;
    return !!unlocked.b29_silver;
  },

  getNextStep(expId) {
    if (expId === 't2') {
      const d = this.s.t2, r = d.run;
      if (!d.glucose.capOpen && d.tube1.addedMl < 0.85) return { text: 'Chạm nắp lọ Glucose 10% để mở nắp.', from: { x: d.glucose.capX, y: d.glucose.capY }, to: null };
      if (d.tube1.addedMl < 0.85) return { text: `Kéo lọ Glucose 10% lên miệng Ống 1 rót thêm 1,0 mL (hiện thêm ${fmtMl(d.tube1.addedMl)} / 1,0 mL).`, from: { x: d.glucose.x, y: d.glucose.y }, to: { x: d.tube1.x - 42, y: d.tube1.y - 148 } };
      if (!d.saccharose.capOpen && d.tube2.addedMl < 0.85) return { text: 'Chạm nắp tím lọ Saccharose 10% để mở nắp.', from: { x: d.saccharose.capX, y: d.saccharose.capY }, to: null };
      if (d.tube2.addedMl < 0.85) return { text: `Kéo lọ Saccharose 10% lên miệng Ống 2 rót thêm 1,0 mL (hiện thêm ${fmtMl(d.tube2.addedMl)} / 1,0 mL).`, from: { x: d.saccharose.x, y: d.saccharose.y }, to: { x: d.tube2.x - 42, y: d.tube2.y - 148 } };
      if (!d.tube1.inBath) return { text: 'Kéo Ống 1 (Glucose) đặt vào cốc nước nóng 76 °C.', from: { x: d.tube1.x, y: d.tube1.y }, to: { x: d.beaker.x - 22, y: d.beaker.y - 30 } };
      if (!d.tube2.inBath) return { text: 'Kéo tiếp Ống 2 (Saccharose) đặt cạnh Ống 1 trong cốc nước nóng để đối chứng.', from: { x: d.tube2.x, y: d.tube2.y }, to: { x: d.beaker.x + 22, y: d.beaker.y - 30 } };
      if (!r.compared) return { text: 'Đang đun cách thủy... Quan sát Ống 1 (Glucose) và Ống 2 (Saccharose)!', from: null, to: null };
      return { text: 'Hoàn tất! Glucose có phản ứng tráng bạc, Saccharose không tráng bạc.', from: null, to: null };
    }

    const d = this.s.t1, tu = d.tube, r = d.run;
    if (!d.agno3.capOpen && tu.agno3Ml < 0.85) return { text: 'Chạm vào nắp lọ nâu AgNO₃ 1% để mở nắp.', from: { x: d.agno3.capX, y: d.agno3.capY }, to: null };
    if (tu.agno3Ml < 0.85) return { text: `Kéo lọ AgNO₃ 1% lên miệng ống nghiệm rót khoảng 1,0 mL (hiện có ${fmtMl(tu.agno3Ml)} / 1,0 mL).`, from: { x: d.agno3.x, y: d.agno3.y }, to: { x: tu.x - 46, y: tu.y - 148 } };
    if (!d.nh3.capOpen && !tu.tollensReady) return { text: 'Chạm vào nắp lọ NH₃ 5% để mở nắp.', from: { x: d.nh3.capX, y: d.nh3.capY }, to: null };
    if (!tu.tollensReady) {
      const msg = tu.nh3Drops > 0
        ? 'Xuất hiện kết tủa! Tiếp tục nhỏ thêm NH₃ 5% và lắc đều đến khi kết tủa tan hoàn toàn.'
        : 'Kéo lọ NH₃ 5% lên miệng ống nghiệm để nhỏ từ từ đến khi kết tủa tan hoàn toàn.';
      return { text: msg, from: { x: d.nh3.x, y: d.nh3.y }, to: { x: tu.x - 46, y: tu.y - 148 } };
    }
    if (!d.glucose.capOpen && tu.glucoseMl < 0.85) return { text: 'Chạm vào nắp lọ Glucose 10% để mở nắp.', from: { x: d.glucose.capX, y: d.glucose.capY }, to: null };
    if (tu.glucoseMl < 0.85) return { text: `Kéo lọ Glucose 10% lên miệng ống nghiệm thêm 1,0 mL (hiện thêm ${fmtMl(tu.glucoseMl)} / 1,0 mL).`, from: { x: d.glucose.x, y: d.glucose.y }, to: { x: tu.x - 46, y: tu.y - 148 } };
    if (!tu.inBath && !r.silver) return { text: 'Kéo ống nghiệm đặt vào cốc nước nóng (70–80 °C) và giữ yên.', from: { x: tu.x, y: tu.y }, to: { x: d.beaker.x, y: d.beaker.y - 36 } };
    if (tu.inBath && !r.silver) return { text: 'Đang đun cách thủy... Quan sát lớp bạc (Ag) bám sáng trên thành ống!', from: null, to: null };
    return { text: 'Tráng bạc thành công! Có thể chuyển sang TN 2 hoặc mở Câu hỏi.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    if (expId === 't2') {
      const d = this.s.t2;
      if (helpers.hitBox(p.x, p.y, d.glucose.capX, d.glucose.capY, 46 * pad, 36 * pad)) {
        d.glucose.capOpen = !d.glucose.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.saccharose.capX, d.saccharose.capY, 46 * pad, 36 * pad)) {
        d.saccharose.capOpen = !d.saccharose.capOpen; LabAudio.playGlassClick(); return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.glucose.x, d.glucose.y, 82 * pad, 152 * pad)) return { target: 'b29_2_glu', obj: d.glucose };
      if (helpers.hitBox(p.x, p.y, d.saccharose.x, d.saccharose.y, 82 * pad, 152 * pad)) return { target: 'b29_2_sac', obj: d.saccharose };
      if (helpers.hitBox(p.x, p.y, d.tube1.x, d.tube1.y, 56 * pad, 200 * pad)) return { target: 'b29_2_t1', obj: d.tube1 };
      if (helpers.hitBox(p.x, p.y, d.tube2.x, d.tube2.y, 56 * pad, 200 * pad)) return { target: 'b29_2_t2', obj: d.tube2 };
      return null;
    }

    const d = this.s.t1;
    if (helpers.hitBox(p.x, p.y, d.agno3.capX, d.agno3.capY, 46 * pad, 36 * pad)) {
      d.agno3.capOpen = !d.agno3.capOpen; LabAudio.playGlassClick(); return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, d.nh3.capX, d.nh3.capY, 46 * pad, 36 * pad)) {
      d.nh3.capOpen = !d.nh3.capOpen; LabAudio.playGlassClick(); return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, d.glucose.capX, d.glucose.capY, 46 * pad, 36 * pad)) {
      d.glucose.capOpen = !d.glucose.capOpen; LabAudio.playGlassClick(); return { consumed: true };
    }
    if (helpers.hitBox(p.x, p.y, d.agno3.x, d.agno3.y, 82 * pad, 152 * pad)) return { target: 'b29_agno3', obj: d.agno3 };
    if (helpers.hitBox(p.x, p.y, d.nh3.x, d.nh3.y, 82 * pad, 152 * pad)) return { target: 'b29_nh3', obj: d.nh3 };
    if (helpers.hitBox(p.x, p.y, d.glucose.x, d.glucose.y, 82 * pad, 152 * pad)) return { target: 'b29_glucose', obj: d.glucose };
    if (helpers.hitBox(p.x, p.y, d.tube.x, d.tube.y, 64 * pad, 200 * pad)) return { target: 'b29_tube', obj: d.tube };
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target.startsWith('b29_2_')) {
      const d = this.s.t2;
      if (target === 'b29_2_glu') { d.glucose.x = nx; d.glucose.y = ny; }
      else if (target === 'b29_2_sac') { d.saccharose.x = nx; d.saccharose.y = ny; }
      else if (target === 'b29_2_t1') { d.tube1.x = nx; d.tube1.y = ny; d.tube1.inBath = false; }
      else if (target === 'b29_2_t2') { d.tube2.x = nx; d.tube2.y = ny; d.tube2.inBath = false; }
      return;
    }
    const d = this.s.t1;
    if (target === 'b29_agno3') { d.agno3.x = nx; d.agno3.y = ny; }
    else if (target === 'b29_nh3') { d.nh3.x = nx; d.nh3.y = ny; }
    else if (target === 'b29_glucose') { d.glucose.x = nx; d.glucose.y = ny; }
    else if (target === 'b29_tube') {
      if (d.tube.inBath && d.tube.silverMirror > 0.12 && d.tube.silverMirror < 0.85) {
        d.tube.disturbedMidBath = true;
      }
      d.tube.x = nx; d.tube.y = ny; d.tube.inBath = false;
    }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'b29_2_t1' || target === 'b29_2_t2') {
      const d = this.s.t2, bk = d.beaker;
      const tu = target === 'b29_2_t1' ? d.tube1 : d.tube2;
      if (helpers.hitBox(tu.x, tu.y + 40, bk.x, bk.y, 142, 168)) {
        if (tu.addedMl < 0.85) {
          helpers.showToast('Hãy rót đủ ~1 mL dung dịch đường vào ống nghiệm trước khi ngâm nước nóng!', 'warn');
        } else {
          tu.inBath = true;
          LabAudio.playDrop();
        }
      }
      return;
    }
    if (target === 'b29_tube') {
      const tu = this.s.t1.tube, bk = this.s.t1.beaker;
      if (tu.disturbedMidBath && !tu.shakeWarned) {
        tu.shakeWarned = true;
        tu.disturbedMidBath = false;
        helpers.showEasterBanner('Lưu ý kỹ thuật tráng gương!', 'Không nên nhấc hoặc lắc ống nghiệm khi lớp bạc đang kết tinh — cần giữ yên trong cốc nước nóng 70–80 °C để Ag bám đều thành gương sáng.');
        helpers.unlockEasterEgg('silver_shake_disturb');
      }
      if (helpers.hitBox(tu.x, tu.y + 40, bk.x, bk.y, 132, 165)) {
        if (!tu.tollensReady || tu.glucoseMl < 0.85) {
          helpers.showToast('Ống nghiệm chưa đủ AgNO₃ + NH₃ trong suốt + Glucose để tráng bạc!', 'warn');
        } else {
          tu.inBath = true;
          LabAudio.playDrop();
          helpers.showToast('Đã đặt yên ống nghiệm trong cốc nước nóng 76 °C...', 'info');
        }
      }
    }
  },

  onHover(expId, p, helpers) {
    if (expId === 't2') {
      const d = this.s.t2;
      if (helpers.hitBox(p.x, p.y, d.glucose.capX, d.glucose.capY, 42, 34)) return { text: 'Nắp lọ Glucose 10%', x: d.glucose.capX, y: d.glucose.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.saccharose.capX, d.saccharose.capY, 42, 34)) return { text: 'Nắp lọ Saccharose 10%', x: d.saccharose.capX, y: d.saccharose.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.glucose.x, d.glucose.y, 80, 148)) return { text: 'Dung dịch Glucose 10% (C₆H₁₂O₆)', x: d.glucose.x, y: d.glucose.y - 90, grab: true };
      if (helpers.hitBox(p.x, p.y, d.saccharose.x, d.saccharose.y, 80, 148)) return { text: 'Dung dịch Saccharose 10% (C₁₂H₂₂O₁₁)', x: d.saccharose.x, y: d.saccharose.y - 90, grab: true };
      if (helpers.hitBox(p.x, p.y, d.tube1.x, d.tube1.y, 54, 195)) return { text: 'Ống 1 (Thuốc thử Tollens + Glucose)', x: d.tube1.x, y: d.tube1.y - 110, grab: true };
      if (helpers.hitBox(p.x, p.y, d.tube2.x, d.tube2.y, 54, 195)) return { text: 'Ống 2 (Thuốc thử Tollens + Saccharose)', x: d.tube2.x, y: d.tube2.y - 110, grab: true };
      if (helpers.hitBox(p.x, p.y, d.beaker.x, d.beaker.y, 136, 148)) return { text: 'Cốc nước nóng cách thủy (70–80 °C)', x: d.beaker.x, y: d.beaker.y - 84, grab: false };
      return null;
    }

    const d = this.s.t1;
    if (helpers.hitBox(p.x, p.y, d.agno3.capX, d.agno3.capY, 42, 34)) return { text: 'Nắp lọ AgNO₃ 1%', x: d.agno3.capX, y: d.agno3.capY - 22, grab: true };
    if (helpers.hitBox(p.x, p.y, d.nh3.capX, d.nh3.capY, 42, 34)) return { text: 'Nắp lọ NH₃ 5%', x: d.nh3.capX, y: d.nh3.capY - 22, grab: true };
    if (helpers.hitBox(p.x, p.y, d.glucose.capX, d.glucose.capY, 42, 34)) return { text: 'Nắp lọ Glucose 10%', x: d.glucose.capX, y: d.glucose.capY - 22, grab: true };
    if (helpers.hitBox(p.x, p.y, d.agno3.x, d.agno3.y, 80, 148)) return { text: 'Dung dịch Silver nitrate (AgNO₃ 1%)', x: d.agno3.x, y: d.agno3.y - 90, grab: true };
    if (helpers.hitBox(p.x, p.y, d.nh3.x, d.nh3.y, 80, 148)) return { text: 'Dung dịch Ammonia (NH₃ 5%)', x: d.nh3.x, y: d.nh3.y - 90, grab: true };
    if (helpers.hitBox(p.x, p.y, d.glucose.x, d.glucose.y, 80, 148)) return { text: 'Dung dịch Glucose 10% (C₆H₁₂O₆)', x: d.glucose.x, y: d.glucose.y - 90, grab: true };
    if (helpers.hitBox(p.x, p.y, d.tube.x, d.tube.y, 58, 195)) return { text: 'Ống nghiệm sạch (Kéo đặt vào cốc nước nóng)', x: d.tube.x, y: d.tube.y - 110, grab: true };
    if (helpers.hitBox(p.x, p.y, d.beaker.x, d.beaker.y, 130, 145)) return { text: 'Cốc nước nóng cách thủy (70–80 °C)', x: d.beaker.x, y: d.beaker.y - 84, grab: false };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    if (expId === 't2') {
      const d = this.s.t2, bk = d.beaker;
      if (ad.phase === 0) {
        if (ad.t > 0.6) { d.glucose.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
      } else if (ad.phase === 1) {
        d.glucose.x = damp(d.glucose.x, d.tube1.x - 46, 2.8, dt); d.glucose.y = damp(d.glucose.y, d.tube1.y - 148, 2.8, dt);
        if (d.tube1.addedMl >= 1.0) { d.glucose.capOpen = false; d.saccharose.capOpen = true; ad.phase = 2; ad.t = 0; }
      } else if (ad.phase === 2) {
        d.glucose.x = damp(d.glucose.x, d.glucose.hx, 3.2, dt); d.glucose.y = damp(d.glucose.y, d.glucose.hy, 3.2, dt);
        d.saccharose.x = damp(d.saccharose.x, d.tube2.x - 46, 2.8, dt); d.saccharose.y = damp(d.saccharose.y, d.tube2.y - 148, 2.8, dt);
        if (d.tube2.addedMl >= 1.0) { d.saccharose.capOpen = false; ad.phase = 3; ad.t = 0; }
      } else if (ad.phase === 3) {
        d.saccharose.x = damp(d.saccharose.x, d.saccharose.hx, 3.2, dt); d.saccharose.y = damp(d.saccharose.y, d.saccharose.hy, 3.2, dt);
        d.tube1.x = damp(d.tube1.x, bk.x - 23, 2.8, dt); d.tube1.y = damp(d.tube1.y, bk.y - 26, 2.8, dt);
        if (Math.hypot(d.tube1.x - (bk.x - 23), d.tube1.y - (bk.y - 26)) < 14) {
          d.tube1.inBath = true; LabAudio.playDrop(); ad.phase = 4; ad.t = 0;
        }
      } else if (ad.phase === 4) {
        d.tube2.x = damp(d.tube2.x, bk.x + 23, 2.8, dt); d.tube2.y = damp(d.tube2.y, bk.y - 26, 2.8, dt);
        if (Math.hypot(d.tube2.x - (bk.x + 23), d.tube2.y - (bk.y - 26)) < 14) {
          d.tube2.inBath = true; LabAudio.playDrop(); ad.phase = 5; ad.t = 0;
        }
      } else if (ad.phase === 5) {
        if (d.done && ad.t > 1.8) helpers.stopAutoDemo();
      }
      return;
    }

    const d = this.s.t1, tu = d.tube, bk = d.beaker;
    if (ad.phase === 0) {
      if (ad.t > 0.65) { d.agno3.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
    } else if (ad.phase === 1) {
      d.agno3.x = damp(d.agno3.x, tu.x - 48, 2.8, dt); d.agno3.y = damp(d.agno3.y, tu.y - 148, 2.8, dt);
      if (tu.agno3Ml >= 1.0) { d.agno3.capOpen = false; d.nh3.capOpen = true; ad.phase = 2; ad.t = 0; }
    } else if (ad.phase === 2) {
      d.agno3.x = damp(d.agno3.x, d.agno3.hx, 3.2, dt); d.agno3.y = damp(d.agno3.y, d.agno3.hy, 3.2, dt);
      d.nh3.x = damp(d.nh3.x, tu.x - 48, 2.8, dt); d.nh3.y = damp(d.nh3.y, tu.y - 148, 2.8, dt);
      if (tu.tollensReady && ad.t > 1.2) { d.nh3.capOpen = false; d.glucose.capOpen = true; ad.phase = 3; ad.t = 0; }
    } else if (ad.phase === 3) {
      d.nh3.x = damp(d.nh3.x, d.nh3.hx, 3.2, dt); d.nh3.y = damp(d.nh3.y, d.nh3.hy, 3.2, dt);
      d.glucose.x = damp(d.glucose.x, tu.x - 48, 2.8, dt); d.glucose.y = damp(d.glucose.y, tu.y - 148, 2.8, dt);
      if (tu.glucoseMl >= 1.0) { d.glucose.capOpen = false; ad.phase = 4; ad.t = 0; }
    } else if (ad.phase === 4) {
      d.glucose.x = damp(d.glucose.x, d.glucose.hx, 3.2, dt); d.glucose.y = damp(d.glucose.y, d.glucose.hy, 3.2, dt);
      tu.x = damp(tu.x, bk.x, 2.6, dt); tu.y = damp(tu.y, bk.y - 26, 2.6, dt);
      if (Math.hypot(tu.x - bk.x, tu.y - (bk.y - 26)) < 16) {
        tu.inBath = true; LabAudio.playDrop(); ad.phase = 5; ad.t = 0;
      }
    } else if (ad.phase === 5) {
      if (tu.silverMirror >= 0.96 && ad.t > 1.5) helpers.stopAutoDemo();
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const updateBottleCap = (b, dx = -46) => {
      if (b.capOpen) { b.capX = damp(b.capX, b.hx + dx, 6.0, dt); b.capY = damp(b.capY, b.hy + 62, 6.0, dt); }
      else { b.capX = b.x + Math.sin(b.angle || 0) * 74; b.capY = b.y - Math.cos(b.angle || 0) * 74; }
    };

    if (expId === 't2') {
      const d = this.s.t2, gl = d.glucose, sc = d.saccharose, t1 = d.tube1, t2 = d.tube2, bk = d.beaker;
      if (dragTarget !== 'b29_2_glu' && !autoActive) { gl.x = damp(gl.x, gl.hx, 4.2, dt); gl.y = damp(gl.y, gl.hy, 4.2, dt); }
      if (dragTarget !== 'b29_2_sac' && !autoActive) { sc.x = damp(sc.x, sc.hx, 4.2, dt); sc.y = damp(sc.y, sc.hy, 4.2, dt); }
      if (dragTarget !== 'b29_2_t1' && !autoActive) {
        t1.x = damp(t1.x, t1.inBath ? bk.x - 23 : t1.hx, 4.2, dt);
        t1.y = damp(t1.y, t1.inBath ? bk.y - 26 : t1.hy, 4.2, dt);
      }
      if (dragTarget !== 'b29_2_t2' && !autoActive) {
        t2.x = damp(t2.x, t2.inBath ? bk.x + 23 : t2.hx, 4.2, dt);
        t2.y = damp(t2.y, t2.inBath ? bk.y - 26 : t2.hy, 4.2, dt);
      }

      updateBottleCap(gl);
      updateBottleCap(sc);

      const overT1 = !t1.inBath && Math.abs(gl.x - t1.x) < 84 && gl.y < t1.y - 74 && gl.y > 70;
      if (overT1 && gl.capOpen && !autoActive && helpers.minigameEnabled && dragTarget === 'b29_2_glu' && !LabMinigame.active && !d.mgDone && t1.addedMl < 0.85) {
        helpers.cancelDrag();
        gl.x = gl.hx; gl.y = gl.hy; gl.angle = 0; gl.pouring = false;
        LabMinigame.open({
          mode: 'measure_closeup',
          title: 'Đong thêm 1,0 mL Glucose 10%',
          subtitle: 'Góc nhìn cận cảnh · Chạm đúng vùng xanh lá để rót thêm 1,0 mL vào Ống 1',
          actionLabel: 'RÓT GLUCOSE',
          hitText: 'Chuẩn! Đã thêm 1,0 mL Glucose vào Ống 1.',
          needed: 1,
          speed: 0.88,
          zoneWidth: 0.30,
          onHit: () => {
            t1.addedMl = 1.0;
            t1.ml = 2.5;
            d.run.gluAdded = true;
            LabAudio.playDrop();
          },
          onComplete: () => { d.mgDone = true; },
          onDismiss: () => { d.mgDone = true; }
        });
        return;
      }
      helpers.updateBottlePour({
        bottle: gl, targetX: t1.x, targetY: Math.max(t1.y - 90, t1.y + 84 - t1.ml * 32),
        overTarget: overT1, isDragging: dragTarget === 'b29_2_glu', isFull: t1.addedMl >= 1.2,
        spill: d.spill, dt, spoutLen: 70,
        spillTitle: 'Đổ dung dịch Glucose ra mặt bàn!',
        spillDesc: 'Hãy nhấc chai Glucose lên cao qua miệng Ống 1 rồi mới rót để tránh làm dính đường ra mặt bàn!',
        onPour: () => {
          t1.addedMl = Math.min(1.2, t1.addedMl + dt * 0.9);
          t1.ml = 1.5 + t1.addedMl;
          if (t1.addedMl >= 0.85) d.run.gluAdded = true;
        }
      });

      const overT2 = !t2.inBath && Math.abs(sc.x - t2.x) < 84 && sc.y < t2.y - 74 && sc.y > 70;
      helpers.updateBottlePour({
        bottle: sc, targetX: t2.x, targetY: Math.max(t2.y - 90, t2.y + 84 - t2.ml * 32),
        overTarget: overT2, isDragging: dragTarget === 'b29_2_sac', isFull: t2.addedMl >= 1.2,
        spill: d.spill, dt, spoutLen: 70,
        spillTitle: 'Đổ dung dịch Saccharose ra mặt bàn!',
        spillDesc: 'Hãy nhấc chai Saccharose lên cao qua miệng Ống 2 rồi mới rót để tránh đổ ra bàn!',
        onPour: () => {
          t2.addedMl = Math.min(1.2, t2.addedMl + dt * 0.9);
          t2.ml = 1.5 + t2.addedMl;
          if (t2.addedMl >= 0.85) d.run.sacAdded = true;
        }
      });

      LabAudio.setPour(gl.pouring || sc.pouring);
      LabAudio.setFizz(false);
      LabAudio.setFlame(false);

      if (Math.random() < 0.16) {
        helpers.spawn({
          type: 'steam', x: bk.x + (Math.random() - 0.5) * 80, y: bk.y - 52,
          vx: (Math.random() - 0.5) * 10, vy: -(18 + Math.random() * 14),
          size: 8 + Math.random() * 6, life: 0.78, decay: 0.45
        });
      }

      if (t1.inBath && t2.inBath && t1.addedMl >= 0.85 && t2.addedMl >= 0.85) {
        d.run.bothInBath = true;
        d.bathTime = Math.min(5.0, d.bathTime + dt * 0.88);
        t1.silverMirror = Math.min(1.0, Math.max(0, (d.bathTime - 0.5) / 4.0));
        t2.silverMirror = 0; // Saccharose has NO Tollens reaction!
        if (t1.silverMirror >= 0.86 && !d.done) {
          d.done = true;
          d.run.compared = true;
          LabAudio.playQuizChime(true);
          helpers.unlockDiscovery('b29_compare', 'Đối chứng: Glucose tráng bạc sáng bóng, Saccharose không tráng bạc');
          helpers.showToast('Kết quả đối chứng: Ống 1 (Glucose) phủ gương bạc, Ống 2 (Saccharose) vẫn trong suốt!', 'check');
        }
      }
      return;
    }

    // --- t1: Glucose Tollens Silver Mirror ---
    const d = this.s.t1, ag = d.agno3, nh = d.nh3, gl = d.glucose, tu = d.tube, bk = d.beaker;
    const useMg = !!helpers.minigameEnabled && !autoActive;

    if (dragTarget !== 'b29_agno3' && !autoActive) { ag.x = damp(ag.x, ag.hx, 4.2, dt); ag.y = damp(ag.y, ag.hy, 4.2, dt); }
    if (dragTarget !== 'b29_nh3' && !autoActive) { nh.x = damp(nh.x, nh.hx, 4.2, dt); nh.y = damp(nh.y, nh.hy, 4.2, dt); }
    if (dragTarget !== 'b29_glucose' && !autoActive) { gl.x = damp(gl.x, gl.hx, 4.2, dt); gl.y = damp(gl.y, gl.hy, 4.2, dt); }
    if (dragTarget !== 'b29_tube' && !autoActive) {
      const tx = tu.inBath ? bk.x : tu.hx;
      const ty = tu.inBath ? bk.y - 26 : tu.hy;
      tu.x = damp(tu.x, tx, 4.2, dt); tu.y = damp(tu.y, ty, 4.2, dt);
    }

    updateBottleCap(ag);
    updateBottleCap(nh);
    updateBottleCap(gl);

    const overAg = !tu.inBath && Math.abs(ag.x - tu.x) < 86 && ag.y < tu.y - 74 && ag.y > 70;
    helpers.updateBottlePour({
      bottle: ag, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 34),
      overTarget: overAg, isDragging: dragTarget === 'b29_agno3', isFull: tu.agno3Ml >= 1.3,
      spill: d.spill, dt, spoutLen: 70,
      spillTitle: 'CẢNH BÁO: Tràn dung dịch AgNO₃!',
      spillDesc: 'Dung dịch AgNO₃ làm đen da tay và bẩn mặt bàn — hãy nhấc chai lên cao qua miệng ống nghiệm rồi mới rót!',
      onPour: () => {
        tu.agno3Ml = Math.min(1.3, tu.agno3Ml + dt * 0.85);
        tu.ml = Math.min(4.2, tu.agno3Ml + tu.nh3Drops * 0.12 + tu.glucoseMl);
        if (tu.agno3Ml >= 0.85) d.run.agno3 = true;
      }
    });

    nh.dropCooldown = Math.max(0, nh.dropCooldown - dt);
    const overNh = !tu.inBath && Math.abs(nh.x - tu.x) < 95 && nh.y < tu.y - 74 && nh.y > 70;
    if (overNh && nh.capOpen && useMg && dragTarget === 'b29_nh3' && tu.agno3Ml >= 0.6 && !tu.tollensReady && !LabMinigame.active && !d.mgDone) {
      helpers.cancelDrag();
      nh.x = nh.hx; nh.y = nh.hy; nh.angle = 0;
      LabMinigame.open({
        mode: 'tube_topdown',
        title: 'Nhỏ từ từ NH₃ 5% vào AgNO₃ 1%',
        subtitle: 'Nhìn từ miệng ống nghiệm · Nhỏ đến khi kết tủa nâu xám Ag₂O tan hoàn toàn',
        actionLabel: 'NHỎ NH₃ 5%',
        hitText: 'Tiếp tục nhỏ NH₃ để hòa tan kết tủa!',
        needed: 4,
        initialHits: Math.min(3, Math.floor(tu.nh3Drops / 2)),
        speed: 0.90,
        zoneWidth: 0.30,
        getCloudiness: () => tu.targetCloud,
        onHit: (hits) => {
          tu.nh3Drops += 2;
          tu.ml = Math.min(4.2, tu.agno3Ml + tu.nh3Drops * 0.12 + tu.glucoseMl);
          LabAudio.playDrop();
          if (hits <= 2) {
            tu.targetCloud = hits === 1 ? 0.55 : 1.0;
          } else if (hits === 3) {
            tu.targetCloud = 0.42;
          } else {
            tu.targetCloud = 0;
            tu.tollensReady = true;
            d.run.tollens = true;
            helpers.unlockDiscovery('b29_tollens', 'Điều chế dung dịch phức bạc–ammonia [Ag(NH₃)₂]OH trong suốt');
          }
        },
        onComplete: () => { d.mgDone = true; },
        onDismiss: () => { d.mgDone = true; }
      });
      return;
    }

    if (overNh && nh.capOpen) {
      const dir = nh.x <= tu.x ? 1 : -1;
      nh.angle = damp(nh.angle, dir * 0.92, 5.2, dt);
      if (Math.abs(nh.angle) > 0.58 && nh.dropCooldown <= 0 && tu.nh3Drops < 8) {
        if (tu.agno3Ml < 0.6) {
          nh.dropCooldown = 1.2;
          helpers.showToast('Hãy rót dung dịch AgNO₃ 1% vào ống nghiệm trước khi nhỏ NH₃!', 'warn');
        } else {
          nh.dropCooldown = 0.44;
          tu.nh3Drops++;
          tu.ml = Math.min(4.2, tu.agno3Ml + tu.nh3Drops * 0.12 + tu.glucoseMl);
          LabAudio.playDrop();
          const sx = nh.x + Math.sin(nh.angle) * 74, sy = nh.y - Math.cos(nh.angle) * 74;
          helpers.spawn({ type: 'drop', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 135, size: 2.8, life: 0.75, decay: 1.35, targetY: tu.y + 84 - tu.ml * 34 });

          if (tu.nh3Drops <= 3) {
            tu.targetCloud = Math.min(1.0, tu.nh3Drops * 0.36);
            if (tu.nh3Drops === 2) helpers.showToast('Xuất hiện kết tủa nâu xám Ag₂O! Tiếp tục nhỏ thêm NH₃ 5% cho tan hết...', 'info');
          } else {
            tu.targetCloud = Math.max(0, 1.0 - (tu.nh3Drops - 3) * 0.36);
            if (tu.nh3Drops >= 6 && !tu.tollensReady) {
              tu.tollensReady = true;
              d.run.tollens = true;
              tu.targetCloud = 0;
              helpers.unlockDiscovery('b29_tollens', 'Điều chế dung dịch phức bạc–ammonia [Ag(NH₃)₂]OH trong suốt');
            }
          }
        }
      }
    } else {
      nh.angle = damp(nh.angle, 0, 5.8, dt);
    }
    tu.cloudiness = damp(tu.cloudiness, tu.targetCloud, 2.4, dt);

    const overGl = !tu.inBath && Math.abs(gl.x - tu.x) < 86 && gl.y < tu.y - 74 && gl.y > 70;
    helpers.updateBottlePour({
      bottle: gl, targetX: tu.x, targetY: Math.max(tu.y - 90, tu.y + 84 - tu.ml * 34),
      overTarget: overGl, isDragging: dragTarget === 'b29_glucose', isFull: tu.glucoseMl >= 1.3,
      spill: d.spill, dt, spoutLen: 70,
      spillTitle: 'Đổ dung dịch Glucose ra mặt bàn!',
      spillDesc: 'Hãy nhấc chai Glucose lên cao qua miệng ống nghiệm rồi mới đưa vào rót!',
      onPour: () => {
        if (tu.agno3Ml >= 0.6 && !tu.tollensReady && helpers.canEaster()) {
          helpers.setEasterCooldown(3.0);
          helpers.showEasterBanner('Chưa hòa tan kết tủa bằng NH₃!', 'Em cần nhỏ từ từ NH₃ 5% vào AgNO₃ 1% đến khi kết tủa vừa tan hoàn toàn tạo phức [Ag(NH₃)₂]OH trước khi cho Glucose.');
          helpers.unlockEasterEgg('silver_no_nh3');
        }
        tu.glucoseMl = Math.min(1.3, tu.glucoseMl + dt * 0.85);
        tu.ml = Math.min(4.2, tu.agno3Ml + tu.nh3Drops * 0.12 + tu.glucoseMl);
        if (tu.glucoseMl >= 0.85) d.run.glucose = true;
      }
    });

    LabAudio.setPour(ag.pouring || gl.pouring);
    LabAudio.setFizz(false);
    LabAudio.setFlame(false);

    if (Math.random() < 0.16) {
      helpers.spawn({
        type: 'steam',
        x: bk.x + (Math.random() - 0.5) * 80, y: bk.y - 52,
        vx: (Math.random() - 0.5) * 10, vy: -(18 + Math.random() * 14),
        size: 8 + Math.random() * 6, life: 0.78, decay: 0.45
      });
    }

    // Dynamic target line & exact step mL readout for Bài 29 TN1
    if (tu.agno3Ml < 0.85) {
      tu.targetMl = 1.0;
      tu.targetTag = '1 mL AgNO₃';
      tu.volumeLabel = `AgNO₃: ${fmtMl(tu.agno3Ml)} / 1,0 mL`;
      tu.volumeMode = 'normal';
    } else if (!tu.tollensReady) {
      tu.targetMl = 0;
      tu.volumeLabel = `NH₃: ${Math.min(6, tu.nh3Drops)}/6 giọt`;
      tu.volumeMode = 'warn';
    } else if (tu.glucoseMl < 0.85) {
      tu.targetMl = Number((tu.agno3Ml + tu.nh3Drops * 0.12 + 1.0).toFixed(1));
      tu.targetTag = '+1 mL Glucose';
      tu.volumeLabel = `Glucose: ${fmtMl(tu.glucoseMl)} / 1,0 mL`;
      tu.volumeMode = 'normal';
    } else {
      tu.targetMl = 0;
      tu.volumeLabel = `Đủ hóa chất (${fmtMl(tu.ml)} mL) ✓`;
      tu.volumeMode = 'success';
    }

    if (tu.inBath && tu.tollensReady && tu.glucoseMl >= 0.85 && tu.silverMirror < 1.0) {
      tu.bathTime = Math.min(5.0, tu.bathTime + dt * 0.82);
      tu.silverMirror = Math.min(1.0, Math.max(0, (tu.bathTime - 0.6) / 4.2));
      if (tu.silverMirror >= 0.85 && !tu.done) {
        tu.done = true;
        d.run.silver = true;
        LabAudio.playQuizChime(true);
        helpers.unlockDiscovery('b29_silver', 'Phản ứng tráng bạc: Glucose tạo lớp bạc kim loại (Ag) sáng bóng');
        helpers.unlockEasterEgg('silver_mirror_master');
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs = 0) {
    if (expId === 't2') {
      const d = this.s.t2, t1 = d.tube1, t2 = d.tube2, bk = d.beaker;
      const glOpts = { labelMain: 'GLUCOSE', formula: 'C₆H₁₂O₆', subNote: '10%', accent: '#10b981', scale: 0.88, capColor1: '#047857', capColor2: '#34d399', capColor3: '#064e3b' };
      const scOpts = { labelMain: 'SACCHAROSE', formula: 'C₁₂H₂₂O₁₁', subNote: '10%', accent: '#8b5cf6', scale: 0.88, capColor1: '#6d28d9', capColor2: '#a78bfa', capColor3: '#4c1d95' };

      // Dual wooden rack for Tube 1 & Tube 2
      ctx.save();
      ctx.translate((t1.hx + t2.hx) * 0.5, t1.hy);
      drawContactShadow(ctx, 0, 114, 144, 12, false);
      const wood = ctx.createLinearGradient(-136, 0, 136, 0);
      wood.addColorStop(0, '#8b5e34'); wood.addColorStop(0.5, '#be8b58'); wood.addColorStop(1, '#7a502a');
      ctx.fillStyle = wood;
      roundRect(ctx, -136, 98, 272, 15, 4.5, true, false);
      roundRect(ctx, -128, -10, 10, 108, 2.5, true, false);
      roundRect(ctx, 118, -10, 10, 108, 2.5, true, false);
      roundRect(ctx, -132, -12, 264, 10, 3.5, true, false);
      ctx.restore();

      drawHotWaterBeakerBack(ctx, bk, isDark);

      if (dragTarget !== 'b29_2_t1') {
        ctx.save(); ctx.translate(t1.x, t1.y); drawTestTubeContents(ctx, t1, isDark); ctx.restore();
      }
      if (dragTarget !== 'b29_2_t2') {
        ctx.save(); ctx.translate(t2.x, t2.y); drawTestTubeContents(ctx, t2, isDark); ctx.restore();
      }

      if (!t1.inBath) {
        const ok1 = t1.addedMl >= 0.85;
        drawReadoutPill(ctx, t1.hx, t1.hy + 132, `1: +${fmtMl(t1.addedMl)}/1,0 mL${ok1 ? ' ✓' : ''}`, ok1 ? 'success' : 'normal', isDark, 110);
      }
      if (!t2.inBath) {
        const ok2 = t2.addedMl >= 0.85;
        drawReadoutPill(ctx, t2.hx, t2.hy + 132, `2: +${fmtMl(t2.addedMl)}/1,0 mL${ok2 ? ' ✓' : ''}`, ok2 ? 'success' : 'normal', isDark, 110);
      }

      drawHotWaterBeakerFront(ctx, bk, isDark);

      if (t1.inBath && t2.inBath) {
        const lbl = d.done
          ? 'Ống 1: Gương bạc Ag · Ống 2: Không phản ứng'
          : `Đối chứng 76°C · ${d.bathTime.toFixed(1)} / 5,0 phút`;
        drawReadoutPill(ctx, bk.x, bk.y - 124, lbl, d.done ? 'success' : 'hot', isDark, 215);
      }

      drawBenchSpill(ctx, d.spill);
      if (dragTarget !== 'b29_2_glu') drawReagentBottle(ctx, d.glucose, glOpts, isDark);
      if (dragTarget !== 'b29_2_sac') drawReagentBottle(ctx, d.saccharose, scOpts, isDark);
      drawBottlePourEffects(ctx, d.glucose, nowMs);
      drawBottlePourEffects(ctx, d.saccharose, nowMs);

      if (dragTarget === 'b29_2_glu') drawReagentBottle(ctx, d.glucose, glOpts, isDark);
      else if (dragTarget === 'b29_2_sac') drawReagentBottle(ctx, d.saccharose, scOpts, isDark);
      else if (dragTarget === 'b29_2_t1') {
        ctx.save(); ctx.translate(t1.x, t1.y); drawTestTubeContents(ctx, t1, isDark); ctx.restore();
      } else if (dragTarget === 'b29_2_t2') {
        ctx.save(); ctx.translate(t2.x, t2.y); drawTestTubeContents(ctx, t2, isDark); ctx.restore();
      }
      return;
    }

    const d = this.s.t1, tu = d.tube, bk = d.beaker;
    const agOpts = { labelMain: 'AgNO₃ 1%', formula: 'Silver nitrate', subNote: 'Lọ tối màu', accent: '#d97706', amber: true, scale: 0.88, capColor1: '#1e293b', capColor2: '#475569', capColor3: '#0f172a' };
    const nhOpts = { labelMain: 'NH₃ 5%', formula: 'Ammonia', subNote: 'Nhỏ từ từ', accent: '#06b6d4', scale: 0.88, capColor1: '#0e7490', capColor2: '#22d3ee', capColor3: '#155e75' };
    const glOpts = { labelMain: 'GLUCOSE', formula: 'C₆H₁₂O₆', subNote: '10%', accent: '#10b981', scale: 0.88, capColor1: '#047857', capColor2: '#34d399', capColor3: '#064e3b' };

    ctx.save();
    ctx.translate(tu.hx, tu.hy);
    drawContactShadow(ctx, 0, 114, 54, 10, false);
    const wood = ctx.createLinearGradient(-46, 0, 46, 0);
    wood.addColorStop(0, '#8b5e34'); wood.addColorStop(0.5, '#be8b58'); wood.addColorStop(1, '#7a502a');
    ctx.fillStyle = wood;
    roundRect(ctx, -46, 98, 92, 15, 4.5, true, false);
    roundRect(ctx, -40, -10, 10, 108, 2.5, true, false);
    roundRect(ctx, 30, -10, 10, 108, 2.5, true, false);
    roundRect(ctx, -44, -12, 88, 10, 3.5, true, false);
    ctx.restore();

    drawHotWaterBeakerBack(ctx, bk, isDark);

    if (dragTarget !== 'b29_tube') {
      ctx.save();
      ctx.translate(tu.x, tu.y);
      drawTestTubeContents(ctx, tu, isDark);
      ctx.restore();
    }

    if (!tu.inBath && (tu.volumeLabel || tu.ml > 0.05)) {
      drawReadoutPill(ctx, tu.hx, tu.hy + 132, tu.volumeLabel || (fmtMl(tu.ml) + ' mL'), tu.volumeMode || 'normal', isDark, 126);
    }

    drawHotWaterBeakerFront(ctx, bk, isDark);

    if (tu.inBath && tu.tollensReady && tu.glucoseMl >= 0.85) {
      const lbl = tu.silverMirror >= 0.85
        ? 'Tráng bạc hoàn tất (Ag↓)'
        : `Đun cách thủy · ${tu.bathTime.toFixed(1)} / 5,0 phút`;
      drawReadoutPill(ctx, bk.x, bk.y - 122, lbl, tu.silverMirror >= 0.85 ? 'success' : 'hot', isDark, 180);
    }

    drawBenchSpill(ctx, d.spill);
    if (dragTarget !== 'b29_agno3') drawReagentBottle(ctx, d.agno3, agOpts, isDark);
    if (dragTarget !== 'b29_nh3') drawReagentBottle(ctx, d.nh3, nhOpts, isDark);
    if (dragTarget !== 'b29_glucose') drawReagentBottle(ctx, d.glucose, glOpts, isDark);
    drawBottlePourEffects(ctx, d.agno3, nowMs);
    drawBottlePourEffects(ctx, d.glucose, nowMs);

    if (dragTarget === 'b29_agno3') drawReagentBottle(ctx, d.agno3, agOpts, isDark);
    else if (dragTarget === 'b29_nh3') drawReagentBottle(ctx, d.nh3, nhOpts, isDark);
    else if (dragTarget === 'b29_glucose') drawReagentBottle(ctx, d.glucose, glOpts, isDark);
    else if (dragTarget === 'b29_tube') {
      ctx.save();
      ctx.translate(tu.x, tu.y);
      drawTestTubeContents(ctx, tu, isDark);
      ctx.restore();
    }
  }
};
