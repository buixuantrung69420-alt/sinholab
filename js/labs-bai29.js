/* ==========================================================================
   SinHoLab v2.0 — Bài 29: Carbohydrate. Glucose & Saccharose (SGK tr.132)
   Phản ứng tráng bạc: AgNO₃ 1% + NH₃ 5% (kết tủa → tan) + Glucose 10%
   → Đặt ống nghiệm vào cốc nước nóng 70–80°C (~5 phút mô phỏng) → Gương bạc Ag
   ========================================================================== */

const LabBai29 = {
  s: {},

  init() {
    this.s = {
      agno3: { x: 148, y: 362, hx: 148, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 148, capY: 280 },
      nh3: { x: 278, y: 362, hx: 278, hy: 362, angle: 0, capOpen: false, capX: 278, capY: 280, dropCooldown: 0 },
      glucose: { x: 408, y: 362, hx: 408, hy: 362, angle: 0, pouring: false, capOpen: false, capX: 408, capY: 280 },
      tube: {
        x: 590, y: 342, hx: 590, hy: 342,
        ml: 0, agno3Ml: 0, nh3Drops: 0, glucoseMl: 0,
        cloudiness: 0, targetCloud: 0, tollensReady: false,
        inBath: false, bathTime: 0, silverMirror: 0, done: false,
        pxPerMl: 34
      },
      beaker: { x: 822, y: 378, temp: 76 }
    };
  },

  getChecklist(expId, unlocked) {
    const d = this.s, tu = d.tube;
    return [
      { label: 'Mở nắp & rót ~1 mL dung dịch AgNO₃ 1% vào ống nghiệm', done: !!(tu.agno3Ml >= 0.8 || unlocked.b29_tollens || unlocked.b29_silver) },
      { label: 'Nhỏ từ từ NH₃ 5% tạo kết tủa rồi tan hết thành dung dịch trong suốt', done: !!(tu.tollensReady || unlocked.b29_tollens || unlocked.b29_silver) },
      { label: 'Thêm ~1 mL dung dịch Glucose 10% vào ống nghiệm', done: !!(tu.glucoseMl >= 0.8 || unlocked.b29_silver) },
      { label: 'Kéo ống nghiệm đặt vào cốc nước nóng (70–80°C) tạo gương bạc Ag', done: !!unlocked.b29_silver }
    ];
  },

  isCompleted(expId, unlocked) {
    return !!unlocked.b29_silver;
  },

  getNextStep(expId, unlocked) {
    const d = this.s, tu = d.tube;
    if (!d.agno3.capOpen && tu.agno3Ml < 0.8) return { text: 'Chạm vào nắp lọ nâu AgNO₃ 1% để mở nắp.', from: { x: d.agno3.capX, y: d.agno3.capY }, to: null };
    if (tu.agno3Ml < 0.8) return { text: 'Kéo lọ AgNO₃ 1% lên trên miệng ống nghiệm để rót khoảng 1 mL.', from: { x: d.agno3.x, y: d.agno3.y }, to: { x: tu.x - 46, y: tu.y - 148 } };
    if (!d.nh3.capOpen && !tu.tollensReady) return { text: 'Chạm vào nắp lọ NH₃ 5% để mở nắp.', from: { x: d.nh3.capX, y: d.nh3.capY }, to: null };
    if (!tu.tollensReady) {
      const msg = tu.nh3Drops > 0
        ? 'Xuất hiện kết tủa nâu xám! Tiếp tục giữ lọ NH₃ 5% nhỏ thêm vài giọt cho đến khi kết tủa tan hoàn toàn.'
        : 'Kéo lọ NH₃ 5% lên miệng ống nghiệm để nhỏ từ từ đến khi kết tủa xuất hiện rồi tan hết.';
      return { text: msg, from: { x: d.nh3.x, y: d.nh3.y }, to: { x: tu.x - 46, y: tu.y - 148 } };
    }
    if (!d.glucose.capOpen && tu.glucoseMl < 0.8) return { text: 'Chạm vào nắp lọ Glucose 10% để mở nắp.', from: { x: d.glucose.capX, y: d.glucose.capY }, to: null };
    if (tu.glucoseMl < 0.8) return { text: 'Kéo lọ Glucose 10% lên miệng ống nghiệm để thêm khoảng 1 mL.', from: { x: d.glucose.x, y: d.glucose.y }, to: { x: tu.x - 46, y: tu.y - 148 } };
    if (!tu.inBath && !unlocked.b29_silver) return { text: 'Kéo thẳng chiếc ống nghiệm nhúng vào trong cốc nước nóng (70–80°C) và đợi phản ứng tráng bạc.', from: { x: tu.x, y: tu.y }, to: { x: d.beaker.x, y: d.beaker.y - 36 } };
    if (tu.inBath && !unlocked.b29_silver) return { text: 'Đang đun cách thủy (70–80°C)... Quan sát lớp bạc kim loại (Ag) sáng bóng dần phủ lên thành ống nghiệm!', from: null, to: null };
    return { text: 'Tráng bạc thành công! Mở mục "Câu hỏi" ở thanh công cụ để tổng kết bài học.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s;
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
    const d = this.s;
    if (target === 'b29_agno3') { d.agno3.x = nx; d.agno3.y = ny; }
    else if (target === 'b29_nh3') { d.nh3.x = nx; d.nh3.y = ny; }
    else if (target === 'b29_glucose') { d.glucose.x = nx; d.glucose.y = ny; }
    else if (target === 'b29_tube') { d.tube.x = nx; d.tube.y = ny; d.tube.inBath = false; }
  },

  onPointerUp(target, moved, helpers) {
    if (target === 'b29_tube') {
      const tu = this.s.tube, bk = this.s.beaker;
      if (helpers.hitBox(tu.x, tu.y + 40, bk.x, bk.y, 132, 165)) {
        tu.inBath = true;
        LabAudio.playDrop();
        if (!tu.tollensReady || tu.glucoseMl < 0.7) {
          helpers.showToast('Ống nghiệm chưa đủ AgNO₃ + NH₃ tan hết + Glucose để tráng bạc!', 'warn');
        } else {
          helpers.showToast('Đã đặt ống nghiệm vào cốc nước nóng 76°C — đang phản ứng tráng bạc...', 'info');
        }
      }
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s;
    if (helpers.hitBox(p.x, p.y, d.agno3.capX, d.agno3.capY, 42, 34)) return { text: 'Nắp lọ AgNO₃ 1%', x: d.agno3.capX, y: d.agno3.capY - 22, grab: true };
    if (helpers.hitBox(p.x, p.y, d.nh3.capX, d.nh3.capY, 42, 34)) return { text: 'Nắp lọ NH₃ 5%', x: d.nh3.capX, y: d.nh3.capY - 22, grab: true };
    if (helpers.hitBox(p.x, p.y, d.glucose.capX, d.glucose.capY, 42, 34)) return { text: 'Nắp lọ Glucose 10%', x: d.glucose.capX, y: d.glucose.capY - 22, grab: true };
    if (helpers.hitBox(p.x, p.y, d.agno3.x, d.agno3.y, 80, 148)) return { text: 'Dung dịch AgNO₃ 1%', x: d.agno3.x, y: d.agno3.y - 90, grab: true };
    if (helpers.hitBox(p.x, p.y, d.nh3.x, d.nh3.y, 80, 148)) return { text: 'Dung dịch NH₃ 5%', x: d.nh3.x, y: d.nh3.y - 90, grab: true };
    if (helpers.hitBox(p.x, p.y, d.glucose.x, d.glucose.y, 80, 148)) return { text: 'Dung dịch Glucose 10%', x: d.glucose.x, y: d.glucose.y - 90, grab: true };
    if (helpers.hitBox(p.x, p.y, d.tube.x, d.tube.y, 58, 195)) return { text: 'Ống nghiệm (Kéo đặt vào cốc nước nóng)', x: d.tube.x, y: d.tube.y - 110, grab: true };
    if (helpers.hitBox(p.x, p.y, d.beaker.x, d.beaker.y, 130, 145)) return { text: 'Cốc nước nóng cách thủy (70–80°C)', x: d.beaker.x, y: d.beaker.y - 84, grab: false };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s, tu = d.tube, bk = d.beaker;
    if (ad.phase === 0) {
      if (ad.t > 0.65) { d.agno3.capOpen = true; LabAudio.playGlassClick(); ad.phase = 1; ad.t = 0; }
    } else if (ad.phase === 1) {
      d.agno3.x = damp(d.agno3.x, tu.x - 48, 2.8, dt); d.agno3.y = damp(d.agno3.y, tu.y - 148, 2.8, dt);
      if (tu.agno3Ml >= 1.1) { d.nh3.capOpen = true; ad.phase = 2; ad.t = 0; }
    } else if (ad.phase === 2) {
      d.agno3.x = damp(d.agno3.x, d.agno3.hx, 3.2, dt); d.agno3.y = damp(d.agno3.y, d.agno3.hy, 3.2, dt);
      d.nh3.x = damp(d.nh3.x, tu.x - 48, 2.8, dt); d.nh3.y = damp(d.nh3.y, tu.y - 148, 2.8, dt);
      if (tu.tollensReady && ad.t > 1.2) { d.glucose.capOpen = true; ad.phase = 3; ad.t = 0; }
    } else if (ad.phase === 3) {
      d.nh3.x = damp(d.nh3.x, d.nh3.hx, 3.2, dt); d.nh3.y = damp(d.nh3.y, d.nh3.hy, 3.2, dt);
      d.glucose.x = damp(d.glucose.x, tu.x - 48, 2.8, dt); d.glucose.y = damp(d.glucose.y, tu.y - 148, 2.8, dt);
      if (tu.glucoseMl >= 1.1) { ad.phase = 4; ad.t = 0; }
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
    const d = this.s, ag = d.agno3, nh = d.nh3, gl = d.glucose, tu = d.tube, bk = d.beaker;

    const updateBottleCap = (b, dx = -44) => {
      if (b.capOpen) { b.capX = damp(b.capX, b.hx + dx, 6.0, dt); b.capY = damp(b.capY, b.hy + 58, 6.0, dt); }
      else { b.capX = b.x + Math.sin(b.angle || 0) * 74; b.capY = b.y - Math.cos(b.angle || 0) * 74; }
    };

    if (dragTarget !== 'b29_agno3' && !autoActive) { ag.x = damp(ag.x, ag.hx, 4.2, dt); ag.y = damp(ag.y, ag.hy, 4.2, dt); }
    if (dragTarget !== 'b29_nh3' && !autoActive) { nh.x = damp(nh.x, nh.hx, 4.2, dt); nh.y = damp(nh.y, nh.hy, 4.2, dt); }
    if (dragTarget !== 'b29_glucose' && !autoActive) { gl.x = damp(gl.x, gl.hx, 4.2, dt); gl.y = damp(gl.y, gl.hy, 4.2, dt); }
    if (dragTarget !== 'b29_tube' && !autoActive) {
      const tx = tu.inBath ? bk.x : tu.hx;
      const ty = tu.inBath ? bk.y - 26 : tu.hy;
      tu.x = damp(tu.x, tx, 4.2, dt); tu.y = damp(tu.y, ty, 4.2, dt);
    }

    updateBottleCap(ag, -42);
    updateBottleCap(nh, -42);
    updateBottleCap(gl, -42);

    // 1. Pouring AgNO3 1%
    const overAg = !tu.inBath && ag.x > tu.x - 118 && ag.x < tu.x + 82 && ag.y < tu.y - 74;
    if (overAg && ag.capOpen) { ag.angle = damp(ag.angle, 0.9, 5.2, dt); ag.pouring = ag.angle > 0.56; }
    else { ag.angle = damp(ag.angle, 0, 5.8, dt); ag.pouring = false; }

    if (ag.pouring && tu.agno3Ml < 1.3) {
      tu.agno3Ml = Math.min(1.3, tu.agno3Ml + dt * 0.85);
      tu.ml = Math.min(4.2, tu.agno3Ml + tu.nh3Drops * 0.1 + tu.glucoseMl);
      const sx = ag.x + Math.sin(ag.angle) * 74, sy = ag.y - Math.cos(ag.angle) * 74;
      if (Math.random() < 0.7) helpers.spawn({ type: 'drop', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 135, size: 2.8, life: 0.75, decay: 1.35, targetY: tu.y + 84 - tu.ml * 34 });
    }

    // 2. Adding NH3 5% dropwise -> Top-Down Precision Minigame in manual mode!
    nh.dropCooldown = Math.max(0, nh.dropCooldown - dt);
    const overNh = !tu.inBath && nh.x > tu.x - 118 && nh.x < tu.x + 82 && nh.y < tu.y - 74;
    if (overNh && nh.capOpen && !autoActive && dragTarget === 'b29_nh3' && tu.agno3Ml >= 0.6 && !tu.tollensReady && !LabMinigame.active) {
      helpers.cancelDrag();
      nh.x = nh.hx; nh.y = nh.hy; nh.angle = 0;
      LabMinigame.open({
        mode: 'tube_topdown',
        title: 'Nhỏ từ từ NH₃ 5% vào AgNO₃ 1%',
        subtitle: 'Nhìn từ miệng ống nghiệm · Nhỏ đến khi kết tủa nâu xám tan hoàn toàn',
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
            helpers.unlockDiscovery('b29_tollens', 'Điều chế dung dịch phức bạc–ammonia trong suốt');
          }
        }
      });
      return;
    }

    if (overNh && nh.capOpen) {
      nh.angle = damp(nh.angle, 0.92, 5.2, dt);
      if (nh.angle > 0.58 && nh.dropCooldown <= 0 && tu.nh3Drops < 8) {
        nh.dropCooldown = 0.44;
        tu.nh3Drops++;
        tu.ml = Math.min(4.2, tu.agno3Ml + tu.nh3Drops * 0.12 + tu.glucoseMl);
        LabAudio.playDrop();
        const sx = nh.x + Math.sin(nh.angle) * 74, sy = nh.y - Math.cos(nh.angle) * 74;
        helpers.spawn({ type: 'drop', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 135, size: 2.8, life: 0.75, decay: 1.35, targetY: tu.y + 84 - tu.ml * 34 });

        if (tu.agno3Ml >= 0.6) {
          if (tu.nh3Drops <= 3) {
            tu.targetCloud = Math.min(1.0, tu.nh3Drops * 0.36);
            if (tu.nh3Drops === 2) helpers.showToast('Xuất hiện kết tủa nâu xám! Tiếp tục nhỏ thêm NH₃ 5% cho tan hết...', 'info');
          } else {
            tu.targetCloud = Math.max(0, 1.0 - (tu.nh3Drops - 3) * 0.36);
            if (tu.nh3Drops >= 6 && !tu.tollensReady) {
              tu.tollensReady = true;
              tu.targetCloud = 0;
              helpers.unlockDiscovery('b29_tollens', 'Điều chế dung dịch phức bạc–ammonia trong suốt');
            }
          }
        }
      }
    } else {
      nh.angle = damp(nh.angle, 0, 5.8, dt);
    }
    tu.cloudiness = damp(tu.cloudiness, tu.targetCloud, 2.4, dt);

    // 3. Pouring Glucose 10%
    const overGl = !tu.inBath && gl.x > tu.x - 118 && gl.x < tu.x + 82 && gl.y < tu.y - 74;
    if (overGl && gl.capOpen) { gl.angle = damp(gl.angle, 0.9, 5.2, dt); gl.pouring = gl.angle > 0.56; }
    else { gl.angle = damp(gl.angle, 0, 5.8, dt); gl.pouring = false; }

    if (gl.pouring && tu.glucoseMl < 1.3) {
      if (tu.agno3Ml >= 0.6 && !tu.tollensReady && helpers.canEaster()) {
        helpers.setEasterCooldown(3.0);
        helpers.showEasterBanner('Thiếu bước hòa tan bằng NH₃!', 'Em cần nhỏ từ từ NH₃ 5% vào AgNO₃ 1% đến khi kết tủa tan hoàn toàn trước khi cho Glucose để tráng bạc đẹp nhất!');
        helpers.unlockEasterEgg('silver_no_nh3');
      }
      tu.glucoseMl = Math.min(1.3, tu.glucoseMl + dt * 0.85);
      tu.ml = Math.min(4.2, tu.agno3Ml + tu.nh3Drops * 0.12 + tu.glucoseMl);
      const sx = gl.x + Math.sin(gl.angle) * 74, sy = gl.y - Math.cos(gl.angle) * 74;
      if (Math.random() < 0.7) helpers.spawn({ type: 'drop', x: sx, y: sy + 4, vx: (tu.x - sx) * 2.0, vy: 135, size: 2.8, life: 0.75, decay: 1.35, targetY: tu.y + 84 - tu.ml * 34 });
    }

    LabAudio.setPour(ag.pouring || gl.pouring);
    LabAudio.setFizz(false);
    LabAudio.setFlame(false);

    // Gentle rising steam wisps above hot water bath beaker (70–80°C)
    if (Math.random() < 0.16) {
      helpers.spawn({
        type: 'steam',
        x: bk.x + (Math.random() - 0.5) * 80, y: bk.y - 52,
        vx: (Math.random() - 0.5) * 10, vy: -(18 + Math.random() * 14),
        size: 8 + Math.random() * 6, life: 0.78, decay: 0.45
      });
    }

    // 4. Silver Mirror Reaction in Hot Water Bath (70-80°C, smooth ~6s representing 5 min!)
    if (tu.inBath && tu.tollensReady && tu.glucoseMl >= 0.7 && tu.silverMirror < 1.0) {
      tu.bathTime = Math.min(5.0, tu.bathTime + dt * 0.82); // 0 -> 5.0 phút (~6.1s real time)
      tu.silverMirror = Math.min(1.0, Math.max(0, (tu.bathTime - 0.6) / 4.2));
      if (tu.silverMirror >= 0.85 && !tu.done) {
        tu.done = true;
        LabAudio.playQuizChime(true);
        helpers.unlockDiscovery('b29_silver', 'Phản ứng tráng bạc: tạo lớp bạc kim loại (Ag) sáng bóng');
        helpers.unlockEasterEgg('silver_mirror_master');
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const d = this.s, tu = d.tube, bk = d.beaker;
    const agOpts = { labelMain: 'AgNO₃', formula: 'Silver nitrate', subNote: '1% · Lọ nâu', accent: '#d97706', amber: true, scale: 0.88, capColor1: '#1e293b', capColor2: '#475569', capColor3: '#0f172a' };
    const nhOpts = { labelMain: 'NH₃', formula: 'Ammonia', subNote: '5%', accent: '#06b6d4', scale: 0.88, capColor1: '#0e7490', capColor2: '#22d3ee', capColor3: '#155e75' };
    const glOpts = { labelMain: 'GLUCOSE', formula: 'C₆H₁₂O₆', subNote: '10%', accent: '#10b981', scale: 0.88, capColor1: '#047857', capColor2: '#34d399', capColor3: '#064e3b' };

    // Wooden stand spot at tube home position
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

    // Hot Water Bath Beaker BACK layer (so immersed test tube draws realistically inside!)
    drawHotWaterBeakerBack(ctx, bk, isDark);

    // Draw test tube (if resting in bath or on stand, draw behind front beaker glass)
    if (dragTarget !== 'b29_tube') {
      ctx.save();
      ctx.translate(tu.x, tu.y);
      drawTestTubeContents(ctx, tu, isDark);
      ctx.restore();
    }

    // Volume readout pill below wooden stand when tube has liquid
    if (tu.ml > 0.05 && !tu.inBath) {
      drawReadoutPill(ctx, tu.hx, tu.hy + 132, tu.ml.toFixed(1) + ' mL', 'normal', isDark, 74);
    }

    // Hot Water Bath Beaker FRONT glass & graduations
    drawHotWaterBeakerFront(ctx, bk, isDark);

    // Reaction timer / Silver Mirror status pill above beaker when tube is bathing
    if (tu.inBath && tu.tollensReady && tu.glucoseMl >= 0.7) {
      const lbl = tu.silverMirror >= 0.95
        ? 'Tráng bạc hoàn tất (Ag)'
        : `Đun cách thủy · ${tu.bathTime.toFixed(1)} / 5.0 phút`;
      drawReadoutPill(ctx, bk.x, bk.y - 122, lbl, tu.silverMirror >= 0.95 ? 'success' : 'hot', isDark, 175);
    }

    // Reagent bottles (non-dragged first)
    if (dragTarget !== 'b29_agno3') drawReagentBottle(ctx, d.agno3, agOpts, isDark);
    if (dragTarget !== 'b29_nh3') drawReagentBottle(ctx, d.nh3, nhOpts, isDark);
    if (dragTarget !== 'b29_glucose') drawReagentBottle(ctx, d.glucose, glOpts, isDark);

    // Active dragged item on top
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
