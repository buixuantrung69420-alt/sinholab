/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 8 (Mở rộng theo docs/TONG_HOP_KHTN_6_9_KNTT.md)
   8 bài · 9 thí nghiệm:
   - vl8_b13_14 (tn1), vl8_b15 (tn1), vl8_b16 (tn1), vl8_b17 (tn1),
   - vl8_b18_19 (tn1), vl8_b20 (tn1), vl8_b27 (tn1), vl8_b28_29 (tn1, tn2)
   ========================================================================== */

const LabPhys8Extra = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'vl8_b13_14'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'vl8_b13_14') this.s.vl8_b13_14_tn1 = { mDone: false, vDone: false, run: { done: false } };
    if (!only || only === 'vl8_b15') this.s.vl8_b15_tn1 = { mode: 'flat', tested: { flat: false, stack: false, stand: false }, run: { done: false } };
    if (!only || only === 'vl8_b16') this.s.vl8_b16_tn1 = { level: 0, run: { done: false } };
    if (!only || only === 'vl8_b17') this.s.vl8_b17_tn1 = { step: 0, run: { air: false, water: false, cup: false } };
    if (!only || only === 'vl8_b18_19') this.s.vl8_b18_19_tn1 = { pos: 2, run: { done: false } };
    if (!only || only === 'vl8_b20') this.s.vl8_b20_tn1 = { rubbed: false, tested: false, repelled: false, run: { rubbed: false, done: false } };
    if (!only || only === 'vl8_b27') this.s.vl8_b27_tn1 = { heating: false, dtC: 0, q: 0, run: { done: false } };
    if (!only || only === 'vl8_b28_29') {
      this.s.vl8_b28_29_tn1 = { lampOn: false, t: 0, dropped: [false, false, false, false], run: { done: false } };
      this.s.vl8_b28_29_tn2 = { bath: 'room', level: 0.45, tested: { hot: false, cold: false }, run: { done: false } };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    if (lid === 'vl8_b13_14') return [
      { label: 'Cân khối lượng m = 270 g', done: d.mDone },
      { label: 'Đo thể tích V = 100 cm³ bằng bình tràn', done: d.vDone }
    ];
    if (lid === 'vl8_b15') return [
      { label: 'Đặt 1 khối nằm ngang trên bột mịn', done: d.tested.flat },
      { label: 'Chồng 2 khối lên nhau (tăng áp lực F)', done: d.tested.stack },
      { label: 'Dựng 1 khối đứng (giảm diện tích S)', done: d.tested.stand }
    ];
    if (lid === 'vl8_b16') return [{ label: 'Đổ nước vào bình và quan sát màng cao su phồng mạnh hơn theo độ sâu', done: d.run.done }];
    if (lid === 'vl8_b17') return [
      { label: 'Bước 1: Đo trọng lượng P₁ ngoài không khí', done: d.run.air },
      { label: 'Bước 2: Nhúng vật vào nước đo P₂', done: d.run.water },
      { label: 'Bước 3: Cân nước tràn Pₙ kiểm chứng Fₐ', done: d.run.cup }
    ];
    if (lid === 'vl8_b18_19') return [{ label: 'Dịch chuyển quả nặng phải để cân bằng đòn bẩy F₁·d₁ = F₂·d₂', done: d.run.done }];
    if (lid === 'vl8_b20') return [{ label: 'Cọ xát đũa nhựa vào mảnh len', done: d.run.rubbed }, { label: 'Thử hút giấy vụn và đẩy đũa cùng dấu', done: d.run.done }];
    if (lid === 'vl8_b27') return [
      { label: 'Bật nguồn 12 V cấp điện đun nóng nước', done: d.heating || d.dtC > 0 || d.run.done },
      { label: 'Đun nước tăng thêm 9 °C và đọc joulemeter', done: d.run.done }
    ];
    if (lid === 'vl8_b28_29') {
      if (expId === 'tn1') return [
        { label: 'Bật đèn cồn đun nóng một đầu thanh đồng', done: d.lampOn || d.t > 0 || d.run.done },
        { label: 'Quan sát 4 đinh sắt rơi lần lượt 1 → 4', done: d.run.done }
      ];
      return [
        { label: 'Nhúng bình nước màu vào nước nóng', done: d.tested.hot },
        { label: 'Nhúng bình nước màu vào nước lạnh', done: d.tested.cold }
      ];
    }
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    if (d.run.done || d.run.cup) return { text: 'Hoàn thành thí nghiệm! Mở mục "Câu hỏi" để ôn kiến thức.', from: null, to: null };
    if (lid === 'vl8_b13_14') {
      if (!d.mDone) return { text: 'Chạm nút "Cân khối lượng m" để đo khối lượng khối nhôm.', from: { x: 350, y: 420 }, to: null };
      return { text: 'Chạm nút "Đo thể tích V (bình tràn)" để tính D = m / V.', from: { x: 650, y: 420 }, to: null };
    }
    if (lid === 'vl8_b15') {
      if (!d.tested.flat) return { text: 'Chạm "1 khối nằm" để đo độ lún ban đầu.', from: { x: 260, y: 420 }, to: null };
      if (!d.tested.stack) return { text: 'Chạm "Chồng 2 khối" để quan sát ảnh hưởng khi tăng áp lực F.', from: { x: 500, y: 420 }, to: null };
      return { text: 'Chạm "1 khối đứng" để quan sát ảnh hưởng khi giảm diện tích S.', from: { x: 740, y: 420 }, to: null };
    }
    if (lid === 'vl8_b16') return { text: 'Chạm "Đổ nước vào bình" để quan sát 3 màng cao su.', from: { x: 500, y: 420 }, to: null };
    if (lid === 'vl8_b17') {
      const msgs = [
        'Chạm nút để Bước 1: Đo trọng lượng P₁ của vật ngoài không khí.',
        'Chạm nút để Bước 2: Nhúng chìm vật vào nước đo số chỉ P₂.',
        'Chạm nút để Bước 3: Cân nước tràn Pₙ kiểm chứng Fₐ = P₁ − P₂.'
      ];
      return { text: msgs[Math.min(2, d.step)], from: { x: 500, y: 420 }, to: null };
    }
    if (lid === 'vl8_b18_19') {
      if (d.pos < 4) return { text: `Chạm "Dịch phải →" đưa quả nặng từ vạch ${d.pos} tới vạch 4 để cân bằng.`, from: { x: 640, y: 420 }, to: null };
      return { text: `Quá vạch cân bằng! Chạm "← Dịch trái" đưa quả nặng từ vạch ${d.pos} về vạch 4.`, from: { x: 360, y: 420 }, to: null };
    }
    if (lid === 'vl8_b20') return !d.run.rubbed ? { text: 'Chạm "Cọ xát đũa nhựa với len".', from: { x: 300, y: 420 }, to: null } : { text: 'Chạm "Đưa lại gần giấy vụn & đũa khác".', from: { x: 640, y: 420 }, to: null };
    if (lid === 'vl8_b27') {
      if (d.heating) return { text: `Đang cấp điện 12 V đun nóng nước (Δt = +${d.dtC.toFixed(1)} / 9,0 °C)...`, from: null, to: null };
      return { text: 'Chạm bật nguồn 12 V đun nóng nước và theo dõi joulemeter.', from: { x: 500, y: 420 }, to: null };
    }
    if (lid === 'vl8_b28_29') {
      if (expId === 'tn1') {
        if (d.lampOn) return { text: 'Đang đun nóng đầu thanh đồng, quan sát 4 đinh sắt rơi lần lượt 1 → 4...', from: null, to: null };
        return { text: 'Chạm bật đèn cồn đun nóng một đầu thanh đồng.', from: { x: 500, y: 420 }, to: null };
      }
      if (!d.tested.hot) return { text: 'Chạm "Nhúng nước nóng" quan sát mực nước màu dâng lên.', from: { x: 340, y: 420 }, to: null };
      return { text: 'Chạm "Nhúng nước lạnh" quan sát mực nước màu tụt xuống.', from: { x: 660, y: 420 }, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl8_b13_14') {
      if (helpers.hitBox(p.x, p.y, 350, 420, 220 * pad, 48 * pad)) { d.mDone = true; LabAudio.playGlassClick(); }
      else if (helpers.hitBox(p.x, p.y, 650, 420, 240 * pad, 48 * pad)) { d.vDone = true; LabAudio.playDrop(); }
      else return null;
      if (d.mDone && d.vDone) { d.run.done = true; helpers.unlock('vl8_b13_14_tn1', 'Khối lượng riêng nhôm: D = m / V = 270 / 100 = 2,7 g/cm³!'); }
      return { consumed: true };
    }
    if (lid === 'vl8_b15') {
      for (const b of [{ id: 'flat', x: 260 }, { id: 'stack', x: 500 }, { id: 'stand', x: 740 }]) {
        if (helpers.hitBox(p.x, p.y, b.x, 420, 200 * pad, 48 * pad)) {
          d.mode = b.id; d.tested[b.id] = true; LabAudio.playMetalClink();
          if (d.tested.flat && d.tested.stack && d.tested.stand) { d.run.done = true; helpers.unlock('vl8_b15_tn1', 'Áp suất p = F / S tăng khi tăng áp lực F hoặc giảm diện tích S!'); }
          return { consumed: true };
        }
      }
    }
    if (lid === 'vl8_b16' && helpers.hitBox(p.x, p.y, 500, 420, 260 * pad, 48 * pad)) {
      d.level = 1; d.run.done = true; LabAudio.playDrop();
      helpers.unlock('vl8_b16_tn1', 'Áp suất chất lỏng tác dụng mọi phương và tăng theo độ sâu!');
      return { consumed: true };
    }
    if (lid === 'vl8_b17' && helpers.hitBox(p.x, p.y, 500, 420, 280 * pad, 48 * pad)) {
      d.step = Math.min(3, d.step + 1);
      if (d.step >= 1) d.run.air = true;
      if (d.step >= 2) d.run.water = true;
      if (d.step >= 3) { d.run.cup = true; helpers.unlock('vl8_b17_tn1', 'Kiểm chứng lực đẩy Archimedes: Fₐ = P₁ − P₂ = 0,5 N = P nước tràn!'); }
      LabAudio.playGlassClick(); return { consumed: true };
    }
    if (lid === 'vl8_b18_19') {
      if (helpers.hitBox(p.x, p.y, 360, 420, 180 * pad, 48 * pad)) d.pos = Math.max(1, d.pos - 1);
      else if (helpers.hitBox(p.x, p.y, 640, 420, 180 * pad, 48 * pad)) d.pos = Math.min(6, d.pos + 1);
      else return null;
      LabAudio.playMetalClink();
      if (d.pos === 4) { d.run.done = true; helpers.unlock('vl8_b18_19_tn1', 'Đòn bẩy cân bằng khi F₁ · d₁ = F₂ · d₂ (2 × 2 = 1 × 4)!'); }
      return { consumed: true };
    }
    if (lid === 'vl8_b20') {
      if (helpers.hitBox(p.x, p.y, 300, 420, 240 * pad, 48 * pad)) { d.rubbed = true; d.run.rubbed = true; LabAudio.playGlassClick(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, 640, 420, 260 * pad, 48 * pad) && d.rubbed) {
        d.tested = true; d.run.done = true; LabAudio.playPop();
        helpers.unlock('vl8_b20_tn1', 'Vật nhiễm điện hút vật nhẹ; điện tích cùng dấu đẩy, trái dấu hút!');
        return { consumed: true };
      }
    }
    if (lid === 'vl8_b27' && helpers.hitBox(p.x, p.y, 500, 420, 240 * pad, 48 * pad)) {
      d.heating = !d.heating; LabAudio.playGlassClick(); return { consumed: true };
    }
    if (lid === 'vl8_b28_29') {
      if (expId === 'tn1' && helpers.hitBox(p.x, p.y, 500, 420, 220 * pad, 48 * pad)) { d.lampOn = !d.lampOn; if (d.lampOn) LabAudio.playIgnite(); return { consumed: true }; }
      if (expId === 'tn2') {
        if (helpers.hitBox(p.x, p.y, 340, 420, 200 * pad, 48 * pad)) { d.bath = 'hot'; d.tested.hot = true; LabAudio.playDrop(); }
        else if (helpers.hitBox(p.x, p.y, 660, 420, 200 * pad, 48 * pad)) { d.bath = 'cold'; d.tested.cold = true; LabAudio.playDrop(); }
        else return null;
        if (d.tested.hot && d.tested.cold) { d.run.done = true; helpers.unlock('vl8_b28_29_tn2', 'Chất lỏng nở ra khi nóng lên (mực dâng) và co lại khi lạnh đi!'); }
        return { consumed: true };
      }
    }
    return null;
  },

  onDragMove() {},
  onPointerUp() {},
  onHover() { return null; },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'vl8_b13_14') { d.mDone = true; if (ad.t > 0.7) { d.vDone = true; d.run.done = true; helpers.unlock('vl8_b13_14_tn1', 'Khối lượng riêng nhôm: D = 2,7 g/cm³!'); } }
    else if (lid === 'vl8_b15') { const seq = ['flat', 'stack', 'stand']; d.mode = seq[Math.min(2, Math.floor(ad.t / 0.6))]; d.tested[d.mode] = true; if (d.tested.flat && d.tested.stack && d.tested.stand) { d.run.done = true; helpers.unlock('vl8_b15_tn1', 'Áp suất p = F / S tăng khi tăng F hoặc giảm S!'); } }
    else if (lid === 'vl8_b16') { d.level = 1; d.run.done = true; helpers.unlock('vl8_b16_tn1', 'Áp suất chất lỏng tăng theo độ sâu!'); }
    else if (lid === 'vl8_b17') { d.step = Math.min(3, Math.floor(ad.t / 0.65) + 1); if (d.step >= 3) { d.run.air = d.run.water = d.run.cup = true; helpers.unlock('vl8_b17_tn1', 'Fₐ = P₁ − P₂ = P nước tràn = 0,5 N!'); } }
    else if (lid === 'vl8_b18_19' && ad.t > 0.8) { d.pos = 4; d.run.done = true; helpers.unlock('vl8_b18_19_tn1', 'Đòn bẩy cân bằng khi F₁ · d₁ = F₂ · d₂!'); }
    else if (lid === 'vl8_b20') { d.rubbed = true; d.run.rubbed = true; if (ad.t > 0.8) { d.tested = true; d.run.done = true; helpers.unlock('vl8_b20_tn1', 'Vật nhiễm điện hút vật nhẹ; cùng dấu đẩy!'); } }
    else if (lid === 'vl8_b27') d.heating = true;
    else if (lid === 'vl8_b28_29') {
      if (expId === 'tn1') d.lampOn = true;
      else { if (!d.tested.hot) { d.bath = 'hot'; d.tested.hot = true; } else if (ad.t > 1.0) { d.bath = 'cold'; d.tested.cold = true; d.run.done = true; helpers.unlock('vl8_b28_29_tn2', 'Chất lỏng nở ra khi nóng lên và co lại khi lạnh đi!'); } }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'vl8_b27' && d.heating) {
      d.dtC = Math.min(9, d.dtC + dt * 3.8);
      d.q = Math.round(d.dtC * 840);
      if (d.dtC >= 9 && !d.run.done) { d.run.done = true; d.heating = false; helpers.unlock('vl8_b27_tn1', 'Đo năng lượng nhiệt bằng joulemeter: Δt = 9 °C → Q = 7560 J!'); }
    } else if (lid === 'vl8_b28_29' && expId === 'tn1' && d.lampOn) {
      d.t += dt;
      for (let i = 0; i < 4; i++) if (d.t > 0.65 * (i + 1)) d.dropped[i] = true;
      if (d.dropped[3] && !d.run.done) { d.run.done = true; helpers.unlock('vl8_b28_29_tn1', 'Nhiệt dẫn dọc theo thanh đồng: các đinh rơi lần lượt 1 → 2 → 3 → 4!'); }
    } else if (lid === 'vl8_b28_29' && expId === 'tn2') {
      const target = d.bath === 'hot' ? 0.88 : (d.bath === 'cold' ? 0.16 : 0.45);
      d.level = damp(d.level, target, 3.5, dt);
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'vl8_b13_14') {
      drawReadoutPill(ctx, 350, 250, d.mDone ? 'Cân điện tử: m = 270 g' : 'Chưa cân khối lượng', d.mDone ? 'success' : 'normal', isDark, 230);
      drawReadoutPill(ctx, 650, 250, d.vDone ? 'Ống đong: V = 100 cm³' : 'Chưa đo thể tích', d.vDone ? 'success' : 'normal', isDark, 230);
      if (d.run.done) drawReadoutPill(ctx, 500, 325, 'D = m / V = 2,7 g/cm³ (Nhôm)', 'success', isDark, 280);
      ctx.fillStyle = d.mDone ? '#10b981' : '#0284c7'; roundRect(ctx, 240, 396, 220, 48, 12, true, false);
      ctx.fillStyle = d.vDone ? '#10b981' : '#0284c7'; roundRect(ctx, 530, 396, 240, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Cân khối lượng m', 350, 425); ctx.fillText('Đo thể tích V (bình tràn)', 650, 425);
    } else if (lid === 'vl8_b15') {
      const sink = d.mode === 'flat' ? 14 : (d.mode === 'stack' ? 30 : 48);
      ctx.fillStyle = '#fde68a'; roundRect(ctx, 260, 290, 480, 74, 10, true, false);
      ctx.fillStyle = '#475569';
      if (d.mode === 'flat') roundRect(ctx, 430, 252 + sink, 140, 38, 6, true, false);
      else if (d.mode === 'stack') { roundRect(ctx, 430, 252 + sink, 140, 38, 6, true, false); roundRect(ctx, 430, 212 + sink, 140, 38, 6, true, false); }
      else roundRect(ctx, 481, 150 + sink, 38, 140, 6, true, false);
      const lbl = d.mode === 'flat' ? 'Độ lún nhỏ (p = 1×)' : (d.mode === 'stack' ? 'Độ lún vừa (tăng F → p = 2×)' : 'Độ lún sâu nhất (giảm S → p ≈ 3,7×)');
      drawReadoutPill(ctx, 500, 140, lbl, d.run.done ? 'success' : 'normal', isDark, 300);
      [{ id: 'flat', x: 260, l: '1 khối nằm' }, { id: 'stack', x: 500, l: 'Chồng 2 khối' }, { id: 'stand', x: 740, l: '1 khối đứng' }].forEach(b => {
        ctx.fillStyle = d.mode === b.id ? '#0284c7' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = d.tested[b.id] ? '#10b981' : '#94a3b8'; roundRect(ctx, b.x - 100, 396, 200, 48, 12, true, true);
        ctx.fillStyle = d.mode === b.id ? '#fff' : txt; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(b.l, b.x, 425);
      });
    } else if (lid === 'vl8_b16') {
      ctx.fillStyle = `rgba(56,189,248,${d.level ? 0.55 : 0.12})`; ctx.fillRect(410, d.level ? 185 : 335, 180, d.level ? 175 : 25);
      ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155'; ctx.lineWidth = 3; ctx.strokeRect(410, 175, 180, 185);
      [215, 275, 335].forEach((y, i) => {
        const bulge = d.level ? (i + 1) * 11 : 2;
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath(); ctx.ellipse(592, y, bulge, 16, 0, -Math.PI / 2, Math.PI / 2); ctx.fill();
      });
      ctx.fillStyle = d.run.done ? '#10b981' : '#0284c7'; roundRect(ctx, 370, 396, 260, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.level ? 'Càng sâu, màng cao su càng phồng!' : 'Đổ nước vào bình', 500, 425);
    } else if (lid === 'vl8_b17') {
      const steps = ['Bước 1: Đo P₁ ngoài không khí', 'P₁ = 1,5 N · Bước 2: Nhúng vào nước', 'P₁ = 1,5 N · P₂ = 1,0 N · Bước 3: Cân nước tràn', 'Fₐ = P₁ − P₂ = 0,5 N = P nước tràn ✓'];
      drawReadoutPill(ctx, 500, 235, steps[d.step], d.step === 3 ? 'success' : 'normal', isDark, 350);
      ctx.fillStyle = d.step === 3 ? '#10b981' : '#0284c7'; roundRect(ctx, 360, 396, 280, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.step < 3 ? 'Thực hiện bước tiếp theo' : 'Đã kiểm chứng Archimedes ✓', 500, 425);
    } else if (lid === 'vl8_b18_19') {
      const tilt = (d.pos - 4) * 0.08;
      ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.moveTo(475, 340); ctx.lineTo(525, 340); ctx.lineTo(500, 275); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.translate(500, 275); ctx.rotate(tilt);
      ctx.fillStyle = '#f59e0b'; roundRect(ctx, -250, -8, 500, 16, 6, true, false);
      // Left 2 weights at -2 (-80px)
      ctx.fillStyle = '#0284c7'; roundRect(ctx, -104, 14, 48, 44, 6, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('2 N', -80, 40);
      // Right 1 weight at pos * 40
      ctx.fillStyle = '#f43f5e'; roundRect(ctx, d.pos * 40 - 24, 14, 48, 36, 6, true, false);
      ctx.fillStyle = '#fff'; ctx.fillText('1 N', d.pos * 40, 36);
      ctx.restore();
      drawReadoutPill(ctx, 500, 170, d.pos === 4 ? 'CÂN BẰNG! 2 N × 2 = 1 N × 4' : `Vị trí quả phải: vạch ${d.pos} (cần vạch 4)`, d.pos === 4 ? 'success' : 'normal', isDark, 290);
      ctx.fillStyle = '#0284c7'; roundRect(ctx, 270, 396, 180, 48, 12, true, false);
      roundRect(ctx, 550, 396, 180, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('← Dịch trái', 360, 425); ctx.fillText('Dịch phải →', 640, 425);
    } else if (lid === 'vl8_b20') {
      ctx.fillStyle = d.rubbed ? '#a855f7' : '#38bdf8'; roundRect(ctx, 250, 250, 260, 24, 12, true, false);
      ctx.fillStyle = '#facc15';
      for (let i = 0; i < 6; i++) {
        const y = d.tested ? 286 + (i % 2) * 8 : 352;
        roundRect(ctx, 320 + i * 24, y, 16, 10, 3, true, false);
      }
      drawReadoutPill(ctx, 500, 185, d.tested ? 'Đũa hút mảnh giấy & đẩy đũa nhựa khác!' : (d.rubbed ? 'Đũa đã nhiễm điện âm (−)' : 'Chưa cọ xát đũa nhựa'), d.run.done ? 'success' : 'normal', isDark, 300);
      ctx.fillStyle = d.rubbed ? '#10b981' : '#0284c7'; roundRect(ctx, 180, 396, 240, 48, 12, true, false);
      ctx.fillStyle = d.tested ? '#10b981' : '#0284c7'; roundRect(ctx, 510, 396, 260, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Cọ xát đũa nhựa với len', 300, 425); ctx.fillText('Đưa gần giấy & đũa khác', 640, 425);
    } else if (lid === 'vl8_b27') {
      ctx.fillStyle = '#0f172a'; roundRect(ctx, 380, 165, 240, 90, 14, true, false);
      ctx.fillStyle = '#38bdf8'; ctx.font = `800 22px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(`Q = ${d.q} J`, 500, 205);
      ctx.fillStyle = '#fbbf24'; ctx.font = `700 15px ${FONT}`; ctx.fillText(`Δt = +${d.dtC.toFixed(1)} °C`, 500, 236);
      drawHotWaterBeakerBack(ctx, { x: 500, y: 315, temp: 25 + d.dtC, boiling: false }, isDark);
      drawHotWaterBeakerFront(ctx, { x: 500, y: 315, temp: 25 + d.dtC, boiling: false }, isDark);
      ctx.fillStyle = d.run.done ? '#10b981' : '#0284c7'; roundRect(ctx, 380, 396, 240, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.run.done ? 'Hoàn thành phép đo (+9 °C) ✓' : (d.heating ? 'Đang cấp điện 12 V...' : 'Bật nguồn 12 V đun nước'), 500, 425);
    } else if (lid === 'vl8_b28_29') {
      if (expId === 'tn1') {
        ctx.fillStyle = '#d97706'; roundRect(ctx, 250, 235, 500, 18, 6, true, false);
        for (let i = 0; i < 4; i++) {
          const x = 390 + i * 95;
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(x, d.dropped[i] ? 350 : 254, 8, 36);
        }
        drawSpiritLamp(ctx, { x: 280, y: 340, on: d.lampOn }, isDark, nowMs);
        ctx.fillStyle = d.run.done ? '#10b981' : '#0284c7'; roundRect(ctx, 390, 396, 220, 48, 12, true, false);
        ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(d.lampOn ? 'Tắt đèn cồn' : 'Bật đèn cồn đun nóng', 500, 425);
      } else {
        ctx.fillStyle = d.bath === 'hot' ? 'rgba(251,146,60,0.45)' : (d.bath === 'cold' ? 'rgba(56,189,248,0.45)' : 'rgba(148,163,184,0.2)');
        roundRect(ctx, 360, 275, 280, 105, 14, true, true);
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath(); ctx.arc(500, 325, 32, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(492, 130 + (1 - d.level) * 160, 16, 190 - (1 - d.level) * 160);
        ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155'; ctx.lineWidth = 2.5;
        ctx.strokeRect(490, 125, 20, 175);
        ctx.fillStyle = d.bath === 'hot' ? '#f97316' : '#0284c7'; roundRect(ctx, 240, 396, 200, 48, 12, true, false);
        ctx.fillStyle = d.bath === 'cold' ? '#06b6d4' : '#0284c7'; roundRect(ctx, 560, 396, 200, 48, 12, true, false);
        ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText('Nhúng nước nóng', 340, 425); ctx.fillText('Nhúng nước lạnh', 660, 425);
      }
    }
  }
};
