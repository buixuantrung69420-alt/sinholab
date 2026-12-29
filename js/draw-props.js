/* ==========================================================================
   SinHoLab v2.0 — High-Craft Scientific Apparatus Renderer & Sprite Caches
   - Pre-rendered offscreen ParticleSprites (ZERO createRadialGradient/frame!)
   - Pre-rendered LabBenchCache (light/dark)
   - Redesigned realistic borosilicate glassware, GL45 caps, Bic-style lighter,
     spirit lamp, slender lab thermometer, watch glass + litmus, hot beaker
   ========================================================================== */

const FONT = "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif";

// Framerate-independent smooth exponential damping (identical feel on 60Hz & 120Hz!)
function damp(current, target, lambda, dt) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

// Consistent Vietnamese decimal formatting for poured volumes (e.g. 1.0 -> "1,0")
function fmtMl(v) {
  return Math.max(0, Number(v) || 0).toFixed(1).replace('.', ',');
}

const _textWidthCache = new Map();
function measureTextWidth(ctx, text) {
  const key = `${ctx.font}|${text}`;
  let w = _textWidthCache.get(key);
  if (w === undefined) {
    w = ctx.measureText(text).width;
    if (_textWidthCache.size >= 256) _textWidthCache.clear();
    _textWidthCache.set(key, w);
  }
  return w;
}

const _gradCacheByCtx = new WeakMap();
function getCachedLinearGradient(ctx, key, x0, y0, x1, y1, stops) {
  let map = _gradCacheByCtx.get(ctx);
  if (!map) {
    map = new Map();
    _gradCacheByCtx.set(ctx, map);
  }
  let g = map.get(key);
  if (!g) {
    g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    map.set(key, g);
  }
  return g;
}

const _BOTTLE_TICKS = [50, 36, 22, 8];
const _CACO3_CHIPS = [[-6, 80, 5.8], [5, 82, 5.2], [0, 74, 4.8]];

function roundRectPath(ctx, x, y, w, h, r) {
  const maxR = Math.min(Math.abs(w) * 0.5, Math.abs(h) * 0.5);
  let tl, tr, br, bl;
  if (Array.isArray(r)) {
    tl = Math.min(r[0] || 0, maxR);
    tr = Math.min(r[1] || 0, maxR);
    br = Math.min(r[2] || 0, maxR);
    bl = Math.min(r[3] || 0, maxR);
  } else {
    tl = tr = br = bl = Math.min(r || 0, maxR);
  }
  ctx.beginPath();
  ctx.moveTo(x + tl, y);
  ctx.lineTo(x + w - tr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
  ctx.lineTo(x + w, y + h - br);
  ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
  ctx.lineTo(x + bl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
  ctx.lineTo(x, y + tl);
  ctx.quadraticCurveTo(x, y, x + tl, y);
  ctx.closePath();
}

function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  roundRectPath(ctx, x, y, w, h, r);
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

// =========================================================================
// 1. OFFSCREEN SPRITE & BENCH CACHES (MASSIVE 120FPS PERFORMANCE BOOST!)
// =========================================================================
const ParticleSprites = {};
const BenchCache = { light: null, dark: null };

function initRenderCaches() {
  function makeRadialSprite(size, stops) {
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const gctx = c.getContext('2d');
    const half = size * 0.5;
    const grad = gctx.createRadialGradient(half, half, 1, half, half, half);
    stops.forEach(([pos, col]) => grad.addColorStop(pos, col));
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    return c;
  }

  ParticleSprites.blueFlame = makeRadialSprite(64, [
    [0, 'rgba(235,248,255,0.92)'],
    [0.35, 'rgba(56,189,248,0.68)'],
    [0.72, 'rgba(37,99,235,0.22)'],
    [1, 'rgba(37,99,235,0)']
  ]);

  ParticleSprites.dangerFlame = makeRadialSprite(64, [
    [0, 'rgba(254,249,195,0.95)'],
    [0.4, 'rgba(249,115,22,0.78)'],
    [0.78, 'rgba(220,38,38,0.28)'],
    [1, 'rgba(220,38,38,0)']
  ]);

  ParticleSprites.warmFlame = makeRadialSprite(64, [
    [0, 'rgba(255,251,235,0.95)'],
    [0.4, 'rgba(251,191,36,0.72)'],
    [0.78, 'rgba(249,115,22,0.20)'],
    [1, 'rgba(249,115,22,0)']
  ]);

  ParticleSprites.smoke = makeRadialSprite(48, [
    [0, 'rgba(148,163,184,0.42)'],
    [0.55, 'rgba(148,163,184,0.18)'],
    [1, 'rgba(148,163,184,0)']
  ]);

  ParticleSprites.steam = makeRadialSprite(48, [
    [0, 'rgba(255,255,255,0.44)'],
    [0.55, 'rgba(226,232,240,0.16)'],
    [1, 'rgba(226,232,240,0)']
  ]);

  ParticleSprites.spark = makeRadialSprite(24, [
    [0, 'rgba(255,255,255,1)'],
    [0.4, 'rgba(253,224,71,0.92)'],
    [1, 'rgba(249,115,22,0)']
  ]);

  // Pre-render studio granite bench for both light & dark themes
  function buildBench(isDark) {
    const c = document.createElement('canvas');
    c.width = 1080; c.height = 190;
    const b = c.getContext('2d');
    b.translate(40, 0);

    // Subtle terrazzo/stone speckle pattern
    const pat = document.createElement('canvas');
    pat.width = 96; pat.height = 96;
    const pctx = pat.getContext('2d');
    pctx.fillStyle = isDark ? '#172030' : '#dde5ef';
    pctx.fillRect(0, 0, 96, 96);
    const dots = isDark
      ? ['rgba(255,255,255,0.045)', 'rgba(2,6,23,0.32)', 'rgba(148,163,184,0.06)']
      : ['rgba(148,163,184,0.18)', 'rgba(255,255,255,0.52)', 'rgba(100,116,139,0.10)'];
    for (let i = 0; i < 150; i++) {
      pctx.fillStyle = dots[i % dots.length];
      pctx.beginPath();
      pctx.arc(Math.random() * 96, Math.random() * 96, 0.55 + Math.random() * 0.95, 0, Math.PI * 2);
      pctx.fill();
    }

    b.beginPath();
    b.moveTo(22, 6);
    b.lineTo(978, 6);
    b.lineTo(1026, 146);
    b.lineTo(-26, 146);
    b.closePath();
    b.fillStyle = b.createPattern(pat, 'repeat');
    b.fill();

    // Subtle architectural lighting sheen across tabletop
    const topG = b.createLinearGradient(0, 6, 0, 146);
    if (isDark) {
      topG.addColorStop(0, 'rgba(255,255,255,0.055)');
      topG.addColorStop(0.5, 'rgba(15,23,42,0.08)');
      topG.addColorStop(1, 'rgba(2,6,23,0.46)');
    } else {
      topG.addColorStop(0, 'rgba(255,255,255,0.68)');
      topG.addColorStop(0.55, 'rgba(203,213,225,0.06)');
      topG.addColorStop(1, 'rgba(148,163,184,0.24)');
    }
    b.fillStyle = topG;
    b.fill();

    // Back horizon rim highlight
    b.strokeStyle = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.92)';
    b.lineWidth = 1.5;
    b.beginPath(); b.moveTo(22, 6); b.lineTo(978, 6); b.stroke();

    // Front chamfered countertop lip
    const lipG = b.createLinearGradient(0, 146, 0, 174);
    lipG.addColorStop(0, isDark ? '#121a29' : '#cbd5e1');
    lipG.addColorStop(0.4, isDark ? '#0d1421' : '#b8c5d6');
    lipG.addColorStop(1, isDark ? '#070b13' : '#94a3b8');
    b.fillStyle = lipG;
    b.fillRect(-26, 146, 1052, 26);

    // Subtle highlight line along front bevel
    b.strokeStyle = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.55)';
    b.lineWidth = 1;
    b.beginPath(); b.moveTo(-26, 146.5); b.lineTo(1026, 146.5); b.stroke();

    return c;
  }

  BenchCache.light = buildBench(false);
  BenchCache.dark = buildBench(true);
}

function drawLabBench(ctx, isDark) {
  const img = isDark ? BenchCache.dark : BenchCache.light;
  if (img) ctx.drawImage(img, -40, 392);
}

function drawContactShadow(ctx, cx, cy, rx, ry, lifted = false) {
  ctx.save();
  const s = lifted ? 0.68 : 1.0;
  ctx.fillStyle = lifted ? 'rgba(15,23,42,0.09)' : 'rgba(15,23,42,0.17)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * s, ry * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = lifted ? 'rgba(15,23,42,0.06)' : 'rgba(15,23,42,0.14)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * s * 0.65, ry * s * 0.62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Subtle interactive lift indicator when grabbing on touch/mouse
function drawActiveHalo(ctx, x, y, r) {
  ctx.save();
  ctx.strokeStyle = 'rgba(14, 165, 233, 0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// =========================================================================
// 2. REDESIGNED BOROSILICATE REAGENT BOTTLE (Clear & Amber)
// =========================================================================
function drawReagentBottle(ctx, b, opts, isDark) {
  const safeOpts = opts || {};
  const hasCustomLabel = Boolean(safeOpts.labelMain || safeOpts.title || safeOpts.label);
  const formula = safeOpts.formula !== undefined ? safeOpts.formula : (hasCustomLabel ? '' : 'C₂H₅OH');
  const accent = safeOpts.accent || safeOpts.capColor || '#0284c7';
  const liquidColor = safeOpts.liquidColor || safeOpts.liquid || 'rgba(186,230,253,0.44)';
  const liquidDeep = safeOpts.liquidDeep || safeOpts.liquid || 'rgba(125,211,252,0.28)';
  const amber = !!safeOpts.amber;
  const capColor1 = safeOpts.capColor1 || safeOpts.capColor || '#0369a1';
  const capColor2 = safeOpts.capColor2 || safeOpts.capHighlight || safeOpts.capColor || '#38bdf8';
  const capColor3 = safeOpts.capColor3 || safeOpts.capColor || '#0c4a6e';
  const scale = safeOpts.scale || 1.0;
  const labelMain = safeOpts.labelMain || safeOpts.title || safeOpts.label || 'CỒN 96°';
  const subNote = safeOpts.subNote || safeOpts.sub || '100 mL';

  // Removed cap resting cleanly on tabletop
  if (b.capOpen) {
    ctx.save();
    ctx.translate(b.capX, b.capY);
    ctx.scale(scale, scale);
    drawContactShadow(ctx, 0, 12, 19, 5, false);
    const cg = ctx.createLinearGradient(-15, 0, 15, 0);
    cg.addColorStop(0, capColor1);
    cg.addColorStop(0.42, capColor2);
    cg.addColorStop(1, capColor3);
    ctx.fillStyle = cg;
    roundRect(ctx, -15, -10, 30, 20, 4.5, true, false);
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    roundRect(ctx, -13, -10, 26, 4, 2, true, false);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1;
    for (let rx = -10; rx <= 10; rx += 4) {
      ctx.beginPath(); ctx.moveTo(rx, -6); ctx.lineTo(rx, 8); ctx.stroke();
    }
    ctx.restore();
  }

  ctx.save();
  const lifted = Math.hypot(b.x - (b.hx ?? b.x), b.y - (b.hy ?? b.y)) > 12;
  if (!lifted) drawContactShadow(ctx, b.x, b.y + 77 * scale, 43 * scale, 10 * scale, false);
  ctx.translate(b.x, b.y);
  ctx.scale(scale, scale);
  ctx.rotate(b.angle || 0);

  function bottleShape() {
    ctx.beginPath();
    ctx.moveTo(-13, -76);
    ctx.lineTo(13, -76);
    ctx.lineTo(13, -55);
    ctx.bezierCurveTo(13, -43, 38, -38, 38, -12);
    ctx.lineTo(38, 60);
    ctx.quadraticCurveTo(38, 74, 24, 74);
    ctx.lineTo(-24, 74);
    ctx.quadraticCurveTo(-38, 74, -38, 60);
    ctx.lineTo(-38, -12);
    ctx.bezierCurveTo(-38, -38, -13, -43, -13, -55);
    ctx.closePath();
  }

  // Interior glass + liquid clipped to bottle contour
  ctx.save();
  bottleShape();
  ctx.clip();

  if (amber) {
    ctx.fillStyle = getCachedLinearGradient(ctx, 'bottle_amber', -38, 0, 38, 0, [
      [0, 'rgba(120,53,15,0.92)'],
      [0.28, 'rgba(217,119,6,0.72)'],
      [0.75, 'rgba(180,83,9,0.78)'],
      [1, 'rgba(92,38,9,0.94)']
    ]);
    ctx.fillRect(-42, -80, 84, 160);
  } else {
    ctx.fillStyle = isDark ? 'rgba(226,232,240,0.08)' : 'rgba(255,255,255,0.58)';
    ctx.fillRect(-42, -80, 84, 160);
  }

  // Gravity-leveled liquid with curved meniscus + neck flow when tilted
  ctx.save();
  const ang = b.angle || 0;
  ctx.rotate(-ang * 0.96);
  const liqG = ctx.createLinearGradient(0, -10, 0, 76);
  liqG.addColorStop(0, liquidColor);
  liqG.addColorStop(1, liquidDeep);
  ctx.fillStyle = liqG;
  ctx.fillRect(-66, -4, 132, 112);
  ctx.fillStyle = 'rgba(255,255,255,0.42)';
  ctx.beginPath();
  ctx.ellipse(0, -4, 52, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Liquid tongue reaching into the bottle neck while pouring
  if (Math.abs(ang) > 0.35) {
    const dir = ang >= 0 ? 1 : -1;
    const t = Math.min(1, (Math.abs(ang) - 0.35) / 0.55);
    ctx.save();
    ctx.fillStyle = liquidColor;
    ctx.beginPath();
    ctx.moveTo(dir * 4, -8);
    ctx.quadraticCurveTo(dir * 13, -40, dir * 10 * t, -74 * t);
    ctx.lineTo(dir * -2, -74 * t);
    ctx.quadraticCurveTo(dir * 2, -38, -dir * 10, -6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Thick refractive borosilicate glass bottom wall
  ctx.fillStyle = amber ? 'rgba(69,26,3,0.45)' : (isDark ? 'rgba(226,232,240,0.18)' : 'rgba(148,163,184,0.22)');
  ctx.fillRect(-40, 64, 80, 12);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-28, 65); ctx.quadraticCurveTo(0, 68, 28, 65);
  ctx.stroke();

  ctx.restore();

  // Cylindrical glass sheen overlay
  bottleShape();
  const sheenG = ctx.createLinearGradient(-38, 0, 38, 0);
  sheenG.addColorStop(0, 'rgba(255,255,255,0.46)');
  sheenG.addColorStop(0.16, 'rgba(255,255,255,0.06)');
  sheenG.addColorStop(0.82, 'rgba(15,23,42,0.06)');
  sheenG.addColorStop(0.95, 'rgba(255,255,255,0.34)');
  sheenG.addColorStop(1, 'rgba(255,255,255,0.12)');
  ctx.fillStyle = sheenG;
  ctx.fill();
  ctx.strokeStyle = amber
    ? 'rgba(251,191,36,0.48)'
    : (isDark ? 'rgba(226,232,240,0.44)' : 'rgba(71,85,105,0.32)');
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Soft curved shoulder highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.72)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-29, -8);
  ctx.lineTo(-29, 55);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.48)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-26, -24);
  ctx.quadraticCurveTo(-22, -36, -12, -45);
  ctx.stroke();

  // Subtle graduation ticks on right side
  ctx.strokeStyle = amber ? 'rgba(254,243,199,0.36)' : (isDark ? 'rgba(226,232,240,0.32)' : 'rgba(71,85,105,0.26)');
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let idx = 0; idx < _BOTTLE_TICKS.length; idx++) {
    const yy = _BOTTLE_TICKS[idx];
    ctx.moveTo(28, yy); ctx.lineTo(idx % 2 === 0 ? 35 : 33, yy);
  }
  ctx.stroke();

  // Realistic wrapped lab paper label (enlarged for crisp chemical formulas like CH₃COOH, C₂H₅OH)
  const lblG = ctx.createLinearGradient(-35, 0, 35, 0);
  lblG.addColorStop(0, '#ebe8df');
  lblG.addColorStop(0.2, '#fcfbf7');
  lblG.addColorStop(0.8, '#faf8f2');
  lblG.addColorStop(1, '#e6e2d8');
  ctx.fillStyle = lblG;
  ctx.strokeStyle = 'rgba(100,116,139,0.28)';
  ctx.lineWidth = 0.95;
  roundRect(ctx, -35, -15, 70, 62, 4.5, true, true);

  // Color-coded top stripe
  ctx.fillStyle = accent;
  roundRect(ctx, -35, -15, 70, 6.5, 2.5, true, false);

  ctx.textAlign = 'center';
  const maxLblW = 62;
  if (formula) {
    ctx.fillStyle = '#334155';
    const mainSz = labelMain.length > 13 ? 8.3 : (labelMain.length > 10 ? 9.1 : (labelMain.length > 8 ? 10.2 : 11.2));
    ctx.font = `800 ${mainSz}px ${FONT}`;
    ctx.fillText(labelMain, 0, 7, maxLblW);

    ctx.fillStyle = '#0f172a';
    const formSz = formula.length > 13 ? 8.8 : (formula.length > 10 ? 10.2 : (formula.length > 8 ? 11.2 : 12.8));
    ctx.font = `800 ${formSz}px ${FONT}`;
    ctx.fillText(formula, 0, 25, maxLblW);

    ctx.fillStyle = '#475569';
    const subSz = subNote.length > 14 ? 8.2 : (subNote.length > 11 ? 8.8 : 9.4);
    ctx.font = `700 ${subSz}px ${FONT}`;
    ctx.fillText(subNote, 0, 40, maxLblW);
  } else {
    ctx.fillStyle = '#0f172a';
    const mainSz = labelMain.length > 13 ? 9.2 : (labelMain.length > 10 ? 10.2 : (labelMain.length > 7 ? 11.5 : 12.8));
    ctx.font = `800 ${mainSz}px ${FONT}`;
    ctx.fillText(labelMain, 0, 17, maxLblW);

    ctx.fillStyle = '#475569';
    const subSz = subNote.length > 14 ? 8.2 : (subNote.length > 11 ? 8.8 : 9.4);
    ctx.font = `700 ${subSz}px ${FONT}`;
    ctx.fillText(subNote, 0, 34, maxLblW);
  }

  // Rolled neck ring & screw threads (visible when open)
  ctx.fillStyle = amber ? 'rgba(217,119,6,0.62)' : (isDark ? 'rgba(226,232,240,0.38)' : 'rgba(255,255,255,0.88)');
  ctx.strokeStyle = amber ? 'rgba(251,191,36,0.45)' : (isDark ? 'rgba(226,232,240,0.42)' : 'rgba(71,85,105,0.32)');
  ctx.lineWidth = 1.1;
  roundRect(ctx, -15, -79, 30, 5.5, 2.5, true, true);
  if (b.capOpen) {
    ctx.strokeStyle = 'rgba(148,163,184,0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-12, -71); ctx.lineTo(12, -71);
    ctx.moveTo(-12, -66); ctx.lineTo(12, -66);
    ctx.stroke();
  }

  // Attached GL45 polypropylene ribbed screw cap
  if (!b.capOpen) {
    const cg = ctx.createLinearGradient(-15, 0, 15, 0);
    cg.addColorStop(0, capColor1);
    cg.addColorStop(0.42, capColor2);
    cg.addColorStop(1, capColor3);
    ctx.fillStyle = cg;
    roundRect(ctx, -15, -94, 30, 19, 4.5, true, false);
    ctx.fillStyle = 'rgba(255,255,255,0.24)';
    roundRect(ctx, -13, -94, 26, 3.5, 2, true, false);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1;
    for (let rx = -10; rx <= 10; rx += 4) {
      ctx.beginPath(); ctx.moveTo(rx, -90); ctx.lineTo(rx, -77); ctx.stroke();
    }
  }

  // Flash flare if vapor ignited at neck
  if (b.flare > 0 && ParticleSprites.blueFlame) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, b.flare);
    const sz = 72 * b.flare;
    ctx.drawImage(ParticleSprites.blueFlame, -sz * 0.5, -88 - sz * 0.5, sz, sz);
    ctx.restore();
  }

  ctx.restore();
}

// =========================================================================
// 3. REDESIGNED GLAZED PORCELAIN EVAPORATING DISH (WITH POURING SPOUT)
// =========================================================================
function drawPorcelainDish(ctx, d, isDark) {
  ctx.save();
  ctx.translate(d.x, d.y);

  // Spilled ethanol puddle on bench around the porcelain dish when overflowing!
  if (d.spillMl > 0.02) {
    const rx = 68 + d.spillMl * 42;
    const ry = 13 + d.spillMl * 7;
    const spG = ctx.createRadialGradient(0, 30, 18, 0, 30, rx);
    if (d.burning) {
      spG.addColorStop(0, 'rgba(251, 146, 60, 0.72)');
      spG.addColorStop(0.65, 'rgba(239, 68, 68, 0.45)');
      spG.addColorStop(1, 'rgba(239, 68, 68, 0)');
    } else {
      spG.addColorStop(0, 'rgba(186, 230, 253, 0.76)');
      spG.addColorStop(0.7, 'rgba(125, 211, 252, 0.44)');
      spG.addColorStop(1, 'rgba(125, 211, 252, 0)');
    }
    ctx.fillStyle = spG;
    ctx.beginPath();
    ctx.ellipse(0, 30, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  drawContactShadow(ctx, 0, 31, 68, 12, false);

  // Subtle foot ring base
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.ellipse(0, 29, 32, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Glazed ceramic outer bowl with realistic specular falloff
  ctx.fillStyle = getCachedLinearGradient(ctx, 'dish_body', -66, 0, 66, 0, [
    [0, '#cfd8e3'],
    [0.22, '#f8fafc'],
    [0.45, '#ffffff'],
    [0.82, '#e2e8f0'],
    [1, '#bcc7d6']
  ]);
  ctx.beginPath();
  ctx.moveTo(-68, -14);
  ctx.bezierCurveTo(-62, 18, -42, 30, -28, 30);
  ctx.lineTo(28, 30);
  ctx.bezierCurveTo(42, 30, 62, 18, 66, -12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(100,116,139,0.34)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Inner glazed cavity with small pouring beak on left
  const innerG = ctx.createRadialGradient(8, -16, 4, 0, -10, 68);
  innerG.addColorStop(0, '#ffffff');
  innerG.addColorStop(0.55, '#e8eef5');
  innerG.addColorStop(1, '#c3cedc');
  ctx.fillStyle = innerG;
  ctx.beginPath();
  ctx.ellipse(0, -12, 65, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Small pouring spout lip on left rim
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(-64, -15);
  ctx.quadraticCurveTo(-74, -12, -64, -8);
  ctx.closePath();
  ctx.fill();

  // Thick glossy ceramic rim edge
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, -12, 65, 16, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Shimmering ethanol liquid pool
  if (d.ml > 0.02) {
    const ratio = Math.min(1, d.ml / 2.2);
    const rx = 24 + ratio * 31;
    const ry = 5 + ratio * 6.5;
    const poolG = ctx.createRadialGradient(-10, -10, 2, 0, -9, rx);
    poolG.addColorStop(0, 'rgba(224,242,254,0.82)');
    poolG.addColorStop(0.65, 'rgba(125,211,252,0.48)');
    poolG.addColorStop(1, 'rgba(56,189,248,0.28)');
    ctx.fillStyle = poolG;
    ctx.beginPath();
    ctx.ellipse(0, -9, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Specular reflection arc on liquid
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(-rx * 0.25, -10, rx * 0.42, ry * 0.35, 0, Math.PI * 1.1, Math.PI * 1.85);
    ctx.stroke();
  }

  // Calm layered flame base glow
  if (d.burning) {
    const fuelScale = Math.min(1, 0.38 + (d.ml / 0.45) * 0.62);
    const sprite = d.overburn ? ParticleSprites.dangerFlame : ParticleSprites.blueFlame;
    if (sprite) {
      const sz = (d.overburn ? 175 : 122) * fuelScale;
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.drawImage(sprite, -sz * 0.5, -24 - sz * 0.5, sz, sz);
      ctx.restore();
    }
  }

  // Overflowing streams dripping over the rim when dish is overfilled
  if (d.overflowing) {
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.85)';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-66, -10); ctx.quadraticCurveTo(-72, 12, -62, 30);
    ctx.moveTo(65, -9); ctx.quadraticCurveTo(70, 12, 60, 30);
    ctx.stroke();
  }

  // Clean pill readout below dish (always shows exact target mL when configured)
  if (d.targetMl > 0 || d.ml > 0.05) {
    if (d.spillMl > 0.05) {
      const totalShown = d.ml + d.spillMl;
      const lbl = d.targetMl > 0 ? `Tràn (${fmtMl(totalShown)} / ${fmtMl(d.targetMl)} mL)` : `Tràn (${fmtMl(totalShown)} mL)`;
      drawReadoutPill(ctx, 0, 50, lbl, 'danger', isDark, 134);
    } else if (d.burning) {
      drawReadoutPill(ctx, 0, 50, `Đang cháy (${fmtMl(d.ml)} mL)`, d.overburn ? 'danger' : 'hot', isDark, 128);
    } else if (d.targetMl > 0) {
      const t = d.targetMl;
      const overDanger = d.ml > 1.8;
      const inZone = d.ml >= t - 0.2 && d.ml <= t + 0.35;
      const slightlyHigh = d.ml > t + 0.35 && d.ml <= 1.8;
      const mode = overDanger ? 'danger' : (inZone ? 'success' : (slightlyHigh ? 'warn' : 'normal'));
      const suffix = overDanger ? ' · Quá mức!' : (inZone ? ' ✓' : '');
      const lbl = `${fmtMl(d.ml)} / ${fmtMl(t)} mL${suffix}`;
      drawReadoutPill(ctx, 0, 50, lbl, mode, isDark, 108);
    } else {
      const warn = d.ml > 1.8;
      drawReadoutPill(ctx, 0, 50, `${fmtMl(d.ml)} mL`, warn ? 'danger' : 'normal', isDark, 72);
    }
  }
  ctx.restore();
}

// =========================================================================
// 4. REDESIGNED REALISTIC UTILITY LIGHTER (TRANSLUCENT TANK + WIND GUARD)
// =========================================================================
function drawUtilityLighter(ctx, x, y, on, spark, sc = 1.0, angle = 0, scorched = 0, nowMs = 0) {
  ctx.save();
  if (Math.abs(angle) < 0.05 && y > 350) {
    drawContactShadow(ctx, x, y + 48 * sc, 20 * sc, 5.5 * sc, false);
  }
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  ctx.rotate(angle);

  // Translucent butane body
  ctx.fillStyle = scorched > 0.1
    ? getCachedLinearGradient(ctx, 'lighter_body_scorched', -13, 0, 13, 0, [
      [0, '#1e293b'], [0.5, '#475569'], [1, '#0f172a']
    ])
    : getCachedLinearGradient(ctx, 'lighter_body', -13, 0, 13, 0, [
      [0, '#0369a1'], [0.32, '#38bdf8'], [0.75, '#0284c7'], [1, '#0c4a6e']
    ]);
  roundRect(ctx, -13, -15, 26, 61, 6, true, false);

  // Visible butane fuel chamber & white central dip tube inside
  ctx.fillStyle = 'rgba(224,242,254,0.22)';
  roundRect(ctx, -9.5, 4, 19, 37, 3.5, true, false);
  ctx.fillStyle = 'rgba(255,255,255,0.42)';
  ctx.fillRect(-1.2, -10, 2.4, 51);
  // Fuel meniscus
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-9, 10); ctx.lineTo(9, 10); ctx.stroke();

  // Body vertical gloss
  ctx.fillStyle = 'rgba(255,255,255,0.30)';
  roundRect(ctx, -10, -12, 3.5, 54, 2, true, false);

  // Top collar (dark molded nylon)
  ctx.fillStyle = '#1e293b';
  roundRect(ctx, -13.5, -21, 27, 8, 2.5, true, false);

  // Contoured red ignition thumb lever on right
  ctx.fillStyle = getCachedLinearGradient(ctx, 'lighter_red', 3, -30, 14, -20, [
    [0, '#f87171'], [1, '#dc2626']
  ]);
  ctx.beginPath();
  ctx.moveTo(3, -29);
  ctx.lineTo(13, -27);
  ctx.quadraticCurveTo(15, -24, 13, -20);
  ctx.lineTo(3, -20);
  ctx.closePath();
  ctx.fill();

  // Brushed stainless wind guard hood on left
  ctx.fillStyle = getCachedLinearGradient(ctx, 'lighter_metal', -13, 0, 5, 0, [
    [0, '#94a3b8'], [0.4, '#f8fafc'], [0.85, '#cbd5e1'], [1, '#64748b']
  ]);
  ctx.strokeStyle = 'rgba(71,85,105,0.4)';
  ctx.lineWidth = 0.8;
  roundRect(ctx, -12.5, -42, 16.5, 22, 3.5, true, true);

  // Wind guard vent slots
  ctx.fillStyle = '#334155';
  roundRect(ctx, -9.5, -37, 3.5, 9, 1.5, true, false);
  roundRect(ctx, -4, -37, 3.5, 9, 1.5, true, false);

  // Serrated flint spark wheel
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.arc(5, -33, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  if (scorched > 0.05) {
    ctx.fillStyle = `rgba(15,23,42,${0.55 * scorched})`;
    roundRect(ctx, -14, -43, 29, 90, 6, true, false);
  }

  // Calm natural teardrop flame
  if (on) {
    const sway = Math.sin(nowMs * 0.012) * 1.8;
    const fx = -4.5;
    if (ParticleSprites.warmFlame) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.drawImage(ParticleSprites.warmFlame, fx - 26, -84, 52, 52);
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(249,115,22,0.92)';
    ctx.beginPath();
    ctx.moveTo(fx - 6, -43);
    ctx.bezierCurveTo(fx - 8, -58, fx + sway - 2, -72, fx + sway, -80);
    ctx.bezierCurveTo(fx + sway + 2, -72, fx + 8, -58, fx + 6, -43);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(fx - 3.2, -43);
    ctx.bezierCurveTo(fx - 4, -54, fx + sway * 0.5, -64, fx + sway * 0.55, -67);
    ctx.bezierCurveTo(fx + sway * 0.5 + 1, -64, fx + 4, -54, fx + 3.2, -43);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.ellipse(fx, -46, 3.2, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (spark > 0) {
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + spark * 6;
      ctx.beginPath();
      ctx.moveTo(0, -40);
      ctx.lineTo(Math.cos(a) * 13, -40 + Math.sin(a) * 13);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// =========================================================================
// 5. GLASS SPIRIT LAMP (ĐÈN CỒN THỦY TINH — BÀI 27 ĐUN CuO)
// =========================================================================
function drawSpiritLamp(ctx, lamp, isDark, nowMs = 0) {
  ctx.save();
  const lifted = Math.hypot(lamp.x - (lamp.hx ?? lamp.x), lamp.y - (lamp.hy ?? lamp.y)) > 12;
  if (!lifted) drawContactShadow(ctx, lamp.x, lamp.y + 42, 42, 10, false);
  ctx.translate(lamp.x, lamp.y);

  function lampBody() {
    ctx.beginPath();
    ctx.moveTo(-12, -26);
    ctx.lineTo(12, -26);
    ctx.lineTo(14, -18);
    ctx.bezierCurveTo(34, -12, 40, 12, 36, 32);
    ctx.quadraticCurveTo(34, 40, 22, 40);
    ctx.lineTo(-22, 40);
    ctx.quadraticCurveTo(-34, 40, -36, 32);
    ctx.bezierCurveTo(-40, 12, -34, -12, -14, -18);
    ctx.closePath();
  }

  ctx.save();
  lampBody();
  ctx.clip();
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.09)' : 'rgba(255,255,255,0.62)';
  ctx.fillRect(-44, -30, 88, 76);

  // Alcohol inside lamp
  ctx.fillStyle = getCachedLinearGradient(ctx, 'lamp_alc', 0, 0, 0, 42, [
    [0, 'rgba(186,230,253,0.52)'], [1, 'rgba(125,211,252,0.34)']
  ]);
  ctx.fillRect(-44, 2, 88, 42);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath(); ctx.ellipse(0, 2, 34, 3.2, 0, 0, Math.PI * 2); ctx.fill();

  // Cotton wick dipping inside alcohol
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.quadraticCurveTo(3, 8, -4, 34);
  ctx.stroke();
  ctx.restore();

  // Glass outline & highlights
  lampBody();
  ctx.fillStyle = getCachedLinearGradient(ctx, 'lamp_sheen', -38, 0, 38, 0, [
    [0, 'rgba(255,255,255,0.44)'],
    [0.25, 'rgba(255,255,255,0.05)'],
    [0.85, 'rgba(148,163,184,0.10)'],
    [1, 'rgba(255,255,255,0.35)']
  ]);
  ctx.fill();
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.46)' : 'rgba(71,85,105,0.34)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Brass wick collar
  ctx.fillStyle = getCachedLinearGradient(ctx, 'lamp_brass', -12, 0, 12, 0, [
    [0, '#b45309'], [0.45, '#fde68a'], [1, '#92400e']
  ]);
  roundRect(ctx, -12, -31, 24, 9, 3, true, false);

  // Wick tip protruding above collar
  ctx.fillStyle = lamp.on ? '#1e293b' : '#e2e8f0';
  roundRect(ctx, -2.5, -40, 5, 10, 2, true, false);

  // Spirit lamp flame (calm blue-gold heating flame)
  if (lamp.on) {
    const sway = Math.sin(nowMs * 0.011) * 2.2;
    if (ParticleSprites.warmFlame) {
      ctx.save();
      ctx.globalAlpha = 0.65;
      ctx.drawImage(ParticleSprites.warmFlame, -34, -98, 68, 68);
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(249,115,22,0.88)';
    ctx.beginPath();
    ctx.moveTo(-9, -40);
    ctx.bezierCurveTo(-11, -60, sway - 3, -78, sway, -88);
    ctx.bezierCurveTo(sway + 3, -78, 11, -60, 9, -40);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(-5, -40);
    ctx.bezierCurveTo(-6, -55, sway * 0.6, -68, sway * 0.6, -73);
    ctx.bezierCurveTo(sway * 0.6 + 1, -68, 6, -55, 5, -40);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(56,189,248,0.88)';
    ctx.beginPath();
    ctx.ellipse(0, -44, 4.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Label badge on glass lamp
  ctx.fillStyle = isDark ? 'rgba(15,23,42,0.75)' : 'rgba(255,255,255,0.86)';
  roundRect(ctx, -23, 8, 46, 17, 4, true, false);
  ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
  ctx.font = `700 8.5px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('ĐÈN CỒN', 0, 19.5);

  ctx.restore();
}

// =========================================================================
// 6. REDESIGNED NATURAL WOODEN SPLINT
// =========================================================================
function drawWoodenSplint(ctx, x, y, lit, len = 140, fuel = 1.0, burntOut = false, nowMs = 0) {
  ctx.save();
  ctx.translate(x, y);
  const half = len / 2;
  const burnedPx = Math.max(0, Math.min(len * 0.34, (1 - fuel) * len * 0.34));
  const leftEdge = -half + burnedPx;
  const curLen = Math.max(38, len - burnedPx);

  if (y > 390) {
    drawContactShadow(ctx, burnedPx * 0.5, 13, curLen * 0.42, 4.2, false);
  }

  const woodG = ctx.createLinearGradient(0, -3.5, 0, 3.5);
  woodG.addColorStop(0, '#ebd0a7');
  woodG.addColorStop(0.5, '#d4a66a');
  woodG.addColorStop(1, '#9c6c38');
  ctx.fillStyle = woodG;
  ctx.beginPath();
  ctx.moveTo(leftEdge, -2.5);
  ctx.lineTo(half, -3.5);
  ctx.quadraticCurveTo(half + 3, 0, half, 3.5);
  ctx.lineTo(leftEdge, 2.5);
  ctx.closePath();
  ctx.fill();

  // Fine wood fibers
  ctx.strokeStyle = 'rgba(120, 73, 38, 0.32)';
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(leftEdge + 10, -1); ctx.lineTo(half - 6, -1.2);
  ctx.moveTo(leftEdge + 18, 1.3); ctx.lineTo(half - 12, 1.2);
  ctx.stroke();

  if (lit || burntOut || fuel < 0.99) {
    const charLen = Math.min(curLen * 0.42, 10 + (1 - fuel) * 16);
    ctx.fillStyle = '#1e293b';
    roundRect(ctx, leftEdge - 0.5, -2.8, charLen, 5.6, 2, true, false);
  }

  if (lit && fuel > 0) {
    const fScale = Math.min(1, 0.42 + fuel * 1.15);
    const sway = Math.sin(nowMs * 0.013) * 1.8 * fScale;

    if (ParticleSprites.warmFlame) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.drawImage(ParticleSprites.warmFlame, leftEdge - 18, -28 * fScale, 36, 36);
      ctx.restore();
    }

    // Glowing red-orange ember core
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.arc(leftEdge + 2, 0, 3 * fScale, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(249, 115, 22, 0.92)';
    ctx.beginPath();
    ctx.moveTo(leftEdge - 4.5 * fScale, -1.5);
    ctx.bezierCurveTo(leftEdge - 5.5 * fScale, -12 * fScale, leftEdge + sway - 1, -24 * fScale, leftEdge + sway, -27 * fScale);
    ctx.bezierCurveTo(leftEdge + sway + 1, -24 * fScale, leftEdge + 5.5 * fScale, -12 * fScale, leftEdge + 4.5 * fScale, -1.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(leftEdge - 2.2 * fScale, -1.5);
    ctx.quadraticCurveTo(leftEdge + sway * 0.55, -16 * fScale, leftEdge + 2.2 * fScale, -1.5);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// =========================================================================
// 7. REDESIGNED SLENDER LABORATORY GLASS THERMOMETER (NO LOLLIPOP BALL!)
// =========================================================================
function drawLabThermometer(ctx, x, y, temp, isDark, cracked = false) {
  ctx.save();
  ctx.translate(x, y);
  if (y > 315) drawContactShadow(ctx, 0, 96, 13, 4.5, false);

  // Top glass hanging ring loop
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.52)' : 'rgba(71,85,105,0.42)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -96, 5.5, 0, Math.PI * 2);
  ctx.stroke();

  // Outer clear borosilicate stem
  const stemG = ctx.createLinearGradient(-8.5, 0, 8.5, 0);
  stemG.addColorStop(0, 'rgba(255,255,255,0.88)');
  stemG.addColorStop(0.35, 'rgba(248,250,252,0.72)');
  stemG.addColorStop(0.85, 'rgba(203,213,225,0.68)');
  stemG.addColorStop(1, 'rgba(255,255,255,0.78)');
  ctx.fillStyle = stemG;
  roundRect(ctx, -8.5, -91, 17, 158, 8, true, false);

  // Internal white enamel scale backing plate
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  roundRect(ctx, -5.5, -80, 11, 140, 2, true, false);

  // Outer stem stroke
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.5)' : 'rgba(71,85,105,0.38)';
  ctx.lineWidth = 1.25;
  roundRect(ctx, -8.5, -91, 17, 158, 8, false, true);

  // Fine graduation lines
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 0.85;
  for (let t = 0; t <= 100; t += 5) {
    const ty = 56 - (t / 100) * 128;
    const major = t % 20 === 0;
    const mid = t % 10 === 0;
    const len = major ? 5.2 : (mid ? 3.6 : 2.2);
    ctx.beginPath(); ctx.moveTo(1.8, ty); ctx.lineTo(1.8 + len, ty); ctx.stroke();
  }

  // Capillary channel
  ctx.fillStyle = 'rgba(148,163,184,0.28)';
  ctx.fillRect(-1.4, -76, 2.8, 138);

  if (!cracked) {
    const clamped = Math.max(0, Math.min(100, temp));
    const colH = 12 + (clamped / 100) * 128;
    ctx.fillStyle = '#dc2626';
    roundRect(ctx, -1.6, 68 - colH, 3.2, colH, 1.5, true, false);

    // Realistic elongated cylindrical-oval alcohol bulb (authentic lab thermometer!)
    const bulbG = ctx.createLinearGradient(-6, 66, 6, 90);
    bulbG.addColorStop(0, '#f87171');
    bulbG.addColorStop(0.45, '#dc2626');
    bulbG.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = bulbG;
    roundRect(ctx, -5.5, 65, 11, 25, 5.5, true, false);

    // Glass sheath highlight around bulb
    ctx.strokeStyle = 'rgba(255,255,255,0.68)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-3.2, 70); ctx.lineTo(-3.2, 84); ctx.stroke();
  } else {
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, 66); ctx.lineTo(-1, 74); ctx.lineTo(-5, 86);
    ctx.moveTo(6, 68); ctx.lineTo(1, 75); ctx.lineTo(5, 85);
    ctx.stroke();
  }

  // Vertical glass highlight along stem
  ctx.strokeStyle = 'rgba(255,255,255,0.72)';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(-5.8, -82); ctx.lineTo(-5.8, 56); ctx.stroke();

  // Crisp temperature badge
  const mode = cracked ? 'danger' : (temp >= 45 ? 'hot' : 'normal');
  drawReadoutPill(ctx, 0, -118, cracked ? 'VỠ!' : (Math.round(temp) + '°C'), mode, isDark);

  ctx.restore();
}

// =========================================================================
// 8. AMBER SODIUM JAR & METALLIC SODIUM CHUNK
// =========================================================================
function drawSodiumChunk(ctx, x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  const g = ctx.createLinearGradient(-r, -r, r, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.35, '#cbd5e1');
  g.addColorStop(0.75, '#94a3b8');
  g.addColorStop(1, '#475569');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-r * 0.88, -r * 0.25);
  ctx.lineTo(-r * 0.22, -r * 0.92);
  ctx.lineTo(r * 0.82, -r * 0.42);
  ctx.lineTo(r * 0.72, r * 0.62);
  ctx.lineTo(-r * 0.52, r * 0.82);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.72)';
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.restore();
}

function drawAmberSodiumJar(ctx, j) {
  ctx.save();
  ctx.translate(j.x, j.y);
  drawContactShadow(ctx, 0, 56, 40, 10, false);

  function jarShape() {
    ctx.beginPath();
    ctx.moveTo(-21, -54);
    ctx.lineTo(21, -54);
    ctx.lineTo(21, -44);
    ctx.quadraticCurveTo(34, -38, 34, -22);
    ctx.lineTo(34, 42);
    ctx.quadraticCurveTo(34, 52, 22, 52);
    ctx.lineTo(-22, 52);
    ctx.quadraticCurveTo(-34, 52, -34, 42);
    ctx.lineTo(-34, -22);
    ctx.quadraticCurveTo(-34, -38, -21, -44);
    ctx.closePath();
  }

  ctx.save();
  jarShape();
  ctx.clip();
  const amberG = ctx.createLinearGradient(-34, 0, 34, 0);
  amberG.addColorStop(0, 'rgba(120,53,15,0.92)');
  amberG.addColorStop(0.32, 'rgba(217,119,6,0.76)');
  amberG.addColorStop(0.75, 'rgba(180,83,9,0.82)');
  amberG.addColorStop(1, 'rgba(92,38,9,0.95)');
  ctx.fillStyle = amberG;
  ctx.fillRect(-38, -58, 76, 114);

  // Kerosene oil level + meniscus
  ctx.fillStyle = 'rgba(254,243,199,0.22)';
  ctx.fillRect(-34, -4, 68, 56);
  ctx.fillStyle = 'rgba(254,243,199,0.34)';
  ctx.beginPath(); ctx.ellipse(0, -4, 32, 3.5, 0, 0, Math.PI * 2); ctx.fill();

  // Sodium pieces resting at bottom
  [[-11, 37, 8.5], [10, 39, 7.5], [-1, 30, 7]].forEach(([cx, cy, r]) => drawSodiumChunk(ctx, cx, cy, r));
  ctx.restore();

  jarShape();
  ctx.strokeStyle = 'rgba(251,191,36,0.48)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Specular highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.38)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-25, -24); ctx.lineTo(-25, 38); ctx.stroke();

  // Cream lab label
  ctx.fillStyle = '#faf8f2';
  roundRect(ctx, -26, -24, 52, 34, 4, true, false);
  ctx.fillStyle = '#f59e0b';
  roundRect(ctx, -26, -24, 52, 5, 2, true, false);
  ctx.fillStyle = '#0f172a';
  ctx.font = `800 12px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('Na', 0, -6);
  ctx.fillStyle = '#b45309';
  ctx.font = `700 8.5px ${FONT}`;
  ctx.fillText('DẦU HỎA', 0, 5);

  if (j.flare > 0 && ParticleSprites.dangerFlame) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, j.flare);
    const sz = 105 * j.flare;
    ctx.drawImage(ParticleSprites.dangerFlame, -sz * 0.5, -62 - sz * 0.5, sz, sz);
    ctx.restore();
  }
  ctx.restore();

  // Knurled Bakelite screw lid
  ctx.save();
  ctx.translate(j.lidX, j.lidY);
  if (j.lidOpen) drawContactShadow(ctx, 0, 11, 24, 5.5, false);
  const lidG = ctx.createLinearGradient(-25, 0, 25, 0);
  lidG.addColorStop(0, '#0f172a');
  lidG.addColorStop(0.42, '#475569');
  lidG.addColorStop(1, '#020617');
  ctx.fillStyle = lidG;
  roundRect(ctx, -25, -9, 50, 17, 4, true, false);
  ctx.strokeStyle = 'rgba(255,255,255,0.20)';
  ctx.lineWidth = 1;
  for (let rx = -19; rx <= 19; rx += 5) {
    ctx.beginPath(); ctx.moveTo(rx, -6); ctx.lineTo(rx, 5); ctx.stroke();
  }
  ctx.restore();
}

// =========================================================================
// 9. DIMENSIONAL TEST TUBE IN WOODEN RACK + FLEXIBLE CHEMICAL CONTENT
// =========================================================================
function drawTestTubeContents(ctx, tu, isDark) {
  ctx.save();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-18.5, -96);
  ctx.lineTo(18.5, -96);
  ctx.lineTo(18.5, 74);
  ctx.arc(0, 74, 18.5, 0, Math.PI);
  ctx.closePath();
  ctx.clip();

  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.08)' : 'rgba(255,255,255,0.52)';
  ctx.fillRect(-21, -98, 42, 198);

  // Liquid column with customizable color (clear, copper-blue, pink, cloudy, etc.)
  if (tu.ml > 0.04) {
    const liqH = Math.min(176, tu.ml * (tu.pxPerMl || 28));
    const topY = 86 - liqH;
    const cTop = tu.liquidTop || 'rgba(186,230,253,0.58)';
    const cBot = tu.liquidBot || 'rgba(125,211,252,0.36)';
    const lg = ctx.createLinearGradient(0, topY, 0, 96);
    lg.addColorStop(0, cTop);
    lg.addColorStop(1, cBot);
    ctx.fillStyle = lg;
    ctx.fillRect(-20, topY, 40, liqH + 16);

    // Cloudy precipitate suspension (brown Ag₂O in Bài 29, or white CaCO₃ when tu.cloudColor === 'white')
    if (tu.cloudiness > 0.01) {
      const isWhiteCloud = tu.cloudColor === 'white';
      ctx.fillStyle = isWhiteCloud
        ? `rgba(248, 250, 252, ${Math.min(0.86, tu.cloudiness * 0.84)})`
        : `rgba(120, 108, 96, ${Math.min(0.75, tu.cloudiness * 0.72)})`;
      ctx.fillRect(-20, topY + 2, 40, liqH + 14);
      // Fine precipitate specks
      ctx.fillStyle = isWhiteCloud
        ? `rgba(226, 232, 240, ${Math.min(0.8, tu.cloudiness * 0.75)})`
        : `rgba(90, 78, 66, ${Math.min(0.65, tu.cloudiness * 0.55)})`;
      ctx.beginPath();
      for (let i = 0; i < 14; i++) {
        const px = ((i * 19) % 30) - 15;
        const maxSpan = Math.max(4, Math.min(liqH - 6, 84 - topY));
        const py = Math.min(88, topY + 4 + ((i * 23) % maxSpan));
        ctx.moveTo(px + 1.5, py);
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    // Curved meniscus highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, topY, 18, 3.0, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Solid reactants inside tube (Na / Mg / CuO powder / CaCO3 chips)
  if (tu.solid && tu.solid.amount > 0.02) {
    const s = tu.solid;
    if (s.kind === 'na') {
      drawSodiumChunk(ctx, 0, s.y - tu.y, 8.5 * s.amount);
    } else if (s.kind === 'mg') {
      // Silvery magnesium ribbon strip
      ctx.save();
      ctx.translate(0, s.y - tu.y);
      ctx.rotate(-0.35);
      const mgG = ctx.createLinearGradient(-12, 0, 12, 0);
      mgG.addColorStop(0, '#94a3b8'); mgG.addColorStop(0.5, '#f8fafc'); mgG.addColorStop(1, '#64748b');
      ctx.fillStyle = mgG;
      const w = 22 * Math.max(0.25, s.amount);
      roundRect(ctx, -w * 0.5, -3 * s.amount, w, 6 * s.amount, 1.5, true, false);
      ctx.restore();
    } else if (s.kind === 'cuo') {
      // Matte black CuO powder mound at bottom of tube
      const h = 15 * s.amount;
      ctx.fillStyle = '#18181b';
      ctx.beginPath();
      ctx.moveTo(-16, 86);
      ctx.quadraticCurveTo(0, 86 - h * 1.4, 16, 86);
      ctx.arc(0, 74, 18, 0.25, Math.PI - 0.25);
      ctx.closePath();
      ctx.fill();
    } else if (s.kind === 'caco3') {
      // White chalky limestone chips
      const sc = Math.max(0.25, s.amount);
      ctx.fillStyle = '#f1f5f9';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < _CACO3_CHIPS.length; i++) {
        const [ox, oy, r] = _CACO3_CHIPS[i];
        ctx.beginPath();
        ctx.moveTo(ox - r * sc, oy);
        ctx.lineTo(ox - r * 0.3 * sc, oy - r * 0.9 * sc);
        ctx.lineTo(ox + r * 0.85 * sc, oy - r * 0.2 * sc);
        ctx.lineTo(ox + r * 0.4 * sc, oy + r * 0.7 * sc);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    }
  }

    // Silver Mirror metallic Ag coating (Bài 29!)
  if (tu.silverMirror > 0.01) {
    const sm = Math.min(1, tu.silverMirror);
    const mirrorH = Math.min(120, Math.max(66, (tu.ml || 2.5) * (tu.pxPerMl || 28) + 14));
    const mTop = 90 - mirrorH;
    const mg = ctx.createLinearGradient(-19, mTop, 19, mTop);
    mg.addColorStop(0, `rgba(148,163,184,${0.92 * sm})`);
    mg.addColorStop(0.22, `rgba(248,250,252,${0.98 * sm})`);
    mg.addColorStop(0.45, `rgba(203,213,225,${0.86 * sm})`);
    mg.addColorStop(0.68, `rgba(255,255,255,${0.96 * sm})`);
    mg.addColorStop(0.86, `rgba(100,116,139,${0.90 * sm})`);
    mg.addColorStop(1, `rgba(226,232,240,${0.95 * sm})`);
    ctx.fillStyle = mg;
    ctx.fillRect(-19, mTop, 38, mirrorH + 10);

    // Animated glistening light streak across silver mirror
    const glintY = mTop + ((Math.sin(performance.now() * 0.002) * 0.5 + 0.5) * (mirrorH - 22));
    ctx.fillStyle = `rgba(255,255,255,${0.45 * sm})`;
    ctx.fillRect(-18, glintY, 36, 9);
  }

  // Separated Ethyl Acetate Ester Layer floating on top (Bài 27 - Phép thử 6!)
  if (tu.esterLayer > 0.01 && tu.ml > 0.4) {
    const el = Math.min(1, tu.esterLayer);
    const liqH = Math.min(176, tu.ml * (tu.pxPerMl || 28));
    const topY = 86 - liqH;
    const layerH = Math.max(10, 22 * el);
    const eg = ctx.createLinearGradient(0, topY, 0, topY + layerH);
    eg.addColorStop(0, `rgba(254, 240, 138, ${0.84 * el})`);
    eg.addColorStop(1, `rgba(245, 158, 11, ${0.58 * el})`);
    ctx.fillStyle = eg;
    ctx.fillRect(-19, topY, 38, layerH);

    // Crisp phase-separation meniscus line between upper ester & lower aqueous layer
    ctx.strokeStyle = `rgba(217, 119, 6, ${0.85 * el})`;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-18, topY + layerH);
    ctx.lineTo(18, topY + layerH);
    ctx.stroke();
  }

  ctx.restore();

  // Overflow stream if overflowing
  if (tu.overflowing) {
    ctx.strokeStyle = 'rgba(186,230,253,0.85)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-19.5, -96); ctx.lineTo(-19.5, 72);
    ctx.moveTo(19.5, -96); ctx.lineTo(19.5, 72);
    ctx.stroke();
  }

  // Outer borosilicate tube outline & rolled flared rim
  ctx.beginPath();
  ctx.moveTo(-18.5, -96);
  ctx.lineTo(18.5, -96);
  ctx.lineTo(18.5, 74);
  ctx.arc(0, 74, 18.5, 0, Math.PI);
  ctx.closePath();
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.55)' : 'rgba(71,85,105,0.40)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Rolled flared rim lip
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(255,255,255,0.92)';
  roundRect(ctx, -21.5, -100, 43, 5.5, 2.7, true, true);

  // Clean vertical specular highlight along glass tube
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12.5, -86); ctx.lineTo(-12.5, 65); ctx.stroke();

  // Fine calibration ticks
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.34)' : 'rgba(71,85,105,0.28)';
  ctx.lineWidth = 0.9;
  const pxPerMl = tu.pxPerMl || 28;
  for (let m = 1; m <= 5; m++) {
    const my = 84 - m * pxPerMl;
    if (my < -90) break;
    ctx.beginPath(); ctx.moveTo(9, my); ctx.lineTo(15, my); ctx.stroke();
  }

  // Exact target volume dashed fill-line & label on tube wall
  if (tu.targetMl > 0) {
    const ty = Math.max(-88, 86 - tu.targetMl * pxPerMl);
    const reached = tu.ml >= tu.targetMl - 0.22 && tu.ml <= tu.targetMl + 0.45;
    const over = tu.ml > tu.targetMl + 0.45;
    const lineCol = over ? '#f59e0b' : (reached ? '#10b981' : '#0284c7');
    ctx.save();
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(-18, ty);
    ctx.lineTo(22, ty);
    ctx.stroke();
    ctx.setLineDash([]);

    const tagTxt = tu.targetTag || `${Number(tu.targetMl.toFixed(1))} mL`;
    ctx.font = `800 9.5px ${FONT}`;
    const tw = measureTextWidth(ctx, tagTxt) + 10;
    ctx.fillStyle = reached ? 'rgba(5,150,105,0.92)' : (over ? 'rgba(217,119,6,0.92)' : 'rgba(3,105,161,0.94)');
    roundRect(ctx, 23, ty - 8, tw, 16, 5, true, false);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(tagTxt, 23 + tw * 0.5, ty + 3.2);
    ctx.restore();
  }

  // Optional tube identification collar tag (e.g. "Ống 1", "Ống 2" in Bài 29 TN2)
  if (tu.tagText) {
    ctx.save();
    ctx.fillStyle = tu.tagColor || '#0369a1';
    roundRect(ctx, -19, -78, 38, 15, 4, true, false);
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 8.5px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(tu.tagText, 0, -67.5, 34);
    ctx.restore();
  }
  ctx.restore();
}

function drawTestTubeInRack(ctx, tu, isDark, showVolume = true) {
  ctx.save();
  ctx.translate(tu.x, tu.y);
  drawContactShadow(ctx, 0, 118, 72, 12, false);

  // Spill puddle on bench if overflowed
  if (tu.spillAmount > 0.02) {
    const rx = 32 + tu.spillAmount * 48;
    const ry = 6 + tu.spillAmount * 8;
    ctx.fillStyle = 'rgba(186,230,253,0.48)';
    ctx.beginPath(); ctx.ellipse(0, 116, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  }

  // Back wooden rack frame (natural warm oak gradient)
  ctx.fillStyle = getCachedLinearGradient(ctx, 'rack_oak_back', -60, 0, 60, 0, [
    [0, '#8b5e34'], [0.5, '#b07d4b'], [1, '#7a502a']
  ]);
  roundRect(ctx, -56, -15, 112, 11, 3.5, true, false);
  // Side wooden dowel pillars
  roundRect(ctx, -50, -6, 11, 112, 2.5, true, false);
  roundRect(ctx, 39, -6, 11, 112, 2.5, true, false);
  // Solid chamfered rack base
  ctx.fillStyle = getCachedLinearGradient(ctx, 'rack_base', 0, 102, 0, 118, [
    [0, '#c6925e'], [1, '#85572e']
  ]);
  roundRect(ctx, -62, 102, 124, 15, 4.5, true, false);

  // Recessed socket shadow on rack base
  ctx.fillStyle = 'rgba(69,39,14,0.38)';
  ctx.beginPath(); ctx.ellipse(0, 104, 17, 3.5, 0, 0, Math.PI * 2); ctx.fill();

  // Draw the borosilicate test tube in middle z-layer
  drawTestTubeContents(ctx, tu, isDark);

  // Front rail of wooden rack overlapping test tube
  ctx.fillStyle = getCachedLinearGradient(ctx, 'rack_oak_front', -56, 0, 56, 0, [
    [0, '#be8b58'], [0.5, '#d8aa79'], [1, '#9e6d3d']
  ]);
  roundRect(ctx, -56, -8, 112, 10, 3.5, true, false);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-53, -7); ctx.lineTo(53, -7); ctx.stroke();

  // H2 Pop flash badge
  if (tu.popFlash > 0 && ParticleSprites.blueFlame) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, tu.popFlash);
    const sz = 92 * tu.popFlash;
    ctx.drawImage(ParticleSprites.blueFlame, -sz * 0.5, -104 - sz * 0.5, sz, sz);
    ctx.fillStyle = isDark ? '#e0f2fe' : '#0369a1';
    ctx.font = `800 17px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText('PỐP!', 0, -124);
    ctx.restore();
  }

  // Temperature readout if heated
  if (tu.temp > 30) {
    drawReadoutPill(ctx, 56, 56, Math.round(tu.temp) + '°C', tu.temp >= 62 ? 'hot' : 'normal', isDark, 56);
  }

  // Volume readout pill (supports exact target progress X.X / Y.Y mL or custom step readout)
  if (showVolume) {
    if (tu.volumeLabel) {
      drawReadoutPill(ctx, 0, 136, tu.volumeLabel, tu.volumeMode || 'normal', isDark, 108);
    } else if (tu.ml >= 6.2) {
      drawReadoutPill(ctx, 0, 136, 'Tràn (>6 mL)', 'danger', isDark, 102);
    } else if (tu.targetMl > 0) {
      const t = tu.targetMl;
      const inZone = tu.ml >= t - 0.25 && tu.ml <= t + 0.45;
      const over = tu.ml > t + 0.45;
      const mode = inZone ? 'success' : (over ? 'warn' : 'normal');
      const lbl = `${fmtMl(Math.min(6, tu.ml))} / ${fmtMl(t)} mL${inZone ? ' ✓' : ''}`;
      drawReadoutPill(ctx, 0, 136, lbl, mode, isDark, 106);
    } else if (tu.ml > 0.08) {
      drawReadoutPill(ctx, 0, 136, fmtMl(Math.min(6, tu.ml)) + ' mL', 'normal', isDark, 74);
    }
  }
  ctx.restore();
}

// =========================================================================
// 10. GLASS PASTEUR PIPETTE / DROPPER (ỐNG HÚT NHỎ GIỌT)
// =========================================================================
function drawPipette(ctx, p, isDark) {
  ctx.save();
  const lifted = Math.hypot(p.x - (p.hx ?? p.x), p.y - (p.hy ?? p.y)) > 10;
  if (!lifted) drawContactShadow(ctx, p.x, p.y + 72, 14, 4.5, false);
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle || 0);

  // Compressible terracotta/amber rubber squeeze bulb at top
  const sq = p.squeezing ? 0.86 : 1.0;
  const bulbG = ctx.createLinearGradient(-11 * sq, -74, 11 * sq, -42);
  bulbG.addColorStop(0, '#fb923c');
  bulbG.addColorStop(0.45, '#ea580c');
  bulbG.addColorStop(1, '#9a3412');
  ctx.fillStyle = bulbG;
  ctx.beginPath();
  ctx.moveTo(-7, -42);
  ctx.bezierCurveTo(-12 * sq, -50, -12 * sq, -74, 0, -76);
  ctx.bezierCurveTo(12 * sq, -74, 12 * sq, -50, 7, -42);
  ctx.closePath();
  ctx.fill();

  // Rubber rim flange
  ctx.fillStyle = '#c2410c';
  roundRect(ctx, -8.5, -45, 17, 5, 2.5, true, false);

  // Glass tapered barrel path
  function barrelPath() {
    ctx.beginPath();
    ctx.moveTo(-5.5, -40);
    ctx.lineTo(5.5, -40);
    ctx.lineTo(5.5, 36);
    ctx.lineTo(1.8, 68);
    ctx.lineTo(-1.8, 68);
    ctx.lineTo(-5.5, 36);
    ctx.closePath();
  }

  ctx.save();
  barrelPath();
  ctx.clip();
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.12)' : 'rgba(255,255,255,0.68)';
  ctx.fillRect(-8, -42, 16, 114);

  // Drawn liquid inside pipette!
  if (p.fill > 0.02) {
    const fh = 64 * Math.min(1, p.fill);
    ctx.fillStyle = p.liquidColor || 'rgba(125,211,252,0.72)';
    ctx.fillRect(-7, 68 - fh, 14, fh + 2);
  }
  ctx.restore();

  barrelPath();
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.58)' : 'rgba(71,85,105,0.44)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Specular highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.78)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-3, -34); ctx.lineTo(-3, 34); ctx.stroke();

  // Tiny hanging droplet at tip when filled
  if (p.fill > 0.08) {
    ctx.fillStyle = p.liquidColor || 'rgba(125,211,252,0.9)';
    ctx.beginPath();
    ctx.arc(0, 71, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// =========================================================================
// 11. WATCH GLASS + PURPLE LITMUS PAPER (ĐĨA ĐỒNG HỒ & GIẤY QUỲ TÍM — BÀI 27)
// =========================================================================
function drawWatchGlassLitmus(ctx, w, isDark) {
  ctx.save();
  ctx.translate(w.x, w.y);
  drawContactShadow(ctx, 0, 22, 82, 11, false);

  // Concave borosilicate watch glass dish
  const glassG = ctx.createRadialGradient(-18, -6, 6, 0, 4, 86);
  glassG.addColorStop(0, isDark ? 'rgba(226,232,240,0.22)' : 'rgba(255,255,255,0.85)');
  glassG.addColorStop(0.7, isDark ? 'rgba(148,163,184,0.14)' : 'rgba(226,232,240,0.52)');
  glassG.addColorStop(1, isDark ? 'rgba(226,232,240,0.34)' : 'rgba(148,163,184,0.38)');
  ctx.fillStyle = glassG;
  ctx.beginPath();
  ctx.ellipse(0, 6, 84, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(100,116,139,0.34)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Purple litmus paper strip resting inside watch glass
  ctx.save();
  ctx.rotate(-0.08);
  ctx.fillStyle = 'rgba(15,23,42,0.12)';
  roundRect(ctx, -56, -7, 112, 22, 3, true, false);

  const paperG = ctx.createLinearGradient(-56, -9, 56, 13);
  paperG.addColorStop(0, '#a78bfa');
  paperG.addColorStop(0.5, '#9370db');
  paperG.addColorStop(1, '#8b5cf6');
  ctx.fillStyle = paperG;
  roundRect(ctx, -56, -10, 112, 21, 2.5, true, false);

  // Radial wet crimson-red acid stain spreading across litmus strip!
  if (w.redness > 0.01) {
    ctx.save();
    roundRectPath(ctx, -56, -10, 112, 21, 2.5);
    ctx.clip();
    const r = 10 + Math.min(1, w.redness) * 56;
    const stainG = ctx.createRadialGradient(0, 0, 2, 0, 0, r);
    stainG.addColorStop(0, `rgba(225, 29, 72, ${Math.min(0.96, 0.4 + w.redness * 0.6)})`);
    stainG.addColorStop(0.68, `rgba(244, 63, 94, ${Math.min(0.88, w.redness * 0.85)})`);
    stainG.addColorStop(1, 'rgba(244, 63, 94, 0)');
    ctx.fillStyle = stainG;
    ctx.fillRect(-58, -14, 116, 28);
    ctx.restore();
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 0.8;
  roundRect(ctx, -56, -10, 112, 21, 2.5, false, true);
  ctx.restore();

  // Specular rim arc on front of watch glass
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 6, 80, 21, 0, 0.25, Math.PI - 0.25);
  ctx.stroke();

  if (w.redness > 0.35) {
    drawReadoutPill(ctx, 0, 48, 'Quỳ tím → Đỏ (Acid)', 'danger', isDark, 148);
  } else {
    drawReadoutPill(ctx, 0, 48, 'Giấy quỳ tím', 'normal', isDark, 108);
  }
  ctx.restore();
}

// =========================================================================
// 12. REAGENT SOLID DISH (Mg RIBBON / CuO BLACK POWDER / CaCO3 LIMESTONE)
// =========================================================================
function drawSolidDish(ctx, dish, isDark) {
  ctx.save();
  ctx.translate(dish.x, dish.y);
  drawContactShadow(ctx, 0, 22, 54, 9, false);

  // Petri dish bottom
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.14)' : 'rgba(255,255,255,0.75)';
  ctx.beginPath(); ctx.ellipse(0, 10, 52, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.42)' : 'rgba(100,116,139,0.35)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Rim wall
  ctx.beginPath();
  ctx.ellipse(0, 4, 52, 15, 0, 0, Math.PI * 2);
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.55)' : 'rgba(148,163,184,0.48)';
  ctx.stroke();

  if (dish.kind === 'mg') {
    // Shiny magnesium metal strips
    [[-16, 6, -0.25], [8, 8, 0.22], [-4, 12, 0.06]].forEach(([ox, oy, ang]) => {
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(ang);
      const g = ctx.createLinearGradient(-14, 0, 14, 0);
      g.addColorStop(0, '#94a3b8'); g.addColorStop(0.5, '#f8fafc'); g.addColorStop(1, '#64748b');
      ctx.fillStyle = g;
      roundRect(ctx, -14, -2.8, 28, 5.6, 1.5, true, false);
      ctx.restore();
    });
  } else if (dish.kind === 'cuo') {
    // Matte charcoal-black CuO powder pile
    const cg = ctx.createRadialGradient(-4, 4, 2, 0, 8, 32);
    cg.addColorStop(0, '#3f3f46'); cg.addColorStop(0.6, '#18181b'); cg.addColorStop(1, '#09090b');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(0, 9, 31, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-26, 9); ctx.quadraticCurveTo(0, -10, 26, 9); ctx.closePath();
    ctx.fill();
  } else if (dish.kind === 'caco3') {
    // White irregular limestone marble chips
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    [[-14, 8, 7], [12, 9, 6.5], [-2, 11, 7.5], [2, 3, 5.8]].forEach(([ox, oy, r]) => {
      ctx.beginPath();
      ctx.moveTo(ox - r, oy); ctx.lineTo(ox - r * 0.3, oy - r * 0.85);
      ctx.lineTo(ox + r * 0.9, oy - r * 0.2); ctx.lineTo(ox + r * 0.4, oy + r * 0.7);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });
  }

  drawReadoutPill(ctx, 0, 42, dish.label, 'normal', isDark, 108);
  ctx.restore();
}

// =========================================================================
// 13. STAINLESS FORCEPS (PANH KẸP) & GLASS SPATULA (THÌA THỦY TINH)
// =========================================================================
function drawStainlessForceps(ctx, x, y, holdingKind = null) {
  ctx.save();
  ctx.translate(x, y);
  if (y > 395) drawContactShadow(ctx, 0, 15, 48, 4.5, false);

  const spread = holdingKind ? 4.5 : 1.5;
  const steelG = ctx.createLinearGradient(-56, -10, 56, 10);
  steelG.addColorStop(0, '#64748b');
  steelG.addColorStop(0.35, '#e2e8f0');
  steelG.addColorStop(0.6, '#ffffff');
  steelG.addColorStop(1, '#475569');
  ctx.fillStyle = steelG;
  ctx.strokeStyle = 'rgba(51,65,85,0.45)';
  ctx.lineWidth = 0.9;

  // Upper tapered arm
  ctx.beginPath();
  ctx.moveTo(56, -1);
  ctx.quadraticCurveTo(10, -13, -52, -spread - 1);
  ctx.lineTo(-52, -spread + 1.5);
  ctx.quadraticCurveTo(10, -8, 56, 1.5);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Lower tapered arm
  ctx.beginPath();
  ctx.moveTo(56, 1.5);
  ctx.quadraticCurveTo(10, 8, -52, spread - 1.5);
  ctx.lineTo(-52, spread + 1);
  ctx.quadraticCurveTo(10, 13, 56, 3.5);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Knurled grip serrations
  ctx.strokeStyle = 'rgba(71,85,105,0.45)';
  ctx.lineWidth = 1;
  for (let gx = 4; gx <= 24; gx += 4) {
    ctx.beginPath(); ctx.moveTo(gx, -8.5); ctx.lineTo(gx, -5.5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx, 6.5); ctx.lineTo(gx, 9.5); ctx.stroke();
  }

  if (holdingKind === 'na') {
    drawSodiumChunk(ctx, -53, 0, 7.5);
  } else if (holdingKind === 'mg') {
    ctx.fillStyle = '#e2e8f0';
    ctx.strokeStyle = '#64748b';
    roundRect(ctx, -62, -3, 18, 6, 1.5, true, true);
  } else if (holdingKind === 'caco3') {
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(-59, 0); ctx.lineTo(-54, -6); ctx.lineTo(-47, -2); ctx.lineTo(-50, 5);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

function drawGlassSpatula(ctx, x, y, hasCuO, isDark, powderColor = '#18181b') {
  ctx.save();
  ctx.translate(x, y);
  if (y > 395) drawContactShadow(ctx, 0, 14, 52, 4.5, false);

  // Sleek translucent glass handle
  const g = ctx.createLinearGradient(0, -4, 0, 4);
  g.addColorStop(0, isDark ? 'rgba(241,245,249,0.58)' : 'rgba(255,255,255,0.92)');
  g.addColorStop(0.5, isDark ? 'rgba(148,163,184,0.34)' : 'rgba(226,232,240,0.72)');
  g.addColorStop(1, isDark ? 'rgba(100,116,139,0.45)' : 'rgba(148,163,184,0.52)');
  ctx.fillStyle = g;
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.55)' : 'rgba(100,116,139,0.42)';
  ctx.lineWidth = 1.1;

  // Handle rod
  roundRect(ctx, -36, -3, 94, 6, 3, true, true);
  // Spoon bowl on left
  ctx.beginPath();
  ctx.ellipse(-48, 0, 15, 6.5, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();

  if (hasCuO) {
    ctx.fillStyle = typeof hasCuO === 'string' ? hasCuO : powderColor;
    ctx.beginPath();
    ctx.ellipse(-48, -1.5, 11, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// =========================================================================
// 14. HOT WATER BATH BEAKER (100 mL — BÀI 29 TRÁNG BẠC, BACK & FRONT LAYERS)
// =========================================================================
function drawHotWaterBeakerBack(ctx, bk, isDark) {
  ctx.save();
  ctx.translate(bk.x, bk.y);
  drawContactShadow(ctx, 0, 74, 70, 12, false);

  // Back glass wall
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.08)' : 'rgba(255,255,255,0.48)';
  roundRect(ctx, -62, -62, 124, 134, 10, true, false);

  // Warm water fill
  const wg = ctx.createLinearGradient(0, -32, 0, 72);
  wg.addColorStop(0, 'rgba(186,230,253,0.45)');
  wg.addColorStop(1, 'rgba(56,189,248,0.28)');
  ctx.fillStyle = wg;
  roundRect(ctx, -60, -28, 120, 98, 8, true, false);

  // Water back ellipse surface
  ctx.fillStyle = 'rgba(224,242,254,0.42)';
  ctx.beginPath(); ctx.ellipse(0, -28, 59, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawHotWaterBeakerFront(ctx, bk, isDark) {
  ctx.save();
  ctx.translate(bk.x, bk.y);

  // Translucent front water tint so submerged test tube looks genuinely immersed!
  ctx.fillStyle = 'rgba(186,230,253,0.18)';
  roundRect(ctx, -60, -28, 120, 98, 8, true, false);

  // Front water meniscus line
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(0, -28, 59, 8, 0, 0.05, Math.PI - 0.05);
  ctx.stroke();

  // Beaker contour with subtle pouring spout on left
  ctx.beginPath();
  ctx.moveTo(-69, -64);
  ctx.lineTo(-62, -55);
  ctx.lineTo(-62, 62);
  ctx.quadraticCurveTo(-62, 72, -50, 72);
  ctx.lineTo(50, 72);
  ctx.quadraticCurveTo(62, 72, 62, 62);
  ctx.lineTo(62, -62);
  ctx.lineTo(65, -64);
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.58)' : 'rgba(71,85,105,0.42)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Top rim
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.48)' : 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(0, -62, 62, 8, 0, 0, Math.PI * 2); ctx.stroke();

  // Glass side highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.68)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-52, -48); ctx.lineTo(-52, 56); ctx.stroke();

  // Scientific mL graduation markings (20, 40, 60, 80, 100 mL)
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.44)' : 'rgba(51,65,85,0.36)';
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.58)' : 'rgba(51,65,85,0.55)';
  ctx.font = `700 8.5px ${FONT}`;
  ctx.textAlign = 'right';
  ctx.lineWidth = 1;
  [20, 40, 60, 80, 100].forEach((ml, i) => {
    const gy = 54 - i * 22;
    ctx.beginPath(); ctx.moveTo(42, gy); ctx.lineTo(56, gy); ctx.stroke();
    if (ml % 40 === 0 || ml === 100) ctx.fillText(ml + '', 39, gy + 3);
  });

  // Temperature pill badge
  drawReadoutPill(ctx, 0, 96, 'Nước nóng ' + bk.temp + '°C', 'hot', isDark, 128);
  ctx.restore();
}

// =========================================================================
// 15. SHARED READOUT PILL, PARTICLE RENDERER & GUIDANCE OVERLAY
// =========================================================================
function drawReadoutPill(ctx, x, y, text, mode = 'normal', isDark = false, minW = 72) {
  ctx.save();
  ctx.font = `700 12.5px ${FONT}`;
  const w = Math.max(minW, measureTextWidth(ctx, text) + 24);
  const h = 25;
  let bg = isDark ? 'rgba(15,23,42,0.88)' : 'rgba(255,255,255,0.94)';
  let fg = isDark ? '#f8fafc' : '#0f172a';
  let brd = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(148,163,184,0.38)';
  if (mode === 'danger') { bg = 'rgba(225,29,72,0.92)'; fg = '#ffffff'; brd = 'rgba(255,255,255,0.32)'; }
  else if (mode === 'hot') { bg = 'rgba(234,88,12,0.92)'; fg = '#ffffff'; brd = 'rgba(255,255,255,0.32)'; }
  else if (mode === 'warn') { bg = 'rgba(217,119,6,0.92)'; fg = '#ffffff'; brd = 'rgba(255,255,255,0.32)'; }
  else if (mode === 'success' || mode === 'ok') { bg = 'rgba(5,150,105,0.92)'; fg = '#ffffff'; brd = 'rgba(255,255,255,0.32)'; }

  ctx.fillStyle = bg;
  ctx.strokeStyle = brd;
  ctx.lineWidth = 1;
  roundRect(ctx, x - w * 0.5, y - h * 0.5, w, h, 12.5, true, true);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y + 4.3);
  ctx.restore();
}

// High-speed sprite-based particle renderer (ZERO per-particle gradients!)
function drawParticlesFast(ctx, particles) {
  if (!particles.length) return;
  ctx.save();
  for (let i = 0; i < particles.length; i++) {
    const pt = particles[i];
    if (!(pt.size > 0)) continue;
    const alpha = Math.max(0, Math.min(1, pt.life));
    if (alpha <= 0.01) continue;
    ctx.globalAlpha = alpha;

    if (pt.type === 'blueFlame' || pt.type === 'dangerFlame' || pt.type === 'warmFlame' || pt.type === 'smoke' || pt.type === 'steam' || pt.type === 'spark') {
      const sp = ParticleSprites[pt.type];
      if (sp) {
        const d = pt.size * 2;
        ctx.drawImage(sp, pt.x - pt.size, pt.y - pt.size, d, d);
      }
    } else if (pt.type === 'drop') {
      ctx.fillStyle = pt.color || 'rgba(186,230,253,0.92)';
      ctx.beginPath();
      ctx.ellipse(pt.x, pt.y, pt.size * 0.68, pt.size * 1.28, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (pt.type === 'bubble') {
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.stroke();
    } else if (pt.type === 'confetti') {
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot || 0);
      ctx.fillStyle = pt.color || '#34d399';
      ctx.fillRect(-pt.size * 0.65, -pt.size * 0.35, pt.size * 1.3, pt.size * 0.7);
      ctx.restore();
    } else if (pt.type === 'aroma') {
      ctx.strokeStyle = pt.color || 'rgba(245, 158, 11, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.stroke();
    } else if (pt.type === 'glassShard') {
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot || 0);
      ctx.fillStyle = 'rgba(224,242,254,0.85)';
      ctx.strokeStyle = 'rgba(148,163,184,0.8)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-pt.size, -pt.size * 0.4);
      ctx.lineTo(pt.size * 0.8, -pt.size * 0.7);
      ctx.lineTo(pt.size * 0.3, pt.size * 0.9);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawGuidanceOverlay(ctx, step, nowMs, stuckActive) {
  if (!step || !step.from) return;
  const t = nowMs || 0;
  const pulse = 1 + Math.sin(t * 0.0055) * 0.14;
  ctx.save();
  if (stuckActive) {
    const outerPulse = 1 + Math.sin(t * 0.007) * 0.22;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.85)';
    ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(step.from.x, step.from.y, 38 * outerPulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(step.from.x, step.from.y, 48 * outerPulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.strokeStyle = stuckActive ? '#f59e0b' : '#0ea5e9';
  ctx.lineWidth = stuckActive ? 3.0 : 2.4;
  ctx.setLineDash([6, 5]);
  ctx.beginPath();
  ctx.arc(step.from.x, step.from.y, 26 * pulse, 0, Math.PI * 2);
  ctx.stroke();

  if (step.to) {
    ctx.beginPath();
    ctx.moveTo(step.from.x, step.from.y);
    ctx.lineTo(step.to.x, step.to.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Directional arrowhead pointing toward step.to
    const dx = step.to.x - step.from.x;
    const dy = step.to.y - step.from.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 28) {
      const ang = Math.atan2(dy, dx);
      const ax = step.to.x - Math.cos(ang) * 20;
      const ay = step.to.y - Math.sin(ang) * 20;
      const headLen = stuckActive ? 13 : 10;
      ctx.fillStyle = stuckActive ? '#f59e0b' : '#0ea5e9';
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ax - Math.cos(ang - 0.45) * headLen, ay - Math.sin(ang - 0.45) * headLen);
      ctx.lineTo(ax - Math.cos(ang + 0.45) * headLen, ay - Math.sin(ang + 0.45) * headLen);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = stuckActive ? 'rgba(245, 158, 11, 0.22)' : 'rgba(14, 165, 233, 0.16)';
    ctx.beginPath();
    ctx.arc(step.to.x, step.to.y, 20 * pulse, 0, Math.PI * 2);
    ctx.fill();
    if (stuckActive) {
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.78)';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawTooltip(ctx, tip, isDark, vw) {
  ctx.save();
  ctx.font = `600 12.5px ${FONT}`;
  const w = measureTextWidth(ctx, tip.text) + 22;
  const x = Math.max(12, Math.min(vw - w - 12, tip.x - w * 0.5));
  const y = Math.max(12, tip.y - 16);
  ctx.fillStyle = isDark ? 'rgba(15,23,42,0.92)' : 'rgba(255,255,255,0.96)';
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.12)';
  ctx.lineWidth = 1;
  roundRect(ctx, x, y, w, 27, 13.5, true, true);
  ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
  ctx.textAlign = 'center';
  ctx.fillText(tip.text, x + w * 0.5, y + 17.5);
  ctx.restore();
}

// Glass rod with hanging limewater Ca(OH)2 droplet to detect CO2 gas (Bài 27 - Phép thử 5)
function drawLimewaterRod(ctx, rod, isDark) {
  ctx.save();
  ctx.translate(rod.x, rod.y);
  const lifted = Math.hypot(rod.x - (rod.hx ?? rod.x), rod.y - (rod.hy ?? rod.y)) > 12;
  if (!lifted) drawContactShadow(ctx, 0, 15, 52, 4.5, false);

  const g = ctx.createLinearGradient(0, -3.5, 0, 3.5);
  g.addColorStop(0, isDark ? 'rgba(241,245,249,0.68)' : 'rgba(255,255,255,0.95)');
  g.addColorStop(0.5, isDark ? 'rgba(148,163,184,0.38)' : 'rgba(226,232,240,0.75)');
  g.addColorStop(1, isDark ? 'rgba(100,116,139,0.52)' : 'rgba(148,163,184,0.58)');
  ctx.fillStyle = g;
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.58)' : 'rgba(100,116,139,0.45)';
  ctx.lineWidth = 1.1;
  roundRect(ctx, -56, -3, 112, 6, 3, true, true);

  // Hanging Ca(OH)2 droplet at left tip (-53, 6): clear -> chalky white CaCO3 precipitate!
  const tb = Math.max(0, Math.min(1, rod.turbidity || 0));
  ctx.save();
  ctx.translate(-53, 6.5);
  ctx.fillStyle = tb > 0.1
    ? `rgba(${Math.round(220 + tb * 35)}, ${Math.round(235 + tb * 20)}, 255, ${0.48 + tb * 0.48})`
    : 'rgba(186, 230, 253, 0.62)';
  ctx.strokeStyle = tb > 0.35 ? 'rgba(255,255,255,0.95)' : 'rgba(125,211,252,0.85)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(0, -4.5);
  ctx.bezierCurveTo(5.5, 0, 5.5, 7.5, 0, 7.5);
  ctx.bezierCurveTo(-5.5, 7.5, -5.5, 0, 0, -4.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  if (tb >= 0.65) {
    drawReadoutPill(ctx, 0, 32, 'Ca(OH)₂ vẩn đục (CO₂)', 'success', isDark, 146);
  } else {
    drawReadoutPill(ctx, 0, 32, 'Đũa nhúng Ca(OH)₂', 'normal', isDark, 128);
  }
  ctx.restore();
}

// Smooth parabolic liquid stream from tilted bottle spout to target vessel
function drawPouringStream(ctx, sx, sy, tx, ty, color = 'rgba(186,230,253,0.72)', width = 4.2, nowMs = 0) {
  const dy = Math.max(12, ty - sy);
  const cx = sx + (tx - sx) * 0.42;
  const cy = sy + dy * 0.22;

  ctx.save();
  ctx.lineCap = 'round';
  // Outer translucent liquid stream
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.quadraticCurveTo(cx, cy, tx, ty);
  ctx.stroke();

  // Inner specular highlight core
  ctx.strokeStyle = 'rgba(255,255,255,0.58)';
  ctx.lineWidth = Math.max(1.1, width * 0.34);
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.quadraticCurveTo(cx, cy, tx, ty);
  ctx.stroke();

  // Subtle splash ripple at contact point
  const pulse = 0.5 + 0.5 * Math.sin((nowMs || 0) * 0.025);
  ctx.strokeStyle = 'rgba(224,242,254,0.65)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(tx, ty, 5 + pulse * 4, 2 + pulse * 1.4, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawBottlePourEffects(ctx, bottle, nowMs = 0) {
  if (!bottle || !bottle._pourStream) return;
  const s = bottle._pourStream;
  drawPouringStream(ctx, s.sx, s.sy, s.tx, s.ty, s.color, s.width || 3.8, nowMs);
}

function drawBenchSpill(ctx, spill) {
  if (!spill || !spill.active || !(spill.ml > 0.02)) return;
  const x = spill.x || 300;
  const y = spill.y || 486;
  const rx = 24 + spill.ml * 50;
  const ry = 7 + spill.ml * 9;
  const c0 = spill.burning ? 'rgba(251,146,60,0.68)' : (spill.color || 'rgba(186,230,253,0.72)');
  const c1 = spill.burning ? 'rgba(239,68,68,0.42)' : (spill.edgeColor || 'rgba(125,211,252,0.38)');
  const cOut = spill.burning
    ? 'rgba(239,68,68,0)'
    : (spill.edgeColor && /^rgba\(/i.test(spill.edgeColor)
      ? spill.edgeColor.replace(/[\d.]+\)\s*$/, '0)')
      : 'rgba(125,211,252,0)');
  ctx.save();
  const pg = ctx.createRadialGradient(x, y, 4, x, y, rx);
  pg.addColorStop(0, c0);
  pg.addColorStop(0.72, c1);
  pg.addColorStop(1, cOut);
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.32)';
  ctx.beginPath();
  ctx.ellipse(x - rx * 0.2, y - ry * 0.18, rx * 0.34, ry * 0.25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// =========================================================================
// 16. SHARED PHYSICS CIRCUIT PRIMITIVES (VẬT LÍ 7, 8, 9)
// =========================================================================
function drawPhysSwitch(ctx, x, y, on, label, isDark) {
  ctx.save();
  ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
  ctx.beginPath(); ctx.arc(x - 28, y, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 28, y, 6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = on ? '#10b981' : '#f59e0b';
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 28, y);
  if (on) ctx.lineTo(x + 28, y); else ctx.lineTo(x + 20, y - 34);
  ctx.stroke();
  ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
  ctx.font = `700 12.5px ${FONT}`; ctx.textAlign = 'center';
  ctx.fillText(label || (on ? 'Công tắc K (Đóng)' : 'Công tắc K (Mở)'), x, y + 28);
  ctx.restore();
}

function drawPhysBattery(ctx, x, y, label, isDark) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#1e293b';
  roundRect(ctx, -42, -26, 84, 52, 8, true, false);
  ctx.fillStyle = '#f59e0b';
  roundRect(ctx, -42, -26, 18, 52, [8, 0, 0, 8], true, false);
  ctx.fillStyle = '#ffffff'; ctx.font = `800 13px ${FONT}`; ctx.textAlign = 'center';
  ctx.fillText(label, 6, 4);
  ctx.fillStyle = '#ef4444'; ctx.font = `800 14px ${FONT}`; ctx.fillText('+', -50, -14);
  ctx.fillStyle = '#3b82f6'; ctx.fillText('–', 50, -14);
  ctx.restore();
}

function drawPhysBulb(ctx, x, y, brightness, label, isDark, labelPos = 'top') {
  ctx.save(); ctx.translate(x, y);
  if (brightness > 0.03) {
    const r = 34 + brightness * 56;
    if (ParticleSprites.warmFlame) {
      ctx.save();
      ctx.globalAlpha = Math.min(0.95, 0.3 + brightness * 0.65);
      ctx.drawImage(ParticleSprites.warmFlame, -r, -4 - r, r * 2, r * 2);
      ctx.restore();
    } else {
      ctx.fillStyle = `rgba(250, 204, 21, ${Math.min(0.5, brightness * 0.45)})`;
      ctx.beginPath(); ctx.arc(0, -4, r * 0.75, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = brightness > 0.05 ? `rgba(254, 240, 138, ${0.35 + brightness * 0.55})` : (isDark ? 'rgba(226,232,240,0.14)' : 'rgba(255,255,255,0.75)');
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.72)' : 'rgba(51,65,85,0.62)';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, -6, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = brightness > 0.05 ? '#f59e0b' : '#64748b'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-10, 14); ctx.lineTo(-6, -8); ctx.lineTo(0, -14); ctx.lineTo(6, -8); ctx.lineTo(10, 14); ctx.stroke();
  ctx.fillStyle = '#64748b';
  roundRect(ctx, -14, 18, 28, 16, 4, true, false);
  if (label) {
    ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
    ctx.font = `700 12.5px ${FONT}`;
    if (labelPos === 'left') {
      ctx.textAlign = 'right';
      ctx.fillText(label, -36, 0);
    } else if (labelPos === 'right') {
      ctx.textAlign = 'left';
      ctx.fillText(label, 36, 0);
    } else {
      ctx.textAlign = 'center';
      ctx.fillText(label, 0, -44);
    }
  }
  ctx.restore();
}

function drawPhysMeter(ctx, x, y, symbol, valueText, color, isDark) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = isDark ? 'rgba(15,23,42,0.9)' : 'rgba(255,255,255,0.95)';
  ctx.strokeStyle = color; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = color; ctx.font = `800 17px ${FONT}`; ctx.textAlign = 'center';
  ctx.fillText(symbol, 0, -4);
  ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a'; ctx.font = `800 12.5px ${FONT}`;
  ctx.fillText(valueText, 0, 16);
  ctx.restore();
}


// =========================================================================
// 17. STANDARDIZED LAB APPARATUS HELPERS (M1 — ZERO blur, BALANCED save/restore)
// =========================================================================

// 17.1 Retort stand with base plate, stainless rod, bosshead & ring/jaw clamp
function drawRetortStand(ctx, cfg, isDark) {
  const c = cfg || {};
  const x = c.x ?? 400;
  const y = c.y ?? 428; // base bottom resting on bench
  const h = c.h ?? 270;
  const armY = c.armY ?? (y - h * 0.72);
  const armLen = c.armLen ?? 88;
  const dir = (c.clampX !== undefined && c.clampX < x) ? -1 : 1;
  const clampX = c.clampX ?? (x + dir * armLen);
  const clampType = c.clampType || 'jaw';
  const topY = y - h;

  ctx.save();
  drawContactShadow(ctx, x, y + 3, 54, 8, false);

  // Heavy cast-iron base plate
  const baseG = ctx.createLinearGradient(x - 52, y - 12, x + 52, y);
  baseG.addColorStop(0, isDark ? '#334155' : '#475569');
  baseG.addColorStop(0.5, isDark ? '#475569' : '#64748b');
  baseG.addColorStop(1, isDark ? '#1e293b' : '#334155');
  ctx.fillStyle = baseG;
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.32)' : 'rgba(15,23,42,0.28)';
  ctx.lineWidth = 1.2;
  roundRect(ctx, x - 52, y - 11, 104, 11, 4, true, true);
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  roundRect(ctx, x - 48, y - 10, 96, 2.5, 1, true, false);

  // Vertical stainless steel rod
  const rodG = ctx.createLinearGradient(x - 5, 0, x + 5, 0);
  rodG.addColorStop(0, '#64748b');
  rodG.addColorStop(0.35, '#f1f5f9');
  rodG.addColorStop(0.7, '#cbd5e1');
  rodG.addColorStop(1, '#475569');
  ctx.fillStyle = rodG;
  roundRect(ctx, x - 4.5, topY, 9, h - 9, 4, true, false);
  // Top rounded cap
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.arc(x, topY + 2, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Horizontal clamp arm
  const armStart = x;
  const armEnd = clampX;
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(armStart, armY);
  ctx.lineTo(armEnd, armY);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(armStart, armY - 1.4);
  ctx.lineTo(armEnd, armY - 1.4);
  ctx.stroke();

  // Bosshead block + thumbscrew on vertical rod
  ctx.fillStyle = isDark ? '#475569' : '#334155';
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.4)' : 'rgba(15,23,42,0.35)';
  ctx.lineWidth = 1;
  roundRect(ctx, x - 9, armY - 10, 18, 20, 3.5, true, true);
  // Thumbscrew knob
  ctx.fillStyle = '#cbd5e1';
  roundRect(ctx, x - dir * 17, armY - 3, 9, 6, 2, true, false);
  ctx.fillStyle = '#64748b';
  roundRect(ctx, x - dir * 20, armY - 6, 4, 12, 1.5, true, false);

  // Clamp end: ring or jaw
  if (clampType === 'ring') {
    const rw = c.ringW || 38;
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(clampX, armY, rw, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(clampX, armY - 1, rw - 1, 7, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  } else {
    // 2-prong rubberized jaw clamp
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(clampX - dir * 6, armY);
    ctx.quadraticCurveTo(clampX + dir * 4, armY - 14, clampX + dir * 18, armY - 11);
    ctx.moveTo(clampX - dir * 6, armY);
    ctx.quadraticCurveTo(clampX + dir * 4, armY + 14, clampX + dir * 18, armY + 11);
    ctx.stroke();
    // Rubber sleeve tips
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(clampX + dir * 9, armY - 12);
    ctx.lineTo(clampX + dir * 18, armY - 11);
    ctx.moveTo(clampX + dir * 9, armY + 12);
    ctx.lineTo(clampX + dir * 18, armY + 11);
    ctx.stroke();
  }
  ctx.restore();
}

// 17.2 Iron tripod with ceramic-center wire gauze (kiềng 3 chân & lưới amiăng)
function drawTripodGauze(ctx, x, y, w = 136, h = 96, isDark = false) {
  ctx.save();
  const half = w * 0.5;
  const footY = y + h;
  drawContactShadow(ctx, x, footY + 3, half + 12, 9, false);

  // Back center leg
  ctx.strokeStyle = isDark ? '#475569' : '#334155';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + 6);
  ctx.lineTo(x, footY - 8);
  ctx.stroke();

  // Left & right angled iron legs
  ctx.strokeStyle = isDark ? '#64748b' : '#475569';
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(x - half * 0.72, y + 4);
  ctx.lineTo(x - half * 0.98, footY);
  ctx.moveTo(x + half * 0.72, y + 4);
  ctx.lineTo(x + half * 0.98, footY);
  ctx.stroke();

  // Top iron ring
  ctx.fillStyle = isDark ? '#475569' : '#334155';
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.35)' : 'rgba(15,23,42,0.32)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, x - half * 0.86, y - 4, w * 0.86, 8, 4, true, true);

  // Wire gauze square + white ceramic heat-diffuser center
  const gw = w * 0.94;
  ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
  roundRect(ctx, x - gw * 0.5, y - 9, gw, 6, 2, true, false);
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.42)' : 'rgba(51,65,85,0.45)';
  ctx.lineWidth = 1;
  for (let gx = x - gw * 0.44; gx <= x + gw * 0.44; gx += 8) {
    ctx.beginPath();
    ctx.moveTo(gx, y - 9);
    ctx.lineTo(gx, y - 3);
    ctx.stroke();
  }
  // Ceramic pad (lưới amiăng)
  ctx.fillStyle = isDark ? '#e2e8f0' : '#f8fafc';
  roundRect(ctx, x - gw * 0.28, y - 10, gw * 0.56, 5, 2, true, false);

  ctx.restore();
}

// 17.3 Borosilicate glass beaker with spout, graduations, meniscus, ice cubes, steam
function drawGlassBeaker(ctx, bk, isDark) {
  const b = bk || {};
  const x = b.x ?? 500;
  const y = b.y ?? 340;
  const w = b.w ?? 108;
  const h = b.h ?? 130;
  const maxMl = b.maxMl || 250;
  const ml = Math.max(0, Math.min(maxMl * 1.05, b.ml ?? 0));
  const half = w * 0.5;
  const topY = y - h * 0.5;
  const botY = y + h * 0.5;
  const liqColor = b.liquidColor || 'rgba(186,230,253,0.58)';
  const liqDeep = b.liquidDeep || 'rgba(56,189,248,0.42)';
  const nowMs = b.nowMs || 0;

  ctx.save();
  drawContactShadow(ctx, x, botY + 6, half + 8, 9, false);
  ctx.translate(x, y);
  if (b.angle) ctx.rotate(b.angle);

  function beakerClip() {
    ctx.beginPath();
    ctx.moveTo(-half, -h * 0.5 + 4);
    ctx.lineTo(-half, h * 0.5 - 10);
    ctx.quadraticCurveTo(-half, h * 0.5, -half + 10, h * 0.5);
    ctx.lineTo(half - 10, h * 0.5);
    ctx.quadraticCurveTo(half, h * 0.5, half, h * 0.5 - 10);
    ctx.lineTo(half, -h * 0.5 + 4);
    ctx.closePath();
  }

  ctx.save();
  beakerClip();
  ctx.clip();

  // Glass interior tint
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.08)' : 'rgba(255,255,255,0.52)';
  ctx.fillRect(-half - 4, -h * 0.5, w + 8, h + 4);

  // Liquid volume
  if (ml > 0.01) {
    const ratio = Math.min(1, ml / maxMl);
    const liqH = ratio * (h - 20);
    const ly = h * 0.5 - liqH;
    const lg = ctx.createLinearGradient(0, ly, 0, h * 0.5);
    lg.addColorStop(0, liqColor);
    lg.addColorStop(1, liqDeep);
    ctx.fillStyle = lg;
    ctx.fillRect(-half - 2, ly, w + 4, liqH + 4);

    // Optional ice cubes floating at liquid surface
    if (b.iceCubes) {
      const nIce = typeof b.iceCubes === 'number' ? b.iceCubes : 3;
      for (let i = 0; i < nIce; i++) {
        const ix = -half * 0.45 + i * (w * 0.32);
        const iy = ly + 3 + (i % 2) * 4;
        ctx.save();
        ctx.translate(ix, iy);
        ctx.rotate((i - 1) * 0.2);
        ctx.fillStyle = 'rgba(224,242,254,0.82)';
        ctx.strokeStyle = 'rgba(186,230,253,0.95)';
        ctx.lineWidth = 1.1;
        roundRect(ctx, -9, -7, 18, 14, 3, true, true);
        ctx.restore();
      }
    }

    // Curved meniscus ellipse
    if (b.meniscus !== false) {
      ctx.fillStyle = 'rgba(255,255,255,0.40)';
      ctx.beginPath();
      ctx.ellipse(0, ly, half - 1, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.78)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }
  ctx.restore();

  // Optional gentle steam curls above rim
  if (b.steam) {
    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.42)' : 'rgba(148,163,184,0.52)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      const ox = i * (w * 0.22);
      const sw = Math.sin(nowMs * 0.005 + i * 1.4) * 5;
      ctx.beginPath();
      ctx.moveTo(ox, -h * 0.5 - 6);
      ctx.quadraticCurveTo(ox + sw, -h * 0.5 - 22, ox - sw * 0.5, -h * 0.5 - 38);
      ctx.stroke();
    }
  }

  // Outer borosilicate contour with left pouring spout
  ctx.beginPath();
  ctx.moveTo(-half - 7, -h * 0.5 - 2);
  ctx.lineTo(-half, -h * 0.5 + 6);
  ctx.lineTo(-half, h * 0.5 - 10);
  ctx.quadraticCurveTo(-half, h * 0.5, -half + 10, h * 0.5);
  ctx.lineTo(half - 10, h * 0.5);
  ctx.quadraticCurveTo(half, h * 0.5, half, h * 0.5 - 10);
  ctx.lineTo(half, -h * 0.5 + 2);
  ctx.lineTo(half + 4, -h * 0.5 - 2);
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.62)' : 'rgba(51,65,85,0.48)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Rolled top rim ellipse
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.48)' : 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, -h * 0.5 + 2, half, 5.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Vertical glass highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.70)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-half + 9, -h * 0.5 + 14);
  ctx.lineTo(-half + 9, h * 0.5 - 16);
  ctx.stroke();

  // Graduation ticks
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.44)' : 'rgba(51,65,85,0.38)';
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.68)' : 'rgba(51,65,85,0.66)';
  ctx.font = `700 8.5px ${FONT}`;
  ctx.textAlign = 'right';
  ctx.lineWidth = 1;
  const steps = 4;
  for (let i = 1; i <= steps; i++) {
    const gy = h * 0.5 - (i / steps) * (h - 24);
    const tickW = i % 2 === 0 ? 12 : 7;
    ctx.beginPath();
    ctx.moveTo(half - tickW - 4, gy);
    ctx.lineTo(half - 4, gy);
    ctx.stroke();
    if (i % 2 === 0 && maxMl >= 20) {
      ctx.fillText(String(Math.round((maxMl * i) / steps)), half - tickW - 7, gy + 3);
    }
  }

  // Optional label or temperature badge
  if (b.label) {
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = `700 11.5px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(b.label, 0, h * 0.5 + 19);
  }
  if (b.temp !== undefined && b.temp !== null) {
    const tMode = b.temp >= 50 ? 'hot' : (b.temp <= 15 ? 'normal' : 'normal');
    drawReadoutPill(ctx, 0, -h * 0.5 - 18, `${Math.round(b.temp)}°C`, tMode, isDark, 56);
  }

  ctx.restore();
}

// 17.4 Eureka displacement overflow can (bình tràn có vòi nghiêng)
function drawOverflowCan(ctx, cfg, isDark) {
  const c = cfg || {};
  const x = c.x ?? 460;
  const y = c.y ?? 340;
  const w = c.w ?? 96;
  const h = c.h ?? 140;
  const dark = c.isDark !== undefined ? c.isDark : isDark;
  const level = Math.max(0, Math.min(1, c.level ?? 0.72));
  const half = w * 0.5;
  const spoutLocalY = c.spoutY !== undefined ? (c.spoutY - y) : (-h * 0.18);

  ctx.save();
  drawContactShadow(ctx, x, y + h * 0.5 + 6, half + 8, 9, false);
  ctx.translate(x, y);

  // Side angled spout tube
  ctx.fillStyle = dark ? 'rgba(186,230,253,0.34)' : 'rgba(186,230,253,0.62)';
  ctx.strokeStyle = dark ? 'rgba(226,232,240,0.62)' : 'rgba(51,65,85,0.52)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(half - 2, spoutLocalY - 5);
  ctx.lineTo(half + 32, spoutLocalY + 12);
  ctx.lineTo(half + 28, spoutLocalY + 20);
  ctx.lineTo(half - 2, spoutLocalY + 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Can body + water fill
  ctx.save();
  roundRectPath(ctx, -half, -h * 0.5, w, h, [4, 4, 10, 10]);
  ctx.clip();
  ctx.fillStyle = dark ? 'rgba(226,232,240,0.09)' : 'rgba(255,255,255,0.56)';
  ctx.fillRect(-half, -h * 0.5, w, h);

  const maxWaterY = spoutLocalY + 2;
  const botY = h * 0.5;
  const waterTopY = botY - level * (botY - (-h * 0.5 + 16));
  const clampedTopY = Math.max(-h * 0.5 + 10, waterTopY);
  const wg = ctx.createLinearGradient(0, clampedTopY, 0, botY);
  wg.addColorStop(0, 'rgba(125,211,252,0.56)');
  wg.addColorStop(1, 'rgba(14,165,233,0.40)');
  ctx.fillStyle = wg;
  ctx.fillRect(-half, clampedTopY, w, botY - clampedTopY);
  ctx.strokeStyle = 'rgba(255,255,255,0.82)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(0, clampedTopY, half - 2, 4, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Glass outline & rim
  ctx.strokeStyle = dark ? 'rgba(226,232,240,0.62)' : 'rgba(51,65,85,0.52)';
  ctx.lineWidth = 2;
  roundRect(ctx, -half, -h * 0.5, w, h, [4, 4, 10, 10], false, true);
  ctx.strokeStyle = 'rgba(255,255,255,0.68)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-half + 9, -h * 0.5 + 10);
  ctx.lineTo(-half + 9, h * 0.5 - 14);
  ctx.stroke();

  // Dripping stream from spout when overflowing
  if (c.dripping || waterTopY <= maxWaterY + 1) {
    ctx.strokeStyle = 'rgba(125,211,252,0.88)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(half + 30, spoutLocalY + 16);
    ctx.quadraticCurveTo(half + 36, spoutLocalY + 34, half + 36, h * 0.5 - 6);
    ctx.stroke();
  }

  ctx.fillStyle = dark ? '#e2e8f0' : '#0f172a';
  ctx.font = `700 11.5px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(c.label || 'Bình tràn', 0, h * 0.5 + 19);
  ctx.restore();
}

// 17.5 Tall borosilicate graduated cylinder with hexagonal base
function drawGraduatedCylinder(ctx, cyl, isDark) {
  const c = cyl || {};
  const x = c.x ?? 620;
  const y = c.y ?? 325;
  const w = c.w ?? 46;
  const h = c.h ?? 175;
  const maxMl = c.maxMl || 100;
  const ml = Math.max(0, Math.min(maxMl * 1.04, c.ml ?? 0));
  const half = w * 0.5;
  const liqColor = c.liquidColor || 'rgba(56,189,248,0.62)';

  ctx.save();
  drawContactShadow(ctx, x, y + h * 0.5 + 10, half + 16, 7, false);
  ctx.translate(x, y);
  if (c.angle) ctx.rotate(c.angle);

  // Hexagonal glass/plastic foot base
  const baseG = ctx.createLinearGradient(-half - 12, 0, half + 12, 0);
  baseG.addColorStop(0, isDark ? '#334155' : '#94a3b8');
  baseG.addColorStop(0.5, isDark ? '#64748b' : '#e2e8f0');
  baseG.addColorStop(1, isDark ? '#1e293b' : '#64748b');
  ctx.fillStyle = baseG;
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(51,65,85,0.45)';
  ctx.lineWidth = 1.4;
  roundRect(ctx, -half - 12, h * 0.5 - 4, w + 24, 12, 4, true, true);

  // Cylinder tube body
  ctx.save();
  roundRectPath(ctx, -half, -h * 0.5, w, h - 2, [3, 3, 5, 5]);
  ctx.clip();
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.09)' : 'rgba(255,255,255,0.58)';
  ctx.fillRect(-half, -h * 0.5, w, h);

  if (ml > 0.01) {
    const liqH = (Math.min(maxMl, ml) / maxMl) * (h - 22);
    const ly = h * 0.5 - 2 - liqH;
    ctx.fillStyle = liqColor;
    ctx.fillRect(-half, ly, w, liqH + 4);
    ctx.fillStyle = 'rgba(255,255,255,0.48)';
    ctx.beginPath();
    ctx.ellipse(0, ly, half - 1, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Outer cylinder stroke + flared rim
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.62)' : 'rgba(51,65,85,0.48)';
  ctx.lineWidth = 1.8;
  roundRect(ctx, -half, -h * 0.5, w, h - 2, [3, 3, 5, 5], false, true);
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.35)' : 'rgba(255,255,255,0.88)';
  roundRect(ctx, -half - 3, -h * 0.5 - 3, w + 6, 6, 2.5, true, true);

  // Specular highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-half + 6, -h * 0.5 + 10);
  ctx.lineTo(-half + 6, h * 0.5 - 10);
  ctx.stroke();

  // Graduation lines
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.52)' : 'rgba(51,65,85,0.48)';
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.78)' : '#334155';
  ctx.font = `700 8px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.lineWidth = 1;
  for (let i = 1; i <= 5; i++) {
    const gy = h * 0.5 - 2 - (i / 5) * (h - 22);
    ctx.beginPath();
    ctx.moveTo(-half + 2, gy);
    ctx.lineTo(-half + (i % 2 === 0 ? 12 : 8), gy);
    ctx.stroke();
    if (i % 2 === 0 || i === 5) {
      ctx.fillText(String(Math.round((maxMl * i) / 5)), -half + 14, gy + 3);
    }
  }

  if (c.label) {
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `700 11.5px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(c.label, 0, h * 0.5 + 24);
  }
  ctx.restore();
}

// 17.6 Electronic laboratory digital scale with pan, LCD readout & Tare button
function drawDigitalScale(ctx, sc, isDark) {
  const s = sc || {};
  const x = s.x ?? 500;
  const y = s.y ?? 378;
  const grams = Number(s.grams ?? 0);
  const tared = !!s.tared;

  ctx.save();
  drawContactShadow(ctx, x, y + 48, 108, 11, false);
  ctx.translate(x, y);

  // Rubber feet
  ctx.fillStyle = '#0f172a';
  roundRect(ctx, -84, 38, 18, 8, 3, true, false);
  roundRect(ctx, 66, 38, 18, 8, 3, true, false);

  // Scale housing body
  const bodyG = ctx.createLinearGradient(-98, -8, 98, 42);
  bodyG.addColorStop(0, isDark ? '#334155' : '#e2e8f0');
  bodyG.addColorStop(0.5, isDark ? '#475569' : '#f8fafc');
  bodyG.addColorStop(1, isDark ? '#1e293b' : '#cbd5e1');
  ctx.fillStyle = bodyG;
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.34)' : 'rgba(71,85,105,0.38)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-88, -6);
  ctx.lineTo(88, -6);
  ctx.lineTo(100, 38);
  ctx.quadraticCurveTo(100, 42, 92, 42);
  ctx.lineTo(-92, 42);
  ctx.quadraticCurveTo(-100, 42, -100, 38);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Stainless weighing pan on pedestal
  ctx.fillStyle = '#64748b';
  roundRect(ctx, -18, -14, 36, 9, 2, true, false);
  const panG = ctx.createLinearGradient(-84, 0, 84, 0);
  panG.addColorStop(0, '#94a3b8');
  panG.addColorStop(0.35, '#f8fafc');
  panG.addColorStop(0.75, '#e2e8f0');
  panG.addColorStop(1, '#64748b');
  ctx.fillStyle = panG;
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(71,85,105,0.45)';
  ctx.lineWidth = 1.2;
  roundRect(ctx, -84, -22, 168, 9, 4, true, true);

  // Backlit LCD display screen
  ctx.fillStyle = '#0f172a';
  roundRect(ctx, -64, 2, 100, 30, 6, true, false);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.2;
  roundRect(ctx, -64, 2, 100, 30, 6, false, true);

  ctx.fillStyle = '#34d399';
  ctx.font = `800 16px ${FONT}`;
  ctx.textAlign = 'right';
  ctx.fillText(`${grams.toFixed(1)} g`, 28, 23);

  // Tare / Zero button
  ctx.fillStyle = tared ? '#059669' : '#0369a1';
  roundRect(ctx, 44, 4, 44, 26, 6, true, false);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 10.5px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(tared ? '0.0 ✓' : 'TARE', 66, 21);

  if (s.label) {
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `700 12px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(s.label, 0, 60);
  }
  ctx.restore();
}

// 17.7 Spring dynamometer / spring scale (lực kế lò xo) — vertical or horizontal
function drawSpringScale(ctx, sp, isDark) {
  const s = sp || {};
  const x = s.x ?? 500;
  const y = s.y ?? 250;
  const maxN = s.maxN || 5;
  const newtons = Math.max(0, Math.min(maxN, s.newtons ?? 0));
  const zeroOff = s.zeroOffset || 0;
  const ratio = Math.max(0, Math.min(1, (newtons + zeroOff) / maxN));

  ctx.save();
  ctx.translate(x, y);
  if (s.horizontal) ctx.rotate(-Math.PI * 0.5);
  else if (s.angle) ctx.rotate(s.angle);

  // Top suspension ring
  ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -88, 8, 0, Math.PI * 2);
  ctx.stroke();

  // Zero-adjust screw at top
  ctx.fillStyle = '#f59e0b';
  roundRect(ctx, -8, -79, 16, 7, 2, true, false);

  // Graduated tubular housing
  const bodyG = ctx.createLinearGradient(-22, 0, 22, 0);
  bodyG.addColorStop(0, isDark ? '#334155' : '#cbd5e1');
  bodyG.addColorStop(0.35, isDark ? '#475569' : '#f8fafc');
  bodyG.addColorStop(0.85, isDark ? '#334155' : '#e2e8f0');
  bodyG.addColorStop(1, isDark ? '#1e293b' : '#94a3b8');
  ctx.fillStyle = bodyG;
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(51,65,85,0.42)';
  ctx.lineWidth = 1.6;
  roundRect(ctx, -22, -72, 44, 142, 8, true, true);

  // Scale window slot
  ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
  roundRect(ctx, -14, -58, 28, 114, 4, true, false);
  ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
  ctx.lineWidth = 1;
  roundRect(ctx, -14, -58, 28, 114, 4, false, true);

  // Scale graduations (0 .. maxN)
  const scaleTop = -44;
  const scaleSpan = 82;
  ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
  ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
  ctx.font = `700 8.5px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.lineWidth = 1;
  const ticks = Math.min(10, Math.round(maxN * 2));
  for (let i = 0; i <= ticks; i++) {
    const ty = scaleTop + (i / ticks) * scaleSpan;
    const major = i % 2 === 0;
    ctx.beginPath();
    ctx.moveTo(-12, ty);
    ctx.lineTo(major ? -3 : -7, ty);
    ctx.stroke();
    if (major) {
      const val = ((i / ticks) * maxN);
      ctx.fillText(Number.isInteger(val) ? String(val) : val.toFixed(1), 0, ty + 3);
    }
  }

  // Coiled spring stretching with load
  const pointerY = scaleTop + ratio * scaleSpan;
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  const coils = 8;
  const sTop = -55;
  const sLen = Math.max(10, pointerY - sTop);
  ctx.moveTo(0, sTop);
  for (let i = 1; i < coils; i++) {
    const cy = sTop + (i / coils) * sLen;
    ctx.lineTo(i % 2 === 0 ? -6 : 6, cy);
  }
  ctx.lineTo(0, pointerY);
  ctx.stroke();

  // Red indicator pointer
  ctx.fillStyle = '#ef4444';
  roundRect(ctx, -13, pointerY - 2.5, 26, 5, 2, true, false);

  // Pull rod + bottom hook extending downward
  const hookY = 78 + ratio * 22;
  ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 70);
  ctx.lineTo(0, hookY);
  ctx.arc(0, hookY + 7, 7, -Math.PI * 0.5, Math.PI * 0.85);
  ctx.stroke();

  ctx.restore();

  // Crisp readout pill
  const labelText = s.label ? `${s.label}: ${newtons.toFixed(2).replace('.', ',')} N` : `${newtons.toFixed(2).replace('.', ',')} N`;
  drawReadoutPill(ctx, x, y + (s.horizontal ? 48 : 114), labelText, newtons > 0.05 ? 'success' : 'normal', isDark, 102);
}

// 17.8 Digital lab stopwatch with Start/Stop button indicators
function drawStopwatch(ctx, sw, isDark) {
  const s = sw || {};
  const x = s.x ?? 760;
  const y = s.y ?? 300;
  const sec = Math.max(0, Number(s.seconds ?? 0));
  const running = !!s.running;

  ctx.save();
  drawContactShadow(ctx, x, y + 58, 42, 8, false);
  ctx.translate(x, y);

  // Top crown + side Start/Reset pushers
  ctx.fillStyle = '#475569';
  roundRect(ctx, -8, -62, 16, 12, 3, true, false);
  ctx.fillStyle = running ? '#ef4444' : '#10b981';
  roundRect(ctx, 28, -46, 12, 14, 3, true, false);
  ctx.fillStyle = '#64748b';
  roundRect(ctx, -40, -46, 12, 14, 3, true, false);

  // Circular case
  const caseG = ctx.createLinearGradient(-46, -46, 46, 46);
  caseG.addColorStop(0, isDark ? '#334155' : '#475569');
  caseG.addColorStop(0.5, isDark ? '#1e293b' : '#334155');
  caseG.addColorStop(1, '#0f172a');
  ctx.fillStyle = caseG;
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.42)' : 'rgba(15,23,42,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // LCD bezel
  ctx.fillStyle = '#ecfdf5';
  roundRect(ctx, -34, -18, 68, 30, 6, true, false);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.5;
  roundRect(ctx, -34, -18, 68, 30, 6, false, true);

  ctx.fillStyle = '#0f172a';
  ctx.font = `800 15.5px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(`${sec.toFixed(2)}s`, 0, 2);

  // Status pill inside watch face
  ctx.fillStyle = running ? '#059669' : '#0369a1';
  roundRect(ctx, -28, 18, 56, 17, 6, true, false);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 9.5px ${FONT}`;
  ctx.fillText(running ? 'DỪNG' : 'BẮT ĐẦU', 0, 30);

  if (s.label) {
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `700 11.5px ${FONT}`;
    ctx.fillText(s.label, 0, 66);
  }
  ctx.restore();
}

// 17.9 Digital pH meter console + flexible cable + glass-bulb probe
function drawPhMeter(ctx, pm, isDark) {
  const p = pm || {};
  const x = p.x ?? 500;
  const y = p.y ?? 150;
  const probeX = p.probeX ?? (x + 110);
  const probeY = p.probeY ?? (y + 135);
  const ph = p.ph;
  const phNum = Number(ph);
  const hasReading = Number.isFinite(phNum);

  ctx.save();
  // Flexible sensor cable connecting console to probe top
  ctx.strokeStyle = isDark ? '#94a3b8' : '#334155';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 68, y + 6);
  ctx.bezierCurveTo(x + 120, y + 6, probeX, Math.min(y + 10, probeY - 95), probeX, probeY - 46);
  ctx.stroke();

  // Console body
  drawContactShadow(ctx, x, y + 40, 74, 8, false);
  ctx.fillStyle = isDark ? '#1e293b' : '#f1f5f9';
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.38)' : 'rgba(51,65,85,0.38)';
  ctx.lineWidth = 1.8;
  roundRect(ctx, x - 74, y - 36, 148, 72, 12, true, true);

  // LCD screen
  ctx.fillStyle = '#0f172a';
  roundRect(ctx, x - 62, y - 24, 124, 40, 7, true, false);
  const phColor = !hasReading ? '#94a3b8' : (phNum < 6.5 ? '#fb7185' : (phNum > 7.5 ? '#60a5fa' : '#34d399'));
  ctx.fillStyle = phColor;
  ctx.font = `800 22px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(hasReading ? `pH ${phNum.toFixed(1)}` : 'pH —', x, y + 3);

  ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
  ctx.font = `700 10px ${FONT}`;
  ctx.fillText(p.readingLabel || 'MÁY ĐO pH ĐIỆN TỬ', x, y + 29);

  // Glass electrode probe at (probeX, probeY)
  ctx.translate(probeX, probeY);
  // Blue handle grip
  ctx.fillStyle = '#0369a1';
  roundRect(ctx, -7, -48, 14, 26, 4, true, false);
  // Probe shaft
  ctx.fillStyle = isDark ? 'rgba(226,232,240,0.75)' : '#e2e8f0';
  ctx.strokeStyle = isDark ? '#cbd5e1' : '#475569';
  ctx.lineWidth = 1.3;
  roundRect(ctx, -4.5, -22, 9, 44, 2, true, true);
  // Protective guard + sensitive glass bulb
  ctx.fillStyle = 'rgba(125,211,252,0.75)';
  ctx.beginPath();
  ctx.arc(0, 26, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// 17.10 Digital Joulemeter display unit
function drawJoulemeter(ctx, jm, isDark) {
  const j = jm || {};
  const x = j.x ?? 690;
  const y = j.y ?? 260;
  const joules = Math.max(0, Number(j.joules ?? 0));
  const volts = Number(j.volts ?? 0);
  const active = !!j.active;

  ctx.save();
  drawContactShadow(ctx, x, y + 54, 72, 9, false);
  ctx.translate(x, y);

  ctx.fillStyle = isDark ? '#1e293b' : '#f8fafc';
  ctx.strokeStyle = active ? '#10b981' : (isDark ? 'rgba(226,232,240,0.4)' : 'rgba(51,65,85,0.4)');
  ctx.lineWidth = 2;
  roundRect(ctx, -68, -48, 136, 96, 12, true, true);

  // Header strip
  ctx.fillStyle = '#0369a1';
  roundRect(ctx, -68, -48, 136, 22, [12, 12, 0, 0], true, false);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 10.5px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('OÁT KẾ / JUN KẾ', 0, -33);

  // Digital LCD
  ctx.fillStyle = '#0f172a';
  roundRect(ctx, -56, -18, 112, 42, 6, true, false);
  ctx.fillStyle = active ? '#34d399' : '#e2e8f0';
  ctx.font = `800 18px ${FONT}`;
  ctx.fillText(`${Math.round(joules)} J`, 0, 6);
  ctx.fillStyle = '#94a3b8';
  ctx.font = `700 10px ${FONT}`;
  ctx.fillText(`U = ${volts.toFixed(1)} V`, 0, 20);

  // Terminal jacks
  ctx.fillStyle = '#ef4444';
  ctx.beginPath(); ctx.arc(-28, 36, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3b82f6';
  ctx.beginPath(); ctx.arc(28, 36, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = active ? '#10b981' : '#64748b';
  ctx.beginPath(); ctx.arc(0, 36, 4.5, 0, Math.PI * 2); ctx.fill();

  ctx.restore();
}

// 17.11 Realistic red/blue N-S bar magnet with chamfer sheen and optional iron filings
function drawBarMagnet(ctx, m, isDark) {
  const cfg = m || {};
  const x = cfg.x ?? 500;
  const y = cfg.y ?? 320;
  const angle = cfg.angle || 0;
  const labelN = cfg.labelN || 'N';
  const labelS = cfg.labelS || 'S';

  ctx.save();
  if (Math.abs(angle) < 0.1 && y > 350) drawContactShadow(ctx, x, y + 20, 60, 7, false);
  ctx.translate(x, y);
  ctx.rotate(angle);

  // North pole (Red)
  const nG = ctx.createLinearGradient(0, -15, 0, 15);
  nG.addColorStop(0, '#f87171');
  nG.addColorStop(0.45, '#dc2626');
  nG.addColorStop(1, '#991b1b');
  ctx.fillStyle = nG;
  roundRect(ctx, -56, -15, 56, 30, [5, 0, 0, 5], true, false);

  // South pole (Blue)
  const sG = ctx.createLinearGradient(0, -15, 0, 15);
  sG.addColorStop(0, '#60a5fa');
  sG.addColorStop(0.45, '#2563eb');
  sG.addColorStop(1, '#1e3a8a');
  ctx.fillStyle = sG;
  roundRect(ctx, 0, -15, 56, 30, [0, 5, 5, 0], true, false);

  // Top chamfer highlight + outline
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  roundRect(ctx, -54, -14, 108, 6, 3, true, false);
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.35)' : 'rgba(15,23,42,0.3)';
  ctx.lineWidth = 1.4;
  roundRect(ctx, -56, -15, 112, 30, 5, false, true);

  // Center neutral seam
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(0, 14);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = `800 14px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(labelN, -28, 5);
  ctx.fillText(labelS, 28, 5);

  // Optional adhered iron filings cluster at poles
  if (cfg.holdingFe) {
    ctx.fillStyle = '#334155';
    for (let i = 0; i < 10; i++) {
      const side = i < 5 ? -56 : 56;
      const fx = side + (i % 3 - 1) * 3.5;
      const fy = ((i * 7) % 24) - 12;
      ctx.beginPath();
      ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// 17.12 Wax candle with braided wick and layered teardrop flame
function drawCandle(ctx, c, isDark, nowMs = 0) {
  const cfg = c || {};
  const x = cfg.x ?? 470;
  const y = cfg.y ?? 365; // center/base anchor
  const h = cfg.h ?? 72;
  const lit = !!cfg.lit;

  ctx.save();
  drawContactShadow(ctx, x, y + h * 0.5 + 3, 20, 5.5, false);
  ctx.translate(x, y);
  if (cfg.tilted) ctx.rotate(typeof cfg.tilted === 'number' ? cfg.tilted : 0.25);

  const topY = -h * 0.5;
  // Wax cylinder body
  const waxG = ctx.createLinearGradient(-14, 0, 14, 0);
  waxG.addColorStop(0, '#fde68a');
  waxG.addColorStop(0.35, '#fffbeb');
  waxG.addColorStop(0.8, '#fef3c7');
  waxG.addColorStop(1, '#d97706');
  ctx.fillStyle = waxG;
  ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(180,83,9,0.35)';
  ctx.lineWidth = 1.2;
  roundRect(ctx, -14, topY, 28, h, 4, true, true);

  // Melted wax cup rim
  ctx.fillStyle = '#fef9c3';
  ctx.beginPath();
  ctx.ellipse(0, topY + 2, 13.5, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Braided wick
  ctx.strokeStyle = lit ? '#1e293b' : '#78350f';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, topY + 2);
  ctx.lineTo(0, topY - 10);
  ctx.stroke();

  if (lit) {
    const sway = Math.sin(nowMs * 0.014) * 2.2;
    if (ParticleSprites.warmFlame) {
      ctx.save();
      ctx.globalAlpha = 0.62;
      ctx.drawImage(ParticleSprites.warmFlame, -30, topY - 64, 60, 60);
      ctx.restore();
    }
    ctx.fillStyle = 'rgba(249,115,22,0.92)';
    ctx.beginPath();
    ctx.moveTo(-7.5, topY - 10);
    ctx.bezierCurveTo(-9.5, topY - 26, sway - 2.5, topY - 42, sway, topY - 50);
    ctx.bezierCurveTo(sway + 2.5, topY - 42, 9.5, topY - 26, 7.5, topY - 10);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(-4, topY - 10);
    ctx.bezierCurveTo(-5, topY - 22, sway * 0.6, topY - 34, sway * 0.6, topY - 37);
    ctx.bezierCurveTo(sway * 0.6 + 1, topY - 34, 5, topY - 22, 4, topY - 10);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(56,189,248,0.85)';
    ctx.beginPath();
    ctx.ellipse(0, topY - 13, 3.2, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// 17.13 Millimeter/Centimeter lab ruler with optional snap detent highlight
function drawRuler(ctx, cfg, isDark) {
  const c = cfg || {};
  const x = c.x ?? 200;
  const y = c.y ?? 320;
  const lengthPx = c.lengthPx ?? 420;
  const cmMax = c.cmMax ?? 15;
  const vertical = !!c.vertical;
  const zeroPx = c.zeroPx ?? 18;
  const usablePx = Math.max(40, lengthPx - zeroPx * 2);
  const pxPerCm = usablePx / cmMax;

  ctx.save();
  ctx.translate(x, y);
  if (vertical) ctx.rotate(-Math.PI * 0.5);

  // Ruler body
  const rG = ctx.createLinearGradient(0, -18, 0, 18);
  rG.addColorStop(0, isDark ? '#334155' : '#fef9c3');
  rG.addColorStop(1, isDark ? '#1e293b' : '#fde68a');
  ctx.fillStyle = rG;
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.45)' : 'rgba(180,83,9,0.45)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, 0, -18, lengthPx, 36, 4, true, true);

  // mm & cm ticks
  const totalMm = cmMax * 10;
  ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
  ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
  ctx.font = `700 10px ${FONT}`;
  ctx.textAlign = 'center';
  for (let mm = 0; mm <= totalMm; mm++) {
    const tx = zeroPx + (mm / 10) * pxPerCm;
    const isCm = mm % 10 === 0;
    const isHalf = mm % 5 === 0;
    const tickH = isCm ? 13 : (isHalf ? 9 : 5.5);
    ctx.lineWidth = isCm ? 1.4 : 0.85;
    ctx.beginPath();
    ctx.moveTo(tx, -18);
    ctx.lineTo(tx, -18 + tickH);
    ctx.stroke();
    if (isCm) {
      const cm = mm / 10;
      if (cmMax <= 20 || cm % 2 === 0) ctx.fillText(String(cm), tx, 7);
    }
  }

  // Highlighted snap mark or active reading marker
  if (c.snapCm !== undefined && c.snapCm !== null) {
    const sx = zeroPx + c.snapCm * pxPerCm;
    ctx.fillStyle = 'rgba(16,185,129,0.28)';
    roundRect(ctx, sx - 8, -18, 16, 36, 3, true, false);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx, -22);
    ctx.lineTo(sx, 22);
    ctx.stroke();
  }
  if (c.activeCm !== undefined && c.activeCm !== null) {
    const ax = zeroPx + c.activeCm * pxPerCm;
    ctx.fillStyle = '#0369a1';
    ctx.beginPath();
    ctx.moveTo(ax, -20);
    ctx.lineTo(ax - 5, -28);
    ctx.lineTo(ax + 5, -28);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

// 17.14 Degree Protractor Dial with normal axis, notch markers & snap badge
function drawProtractorDial(ctx, cfg, isDark) {
  const c = cfg || {};
  const cx = c.cx ?? 500;
  const cy = c.cy ?? 285;
  const r = c.r ?? 155;
  const startDeg = c.startDeg ?? -90;
  const endDeg = c.endDeg ?? 90;
  const stepDeg = c.stepDeg || 5;
  const normalAxis = c.normalAxis || 'vertical';
  const notches = Array.isArray(c.notchesDeg) ? c.notchesDeg : [];
  const activeDeg = c.activeDeg;
  const snappedDeg = c.snappedDeg;
  const fullCircle = !!c.showFullCircle;

  ctx.save();
  ctx.translate(cx, cy);

  // Translucent protractor disc/arc
  ctx.fillStyle = isDark ? 'rgba(30,41,59,0.46)' : 'rgba(255,255,255,0.62)';
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.42)' : 'rgba(51,65,85,0.38)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  if (fullCircle) {
    ctx.arc(0, 0, r, 0, Math.PI * 2);
  } else {
    const baseRad = normalAxis === 'horizontal' ? 0 : -Math.PI * 0.5;
    ctx.arc(0, 0, r, baseRad + (startDeg * Math.PI) / 180, baseRad + (endDeg * Math.PI) / 180);
    ctx.closePath();
  }
  ctx.fill();
  ctx.stroke();

  // Normal dashed axis (Pháp tuyến N-N')
  ctx.save();
  ctx.strokeStyle = isDark ? 'rgba(125,211,252,0.75)' : 'rgba(3,105,161,0.72)';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([6, 5]);
  ctx.beginPath();
  if (normalAxis === 'horizontal') {
    ctx.moveTo(-r - 22, 0); ctx.lineTo(r + 22, 0);
  } else {
    ctx.moveTo(0, -r - 22); ctx.lineTo(0, r + 22);
  }
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = isDark ? '#7dd3fc' : '#0369a1';
  ctx.font = `700 11px ${FONT}`;
  ctx.textAlign = 'center';
  if (normalAxis === 'horizontal') {
    ctx.fillText('N', -r - 30, 4); ctx.fillText("N'", r + 30, 4);
  } else {
    ctx.fillText('N', 0, -r - 28); ctx.fillText("N'", 0, r + 34);
  }
  ctx.restore();

  // Degree tick marks around the dial
  const baseAngle = normalAxis === 'horizontal' ? 0 : -Math.PI * 0.5;
  const maxLoop = fullCircle ? 355 : endDeg;
  const minLoop = fullCircle ? 0 : startDeg;
  for (let deg = minLoop; deg <= maxLoop; deg += stepDeg) {
    const rad = baseAngle + (deg * Math.PI) / 180;
    const isMajor = deg % 15 === 0 || deg % 10 === 0;
    const innerR = r - (isMajor ? 14 : 7);
    ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.65)' : 'rgba(30,41,59,0.58)';
    ctx.lineWidth = isMajor ? 1.5 : 0.9;
    ctx.beginPath();
    ctx.moveTo(Math.cos(rad) * innerR, Math.sin(rad) * innerR);
    ctx.lineTo(Math.cos(rad) * r, Math.sin(rad) * r);
    ctx.stroke();

    if (deg % 30 === 0 && !(fullCircle && deg === 360)) {
      const lr = r - 24;
      ctx.fillStyle = isDark ? '#e2e8f0' : '#1e293b';
      ctx.font = `700 10px ${FONT}`;
      ctx.textAlign = 'center';
      const labelVal = fullCircle ? deg : Math.abs(deg);
      ctx.fillText(`${labelVal}°`, Math.cos(rad) * lr, Math.sin(rad) * lr + 3.5);
    }
  }

  // Highlight standard auto-align notch detents
  notches.forEach(nDeg => {
    const rad = baseAngle + (nDeg * Math.PI) / 180;
    const isSnapped = snappedDeg !== null && snappedDeg !== undefined && Math.abs(snappedDeg - nDeg) < 0.05;
    const nx = Math.cos(rad) * (r + 5);
    const ny = Math.sin(rad) * (r + 5);
    ctx.fillStyle = isSnapped ? '#10b981' : '#f59e0b';
    ctx.beginPath();
    ctx.arc(nx, ny, isSnapped ? 5.5 : 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Active angle marker arc
  if (activeDeg !== undefined && activeDeg !== null) {
    const aRad = baseAngle + (activeDeg * Math.PI) / 180;
    ctx.strokeStyle = (snappedDeg !== null && snappedDeg !== undefined) ? '#10b981' : '#0ea5e9';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.34, Math.min(baseAngle, aRad), Math.max(baseAngle, aRad));
    ctx.stroke();
  }

  ctx.restore();

  if (snappedDeg !== null && snappedDeg !== undefined) {
    const lbl = `Khấc ${Number.isInteger(snappedDeg) ? snappedDeg : snappedDeg.toFixed(1)}° ✓`;
    drawReadoutPill(ctx, cx, cy + (fullCircle ? r + 24 : 36), lbl, 'success', isDark, 102);
  }
}

// 17.15 Graduated optical bench rail with cm ticks and focal/2f markers
function drawOpticalBench(ctx, cfg, isDark) {
  const c = cfg || {};
  const x = c.x ?? 120;
  const y = c.y ?? 375;
  const width = c.width ?? 760;
  const cmMin = c.cmMin ?? 0;
  const cmMax = c.cmMax ?? 40;
  const focalCm = c.focalCm;
  const spanCm = Math.max(1, cmMax - cmMin);
  const pxPerCm = width / spanCm;

  ctx.save();
  drawContactShadow(ctx, x + width * 0.5, y + 24, width * 0.5 + 10, 8, false);

  // Support feet
  ctx.fillStyle = isDark ? '#334155' : '#475569';
  roundRect(ctx, x + 16, y + 12, 26, 12, 3, true, false);
  roundRect(ctx, x + width - 42, y + 12, 26, 12, 3, true, false);

  // Metallic rail beam
  const railG = ctx.createLinearGradient(0, y - 10, 0, y + 14);
  railG.addColorStop(0, isDark ? '#475569' : '#e2e8f0');
  railG.addColorStop(0.5, isDark ? '#334155' : '#cbd5e1');
  railG.addColorStop(1, isDark ? '#1e293b' : '#94a3b8');
  ctx.fillStyle = railG;
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.4)' : 'rgba(51,65,85,0.4)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, x, y - 10, width, 24, 5, true, true);

  // cm ticks along rail
  ctx.strokeStyle = isDark ? '#e2e8f0' : '#1e293b';
  ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
  ctx.font = `700 9.5px ${FONT}`;
  ctx.textAlign = 'center';
  for (let cm = cmMin; cm <= cmMax; cm++) {
    const tx = x + (cm - cmMin) * pxPerCm;
    const major = cm % 5 === 0;
    ctx.lineWidth = major ? 1.4 : 0.8;
    ctx.beginPath();
    ctx.moveTo(tx, y - 10);
    ctx.lineTo(tx, y - 10 + (major ? 10 : 5));
    ctx.stroke();
    if (major) ctx.fillText(String(cm), tx, y + 10);
  }

  // Optional F / 2F markers centered around lens position (midpoint)
  if (focalCm) {
    const midX = x + width * 0.5;
    const marks = [
      { dx: -focalCm * pxPerCm, lbl: 'F' },
      { dx: focalCm * pxPerCm, lbl: "F'" },
      { dx: -2 * focalCm * pxPerCm, lbl: '2F' },
      { dx: 2 * focalCm * pxPerCm, lbl: "2F'" }
    ];
    marks.forEach(mk => {
      const mx = midX + mk.dx;
      if (mx >= x + 10 && mx <= x + width - 10) {
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(mx, y - 12, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isDark ? '#fcd34d' : '#b45309';
        ctx.font = `800 10px ${FONT}`;
        ctx.fillText(mk.lbl, mx, y - 19);
      }
    });
  }
  ctx.restore();
}

// 17.16 Detailed Laboratory Compound Microscope with base, lamp, stage, turret, eyepiece & focus dials
function drawCompoundMicroscope(ctx, mc, isDark) {
  const m = mc || {};
  const x = m.x ?? 245;
  const y = m.y ?? 325;
  const lampOn = !!m.lampOn;
  const coarsePct = Math.max(0, Math.min(100, m.coarsePct ?? 20));
  const finePct = Math.max(0, Math.min(100, m.finePct ?? 20));
  const sharp = !!m.sharp;

  ctx.save();
  drawContactShadow(ctx, x, y + 104, 72, 10, false);
  ctx.translate(x, y);

  // Heavy horseshoe base
  const baseG = ctx.createLinearGradient(-64, 72, 64, 102);
  baseG.addColorStop(0, isDark ? '#334155' : '#cbd5e1');
  baseG.addColorStop(0.5, isDark ? '#475569' : '#f1f5f9');
  baseG.addColorStop(1, isDark ? '#1e293b' : '#94a3b8');
  ctx.fillStyle = baseG;
  ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.42)' : 'rgba(51,65,85,0.42)';
  ctx.lineWidth = 1.6;
  roundRect(ctx, -64, 74, 128, 26, 8, true, true);

  // Illuminator collector lens & beam
  ctx.fillStyle = lampOn ? '#fef08a' : '#475569';
  ctx.beginPath();
  ctx.ellipse(12, 74, 18, 6, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  if (lampOn) {
    const beamG = ctx.createLinearGradient(12, 72, 12, 16);
    beamG.addColorStop(0, 'rgba(254,240,138,0.62)');
    beamG.addColorStop(1, 'rgba(254,240,138,0.08)');
    ctx.fillStyle = beamG;
    ctx.beginPath();
    ctx.moveTo(0, 72);
    ctx.lineTo(24, 72);
    ctx.lineTo(20, 18);
    ctx.lineTo(4, 18);
    ctx.closePath();
    ctx.fill();
  }

  // Illuminator power switch on base
  ctx.fillStyle = lampOn ? '#10b981' : '#64748b';
  roundRect(ctx, -50, 80, 44, 14, 5, true, false);
  ctx.fillStyle = '#ffffff';
  ctx.font = `800 8.5px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(lampOn ? 'ĐÈN BẬT' : 'BẬT ĐÈN', -28, 90);

  // Curved C-arm pillar
  ctx.strokeStyle = isDark ? '#64748b' : '#475569';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-36, 74);
  ctx.bezierCurveTo(-58, 28, -56, -34, -22, -62);
  ctx.stroke();
  ctx.strokeStyle = isDark ? '#94a3b8' : '#e2e8f0';
  ctx.lineWidth = 11;
  ctx.stroke();

  // Specimen stage + clips (moves slightly with coarse focus)
  const stageY = 20 - (coarsePct - 50) * 0.14;
  ctx.fillStyle = '#1e293b';
  roundRect(ctx, -28, stageY, 82, 9, 3, true, false);
  // Glass slide + stage clips
  ctx.fillStyle = 'rgba(224,242,254,0.85)';
  roundRect(ctx, -6, stageY - 4, 38, 4, 1.5, true, false);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-14, stageY); ctx.lineTo(-4, stageY - 5);
  ctx.moveTo(40, stageY); ctx.lineTo(30, stageY - 5);
  ctx.stroke();

  // Body tube + angled eyepiece
  ctx.save();
  ctx.translate(-8, -64);
  ctx.rotate(-0.36);
  ctx.fillStyle = isDark ? '#e2e8f0' : '#f8fafc';
  ctx.strokeStyle = isDark ? '#94a3b8' : '#475569';
  ctx.lineWidth = 1.5;
  roundRect(ctx, -10, -48, 20, 52, 4, true, true);
  // Eyepiece cup
  ctx.fillStyle = '#0f172a';
  roundRect(ctx, -12, -58, 24, 13, 3, true, false);
  ctx.restore();

  // Revolving nosepiece + 2 objective lenses
  ctx.fillStyle = '#334155';
  roundRect(ctx, -6, -34, 36, 12, 4, true, false);
  ctx.fillStyle = '#94a3b8';
  roundRect(ctx, 6, -22, 12, 22, 2, true, false);
  ctx.fillStyle = '#0369a1';
  roundRect(ctx, 6, -8, 12, 4, 1, true, false);
  ctx.fillStyle = '#64748b';
  roundRect(ctx, 22, -22, 9, 16, 2, true, false);

  // Side Coarse & Fine focus dials (with position indicator ticks)
  const drawKnob = (kx, ky, rad, pct, col, lbl) => {
    ctx.fillStyle = isDark ? '#1e293b' : '#334155';
    ctx.strokeStyle = sharp ? '#10b981' : col;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(kx, ky, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const ang = -Math.PI * 0.75 + (pct / 100) * Math.PI * 1.5;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(kx, ky);
    ctx.lineTo(kx + Math.cos(ang) * (rad - 3), ky + Math.sin(ang) * (rad - 3));
    ctx.stroke();
    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = `700 9px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText(lbl, kx - rad - 5, ky + 3);
  };
  drawKnob(-42, 16, 14, coarsePct, '#0ea5e9', 'Sơ cấp');
  drawKnob(-42, 44, 10, finePct, '#8b5cf6', 'Vi cấp');

  ctx.restore();
}
