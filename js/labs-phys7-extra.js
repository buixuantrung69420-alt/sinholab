/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 7 (Mở rộng theo docs/TONG_HOP_KHTN_6_9_KNTT.md)
   8 bài · 8 thí nghiệm:
   - vl7_b9, vl7_b12, vl7_b13, vl7_b14, vl7_b15, vl7_b16, vl7_b17, k7_b20
   ========================================================================== */

const LabPhys7Extra = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'vl7_b9'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'vl7_b9') this.s.vl7_b9_tn1 = { runs: [], ballX: 190, moving: false, curT: 0, run: { done: false } };
    if (!only || only === 'vl7_b12') this.s.vl7_b12_tn1 = { ringT: 0, submerged: false, run: { fork: false, water: false } };
    if (!only || only === 'vl7_b13') this.s.vl7_b13_tn1 = { amp: 0, len: 180, vibT: 0, run: { loud: false, pitch: false } };
    if (!only || only === 'vl7_b14') this.s.vl7_b14_tn1 = { panel: 'smooth', tested: { smooth: false, rough: false, foam: false }, run: { done: false } };
    if (!only || only === 'vl7_b15') this.s.vl7_b15_tn1 = { lampOn: false, blockIn: false, run: { solar: false, shadow: false } };
    if (!only || only === 'vl7_b16') this.s.vl7_b16_tn1 = { angle: 40, tested: { 20: false, 40: false, 60: false }, run: { done: false } };
    if (!only || only === 'vl7_b17') this.s.vl7_b17_tn1 = { candleB: { x: 760, y: 315 }, screenOn: false, run: { aligned: false, screen: false } };
    if (!only || only === 'k7_b20') this.s.k7_b20_tn1 = { switchOn: false, boost: false, clipsUp: 0, run: { attracted: false, boosted: false } };
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    const r = d.run;
    if (lid === 'vl7_b9') return [
      { label: 'Thả bi lăn qua 2 cổng quang điện lần 1', done: d.runs.length >= 1 },
      { label: 'Thả bi lăn qua 2 cổng quang điện lần 2', done: d.runs.length >= 2 },
      { label: 'Thả bi lăn qua 2 cổng quang điện lần 3', done: d.runs.length >= 3 }
    ];
    if (lid === 'vl7_b12') return [{ label: 'Gõ âm thoa nghe & thấy sóng âm', done: r.fork }, { label: 'Nhúng hộp đồng hồ vào nước kiểm chứng âm truyền qua lỏng', done: r.water }];
    if (lid === 'vl7_b13') return [{ label: 'Bật thước mạnh/nhẹ so sánh độ to (biên độ)', done: r.loud }, { label: 'Đổi chiều dài thước so sánh độ cao (tần số)', done: r.pitch }];
    if (lid === 'vl7_b14') return [
      { label: 'Thử phản xạ âm với tấm gỗ nhẵn', done: d.tested.smooth },
      { label: 'Thử phản xạ âm với tấm gỗ sần sùi', done: d.tested.rough },
      { label: 'Thử hấp thụ âm với tấm xốp mềm', done: d.tested.foam }
    ];
    if (lid === 'vl7_b15') return [{ label: 'Bật đèn chiếu pin mặt trời làm lệch điện kế', done: r.solar }, { label: 'Đặt vật cản sáng tạo vùng tối & nửa tối', done: r.shadow }];
    if (lid === 'vl7_b16') return [
      { label: 'Chiếu tia tới tại góc i = 20° (i′ = i)', done: d.tested[20] },
      { label: 'Chiếu tia tới tại góc i = 40° (i′ = i)', done: d.tested[40] },
      { label: 'Chiếu tia tới tại góc i = 60° (i′ = i)', done: d.tested[60] }
    ];
    if (lid === 'vl7_b17') return [{ label: 'Kéo nến B trùng ảnh ảo nến A (d′ = d)', done: r.aligned }, { label: 'Bật màn chắn kiểm tra ảnh ảo không hứng được', done: r.screen }];
    if (lid === 'k7_b20') return [{ label: 'Đóng công tắc K để nam châm điện hút kẹp giấy', done: r.attracted }, { label: 'Tăng số pin / vòng dây thấy lực hút mạnh hơn', done: r.boosted }];
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    const r = d.run;
    if (lid === 'vl7_b9') {
      if (r.done) return { text: 'Hoàn thành! Tốc độ trung bình được tính bằng v = s / t̄.', from: null, to: null };
      if (d.moving) return { text: 'Viên bi đang lăn qua 2 cổng quang điện, chờ ghi thời gian...', from: null, to: null };
      return { text: `Chạm "Thả viên bi" (${d.runs.length}/3 lần đo qua 2 cổng quang điện).`, from: { x: 500, y: 425 }, to: null };
    }
    if (lid === 'vl7_b12') return !r.fork ? { text: 'Chạm "Gõ âm thoa" để phát sóng âm.', from: { x: 280, y: 415 }, to: null } : (!r.water ? { text: 'Chạm "Nhúng hộp đồng hồ vào nước".', from: { x: 680, y: 415 }, to: null } : { text: 'Hoàn thành! Sóng âm truyền qua chất rắn, lỏng và khí.', from: null, to: null });
    if (lid === 'vl7_b13') return !r.loud ? { text: 'Chạm "Bật mạnh" để tăng biên độ và độ to (dB).', from: { x: 320, y: 420 }, to: null } : (!r.pitch ? { text: 'Chạm "Thu ngắn thước" để tăng tần số (Hz) và độ cao.', from: { x: 640, y: 420 }, to: null } : { text: 'Hoàn thành! Biên độ ↔ độ to; Tần số ↔ độ cao.', from: null, to: null });
    if (lid === 'vl7_b14') {
      if (r.done) return { text: 'Hoàn thành! Vật mềm xốp hấp thụ âm tốt, vật cứng nhẵn phản xạ tốt.', from: null, to: null };
      if (!d.tested.smooth) return { text: 'Chạm tấm "Gỗ nhẵn" để đo âm phản xạ.', from: { x: 260, y: 420 }, to: null };
      if (!d.tested.rough) return { text: 'Chạm tấm "Gỗ sần sùi" để so sánh âm phản xạ.', from: { x: 500, y: 420 }, to: null };
      return { text: 'Chạm tấm "Xốp mềm" để kiểm chứng khả năng hấp thụ âm.', from: { x: 740, y: 420 }, to: null };
    }
    if (lid === 'vl7_b15') {
      if (r.solar && r.shadow) return { text: 'Hoàn thành! Ánh sáng mang năng lượng và truyền thẳng.', from: null, to: null };
      if (!d.lampOn) return { text: 'Chạm bật đèn pin chiếu tới pin mặt trời.', from: { x: 260, y: 420 }, to: null };
      return { text: 'Chạm "Đặt vật cản sáng" vào giữa chùm sáng.', from: { x: 560, y: 420 }, to: null };
    }
    if (lid === 'vl7_b16') {
      if (r.done) return { text: 'Hoàn thành! Định luật phản xạ ánh sáng: i′ = i.', from: null, to: null };
      if (!d.tested[20]) return { text: 'Chạm góc "20°" để đo góc phản xạ i′.', from: { x: 300, y: 425 }, to: null };
      if (!d.tested[40]) return { text: 'Chạm góc "40°" để kiểm chứng i′ = i.', from: { x: 500, y: 425 }, to: null };
      return { text: 'Chạm góc "60°" để hoàn tất kiểm chứng định luật phản xạ.', from: { x: 700, y: 425 }, to: null };
    }
    if (lid === 'vl7_b17') return !r.aligned ? { text: 'Kéo nến B (bên phải) tới vị trí đối xứng ảnh của nến A (d′ = d).', from: { x: d.candleB.x, y: d.candleB.y }, to: { x: 640, y: 315 } } : (!r.screen ? { text: 'Chạm "Đặt màn chắn" để kiểm chứng ảnh ảo.', from: { x: 640, y: 425 }, to: null } : { text: 'Hoàn thành! Ảnh qua gương phẳng là ảnh ảo, d′ = d.', from: null, to: null });
    if (lid === 'k7_b20') {
      if (r.attracted && r.boosted) return { text: 'Hoàn thành! Lực từ tăng khi tăng I hoặc số vòng dây.', from: null, to: null };
      if (!d.switchOn) return { text: 'Chạm đóng công tắc K để cấp điện cho nam châm điện.', from: { x: 300, y: 415 }, to: null };
      return { text: 'Chạm "Tăng pin / vòng dây" để tăng lực hút.', from: { x: 640, y: 415 }, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl7_b9' && helpers.hitBox(p.x, p.y, 500, 425, 220 * pad, 50 * pad)) {
      if (!d.moving) { d.moving = true; d.ballX = 190; d.curT = 0; LabAudio.playGlassClick(); }
      return { consumed: true };
    }
    if (lid === 'vl7_b12') {
      if (helpers.hitBox(p.x, p.y, 280, 415, 200 * pad, 50 * pad)) { d.ringT = 2.0; d.run.fork = true; LabAudio.playMetalClink(); }
      else if (helpers.hitBox(p.x, p.y, 680, 415, 240 * pad, 50 * pad)) { d.submerged = !d.submerged; d.run.water = true; LabAudio.playDrop(); }
      else return null;
      if (d.run.fork && d.run.water) helpers.unlock('vl7_b12_tn1', 'Âm thanh truyền tốt qua chất rắn, lỏng và khí (không truyền trong chân không)!');
      return { consumed: true };
    }
    if (lid === 'vl7_b13') {
      if (helpers.hitBox(p.x, p.y, 320, 420, 200 * pad, 48 * pad)) { d.amp = 1; d.vibT = 1.6; d.run.loud = true; LabAudio.playGlassClick(); }
      else if (helpers.hitBox(p.x, p.y, 640, 420, 220 * pad, 48 * pad)) { d.len = d.len > 130 ? 95 : 195; d.amp = 0.7; d.vibT = 1.6; d.run.pitch = true; LabAudio.playMetalClink(); }
      else return null;
      if (d.run.loud && d.run.pitch) helpers.unlock('vl7_b13_tn1', 'Biên độ lớn → âm to (dB); Tần số lớn → âm bổng (Hz)!');
      return { consumed: true };
    }
    if (lid === 'vl7_b14') {
      const map = [{ id: 'smooth', x: 260 }, { id: 'rough', x: 500 }, { id: 'foam', x: 740 }];
      for (const m of map) if (helpers.hitBox(p.x, p.y, m.x, 420, 190 * pad, 48 * pad)) {
        d.panel = m.id; d.tested[m.id] = true; LabAudio.playGlassClick();
        if (d.tested.smooth && d.tested.rough && d.tested.foam) { d.run.done = true; helpers.unlock('vl7_b14_tn1', 'Gỗ nhẵn phản xạ âm tốt; xốp mềm hấp thụ âm tốt (cách âm)!'); }
        return { consumed: true };
      }
    }
    if (lid === 'vl7_b15') {
      if (helpers.hitBox(p.x, p.y, 260, 420, 200 * pad, 48 * pad)) { d.lampOn = !d.lampOn; if (d.lampOn) { d.run.solar = true; if (d.blockIn) d.run.shadow = true; } LabAudio.playGlassClick(); }
      else if (helpers.hitBox(p.x, p.y, 560, 420, 220 * pad, 48 * pad)) { d.blockIn = !d.blockIn; if (d.blockIn && d.lampOn) d.run.shadow = true; LabAudio.playGlassClick(); }
      else return null;
      if (d.run.solar && d.run.shadow) helpers.unlock('vl7_b15_tn1', 'Ánh sáng mang năng lượng và truyền thẳng tạo vùng tối sau vật cản!');
      return { consumed: true };
    }
    if (lid === 'vl7_b16') {
      const angs = [{ a: 20, x: 300 }, { a: 40, x: 500 }, { a: 60, x: 700 }];
      for (const ag of angs) if (helpers.hitBox(p.x, p.y, ag.x, 425, 160 * pad, 48 * pad)) {
        d.angle = ag.a; d.tested[ag.a] = true; LabAudio.playGlassClick();
        if (d.tested[20] && d.tested[40] && d.tested[60]) { d.run.done = true; helpers.unlock('vl7_b16_tn1', 'Kiểm chứng định luật phản xạ ánh sáng: i′ = i tại mọi góc tới!'); }
        return { consumed: true };
      }
    }
    if (lid === 'vl7_b17') {
      if (helpers.hitBox(p.x, p.y, d.candleB.x, d.candleB.y, 90 * pad, 140 * pad)) return { target: 'vl7_candleB', obj: d.candleB };
      if (helpers.hitBox(p.x, p.y, 640, 425, 220 * pad, 48 * pad)) {
        d.screenOn = !d.screenOn;
        if (d.screenOn && d.run.aligned) { d.run.screen = true; helpers.unlock('vl7_b17_tn1', 'Ảnh qua gương phẳng là ảnh ảo, cao bằng vật và d′ = d!'); }
        LabAudio.playGlassClick(); return { consumed: true };
      }
    }
    if (lid === 'k7_b20') {
      if (helpers.hitBox(p.x, p.y, 300, 415, 200 * pad, 50 * pad)) {
        d.switchOn = !d.switchOn;
        if (d.switchOn) { d.run.attracted = true; if (d.boost) d.run.boosted = true; }
        LabAudio.playGlassClick();
      } else if (helpers.hitBox(p.x, p.y, 640, 415, 230 * pad, 50 * pad)) {
        d.boost = !d.boost;
        if (d.boost && d.switchOn) d.run.boosted = true;
        LabAudio.playMetalClink();
      } else return null;
      if (d.run.attracted && d.run.boosted) helpers.unlock('k7_b20_tn1', 'Nam châm điện hút mạnh hơn khi tăng số vòng dây hoặc dòng điện!');
      return { consumed: true };
    }
    return null;
  },

  onDragMove(target, nx) {
    if (target === 'vl7_candleB') this.s.vl7_b17_tn1.candleB.x = Math.max(540, Math.min(860, nx));
  },
  onPointerUp() {},
  onHover(expId, p, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (lid === 'vl7_b17' && helpers.hitBox(p.x, p.y, d.candleB.x, d.candleB.y, 85, 130)) return { text: 'Nến B (Kéo trùng ảnh ảo)', x: d.candleB.x, y: d.candleB.y - 72, grab: true };
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'vl7_b9' && !d.moving && d.runs.length < 3) { d.moving = true; d.ballX = 190; d.curT = 0; }
    else if (lid === 'vl7_b12') {
      if (!d.run.fork) { d.ringT = 2; d.run.fork = true; }
      else if (!d.run.water && ad.t > 0.8) { d.submerged = true; d.run.water = true; helpers.unlock('vl7_b12_tn1', 'Âm thanh truyền tốt qua chất rắn, lỏng và khí!'); }
    } else if (lid === 'vl7_b13') {
      if (!d.run.loud) { d.amp = 1; d.vibT = 1.5; d.run.loud = true; }
      else if (!d.run.pitch && ad.t > 0.8) { d.len = 95; d.vibT = 1.5; d.run.pitch = true; helpers.unlock('vl7_b13_tn1', 'Biên độ lớn → âm to (dB); Tần số lớn → âm bổng (Hz)!'); }
    } else if (lid === 'vl7_b14') {
      const seq = ['smooth', 'rough', 'foam'];
      const idx = Math.min(2, Math.floor(ad.t / 0.7));
      d.panel = seq[idx]; d.tested[d.panel] = true;
      if (d.tested.smooth && d.tested.rough && d.tested.foam) { d.run.done = true; helpers.unlock('vl7_b14_tn1', 'Gỗ nhẵn phản xạ âm tốt; xốp mềm hấp thụ âm tốt!'); }
    } else if (lid === 'vl7_b15') {
      if (!d.lampOn) { d.lampOn = true; d.run.solar = true; }
      else if (!d.blockIn && ad.t > 0.8) { d.blockIn = true; d.run.shadow = true; helpers.unlock('vl7_b15_tn1', 'Ánh sáng mang năng lượng và truyền thẳng tạo vùng tối!'); }
    } else if (lid === 'vl7_b16') {
      const seq = [20, 40, 60];
      const a = seq[Math.min(2, Math.floor(ad.t / 0.7))];
      d.angle = a; d.tested[a] = true;
      if (d.tested[20] && d.tested[40] && d.tested[60]) { d.run.done = true; helpers.unlock('vl7_b16_tn1', 'Kiểm chứng định luật phản xạ ánh sáng: i′ = i!'); }
    } else if (lid === 'vl7_b17') {
      if (!d.run.aligned) d.candleB.x = damp(d.candleB.x, 640, 4.5, dt);
      else if (!d.screenOn) { d.screenOn = true; d.run.screen = true; helpers.unlock('vl7_b17_tn1', 'Ảnh qua gương phẳng là ảnh ảo, d′ = d!'); }
    } else if (lid === 'k7_b20') {
      if (!d.switchOn) { d.switchOn = true; d.run.attracted = true; }
      else if (!d.boost && ad.t > 0.8) { d.boost = true; d.run.boosted = true; helpers.unlock('k7_b20_tn1', 'Nam châm điện hút mạnh hơn khi tăng số vòng dây hoặc dòng điện!'); }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'vl7_b9' && d.moving) {
      d.curT += dt;
      d.ballX += dt * 360;
      if (d.ballX >= 790) {
        d.moving = false;
        const measured = +(1.18 + Math.random() * 0.06).toFixed(2);
        d.runs.push(measured);
        if (d.runs.length >= 3 && !d.run.done) {
          d.run.done = true;
          helpers.unlock('vl7_b9_tn1', 'Đo tốc độ thành công bằng cổng quang điện: v = s / t̄!');
        }
      }
    } else if (lid === 'vl7_b12' && d.ringT > 0) d.ringT = Math.max(0, d.ringT - dt);
    else if (lid === 'vl7_b13' && d.vibT > 0) d.vibT = Math.max(0, d.vibT - dt);
    else if (lid === 'vl7_b17' && Math.abs(d.candleB.x - 640) < 22 && !d.run.aligned) {
      d.candleB.x = 640; d.run.aligned = true;
      if (d.screenOn) {
        d.run.screen = true;
        helpers.unlock('vl7_b17_tn1', 'Ảnh qua gương phẳng là ảnh ảo, cao bằng vật và d′ = d!');
      } else {
        helpers.showToast('Nến B đã trùng khít ảnh ảo! Chạm "Đặt màn chắn" để kiểm tra.', 'info');
      }
    } else if (lid === 'k7_b20') {
      const targetClips = d.switchOn ? (d.boost ? 6 : 3) : 0;
      d.clipsUp = damp(d.clipsUp, targetClips, 8, dt);
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'vl7_b9') {
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(170, 220); ctx.lineTo(820, 325); ctx.stroke();
      [300, 710].forEach((gx, i) => {
        ctx.fillStyle = '#0284c7'; roundRect(ctx, gx - 8, 195 + i * 70, 16, 62, 4, true, false);
        ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(`Cổng ${i + 1}`, gx, 185 + i * 70);
      });
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(d.ballX, 212 + ((d.ballX - 170) / 650) * 105, 14, 0, Math.PI * 2); ctx.fill();
      const avg = d.runs.length ? (0.6 / (d.runs.reduce((a, b) => a + b, 0) / d.runs.length)).toFixed(2) : '—';
      drawReadoutPill(ctx, 500, 368, `s = 0,60 m · Đo ${d.runs.length}/3 lần · v̄ = ${avg} m/s`, d.run.done ? 'success' : 'normal', isDark, 300);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, 390, 400, 220, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 14px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('Thả viên bi', 500, 429);
    } else if (lid === 'vl7_b12') {
      const vib = d.ringT > 0 ? Math.sin(nowMs * 0.06) * 5 : 0;
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(260 + vib, 210); ctx.lineTo(260, 320); ctx.lineTo(300, 320); ctx.lineTo(300 - vib, 210); ctx.stroke();
      if (d.ringT > 0) {
        ctx.strokeStyle = `rgba(56,189,248,${Math.min(1, d.ringT)})`; ctx.lineWidth = 2.5;
        for (let r = 1; r <= 3; r++) { ctx.beginPath(); ctx.arc(280, 240, 38 + r * 24 + ((nowMs * 0.06) % 24), 0, Math.PI * 2); ctx.stroke(); }
      }
      ctx.fillStyle = 'rgba(56,189,248,0.28)'; roundRect(ctx, 560, 240, 240, 130, 12, true, true);
      const cy = d.submerged ? 318 : 200;
      ctx.fillStyle = '#f59e0b'; roundRect(ctx, 635, cy - 28, 90, 56, 12, true, false);
      ctx.fillStyle = '#0f172a'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('Đồng hồ', 680, cy + 4);
      ctx.fillStyle = d.run.fork ? '#10b981' : '#0284c7'; roundRect(ctx, 180, 392, 200, 46, 12, true, false);
      ctx.fillStyle = d.run.water ? '#10b981' : '#0284c7'; roundRect(ctx, 560, 392, 240, 46, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`;
      ctx.fillText('Gõ âm thoa', 280, 420); ctx.fillText(d.submerged ? 'Nhấc khỏi nước' : 'Nhúng hộp vào nước', 680, 420);
    } else if (lid === 'vl7_b13') {
      ctx.fillStyle = '#64748b'; roundRect(ctx, 200, 250, 160, 100, 10, true, false);
      const freq = d.len < 130 ? 0.09 : 0.032;
      const sway = d.vibT > 0 ? Math.sin(nowMs * freq) * (24 * d.amp) : 0;
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(355, 256); ctx.quadraticCurveTo(355 + d.len * 0.5, 256 + sway * 0.5, 355 + d.len, 256 + sway); ctx.stroke();
      drawReadoutPill(ctx, 500, 180, d.len < 130 ? 'Tần số cao (~420 Hz) · Âm bổng' : 'Tần số thấp (~160 Hz) · Âm trầm', d.run.pitch ? 'success' : 'normal', isDark, 280);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, 220, 396, 200, 48, 12, true, false);
      ctx.fillStyle = '#7c3aed'; roundRect(ctx, 530, 396, 220, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Bật mạnh (Âm to)', 320, 425); ctx.fillText(d.len > 130 ? 'Thu ngắn thước (Âm bổng)' : 'Kéo dài thước (Âm trầm)', 640, 425);
    } else if (lid === 'vl7_b14') {
      const db = d.panel === 'smooth' ? 84 : (d.panel === 'rough' ? 62 : 34);
      ctx.fillStyle = d.panel === 'smooth' ? '#d97706' : (d.panel === 'rough' ? '#92400e' : '#38bdf8');
      roundRect(ctx, 430, 195, 140, 120, 12, true, false);
      drawReadoutPill(ctx, 500, 352, `Âm phản xạ đo được: ${db} dB`, db < 45 ? 'success' : 'normal', isDark, 240);
      [{ id: 'smooth', x: 260, l: 'Gỗ nhẵn' }, { id: 'rough', x: 500, l: 'Gỗ sần sùi' }, { id: 'foam', x: 740, l: 'Xốp mềm' }].forEach(b => {
        ctx.fillStyle = d.panel === b.id ? '#0284c7' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = d.tested[b.id] ? '#10b981' : '#94a3b8'; ctx.lineWidth = 2;
        roundRect(ctx, b.x - 95, 396, 190, 48, 12, true, true);
        ctx.fillStyle = d.panel === b.id ? '#fff' : txt; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(b.l, b.x, 425);
      });
    } else if (lid === 'vl7_b15') {
      ctx.fillStyle = d.lampOn ? '#facc15' : '#64748b'; roundRect(ctx, 180, 250, 90, 62, 12, true, false);
      if (d.lampOn) {
        ctx.fillStyle = 'rgba(250,204,21,0.28)';
        ctx.beginPath(); ctx.moveTo(270, 260); ctx.lineTo(d.blockIn ? 510 : 760, d.blockIn ? 235 : 190); ctx.lineTo(d.blockIn ? 510 : 760, d.blockIn ? 325 : 370); ctx.lineTo(270, 302); ctx.closePath(); ctx.fill();
      }
      if (d.blockIn) {
        ctx.fillStyle = '#334155'; roundRect(ctx, 505, 232, 26, 98, 6, true, false);
        ctx.fillStyle = 'rgba(15,23,42,0.75)'; ctx.fillRect(745, 232, 24, 98);
      }
      ctx.fillStyle = '#1e3a8a'; roundRect(ctx, 745, 195, 26, 175, 6, true, false);
      drawReadoutPill(ctx, 500, 165, d.lampOn ? (d.blockIn ? 'Tạo vùng tối trên màn!' : 'Pin mặt trời phát điện (điện kế lệch)') : 'Chạm bật đèn pin', d.run.solar && d.run.shadow ? 'success' : 'normal', isDark, 280);
      ctx.fillStyle = d.lampOn ? '#10b981' : '#0284c7'; roundRect(ctx, 160, 396, 200, 48, 12, true, false);
      ctx.fillStyle = d.blockIn ? '#10b981' : '#0284c7'; roundRect(ctx, 450, 396, 220, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.lampOn ? 'Tắt đèn pin' : 'Bật đèn pin', 260, 425);
      ctx.fillText(d.blockIn ? 'Bỏ vật cản sáng' : 'Đặt vật cản sáng', 560, 425);
    } else if (lid === 'vl7_b16') {
      const cx = 500, cy = 320, r = 145;
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(310, cy); ctx.lineTo(690, cy); ctx.stroke();
      ctx.setLineDash([5, 5]); ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, cy - r - 20); ctx.lineTo(cx, cy); ctx.stroke(); ctx.setLineDash([]);
      const rad = (d.angle * Math.PI) / 180;
      const sx = cx - Math.sin(rad) * r, sy = cy - Math.cos(rad) * r;
      const rx = cx + Math.sin(rad) * r, ry = cy - Math.cos(rad) * r;
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(cx, cy); ctx.stroke();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(rx, ry); ctx.stroke();
      drawReadoutPill(ctx, 500, 130, `Góc tới i = ${d.angle}°  |  Góc phản xạ i′ = ${d.angle}°`, d.run.done ? 'success' : 'normal', isDark, 290);
      [{ a: 20, x: 300 }, { a: 40, x: 500 }, { a: 60, x: 700 }].forEach(b => {
        ctx.fillStyle = d.angle === b.a ? '#0284c7' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = d.tested[b.a] ? '#10b981' : '#94a3b8'; ctx.lineWidth = 2;
        roundRect(ctx, b.x - 80, 400, 160, 48, 12, true, true);
        ctx.fillStyle = d.angle === b.a ? '#fff' : txt; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(`i = ${b.a}°`, b.x, 429);
      });
    } else if (lid === 'vl7_b17') {
      ctx.fillStyle = 'rgba(186,230,253,0.42)'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
      ctx.fillRect(496, 170, 8, 195); ctx.strokeRect(496, 170, 8, 195);
      // Candle A (x=360) -> virtual image at x=640
      ctx.fillStyle = '#fef3c7'; roundRect(ctx, 346, 265, 28, 95, 4, true, false);
      ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(360, 250, 10, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.globalAlpha = 0.42; ctx.fillStyle = '#fef3c7'; roundRect(ctx, 626, 265, 28, 95, 4, true, false); ctx.restore();
      // Candle B draggable
      ctx.fillStyle = '#fed7aa'; roundRect(ctx, d.candleB.x - 14, 265, 28, 95, 4, true, false);
      if (d.screenOn) { ctx.fillStyle = '#cbd5e1'; ctx.fillRect(675, 200, 10, 160); }
      drawReadoutPill(ctx, 500, 130, `d = 14 cm  ·  d′ = ${Math.round((d.candleB.x - 500) / 10)} cm`, d.run.aligned ? 'success' : 'normal', isDark, 240);
      ctx.fillStyle = d.screenOn ? '#10b981' : '#0284c7'; roundRect(ctx, 530, 400, 220, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.screenOn ? 'Không hứng được ảnh (ảo!)' : 'Đặt màn chắn kiểm tra', 640, 429);
    } else if (lid === 'k7_b20') {
      ctx.fillStyle = '#64748b'; roundRect(ctx, 482, 160, 36, 150, 8, true, false);
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = d.boost ? 6 : 3.5;
      for (let i = 0; i < (d.boost ? 8 : 5); i++) { const y = 175 + i * (d.boost ? 15 : 22); ctx.beginPath(); ctx.moveTo(472, y); ctx.lineTo(528, y + 8); ctx.stroke(); }
      const nClips = Math.round(d.clipsUp);
      for (let i = 0; i < 6; i++) {
        const up = i < nClips;
        ctx.fillStyle = '#94a3b8';
        roundRect(ctx, 445 + (i % 3) * 44, up ? 318 + Math.floor(i / 3) * 16 : 368, 22, 10, 4, true, false);
      }
      ctx.fillStyle = d.switchOn ? '#10b981' : '#0284c7'; roundRect(ctx, 200, 390, 200, 48, 12, true, false);
      ctx.fillStyle = d.boost ? '#f59e0b' : '#7c3aed'; roundRect(ctx, 525, 390, 230, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.switchOn ? 'Ngắt công tắc K' : 'Đóng công tắc K', 300, 419);
      ctx.fillText(d.boost ? 'Đang tăng cường (6 ghim)' : 'Tăng pin / vòng dây', 640, 419);
    }
  }
};
