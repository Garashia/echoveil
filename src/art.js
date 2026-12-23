import alea from 'alea';
import { drawBat, drawMoth, drawCrystal, drawHawk } from './sprites.js';
import { clamp, NEED, distance, HUNT_TIME } from './flight.js';

const TAU = Math.PI * 2;
const random = alea('starfall');
const dust = Array.from({ length: 158 }, () => [random(), random(), random(), random() * TAU]);

// Original 16-row title lettering with stepped corners, icy highlights and erosion.
export function wordmark(canvas) {
  const c = canvas.getContext('2d');
  const glyphs = {
    E: [11, (x, y) => x < 4 || y < 3 || y > 12 || (y >= 6 && y <= 8 && x < 10)],
    C: [12, (x, y) => x < 4 || y < 3 || y > 12 || (x > 7 && (y < 5 || y > 10))],
    H: [12, (x, y) => x < 4 || x > 7 || (y >= 6 && y <= 8)],
    O: [13, (x, y) => x < 4 || x > 8 || y < 3 || y > 12],
    V: [
      14,
      (x, y) => {
        const a = Math.min(x, 13 - x);
        const i = Math.floor(Math.max(0, y - 4) / 2);
        return a >= i && (a < i + 4 || y > 9);
      },
    ],
    I: [6, (x, y) => (x >= 1 && x <= 4) || y < 2 || y > 13],
    L: [11, (x, y) => x < 4 || y > 12],
  };
  const letters = [...'ECHOVEIL'];
  const w = letters.reduce((a, b) => a + glyphs[b][0] + 2, 0);
  canvas.width = w * 2;
  canvas.height = 40;
  const bits = [];
  let left = 1;
  for (const char of letters) {
    const [n, fill] = glyphs[char];
    for (let x = 0; x < n; x++)
      for (let y = 0; y < 16; y++) {
        if (!fill(x, y)) continue;
        if ('CO'.includes(char)) {
          const u = Math.min(x, n - 1 - x),
            v = Math.min(y, 15 - y);
          if (u + v < 2) continue;
        }
        if ((char === 'O' || char === 'C') && (x === 3 || x === n - 4) && (y === 3 || y === 12)) continue;
        bits.push([(x + left) * 2, 2 + y * 2]);
      }
    left += n + 2;
  }
  const rand = alea('echo');
  for (const [dy, color] of [
    [5, '#020b27'],
    [3, '#1551a8'],
    [2, '#3b99df'],
  ]) {
    c.fillStyle = color;
    for (const [x, y] of bits) c.fillRect(x, y + dy, 2, 2);
  }
  const colors = [
    '#ffffff',
    '#f4feff',
    '#e4fdff',
    '#d1f7ff',
    '#baf2ff',
    '#a8ecff',
    '#83e8ff',
    '#66deff',
    '#36bbfa',
  ];
  for (const [x, y] of bits) {
    const band = clamp(Math.floor((y - 5) / 3.6 + (rand() - 0.5) * Math.max(0, y - 15) * 0.075), 0, 8);
    c.fillStyle = colors[band];
    c.fillRect(x, y, 2, 2);
    if (y > 20 && rand() < 0.25) {
      c.fillStyle = colors[Math.max(0, band - 2)];
      c.fillRect(x + 1, y, 1, 1);
    }
    if (y === 32 && rand() < 0.2) {
      c.fillStyle = '#4ebdff';
      c.fillRect(x, 34, 1, 1 + Math.floor(rand() * 3));
    }
  }
}

export function halo(c, x, y, r, rgb, power = 0.5) {
  const grad = c.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, 'rgba(' + rgb + ',' + power + ')');
  grad.addColorStop(0.4, 'rgba(' + rgb + ',' + power * 0.38 + ')');
  grad.addColorStop(1, 'rgba(' + rgb + ',0)');
  c.fillStyle = grad;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
function star(c, x, y, s, col) {
  c.fillStyle = col;
  c.fillRect(Math.round(x - s * 0.5), Math.round(y - s * 3.5), s, 7 * s);
  c.fillRect(Math.round(x - 2.5 * s), Math.round(y - s * 0.5), 5 * s, s);
  c.fillRect(Math.round(x - 1.5 * s), Math.round(y - 1.5 * s), s * 3, s * 3);
  c.fillStyle = 'white';
  c.fillRect(x - s * 0.5, y - s * 0.5, s, s);
}
function circle(c, x, y, r, color, width = 1) {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
export function titleArt(c, w, h, clock, reduced) {
  const t = reduced ? 0.2 : clock,
    portrait = w <= h;
  const x = w / 2,
    y = h * (portrait ? (h <= 680 ? 0.445 : 0.46) : 0.475) + Math.sin(t * 1.76) * h * 0.006;
  const size = Math.min(portrait ? w * 0.48 : w * 0.36, h * (portrait ? 0.245 : 0.296), 342);
  const unit = clamp(h / 455, 1, 3);
  halo(c, x, y, size * 0.89, '0,112,248', 0.37);
  c.save();
  c.translate(x, y);
  for (let i = 0; i < 5; i++) {
    const phase = (t * 0.35 + i / 5) % 1;
    const r = size * (0.225 + phase * 0.94);
    const a = Math.sin(phase * Math.PI) ** 1.15 * 0.69;
    const extent = 0.36 + phase * 0.27;
    c.lineWidth = Math.max(1.3, unit * (1.52 - phase));
    for (const angle of [0, Math.PI]) {
      const gr = c.createLinearGradient(0, -r * Math.sin(extent), 0, r * Math.sin(extent));
      gr.addColorStop(0, 'rgba(48,180,255,0)');
      gr.addColorStop(0.5, 'rgba(82,233,255,' + a + ')');
      gr.addColorStop(1, 'rgba(48,180,255,0)');
      c.beginPath();
      c.arc(0, 0, r, angle - extent, angle + extent);
      c.strokeStyle = gr;
      c.stroke();
    }
  }
  c.restore();
  for (const [u, v, s, a] of dust) {
    const px = u * w + Math.cos(t * 0.42 + a) * 9;
    const py = (v * h + h - ((t * (1 + s * 4)) % h)) % h;
    const glow = (0.6 + 0.4 * Math.sin(t + a)) * (0.14 + 0.84 * s);
    const sz = Math.max(1, Math.round(s * unit * 1.38));
    c.globalAlpha = glow;
    if (s > 0.82) halo(c, px, py, sz * 4, '20,190,255', 0.4);
    if (s > 0.958) star(c, px, py, Math.max(1, sz * 0.62), '#56d9ff');
    else {
      c.fillStyle = s > 0.78 ? '#9cfaff' : '#44caff';
      c.fillRect(px, py, sz, sz);
    }
  }
  c.globalAlpha = 1;
  const flutter = 0.014 * Math.sin(t * 3.1) + 0.004 * Math.cos(t * 2.3);
  drawBat(c, x, y, size, flutter, 0.018 * Math.sin(t * 1.8));
  for (const [side, dy, scale, phase] of [
    [-1, 0.12, 0.109, 0],
    [1, -0.19, 0.097, 2.2],
  ]) {
    const mx = x + side * (size * 0.907 + Math.cos(t * 0.66 + phase) * size * 0.064);
    const my = y + dy * size + Math.sin(t * 1.3 + phase) * size * 0.042;
    const r = size * scale;
    halo(c, mx, my, r * 1.9, '252,156,39', 0.32);
    for (let j = 1; j <= 5; j++) {
      c.globalAlpha = 0.75 - j * 0.11;
      c.fillStyle = '#ffd57a';
      c.fillRect(mx + side * (j * 5), my + 6 * Math.sin(t * 3 + j) + j * 2, unit, unit);
    }
    c.globalAlpha = 1;
    drawMoth(c, mx, my, r, t * 0.45 + phase);
  }
}

export class Actors {
  constructor() {
    this.particles = [];
    this.trail = [];
  }
  burst(p, color) {
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * TAU,
        s = 22 + Math.random() * 87;
      this.particles.push({
        x: p.x,
        y: p.y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        t: 0.38 + Math.random() * 0.64,
        color,
      });
    }
  }
  paint(c, g, cam, t, dt, reduced) {
    const { p, level: l } = g;
    const vis = (x) => x > cam.x - 150 && x < cam.x + cam.w + 150;
    const a = reduced ? 0 : t;
    c.save();
    c.scale(cam.s, cam.s);
    c.translate(-cam.x, -cam.y);
    for (const [u, v, s, b] of dust) {
      const x = ((u * 1536 + Math.sin(a * 0.5 + b) * 8 - cam.x * 0.32 + 4096 * 1536) % 1536) + cam.x;
      const y = 600 * v + Math.sin(a * 0.7 + b) * 8;
      c.globalAlpha = s * (0.41 + 0.25 * Math.cos(a * 1.4 + b));
      c.fillStyle = s > 0.76 ? '#64ddff' : '#327abf';
      c.fillRect(x, y, 1 + s * 1.5, 1 + s * 1.5);
    }
    c.globalAlpha = 1;
    for (const { from, to } of l.zones) {
      if (to < cam.x || from > cam.x + cam.w) continue;
      const fog = c.createLinearGradient(0, 0, 0, 600);
      fog.addColorStop(0, '#a62a2359');
      fog.addColorStop(0.5, '#64110d19');
      fog.addColorStop(1, '#c4322035');
      c.fillStyle = fog;
      c.fillRect(from, 0, to - from, 600);
      for (const x of [from, to]) {
        c.strokeStyle = '#fa785688';
        c.lineWidth = 1.5;
        c.setLineDash([4, 9]);
        c.beginPath();
        c.moveTo(x, 55);
        c.lineTo(x, 545);
        c.stroke();
        c.setLineDash([]);
        if (vis(x)) {
          halo(c, x, 146, 39, '254,60,18', 0.5);
          c.fillStyle = '#ff9d70';
          c.font = 'bold 24px monospace';
          c.textAlign = 'center';
          c.fillText('!', x, 155);
        }
      }
      for (const h of l.cover) {
        if (h.x < from || h.x > to || !vis(h.x)) continue;
        const active = distance(p, h) <= h.r;
        halo(c, h.x, h.y, h.r * 1.4, '12,160,255', active ? 0.61 : 0.29);
        circle(c, h.x, h.y, h.r, active ? '#d5ffff' : '#52caff', 2);
        c.setLineDash([2, 9]);
        c.lineDashOffset = a * 10;
        circle(c, h.x, h.y, h.r - 6, '#60ddff99', 2);
        c.setLineDash([]);
        if (!active) {
          c.strokeStyle = '#96eaff';
          c.lineWidth = 2.3;
          c.beginPath();
          c.moveTo(h.x, h.y - 13);
          c.lineTo(h.x + 11, h.y - 9);
          c.quadraticCurveTo(h.x + 11, h.y + 6, h.x, h.y + 12);
          c.quadraticCurveTo(h.x - 11, h.y + 6, h.x - 11, h.y - 9);
          c.closePath();
          c.stroke();
        }
      }
    }
    for (const [i, m] of l.moths.entries()) {
      if (!vis(m.x) || g.taken.has(i)) continue;
      const d = distance(m, p);
      const intensity = clamp((540 - d) / 210, 0.15, 1);
      const x = m.x + Math.sin(a * 2 + i) * 5,
        y = m.y + Math.sin(a * 2.6 + i) * 7;
      c.globalAlpha = intensity;
      halo(c, x, y, 60, '255,170,30', 0.35);
      for (let j = 0; j < 6; j++) {
        const phase = a + (j * TAU) / 6;
        c.fillStyle = '#ffe080';
        c.fillRect(x + Math.sin(phase) * 21, y + Math.cos(phase * 1.5 + j) * 19, 1.5, 1.5);
      }
      drawMoth(c, x, y, 34, a + i);
      c.globalAlpha = 1;
    }
    for (const [i, m] of l.checkpoints.entries()) {
      if (!vis(m.x)) continue;
      const y = m.y + Math.sin(a * 2) * 3;
      halo(c, m.x, y, 70, '0,144,255', 0.4);
      drawCrystal(c, m.x, y, 32, a);
      if (g.checkpoint >= i) circle(c, m.x, y, 31, '#65f5ff99', 1.5);
    }
    if (vis(l.goal.x)) {
      const { x, y } = l.goal,
        open = g.taken.size >= NEED;
      halo(c, x, y, 107, open ? '72,237,255' : '255,162,51', 0.45);
      for (let j = 0; j < 4; j++) {
        c.setLineDash([6 + j * 3, 3 + j * 4]);
        c.lineDashOffset = (j % 2 ? -a : a) * 21;
        circle(c, x, y, 50 - j * 5, open ? '#8ffaff' : '#ae895e', 2);
      }
      c.setLineDash([]);
      c.fillStyle = open ? '#dcffff' : '#ffca7f';
      c.font = 'bold 19px monospace';
      c.textAlign = 'center';
      c.fillText(open ? '▶' : g.taken.size + '/3', x, y + 6);
    }
    if (dt > 0 && !g.fall && Math.hypot(p.vx, p.vy) > 34) this.trail.push({ ...p, t: 0.49 });
    for (const s of this.trail) {
      s.t -= dt;
      c.globalAlpha = clamp(s.t * 0.82);
      c.fillStyle = '#77d8ff';
      c.fillRect(s.x, s.y, 3, 3);
    }
    this.trail = this.trail.filter((q) => q.t > 0);
    c.globalAlpha = 1;
    const danger = clamp(g.danger / HUNT_TIME);
    let bx = p.x,
      by = p.y + Math.sin(a * 4) * 1.8;
    const taken = g.fall?.kind === 'caught';
    if (taken) {
      const q = clamp((g.fall.t - 0.13) / 1.28);
      bx -= q * q * 210;
      by -= q * q * 690;
    }
    if (danger > 0) {
      const k = 1 - danger;
      const hx = bx + k * Math.min(240, cam.w * 0.45),
        hy = by - 34 - k * Math.min(263, p.y - 22);
      c.globalAlpha = clamp(0.52 + danger * 0.6);
      halo(c, hx, hy, 96, '240,51,12', 0.32);
      drawHawk(c, hx, hy, 174, t * 0.8, -1);
      c.globalAlpha = 1;
    }
    if (g.fall?.kind !== 'crash') {
      halo(c, bx, by, 68, '31,135,255', 0.41);
      if (g.invincible > 0 && !taken && g.time > 1) {
        circle(c, bx, by, 34, '#70dfff99', 1.5);
        if (!reduced) c.globalAlpha = 0.72 + 0.28 * Math.sin(t * 30);
      }
      drawBat(c, bx, by, 69, t, taken ? Math.PI * 0.8 : clamp(p.vx / 800, -0.26, 0.26));
      c.globalAlpha = 1;
    }
    for (const s of this.particles) {
      s.t -= dt;
      s.x += dt * s.vx;
      s.y += dt * s.vy;
      s.vy += dt * 32;
      c.fillStyle = s.color;
      c.globalAlpha = clamp(s.t * 2);
      c.fillRect(s.x, s.y, 2 + s.t * 3, 2 + s.t * 3);
    }
    this.particles = this.particles.filter((q) => q.t > 0);
    c.globalAlpha = 1;
    c.restore();
    if (danger > 0 || g.fall) {
      const w = cam.s * cam.w,
        h = cam.s * cam.h;
      const vignette = c.createRadialGradient(
        w / 2,
        h / 2,
        h * 0.14,
        w / 2,
        h / 2,
        Math.hypot(w, h) * 0.54,
      );
      vignette.addColorStop(0, '#dc231b00');
      vignette.addColorStop(1, 'rgba(227,53,29,' + (0.06 + 0.37 * danger) + ')');
      c.fillStyle = vignette;
      c.fillRect(0, 0, w, h);
    }
  }
}
