/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 7 · Chương 6: Từ
   - LabVL7B18: Bài 18 — Nam châm (TN 2: Kim nam châm tự do chỉ hướng Bắc – Nam)
   - LabVL7B19: Bài 19 — Từ trường (I. Oersted, II. Từ phổ, III. Đường sức từ)
   ========================================================================== */

function _vl7DipoleAngle(rx, ry, poleX = 115, soft = 450) {
  const dx1 = rx + poleX, dy1 = ry, r1 = Math.pow(dx1 * dx1 + dy1 * dy1 + soft, 1.5);
  const dx2 = rx - poleX, dy2 = ry, r2 = Math.pow(dx2 * dx2 + dy2 * dy2 + soft, 1.5);
  return Math.atan2(dy1 / r1 - dy2 / r2, dx1 / r1 - dx2 / r2);
}

const LabVL7B18 = {
  s: {},

  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = {
        cx: 500, cy: 275,
        angle: 0,       // 0 rad = Bắc (trên) - Nam (dưới)
        vel: 0,
        _lastPtrAng: null,
        pushed: false,
        snapped0: true,
        run: { pushed: false, returned: false }
      };
    }
  },

  getChecklist() {
    const r = this.s.tn1.run;
    return [
      { label: 'Đẩy nhẹ (chạm hoặc kéo xoay) kim nam châm lệch khỏi hướng ban đầu', done: !!r.pushed },
      { label: 'Buông tay quan sát kim tự quay về đúng hướng Bắc – Nam', done: !!r.returned }
    ];
  },

  isCompleted(expId, unlocked) { return !!unlocked.vl7_b18_compass; },

  getNextStep() {
    const d = this.s.tn1, r = d.run;
    if (!r.pushed) return { text: 'Kéo xoay nhẹ kim nam châm lệch khỏi hướng rồi thả tay.', from: { x: d.cx, y: d.cy }, to: { x: d.cx + 95, y: d.cy - 40 } };
    if (!r.returned) return { text: 'Quan sát kim nam châm tự quay về hướng Bắc – Nam...', from: null, to: null };
    return { text: 'Hoàn thành! Kim nam châm tự do luôn chỉ hướng Bắc – Nam.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s.tn1;
    if (helpers.hitBox(p.x, p.y, d.cx, d.cy, 240 * pad, 240 * pad)) {
      const dx = p.x - d.cx, dy = -(p.y - d.cy);
      d._lastPtrAng = (dx * dx + dy * dy >= 196) ? Math.atan2(dx, dy) : null;
      return { target: 'vl7_b18_needle', obj: { x: p.x, y: p.y } };
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target !== 'vl7_b18_needle') return;
    if (!Number.isFinite(nx) || !Number.isFinite(ny)) return;
    const d = this.s.tn1;
    const dx = nx - d.cx, dy = -(ny - d.cy);
    if (dx * dx + dy * dy < 324) return;
    const ptrAng = Math.atan2(dx, dy);
    if (!Number.isFinite(ptrAng)) return;
    if (d._lastPtrAng === null) {
      d._lastPtrAng = ptrAng;
      return;
    }
    let dAng = ptrAng - d._lastPtrAng;
    dAng = ((dAng + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    dAng = Math.max(-0.45, Math.min(0.45, dAng));
    d._lastPtrAng = ptrAng;
    const raw = d.angle + dAng;
    d.angle = ((raw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    d.vel = 0;
    if (Math.abs(d.angle) > 0.25) {
      d.pushed = true;
      d.run.pushed = true;
    }
  },

  onPointerUp(target, moved) {
    if (target !== 'vl7_b18_needle') return;
    const d = this.s.tn1;
    d._lastPtrAng = null;
    if (!moved) {
      d.vel = 4.6;
      d.pushed = true;
      d.run.pushed = true;
      LabAudio.playGlassClick();
    } else {
      const normA = Math.abs(((d.angle + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI);
      if (normA > 0.25) {
        d.pushed = true;
        d.run.pushed = true;
        if (normA > Math.PI - 0.08) d.vel += 0.45;
      }
    }
  },

  onHover(expId, p, helpers) {
    const d = this.s.tn1;
    if (helpers.hitBox(p.x, p.y, d.cx, d.cy, 195, 195)) {
      return { text: 'Kim nam châm tự do (Chạm đẩy nhẹ hoặc kéo xoay)', x: d.cx, y: d.cy - 125, grab: true };
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s.tn1;
    if (!d.run.pushed) {
      d.vel = 5.2; d.pushed = true; d.run.pushed = true; LabAudio.playGlassClick();
      return;
    }
    if (d.run.returned) helpers.stopAutoDemo();
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s.tn1;
    if (dragTarget !== 'vl7_b18_needle') {
      // Restoring magnetic torque toward angle = 0 (North-South)
      let a = ((d.angle + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      if (Math.abs(Math.abs(a) - Math.PI) < 0.04 && Math.abs(d.vel) < 0.05) {
        d.vel += 0.35;
      }
      const accel = -14.0 * Math.sin(a) - 2.3 * d.vel;
      d.vel += accel * dt;
      a += d.vel * dt;
      d.angle = a;
      if (d.pushed && Math.abs(a) < 0.04 && Math.abs(d.vel) < 0.12) {
        if (!d.snapped0) {
          d.snapped0 = true;
          LabAudio.playGlassClick();
        }
        d.angle = 0;
        d.vel = 0;
        if (!d.run.returned) {
          d.run.returned = true;
          helpers.unlock('vl7_b18_compass', 'Kim nam châm tự do luôn tự định hướng theo phương Bắc – Nam!');
        }
      } else if (Math.abs(a) > 0.08) {
        d.snapped0 = false;
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const d = this.s.tn1;
    ctx.save();
    ctx.translate(d.cx, d.cy);

    // Compass rose background ring
    ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.38)' : 'rgba(71,85,105,0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 148, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(0, -148); ctx.lineTo(0, 148); ctx.moveTo(-148, 0); ctx.lineTo(148, 0); ctx.stroke();
    ctx.setLineDash([]);

    // 0 deg North-South snap detent indicator
    if (Math.abs(d.angle) < 0.05) {
      ctx.strokeStyle = '#10b981';
      ctx.fillStyle = 'rgba(16,185,129,0.18)';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, -148, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 148, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Cardinal directions
    ctx.font = `800 15px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ef4444'; ctx.fillText('BẮC (N)', 0, -166);
    ctx.fillStyle = '#3b82f6'; ctx.fillText('NAM (S)', 0, 166);
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.fillText('TÂY', -176, 0); ctx.fillText('ĐÔNG', 178, 0);

    // Stand base
    ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();

    // Rotating needle
    ctx.save();
    ctx.rotate(d.angle);
    // North half (Red)
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.moveTo(0, -124); ctx.lineTo(16, 0); ctx.lineTo(-16, 0); ctx.closePath(); ctx.fill();
    // South half (Blue)
    ctx.fillStyle = '#2563eb';
    ctx.beginPath(); ctx.moveTo(0, 124); ctx.lineTo(16, 0); ctx.lineTo(-16, 0); ctx.closePath(); ctx.fill();
    // Letters on needle
    ctx.fillStyle = '#ffffff'; ctx.font = `800 13px ${FONT}`;
    ctx.fillText('N', 0, -52); ctx.fillText('S', 0, 54);
    // Pivot pin
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    ctx.restore();
    if (d.run.returned) {
      drawReadoutPill(ctx, d.cx, d.cy + 194, 'Vị trí 0° · Cân bằng hướng Bắc – Nam ✓', 'success', isDark, 235);
    } else if (d.pushed) {
      drawReadoutPill(ctx, d.cx, d.cy + 194, 'Đang tự quay về phương Bắc – Nam (0°)...', 'normal', isDark, 240);
    }
  }
};

const LabVL7B19 = {
  s: {},

  init(expId) {
    if (!expId || expId === 'tn1') {
      this.s.tn1 = {
        switchOn: false,
        needleAngle: 0,
        mgDone: false,
        run: { closed: false, deflected: false }
      };
    }
    if (!expId || expId === 'tn2') {
      // Pre-generate iron filings positions with modulo-π normalized target angles
      const filings = [];
      for (let i = 0; i < 240; i++) {
        const rx = (Math.random() - 0.5) * 440;
        const ry = (Math.random() - 0.5) * 230;
        const rawAng = _vl7DipoleAngle(rx, ry, 110, 400);
        const targetAng = ((rawAng % Math.PI) + Math.PI) % Math.PI;
        filings.push({ x: rx, y: ry, ang: Math.random() * Math.PI, targetAng });
      }
      this.s.tn2 = {
        plateOn: false,
        sprinkled: false,
        tapped: 0,
        shaker: { x: 825, y: 315, hx: 825, hy: 315 },
        filings,
        run: { plateOn: false, sprinkled: false, tapped: false }
      };
    }
    if (!expId || expId === 'tn3') {
      // Compute 3 measurement spots directly on the outer top cubic Bézier curve (h = -115)
      // and compute each spot's arrow angle with the exact same dipole formula as the live compass
      const curvePt = (t) => {
        const u = 1 - t;
        const rx = u * u * u * (-115) + 3 * u * u * t * (-180) + 3 * u * t * t * 180 + t * t * t * 115;
        const ry = u * u * u * (-18) + 3 * u * u * t * (-115 * 1.45) + 3 * u * t * t * (-115 * 1.45) + t * t * t * (-18);
        return { x: 500 + rx, y: 310 + ry, ang: _vl7DipoleAngle(rx, ry, 115, 450), visited: false };
      };
      this.s.tn3 = {
        traced: false,
        compass: { x: 820, y: 330, hx: 820, hy: 330, angle: 0 },
        spots: [curvePt(0.24), curvePt(0.5), curvePt(0.76)],
        run: { traced: false, allMarked: false }
      };
    }
  },

  getChecklist(expId) {
    if (expId === 'tn1') {
      const r = this.s.tn1.run;
      return [
        { label: 'Chạm đóng công tắc K để cho dòng điện chạy qua dây dẫn AB', done: !!r.closed },
        { label: 'Quan sát kim nam châm bị lệch khỏi vị trí song song ban đầu', done: !!r.deflected }
      ];
    }
    if (expId === 'tn2') {
      const r = this.s.tn2.run;
      return [
        { label: 'Chạm đặt tấm nhựa trong lên phía trên thanh nam châm', done: !!r.plateOn },
        { label: 'Kéo lọ mạt sắt rắc đều một lớp mỏng lên tấm nhựa', done: !!r.sprinkled },
        { label: 'Chạm gõ nhẹ vào tấm nhựa để hiện rõ hình ảnh từ phổ', done: !!r.tapped }
      ];
    }
    const r = this.s.tn3.run;
    return [
      { label: 'Chạm vào tấm nhựa có từ phổ để tô bút màu các đường sức từ nối 2 cực', done: !!r.traced },
      { label: 'Kéo kim nam châm nhỏ qua 3 vị trí trên đường sức từ để đánh dấu chiều', done: !!r.allMarked }
    ];
  },

  isCompleted(expId, unlocked) {
    if (expId === 'tn1') return !!unlocked.vl7_b19_oersted;
    if (expId === 'tn2') return !!unlocked.vl7_b19_spectrum;
    return !!unlocked.vl7_b19_lines;
  },

  getNextStep(expId) {
    if (expId === 'tn1') {
      const d = this.s.tn1;
      if (d.run.deflected) return { text: 'Hoàn thành! Khi đóng công tắc K, dòng điện sinh ra từ trường làm kim nam châm bị lệch.', from: null, to: null };
      if (!d.switchOn) return { text: 'Chạm vào công tắc K để đóng mạch điện và quan sát kim nam châm dưới dây AB.', from: { x: 648, y: 390 }, to: null };
      return { text: 'Quan sát kim nam châm bên dưới dây dẫn AB đang bị lệch...', from: null, to: null };
    }
    if (expId === 'tn2') {
      const d = this.s.tn2;
      if (!d.plateOn) return { text: 'Chạm vào thanh nam châm ở giữa bàn để đặt tấm nhựa trong lên trên.', from: { x: 460, y: 310 }, to: null, allowRadius: 235 };
      if (!d.sprinkled) return { text: 'Kéo lọ mạt sắt sang phía trên tấm nhựa trong để rắc đều mạt sắt.', from: { x: d.shaker.x, y: d.shaker.y }, to: { x: 460, y: 260 } };
      if (!d.run.tapped) return { text: 'Chạm vào tấm nhựa để gõ nhẹ cho các mạt sắt sắp xếp thành hình ảnh từ phổ.', from: { x: 460, y: 310 }, to: null, allowRadius: 235 };
      return { text: 'Hoàn thành! Mạt sắt xếp thành các đường cong nối hai cực, dày đặc ở gần hai cực nam châm.', from: null, to: null };
    }
    const d = this.s.tn3;
    if (!d.traced) return { text: 'Chạm tấm nhựa có từ phổ để tô các đường sức từ.', from: { x: 500, y: 310 }, to: null, allowRadius: 245 };
    const nextSpot = d.spots.find(sp => !sp.visited);
    if (nextSpot) return { text: 'Kéo kim nam châm nhỏ đặt vào chấm tròn trên đường sức từ.', from: { x: d.compass.x, y: d.compass.y }, to: { x: nextSpot.x, y: nextSpot.y } };
    return { text: 'Hoàn thành! Chiều đường sức từ đi ra từ cực Bắc (N) và đi vào cực Nam (S) của nam châm.', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, 650, 390, 120 * pad, 85 * pad)) {
        d.switchOn = !d.switchOn;
        if (d.switchOn) d.run.closed = true;
        LabAudio.playGlassClick();
        return { consumed: true };
      }
      return null;
    }
    if (expId === 'tn2') {
      if (d.plateOn && helpers.hitBox(p.x, p.y, d.shaker.x, d.shaker.y, 85 * pad, 125 * pad)) {
        return { target: 'vl7_shaker', obj: d.shaker };
      }
      if (!d.plateOn && helpers.hitBox(p.x, p.y, 460, 310, 360 * pad, 210 * pad)) {
        d.plateOn = true; d.run.plateOn = true; LabAudio.playGlassClick();
        helpers.showToast('Đã đặt tấm nhựa trong lên thanh nam châm! Kéo lọ mạt sắt để rắc đều.', 'info');
        return { consumed: true };
      }
      if (d.plateOn && d.sprinkled && helpers.hitBox(p.x, p.y, 460, 310, 440 * pad, 240 * pad)) {
        d.tapped = Math.min(1, d.tapped + 0.55);
        LabAudio.playGlassClick();
        if (d.tapped >= 0.95 && !d.run.tapped) {
          d.run.tapped = true;
          helpers.unlock('vl7_b19_spectrum', 'Các mạt sắt sắp xếp thành những đường cong nối hai cực tạo thành từ phổ!');
        }
        return { consumed: true };
      }
      return null;
    }
    if (expId === 'tn3') {
      if (helpers.hitBox(p.x, p.y, d.compass.x, d.compass.y, 90 * pad, 90 * pad)) {
        return { target: 'vl7_mini_compass', obj: d.compass };
      }
      if (!d.traced && helpers.hitBox(p.x, p.y, 500, 310, 460 * pad, 250 * pad)) {
        d.traced = true; d.run.traced = true; LabAudio.playGlassClick();
        helpers.showToast('Đã tô xong các đường sức từ! Kéo kim nam châm nhỏ lên 3 vị trí để xác định chiều.', 'info');
        return { consumed: true };
      }
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'vl7_shaker') { this.s.tn2.shaker.x = nx; this.s.tn2.shaker.y = ny; }
    else if (target === 'vl7_mini_compass') { this.s.tn3.compass.x = nx; this.s.tn3.compass.y = ny; }
  },

  onPointerUp() {},

  onHover(expId, p, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1' && helpers.hitBox(p.x, p.y, 650, 390, 110, 80)) {
      return { text: d.switchOn ? 'Công tắc K đang đóng (Chạm để mở)' : 'Công tắc K đang mở (Chạm để đóng)', x: 650, y: 340, grab: true };
    }
    if (expId === 'tn2') {
      if (d.plateOn && helpers.hitBox(p.x, p.y, d.shaker.x, d.shaker.y, 80, 120)) return { text: 'Lọ mạt sắt — Kéo rắc đều lên tấm nhựa', x: d.shaker.x, y: d.shaker.y - 72, grab: true };
      if (!d.plateOn && helpers.hitBox(p.x, p.y, 460, 310, 340, 200)) return { text: 'Chạm để đặt tấm nhựa trong lên nam châm', x: 460, y: 205, grab: true };
      if (d.sprinkled && !d.run.tapped && helpers.hitBox(p.x, p.y, 460, 310, 420, 230)) return { text: 'Chạm để gõ nhẹ tấm nhựa tạo từ phổ', x: 460, y: 190, grab: true };
    }
    if (expId === 'tn3') {
      if (helpers.hitBox(p.x, p.y, d.compass.x, d.compass.y, 84, 84)) return { text: 'Kim nam châm nhỏ — Kéo đặt lên 3 chấm tròn', x: d.compass.x, y: d.compass.y - 52, grab: true };
      if (!d.traced && helpers.hitBox(p.x, p.y, 500, 310, 440, 240)) return { text: 'Chạm để dùng bút màu tô dọc các đường mạt sắt', x: 500, y: 185, grab: true };
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      if (!d.switchOn && ad.t >= 0.45) { d.switchOn = true; d.run.closed = true; LabAudio.playGlassClick(); return; }
      if (d.run.deflected) helpers.stopAutoDemo();
    } else if (expId === 'tn2') {
      if (!d.plateOn) {
        if (ad.t < 0.45) return;
        d.plateOn = true; d.run.plateOn = true; LabAudio.playGlassClick(); return;
      }
      if (!d.sprinkled) {
        d.shaker.x = damp(d.shaker.x, 460, 4.5, dt); d.shaker.y = damp(d.shaker.y, 260, 4.5, dt);
        return;
      }
      d.shaker.x = damp(d.shaker.x, d.shaker.hx, 5.5, dt); d.shaker.y = damp(d.shaker.y, d.shaker.hy, 5.5, dt);
      if (!d.run.tapped) {
        if (Math.hypot(d.shaker.x - d.shaker.hx, d.shaker.y - d.shaker.hy) > 36) return;
        d.tapped = Math.min(1, d.tapped + dt * 1.4);
        if (d.tapped >= 0.99) {
          d.tapped = 1; d.run.tapped = true; LabAudio.playGlassClick();
          helpers.unlock('vl7_b19_spectrum', 'Các mạt sắt sắp xếp thành những đường cong nối hai cực tạo thành từ phổ!');
        }
        return;
      }
      helpers.stopAutoDemo();
    } else {
      if (!d.traced) {
        if (ad.t < 0.5) return;
        d.traced = true; d.run.traced = true; LabAudio.playGlassClick(); return;
      }
      const sp = d.spots.find(s => !s.visited);
      if (sp) { d.compass.x = damp(d.compass.x, sp.x, 4.8, dt); d.compass.y = damp(d.compass.y, sp.y, 4.8, dt); return; }
      d.compass.x = damp(d.compass.x, d.compass.hx, 5.5, dt); d.compass.y = damp(d.compass.y, d.compass.hy, 5.5, dt);
      if (Math.hypot(d.compass.x - d.compass.hx, d.compass.y - d.compass.hy) < 16) {
        helpers.stopAutoDemo();
      }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      const target = d.switchOn ? 0.88 : 0;
      d.needleAngle = damp(d.needleAngle, target, 6.5, dt);
      if (d.switchOn && Math.abs(d.needleAngle - target) < 0.08 && !d.run.deflected) {
        d.run.deflected = true;
        helpers.unlock('vl7_b19_oersted', 'Thí nghiệm Oersted: Dây dẫn có dòng điện tạo ra từ trường làm lệch kim nam châm!');
        if (!autoActive && helpers.minigameEnabled && !LabMinigame.active && !d.mgDone) {
          d.mgDone = true;
          helpers.cancelDrag();
          LabMinigame.open({
            mode: 'circuit_closeup',
            title: 'Chốt góc lệch kim nam châm (Oersted)',
            subtitle: 'Chạm nút khi vạch trượt vào vùng xanh để ghi nhận chiều lệch kim nam châm',
            actionLabel: 'CHỐT GÓC LỆCH',
            hitText: 'Chính xác! Dòng điện tạo ra từ trường làm lệch kim nam châm!',
            needed: 1,
            speed: 0.85,
            zoneWidth: 0.30,
            onDismiss: () => { d.mgDone = true; },
            onComplete: () => { d.mgDone = true; }
          });
        }
      }
    } else if (expId === 'tn2') {
      if (d.plateOn && !d.sprinkled && Math.abs(d.shaker.x - 460) < 165 && Math.abs(d.shaker.y - 300) < 120) {
        d.sprinkled = true; d.run.sprinkled = true; LabAudio.playDrop();
        helpers.showToast('Đã rắc đều mạt sắt! Chạm vào tấm nhựa để gõ nhẹ.', 'info');
      }
      if (dragTarget !== 'vl7_shaker' && !autoActive) {
        d.shaker.x = damp(d.shaker.x, d.shaker.hx, 5.5, dt); d.shaker.y = damp(d.shaker.y, d.shaker.hy, 5.5, dt);
      }
    } else {
      const c = d.compass;
      // Align mini compass with magnetic dipole field at its position
      c.angle = _vl7DipoleAngle(c.x - 500, c.y - 310, 115, 450);

      if (d.traced) {
        d.spots.forEach(sp => {
          if (!sp.visited && Math.hypot(c.x - sp.x, c.y - sp.y) < 42) {
            sp.visited = true; LabAudio.playGlassClick();
          }
        });
        if (d.spots.every(sp => sp.visited) && !d.run.allMarked) {
          d.run.allMarked = true;
          helpers.unlock('vl7_b19_lines', 'Chiều đường sức từ: đi ra từ cực Bắc (N) và đi vào cực Nam (S)!');
        }
      }
      if (dragTarget !== 'vl7_mini_compass' && !autoActive) {
        c.x = damp(c.x, c.hx, 4.5, dt); c.y = damp(c.y, c.hy, 4.5, dt);
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const d = this.s[expId];
    if (expId === 'tn1') {
      // Oersted circuit
      ctx.save();
      // Wires
      ctx.strokeStyle = d.switchOn ? '#ef4444' : (isDark ? '#94a3b8' : '#475569');
      ctx.lineWidth = 4; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(250, 390); ctx.lineTo(250, 225); ctx.lineTo(750, 225);
      ctx.lineTo(750, 390); ctx.lineTo(676, 390);
      ctx.moveTo(620, 390); ctx.lineTo(397, 390);
      ctx.moveTo(313, 390); ctx.lineTo(250, 390);
      ctx.stroke();

      drawPhysBattery(ctx, 355, 390, 'Pin 3 V', isDark);
      drawPhysSwitch(ctx, 648, 390, d.switchOn, null, isDark);

      // Wire AB label
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('A', 350, 206); ctx.fillText('B', 650, 206);
      ctx.fillText(d.switchOn ? 'Dòng điện chạy qua dây dẫn AB → có từ trường!' : 'Dây dẫn AB song song kim nam châm', 500, 168);

      // Compass underneath wire AB
      ctx.save(); ctx.translate(500, 290);
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.45)' : 'rgba(71,85,105,0.35)';
      ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.stroke();
      ctx.rotate(d.needleAngle);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(0, -11); ctx.lineTo(0, 11); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.moveTo(64, 0); ctx.lineTo(0, -11); ctx.lineTo(0, 11); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = `800 10px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('N', -26, 0); ctx.fillText('S', 26, 0);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      ctx.restore();
      return;
    }

    const cx = expId === 'tn2' ? 460 : 500, cy = 310;
    const drawMagnetBase = () => {
      ctx.fillStyle = '#ef4444'; roundRect(ctx, -130, -24, 130, 48, [8, 0, 0, 8], true, false);
      ctx.fillStyle = '#2563eb'; roundRect(ctx, 0, -24, 130, 48, [0, 8, 8, 0], true, false);
      ctx.fillStyle = '#ffffff'; ctx.font = `800 18px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('N', -68, 0); ctx.fillText('S', 68, 0);
    };

    if (expId === 'tn2') {
      ctx.save(); ctx.translate(cx, cy);
      drawMagnetBase();
      if (d.plateOn) {
        ctx.fillStyle = isDark ? 'rgba(226, 232, 240, 0.14)' : 'rgba(255, 255, 255, 0.52)';
        ctx.strokeStyle = isDark ? 'rgba(226, 232, 240, 0.5)' : 'rgba(100, 116, 139, 0.45)';
        ctx.lineWidth = 2;
        roundRect(ctx, -245, -135, 490, 270, 14, true, true);
      }
      if (d.sprinkled) {
        ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.lineWidth = 2;
        ctx.beginPath();
        const filings = d.filings, tap = d.tapped;
        for (let i = 0; i < filings.length; i++) {
          const f = filings[i];
          const diff = (((f.targetAng - f.ang) % Math.PI) + Math.PI * 1.5) % Math.PI - Math.PI * 0.5;
          const ang = f.ang + diff * tap;
          const dx = Math.cos(ang) * 5.5, dy = Math.sin(ang) * 5.5;
          ctx.moveTo(f.x - dx, f.y - dy);
          ctx.lineTo(f.x + dx, f.y + dy);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Iron filings shaker
      const sh = d.shaker;
      ctx.save(); ctx.translate(sh.x, sh.y);
      ctx.fillStyle = isDark ? '#334155' : '#e2e8f0';
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 2.2;
      roundRect(ctx, -28, -42, 56, 86, 12, true, true);
      ctx.fillStyle = '#475569'; ctx.fillRect(-20, -56, 40, 16);
      ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Mạt sắt', 0, 5);
      ctx.restore();
    } else {
      // tn3: Magnetic field lines + mini compass
      ctx.save(); ctx.translate(cx, cy);
      drawMagnetBase();
      ctx.fillStyle = isDark ? 'rgba(226, 232, 240, 0.12)' : 'rgba(255, 255, 255, 0.45)';
      ctx.strokeStyle = isDark ? 'rgba(226, 232, 240, 0.45)' : 'rgba(100, 116, 139, 0.4)';
      ctx.lineWidth = 2;
      roundRect(ctx, -255, -145, 510, 290, 14, true, true);

      // Field lines (dashed before traced, solid colorful after traced)
      ctx.strokeStyle = d.traced ? '#0ea5e9' : (isDark ? 'rgba(148,163,184,0.45)' : 'rgba(71,85,105,0.38)');
      ctx.lineWidth = d.traced ? 2.6 : 1.6;
      if (!d.traced) ctx.setLineDash([4, 6]);
      [-115, -72, 72, 115].forEach(h => {
        ctx.beginPath();
        ctx.moveTo(-115, h > 0 ? 18 : -18);
        ctx.bezierCurveTo(-180, h * 1.45, 180, h * 1.45, 115, h > 0 ? 18 : -18);
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.restore();

      // 3 measurement spots
      if (d.traced) {
        d.spots.forEach(sp => {
          ctx.save(); ctx.translate(sp.x, sp.y);
          ctx.strokeStyle = sp.visited ? '#10b981' : '#f59e0b';
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.stroke();
          if (sp.visited) {
            ctx.rotate(sp.ang);
            ctx.fillStyle = '#10b981';
            ctx.beginPath(); ctx.moveTo(11, 0); ctx.lineTo(-7, -7); ctx.lineTo(-7, 7); ctx.closePath(); ctx.fill();
          }
          ctx.restore();
        });
      }

      // Draggable mini compass
      const c = d.compass;
      ctx.save(); ctx.translate(c.x, c.y);
      ctx.fillStyle = isDark ? 'rgba(15,23,42,0.88)' : 'rgba(255,255,255,0.92)';
      ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.rotate(c.angle);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(0, -6.5); ctx.lineTo(0, 6.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(0, -6.5); ctx.lineTo(0, 6.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = `800 8px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('N', 8, 0); ctx.fillText('S', -8, 0);
      ctx.restore();
    }
  }
};
