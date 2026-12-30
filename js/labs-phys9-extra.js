/* ==========================================================================
   AR LAB — KHTN (Vật lí) Lớp 9 (Mở rộng theo docs/TONG_HOP_KHTN_6_9_KNTT.md)
   Chuẩn đồ họa draw-props.js · Kéo–thả trực tiếp & tự động căn vạch:
   - vl9_b5   (tn1):      Khúc xạ ánh sáng (kéo đèn trên thước đo độ + snap 20/30/40/45/60°)
   - vl9_b6   (tn1):      Phản xạ toàn phần (kéo đèn trên thước đo độ + snap 41,8° & 30/45/60°)
   - vl9_b7   (tn1):      Tán sắc ánh sáng (bật đèn + kéo lăng kính lên băng quang học)
   - vl9_b8_9 (tn1, tn2): Kéo lắp TKHT/TKPK + Silbermann kéo vật F/màn snap 20,0 cm
   - vl9_b14  (tn1, tn2): Cảm ứng điện từ (nam châm thanh + điện kế) & Máy phát AC
   ========================================================================== */

const LabPhys9Extra = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'vl9_b5'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'vl9_b5') {
      this.s.vl9_b5_tn1 = { i: 30, snappedDeg: 30, tested: { 20: false, 40: false, 60: false }, run: { done: false } };
    }
    if (!only || only === 'vl9_b6') {
      this.s.vl9_b6_tn1 = { i: 25, snappedDeg: null, tir: false, run: { done: false } };
    }
    if (!only || only === 'vl9_b7') {
      this.s.vl9_b7_tn1 = { lampOn: false, prismIn: false, prism: { x: 295, y: 422, hx: 295, hy: 422 }, run: { done: false } };
    }
    if (!only || only === 'vl9_b8_9') {
      this.s.vl9_b8_9_tn1 = {
        lens: null,
        lenses: [
          { id: 'conv', label: 'TKHT', x: 330, y: 416, hx: 330, hy: 416 },
          { id: 'div', label: 'TKPK', x: 670, y: 416, hx: 670, hy: 416 }
        ],
        tested: { conv: false, div: false },
        run: { done: false }
      };
      this.s.vl9_b8_9_tn2 = { d: 14, snapped2f: false, found: false, mgDone: false, run: { done: false } }; // 2f = 20.0 cm
    }
    if (!only || only === 'vl9_b14') {
      this.s.vl9_b14_tn1 = { magX: 280, vel: 0, swings: 0, run: { done: false } };
      this.s.vl9_b14_tn2 = { spinning: false, phase: 0, t: 0, run: { done: false } };
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  _b5EmitPos(deg) {
    const cx = 500, cy = 246, r = 150;
    const rad = (deg * Math.PI) / 180;
    return { x: cx - Math.sin(rad) * r, y: cy - Math.cos(rad) * r };
  },
  _b6EmitPos(deg) {
    const cx = 500, cy = 246, r = 150;
    const rad = (deg * Math.PI) / 180;
    return { x: cx - Math.sin(rad) * r, y: cy + Math.cos(rad) * r };
  },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    if (lid === 'vl9_b5') return [
      { label: 'Kéo đèn tia tới tới góc i = 20° và đo góc khúc xạ r', done: d.tested[20] },
      { label: 'Kéo đèn tia tới tới góc i = 40° và kiểm chứng sin i / sin r', done: d.tested[40] },
      { label: 'Kéo đèn tia tới tới góc i = 60° hoàn tất bảng đo', done: d.tested[60] }
    ];
    if (lid === 'vl9_b6') return [{ label: 'Kéo đèn tia tới trên thước đo độ tới góc 45° (vượt iₜₕ = 41,8°)', done: d.run.done }];
    if (lid === 'vl9_b7') return [
      { label: 'Chạm bật đèn sáng trắng trên băng quang học', done: d.lampOn || d.run.done },
      { label: 'Kéo lăng kính đặt vào chùm sáng thu dải màu cầu vồng', done: d.prismIn || d.run.done }
    ];
    if (lid === 'vl9_b8_9') {
      if (expId === 'tn1') return [
        { label: 'Kéo thấu kính hội tụ (TKHT) lắp vào giá giữa', done: d.tested.conv },
        { label: 'Kéo thấu kính phân kì (TKPK) lắp vào giá giữa', done: d.tested.div }
      ];
      return [{ label: 'Kéo vật sáng F (hoặc màn) tới mốc d = d′ = 2f = 20,0 cm → f = 10 cm', done: d.run.done }];
    }
    if (lid === 'vl9_b14') {
      if (expId === 'tn1') return [
        { label: 'Kéo thanh nam châm di chuyển gần/trong cuộn dây', done: d.swings > 0.25 || d.run.done },
        { label: 'Đưa ra vào liên tục làm kim điện kế lệch rõ rệt', done: d.run.done }
      ];
      return [
        { label: 'Chạm quay nam châm trước cuộn dây', done: d.spinning || d.t > 0 || d.run.done },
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
      const target = !d.tested[20] ? 20 : (!d.tested[40] ? 40 : 60);
      return { text: `Kéo đèn tia tới dọc thước đo độ tới góc i = ${target}° để đo r.`, from: this._b5EmitPos(d.i), to: this._b5EmitPos(target) };
    }
    if (lid === 'vl9_b6') {
      return { text: `Kéo đèn tia tới dọc cung tròn (hiện i = ${d.i.toFixed(1)}°) tới góc 45° vượt iₜₕ = 41,8°.`, from: this._b6EmitPos(d.i), to: this._b6EmitPos(45) };
    }
    if (lid === 'vl9_b7') {
      if (!d.lampOn) return { text: 'Chạm bật công tắc trên đèn sáng trắng.', from: { x: 205, y: 268 }, to: null };
      return { text: 'Kéo lăng kính đặt vào đường truyền chùm sáng ở giữa băng quang học.', from: { x: d.prism.x, y: d.prism.y }, to: { x: 500, y: 268 } };
    }
    if (lid === 'vl9_b8_9') {
      if (expId === 'tn1') {
        const nextL = d.lenses.find(l => !d.tested[l.id]) || d.lenses[0];
        return { text: `Kéo thấu kính ${nextL.label} lắp vào khe giữ ở giữa (x = 500).`, from: { x: nextL.x, y: nextL.y }, to: { x: 500, y: 265 } };
      }
      const objX = 500 - d.d * 10;
      return { text: `Kéo vật sáng F (hiện d = ${d.d.toFixed(1)} cm) tới mốc 2F = 20,0 cm để ảnh rõ bằng vật.`, from: { x: objX, y: 245 }, to: { x: 300, y: 245 } };
    }
    if (lid === 'vl9_b14') {
      if (expId === 'tn1') {
        if (d.magX < 440) return { text: 'Kéo thanh nam châm đẩy sâu vào trong cuộn dây kín.', from: { x: d.magX, y: 280 }, to: { x: 560, y: 280 } };
        return { text: 'Kéo ngược thanh nam châm ra khỏi cuộn dây để kim điện kế tiếp tục lệch.', from: { x: d.magX, y: 280 }, to: { x: 260, y: 280 } };
      }
      if (d.spinning) return { text: 'Quan sát 2 đèn LED sáng luân phiên tạo dòng điện xoay chiều (AC)...', from: null, to: null };
      return { text: 'Chạm vào nam châm gắn tay quay (hoặc nút quay) để tạo dòng điện xoay chiều.', from: { x: 360, y: 265 }, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl9_b5') {
      const emit = this._b5EmitPos(d.i);
      if (helpers.hitBox(p.x, p.y, emit.x, emit.y, 115 * pad, 115 * pad) || (p.y < 246 && helpers.hitCircle(p.x, p.y, 500, 246, 195 * pad))) {
        return { target: 'vl9_b5_emit', obj: { x: emit.x, y: emit.y } };
      }
    } else if (lid === 'vl9_b6') {
      const emit = this._b6EmitPos(d.i);
      if (helpers.hitBox(p.x, p.y, emit.x, emit.y, 115 * pad, 115 * pad) || (p.y > 246 && p.x < 520 && helpers.hitCircle(p.x, p.y, 500, 246, 195 * pad))) {
        return { target: 'vl9_b6_emit', obj: { x: emit.x, y: emit.y } };
      }
    } else if (lid === 'vl9_b7') {
      if (helpers.hitBox(p.x, p.y, 205, 268, 120 * pad, 90 * pad)) {
        d.lampOn = !d.lampOn; LabAudio.playGlassClick();
        if (d.lampOn && d.prismIn && !d.run.done) { d.run.done = true; helpers.unlock('vl9_b7_tn1', 'Tán sắc ánh sáng trắng qua lăng kính thành dải màu đỏ → tím!'); }
        return { consumed: true };
      }
      if (helpers.hitBox(p.x, p.y, d.prism.x, d.prism.y, 130 * pad, 130 * pad)) {
        return { target: 'vl9_b7_prism', obj: d.prism };
      }
    } else if (lid === 'vl9_b8_9' && expId === 'tn1') {
      for (const l of d.lenses) {
        if (helpers.hitBox(p.x, p.y, l.x, l.y, 95 * pad, 115 * pad)) {
          return { target: `vl9_b8_lens_${l.id}`, obj: l };
        }
      }
    } else if (lid === 'vl9_b8_9' && expId === 'tn2') {
      const objX = 500 - d.d * 10;
      const scrX = 500 + d.d * 10;
      if (helpers.hitBox(p.x, p.y, objX, 245, 75 * pad, 125 * pad)) {
        return { target: 'vl9_b8_obj', obj: { x: objX, y: 245 } };
      }
      if (helpers.hitBox(p.x, p.y, scrX, 265, 75 * pad, 145 * pad)) {
        return { target: 'vl9_b8_scr', obj: { x: scrX, y: 265 } };
      }
    } else if (lid === 'vl9_b14' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.magX, 280, 160 * pad, 68 * pad)) return { target: 'vl9_mag', obj: { x: d.magX, y: 280 } };
    } else if (lid === 'vl9_b14' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 360, 265, 160 * pad, 160 * pad) || helpers.hitBox(p.x, p.y, 500, 420, 240 * pad, 52 * pad)) {
        d.spinning = !d.spinning; LabAudio.playGlassClick(); return { consumed: true };
      }
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'vl9_b5_emit') {
      const d = this.s.vl9_b5_tn1;
      const dx = Math.max(0, 500 - nx);
      const dy = Math.max(10, 246 - ny);
      const rawDeg = Math.max(0, Math.min(80, (Math.atan2(dx, dy) * 180) / Math.PI));
      const notches = [20, 30, 40, 45, 60];
      const cands = notches.filter(n => Math.abs(rawDeg - n) <= 2.2);
      let snap = null;
      if (cands.length > 0) snap = cands.reduce((a, b) => Math.abs(rawDeg - a) <= Math.abs(rawDeg - b) ? a : b);
      const prevSnap = d.snappedDeg;
      d.i = rawDeg;
      d.snappedDeg = snap;
      if (snap !== null && snap !== prevSnap) LabAudio.playGlassClick();
    } else if (target === 'vl9_b6_emit') {
      const d = this.s.vl9_b6_tn1;
      const dx = Math.max(5, 500 - nx);
      const dy = Math.max(5, ny - 246);
      const rawDeg = Math.max(5, Math.min(75, (Math.atan2(dx, dy) * 180) / Math.PI));
      const notches = [
        { deg: 41.8, tol: 1.2 },
        { deg: 30, tol: 2.2 },
        { deg: 45, tol: 2.2 },
        { deg: 60, tol: 2.2 }
      ];
      const cands = notches.filter(n => Math.abs(rawDeg - n.deg) <= n.tol);
      let best = null;
      if (cands.length > 0) best = cands.reduce((a, b) => Math.abs(rawDeg - a.deg) <= Math.abs(rawDeg - b.deg) ? a : b);
      const prevSnap = d.snappedDeg;
      const nextSnap = best ? best.deg : null;
      d.i = rawDeg;
      d.snappedDeg = nextSnap;
      if (nextSnap !== null && prevSnap !== nextSnap) LabAudio.playGlassClick();
    } else if (target === 'vl9_b7_prism') {
      const d = this.s.vl9_b7_tn1;
      d.prism.x = Math.max(255, Math.min(705, nx));
      d.prism.y = Math.max(175, Math.min(440, ny));
    } else if (target && target.startsWith('vl9_b8_lens_')) {
      const id = target.slice('vl9_b8_lens_'.length);
      const l = this.s.vl9_b8_9_tn1.lenses.find(it => it.id === id);
      if (l) {
        l.x = nx; l.y = ny;
        if (this.s.vl9_b8_9_tn1.lens === id && (Math.abs(nx - 500) > 65 || Math.abs(ny - 265) > 70)) {
          this.s.vl9_b8_9_tn1.lens = null;
        }
      }
    } else if (target === 'vl9_b8_obj' || target === 'vl9_b8_scr') {
      const d = this.s.vl9_b8_9_tn2;
      const rawD = target === 'vl9_b8_obj'
        ? Math.max(12, Math.min(28, (500 - nx) / 10))
        : Math.max(12, Math.min(28, (nx - 500) / 10));
      const prevSnap = d.snapped2f;
      d.d = rawD;
      d.snapped2f = Math.abs(rawD - 20.0) <= 1.0;
      if (d.snapped2f && !prevSnap) LabAudio.playGlassClick();
    } else if (target === 'vl9_mag') {
      const d = this.s.vl9_b14_tn1;
      const clamped = Math.max(220, Math.min(620, nx));
      d.vel = clamped - d.magX;
      d.magX = clamped;
    }
  },

  onPointerUp(target) {
    if (target === 'vl9_b5_emit') {
      const d = this.s.vl9_b5_tn1;
      if (d.snappedDeg !== null) d.i = d.snappedDeg;
    } else if (target === 'vl9_b6_emit') {
      const d = this.s.vl9_b6_tn1;
      if (d.snappedDeg !== null) d.i = d.snappedDeg;
    } else if (target === 'vl9_b7_prism') {
      const d = this.s.vl9_b7_tn1;
      if (d.prism.x >= 285 && d.prism.x <= 690 && d.prism.y >= 230 && d.prism.y <= 326) {
        d.prism.y = 268;
        LabAudio.playGlassClick();
      }
    } else if (target === 'vl9_b8_obj' || target === 'vl9_b8_scr') {
      const d = this.s.vl9_b8_9_tn2;
      if (d.snapped2f) d.d = 20.0;
    }
  },

  onHover(expId, p, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'vl9_b5') {
      const emit = this._b5EmitPos(d.i);
      if (helpers.hitBox(p.x, p.y, emit.x, emit.y, 105, 105)) {
        return { text: 'Đèn tia tới (Kéo dọc thước đo độ: 20°, 40°, 60°)', x: emit.x, y: emit.y - 32, grab: true };
      }
    } else if (lid === 'vl9_b6') {
      const emit = this._b6EmitPos(d.i);
      if (helpers.hitBox(p.x, p.y, emit.x, emit.y, 105, 105)) {
        return { text: 'Đèn tia tới (Kéo dọc thước đo độ tới góc 45°)', x: emit.x, y: emit.y - 32, grab: true };
      }
    } else if (lid === 'vl9_b7') {
      if (helpers.hitBox(p.x, p.y, 205, 268, 115, 85)) return { text: d.lampOn ? 'Đèn sáng trắng (Chạm tắt)' : 'Đèn sáng trắng (Chạm bật)', x: 205, y: 215, grab: true };
      if (helpers.hitBox(p.x, p.y, d.prism.x, d.prism.y, 120, 120)) return { text: d.prismIn ? 'Lăng kính (Kéo dọc chùm sáng để đổi độ rộng dải màu)' : 'Lăng kính thủy tinh (Kéo đặt vào chùm sáng)', x: d.prism.x, y: d.prism.y - 68, grab: true };
    } else if (lid === 'vl9_b8_9' && expId === 'tn1') {
      for (const l of d.lenses) {
        if (helpers.hitBox(p.x, p.y, l.x, l.y, 90, 110)) {
          return { text: `${l.label} (Kéo lắp vào khe giữa băng quang học)`, x: l.x, y: l.y - 64, grab: true };
        }
      }
    } else if (lid === 'vl9_b8_9' && expId === 'tn2') {
      const objX = 500 - d.d * 10;
      const scrX = 500 + d.d * 10;
      if (helpers.hitBox(p.x, p.y, objX, 245, 70, 120)) return { text: 'Vật sáng F (Kéo tới mốc 2F = 20,0 cm)', x: objX, y: 185, grab: true };
      if (helpers.hitBox(p.x, p.y, scrX, 265, 70, 140)) return { text: 'Màn hứng ảnh (Kéo đối xứng tới 2F′ = 20,0 cm)', x: scrX, y: 185, grab: true };
    } else if (lid === 'vl9_b14' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.magX, 280, 150, 62)) return { text: 'Thanh nam châm (Kéo ra vào cuộn dây)', x: d.magX, y: 232, grab: true };
    } else if (lid === 'vl9_b14' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, 360, 265, 150, 150) || helpers.hitBox(p.x, p.y, 500, 420, 230, 48)) {
        return { text: d.spinning ? 'Dừng quay nam châm' : 'Chạm quay nam châm tạo dòng xoay chiều', x: 360, y: 195, grab: true };
      }
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'vl9_b5') {
      const target = !d.tested[20] ? 20 : (!d.tested[40] ? 40 : 60);
      d.i = damp(d.i, target, 4.5, dt);
      if (Math.abs(d.i - target) < 1.2) { d.i = target; d.snappedDeg = target; }
    } else if (lid === 'vl9_b6') {
      d.i = damp(d.i, 45.0, 3.8, dt);
      if (Math.abs(d.i - 45.0) < 1.2) {
        d.i = 45.0; d.snappedDeg = 45;
      }
    } else if (lid === 'vl9_b7') {
      if (!d.lampOn) { d.lampOn = true; LabAudio.playGlassClick(); }
      else if (!d.prismIn) {
        d.prism.x = damp(d.prism.x, 500, 5.2, dt); d.prism.y = damp(d.prism.y, 268, 5.2, dt);
      }
    } else if (lid === 'vl9_b8_9' && expId === 'tn1') {
      const nextL = d.lenses.find(l => !d.tested[l.id]);
      if (nextL) {
        nextL.x = damp(nextL.x, 500, 5.2, dt); nextL.y = damp(nextL.y, 265, 5.2, dt);
      }
    } else if (lid === 'vl9_b8_9' && expId === 'tn2') {
      d.d = damp(d.d, 20.0, 4.2, dt);
      if (Math.abs(d.d - 20.0) <= 0.6) {
        d.d = 20.0; d.snapped2f = true;
      }
    } else if (lid === 'vl9_b14' && expId === 'tn1') {
      const nx = 380 + Math.sin(ad.t * 3.8) * 160;
      d.vel = nx - d.magX; d.magX = nx;
    } else if (lid === 'vl9_b14' && expId === 'tn2') {
      d.spinning = true;
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (lid === 'vl9_b5') {
      if (d.snappedDeg === 20 || d.snappedDeg === 40 || d.snappedDeg === 60) {
        if (!d.tested[d.snappedDeg]) {
          d.tested[d.snappedDeg] = true;
          if (d.tested[20] && d.tested[40] && d.tested[60] && !d.run.done) {
            d.run.done = true;
            helpers.unlock('vl9_b5_tn1', 'Định luật khúc xạ ánh sáng: sin i / sin r = n₂/n₁ = 1,50!');
          }
        }
      }
    } else if (lid === 'vl9_b6') {
      const radI = (d.i * Math.PI) / 180;
      if (1.5 * Math.sin(radI) >= 1) {
        d.tir = true;
        if (!d.run.done && (d.snappedDeg === 45 || d.i >= 43)) {
          d.run.done = true;
          helpers.unlock('vl9_b6_tn1', 'Xảy ra phản xạ toàn phần vì i ≥ iₜₕ (41,8°)!');
        }
      } else {
        d.tir = false;
      }
    } else if (lid === 'vl9_b7') {
      const onBeam = d.prism.x >= 285 && d.prism.x <= 690 && d.prism.y >= 230 && d.prism.y <= 326;
      if (onBeam && !d.prismIn) {
        d.prismIn = true;
        if (dragTarget !== 'vl9_b7_prism') LabAudio.playGlassClick();
      } else if (!onBeam && d.prismIn) {
        d.prismIn = false;
      }
      if (d.prismIn) {
        if (dragTarget !== 'vl9_b7_prism' && !autoActive) d.prism.y = damp(d.prism.y, 268, 10, dt);
        if (d.lampOn && !d.run.done) {
          d.run.done = true;
          helpers.unlock('vl9_b7_tn1', 'Tán sắc ánh sáng trắng qua lăng kính thành dải màu đỏ → tím!');
        }
      } else if (dragTarget !== 'vl9_b7_prism' && !autoActive) {
        d.prism.x = damp(d.prism.x, d.prism.hx, 5.5, dt); d.prism.y = damp(d.prism.y, d.prism.hy, 5.5, dt);
      }
    } else if (lid === 'vl9_b8_9' && expId === 'tn1') {
      for (const l of d.lenses) {
        if (d.lens !== l.id && dragTarget !== `vl9_b8_lens_${l.id}` && Math.abs(l.x - 500) <= 36 && Math.abs(l.y - 265) <= 60) {
          if (d.lens) {
            const prev = d.lenses.find(it => it.id === d.lens);
            if (prev) { prev.x = prev.hx; prev.y = prev.hy; }
          }
          d.lens = l.id;
          d.tested[l.id] = true;
          l.x = 500; l.y = 265;
          LabAudio.playGlassClick();
          if (d.tested.conv && d.tested.div && !d.run.done) {
            d.run.done = true;
            helpers.unlock('vl9_b8_9_tn1', 'TKHT hội tụ tia sáng tại F; TKPK làm phân kì chùm tia!');
          }
        } else if (autoActive && d.lens !== l.id && Math.abs(l.x - 500) <= 36 && Math.abs(l.y - 265) <= 60) {
          if (d.lens) {
            const prev = d.lenses.find(it => it.id === d.lens);
            if (prev) { prev.x = prev.hx; prev.y = prev.hy; }
          }
          d.lens = l.id; d.tested[l.id] = true; l.x = 500; l.y = 265; LabAudio.playGlassClick();
          if (d.tested.conv && d.tested.div && !d.run.done) {
            d.run.done = true;
            helpers.unlock('vl9_b8_9_tn1', 'TKHT hội tụ tia sáng tại F; TKPK làm phân kì chùm tia!');
          }
        } else if (d.lens === l.id && dragTarget !== `vl9_b8_lens_${l.id}` && !autoActive) {
          l.x = damp(l.x, 500, 8, dt); l.y = damp(l.y, 265, 8, dt);
        } else if (d.lens !== l.id && dragTarget !== `vl9_b8_lens_${l.id}` && !autoActive) {
          l.x = damp(l.x, l.hx, 6, dt); l.y = damp(l.y, l.hy, 6, dt);
        }
      }
    } else if (lid === 'vl9_b8_9' && expId === 'tn2') {
      if (d.snapped2f && dragTarget !== 'vl9_b8_obj' && dragTarget !== 'vl9_b8_scr') {
        d.d = damp(d.d, 20.0, 12, dt);
        if (Math.abs(d.d - 20.0) < 0.15) {
          d.d = 20.0;
          if (!d.found) {
            d.found = true; d.run.done = true;
            helpers.unlock('vl9_b8_9_tn2', 'Đo tiêu cự: d = d′ = 20,0 cm → f = (d + d′)/4 = 10 cm!');
            if (!autoActive && helpers.minigameEnabled && !LabMinigame.active && !d.mgDone) {
              d.mgDone = true;
              helpers.cancelDrag();
              LabMinigame.open({
                mode: 'optics_closeup',
                title: 'Điều chỉnh màn ảnh rõ nét (2f = 20,0 cm)',
                subtitle: 'Chạm nút khi vạch trượt vào vùng xanh để chốt tiêu cự f = 10,0 cm',
                actionLabel: 'CHỐT TIÊU CỰ',
                hitText: 'Ảnh rõ nét cao bằng vật: f = 10,0 cm!',
                needed: 1,
                speed: 0.88,
                zoneWidth: 0.30,
                onDismiss: () => { d.mgDone = true; },
                onComplete: () => { d.mgDone = true; }
              });
            }
          }
        }
      }
    } else if (lid === 'vl9_b14' && expId === 'tn1') {
      if (Math.abs(d.vel) > 2 && d.magX > 360) {
        d.swings += dt * Math.min(2, Math.abs(d.vel) * 0.15);
        if (d.swings >= 1.2 && !d.run.done) {
          d.run.done = true;
          helpers.unlock('vl9_b14_tn1', 'Cảm ứng điện từ: dòng điện xuất hiện khi từ thông biến thiên!');
        }
      }
      d.vel = damp(d.vel, 0, 10, dt);
    } else if (lid === 'vl9_b14' && expId === 'tn2' && d.spinning) {
      d.phase += dt * 7; d.t += dt;
      if (d.t >= 2.0 && !d.run.done) {
        d.run.done = true;
        helpers.unlock('vl9_b14_tn2', 'Dòng điện xoay chiều làm 2 đèn LED sáng luân phiên!');
      }
    }
  },

  draw(ctx, expId, dragTarget, isDark) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'vl9_b5') {
      const cx = 500, cy = 246, r = 150;
      drawProtractorDial(ctx, {
        cx, cy, r,
        startDeg: -90, endDeg: 90, stepDeg: 5,
        normalAxis: 'vertical',
        notchesDeg: [-60, -45, -40, -30, -20],
        activeDeg: -d.i,
        snappedDeg: null,
        showFullCircle: true
      }, isDark);

      // Semicircular glass block (n = 1.50)
      ctx.save();
      ctx.fillStyle = 'rgba(56,189,248,0.28)';
      ctx.strokeStyle = isDark ? 'rgba(125,211,252,0.65)' : '#0369a1';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, 115, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();

      const radI = (d.i * Math.PI) / 180;
      const radR = Math.asin(Math.sin(radI) / 1.5);
      const rDeg = (radR * 180) / Math.PI;
      const sx = cx - Math.sin(radI) * r, sy = cy - Math.cos(radI) * r;

      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(cx, cy); ctx.stroke();
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(radR) * 135, cy + Math.cos(radR) * 135); ctx.stroke();

      // Draggable emitter handle
      ctx.fillStyle = d.snappedDeg !== null ? '#10b981' : '#f59e0b';
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(sx, sy, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (d.snappedDeg !== null) {
        ctx.strokeStyle = 'rgba(16,185,129,0.55)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(sx, sy, 20, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      const nRatio = d.i < 0.5 ? '1,50' : (Math.sin(radI) / Math.sin(radR)).toFixed(2).replace('.', ',');
      drawReadoutPill(ctx, 500, 464, `i = ${d.i.toFixed(1)}°  ·  r = ${rDeg.toFixed(1)}°  ·  sin i / sin r = ${nRatio}`, d.snappedDeg !== null ? 'success' : 'normal', isDark, 330);
      if (d.snappedDeg !== null) {
        drawReadoutPill(ctx, 795, 246, `Góc ${d.snappedDeg}° ✓`, 'success', isDark, 118);
      }
      drawReadoutPill(ctx, 795, 293, `20° ${d.tested[20] ? '✓' : '·'}  |  40° ${d.tested[40] ? '✓' : '·'}  |  60° ${d.tested[60] ? '✓' : '·'}`, d.run.done ? 'success' : 'normal', isDark, 195);
    } else if (lid === 'vl9_b6') {
      const cx = 500, cy = 246, r = 150;
      drawProtractorDial(ctx, {
        cx, cy, r,
        startDeg: 0, endDeg: 360, stepDeg: 5,
        normalAxis: 'vertical',
        notchesDeg: [210, 221.8, 225, 240],
        activeDeg: null,
        snappedDeg: null,
        showFullCircle: true
      }, isDark);

      // Semicircular glass block (n1 = 1.50 -> air n2 = 1.00)
      ctx.save();
      ctx.fillStyle = 'rgba(56,189,248,0.28)';
      ctx.strokeStyle = isDark ? 'rgba(125,211,252,0.65)' : '#0369a1';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, 115, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();

      const radI = (d.i * Math.PI) / 180;
      const sinR = 1.5 * Math.sin(radI);
      const isTir = sinR >= 1;
      const sx = cx - Math.sin(radI) * r, sy = cy + Math.cos(radI) * r;

      // Incident ray
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(cx, cy); ctx.stroke();

      if (isTir) {
        // Total internal reflection ray (zero refracted ray)
        ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(radI) * 135, cy + Math.cos(radI) * 135); ctx.stroke();
      } else {
        const radR = Math.asin(sinR);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.8;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(radR) * 135, cy - Math.cos(radR) * 135); ctx.stroke();
        // Weak partial reflection
        ctx.strokeStyle = 'rgba(244,63,94,0.38)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(radI) * 115, cy + Math.cos(radI) * 115); ctx.stroke();
      }

      // Draggable emitter handle on glass-side arc
      ctx.fillStyle = d.snappedDeg !== null ? '#10b981' : '#f59e0b';
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(sx, sy, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (d.snappedDeg !== null) {
        ctx.strokeStyle = 'rgba(16,185,129,0.6)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(sx, sy, 21, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      const iTxt = d.i.toFixed(1).replace('.', ',');
      drawReadoutPill(ctx, 500, 464, `i = ${iTxt}° · ${isTir ? 'PHẢN XẠ TOÀN PHẦN (không có tia khúc xạ)!' : 'Còn tia khúc xạ (iₜₕ = 41,8°)'}`, isTir ? 'success' : 'normal', isDark, 340);
      if (d.snappedDeg !== null) {
        const snLbl = Number.isInteger(d.snappedDeg) ? `Góc ${d.snappedDeg}°` : `Góc ${d.snappedDeg.toFixed(1).replace('.', ',')}°`;
        drawReadoutPill(ctx, 800, 246, isTir ? `${snLbl} · Phản xạ toàn phần ✓` : `${snLbl} ✓`, isTir ? 'success' : 'normal', isDark, 185);
      }
    } else if (lid === 'vl9_b7') {
      drawOpticalBench(ctx, { x: 150, y: 356, width: 700, cmMin: 0, cmMax: 35 }, isDark);
      ctx.save();
      ctx.fillStyle = d.lampOn ? '#fef08a' : '#64748b';
      roundRect(ctx, 160, 240, 90, 56, 10, true, false);
      ctx.fillStyle = d.lampOn ? '#059669' : '#0369a1';
      roundRect(ctx, 174, 256, 62, 24, 6, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `800 10px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.lampOn ? 'ĐÈN BẬT' : 'BẬT ĐÈN', 205, 272);

      // Screen on right end of optical bench
      ctx.fillStyle = '#cbd5e1'; ctx.fillRect(755, 172, 14, 184);

      const relY = 268 - d.prism.y;
      const tFace = Math.max(0.12, Math.min(1, (relY + 58) / 96));
      const halfW = 50 * tFace;
      const entryX = Math.max(252, d.prism.x - halfW);
      const exitX = Math.min(748, d.prism.x + halfW);
      const spectrumColors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#6366f1', '#a855f7'];

      if (d.lampOn) {
        if (!isDark) {
          ctx.strokeStyle = 'rgba(245,158,11,0.35)';
          ctx.lineWidth = 9;
          ctx.beginPath();
          ctx.moveTo(250, 268);
          ctx.lineTo(d.prismIn ? entryX : 755, 268);
          ctx.stroke();
        }
        ctx.strokeStyle = isDark ? '#f8fafc' : '#fef08a';
        ctx.lineWidth = 5.5;
        ctx.beginPath();
        ctx.moveTo(250, 268);
        ctx.lineTo(d.prismIn ? entryX : 755, 268);
        ctx.stroke();
      }
      if (d.prismIn && d.lampOn) {
        const distRatio = Math.max(0.22, Math.min(1.65, (755 - exitX) / (755 - 532)));
        spectrumColors.forEach((c, idx) => {
          const yEnd = Math.max(176, Math.min(352, 268 + (idx - 2.6) * 19 * distRatio));
          // Internal subtle dispersion ray from entryX -> exitX
          ctx.strokeStyle = c; ctx.globalAlpha = 0.45; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(entryX, 268); ctx.lineTo(exitX, 268 + (idx - 3) * 2.2); ctx.stroke();
          // Dispersed exit ray from prism right face -> screen
          ctx.globalAlpha = 1; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(exitX, 268 + (idx - 3) * 2.2); ctx.lineTo(755, yEnd); ctx.stroke();
        });
      }
      // Draggable equilateral glass prism (apex at -58, base at +38)
      ctx.translate(d.prism.x, d.prism.y);
      ctx.fillStyle = 'rgba(186,230,253,0.44)';
      ctx.strokeStyle = d.prismIn ? '#10b981' : '#0369a1';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(0, -58); ctx.lineTo(-50, 38); ctx.lineTo(50, 38); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawReadoutPill(ctx, 500, 132, d.run.done ? 'Tán sắc ánh sáng trắng (Đỏ → Tím) · Kéo lăng kính dọc chùm sáng ✓' : (!d.lampOn ? 'Chạm bật đèn sáng trắng' : 'Kéo lăng kính đặt vào bất kỳ vị trí nào trên chùm sáng'), d.run.done ? 'success' : 'normal', isDark, 340);
    } else if (lid === 'vl9_b8_9' && expId === 'tn1') {
      drawOpticalBench(ctx, { x: 140, y: 365, width: 720, cmMin: 0, cmMax: 40, focalCm: 10 }, isDark);
      // 3-ray light source box
      ctx.save();
      ctx.fillStyle = '#1e293b'; roundRect(ctx, 137, 195, 84, 140, 10, true, false);
      ctx.fillStyle = '#38bdf8'; ctx.font = `800 10.5px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Nguồn sáng', 179, 270, 74);
      // Central lens holder frame
      ctx.strokeStyle = d.lens ? '#10b981' : '#94a3b8'; ctx.lineWidth = 2.4; ctx.setLineDash([5, 4]);
      roundRect(ctx, 474, 175, 52, 180, 8, false, true);
      ctx.setLineDash([]);
      // 3 parallel rays
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.5;
      [-52, 0, 52].forEach(dy => {
        ctx.beginPath(); ctx.moveTo(221, 265 + dy); ctx.lineTo(500, 265 + dy);
        if (d.lens === 'conv') {
          ctx.lineTo(780, 265 - dy * 0.55);
        } else if (d.lens === 'div') {
          ctx.lineTo(780, 265 + dy * 1.9);
        } else {
          ctx.lineTo(780, 265 + dy);
        }
        ctx.stroke();
      });
      ctx.restore();

      // Draw both lenses (convex & concave)
      for (const l of d.lenses) {
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.fillStyle = 'rgba(125,211,252,0.45)';
        ctx.strokeStyle = d.tested[l.id] ? '#10b981' : '#0369a1';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        if (l.id === 'conv') {
          ctx.moveTo(0, -76);
          ctx.quadraticCurveTo(22, 0, 0, 76);
          ctx.quadraticCurveTo(-22, 0, 0, -76);
        } else {
          ctx.moveTo(-16, -76); ctx.lineTo(16, -76);
          ctx.quadraticCurveTo(4, 0, 16, 76);
          ctx.lineTo(-16, 76);
          ctx.quadraticCurveTo(-4, 0, -16, -76);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = txt; ctx.font = `800 12px ${FONT}`; ctx.textAlign = 'center';
        ctx.fillText(l.label + (d.tested[l.id] ? ' ✓' : ''), 0, l.y > 350 ? -84 : -86);
        ctx.restore();
      }
      drawReadoutPill(ctx, 500, 128, d.lens === 'conv' ? 'TKHT (rìa mỏng): chùm tia ló hội tụ tại tiêu điểm F′' : (d.lens === 'div' ? 'TKPK (rìa dày): chùm tia ló phân kì' : 'Kéo từng thấu kính lắp vào khe giữa (x = 500)'), d.run.done ? 'success' : 'normal', isDark, 330);
    } else if (lid === 'vl9_b8_9' && expId === 'tn2') {
      drawOpticalBench(ctx, { x: 140, y: 375, width: 720, cmMin: -36, cmMax: 36, focalCm: 10 }, isDark);
      drawRuler(ctx, { x: 200, y: 422, lengthPx: 320, cmMax: 28, zeroPx: 20, snapCm: d.snapped2f ? 20 : null, activeCm: Number(d.d.toFixed(1)) }, isDark);

      const objX = 500 - d.d * 10;
      const scrX = 500 + d.d * 10;
      const ratio = d.d === 20 ? 1.0 : (d.d < 20 ? Math.min(1.6, 20 / d.d) : Math.max(0.55, 20 / d.d));

      ctx.save();
      // Principal axis
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(160, 265); ctx.lineTo(840, 265); ctx.stroke();
      ctx.setLineDash([]);

      // Central TKHT (f = 10 cm)
      ctx.fillStyle = 'rgba(125,211,252,0.42)'; ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(500, 175); ctx.quadraticCurveTo(520, 265, 500, 355); ctx.quadraticCurveTo(480, 265, 500, 175); ctx.fill(); ctx.stroke();

      // Light rays from tip of F through lens to screen
      ctx.strokeStyle = 'rgba(250,204,21,0.75)'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(objX, 205); ctx.lineTo(500, 205); ctx.lineTo(scrX, 265 + 60 * ratio);
      ctx.moveTo(objX, 205); ctx.lineTo(scrX, 265 + 60 * ratio);
      ctx.stroke();

      // Draggable object F (upward arrow)
      ctx.fillStyle = '#f97316'; ctx.fillRect(objX - 5, 205, 10, 60);
      ctx.beginPath(); ctx.moveTo(objX, 193); ctx.lineTo(objX - 11, 209); ctx.lineTo(objX + 11, 209); ctx.closePath(); ctx.fill();
      ctx.fillStyle = txt; ctx.font = `800 12px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText('Vật F', objX, 182);

      // Coupled screen & inverted image
      ctx.fillStyle = isDark ? '#334155' : '#e2e8f0';
      ctx.strokeStyle = d.snapped2f ? '#10b981' : '#64748b'; ctx.lineWidth = 2.4;
      roundRect(ctx, scrX - 8, 190, 16, 155, 4, true, true);
      ctx.fillStyle = '#10b981'; ctx.fillRect(scrX - 4, 265, 8, 60 * ratio);
      ctx.fillStyle = txt; ctx.fillText('Màn ảnh', scrX, 178);
      ctx.restore();

      drawReadoutPill(ctx, 500, 128, `d = d′ = ${d.d.toFixed(1)} cm · h′/h = ${ratio.toFixed(2)} ${d.snapped2f ? '· Mốc 2f ✓ → f = 10 cm!' : '(Kéo tới mốc 20,0 cm)'}`, d.snapped2f ? 'success' : 'normal', isDark, 350);
    } else if (lid === 'vl9_b14' && expId === 'tn1') {
      // Copper coil on bobbin + bar magnet + galvanometer
      ctx.save();
      ctx.fillStyle = isDark ? '#334155' : '#cbd5e1';
      roundRect(ctx, 515, 240, 155, 80, 10, true, false);
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 8;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath(); ctx.arc(536 + i * 22, 280, 38, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      drawBarMagnet(ctx, { x: d.magX, y: 280, labelN: 'N', labelS: 'S' }, isDark);
      drawPhysMeter(ctx, 592, 158, 'G', `${(d.vel * 0.4).toFixed(1)}`, Math.abs(d.vel) > 2 ? '#10b981' : '#64748b', isDark);
      drawReadoutPill(ctx, 500, 415, d.run.done ? 'Từ thông biến thiên → Có dòng điện cảm ứng ✓' : 'Kéo thanh nam châm ra vào cuộn dây', d.run.done ? 'success' : 'normal', isDark, 320);
    } else if (lid === 'vl9_b14' && expId === 'tn2') {
      const s = Math.sin(d.phase);
      // Rotating bar magnet on crank axle
      drawBarMagnet(ctx, { x: 360, y: 265, angle: d.phase, labelN: 'N', labelS: 'S' }, isDark);
      ctx.save();
      ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(360, 265, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Coil stator + 2 anti-parallel LEDs
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 6;
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(500 + i * 16, 265, 34, 0, Math.PI * 2); ctx.stroke(); }
      ctx.fillStyle = d.spinning && s > 0.1 ? '#ef4444' : '#334155';
      ctx.beginPath(); ctx.arc(640, 228, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = d.spinning && s < -0.1 ? '#10b981' : '#334155';
      ctx.beginPath(); ctx.arc(640, 302, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = txt; ctx.font = `700 12px ${FONT}`; ctx.textAlign = 'left';
      ctx.fillText('LED 1 (Chiều +)', 674, 232);
      ctx.fillText('LED 2 (Chiều −)', 674, 306);
      ctx.restore();

      drawReadoutPill(ctx, 500, 145, d.spinning ? '2 đèn LED sáng luân phiên → Dòng điện xoay chiều!' : 'Chạm quay nam châm tạo dòng xoay chiều', d.run.done ? 'success' : 'normal', isDark, 340);
      ctx.fillStyle = d.spinning ? '#10b981' : '#0369a1'; roundRect(ctx, 380, 396, 240, 48, 12, true, false);
      ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'center';
      ctx.fillText(d.spinning ? 'Dừng quay nam châm' : 'Quay nam châm', 500, 425);
    }
  }
};
