/* ==========================================================================
   AR LAB — KHTN 8 Hóa học (Mở rộng theo docs/TONG_HOP_KHTN_6_9_KNTT.md)
   6 bài · 11 thí nghiệm với bộ dụng cụ chuẩn draw-props.js & thao tác kéo-rót-gắp thực tế:
   - k8_b1_ph (tn1):        Máy đo pH điện tử (kéo đầu dò vào 4 cốc)
   - k8_b4    (tn1):        Định luật BTKL trên cân điện tử (kéo cốc Na₂SO₄ rót vào BaCl₂)
   - k8_b8_kl (tn1, tn2):   Acid HCl 1 M + Kim loại (Zn / Fe gắp bằng panh)
   - k8_b10   (tn1):        Thang pH 1–14 (pipette hút mẫu nhỏ lên khay giấy chỉ thị pH)
   - k8_b11   (tn1, tn2):   Oxide (CaCO₃ + HCl → CO₂ sục Ca(OH)₂; CuO + H₂SO₄)
   - k8_b12   (tn1..tn4):   Tính chất hóa học của Muối (ống nghiệm + lọ hóa chất có nắp + panh)
   ========================================================================== */

const LabK8Extra = {
  s: {},
  _lid() { return (typeof app !== 'undefined' && app.activeLessonId) || 'k8_b1_ph'; },
  _key(lid, expId) { return `${lid || this._lid()}_${expId || 'tn1'}`; },

  init(expId) {
    const only = expId ? this._lid() : null;
    if (!only || only === 'k8_b1_ph') {
      this.s.k8_b1_ph_tn1 = {
        ph: null,
        cur: null,
        probe: { x: 640, y: 185, hx: 640, hy: 185 },
        tested: { lemon: false, rain: false, tap: false, lime: false },
        run: { done: false }
      };
    }
    if (!only || only === 'k8_b4') {
      this.s.k8_b4_tn1 = {
        b1: { x: 438, y: 300, hx: 438, hy: 300, ml: 80 },
        b2: { x: 562, y: 300, hx: 562, hy: 300, ml: 80, angle: 0, pouring: false },
        poured: false,
        mixProg: 0,
        run: { mixed: false, done: false }
      };
    }
    if (!only || only === 'k8_b8_kl') {
      const mkMetal = (kind) => ({
        bottle: { x: 205, y: 360, hx: 205, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 205, capY: 278 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        tube: { x: 485, y: 338, ml: 0, targetMl: 2.0, pxPerMl: 30, solid: null, metalIn: false },
        dish: { x: 690, y: 414, kind: kind === 'zn' ? 'mg' : 'caco3', label: kind === 'zn' ? 'Mảnh kẽm (Zn)' : 'Đinh sắt (Fe)' },
        forceps: { x: 830, y: 398, hx: 830, hy: 398, holding: null },
        fizzT: 0,
        mgDone: false,
        run: { poured: false, dropped: false, done: false }
      });
      this.s.k8_b8_kl_tn1 = mkMetal('zn');
      this.s.k8_b8_kl_tn2 = mkMetal('fe');
    }
    if (!only || only === 'k8_b10') {
      this.s.k8_b10_tn1 = {
        pipette: { x: 855, y: 265, hx: 855, hy: 265, fill: 0, sample: null, squeezing: false },
        selected: null,
        tested: { lemon: false, vinegar: false, soda: false, water: false, baking: false, soap: false },
        mgDone: false,
        run: { done: false }
      };
    }
    if (!only || only === 'k8_b11') {
      this.s.k8_b11_tn1 = {
        hcl: { x: 145, y: 360, hx: 145, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 145, capY: 278 },
        caoh: { x: 855, y: 360, hx: 855, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 855, capY: 278 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        genTube: { x: 375, y: 338, ml: 0, targetMl: 2.0, pxPerMl: 30, solid: null, hasCaCO3: false },
        recTube: { x: 615, y: 338, ml: 0, targetMl: 2.0, pxPerMl: 30, cloudiness: 0, cloudColor: 'white' },
        dish: { x: 255, y: 416, kind: 'caco3', label: 'Đá vôi CaCO₃' },
        forceps: { x: 745, y: 416, hx: 745, hy: 416, holding: null },
        cloud: 0,
        run: { limePoured: false, stoneAdded: false, acidPoured: false, done: false }
      };
      this.s.k8_b11_tn2 = {
        h2so4: { x: 185, y: 360, hx: 185, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 185, capY: 278 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        tube: { x: 485, y: 338, ml: 0, targetMl: 2.0, pxPerMl: 30, solid: null, cuoIn: false },
        dish: { x: 690, y: 414, kind: 'cuo', label: 'Bột CuO đen' },
        spatula: { x: 830, y: 406, hx: 830, hy: 406, hasCuO: false },
        blue: 0,
        mgDone: false,
        run: { cuoAdded: false, acidPoured: false, done: false }
      };
    }
    if (!only || only === 'k8_b12') {
      this.s.k8_b12_tn1 = {
        b1: { x: 195, y: 360, hx: 195, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 195, capY: 278 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        tube: { x: 485, y: 338, ml: 0, targetMl: 2.0, pxPerMl: 30, hasFe: false },
        dish: { x: 690, y: 414, kind: 'mg', label: 'Đinh sắt (Fe)' },
        forceps: { x: 830, y: 398, hx: 830, hy: 398, holding: null },
        p: 0,
        run: { poured: false, added: false, done: false }
      };
      const mkTwoBottles = () => ({
        b1: { x: 205, y: 360, hx: 205, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 205, capY: 278 },
        b2: { x: 785, y: 360, hx: 785, hy: 360, angle: 0, pouring: false, capOpen: false, capX: 785, capY: 278 },
        spill: { active: false, x: 0, y: 486, ml: 0, warned: false },
        tube: { x: 495, y: 338, ml: 0, ml1: 0, ml2: 0, targetMl: 1.5, pxPerMl: 30, cloudiness: 0, cloudColor: 'white' },
        p: 0,
        mgDone: false,
        run: { b1Poured: false, b2Poured: false, done: false }
      });
      this.s.k8_b12_tn2 = mkTwoBottles();
      this.s.k8_b12_tn3 = mkTwoBottles();
      this.s.k8_b12_tn4 = mkTwoBottles();
    }
  },

  _st(expId, lid) { return this.s[this._key(lid, expId)]; },
  isCompleted(expId, unlocked, lidOverride) { return !!unlocked[this._key(lidOverride, expId)]; },

  getChecklist(expId) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return [];
    if (lid === 'k8_b1_ph') return [
      { label: 'Kéo đầu dò pH nhúng vào cốc Nước chanh', done: d.tested.lemon },
      { label: 'Kéo đầu dò pH nhúng vào cốc Nước mưa', done: d.tested.rain },
      { label: 'Kéo đầu dò pH nhúng vào cốc Nước máy', done: d.tested.tap },
      { label: 'Kéo đầu dò pH nhúng vào cốc Nước vôi trong', done: d.tested.lime }
    ];
    if (lid === 'k8_b4') return [
      { label: 'Kéo cốc Na₂SO₄ rót vào cốc BaCl₂ trên đĩa cân điện tử', done: d.poured },
      { label: 'Đối chiếu số chỉ cân trước và sau phản ứng (m₁ = m₂ = 185,0 g)', done: d.run.done }
    ];
    if (lid === 'k8_b8_kl') return [
      { label: 'Mở nắp & rót 2 mL dung dịch HCl 1 M vào ống nghiệm', done: d.run.poured },
      { label: expId === 'tn1' ? 'Dùng panh gắp mảnh Zn thả vào ống nghiệm' : 'Dùng panh gắp đinh Fe thả vào ống nghiệm', done: d.run.dropped },
      { label: expId === 'tn1' ? 'Quan sát sủi bọt mạnh khí H₂' : 'Quan sát sủi bọt khí H₂ & dung dịch lục nhạt', done: d.run.done }
    ];
    if (lid === 'k8_b10') {
      const cnt = Object.values(d.tested).filter(Boolean).length;
      return [
        { label: 'Hút & nhỏ mẫu đời sống thứ 1 lên giấy pH', done: cnt >= 1 },
        { label: 'Hút & nhỏ mẫu đời sống thứ 2 lên giấy pH', done: cnt >= 2 },
        { label: 'Hút & nhỏ mẫu đời sống thứ 3 lên giấy pH', done: cnt >= 3 },
        { label: 'Hút & nhỏ mẫu đời sống thứ 4 lên giấy pH', done: cnt >= 4 }
      ];
    }
    if (lid === 'k8_b11' && expId === 'tn1') return [
      { label: 'Mở nắp & rót nước vôi trong Ca(OH)₂ vào ống thu bên phải', done: d.run.limePoured },
      { label: 'Dùng panh gắp CaCO₃ thả vào ống sinh khí & rót HCl 1 M', done: d.run.stoneAdded && d.run.acidPoured },
      { label: 'Quan sát khí CO₂ sục sang làm vẩn đục trắng CaCO₃↓', done: d.run.done }
    ];
    if (lid === 'k8_b11' && expId === 'tn2') return [
      { label: 'Dùng thìa lấy bột CuO đen cho vào ống nghiệm', done: d.run.cuoAdded },
      { label: 'Mở nắp & rót dung dịch H₂SO₄ loãng vào ống nghiệm', done: d.run.acidPoured },
      { label: 'Quan sát bột CuO tan tạo dung dịch xanh lam CuSO₄', done: d.run.done }
    ];
    if (lid === 'k8_b12') {
      if (expId === 'tn1') return [
        { label: 'Mở nắp & rót dung dịch CuSO₄ vào ống nghiệm', done: d.run.poured },
        { label: 'Dùng panh gắp đinh sắt (Fe) thả vào dung dịch CuSO₄', done: d.run.added },
        { label: 'Quan sát lớp đồng đỏ bám ngoài đinh Fe', done: d.run.done }
      ];
      const names = {
        tn2: ['Rót dung dịch BaCl₂ vào ống nghiệm', 'Rót tiếp dung dịch H₂SO₄', 'Quan sát kết tủa trắng BaSO₄↓'],
        tn3: ['Rót dung dịch BaCl₂ vào ống nghiệm', 'Rót tiếp dung dịch Na₂SO₄', 'Quan sát kết tủa trắng BaSO₄↓'],
        tn4: ['Rót dung dịch CuSO₄ vào ống nghiệm', 'Rót tiếp dung dịch NaOH', 'Quan sát kết tủa xanh lam Cu(OH)₂↓']
      }[expId];
      return [
        { label: names[0], done: d.run.b1Poured },
        { label: names[1], done: d.run.b2Poured },
        { label: names[2], done: d.run.done }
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
        { id: 'lemon', l: 'Nước chanh', x: 205 },
        { id: 'rain', l: 'Nước mưa', x: 400 },
        { id: 'tap', l: 'Nước máy', x: 595 },
        { id: 'lime', l: 'Nước vôi trong', x: 790 }
      ];
      const next = order.find(it => !d.tested[it.id]);
      if (next) return { text: `Kéo đầu dò pH điện tử nhúng vào cốc "${next.l}".`, from: { x: d.probe.x, y: d.probe.y }, to: { x: next.x, y: 315 } };
    }
    if (lid === 'k8_b4') {
      if (d.poured) return { text: 'Đang trộn BaCl₂ + Na₂SO₄ và đối chiếu số chỉ cân điện tử...', from: null, to: null };
      return { text: 'Kéo cốc Na₂SO₄ rót vào cốc BaCl₂ trên đĩa cân để kiểm chứng ĐLBTKL.', from: { x: d.b2.x, y: d.b2.y }, to: { x: d.b1.x + 36, y: d.b1.y - 82 } };
    }
    if (lid === 'k8_b8_kl') {
      if (!d.bottle.capOpen && !d.run.poured) return { text: 'Chạm vào nắp lọ HCl 1 M để mở nắp.', from: { x: d.bottle.capX, y: d.bottle.capY }, to: null };
      if (!d.run.poured) return { text: 'Kéo lọ HCl 1 M lên miệng ống nghiệm rót 2 mL.', from: { x: d.bottle.x, y: d.bottle.y }, to: { x: d.tube.x - 42, y: d.tube.y - 132 } };
      if (!d.forceps.holding && !d.run.dropped) return { text: expId === 'tn1' ? 'Kéo panh gắp mảnh Zn trên đĩa.' : 'Kéo panh gắp đinh sắt Fe trên đĩa.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.dish.x + 46, y: d.dish.y } };
      if (d.forceps.holding && !d.run.dropped) return { text: 'Kéo panh thả kim loại vào miệng ống nghiệm.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.tube.x + 46, y: d.tube.y - 108 } };
      return { text: 'Đang quan sát kim loại phản ứng với HCl sủi bọt khí H₂...', from: null, to: null };
    }
    if (lid === 'k8_b10') {
      const items = [
        { id: 'lemon', l: 'Chanh', x: 145 }, { id: 'vinegar', l: 'Giấm', x: 275 }, { id: 'soda', l: 'Nước ngọt', x: 405 },
        { id: 'water', l: 'Nước lọc', x: 535 }, { id: 'baking', l: 'Baking soda', x: 665 }, { id: 'soap', l: 'Rửa bát', x: 795 }
      ];
      const cnt = Object.values(d.tested).filter(Boolean).length;
      if (d.pipette.fill > 0.2 && d.pipette.sample) {
        return { text: `Kéo ống nhỏ giọt đưa lên khay giấy pH để nhỏ giọt thử (${cnt}/4 mẫu).`, from: { x: d.pipette.x, y: d.pipette.y }, to: { x: 500, y: 245 } };
      }
      const next = items.find(it => !d.tested[it.id]);
      if (next) return { text: `Kéo ống nhỏ giọt nhúng vào cốc "${next.l}" để lấy mẫu (${cnt}/4 mẫu).`, from: { x: d.pipette.x, y: d.pipette.y }, to: { x: next.x, y: 365 } };
    }
    if (lid === 'k8_b11' && expId === 'tn1') {
      if (!d.caoh.capOpen && !d.run.limePoured) return { text: 'Chạm nắp lọ nước vôi trong Ca(OH)₂ để mở nắp.', from: { x: d.caoh.capX, y: d.caoh.capY }, to: null };
      if (!d.run.limePoured) return { text: 'Kéo lọ Ca(OH)₂ rót vào ống nghiệm thu khí (bên phải).', from: { x: d.caoh.x, y: d.caoh.y }, to: { x: d.recTube.x + 42, y: d.recTube.y - 132 } };
      if (!d.forceps.holding && !d.run.stoneAdded) return { text: 'Kéo panh gắp mẫu đá vôi CaCO₃ trên đĩa.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.dish.x + 46, y: d.dish.y } };
      if (d.forceps.holding && !d.run.stoneAdded) return { text: 'Kéo panh thả CaCO₃ vào ống sinh khí (bên trái).', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.genTube.x + 46, y: d.genTube.y - 108 } };
      if (!d.hcl.capOpen && !d.run.acidPoured) return { text: 'Chạm nắp lọ HCl 1 M để mở nắp.', from: { x: d.hcl.capX, y: d.hcl.capY }, to: null };
      if (!d.run.acidPoured) return { text: 'Kéo lọ HCl 1 M rót vào ống sinh khí chứa CaCO₃.', from: { x: d.hcl.x, y: d.hcl.y }, to: { x: d.genTube.x - 42, y: d.genTube.y - 132 } };
      return { text: 'Khí CO₂ đang sục qua ống dẫn làm vẩn đục trắng Ca(OH)₂...', from: null, to: null };
    }
    if (lid === 'k8_b11' && expId === 'tn2') {
      if (!d.spatula.hasCuO && !d.run.cuoAdded) return { text: 'Kéo thìa thủy tinh chạm vào đĩa bột CuO đen để lấy bột.', from: { x: d.spatula.x, y: d.spatula.y }, to: { x: d.dish.x + 46, y: d.dish.y } };
      if (d.spatula.hasCuO && !d.run.cuoAdded) return { text: 'Kéo thìa bột CuO thả vào miệng ống nghiệm.', from: { x: d.spatula.x, y: d.spatula.y }, to: { x: d.tube.x + 46, y: d.tube.y - 108 } };
      if (!d.h2so4.capOpen && !d.run.acidPoured) return { text: 'Chạm nắp lọ H₂SO₄ loãng để mở nắp.', from: { x: d.h2so4.capX, y: d.h2so4.capY }, to: null };
      if (!d.run.acidPoured) return { text: 'Kéo lọ H₂SO₄ loãng rót vào ống nghiệm chứa CuO.', from: { x: d.h2so4.x, y: d.h2so4.y }, to: { x: d.tube.x - 42, y: d.tube.y - 132 } };
      return { text: 'Bột CuO đang tan trong H₂SO₄ tạo dung dịch xanh lam CuSO₄...', from: null, to: null };
    }
    if (lid === 'k8_b12') {
      if (expId === 'tn1') {
        if (!d.b1.capOpen && !d.run.poured) return { text: 'Chạm nắp lọ CuSO₄ để mở nắp.', from: { x: d.b1.capX, y: d.b1.capY }, to: null };
        if (!d.run.poured) return { text: 'Kéo lọ dung dịch CuSO₄ rót vào ống nghiệm.', from: { x: d.b1.x, y: d.b1.y }, to: { x: d.tube.x - 42, y: d.tube.y - 132 } };
        if (!d.forceps.holding && !d.run.added) return { text: 'Kéo panh gắp đinh sắt (Fe) trên đĩa.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.dish.x + 46, y: d.dish.y } };
        if (d.forceps.holding && !d.run.added) return { text: 'Kéo panh thả đinh sắt vào ống nghiệm chứa CuSO₄.', from: { x: d.forceps.x, y: d.forceps.y }, to: { x: d.tube.x + 46, y: d.tube.y - 108 } };
        return { text: 'Quan sát lớp đồng đỏ bám ngoài đinh sắt Fe...', from: null, to: null };
      }
      if (!d.b1.capOpen && !d.run.b1Poured) return { text: 'Chạm nắp lọ hóa chất bên trái để mở nắp.', from: { x: d.b1.capX, y: d.b1.capY }, to: null };
      if (!d.run.b1Poured) return { text: 'Kéo lọ hóa chất bên trái rót vào ống nghiệm.', from: { x: d.b1.x, y: d.b1.y }, to: { x: d.tube.x - 42, y: d.tube.y - 132 } };
      if (!d.b2.capOpen && !d.run.b2Poured) return { text: 'Chạm nắp lọ hóa chất bên phải để mở nắp.', from: { x: d.b2.capX, y: d.b2.capY }, to: null };
      if (!d.run.b2Poured) return { text: 'Kéo lọ hóa chất bên phải rót vào ống nghiệm để thực hiện phản ứng.', from: { x: d.b2.x, y: d.b2.y }, to: { x: d.tube.x + 42, y: d.tube.y - 132 } };
      return { text: 'Đang quan sát hiện tượng kết tủa tạo thành trong ống nghiệm...', from: null, to: null };
    }
    return { text: '', from: null, to: null };
  },

  onPointerDown(expId, p, pad, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'k8_b1_ph') {
      if (helpers.hitBox(p.x, p.y, d.probe.x, d.probe.y, 70 * pad, 120 * pad)) return { target: 'k8b1_probe', obj: d.probe };
    } else if (lid === 'k8_b4') {
      if (helpers.hitBox(p.x, p.y, d.b2.x, d.b2.y, 100 * pad, 120 * pad)) return { target: 'k8b4_b2', obj: d.b2 };
    } else if (lid === 'k8_b8_kl') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 48 * pad, 38 * pad)) { d.bottle.capOpen = !d.bottle.capOpen; LabAudio.playGlassClick(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, d.bottle.x, d.bottle.y, 84 * pad, 155 * pad)) return { target: `k8b8_${expId}_bottle`, obj: d.bottle };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 130 * pad, 56 * pad)) return { target: `k8b8_${expId}_forceps`, obj: d.forceps };
    } else if (lid === 'k8_b10') {
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 64 * pad, 160 * pad)) return { target: 'k8b10_pip', obj: d.pipette };
    } else if (lid === 'k8_b11' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.caoh.capX, d.caoh.capY, 48 * pad, 38 * pad)) { d.caoh.capOpen = !d.caoh.capOpen; LabAudio.playGlassClick(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, d.hcl.capX, d.hcl.capY, 48 * pad, 38 * pad)) { d.hcl.capOpen = !d.hcl.capOpen; LabAudio.playGlassClick(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, d.caoh.x, d.caoh.y, 84 * pad, 155 * pad)) return { target: 'k8b11_caoh', obj: d.caoh };
      if (helpers.hitBox(p.x, p.y, d.hcl.x, d.hcl.y, 84 * pad, 155 * pad)) return { target: 'k8b11_hcl', obj: d.hcl };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 130 * pad, 56 * pad)) return { target: 'k8b11_forceps', obj: d.forceps };
    } else if (lid === 'k8_b11' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, d.h2so4.capX, d.h2so4.capY, 48 * pad, 38 * pad)) { d.h2so4.capOpen = !d.h2so4.capOpen; LabAudio.playGlassClick(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, d.h2so4.x, d.h2so4.y, 84 * pad, 155 * pad)) return { target: 'k8b11_h2so4', obj: d.h2so4 };
      if (helpers.hitBox(p.x, p.y, d.spatula.x, d.spatula.y, 130 * pad, 56 * pad)) return { target: 'k8b11_spatula', obj: d.spatula };
    } else if (lid === 'k8_b12') {
      if (helpers.hitBox(p.x, p.y, d.b1.capX, d.b1.capY, 48 * pad, 38 * pad)) { d.b1.capOpen = !d.b1.capOpen; LabAudio.playGlassClick(); return { consumed: true }; }
      if (helpers.hitBox(p.x, p.y, d.b1.x, d.b1.y, 84 * pad, 155 * pad)) return { target: `k8b12_${expId}_b1`, obj: d.b1 };
      if (expId === 'tn1') {
        if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 130 * pad, 56 * pad)) return { target: 'k8b12_tn1_forceps', obj: d.forceps };
      } else {
        if (helpers.hitBox(p.x, p.y, d.b2.capX, d.b2.capY, 48 * pad, 38 * pad)) { d.b2.capOpen = !d.b2.capOpen; LabAudio.playGlassClick(); return { consumed: true }; }
        if (helpers.hitBox(p.x, p.y, d.b2.x, d.b2.y, 84 * pad, 155 * pad)) return { target: `k8b12_${expId}_b2`, obj: d.b2 };
      }
    }
    return null;
  },

  onDragMove(target, nx, ny) {
    if (target === 'k8b1_probe') { const d = this.s.k8_b1_ph_tn1; d.probe.x = nx; d.probe.y = ny; }
    else if (target === 'k8b4_b2') { const d = this.s.k8_b4_tn1; d.b2.x = nx; d.b2.y = ny; }
    else if (target === 'k8b8_tn1_bottle' || target === 'k8b8_tn2_bottle') {
      const expId = target.includes('tn1') ? 'tn1' : 'tn2';
      const d = this.s[`k8_b8_kl_${expId}`]; d.bottle.x = nx; d.bottle.y = ny;
    } else if (target === 'k8b8_tn1_forceps' || target === 'k8b8_tn2_forceps') {
      const expId = target.includes('tn1') ? 'tn1' : 'tn2';
      const d = this.s[`k8_b8_kl_${expId}`];
      d.forceps.x = nx; d.forceps.y = ny;
      if (!d.forceps.holding && (!d.run.dropped || d.run.done) && Math.hypot((nx - 50) - d.dish.x, ny - d.dish.y) < 58) {
        d.forceps.holding = expId === 'tn1' ? 'mg' : 'caco3';
        LabAudio.playMetalClink();
      }
    } else if (target === 'k8b10_pip') {
      const d = this.s.k8_b10_tn1; d.pipette.x = nx; d.pipette.y = ny;
    } else if (target === 'k8b11_caoh') { this.s.k8_b11_tn1.caoh.x = nx; this.s.k8_b11_tn1.caoh.y = ny; }
    else if (target === 'k8b11_hcl') { this.s.k8_b11_tn1.hcl.x = nx; this.s.k8_b11_tn1.hcl.y = ny; }
    else if (target === 'k8b11_forceps') {
      const d = this.s.k8_b11_tn1; d.forceps.x = nx; d.forceps.y = ny;
      if (!d.forceps.holding && (!d.run.stoneAdded || d.run.done) && Math.hypot((nx - 50) - d.dish.x, ny - d.dish.y) < 58) {
        d.forceps.holding = 'caco3'; LabAudio.playMetalClink();
      }
    } else if (target === 'k8b11_h2so4') { this.s.k8_b11_tn2.h2so4.x = nx; this.s.k8_b11_tn2.h2so4.y = ny; }
    else if (target === 'k8b11_spatula') {
      const d = this.s.k8_b11_tn2; d.spatula.x = nx; d.spatula.y = ny;
      if (!d.spatula.hasCuO && (!d.run.cuoAdded || d.run.done) && Math.hypot((nx - 48) - d.dish.x, ny - d.dish.y) < 58) {
        d.spatula.hasCuO = true; LabAudio.playGlassClick();
      }
    } else if (target === 'k8b12_tn1_forceps') {
      const d = this.s.k8_b12_tn1; d.forceps.x = nx; d.forceps.y = ny;
      if (!d.forceps.holding && (!d.run.added || d.run.done) && Math.hypot((nx - 50) - d.dish.x, ny - d.dish.y) < 58) {
        d.forceps.holding = 'fe'; LabAudio.playMetalClink();
      }
    } else if (target && target.startsWith('k8b12_')) {
      const parts = target.split('_'); // k8b12_tn2_b1
      const expId = parts[1], slot = parts[2];
      const d = this.s[`k8_b12_${expId}`];
      if (d && d[slot]) { d[slot].x = nx; d[slot].y = ny; }
    }
  },

  onPointerUp(target) {
    if (target === 'k8b8_tn1_forceps' || target === 'k8b8_tn2_forceps') {
      const expId = target.includes('tn1') ? 'tn1' : 'tn2';
      const d = this.s[`k8_b8_kl_${expId}`];
      if (d.forceps.holding && Math.hypot((d.forceps.x - 50) - d.tube.x, d.forceps.y - (d.tube.y - 102)) < 76) {
        d.forceps.holding = null; d.run.dropped = true; d.tube.metalIn = true; d.fizzT = 0;
        d.tube.solid = { kind: expId === 'tn1' ? 'mg' : 'caco3', y: d.tube.y + 78, amount: 1.0 };
        LabAudio.playMetalClink();
      }
    } else if (target === 'k8b11_forceps') {
      const d = this.s.k8_b11_tn1;
      if (d.forceps.holding && Math.hypot((d.forceps.x - 50) - d.genTube.x, d.forceps.y - (d.genTube.y - 102)) < 76) {
        d.forceps.holding = null; d.run.stoneAdded = true; d.genTube.hasCaCO3 = true;
        d.genTube.solid = { kind: 'caco3', y: d.genTube.y + 78, amount: 1.0 };
        LabAudio.playMetalClink();
      }
    } else if (target === 'k8b11_spatula') {
      const d = this.s.k8_b11_tn2;
      if (d.spatula.hasCuO && Math.hypot((d.spatula.x - 48) - d.tube.x, d.spatula.y - (d.tube.y - 102)) < 76) {
        d.spatula.hasCuO = false; d.run.cuoAdded = true; d.tube.cuoIn = true;
        d.tube.solid = { kind: 'cuo', y: d.tube.y + 78, amount: 1.0 };
        LabAudio.playDrop();
      }
    } else if (target === 'k8b12_tn1_forceps') {
      const d = this.s.k8_b12_tn1;
      if (d.forceps.holding && Math.hypot((d.forceps.x - 50) - d.tube.x, d.forceps.y - (d.tube.y - 102)) < 76) {
        d.forceps.holding = null; d.run.added = true; d.tube.hasFe = true; d.p = 0;
        LabAudio.playMetalClink();
      }
    }
  },

  onHover(expId, p, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return null;
    if (lid === 'k8_b1_ph') {
      if (helpers.hitBox(p.x, p.y, d.probe.x, d.probe.y, 68, 114)) return { text: 'Đầu dò máy đo pH (Kéo nhúng vào 4 cốc)', x: d.probe.x, y: d.probe.y - 56, grab: true };
    } else if (lid === 'k8_b4') {
      if (helpers.hitBox(p.x, p.y, d.b2.x, d.b2.y, 96, 114)) return { text: d.poured ? 'Cốc Na₂SO₄ rỗng (Kéo kiểm tra cân)' : 'Cốc Na₂SO₄ (Kéo rót sang cốc BaCl₂)', x: d.b2.x, y: d.b2.y - 68, grab: true };
    } else if (lid === 'k8_b8_kl') {
      if (helpers.hitBox(p.x, p.y, d.bottle.capX, d.bottle.capY, 44, 34)) return { text: d.bottle.capOpen ? 'Nắp lọ HCl (Chạm đậy)' : 'Nắp lọ HCl 1 M (Chạm mở)', x: d.bottle.capX, y: d.bottle.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.bottle.x, d.bottle.y, 80, 148)) return { text: 'Dung dịch HCl 1 M (Kéo để rót)', x: d.bottle.x, y: d.bottle.y - 90, grab: true };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 124, 52)) return { text: expId === 'tn1' ? 'Panh kẹp gắp mảnh Zn' : 'Panh kẹp gắp đinh Fe', x: d.forceps.x, y: d.forceps.y - 36, grab: true };
    } else if (lid === 'k8_b10') {
      if (helpers.hitBox(p.x, p.y, d.pipette.x, d.pipette.y, 60, 152)) return { text: 'Ống nhỏ giọt (Hút mẫu rồi nhỏ lên khay giấy pH)', x: d.pipette.x, y: d.pipette.y - 82, grab: true };
    } else if (lid === 'k8_b11' && expId === 'tn1') {
      if (helpers.hitBox(p.x, p.y, d.caoh.capX, d.caoh.capY, 44, 34)) return { text: d.caoh.capOpen ? 'Nắp lọ Ca(OH)₂ (Chạm đậy)' : 'Nắp lọ Ca(OH)₂ (Chạm mở)', x: d.caoh.capX, y: d.caoh.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.hcl.capX, d.hcl.capY, 44, 34)) return { text: d.hcl.capOpen ? 'Nắp lọ HCl (Chạm đậy)' : 'Nắp lọ HCl 1 M (Chạm mở)', x: d.hcl.capX, y: d.hcl.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.caoh.x, d.caoh.y, 80, 148)) return { text: 'Nước vôi trong Ca(OH)₂', x: d.caoh.x, y: d.caoh.y - 90, grab: true };
      if (helpers.hitBox(p.x, p.y, d.hcl.x, d.hcl.y, 80, 148)) return { text: 'Dung dịch HCl 1 M', x: d.hcl.x, y: d.hcl.y - 90, grab: true };
      if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 124, 52)) return { text: 'Panh kẹp gắp đá vôi CaCO₃', x: d.forceps.x, y: d.forceps.y - 36, grab: true };
    } else if (lid === 'k8_b11' && expId === 'tn2') {
      if (helpers.hitBox(p.x, p.y, d.h2so4.capX, d.h2so4.capY, 44, 34)) return { text: d.h2so4.capOpen ? 'Nắp lọ H₂SO₄ (Chạm đậy)' : 'Nắp lọ H₂SO₄ (Chạm mở)', x: d.h2so4.capX, y: d.h2so4.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.h2so4.x, d.h2so4.y, 80, 148)) return { text: 'Dung dịch H₂SO₄ loãng', x: d.h2so4.x, y: d.h2so4.y - 90, grab: true };
      if (helpers.hitBox(p.x, p.y, d.spatula.x, d.spatula.y, 124, 52)) return { text: 'Thìa lấy bột CuO đen', x: d.spatula.x, y: d.spatula.y - 34, grab: true };
    } else if (lid === 'k8_b12') {
      if (helpers.hitBox(p.x, p.y, d.b1.capX, d.b1.capY, 44, 34)) return { text: d.b1.capOpen ? 'Nắp lọ 1 (Chạm đậy)' : 'Nắp lọ 1 (Chạm mở)', x: d.b1.capX, y: d.b1.capY - 22, grab: true };
      if (helpers.hitBox(p.x, p.y, d.b1.x, d.b1.y, 80, 148)) return { text: 'Kéo lọ hóa chất bên trái rót vào ống', x: d.b1.x, y: d.b1.y - 90, grab: true };
      if (expId === 'tn1') {
        if (helpers.hitBox(p.x, p.y, d.forceps.x, d.forceps.y, 124, 52)) return { text: 'Panh gắp đinh sắt Fe', x: d.forceps.x, y: d.forceps.y - 36, grab: true };
      } else {
        if (helpers.hitBox(p.x, p.y, d.b2.capX, d.b2.capY, 44, 34)) return { text: d.b2.capOpen ? 'Nắp lọ 2 (Chạm đậy)' : 'Nắp lọ 2 (Chạm mở)', x: d.b2.capX, y: d.b2.capY - 22, grab: true };
        if (helpers.hitBox(p.x, p.y, d.b2.x, d.b2.y, 80, 148)) return { text: 'Kéo lọ hóa chất bên phải rót vào ống', x: d.b2.x, y: d.b2.y - 90, grab: true };
      }
    }
    return null;
  },

  updateAutoDemo(expId, ad, dt, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    if (this.isCompleted(expId, helpers.unlocked, lid)) { helpers.stopAutoDemo(); return; }
    if (lid === 'k8_b1_ph') {
      const order = [{ id: 'lemon', x: 205 }, { id: 'rain', x: 400 }, { id: 'tap', x: 595 }, { id: 'lime', x: 790 }];
      const next = order.find(it => !d.tested[it.id]);
      if (next) { d.probe.x = damp(d.probe.x, next.x, 5, dt); d.probe.y = damp(d.probe.y, 315, 5, dt); }
    } else if (lid === 'k8_b4' && !d.poured) {
      d.b2.x = damp(d.b2.x, d.b1.x + 36, 4.5, dt); d.b2.y = damp(d.b2.y, d.b1.y - 84, 4.5, dt);
    } else if (lid === 'k8_b8_kl') {
      if (!d.bottle.capOpen && !d.run.poured) { d.bottle.capOpen = true; LabAudio.playGlassClick(); return; }
      if (!d.run.poured) { d.bottle.x = damp(d.bottle.x, d.tube.x - 42, 4.6, dt); d.bottle.y = damp(d.bottle.y, d.tube.y - 132, 4.6, dt); return; }
      d.bottle.capOpen = false;
      d.bottle.x = damp(d.bottle.x, d.bottle.hx, 5.5, dt); d.bottle.y = damp(d.bottle.y, d.bottle.hy, 5.5, dt);
      if (!d.forceps.holding && !d.run.dropped) {
        d.forceps.x = damp(d.forceps.x, d.dish.x + 46, 4.8, dt); d.forceps.y = damp(d.forceps.y, d.dish.y, 4.8, dt);
        if (Math.hypot((d.forceps.x - 50) - d.dish.x, d.forceps.y - d.dish.y) < 28) { d.forceps.holding = expId === 'tn1' ? 'mg' : 'caco3'; LabAudio.playMetalClink(); }
        return;
      }
      if (!d.run.dropped) {
        d.forceps.x = damp(d.forceps.x, d.tube.x + 46, 4.8, dt); d.forceps.y = damp(d.forceps.y, d.tube.y - 102, 4.8, dt);
        if (Math.hypot((d.forceps.x - 50) - d.tube.x, d.forceps.y - (d.tube.y - 102)) < 26) {
          d.forceps.holding = null; d.run.dropped = true; d.tube.metalIn = true;
          d.tube.solid = { kind: expId === 'tn1' ? 'mg' : 'caco3', y: d.tube.y + 78, amount: 1.0 };
          LabAudio.playMetalClink();
        }
      }
    } else if (lid === 'k8_b10') {
      const seq = [
        { id: 'lemon', x: 145 }, { id: 'vinegar', x: 275 }, { id: 'water', x: 535 }, { id: 'soap', x: 795 }
      ];
      const next = seq.find(it => !d.tested[it.id]);
      if (next) {
        if (d.pipette.sample !== next.id || d.pipette.fill < 0.65) {
          if (Math.abs(d.pipette.x - next.x) > 36 && d.pipette.y > 245) {
            d.pipette.y = damp(d.pipette.y, 235, 6.5, dt);
          } else {
            d.pipette.x = damp(d.pipette.x, next.x, 5.5, dt);
            d.pipette.y = damp(d.pipette.y, Math.abs(d.pipette.x - next.x) <= 36 ? 358 : 235, 5.5, dt);
          }
        } else {
          if (d.pipette.y > 250) {
            d.pipette.y = damp(d.pipette.y, 235, 6.5, dt);
          } else {
            d.pipette.x = damp(d.pipette.x, 500, 5.5, dt);
            d.pipette.y = damp(d.pipette.y, 225, 5.5, dt);
          }
        }
      }
    } else if (lid === 'k8_b11' && expId === 'tn1') {
      if (!d.caoh.capOpen && !d.run.limePoured) { d.caoh.capOpen = true; LabAudio.playGlassClick(); return; }
      if (!d.run.limePoured) { d.caoh.x = damp(d.caoh.x, d.recTube.x + 42, 4.6, dt); d.caoh.y = damp(d.caoh.y, d.recTube.y - 132, 4.6, dt); return; }
      d.caoh.capOpen = false;
      d.caoh.x = damp(d.caoh.x, d.caoh.hx, 5.5, dt); d.caoh.y = damp(d.caoh.y, d.caoh.hy, 5.5, dt);
      if (!d.forceps.holding && !d.run.stoneAdded) {
        d.forceps.x = damp(d.forceps.x, d.dish.x + 46, 4.8, dt); d.forceps.y = damp(d.forceps.y, d.dish.y, 4.8, dt);
        if (Math.hypot((d.forceps.x - 50) - d.dish.x, d.forceps.y - d.dish.y) < 28) { d.forceps.holding = 'caco3'; LabAudio.playMetalClink(); }
        return;
      }
      if (!d.run.stoneAdded) {
        d.forceps.x = damp(d.forceps.x, d.genTube.x + 46, 4.8, dt); d.forceps.y = damp(d.forceps.y, d.genTube.y - 102, 4.8, dt);
        if (Math.hypot((d.forceps.x - 50) - d.genTube.x, d.forceps.y - (d.genTube.y - 102)) < 26) {
          d.forceps.holding = null; d.run.stoneAdded = true; d.genTube.hasCaCO3 = true;
          d.genTube.solid = { kind: 'caco3', y: d.genTube.y + 78, amount: 1.0 }; LabAudio.playMetalClink();
        }
        return;
      }
      d.forceps.x = damp(d.forceps.x, d.forceps.hx, 5.5, dt); d.forceps.y = damp(d.forceps.y, d.forceps.hy, 5.5, dt);
      if (!d.hcl.capOpen && !d.run.acidPoured) { d.hcl.capOpen = true; LabAudio.playGlassClick(); return; }
      if (!d.run.acidPoured) { d.hcl.x = damp(d.hcl.x, d.genTube.x - 42, 4.6, dt); d.hcl.y = damp(d.hcl.y, d.genTube.y - 132, 4.6, dt); return; }
      d.hcl.capOpen = false;
      d.hcl.x = damp(d.hcl.x, d.hcl.hx, 5.5, dt); d.hcl.y = damp(d.hcl.y, d.hcl.hy, 5.5, dt);
    } else if (lid === 'k8_b11' && expId === 'tn2') {
      if (!d.spatula.hasCuO && !d.run.cuoAdded) {
        d.spatula.x = damp(d.spatula.x, d.dish.x + 46, 4.8, dt); d.spatula.y = damp(d.spatula.y, d.dish.y, 4.8, dt);
        if (Math.hypot((d.spatula.x - 48) - d.dish.x, d.spatula.y - d.dish.y) < 28) { d.spatula.hasCuO = true; LabAudio.playGlassClick(); }
        return;
      }
      if (!d.run.cuoAdded) {
        d.spatula.x = damp(d.spatula.x, d.tube.x + 46, 4.8, dt); d.spatula.y = damp(d.spatula.y, d.tube.y - 102, 4.8, dt);
        if (Math.hypot((d.spatula.x - 48) - d.tube.x, d.spatula.y - (d.tube.y - 102)) < 26) {
          d.spatula.hasCuO = false; d.run.cuoAdded = true; d.tube.cuoIn = true;
          d.tube.solid = { kind: 'cuo', y: d.tube.y + 78, amount: 1.0 }; LabAudio.playDrop();
        }
        return;
      }
      d.spatula.x = damp(d.spatula.x, d.spatula.hx, 5.5, dt); d.spatula.y = damp(d.spatula.y, d.spatula.hy, 5.5, dt);
      if (!d.h2so4.capOpen && !d.run.acidPoured) { d.h2so4.capOpen = true; LabAudio.playGlassClick(); return; }
      if (!d.run.acidPoured) { d.h2so4.x = damp(d.h2so4.x, d.tube.x - 42, 4.6, dt); d.h2so4.y = damp(d.h2so4.y, d.tube.y - 132, 4.6, dt); return; }
      d.h2so4.capOpen = false;
      d.h2so4.x = damp(d.h2so4.x, d.h2so4.hx, 5.5, dt); d.h2so4.y = damp(d.h2so4.y, d.h2so4.hy, 5.5, dt);
    } else if (lid === 'k8_b12') {
      if (expId === 'tn1') {
        if (!d.b1.capOpen && !d.run.poured) { d.b1.capOpen = true; LabAudio.playGlassClick(); return; }
        if (!d.run.poured) { d.b1.x = damp(d.b1.x, d.tube.x - 42, 4.6, dt); d.b1.y = damp(d.b1.y, d.tube.y - 132, 4.6, dt); return; }
        d.b1.capOpen = false;
        d.b1.x = damp(d.b1.x, d.b1.hx, 5.5, dt); d.b1.y = damp(d.b1.y, d.b1.hy, 5.5, dt);
        if (!d.forceps.holding && !d.run.added) {
          d.forceps.x = damp(d.forceps.x, d.dish.x + 46, 4.8, dt); d.forceps.y = damp(d.forceps.y, d.dish.y, 4.8, dt);
          if (Math.hypot((d.forceps.x - 50) - d.dish.x, d.forceps.y - d.dish.y) < 28) { d.forceps.holding = 'mg'; LabAudio.playMetalClink(); }
          return;
        }
        if (!d.run.added) {
          d.forceps.x = damp(d.forceps.x, d.tube.x + 46, 4.8, dt); d.forceps.y = damp(d.forceps.y, d.tube.y - 102, 4.8, dt);
          if (Math.hypot((d.forceps.x - 50) - d.tube.x, d.forceps.y - (d.tube.y - 102)) < 26) {
            d.forceps.holding = null; d.run.added = true; d.tube.hasFe = true; LabAudio.playMetalClink();
          }
        }
      } else {
        if (!d.b1.capOpen && !d.run.b1Poured) { d.b1.capOpen = true; LabAudio.playGlassClick(); return; }
        if (!d.run.b1Poured) { d.b1.x = damp(d.b1.x, d.tube.x - 42, 4.6, dt); d.b1.y = damp(d.b1.y, d.tube.y - 132, 4.6, dt); return; }
        d.b1.capOpen = false;
        d.b1.x = damp(d.b1.x, d.b1.hx, 5.5, dt); d.b1.y = damp(d.b1.y, d.b1.hy, 5.5, dt);
        if (!d.b2.capOpen && !d.run.b2Poured) { d.b2.capOpen = true; LabAudio.playGlassClick(); return; }
        if (!d.run.b2Poured) { d.b2.x = damp(d.b2.x, d.tube.x + 42, 4.6, dt); d.b2.y = damp(d.b2.y, d.tube.y - 132, 4.6, dt); return; }
        d.b2.capOpen = false;
        d.b2.x = damp(d.b2.x, d.b2.hx, 5.5, dt); d.b2.y = damp(d.b2.y, d.b2.hy, 5.5, dt);
      }
    }
  },

  update(expId, dt, dragTarget, autoActive, helpers) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const syncCap = (b, dx = 52) => {
      if (b.capOpen) { b.capX = damp(b.capX, b.hx + dx, 8, dt); b.capY = damp(b.capY, 412, 8, dt); }
      else { b.capX = b.x; b.capY = b.y - 82; }
    };

    if (lid === 'k8_b1_ph') {
      const items = [
        { id: 'lemon', ph: 2.4, x: 205 },
        { id: 'rain', ph: 5.8, x: 400 },
        { id: 'tap', ph: 7.0, x: 595 },
        { id: 'lime', ph: 11.8, x: 790 }
      ];
      let hit = null;
      for (const it of items) {
        if (Math.abs(d.probe.x - it.x) < 52 && d.probe.y > 275 && d.probe.y < 385) { hit = it; break; }
      }
      if (hit) {
        if (d.cur !== hit.id) {
          d.cur = hit.id; d.ph = hit.ph;
          if (!d.tested[hit.id]) {
            d.tested[hit.id] = true; LabAudio.playDrop();
            if (Object.values(d.tested).every(Boolean)) {
              d.run.done = true;
              helpers.unlock('k8_b1_ph_tn1', 'Đã đo chính xác pH 4 mẫu nước quen thuộc bằng đầu dò điện tử!');
            }
          }
        }
      } else if (dragTarget !== 'k8b1_probe' && !autoActive) {
        d.probe.x = damp(d.probe.x, d.probe.hx, 5.5, dt);
        d.probe.y = damp(d.probe.y, d.probe.hy, 5.5, dt);
      }
    } else if (lid === 'k8_b4') {
      const over = !d.poured && Math.hypot(d.b2.x - (d.b1.x + 36), d.b2.y - (d.b1.y - 84)) < 75;
      if (over) {
        d.b2.angle = damp(d.b2.angle, -0.78, 6, dt);
        d.b2.pouring = Math.abs(d.b2.angle) > 0.4;
        if (d.b2.pouring) {
          LabAudio.setPour(true);
          d.b2.ml = Math.max(0, d.b2.ml - dt * 55);
          d.b1.ml = Math.min(160, d.b1.ml + dt * 55);
          if (d.b2.ml <= 4) {
            d.b2.ml = 0; d.poured = true; d.run.mixed = true; LabAudio.setPour(false);
          }
        }
      } else {
        d.b2.angle = damp(d.b2.angle, 0, 6, dt);
        d.b2.pouring = false; LabAudio.setPour(false);
        if (dragTarget !== 'k8b4_b2' && !autoActive) { d.b2.x = damp(d.b2.x, d.b2.hx, 5.5, dt); d.b2.y = damp(d.b2.y, d.b2.hy, 5.5, dt); }
      }
      if (d.poured) {
        d.mixProg = Math.min(1, d.mixProg + dt * 0.65);
        if (d.mixProg >= 0.95 && !d.run.done) {
          d.run.done = true;
          helpers.unlock('k8_b4_tn1', 'Bảo toàn khối lượng: m₁ = m₂ = 185,0 g dù đã tạo kết tủa trắng BaSO₄!');
        }
      }
    } else if (lid === 'k8_b8_kl') {
      syncCap(d.bottle);
      if (dragTarget !== `k8b8_${expId}_bottle` && !autoActive) { d.bottle.x = damp(d.bottle.x, d.bottle.hx, 5.5, dt); d.bottle.y = damp(d.bottle.y, d.bottle.hy, 5.5, dt); }
      if (dragTarget !== `k8b8_${expId}_forceps` && !autoActive) { d.forceps.x = damp(d.forceps.x, d.forceps.hx, 5.5, dt); d.forceps.y = damp(d.forceps.y, d.forceps.hy, 5.5, dt); }
      const overTube = Math.abs(d.bottle.x - d.tube.x) < 90 && d.bottle.y < d.tube.y - 72 && d.bottle.y > 70;
      if (overTube && d.bottle.capOpen && !autoActive && helpers.minigameEnabled && dragTarget === `k8b8_${expId}_bottle` && !LabMinigame.active && !d.mgDone && d.tube.ml < 1.8) {
        helpers.cancelDrag();
        d.bottle.x = d.bottle.hx; d.bottle.y = d.bottle.hy; d.bottle.angle = 0; d.bottle.pouring = false;
        LabMinigame.open({
          mode: 'measure_closeup',
          title: 'Đong 2,0 mL dung dịch HCl 1 M',
          subtitle: 'Góc nhìn cận cảnh · Chạm đúng vùng xanh lá để rót 2,0 mL HCl',
          actionLabel: 'RÓT HCl 1 M',
          hitText: 'Chuẩn! Đã rót đủ 2,0 mL HCl 1 M.',
          needed: 2,
          speed: 0.88,
          zoneWidth: 0.30,
          onHit: () => {
            d.tube.ml = Math.min(2.0, d.tube.ml + 1.0);
            LabAudio.playDrop();
            if (d.tube.ml >= 1.8 && !d.run.poured) { d.run.poured = true; }
          },
          onComplete: () => { d.mgDone = true; },
          onDismiss: () => { d.mgDone = true; }
        });
        return;
      }
      const pouring = helpers.updateBottlePour({
        bottle: d.bottle, targetX: d.tube.x, targetY: Math.max(d.tube.y - 88, d.tube.y + 84 - d.tube.ml * 30),
        overTarget: overTube, isDragging: dragTarget === `k8b8_${expId}_bottle`, isFull: d.tube.ml >= 2.4,
        spill: d.spill, dt,
        onPour: () => {
          d.tube.ml = Math.min(2.4, d.tube.ml + dt * 1.45);
          if (d.tube.ml >= 1.8 && !d.run.poured) { d.run.poured = true; LabAudio.playDrop(); }
        }
      });
      LabAudio.setPour(pouring);
      if (d.run.poured && d.run.dropped && d.fizzT < 1.4) {
        d.fizzT += dt;
        LabAudio.setFizz(true, expId === 'tn1');
        if (Math.random() < (expId === 'tn1' ? 0.72 : 0.42)) helpers.spawnParticle(d.tube.x + (Math.random() - 0.5) * 24, d.tube.y + 62, 'bubble');
        if (d.fizzT >= 1.3 && !d.run.done) {
          d.run.done = true;
          helpers.unlock(`k8_b8_kl_${expId}`, expId === 'tn1' ? 'Zn + 2HCl → ZnCl₂ + H₂↑ (sủi bọt mạnh)!' : 'Fe + 2HCl → FeCl₂ + H₂↑ (dung dịch lục nhạt)!');
        }
      } else LabAudio.setFizz(false);
    } else if (lid === 'k8_b10') {
      const items = [
        { id: 'lemon', name: 'Chanh', x: 145, ph: 2 }, { id: 'vinegar', name: 'Giấm', x: 275, ph: 3 }, { id: 'soda', name: 'Nước ngọt', x: 405, ph: 4 },
        { id: 'water', name: 'Nước lọc', x: 535, ph: 7 }, { id: 'baking', name: 'Baking soda', x: 665, ph: 9 }, { id: 'soap', name: 'Rửa bát', x: 795, ph: 11 }
      ];
      const pip = d.pipette;
      pip.squeezing = false;
      for (const it of items) {
        if (Math.abs(pip.x - it.x) < 44 && pip.y + 65 > 325 && pip.y + 65 < 425) {
          if (pip.sample !== it.id || pip.fill < 0.9) {
            pip.sample = it.id; pip.fill = Math.min(1, pip.fill + dt * 2.2); pip.squeezing = true;
            if (pip.fill >= 0.9) LabAudio.playDrop();
          }
        }
      }
      if (pip.fill > 0.2 && pip.sample && Math.abs(pip.x - 500) < 95 && Math.abs((pip.y + 65) - 265) < 55) {
        const it = items.find(x => x.id === pip.sample);
        if (it) {
          if (!autoActive && helpers.minigameEnabled && dragTarget === 'k8b10_pip' && !LabMinigame.active && !d.mgDone) {
            helpers.cancelDrag();
            pip.x = pip.hx; pip.y = pip.hy;
            LabMinigame.open({
              mode: 'dropper_topdown',
              title: `Nhỏ mẫu "${it.name}" lên giấy chỉ thị pH`,
              subtitle: 'Góc nhìn cận cảnh · Chạm đúng vùng xanh lá để nhỏ chuẩn xác',
              actionLabel: 'NHỎ MẪU THỬ',
              hitText: `Đã xác định pH của ${it.name}!`,
              needed: 1,
              speed: 0.88,
              zoneWidth: 0.32,
              onHit: () => {
                d.selected = it;
                d.tested[it.id] = true;
                pip.fill = 0; pip.sample = null;
                LabAudio.playDrop();
                if (Object.values(d.tested).filter(Boolean).length >= 4 && !d.run.done) {
                  d.run.done = true;
                  helpers.unlock('k8_b10_tn1', 'Thang pH: pH < 7 (acid) · pH = 7 (trung tính) · pH > 7 (base)!');
                }
              },
              onComplete: () => { d.mgDone = true; },
              onDismiss: () => { d.mgDone = true; }
            });
            return;
          }
          d.selected = it;
          d.tested[it.id] = true; LabAudio.playDrop();
          pip.fill = 0; pip.sample = null;
          if (Object.values(d.tested).filter(Boolean).length >= 4 && !d.run.done) {
            d.run.done = true;
            helpers.unlock('k8_b10_tn1', 'Thang pH: pH < 7 (acid) · pH = 7 (trung tính) · pH > 7 (base)!');
          }
        }
      }
      if (dragTarget !== 'k8b10_pip' && !autoActive) {
        pip.x = damp(pip.x, pip.hx, 5.5, dt); pip.y = damp(pip.y, pip.hy, 5.5, dt);
      }
    } else if (lid === 'k8_b11' && expId === 'tn1') {
      syncCap(d.hcl, 52); syncCap(d.caoh, -52);
      if (dragTarget !== 'k8b11_hcl' && !autoActive) { d.hcl.x = damp(d.hcl.x, d.hcl.hx, 5.5, dt); d.hcl.y = damp(d.hcl.y, d.hcl.hy, 5.5, dt); }
      if (dragTarget !== 'k8b11_caoh' && !autoActive) { d.caoh.x = damp(d.caoh.x, d.caoh.hx, 5.5, dt); d.caoh.y = damp(d.caoh.y, d.caoh.hy, 5.5, dt); }
      if (dragTarget !== 'k8b11_forceps' && !autoActive) { d.forceps.x = damp(d.forceps.x, d.forceps.hx, 5.5, dt); d.forceps.y = damp(d.forceps.y, d.forceps.hy, 5.5, dt); }

      const overCaoh = Math.abs(d.caoh.x - d.recTube.x) < 90 && d.caoh.y < d.recTube.y - 72 && d.caoh.y > 70;
      const pCaoh = helpers.updateBottlePour({
        bottle: d.caoh, targetX: d.recTube.x, targetY: Math.max(d.recTube.y - 88, d.recTube.y + 84 - d.recTube.ml * 30),
        overTarget: overCaoh, isDragging: dragTarget === 'k8b11_caoh', isFull: d.recTube.ml >= 2.2,
        spill: d.spill, dt,
        onPour: () => {
          d.recTube.ml = Math.min(2.2, d.recTube.ml + dt * 1.45);
          if (d.recTube.ml >= 1.6 && !d.run.limePoured) d.run.limePoured = true;
        }
      });
      const overHcl = Math.abs(d.hcl.x - d.genTube.x) < 90 && d.hcl.y < d.genTube.y - 72 && d.hcl.y > 70;
      const pHcl = helpers.updateBottlePour({
        bottle: d.hcl, targetX: d.genTube.x, targetY: Math.max(d.genTube.y - 88, d.genTube.y + 84 - d.genTube.ml * 30),
        overTarget: overHcl, isDragging: dragTarget === 'k8b11_hcl', isFull: d.genTube.ml >= 2.2,
        spill: d.spill, dt,
        onPour: () => {
          d.genTube.ml = Math.min(2.2, d.genTube.ml + dt * 1.45);
          if (d.genTube.ml >= 1.6 && !d.run.acidPoured) d.run.acidPoured = true;
        }
      });
      LabAudio.setPour(pCaoh || pHcl);

      if (d.run.limePoured && d.run.stoneAdded && d.run.acidPoured) {
        d.cloud = Math.min(1, d.cloud + dt * 0.45);
        d.recTube.cloudiness = d.cloud;
        LabAudio.setFizz(true, false);
        if (Math.random() < 0.45) helpers.spawnParticle(d.recTube.x + (Math.random() - 0.5) * 14, d.recTube.y + 52, 'bubble');
        if (d.cloud >= 0.95 && !d.run.done) {
          d.run.done = true; LabAudio.setFizz(false);
          helpers.unlock('k8_b11_tn1', 'CO₂ + Ca(OH)₂ → CaCO₃↓ (vẩn đục trắng) + H₂O!');
        }
      } else LabAudio.setFizz(false);
    } else if (lid === 'k8_b11' && expId === 'tn2') {
      syncCap(d.h2so4, 52);
      if (dragTarget !== 'k8b11_h2so4' && !autoActive) { d.h2so4.x = damp(d.h2so4.x, d.h2so4.hx, 5.5, dt); d.h2so4.y = damp(d.h2so4.y, d.h2so4.hy, 5.5, dt); }
      if (dragTarget !== 'k8b11_spatula' && !autoActive) { d.spatula.x = damp(d.spatula.x, d.spatula.hx, 5.5, dt); d.spatula.y = damp(d.spatula.y, d.spatula.hy, 5.5, dt); }
      const overH2 = Math.abs(d.h2so4.x - d.tube.x) < 90 && d.h2so4.y < d.tube.y - 72 && d.h2so4.y > 70;
      if (overH2 && d.h2so4.capOpen && !autoActive && helpers.minigameEnabled && dragTarget === 'k8b11_h2so4' && !LabMinigame.active && !d.mgDone && d.tube.ml < 1.6) {
        helpers.cancelDrag();
        d.h2so4.x = d.h2so4.hx; d.h2so4.y = d.h2so4.hy; d.h2so4.angle = 0; d.h2so4.pouring = false;
        LabMinigame.open({
          mode: 'measure_closeup',
          title: 'Đong 2,0 mL dung dịch H₂SO₄ loãng',
          subtitle: 'Góc nhìn cận cảnh · Chạm đúng vùng xanh lá để rót đủ 2,0 mL',
          actionLabel: 'RÓT H₂SO₄',
          hitText: 'Đã rót đủ 2,0 mL H₂SO₄ loãng!',
          needed: 2,
          speed: 0.88,
          zoneWidth: 0.30,
          onHit: () => {
            d.tube.ml = Math.min(2.0, d.tube.ml + 1.0);
            LabAudio.playDrop();
            if (d.tube.ml >= 1.6) d.run.acidPoured = true;
          },
          onComplete: () => { d.mgDone = true; },
          onDismiss: () => { d.mgDone = true; }
        });
        return;
      }
      const pH2 = helpers.updateBottlePour({
        bottle: d.h2so4, targetX: d.tube.x, targetY: Math.max(d.tube.y - 88, d.tube.y + 84 - d.tube.ml * 30),
        overTarget: overH2, isDragging: dragTarget === 'k8b11_h2so4', isFull: d.tube.ml >= 2.2,
        spill: d.spill, dt,
        onPour: () => {
          d.tube.ml = Math.min(2.2, d.tube.ml + dt * 1.45);
          if (d.tube.ml >= 1.6 && !d.run.acidPoured) d.run.acidPoured = true;
        }
      });
      LabAudio.setPour(pH2);
      if (d.run.cuoAdded && d.run.acidPoured) {
        d.blue = Math.min(1, d.blue + dt * 0.45);
        if (d.tube.solid) d.tube.solid.amount = Math.max(0, 1 - d.blue);
        if (d.blue >= 0.95 && !d.run.done) {
          d.run.done = true;
          helpers.unlock('k8_b11_tn2', 'CuO + H₂SO₄ → CuSO₄ (dung dịch xanh lam) + H₂O!');
        }
      }
    } else if (lid === 'k8_b12') {
      syncCap(d.b1, 52);
      if (dragTarget !== `k8b12_${expId}_b1` && !autoActive) { d.b1.x = damp(d.b1.x, d.b1.hx, 5.5, dt); d.b1.y = damp(d.b1.y, d.b1.hy, 5.5, dt); }
      const over1 = Math.abs(d.b1.x - d.tube.x) < 90 && d.b1.y < d.tube.y - 72 && d.b1.y > 70;
      const max1 = expId === 'tn1' ? 2.4 : 1.5;
      const p1 = helpers.updateBottlePour({
        bottle: d.b1, targetX: d.tube.x, targetY: Math.max(d.tube.y - 88, d.tube.y + 84 - d.tube.ml * 30),
        overTarget: over1, isDragging: dragTarget === `k8b12_${expId}_b1`, isFull: (expId === 'tn1' ? d.tube.ml : d.tube.ml1) >= max1,
        spill: d.spill, dt,
        onPour: () => {
          if (expId === 'tn1') {
            d.tube.ml = Math.min(2.4, d.tube.ml + dt * 1.45);
            if (d.tube.ml >= 1.8) d.run.poured = true;
          } else {
            d.tube.ml1 = Math.min(1.5, d.tube.ml1 + dt * 1.35);
            d.tube.ml = d.tube.ml1 + d.tube.ml2;
            if (d.tube.ml1 >= 1.2) d.run.b1Poured = true;
          }
        }
      });
      let p2 = false;
      if (expId === 'tn1') {
        if (dragTarget !== 'k8b12_tn1_forceps' && !autoActive) { d.forceps.x = damp(d.forceps.x, d.forceps.hx, 5.5, dt); d.forceps.y = damp(d.forceps.y, d.forceps.hy, 5.5, dt); }
        if (d.run.poured && d.run.added) {
          d.p = Math.min(1, d.p + dt * 0.48);
          if (d.p >= 0.95 && !d.run.done) {
            d.run.done = true;
            helpers.unlock('k8_b12_tn1', 'Fe + CuSO₄ → FeSO₄ + Cu (đồng đỏ bám ngoài đinh sắt)!');
          }
        }
      } else {
        syncCap(d.b2, -52);
        if (dragTarget !== `k8b12_${expId}_b2` && !autoActive) { d.b2.x = damp(d.b2.x, d.b2.hx, 5.5, dt); d.b2.y = damp(d.b2.y, d.b2.hy, 5.5, dt); }
        const over2 = Math.abs(d.b2.x - d.tube.x) < 90 && d.b2.y < d.tube.y - 72 && d.b2.y > 70;
        if (over2 && d.b2.capOpen && !autoActive && helpers.minigameEnabled && dragTarget === `k8b12_${expId}_b2` && !LabMinigame.active && !d.mgDone && d.tube.ml2 < 1.2) {
          helpers.cancelDrag();
          d.b2.x = d.b2.hx; d.b2.y = d.b2.hy; d.b2.angle = 0; d.b2.pouring = false;
          LabMinigame.open({
            mode: 'tube_topdown',
            title: expId === 'tn4' ? 'Nhỏ NaOH vào dung dịch CuSO₄' : 'Nhỏ dung dịch tạo kết tủa BaSO₄↓',
            subtitle: 'Nhìn từ miệng ống nghiệm · Chạm vùng xanh lá để nhỏ chuẩn xác',
            actionLabel: 'NHỎ DUNG DỊCH',
            hitText: 'Xuất hiện kết tủa rõ nét!',
            needed: 2,
            speed: 0.90,
            zoneWidth: 0.30,
            getCloudiness: () => expId === 'tn4' ? 0 : d.p,
            getColor: () => expId === 'tn4' ? 'rgba(14,165,233,0.85)' : 'rgba(226,232,240,0.82)',
            onHit: () => {
              d.tube.ml2 = Math.min(1.5, d.tube.ml2 + 0.75);
              d.tube.ml = d.tube.ml1 + d.tube.ml2;
              LabAudio.playDrop();
              if (d.tube.ml2 >= 1.2) d.run.b2Poured = true;
            },
            onComplete: () => { d.mgDone = true; },
            onDismiss: () => { d.mgDone = true; }
          });
          return;
        }
        p2 = helpers.updateBottlePour({
          bottle: d.b2, targetX: d.tube.x, targetY: Math.max(d.tube.y - 88, d.tube.y + 84 - d.tube.ml * 30),
          overTarget: over2, isDragging: dragTarget === `k8b12_${expId}_b2`, isFull: d.tube.ml2 >= 1.5,
          spill: d.spill, dt,
          onPour: () => {
            d.tube.ml2 = Math.min(1.5, d.tube.ml2 + dt * 1.35);
            d.tube.ml = d.tube.ml1 + d.tube.ml2;
            if (d.tube.ml2 >= 1.2) d.run.b2Poured = true;
          }
        });
        if (d.run.b1Poured && d.run.b2Poured) {
          d.p = Math.min(1, d.p + dt * 0.5);
          if (expId !== 'tn4') d.tube.cloudiness = d.p;
          if (d.p >= 0.95 && !d.run.done) {
            d.run.done = true;
            const msgs = {
              tn2: 'BaCl₂ + H₂SO₄ → BaSO₄↓ (trắng) + 2HCl!',
              tn3: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ (trắng) + 2NaCl!',
              tn4: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ (xanh lam) + Na₂SO₄!'
            };
            helpers.unlock(`k8_b12_${expId}`, msgs[expId]);
          }
        }
      }
      LabAudio.setPour(p1 || p2);
    }
  },

  draw(ctx, expId, dragTarget, isDark, nowMs) {
    const lid = this._lid(), d = this._st(expId, lid);
    if (!d) return;
    const txt = isDark ? '#e2e8f0' : '#0f172a';
    if (lid === 'k8_b1_ph') {
      const items = [
        { id: 'lemon', l: 'Nước chanh', x: 205, c: 'rgba(250,204,21,0.68)', cd: 'rgba(234,179,8,0.58)' },
        { id: 'rain', l: 'Nước mưa', x: 400, c: 'rgba(147,197,253,0.62)', cd: 'rgba(96,165,250,0.50)' },
        { id: 'tap', l: 'Nước máy', x: 595, c: 'rgba(125,211,252,0.58)', cd: 'rgba(56,189,248,0.45)' },
        { id: 'lime', l: 'Nước vôi trong', x: 790, c: 'rgba(165,180,252,0.62)', cd: 'rgba(129,140,248,0.50)' }
      ];
      items.forEach(it => {
        drawGlassBeaker(ctx, { x: it.x, y: 358, w: 102, h: 120, ml: 160, maxMl: 250, liquidColor: it.c, liquidDeep: it.cd, label: `${it.l}${d.tested[it.id] ? ' ✓' : ''}` }, isDark);
      });
      if (dragTarget === 'k8b1_probe') drawActiveHalo(ctx, d.probe.x, d.probe.y, 44);
      drawPhMeter(ctx, { x: 495, y: 155, probeX: d.probe.x, probeY: d.probe.y, ph: d.ph, readingLabel: d.cur ? items.find(x => x.id === d.cur)?.l : 'Kéo đầu dò vào từng cốc' }, isDark);
    } else if (lid === 'k8_b4') {
      const b2OnScale = Math.abs(d.b2.x - d.b2.hx) < 60 && Math.abs(d.b2.y - d.b2.hy) < 40;
      const grams = b2OnScale ? 185.0 : (d.poured ? 140.0 : 92.5);
      drawDigitalScale(ctx, { x: 500, y: 378, grams, tared: true, label: d.poured ? (b2OnScale ? 'm₁ = m₂ = 185,0 g (Bảo toàn!)' : 'Đang nhấc cốc Na₂SO₄ rỗng') : 'Cân điện tử (m₁ = 185,0 g)' }, isDark);
      drawGlassBeaker(ctx, { x: d.b1.x, y: d.b1.y, w: 94, h: 112, ml: d.b1.ml, maxMl: 200, liquidColor: d.poured ? `rgba(248,250,252,${0.55 + d.mixProg * 0.35})` : 'rgba(186,230,253,0.65)', liquidDeep: d.poured ? 'rgba(226,232,240,0.82)' : 'rgba(125,211,252,0.48)' }, isDark);
      drawReadoutPill(ctx, d.b1.x, 222, d.poured ? 'BaSO₄↓ + NaCl' : 'Cốc BaCl₂', d.poured ? 'success' : 'normal', isDark, 106);
      if (d.b2.pouring) drawPouringStream(ctx, d.b2.x - 36, d.b2.y - 40, d.b1.x, d.b1.y - 24, 'rgba(226,232,240,0.78)', 4, nowMs);
      if (dragTarget === 'k8b4_b2') drawActiveHalo(ctx, d.b2.x, d.b2.y, 54);
      drawGlassBeaker(ctx, { x: d.b2.x, y: d.b2.y, w: 94, h: 112, ml: d.b2.ml, maxMl: 200, angle: d.b2.angle, liquidColor: 'rgba(226,232,240,0.68)', liquidDeep: 'rgba(203,213,225,0.52)' }, isDark);
      if (Math.abs(d.b2.x - d.b1.x) > 95 || Math.abs(d.b2.y - 300) > 45) {
        drawReadoutPill(ctx, d.b2.x, d.b2.y - 78, d.poured ? 'Cốc rỗng' : 'Cốc Na₂SO₄', 'normal', isDark, 96);
      }
      drawReadoutPill(ctx, 500, 462, d.run.done ? 'Khối lượng trước & sau phản ứng không đổi (185,0 g)!' : 'Kéo cốc Na₂SO₄ rót vào cốc BaCl₂ trên đĩa cân', d.run.done ? 'success' : 'normal', isDark, 300);
    } else if (lid === 'k8_b8_kl') {
      const col = expId === 'tn1' ? 'rgba(186,230,253,0.55)' : (d.fizzT > 0.6 ? 'rgba(134,239,172,0.58)' : 'rgba(186,230,253,0.55)');
      d.tube.liquidTop = col; d.tube.liquidBot = col;
      d.tube.volumeLabel = d.run.done ? (expId === 'tn1' ? 'ZnCl₂ + H₂↑' : 'FeCl₂ + H₂↑') : `HCl (${fmtMl(d.tube.ml)} / 2,0 mL)`;
      d.tube.volumeMode = d.run.done ? 'success' : 'normal';
      drawBenchSpill(ctx, d.spill);
      drawTestTubeInRack(ctx, d.tube, isDark, true);
      drawBottlePourEffects(ctx, d.bottle, nowMs);
      if (dragTarget === `k8b8_${expId}_bottle`) drawActiveHalo(ctx, d.bottle.x, d.bottle.y, 50);
      drawReagentBottle(ctx, d.bottle, { labelMain: 'ACID HCl', formula: 'HCl 1 M', subNote: '100 mL', accent: '#f59e0b', capColor1: '#b45309', capColor2: '#fbbf24', capColor3: '#78350f' }, isDark);
      drawSolidDish(ctx, d.dish, isDark);
      if (dragTarget === `k8b8_${expId}_forceps`) drawActiveHalo(ctx, d.forceps.x, d.forceps.y, 46);
      drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
    } else if (lid === 'k8_b10') {
      const colors = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#10b981', '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7'];
      ctx.save();
      colors.forEach((c, i) => {
        const x = 188 + i * 52;
        ctx.fillStyle = c; roundRect(ctx, x, 130, 48, 34, 6, true, false);
        ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), x + 24, 151);
      });
      // Universal pH paper strip tray
      drawContactShadow(ctx, 500, 274, 105, 8, false);
      ctx.fillStyle = isDark ? '#1e293b' : '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
      roundRect(ctx, 395, 224, 210, 46, 10, true, true);
      const stripCol = d.selected ? colors[Math.min(11, Math.max(0, d.selected.ph - 1))] : '#facc15';
      ctx.fillStyle = stripCol;
      roundRect(ctx, 425, 237, 150, 18, 3, true, false);
      ctx.restore();
      drawReadoutPill(ctx, 500, 200, d.selected ? `${d.selected.name}: pH = ${d.selected.ph} (${d.selected.ph < 7 ? 'Acid' : (d.selected.ph === 7 ? 'Trung tính' : 'Base')})` : 'Khay giấy chỉ thị pH (Nhỏ mẫu vào đây)', d.run.done ? 'success' : 'normal', isDark, 290);

      const items = [
        { id: 'lemon', l: 'Chanh', x: 145, c: 'rgba(250,204,21,0.65)' },
        { id: 'vinegar', l: 'Giấm', x: 275, c: 'rgba(254,243,199,0.65)' },
        { id: 'soda', l: 'Nước ngọt', x: 405, c: 'rgba(217,119,6,0.55)' },
        { id: 'water', l: 'Nước lọc', x: 535, c: 'rgba(186,230,253,0.65)' },
        { id: 'baking', l: 'Baking soda', x: 665, c: 'rgba(224,242,254,0.72)' },
        { id: 'soap', l: 'Rửa bát', x: 795, c: 'rgba(134,239,172,0.65)' }
      ];
      items.forEach(it => {
        drawGlassBeaker(ctx, { x: it.x, y: 372, w: 86, h: 102, ml: 150, maxMl: 250, liquidColor: it.c, liquidDeep: it.c, label: `${it.l}${d.tested[it.id] ? ' ✓' : ''}` }, isDark);
      });
      if (dragTarget === 'k8b10_pip') drawActiveHalo(ctx, d.pipette.x, d.pipette.y, 44);
      drawPipette(ctx, d.pipette, isDark);
    } else if (lid === 'k8_b11' && expId === 'tn1') {
      drawBenchSpill(ctx, d.spill);
      d.genTube.liquidTop = 'rgba(186,230,253,0.55)'; d.genTube.liquidBot = 'rgba(125,211,252,0.45)';
      d.genTube.volumeLabel = 'CaCO₃ + HCl'; d.genTube.volumeMode = d.run.acidPoured ? 'success' : 'normal';
      d.recTube.liquidTop = 'rgba(224,242,254,0.55)'; d.recTube.liquidBot = 'rgba(186,230,253,0.45)';
      d.recTube.volumeLabel = d.run.done ? 'CaCO₃↓ vẩn đục' : 'Ca(OH)₂'; d.recTube.volumeMode = d.run.done ? 'success' : 'normal';
      drawTestTubeInRack(ctx, d.genTube, isDark, true);
      drawTestTubeInRack(ctx, d.recTube, isDark, true);
      // Gas delivery tube
      ctx.save();
      ctx.strokeStyle = isDark ? '#94a3b8' : '#475569'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(d.genTube.x, 240); ctx.lineTo(d.genTube.x, 196); ctx.lineTo(d.recTube.x, 196); ctx.lineTo(d.recTube.x, 385); ctx.stroke();
      ctx.restore();
      drawSolidDish(ctx, d.dish, isDark);
      drawBottlePourEffects(ctx, d.hcl, nowMs); drawBottlePourEffects(ctx, d.caoh, nowMs);
      if (dragTarget === 'k8b11_hcl') drawActiveHalo(ctx, d.hcl.x, d.hcl.y, 50);
      drawReagentBottle(ctx, d.hcl, { labelMain: 'ACID HCl', formula: 'HCl 1 M', subNote: '100 mL', accent: '#f59e0b', scale: 0.9, capColor1: '#b45309', capColor2: '#fbbf24', capColor3: '#78350f' }, isDark);
      if (dragTarget === 'k8b11_caoh') drawActiveHalo(ctx, d.caoh.x, d.caoh.y, 50);
      drawReagentBottle(ctx, d.caoh, { labelMain: 'NƯỚC VÔI', formula: 'Ca(OH)₂', subNote: 'Dung dịch', accent: '#0369a1', scale: 0.9 }, isDark);
      if (dragTarget === 'k8b11_forceps') drawActiveHalo(ctx, d.forceps.x, d.forceps.y, 46);
      drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
    } else if (lid === 'k8_b11' && expId === 'tn2') {
      const c = d.blue > 0.08 ? `rgba(14,165,233,${0.25 + d.blue * 0.65})` : 'rgba(186,230,253,0.48)';
      d.tube.liquidTop = c; d.tube.liquidBot = c;
      d.tube.volumeLabel = d.run.done ? 'CuSO₄ xanh lam' : 'CuO + H₂SO₄';
      d.tube.volumeMode = d.run.done ? 'success' : 'normal';
      drawBenchSpill(ctx, d.spill);
      drawTestTubeInRack(ctx, d.tube, isDark, true);
      drawBottlePourEffects(ctx, d.h2so4, nowMs);
      if (dragTarget === 'k8b11_h2so4') drawActiveHalo(ctx, d.h2so4.x, d.h2so4.y, 50);
      drawReagentBottle(ctx, d.h2so4, { labelMain: 'ACID H₂SO₄', formula: 'H₂SO₄ loãng', subNote: '100 mL', accent: '#e11d48', capColor1: '#9f1239', capColor2: '#fb7185', capColor3: '#4c0519' }, isDark);
      drawSolidDish(ctx, d.dish, isDark);
      if (dragTarget === 'k8b11_spatula') drawActiveHalo(ctx, d.spatula.x, d.spatula.y, 46);
      drawGlassSpatula(ctx, d.spatula.x, d.spatula.y, d.spatula.hasCuO, isDark);
    } else if (lid === 'k8_b12') {
      drawBenchSpill(ctx, d.spill);
      let col = 'rgba(14,165,233,0.68)', lbl = 'Ống nghiệm';
      if (expId === 'tn1') {
        col = d.p > 0.25 ? `rgba(134,239,172,${0.45 + d.p * 0.35})` : 'rgba(14,165,233,0.68)';
        lbl = d.run.done ? 'Cu đỏ bám đinh Fe' : 'CuSO₄ + Fe';
      } else if (expId === 'tn2') { col = 'rgba(226,232,240,0.6)'; lbl = d.run.done ? 'BaSO₄↓ trắng' : 'BaCl₂ + H₂SO₄'; }
      else if (expId === 'tn3') { col = 'rgba(226,232,240,0.6)'; lbl = d.run.done ? 'BaSO₄↓ trắng' : 'BaCl₂ + Na₂SO₄'; }
      else { col = 'rgba(14,165,233,0.82)'; lbl = d.run.done ? 'Cu(OH)₂↓ xanh lam' : 'CuSO₄ + NaOH'; }
      d.tube.liquidTop = col; d.tube.liquidBot = col;
      d.tube.volumeLabel = lbl; d.tube.volumeMode = d.run.done ? 'success' : 'normal';
      drawTestTubeInRack(ctx, d.tube, isDark, true);
      if (expId === 'tn1' && d.tube.hasFe) {
        ctx.save();
        ctx.strokeStyle = d.p > 0.35 ? '#d97706' : '#64748b'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(d.tube.x - 8, d.tube.y + 72); ctx.lineTo(d.tube.x + 10, d.tube.y + 34); ctx.stroke();
        ctx.restore();
      }
      drawBottlePourEffects(ctx, d.b1, nowMs);
      const b1Meta = (expId === 'tn1' || expId === 'tn4')
        ? { labelMain: 'MUỐI ĐỒNG', formula: 'CuSO₄', subNote: 'Xanh lam', accent: '#0369a1', liquidColor: 'rgba(14,165,233,0.72)' }
        : { labelMain: 'Barium chloride', formula: 'BaCl₂', subNote: 'Không màu', accent: '#0369a1' };
      if (dragTarget === `k8b12_${expId}_b1`) drawActiveHalo(ctx, d.b1.x, d.b1.y, 50);
      drawReagentBottle(ctx, d.b1, b1Meta, isDark);

      if (expId === 'tn1') {
        drawSolidDish(ctx, d.dish, isDark);
        if (dragTarget === 'k8b12_tn1_forceps') drawActiveHalo(ctx, d.forceps.x, d.forceps.y, 46);
        drawStainlessForceps(ctx, d.forceps.x, d.forceps.y, d.forceps.holding);
        if (d.forceps.holding === 'fe') {
          ctx.save();
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3.6; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(d.forceps.x - 62, d.forceps.y - 2); ctx.lineTo(d.forceps.x - 45, d.forceps.y + 3); ctx.stroke();
          ctx.restore();
        }
      } else {
        drawBottlePourEffects(ctx, d.b2, nowMs);
        const b2Meta = expId === 'tn2'
          ? { labelMain: 'ACID H₂SO₄', formula: 'H₂SO₄ loãng', subNote: '100 mL', accent: '#e11d48', capColor1: '#9f1239', capColor2: '#fb7185', capColor3: '#4c0519' }
          : (expId === 'tn3'
            ? { labelMain: 'Sodium sulfate', formula: 'Na₂SO₄', subNote: '100 mL', accent: '#059669', capColor1: '#047857', capColor2: '#34d399', capColor3: '#064e3b' }
            : { labelMain: 'BASE NaOH', formula: 'NaOH', subNote: '100 mL', accent: '#0ea5e9' });
        if (dragTarget === `k8b12_${expId}_b2`) drawActiveHalo(ctx, d.b2.x, d.b2.y, 50);
        drawReagentBottle(ctx, d.b2, b2Meta, isDark);
      }
    }
  }
};
