/* ==========================================================================
   AR LAB — KHTN 8 Hóa học (Mở rộng theo docs/TONG_HOP_KHTN_6_9_KNTT.md)
   6 bài · 11 thí nghiệm:
   - k8_b1_ph (tn1):        Thiết bị đo pH
   - k8_b4    (tn1):        Định luật bảo toàn khối lượng (BaCl₂ + Na₂SO₄)
   - k8_b8_kl (tn1, tn2):   Acid loãng + Kim loại (Zn, Fe)
   - k8_b10   (tn1):        Thang pH 1–14 (6 mẫu đời sống)
   - k8_b11   (tn1, tn2):   Oxide (CO₂ + Ca(OH)₂, CuO + H₂SO₄)
   - k8_b12   (tn1..tn4):   Tính chất hóa học của Muối (4 ống nghiệm)
   ========================================================================== */

const LabK8Extra = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'k8_b1_ph'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'k8_b1_ph') this.s.k8_b1_ph_tn1 = { ph: 7.0, cur: null, tested: { lemon: false, rain: false, tap: false, lime: false }, run: { done: false } };
    if (!only || only === 'k8_b4') this.s.k8_b4_tn1 = { poured: false, mixProg: 0, run: { mixed: false, done: false } };
    if (!only || only === 'k8_b8_kl') {
      this.s.k8_b8_kl_tn1 = { dropped: false, fizzT: 0, run: { done: false } };
      this.s.k8_b8_kl_tn2 = { dropped: false, fizzT: 0, run: { done: false } };
    }
    if (!only || only === 'k8_b10') this.s.k8_b10_tn1 = { selected: null, tested: { lemon: false, vinegar: false, water: false, soda: false, baking: false, soap: false }, run: { done: false } };
    if (!only || only === 'k8_b11') {
      this.s.k8_b11_tn1 = { started: false, cloud: 0, run: { done: false } };
      this.s.k8_b11_tn2 = { added: false, blue: 0, run: { done: false } };
    }
    if (!only || only === 'k8_b12') {
      this.s.k8_b12_tn1 = { started: false, p: 0, run: { done: false } };
      this.s.k8_b12_tn2 = { started: false, p: 0, run: { done: false } };
      this.s.k8_b12_tn3 = { started: false, p: 0, run: { done: false } };
      this.s.k8_b12_tn4 = { started: false, p: 0, run: { done: false } };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    if (lid === 'k8_b1_ph') return [
      { label: 'Đo pH nước chanh (môi trường acid)', done: d.tested.lemon },
      { label: 'Đo pH nước mưa', done: d.tested.rain },
      { label: 'Đo pH nước máy (trung tính)', done: d.tested.tap },
      { label: 'Đo pH nước vôi trong (môi trường base)', done: d.tested.lime }
    ];
    if (lid === 'k8_b4') return [
      { label: 'Rót trộn 2 cốc BaCl₂ và Na₂SO₄ trên cân điện tử', done: d.poured },
      { label: 'Đối chiếu khối lượng trước và sau phản ứng (m₁ = m₂ = 185,0 g)', done: d.run.done }
    ];
    if (lid === 'k8_b8_kl') return [
      { label: expId === 'tn1' ? 'Thả mảnh Zn vào ống nghiệm HCl 1 M' : 'Thả đinh Fe vào ống nghiệm HCl 1 M', done: d.dropped },
      { label: expId === 'tn1' ? 'Quan sát sủi bọt mạnh khí H₂' : 'Quan sát sủi bọt khí H₂ & dung dịch lục nhạt', done: d.run.done }
    ];
    if (lid === 'k8_b10') {
      const cnt = Object.values(d.tested).filter(Boolean).length;
      return [
        { label: 'Thử mẫu đời sống thứ 1 với giấy pH', done: cnt >= 1 },
        { label: 'Thử mẫu đời sống thứ 2 với giấy pH', done: cnt >= 2 },
        { label: 'Thử mẫu đời sống thứ 3 với giấy pH', done: cnt >= 3 },
        { label: 'Thử mẫu đời sống thứ 4 với giấy pH', done: cnt >= 4 }
      ];
    }
    if (lid === 'k8_b11') return [
      { label: expId === 'tn1' ? 'Bắt đầu sục khí CO₂ qua nước vôi trong' : 'Cho bột CuO vào ống nghiệm H₂SO₄ loãng', done: expId === 'tn1' ? d.started : d.added },
      { label: expId === 'tn1' ? 'Quan sát vẩn đục trắng CaCO₃↓' : 'Quan sát dung dịch xanh lam CuSO₄', done: d.run.done }
    ];
    if (lid === 'k8_b12') {
      const lbls = {
        tn1: ['Ngâm đinh Fe vào dung dịch CuSO₄', 'Quan sát lớp đồng đỏ bám ngoài đinh Fe'],
        tn2: ['Trộn BaCl₂ với dung dịch H₂SO₄', 'Quan sát kết tủa trắng BaSO₄↓'],
        tn3: ['Trộn BaCl₂ với dung dịch Na₂SO₄', 'Quan sát kết tủa trắng BaSO₄↓'],
        tn4: ['Trộn CuSO₄ với dung dịch NaOH', 'Quan sát kết tủa xanh lam Cu(OH)₂↓']
      };
      const pair = lbls[expId] || ['Thực hiện phản ứng muối', 'Quan sát hiện tượng tạo thành'];
      return [
        { label: pair[0], done: d.started },
        { label: pair[1], done: d.run.done }
      ];
    }
    return [];
  },

  getNextStep(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return { text: '', from: null, to: null };
    if (d.run.done) return { text: 'Hoàn thành thí nghiệm! Mở mục "Câu hỏi" để ôn kiến thức.', from: null, to: null };
    if (lid === 'k8_b1_ph') {
      const order = [
        { id: 'lemon', l: 'Nước chanh', x: 230 },
        { id: 'rain', l: 'Nước mưa', x: 410 },
        { id: 'tap', l: 'Nước máy', x: 590 },
        { id: 'lime', l: 'Nước vôi trong', x: 770 }
      ];
      const next = order.find(it => !d.tested[it.id]);
      if (next) return { text: `Chạm cốc "${next.l}" để nhúng đầu đo pH điện tử.`, from: { x: next.x, y: 410 }, to: null };
    }
    if (lid === 'k8_b4') {
      if (d.poured) return { text: 'Đang trộn BaCl₂ + Na₂SO₄ và đối chiếu số chỉ cân điện tử...', from: null, to: null };
      return { text: 'Chạm "Rót trộn 2 cốc trên cân" để kiểm chứng Định luật BTKL.', from: { x: 500, y: 425 }, to: null };
    }
    if (lid === 'k8_b8_kl') {
      if (d.dropped) return { text: 'Đang quan sát kim loại phản ứng với HCl sủi bọt khí H₂...', from: null, to: null };
      return { text: expId === 'tn1' ? 'Chạm "Thả mảnh kẽm (Zn) vào HCl".' : 'Chạm "Thả đinh sắt (Fe) vào HCl".', from: { x: 500, y: 425 }, to: null };
    }
    if (lid === 'k8_b10') {
      const items = [
        { id: 'lemon', l: 'Chanh', x: 200 }, { id: 'vinegar', l: 'Giấm', x: 320 }, { id: 'soda', l: 'Nước ngọt', x: 440 },
        { id: 'water', l: 'Nước lọc', x: 560 }, { id: 'baking', l: 'Baking soda', x: 680 }, { id: 'soap', l: 'Rửa bát', x: 800 }
      ];
      const cnt = Object.values(d.tested).filter(Boolean).length;
      const next = items.find(it => !d.tested[it.id]);
      if (next) return { text: `Chạm mẫu "${next.l}" để thử giấy chỉ thị pH (${cnt}/4 mẫu).`, from: { x: next.x, y: 415 }, to: null };
    }
    if (lid === 'k8_b11') {
      if (expId === 'tn1' ? d.started : d.added) {
        return { text: expId === 'tn1' ? 'Khí CO₂ đang sục qua nước vôi trong, quan sát kết tủa trắng...' : 'Bột CuO đang tan trong H₂SO₄ tạo dung dịch xanh lam...', from: null, to: null };
      }
      return { text: expId === 'tn1' ? 'Chạm "Bắt đầu sục khí CO₂ qua Ca(OH)₂".' : 'Chạm "Cho bột CuO vào H₂SO₄ loãng".', from: { x: 500, y: 425 }, to: null };
    }
    if (lid === 'k8_b12') {
      if (d.started) return { text: 'Đang quan sát hiện tượng phản ứng trong ống nghiệm...', from: null, to: null };
      return { text: 'Chạm nút thực hiện phản ứng trao đổi trong ống nghiệm.', from: { x: 500, y: 425 }, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'k8_b1_ph') {
      const items = [{ id: 'lemon', ph: 2.4, x: 230 }, { id: 'rain', ph: 5.8, x: 410 }, { id: 'tap', ph: 7.0, x: 590 }, { id: 'lime', ph: 11.8, x: 770 }];
      for (const it of items) if (helpers.hitBox(p.x, p.y, it.x, 410, 155 * pad, 54 * pad)) {
        d.cur = it.id; d.ph = it.ph; d.tested[it.id] = true; LabAudio.playDrop();
        if (Object.values(d.tested).every(Boolean)) { d.run.done = true; helpers.unlock('k8_b1_ph_tn1', 'Đã đo chính xác pH 4 mẫu nước quen thuộc!'); }
        return { consumed: true };
      }
    } else if (lid === 'k8_b4' && helpers.hitBox(p.x, p.y, 500, 425, 280 * pad, 50 * pad)) {
      d.poured = true; d.run.mixed = true; LabAudio.playDrop(); return { consumed: true };
    } else if (lid === 'k8_b8_kl' && helpers.hitBox(p.x, p.y, 500, 425, 260 * pad, 50 * pad)) {
      d.dropped = true; LabAudio.playDrop(); return { consumed: true };
    } else if (lid === 'k8_b10') {
      const items = [
        { id: 'lemon', x: 200, ph: 2 }, { id: 'vinegar', x: 320, ph: 3 }, { id: 'soda', x: 440, ph: 4 },
        { id: 'water', x: 560, ph: 7 }, { id: 'baking', x: 680, ph: 9 }, { id: 'soap', x: 800, ph: 11 }
      ];
      for (const it of items) if (helpers.hitBox(p.x, p.y, it.x, 415, 112 * pad, 50 * pad)) {
        d.selected = it; d.tested[it.id] = true; LabAudio.playDrop();
        if (Object.values(d.tested).filter(Boolean).length >= 4 && !d.run.done) {
          d.run.done = true;
          helpers.unlock('k8_b10_tn1', 'Thang pH: pH < 7 (acid) · pH = 7 (trung tính) · pH > 7 (base)!');
        }
        return { consumed: true };
      }
    } else if (lid === 'k8_b11' && helpers.hitBox(p.x, p.y, 500, 425, 280 * pad, 50 * pad)) {
      if (expId === 'tn1') d.started = true; else d.added = true;
      LabAudio.playDrop(); return { consumed: true };
    } else if (lid === 'k8_b12' && helpers.hitBox(p.x, p.y, 500, 425, 280 * pad, 50 * pad)) {
      d.started = true; LabAudio.playDrop(); return { consumed: true };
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
    if (lid === 'k8_b1_ph') {
      const seq = [{ id: 'lemon', ph: 2.4 }, { id: 'rain', ph: 5.8 }, { id: 'tap', ph: 7.0 }, { id: 'lime', ph: 11.8 }];
      const it = seq[Math.min(3, Math.floor(ad.t / 0.55))];
      d.cur = it.id; d.ph = it.ph; d.tested[it.id] = true;
      if (Object.values(d.tested).every(Boolean)) { d.run.done = true; helpers.unlock('k8_b1_ph_tn1', 'Đã đo chính xác pH 4 mẫu nước quen thuộc!'); }
    } else if (lid === 'k8_b4' && !d.poured) { d.poured = true; d.run.mixed = true; }
    else if (lid === 'k8_b8_kl' && !d.dropped) d.dropped = true;
    else if (lid === 'k8_b10') {
      const seq = [{ id: 'lemon', ph: 2 }, { id: 'vinegar', ph: 3 }, { id: 'water', ph: 7 }, { id: 'soap', ph: 11 }];
      const it = seq[Math.min(3, Math.floor(ad.t / 0.55))];
      d.selected = it; d.tested[it.id] = true;
      if (Object.values(d.tested).filter(Boolean).length >= 4 && !d.run.done) { d.run.done = true; helpers.unlock('k8_b10_tn1', 'Thang pH: pH < 7 (acid) · pH = 7 (trung tính) · pH > 7 (base)!'); }
    } else if (lid === 'k8_b11') { if (expId === 'tn1') d.started = true; else d.added = true; }
    else if (lid === 'k8_b12') d.started = true;
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'k8_b4' && d.poured) {
      d.mixProg = Math.min(1, d.mixProg + dt * 0.55);
      if (d.mixProg >= 0.95 && !d.run.done) { d.run.done = true; helpers.unlock('k8_b4_tn1', 'Bảo toàn khối lượng: m₁ = m₂ = 185,0 g dù đã tạo kết tủa trắng BaSO₄!'); }
    } else if (lid === 'k8_b8_kl' && d.dropped) {
      d.fizzT += dt;
      LabAudio.setFizz(true, expId === 'tn1');
      if (Math.random() < (expId === 'tn1' ? 0.72 : 0.42)) helpers.spawnParticle(500 + (Math.random() - 0.5) * 26, 360, 'bubble');
      if (d.fizzT >= 1.3 && !d.run.done) {
        d.run.done = true;
        LabAudio.setFizz(false);
        helpers.unlock(`k8_b8_kl_${expId}`, expId === 'tn1' ? 'Zn + 2HCl → ZnCl₂ + H₂↑ (sủi bọt mạnh)!' : 'Fe + 2HCl → FeCl₂ + H₂↑ (dung dịch lục nhạt)!');
      }
    } else if (lid === 'k8_b11') {
      if (expId === 'tn1' && d.started) {
        d.cloud = Math.min(1, d.cloud + dt * 0.45);
        if (Math.random() < 0.45) helpers.spawnParticle(600 + (Math.random() - 0.5) * 14, 345, 'bubble');
        if (d.cloud >= 0.95 && !d.run.done) { d.run.done = true; helpers.unlock('k8_b11_tn1', 'CO₂ + Ca(OH)₂ → CaCO₃↓ (vẩn đục trắng) + H₂O!'); }
      } else if (expId === 'tn2' && d.added) {
        d.blue = Math.min(1, d.blue + dt * 0.45);
        if (d.blue >= 0.95 && !d.run.done) { d.run.done = true; helpers.unlock('k8_b11_tn2', 'CuO + H₂SO₄ → CuSO₄ (dung dịch xanh lam) + H₂O!'); }
      }
    } else if (lid === 'k8_b12' && d.started) {
      d.p = Math.min(1, d.p + dt * 0.5);
      if (d.p >= 0.95 && !d.run.done) {
        d.run.done = true;
        const msgs = {
          tn1: 'Fe + CuSO₄ → FeSO₄ + Cu (đồng đỏ bám ngoài đinh sắt)!',
          tn2: 'BaCl₂ + H₂SO₄ → BaSO₄↓ (trắng) + 2HCl!',
          tn3: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ (trắng) + 2NaCl!',
          tn4: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ (xanh lam) + Na₂SO₄!'
        };
        helpers.unlock(`k8_b12_${expId}`, msgs[expId]);
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'k8_b1_ph') {
      ctx.fillStyle = '#0f172a'; roundRect(ctx, 410, 155, 180, 74, 14, true, false);
      ctx.fillStyle = d.ph < 6.5 ? '#f43f5e' : (d.ph > 7.5 ? '#3b82f6' : '#10b981');
      ctx.font = `800 30px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(`pH ${d.ph.toFixed(1)}`, 500, 202);
      const items = [
        { id: 'lemon', l: 'Nước chanh', x: 230, c: '#facc15' },
        { id: 'rain', l: 'Nước mưa', x: 410, c: '#93c5fd' },
        { id: 'tap', l: 'Nước máy', x: 590, c: '#38bdf8' },
        { id: 'lime', l: 'Nước vôi trong', x: 770, c: '#818cf8' }
      ];
      items.forEach(it => {
        ctx.fillStyle = it.c; ctx.fillRect(it.x - 42, 290, 84, 72);
        ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 2;
        ctx.strokeRect(it.x - 44, 275, 88, 88);
        ctx.fillStyle = d.cur === it.id ? '#0284c7' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = d.tested[it.id] ? '#10b981' : '#94a3b8';
        roundRect(ctx, it.x - 75, 386, 150, 48, 12, true, true);
        ctx.fillStyle = d.cur === it.id ? '#fff' : txt; ctx.font = `700 12px ${FONT}`; ctx.fillText(it.l, it.x, 415);
      });
    } else if (lid === 'k8_b4') {
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1'; roundRect(ctx, 320, 320, 360, 62, 12, true, false);
      ctx.fillStyle = '#0f172a'; roundRect(ctx, 410, 336, 180, 32, 8, true, false);
      ctx.fillStyle = '#34d399'; ctx.font = `800 18px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('185.0 g', 500, 358);
      if (!d.poured) {
        ctx.fillStyle = 'rgba(186,230,253,0.72)'; ctx.fillRect(365, 240, 80, 78);
        ctx.fillStyle = 'rgba(226,232,240,0.68)'; ctx.fillRect(555, 240, 80, 78);
        ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.fillText('BaCl₂', 405, 232); ctx.fillText('Na₂SO₄', 595, 232);
      } else {
        ctx.fillStyle = `rgba(248,250,252,${0.4 + d.mixProg * 0.55})`; ctx.fillRect(445, 222, 110, 96);
        ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.fillText('Kết tủa trắng BaSO₄↓', 500, 212);
      }
      ctx.fillStyle = d.run.done ? '#10b981' : '#0284c7'; roundRect(ctx, 360, 400, 280, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.fillText(d.poured ? 'm₁ = m₂ = 185,0 g (Bảo toàn!)' : 'Rót trộn 2 cốc trên cân', 500, 429);
    } else if (lid === 'k8_b8_kl') {
      const col = expId === 'tn1' ? 'rgba(186,230,253,0.55)' : (d.fizzT > 0.6 ? 'rgba(134,239,172,0.58)' : 'rgba(186,230,253,0.55)');
      drawTestTubeInRack(ctx, { x: 500, y: 270, ml: 2.2, pxPerMl: 30, liquidTop: col, liquidBot: col, volumeLabel: expId === 'tn1' ? 'Zn + HCl 1 M' : 'Fe + HCl 1 M', volumeMode: d.run.done ? 'success' : 'normal' }, isDark, true);
      ctx.fillStyle = d.run.done ? '#10b981' : '#0284c7'; roundRect(ctx, 370, 400, 260, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(expId === 'tn1' ? 'Thả mảnh kẽm (Zn) vào HCl' : 'Thả đinh sắt (Fe) vào HCl', 500, 429);
    } else if (lid === 'k8_b10') {
      const colors = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7'];
      colors.forEach((c, i) => {
        const x = 190 + i * 52;
        ctx.fillStyle = c; roundRect(ctx, x, 175, 48, 38, 6, true, false);
        ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), x + 24, 198);
      });
      drawReadoutPill(ctx, 500, 268, d.selected ? `pH = ${d.selected.ph} (${d.selected.ph < 7 ? 'Acid' : (d.selected.ph === 7 ? 'Trung tính' : 'Base')})` : 'Chọn mẫu đời sống để thử giấy pH', d.run.done ? 'success' : 'normal', isDark, 270);
      const items = [
        { id: 'lemon', l: 'Chanh', x: 200 }, { id: 'vinegar', l: 'Giấm', x: 320 }, { id: 'soda', l: 'Nước ngọt', x: 440 },
        { id: 'water', l: 'Nước lọc', x: 560 }, { id: 'baking', l: 'Baking soda', x: 680 }, { id: 'soap', l: 'Rửa bát', x: 800 }
      ];
      items.forEach(it => {
        ctx.fillStyle = d.tested[it.id] ? '#10b981' : (isDark ? '#1e293b' : '#f1f5f9');
        ctx.strokeStyle = '#94a3b8'; roundRect(ctx, it.x - 54, 390, 108, 48, 12, true, true);
        ctx.fillStyle = d.tested[it.id] ? '#fff' : txt; ctx.font = `700 12px ${FONT}`; ctx.fillText(it.l, it.x, 419);
      });
    } else if (lid === 'k8_b11') {
      if (expId === 'tn1') {
        drawTestTubeInRack(ctx, { x: 360, y: 270, ml: 1.8, pxPerMl: 30, liquidTop: 'rgba(186,230,253,0.55)', liquidBot: 'rgba(125,211,252,0.45)', volumeLabel: 'CaCO₃ + HCl', volumeMode: 'normal' }, isDark, true);
        drawTestTubeInRack(ctx, { x: 600, y: 270, ml: 2.2, pxPerMl: 30, cloudiness: d.cloud, cloudColor: 'white', volumeLabel: 'Ca(OH)₂', volumeMode: d.run.done ? 'success' : 'normal' }, isDark, true);
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(360, 175); ctx.lineTo(360, 145); ctx.lineTo(600, 145); ctx.lineTo(600, 325); ctx.stroke();
      } else {
        const c = d.blue > 0.1 ? `rgba(14,165,233,${0.25 + d.blue * 0.65})` : 'rgba(186,230,253,0.48)';
        drawTestTubeInRack(ctx, { x: 500, y: 270, ml: 2.2, pxPerMl: 30, liquidTop: c, liquidBot: c, volumeLabel: d.run.done ? 'CuSO₄ xanh lam' : 'CuO + H₂SO₄', volumeMode: d.run.done ? 'success' : 'normal' }, isDark, true);
      }
      ctx.fillStyle = d.run.done ? '#10b981' : '#0284c7'; roundRect(ctx, 360, 400, 280, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(expId === 'tn1' ? 'Bắt đầu sục khí CO₂ qua Ca(OH)₂' : 'Cho bột CuO vào H₂SO₄ loãng', 500, 429);
    } else if (lid === 'k8_b12') {
      let col = 'rgba(56,189,248,0.65)', cloud = 0, cloudC = 'white', lbl = 'Ống nghiệm';
      if (expId === 'tn1') { col = d.p > 0.3 ? `rgba(134,239,172,${0.4 + d.p * 0.4})` : 'rgba(14,165,233,0.68)'; lbl = d.run.done ? 'Đồng đỏ bám đinh Fe' : 'Fe + CuSO₄'; }
      else if (expId === 'tn2') { col = 'rgba(226,232,240,0.6)'; cloud = d.p; lbl = d.run.done ? 'Kết tủa trắng BaSO₄↓' : 'BaCl₂ + H₂SO₄'; }
      else if (expId === 'tn3') { col = 'rgba(226,232,240,0.6)'; cloud = d.p; lbl = d.run.done ? 'Kết tủa trắng BaSO₄↓' : 'BaCl₂ + Na₂SO₄'; }
      else { col = 'rgba(14,165,233,0.78)'; lbl = d.run.done ? 'Kết tủa xanh Cu(OH)₂↓' : 'CuSO₄ + NaOH'; }
      drawTestTubeInRack(ctx, { x: 500, y: 270, ml: 2.3, pxPerMl: 30, liquidTop: col, liquidBot: col, cloudiness: cloud, cloudColor: cloudC, volumeLabel: lbl, volumeMode: d.run.done ? 'success' : 'normal' }, isDark, true);
      ctx.fillStyle = d.run.done ? '#10b981' : '#0284c7'; roundRect(ctx, 360, 400, 280, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.run.done ? 'Đã quan sát hiện tượng ✓' : 'Thực hiện phản ứng trong ống', 500, 429);
    }
  }
};
