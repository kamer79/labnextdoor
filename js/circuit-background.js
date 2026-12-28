// Lab Next Door background: a faint circuit diagram with current flowing along its wires.
// Power rails alternate +5V and GND, so current always flows from + to GND.
// Parts react as current passes: LEDs light up, resistors glow, chips flash.
// Visitors can tap a wire to send current, and open "Play with the circuit" to change it.
(() => {
  const canvas = document.getElementById('circuitField');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // With reduced motion the circuit starts still; the visitor can still press Play.
  let still = reduceMotion;
  let running = false;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const ri = (a, b) => Math.floor(rnd(a, b + 1));
  const pick = list => list[Math.floor(Math.random() * list.length)];

  const COLOR = {
    wire: 'rgba(55,138,221,.24)',
    part: 'rgba(120,175,235,.38)',
    dot: 'rgba(120,175,235,.55)',
    text: 'rgba(138,148,166,.55)',
  };
  const CHIPS = ['ESP32', 'ATmega328', 'LM7805', 'CH340', 'ESP8266', 'DS3231'];
  const VALUES = { R: ['10k', '4k7', '220', '1k', '330'], C: ['100n', '10µ', '22p', '1µ'], L: ['10µH', '4µ7H'], D: ['1N4148', 'SS14'], LED: [''] };
  const PREFIX = { R: 'R', C: 'C', L: 'L', D: 'D', LED: 'D' };

  let W, H, DPR, G, layer;
  let routes = [], parts = [], chips = [], pulses = [], ripples = [];
  let counters = {};
  let paused = false, last = 0;
  // Defaults: 12 moving dots at 1.4x speed. A visitor's own choice is remembered on their device.
  const DEFAULTS = { count: 12, speed: 1.4 };
  const STORE = 'lnd-circuit';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (error) { saved = {}; }
  const settings = {
    count: Number.isFinite(saved.count) ? Math.max(0, Math.min(30, saved.count)) : DEFAULTS.count,
    speed: Number.isFinite(saved.speed) ? Math.max(0.3, Math.min(2.5, saved.speed)) : DEFAULTS.speed,
  };
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(settings)); } catch (error) { /* storage blocked: keep going */ } };

  // Glow sprite for the moving current.
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  (() => {
    const g = sprite.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.14, 'rgba(205,232,255,.95)');
    grad.addColorStop(0.36, 'rgba(90,165,240,.42)');
    grad.addColorStop(1, 'rgba(55,138,221,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
  })();
  const ledSprite = document.createElement('canvas');
  ledSprite.width = ledSprite.height = 64;
  (() => {
    const g = ledSprite.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,200,140,.9)');
    grad.addColorStop(0.3, 'rgba(245,128,10,.45)');
    grad.addColorStop(1, 'rgba(245,128,10,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
  })();

  // ---------- geometry helpers ----------
  const snap = v => Math.round(v / G) * G;
  const clampX = x => Math.max(-G, Math.min(W + G, x));
  function dedupe(points) {
    return points.filter((p, i) => i === 0 || p[0] !== points[i - 1][0] || p[1] !== points[i - 1][1]);
  }
  function makeRoute(points) {
    const pts = dedupe(points);
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, cum, len: cum[cum.length - 1], parts: [], hidden: null };
  }
  function pointAt(route, d) {
    const { pts, cum } = route;
    for (let i = 1; i < pts.length; i++) {
      if (cum[i] >= d) {
        const t = (d - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1);
        return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
      }
    }
    return pts[pts.length - 1];
  }
  // Distance along an axis-aligned route to a point lying on it.
  function distAlong(route, [x, y]) {
    const { pts, cum } = route;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      const onX = ax === bx && Math.abs(x - ax) < 0.5 && y >= Math.min(ay, by) - 0.5 && y <= Math.max(ay, by) + 0.5;
      const onY = ay === by && Math.abs(y - ay) < 0.5 && x >= Math.min(ax, bx) - 0.5 && x <= Math.max(ax, bx) + 0.5;
      if (onX || onY) return cum[i - 1] + Math.hypot(x - ax, y - ay);
    }
    return -1;
  }
  function vertexDist(route, [x, y]) {
    const i = route.pts.findIndex(p => p[0] === x && p[1] === y);
    return i < 0 ? -1 : route.cum[i];
  }
  function strokeLine(g, points) {
    g.beginPath();
    points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
  }
  function junction(g, x, y) {
    g.beginPath();
    g.arc(x, y, Math.max(2, G * 0.1), 0, Math.PI * 2);
    g.fill();
  }

  // ---------- schematic symbols (vertical, centred on x,y) ----------
  function symbol(g, p) {
    const { x, y, type, dir } = p;
    const h = p.L / 2, a = G * 0.3;
    g.beginPath();
    if (type === 'R') {
      g.moveTo(x, y - h); g.lineTo(x, y - h * 0.7);
      const n = 6, step = (h * 1.4) / n;
      for (let i = 0; i < n; i++) g.lineTo(x + (i % 2 ? -a : a), y - h * 0.7 + step * (i + 0.5));
      g.lineTo(x, y + h * 0.7); g.lineTo(x, y + h);
    } else if (type === 'C') {
      const gap = G * 0.16;
      g.moveTo(x, y - h); g.lineTo(x, y - gap);
      g.moveTo(x - a * 1.5, y - gap); g.lineTo(x + a * 1.5, y - gap);
      g.moveTo(x - a * 1.5, y + gap); g.lineTo(x + a * 1.5, y + gap);
      g.moveTo(x, y + gap); g.lineTo(x, y + h);
    } else if (type === 'L') {
      g.moveTo(x, y - h); g.lineTo(x, y - h * 0.6);
      const n = 4, r = (h * 1.2) / (n * 2);
      for (let i = 0; i < n; i++) {
        const cy = y - h * 0.6 + r * (2 * i + 1);
        g.moveTo(x, cy - r);
        g.arc(x, cy, r, -Math.PI / 2, Math.PI / 2, false);
      }
      g.moveTo(x, y + h * 0.6); g.lineTo(x, y + h);
    } else {
      // Diode / LED: the triangle points the way conventional current flows.
      const t = G * 0.4, base = y - dir * t * 0.6, tip = y + dir * t * 0.6;
      g.moveTo(x, y - h); g.lineTo(x, Math.min(base, tip));
      g.moveTo(x, Math.max(base, tip)); g.lineTo(x, y + h);
      g.moveTo(x - t, base); g.lineTo(x + t, base); g.lineTo(x, tip); g.closePath();
      g.moveTo(x - t, tip); g.lineTo(x + t, tip);
      if (type === 'LED') {
        for (const off of [-0.35, 0.35]) {
          const sx = x + t * 1.1, sy = y + off * t * 2 - t * 0.2, ex = sx + t * 0.9, ey = sy - t * 0.9;
          g.moveTo(sx, sy); g.lineTo(ex, ey);
          g.moveTo(ex, ey); g.lineTo(ex - t * 0.45, ey + t * 0.05);
          g.moveTo(ex, ey); g.lineTo(ex - t * 0.05, ey + t * 0.45);
        }
      }
    }
    g.stroke();
  }

  // ---------- layout ----------
  function label(g, text, x, y, align = 'left') {
    g.textAlign = align;
    g.fillText(text, x, y);
  }
  function nextName(type) {
    const prefix = PREFIX[type] || type;
    counters[prefix] = (counters[prefix] || 0) + 1;
    return prefix + counters[prefix];
  }

  function addBranch(g, x, yTop, yBottom, down) {
    const jog = Math.random() < 0.35;
    const dx = jog ? G * ri(1, 3) : 0;
    let pts, seg;
    if (jog) {
      const yJ = snap(yTop + (yBottom - yTop) * rnd(0.22, 0.34));
      pts = [[x, yTop], [x, yJ], [x + dx, yJ], [x + dx, yBottom]];
      seg = 2;
    } else {
      pts = [[x, yTop], [x, yBottom]];
      seg = 0;
    }
    const px = pts[seg][0], ay = pts[seg][1], by = pts[seg + 1][1];
    const L = G * 2, h = L / 2;
    const cy = snap((ay + by) / 2);
    const type = pick(['R', 'R', 'R', 'C', 'C', 'D', 'LED', 'LED', 'L']);
    const part = { x: px, y: cy, type, dir: down ? 1 : -1, L, glow: 0 };

    strokeLine(g, pts.slice(0, seg + 1).concat([[px, cy - h]]));
    strokeLine(g, [[px, cy + h]].concat(pts.slice(seg + 1)));
    g.strokeStyle = COLOR.part; symbol(g, part); g.strokeStyle = COLOR.wire;
    g.fillStyle = COLOR.text;
    const value = pick(VALUES[type]);
    label(g, nextName(type), px + G * 0.75, cy - 2);
    if (value) label(g, value, px + G * 0.75, cy + G * 0.5);
    g.fillStyle = COLOR.dot;
    junction(g, pts[0][0], pts[0][1]);
    junction(g, pts[pts.length - 1][0], pts[pts.length - 1][1]);

    const path = down ? pts.slice() : pts.slice().reverse();
    const fromY = down ? yTop : yBottom, toY = down ? yBottom : yTop;
    const start = [clampX(path[0][0] + G * ri(-8, 8)), fromY];
    const end = [clampX(path[path.length - 1][0] + G * ri(-8, 8)), toY];
    const route = makeRoute([start, ...path, end]);
    route.parts.push({ part, d: distAlong(route, [px, cy]) });
    routes.push(route);
    parts.push(part);
    return dx;
  }

  function addChip(g, x, yTop, yBottom, down) {
    const w = G * ri(4, 6);
    const top = snap(yTop + (yBottom - yTop) * 0.32), bottom = snap(yBottom - (yBottom - yTop) * 0.32);
    const chip = { x, y: top, w, h: bottom - top, glow: 0, name: pick(CHIPS), ref: nextName('U') };
    g.strokeStyle = COLOR.part;
    g.strokeRect(x, top, w, bottom - top);
    g.fillStyle = COLOR.text;
    label(g, chip.name, x + w / 2, top + (bottom - top) / 2 + 4, 'center');
    label(g, chip.ref, x + w + 4, top - 4);

    const slots = [];
    for (let px = x + G; px <= x + w - G; px += G) slots.push(px);
    const shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
    const topPins = shuffle(slots).slice(0, Math.min(slots.length, ri(1, 3)));
    const bottomPins = shuffle(slots).slice(0, Math.min(slots.length, ri(1, 3)));
    g.strokeStyle = COLOR.wire;
    slots.forEach(px => {
      if (topPins.includes(px)) strokeLine(g, [[px, top], [px, yTop]]);
      else strokeLine(g, [[px, top], [px, top - G * 0.5]]);
      if (bottomPins.includes(px)) strokeLine(g, [[px, bottom], [px, yBottom]]);
      else strokeLine(g, [[px, bottom], [px, bottom + G * 0.5]]);
    });
    g.fillStyle = COLOR.dot;
    topPins.forEach(px => junction(g, px, yTop));
    bottomPins.forEach(px => junction(g, px, yBottom));

    topPins.forEach(pt => {
      const pb = pick(bottomPins);
      const geo = [[pt, yTop], [pt, top], [pb, bottom], [pb, yBottom]];
      const path = down ? geo : geo.slice().reverse();
      const fromY = down ? yTop : yBottom, toY = down ? yBottom : yTop;
      const route = makeRoute([[clampX(path[0][0] + G * ri(-8, 8)), fromY], ...path, [clampX(path[3][0] + G * ri(-8, 8)), toY]]);
      const a = vertexDist(route, down ? [pt, top] : [pb, bottom]);
      const b = vertexDist(route, down ? [pb, bottom] : [pt, top]);
      route.hidden = { from: a, to: b, chip };
      routes.push(route);
    });
    chips.push(chip);
    return x + w + G * ri(3, 5);
  }

  function build() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = Math.max(innerHeight, screen.height || 0);
    G = W < 600 ? 20 : 24;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    routes = []; parts = []; chips = []; counters = {};
    layer = document.createElement('canvas');
    layer.width = canvas.width; layer.height = canvas.height;
    const g = layer.getContext('2d');
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.lineWidth = 1.2;
    g.lineCap = 'square';
    g.font = `${W < 600 ? 9 : 10}px Inter, system-ui, sans-serif`;

    const band = snap(W < 600 ? 180 : 216);
    const rails = [];
    for (let y = snap(G * 2.5); y < H + band; y += band) rails.push(y);

    // Power rails: +5V and GND alternate, so current always flows from + to GND.
    rails.forEach((y, i) => {
      g.strokeStyle = COLOR.wire;
      strokeLine(g, [[-G, y], [W + G, y]]);
      g.fillStyle = COLOR.text;
      label(g, i % 2 ? 'GND' : '+5V', 6, y - 5);
      for (let k = 0; k < 3; k++) {
        const x1 = snap(rnd(0, W)), x2 = clampX(x1 + G * ri(10, 30) * (Math.random() < 0.5 ? -1 : 1));
        routes.push(makeRoute([[x1, y], [x2, y]]));
      }
    });

    for (let b = 0; b < rails.length - 1; b++) {
      const yTop = rails[b], yBottom = rails[b + 1];
      const down = b % 2 === 0;
      let x = snap(rnd(G * 3, G * 7));
      while (x < W - G * 2) {
        g.strokeStyle = COLOR.wire;
        if (Math.random() < 0.15 && x + G * 7 < W) x = addChip(g, x, yTop, yBottom, down);
        else x += addBranch(g, x, yTop, yBottom, down) + G * ri(4, 8);
      }
    }

    pulses = [];
    syncPulses(true);
    if (still) draw(0);
  }

  // ---------- current ----------
  function newPulse(scatter) {
    const route = pick(routes);
    return { route, d: scatter ? rnd(0, route.len) : 0, v: rnd(110, 190), trail: rnd(34, 56), wait: scatter ? 0 : rnd(0.1, 1.6), oneShot: false };
  }
  function syncPulses(scatter) {
    const regular = pulses.filter(p => !p.oneShot);
    while (regular.length < settings.count) { const p = newPulse(scatter); pulses.push(p); regular.push(p); }
    while (regular.length > settings.count) { const p = regular.pop(); pulses.splice(pulses.indexOf(p), 1); }
  }

  function drawPulse(p) {
    const r = p.route;
    const step = 2;
    for (let k = Math.floor(p.trail / step); k >= 0; k--) {
      const d = p.d - k * step;
      if (d < 0 || d > r.len) continue;
      if (r.hidden && d > r.hidden.from && d < r.hidden.to) continue;
      let alpha = 1 - k / (p.trail / step);
      for (const { part, d: pd } of r.parts) if (Math.abs(d - pd) < part.L / 2) alpha *= 0.35;
      const [x, y] = pointAt(r, d);
      const size = k === 0 ? 24 : 4 + 8 * alpha;
      ctx.globalAlpha = k === 0 ? alpha : alpha * 0.55;
      ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
  }

  function glowParts(dt) {
    for (const part of parts) {
      if (part.glow <= 0) continue;
      const colour = part.type === 'LED' ? '#F5800A' : part.type === 'R' ? 'rgba(245,160,80,.95)' : '#8cc4ff';
      ctx.save();
      ctx.globalAlpha = part.glow;
      ctx.strokeStyle = colour;
      ctx.lineWidth = 1.6;
      ctx.shadowColor = colour;
      ctx.shadowBlur = 10;
      symbol(ctx, part);
      ctx.restore();
      if (part.type === 'LED') {
        const s = G * 3.2 * part.glow;
        ctx.globalAlpha = part.glow * 0.9;
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(ledSprite, part.x - s / 2, part.y - s / 2, s, s);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
      part.glow = Math.max(0, part.glow - dt * (part.type === 'LED' ? 0.7 : 1.3));
    }
    for (const chip of chips) {
      if (chip.glow <= 0) continue;
      ctx.save();
      ctx.globalAlpha = chip.glow;
      ctx.strokeStyle = '#8cc4ff';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#378ADD';
      ctx.shadowBlur = 12;
      ctx.strokeRect(chip.x, chip.y, chip.w, chip.h);
      ctx.restore();
      chip.glow = Math.max(0, chip.glow - dt * 1.2);
    }
  }

  function draw(dt) {
    if (!layer) return;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(layer, 0, 0, W, H);
    if (still) return;
    for (const p of pulses) {
      if (p.wait > 0) { p.wait -= dt; continue; }
      p.d += p.v * settings.speed * dt;
      for (const { part, d } of p.route.parts) if (Math.abs(p.d - d) < part.L / 2) part.glow = 1;
      if (p.route.hidden && p.d > p.route.hidden.from && p.d < p.route.hidden.to) p.route.hidden.chip.glow = 1;
    }
    glowParts(dt);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of pulses) if (p.wait <= 0) drawPulse(p);
    for (const rp of ripples) {
      rp.t += dt;
      const k = rp.t / 0.6;
      ctx.globalAlpha = Math.max(0, 1 - k);
      ctx.strokeStyle = '#8cc4ff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, 4 + 22 * k, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ripples = ripples.filter(rp => rp.t < 0.6);
    // Finished pulses start again on a new wire.
    pulses = pulses.filter(p => !(p.oneShot && p.d - p.trail > p.route.len));
    for (const p of pulses) if (!p.oneShot && p.d - p.trail > p.route.len) Object.assign(p, newPulse(false));
  }

  function frame(now) {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    if (!paused && !document.hidden) draw(dt);
    requestAnimationFrame(frame);
  }

  // ---------- tap or click a wire ----------
  function nearestOnRoute(route, x, y) {
    let best = { dist: Infinity, d: 0 };
    const { pts, cum } = route;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len2));
      const px = ax + dx * t, py = ay + dy * t, dist = Math.hypot(x - px, y - py);
      if (dist < best.dist) best = { dist, d: cum[i - 1] + Math.sqrt(len2) * t, x: px, y: py };
    }
    return best;
  }
  addEventListener('pointerdown', event => {
    if (still || event.button > 0 || event.target.closest('a,button,input,label,select,textarea,header,footer,article,figure,pre,p,h1,h2,h3,h4,li,dt,dd,img,.circuit-play')) return;
    let best = null;
    for (const route of routes) {
      if (route.hidden) continue;
      const hit = nearestOnRoute(route, event.clientX, event.clientY);
      if (!best || hit.dist < best.dist) best = { ...hit, route };
    }
    if (!best || best.dist > 36) return;
    ripples.push({ x: best.x, y: best.y, t: 0 });
    pulses.push({ route: best.route, d: best.d, v: 170, trail: 50, wait: 0, oneShot: true });
  }, { passive: true });

  function start() {
    if (running) return;
    running = true;
    last = 0;
    requestAnimationFrame(frame);
  }

  // ---------- "Play with the circuit" controls ----------
  {
    // The hero hint only shows when tapping really works (no reduced motion).
    const hint = document.querySelector('[data-hint]');
    if (hint && !reduceMotion) {
      if (matchMedia('(hover: none)').matches) hint.textContent = 'Tap a wire in the background to send current along it.';
      hint.hidden = false;
    }
    const play = document.createElement('div');
    play.className = 'circuit-play';
    play.innerHTML = `
      <div class="circuit-panel" id="circuitPanel" hidden>
        <p class="circuit-panel-title">Play with the circuit</p>
        <p class="circuit-panel-note">Tap or click a wire to send current along it.</p>
        ${reduceMotion ? '<p class="circuit-panel-note" id="circuitStill">Your device asks for less motion, so the circuit starts still. Press Play to turn it on.</p>' : ''}
        <label>Current <input type="range" id="circuitCount" min="0" max="30" step="1"></label>
        <label>Speed <input type="range" id="circuitSpeed" min="0.3" max="2.5" step="0.1"></label>
        <div class="circuit-panel-actions">
          <button type="button" id="circuitPause">Pause</button>
          <button type="button" id="circuitNew">New circuit</button>
          <button type="button" id="circuitReset">Reset</button>
        </div>
      </div>
      <button type="button" class="circuit-toggle" aria-label="Play with the circuit" aria-expanded="false" aria-controls="circuitPanel">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>
        <span>Play with the circuit</span>
      </button>`;
    document.body.appendChild(play);
    const panel = play.querySelector('#circuitPanel');
    const toggle = play.querySelector('.circuit-toggle');
    const count = play.querySelector('#circuitCount');
    const speed = play.querySelector('#circuitSpeed');
    const pause = play.querySelector('#circuitPause');
    const showValues = () => { count.value = settings.count; speed.value = settings.speed; };
    showValues();
    if (still) pause.textContent = 'Play';
    toggle.addEventListener('click', () => {
      const open = panel.hidden;
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
    });
    count.addEventListener('input', () => { settings.count = +count.value; syncPulses(false); save(); });
    speed.addEventListener('input', () => { settings.speed = +speed.value; save(); });
    pause.addEventListener('click', () => {
      if (still) {
        still = false;
        paused = false;
        const note = play.querySelector('#circuitStill');
        if (note) note.remove();
        start();
      } else paused = !paused;
      pause.textContent = paused ? 'Play' : 'Pause';
    });
    play.querySelector('#circuitNew').addEventListener('click', build);
    play.querySelector('#circuitReset').addEventListener('click', () => {
      Object.assign(settings, DEFAULTS);
      try { localStorage.removeItem(STORE); } catch (error) { /* ignore */ }
      showValues();
      syncPulses(false);
    });
  }

  let lastWidth = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === lastWidth) return;
    lastWidth = innerWidth;
    clearTimeout(build.timer);
    build.timer = setTimeout(build, 200);
  });
  document.addEventListener('visibilitychange', () => { last = 0; });

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(build);
  if (!still) start();
})();
