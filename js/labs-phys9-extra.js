/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 9 (Mở rộng theo docs/TONG_HOP_KHTN_6_9_KNTT.md)
   5 bài · 7 thí nghiệm:
   - vl9_b5   (tn1):      Khúc xạ ánh sáng
   - vl9_b6   (tn1):      Phản xạ toàn phần
   - vl9_b7   (tn1):      Tán sắc ánh sáng qua lăng kính
   - vl9_b8_9 (tn1, tn2): Thấu kính (TKHT/TKPK) & Đo tiêu cự Silbermann
   - vl9_b14  (tn1, tn2): Cảm ứng điện từ & Tạo dòng điện xoay chiều
   ========================================================================== */

const LabPhys9Extra = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'vl9_b5'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'vl9_b5') this.s.vl9_b5_tn1 = { i: 40, tested: { 20: false, 40: false, 60: false }, run: { done: false } };
    if (!only || only === 'vl9_b6') this.s.vl9_b6_tn1 = { i: 25, tir: false, run: { done: false } };
    if (!only || only === 'vl9_b7') this.s.vl9_b7_tn1 = { lampOn: false, prismIn: false, run: { done: false } };
    if (!only || only === 'vl9_b8_9') {
      this.s.vl9_b8_9_tn1 = { lens: 'conv', tested: { conv: false, div: false }, run: { done: false } };
      this.s.vl9_b8_9_tn2 = { d: 14, found: false, run: { done: false } }; // 2f = 20 cm
    }
    if (!only || only === 'vl9_b14') {
      this.s.vl9_b14_tn1 = { magX: 280, vel: 0, swings: 0, run: { done: false } };
      this.s.vl9_b14_tn2 = { spinning: false, phase: 0, t: 0, run: { done: false } };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    if (lid === 'vl9_b5') return [
      { label: 'Đo góc khúc xạ tại góc tới i = 20°', done: d.tested[20] },
      { label: 'Đo góc khúc xạ tại góc tới i = 40°', done: d.tested[40] },
      { label: 'Đo góc khúc xạ tại góc tới i = 60°', done: d.tested[60] }
    ];
    if (lid === 'vl9_b6') return [{ label: 'Tăng góc tới i ≥ 42° để quan sát phản xạ toàn phần', done: d.run.done }];
    if (lid === 'vl9_b7') return [
      { label: 'Bật đèn sáng trắng', done: d.lampOn || d.run.done },
      { label: 'Đặt lăng kính thu dải màu cầu vồng', done: d.prismIn || d.run.done }
    ];
    if (lid === 'vl9_b8_9') {
      if (expId === 'tn1') return [
        { label: 'Thử thấu kính hội tụ (TKHT)', done: d.tested.conv },
        { label: 'Thử thấu kính phân kì (TKPK)', done: d.tested.div }
      ];
      return [{ label: 'Chỉnh khoảng cách vật d = d′ = 2f = 20 cm → f = 10 cm', done: d.run.done }];
    }
    if (lid === 'vl9_b14') {
      if (expId === 'tn1') return [
        { label: 'Đưa thanh nam châm di chuyển gần/trong cuộn dây', done: d.swings > 0.25 || d.run.done },
        { label: 'Đưa ra vào liên tục làm kim điện kế lệch rõ rệt', done: d.run.done }
      ];
      return [
        { label: 'Bật quay nam châm trước cuộn dây', done: d.spinning || d.t > 0 || d.run.done },
        { label: 'Quan sát 2 đèn LED sáng luân phiên (dòng xoay chiều)', done: d.run.done }
      ];
    }
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    if (d.run.done) return { text: 'Hoàn thành thí nghiệm! Mở mục "Câu hỏi" để ôn kiến thức.', from: null, to: null };
    if (lid === 'vl9_b5') {
      if (!d.tested[20]) return { text: 'Chạm "i = 20°" để đo góc khúc xạ r đầu tiên.', from: { x: 300, y: 425 }, to: null };
      if (!d.tested[40]) return { text: 'Chạm "i = 40°" để kiểm chứng tỉ số sin i / sin r.', from: { x: 500, y: 425 }, to: null };
      return { text: 'Chạm "i = 60°" để hoàn tất bảng đo khúc xạ.', from: { x: 700, y: 425 }, to: null };
    }
    if (lid === 'vl9_b6') return { text: `Chạm "+ Tăng góc i" (hiện tại i = ${Math.round(d.i)}°) vượt góc tới hạn iₜₕ = 41,8°.`, from: { x: 640, y: 420 }, to: null };
    if (lid === 'vl9_b7') {
      if (!d.lampOn) return { text: 'Chạm "Bật đèn trắng" để phát chùm sáng trắng.', from: { x: 320, y: 420 }, to: null };
      return { text: 'Chạm "Đặt lăng kính" vào đường truyền tia sáng để quan sát tán sắc.', from: { x: 640, y: 420 }, to: null };
    }
    if (lid === 'vl9_b8_9') {
      if (expId === 'tn1') {
        if (!d.tested.conv) return { text: 'Chạm "TKHT (Hội tụ)" để quan sát chùm tia ló hội tụ.', from: { x: 360, y: 420 }, to: null };
        return { text: 'Chạm "TKPK (Phân kì)" để so sánh chùm tia ló phân kì.', from: { x: 640, y: 420 }, to: null };
      }
      if (d.d < 20) return { text: `Chạm "+ Đưa vật xa hơn" (hiện tại d = ${d.d} cm, cần d = 20 cm).`, from: { x: 640, y: 420 }, to: null };
      return { text: `Chạm "− Đưa vật gần hơn" (hiện tại d = ${d.d} cm, cần d = 20 cm).`, from: { x: 360, y: 420 }, to: null };
    }
    if (lid === 'vl9_b14') {
      if (expId === 'tn1') {
        if (d.magX < 440) return { text: 'Kéo thanh nam châm đẩy sâu vào trong cuộn dây kín.', from: { x: d.magX, y: 280 }, to: { x: 560, y: 280 } };
        return { text: 'Kéo ngược thanh nam châm ra khỏi cuộn dây để kim điện kế tiếp tục lệch.', from: { x: d.magX, y: 280 }, to: { x: 260, y: 280 } };
      }
      if (d.spinning) return { text: 'Quan sát 2 đèn LED sáng luân phiên tạo dòng điện xoay chiều (AC)...', from: null, to: null };
      return { text: 'Chạm "Quay nam châm" để tạo dòng điện xoay chiều.', from: { x: 500, y: 420 }, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl9_b5') {
      for (const ag of [{ a: 20, x: 300 }, { a: 40, x: 500 }, { a: 60, x: 700 }]) {
        if (helpers.hitBox(p.x, p.y, ag.x, 425, 160 * pad, 48 * pad)) {
          d.i = ag.a; d.tested[ag.a] = true; LabAudio.playGlassClick();
          if (d.tested[20] && d.tested[40] && d.tested[60]) { d.run.done = true; helpers.unlock('vl9_b5_tn1', 'Định luật khúc xạ ánh sáng: sin i / sin r = n₂/n₁ = 1,50!'); }
          return { consumed: true };
        }
      }
    } else if (lid === 'vl9_b6') {
      if (helpers.hitBox(p.x, p.y, 360, 420, 180 * pad, 48 * pad)) d.i = Math.max(15, d.i - 10);
      else if (helpers.hitBox(p.x, p.y, 640, 420, 180 * pad, 48 * pad)) d.i = Math.min(65, d.i + 10);
      else return null;
      LabAudio.playGlassClick();
      if (d.i >= 42) { d.tir = true; d.run.done = true; helpers.unlock('vl9_b6_tn1', 'Xảy ra phản xạ toàn phần vì i ≥ iₜₕ (41,8°)!'); }
      else d.tir = false;
      return { consumed: true };
    } else if (lid === 'vl9_b7') {
      if (helpers.hitBox(p.x, p.y, 320, 420, 200 * pad, 48 * pad)) d.lampOn = !d.lampOn;
      else if (helpers.hitBox(p.x, p.y, 640, 420, 220 * pad, 48 * pad)) d.prismIn = !d.prismIn;
      else return null;
      LabAudio.playGlassClick();
      if (d.lampOn && d.prismIn) { d.run.done = true; helpers.unlock('vl9_b7_tn1', 'Tán sắc ánh sáng trắng qua lăng kính thành dải màu đỏ → tím!'); }
      return { consumed: true };
    } else if (lid === 'vl9_b8_9' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, 360, 420, 200 * pad, 48 * pad)) { d.lens = 'conv'; d.tested.conv = true; }
      else if (helpers.hitBox(p.x, p.y, 640, 420, 200 * pad, 48 * pad)) { d.lens = 'div'; d.tested.div = true; }
      else return null;
      LabAudio.playGlassClick();
      if (d.tested.conv && d.tested.div) { d.run.done = true; helpers.unlock('vl9_b8_9_tn1', 'TKHT hội tụ tia sáng tại F; TKPK làm phân kì chùm tia!'); }
      return { consumed: true };
    } else if (lid === 'vl9_b8_9' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 360, 420, 180 * pad, 48 * pad)) d.d = Math.max(12, d.d - 2);
      else if (helpers.hitBox(p.x, p.y, 640, 420, 180 * pad, 48 * pad)) d.d = Math.min(28, d.d + 2);
      else return null;
      LabAudio.playGlassClick();
      if (d.d === 20) { d.found = true; d.run.done = true; helpers.unlock('vl9_b8_9_tn2', 'Silbermann: d = d′ = 20 cm → f = (d + d′)/4 = 10 cm!'); }
      return { consumed: true };
    } else if (lid === 'vl9_b14' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.magX, 280, 160 * pad, 68 * pad)) return { target: 'vl9_mag', obj: d };
    } else if (lid === 'vl9_b14' && expId === 'tn2' && helpers.hitBox(p.x, p.y, 500, 420, 240 * pad, 48 * pad)) {
      d.spinning = !d.spinning; LabAudio.playGlassClick(); return { consumed: true };
    }
    return null;
  },

  onDragMove(target, nx) {
    if (target === 'vl9_mag') {
      const d = this.s.vl9_b14_tn1;
      const clamped = Math.max(220, Math.min(620, nx));
      d.vel = clamped - d.magX;
      d.magX = clamped;
    }
  },
  onPointerUp() {},
  onHover(expId, p, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (lid === 'vl9_b14' && expId === 'tn1' && helpers.hitBox(p.x, p.y, d.magX, 280, 150, 62)) return { text: 'Thanh nam châm (Kéo ra vào cuộn dây)', x: d.magX, y: 232, grab: true };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'vl9_b5') { const a = [20, 40, 60][Math.min(2, Math.floor(ad.t / 0.65))]; d.i = a; d.tested[a] = true; if (d.tested[20] && d.tested[40] && d.tested[60]) { d.run.done = true; helpers.unlock('vl9_b5_tn1', 'sin i / sin r = 1,50!'); } }
    else if (lid === 'vl9_b6') { d.i = Math.min(55, 25 + ad.t * 24); if (d.i >= 42) { d.tir = true; d.run.done = true; helpers.unlock('vl9_b6_tn1', 'Xảy ra phản xạ toàn phần!'); } }
    else if (lid === 'vl9_b7') { d.lampOn = true; if (ad.t > 0.7) { d.prismIn = true; d.run.done = true; helpers.unlock('vl9_b7_tn1', 'Tán sắc ánh sáng trắng qua lăng kính!'); } }
    else if (lid === 'vl9_b8_9' && expId === 'tn1') { d.lens = ad.t < 0.8 ? 'conv' : 'div'; d.tested[d.lens] = true; if (d.tested.conv && d.tested.div) { d.run.done = true; helpers.unlock('vl9_b8_9_tn1', 'TKHT hội tụ, TKPK phân kì!'); } }
    else if (lid === 'vl9_b8_9' && expId === 'tn2' && ad.t > 0.8) { d.d = 20; d.found = true; d.run.done = true; helpers.unlock('vl9_b8_9_tn2', 'Silbermann: f = 10 cm!'); }
    else if (lid === 'vl9_b14' && expId === 'tn1') { const nx = 380 + Math.sin(ad.t * 3.8) * 160; d.vel = nx - d.magX; d.magX = nx; }
    else if (lid === 'vl9_b14' && expId === 'tn2') d.spinning = true;
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'vl9_b14' && expId === 'tn1') {
      if (Math.abs(d.vel) > 2 && d.magX > 360) {
        d.swings += dt * Math.min(2, Math.abs(d.vel) * 0.15);
        if (d.swings >= 1.2 && !d.run.done) { d.run.done = true; helpers.unlock('vl9_b14_tn1', 'Cảm ứng điện từ: dòng điện xuất hiện khi từ thông biến thiên!'); }
      }
      d.vel = damp(d.vel, 0, 10, dt);
    } else if (lid === 'vl9_b14' && expId === 'tn2' && d.spinning) {
      d.phase += dt * 7; d.t += dt;
      if (d.t >= 2.0 && !d.run.done) { d.run.done = true; helpers.unlock('vl9_b14_tn2', 'Dòng điện xoay chiều làm 2 đèn LED sáng luân phiên!'); }
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'vl9_b5') {
      const cx = 500, cy = 260, radI = (d.i * Math.PI) / 180;
      const radR = Math.asin(Math.sin(radI) / 1.5), rDeg = Math.round((radR * 180) / Math.PI);
      ctx.fillStyle = 'rgba(56,189,248,0.28)'; ctx.beginPath(); ctx.arc(cx, cy, 110, 0, Math.PI); ctx.fill();
      ctx.setLineDash([5, 5]); ctx.strokeStyle = '#64748b'; ctx.beginPath(); ctx.moveTo(cx, cy - 120); ctx.lineTo(cx, cy + 125); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(cx - Math.sin(radI) * 125, cy - Math.cos(radI) * 125); ctx.lineTo(cx, cy); ctx.stroke();
      ctx.strokeStyle = '#38bdf8'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(radR) * 125, cy + Math.cos(radR) * 125); ctx.stroke();
      drawReadoutPill(ctx, 500, 120, `i = ${d.i}°  ·  r = ${rDeg}°  ·  sin i / sin r = ${(Math.sin(radI) / Math.sin(radR)).toFixed(2)}`, d.run.done ? 'success' : 'normal', isDark, 330);
      [{ a: 20, x: 300 }, { a: 40, x: 500 }, { a: 60, x: 700 }].forEach(b => {
        ctx.fillStyle = d.i === b.a ? '#0284c7' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = d.tested[b.a] ? '#10b981' : '#94a3b8'; roundRect(ctx, b.x - 80, 400, 160, 48, 12, true, true);
        ctx.fillStyle = d.i === b.a ? '#fff' : txt; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(`i = ${b.a}°`, b.x, 429);
      });
    } else if (lid === 'vl9_b6') {
      const cx = 500, cy = 240, radI = (d.i * Math.PI) / 180;
      const sinR = 1.5 * Math.sin(radI), isTir = sinR >= 1;
      ctx.fillStyle = 'rgba(56,189,248,0.28)'; ctx.beginPath(); ctx.arc(cx, cy, 115, 0, Math.PI); ctx.fill();
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(cx - Math.sin(radI) * 115, cy + Math.cos(radI) * 115); ctx.lineTo(cx, cy); ctx.stroke();
      if (isTir) {
        ctx.strokeStyle = '#f43f5e'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(radI) * 115, cy + Math.cos(radI) * 115); ctx.stroke();
      } else {
        const radR = Math.asin(sinR);
        ctx.strokeStyle = '#38bdf8'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(radR) * 115, cy - Math.cos(radR) * 115); ctx.stroke();
      }
      drawReadoutPill(ctx, 500, 115, `i = ${Math.round(d.i)}° · ${isTir ? 'PHẢN XẠ TOÀN PHẦN!' : 'Còn tia khúc xạ (iₜₕ = 41,8°)'}`, isTir ? 'success' : 'normal', isDark, 320);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, 270, 396, 180, 48, 12, true, false); roundRect(ctx, 550, 396, 180, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('− Giảm góc i', 360, 425); ctx.fillText('+ Tăng góc i', 640, 425);
    } else if (lid === 'vl9_b7') {
      ctx.fillStyle = d.lampOn ? '#fef9c3' : '#64748b'; roundRect(ctx, 180, 240, 95, 56, 12, true, false);
      if (d.lampOn) { ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(275, 268); ctx.lineTo(d.prismIn ? 470 : 760, 268); ctx.stroke(); }
      if (d.prismIn) {
        ctx.fillStyle = 'rgba(186,230,253,0.4)'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(500, 190); ctx.lineTo(435, 315); ctx.lineTo(565, 315); ctx.closePath(); ctx.fill(); ctx.stroke();
        if (d.lampOn) {
          ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#6366f1', '#a855f7'].forEach((c, idx) => {
            ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(532, 268); ctx.lineTo(755, 200 + idx * 24); ctx.stroke();
          });
        }
      }
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(755, 175, 14, 200);
      ctx.fillStyle = d.lampOn ? '#10b981' : '#0284c7'; roundRect(ctx, 220, 396, 200, 48, 12, true, false);
      ctx.fillStyle = d.prismIn ? '#10b981' : '#0284c7'; roundRect(ctx, 530, 396, 220, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.lampOn ? 'Đèn trắng: BẬT' : 'Bật đèn trắng', 320, 425);
      ctx.fillText(d.prismIn ? 'Lăng kính: ĐÃ ĐẶT' : 'Đặt lăng kính', 640, 425);
    } else if (lid === 'vl9_b8_9' && expId === 'tn1') {
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
      [-55, 0, 55].forEach(dy => {
        ctx.beginPath(); ctx.moveTo(220, 265 + dy); ctx.lineTo(500, 265 + dy);
        ctx.lineTo(760, d.lens === 'conv' ? 265 - dy * 0.4 : 265 + dy * 1.9); ctx.stroke();
      });
      ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(500, 170); ctx.lineTo(500, 360); ctx.stroke();
      ctx.fillStyle = d.lens === 'conv' ? '#0284c7' : (isDark ? '#1e293b' : '#f1f5f9'); roundRect(ctx, 260, 396, 200, 48, 12, true, false);
      ctx.fillStyle = d.lens === 'div' ? '#7c3aed' : (isDark ? '#1e293b' : '#f1f5f9'); roundRect(ctx, 540, 396, 200, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('TKHT (Hội tụ)', 360, 425); ctx.fillText('TKPK (Phân kì)', 640, 425);
    } else if (lid === 'vl9_b8_9' && expId === 'tn2') {
      const ratio = d.d === 20 ? 1.0 : (d.d < 20 ? 1.35 : 0.72);
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(190, 265); ctx.lineTo(810, 265); ctx.stroke();
      ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(500, 180); ctx.lineTo(500, 350); ctx.stroke();
      ctx.fillStyle = '#f97316'; ctx.fillRect(500 - d.d * 10 - 6, 210, 12, 55);
      ctx.fillStyle = '#10b981'; ctx.fillRect(500 + d.d * 10 - 6, 265, 12, 55 * ratio);
      drawReadoutPill(ctx, 500, 140, `d = ${d.d} cm · h′/h = ${ratio.toFixed(2)} ${d.d === 20 ? '→ f = 10 cm!' : '(cần d = 20 cm)'}`, d.d === 20 ? 'success' : 'normal', isDark, 310);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, 270, 396, 180, 48, 12, true, false); roundRect(ctx, 550, 396, 180, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('− Đưa vật gần hơn', 360, 425); ctx.fillText('+ Đưa vật xa hơn', 640, 425);
    } else if (lid === 'vl9_b14' && expId === 'tn1') {
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 8;
      for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(540 + i * 22, 280, 38, 0, Math.PI * 2); ctx.stroke(); }
      ctx.fillStyle = '#ef4444'; roundRect(ctx, d.magX - 65, 256, 65, 48, 8, true, false);
      ctx.fillStyle = '#3b82f6'; roundRect(ctx, d.magX, 256, 65, 48, 8, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `800 14px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('N', d.magX - 32, 285); ctx.fillText('S', d.magX + 32, 285);
      drawPhysMeter(ctx, 585, 165, 'G', `${(d.vel * 0.4).toFixed(1)}`, Math.abs(d.vel) > 2 ? '#10b981' : '#64748b', isDark);
      drawReadoutPill(ctx, 500, 415, d.run.done ? 'Từ thông biến thiên → Có dòng điện cảm ứng!' : 'Kéo thanh nam châm ra vào cuộn dây', d.run.done ? 'success' : 'normal', isDark, 320);
    } else if (lid === 'vl9_b14' && expId === 'tn2') {
      const s = Math.sin(d.phase);
      ctx.save(); ctx.translate(360, 265); ctx.rotate(d.phase);
      ctx.fillStyle = '#ef4444'; roundRect(ctx, -60, -18, 60, 36, 6, true, false);
      ctx.fillStyle = '#3b82f6'; roundRect(ctx, 0, -18, 60, 36, 6, true, false);
      ctx.restore();
      ctx.fillStyle = d.spinning && s > 0.1 ? '#ef4444' : '#334155'; ctx.beginPath(); ctx.arc(620, 230, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = d.spinning && s < -0.1 ? '#10b981' : '#334155'; ctx.beginPath(); ctx.arc(620, 305, 24, 0, Math.PI * 2); ctx.fill();
      drawReadoutPill(ctx, 500, 150, d.spinning ? '2 LED sáng luân phiên → Dòng điện xoay chiều (AC)!' : 'Chạm quay nam châm tạo dòng xoay chiều', d.run.done ? 'success' : 'normal', isDark, 340);
      ctx.fillStyle = d.spinning ? '#10b981' : '#0284c7'; roundRect(ctx, 380, 396, 240, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.spinning ? 'Dừng quay nam châm' : 'Quay nam châm', 500, 425);
    }
  }
};
