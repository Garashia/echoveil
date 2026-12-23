import { section } from './levels.js';
import { clamp } from './flight.js';
import { reached } from './cavern.js';

// Horizontal travel is displayed as a ribbon in the pause menu. Obstacles
// appear only inside footprints previously recorded by the bat's calls.
export function drawChart(canvas, g) {
  const c = canvas.getContext('2d'),
    l = g.level;
  canvas.width = 1200;
  canvas.height = 228;
  c.scale(1200 / l.length, 1);
  c.fillStyle = '#041017';
  c.fillRect(0, 0, l.length, 228);
  for (const w of g.memory) {
    const r = Math.min(w.r, (g.time - w.time) * 52);
    c.fillStyle = '#144256';
    c.fillRect(w.s - r, 16, r * 2, 196);
  }
  for (const z of l.zones) {
    c.fillStyle = '#fb873f47';
    c.fillRect(z.from, 16, z.to - z.from, 196);
  }
  c.scale(l.length / 1200, 1);
  const x = (s) => (1200 * s) / l.length;
  for (const q of l.spires) {
    if (!g.memory.some((w) => Math.abs(q.s - w.s) < Math.min(w.r, (g.time - w.time) * 52))) continue;
    c.fillStyle = '#04151d';
    const y = q.up ? 212 : 16;
    c.beginPath();
    c.moveTo(x(q.s - q.r), y);
    c.lineTo(x(q.s), y + ((q.up ? -1 : 1) * 95 * q.h) / section(l, q.s).ry);
    c.lineTo(x(q.s + q.r), y);
    c.fill();
  }
  for (const [i, m] of l.moths.entries()) {
    if (
      l.forest
        ? !g.discovered.has(m)
        : m.s > g.p.s + 18 &&
          !g.memory.some((w) => Math.abs(m.s - w.s) < Math.min(w.r, (g.time - w.time) * 52))
    )
      continue;
    c.fillStyle = g.taken.has(i) ? '#706345' : '#ffcf6e';
    c.beginPath();
    c.arc(x(m.s), 114 - (m.y - section(l, m.s).y) * 13, 10, 0, Math.PI * 2);
    c.fill();
  }
  for (const q of l.snakes) {
    if (!g.discovered.has(q)) continue;
    c.fillStyle = '#ff846b';
    c.beginPath();
    c.moveTo(x(q.s) - 14, 202);
    c.lineTo(x(q.s) + 14, 202);
    c.lineTo(x(q.s), 169);
    c.closePath();
    c.fill();
  }
  for (const q of l.checkpoints) {
    c.save();
    c.translate(x(q.s), 35);
    c.rotate(Math.PI * 0.25);
    c.fillStyle = '#9efbfc';
    c.fillRect(-10, -10, 20, 20);
    c.restore();
  }
  const ax = x(g.p.s),
    ay = 114 - (90 * (g.p.y - section(l, g.p.s).y)) / section(l, g.p.s).ry;
  c.fillStyle = '#ffffff7a';
  c.fillRect(ax - 1.5, 0, 3, 228);
  c.beginPath();
  c.moveTo(ax + 22, ay);
  c.lineTo(ax - 13, ay + 15);
  c.lineTo(ax - 13, ay - 15);
  c.closePath();
  c.fillStyle = 'white';
  c.fill();
}

// Cross-section of the next measured rock. Empty space is never invented
// beyond the most recent return. The small white chevron is the player's track.
export function radar(c, g) {
  const { p, level: l } = g;
  c.clearRect(0, 0, 320, 304);
  c.save();
  c.translate(160, 125);
  const a = section(l, p.s),
    ux = (p.x - a.x) / a.rx,
    uy = (p.y - a.y) / a.ry;
  const at = l.spires.find((q) => q.s >= p.s - 1.7);
  const depth = at?.s ?? p.s;
  const snake = g.nextSnake;
  const seen = snake && g.scanned(snake);
  let show = false;
  c.beginPath();
  c.ellipse(0, 0, 134, 108, 0, 0, Math.PI * 2);
  c.fillStyle = '#031119a6';
  c.fill();
  c.lineWidth = 2.6;
  c.strokeStyle = '#bee3eb87';
  c.stroke();
  c.save();
  c.clip();
  c.fillStyle = '#9bcbd53b';
  c.fillRect(0, -105, 1.8, 210);
  c.fillRect(-132, 0, 264, 1.8);
  if (l.forest) {
    c.fillStyle = g.inRed ? '#59f3ff48' : '#59f3ff21';
    c.fillRect(-134, 26, 268, 100);
    c.fillStyle = '#74fff8';
    c.fillRect(-134, 26, 268, 2);
    if (seen) {
      const a = section(l, snake.s),
        x = ((snake.x - a.x) / a.rx) * 134,
        r = (g.strikeRange(snake) * 134) / a.rx;
      c.fillStyle = g.agitated(snake) ? '#ff2927eb' : '#ff5e44c7';
      c.fillRect(x - r, 26, 2 * r, 92);
      c.strokeStyle = '#ffac85';
      c.lineWidth = 4;
      c.strokeRect(x - r, 26, 2 * r, 92);
    }
  } else if (at && !g.overload) {
    for (const q of l.spires) {
      if (Math.abs(q.s - depth) > 3) continue;
      const sec = section(l, q.s);
      const alpha = reached(g, { s: q.s, x: q.x, y: sec.y });
      if (!alpha) continue;
      show = true;
      const x = ((q.x - sec.x) / sec.rx) * 134,
        y = (-(q.y - sec.y) / sec.ry) * 108,
        r = (q.r / sec.rx) * 134;
      const tip = y + (((q.up ? -1 : 1) * q.h) / sec.ry) * 108;
      c.globalAlpha = alpha;
      c.beginPath();
      c.moveTo(x - r * 1.15, y + (q.up ? 1 : -1) * 23);
      c.lineTo(x, tip);
      c.lineTo(x + r * 1.15, y + (q.up ? 1 : -1) * 23);
      c.closePath();
      c.fillStyle = '#80d4eaaa';
      c.fill();
      c.strokeStyle = '#b3f2ff';
      c.lineWidth = 3;
      c.stroke();
    }
  }
  c.globalAlpha = 1;
  const gold = l.moths.find(
    (m, i) => !g.taken.has(i) && m.s >= p.s && (l.forest ? g.scanned(m) : m.s - p.s < 19),
  );
  if (gold) {
    const o = section(l, gold.s);
    c.beginPath();
    c.arc(((gold.x - o.x) / o.rx) * 134, ((o.y - gold.y) / o.ry) * 108, 8, 0, Math.PI * 2);
    c.fillStyle = '#ffcd62';
    c.fill();
  }
  c.restore();
  c.save();
  c.translate(ux * 134, -uy * 108);
  c.beginPath();
  c.moveTo(-15, 9);
  c.lineTo(0, -11);
  c.lineTo(15, 9);
  c.lineTo(0, 3);
  c.closePath();
  c.fillStyle = '#fff';
  c.lineWidth = 4;
  c.strokeStyle = '#03141f';
  c.stroke();
  c.fill();
  c.restore();
  c.textAlign = 'center';
  c.fillStyle = '#dceff5';
  c.font = '500 33px system-ui';
  c.fillText(
    l.forest
      ? seen
        ? 'ヘビ ' + Math.ceil(snake.s - p.s) + ' m'
        : g.inRed && !g.low
          ? '低空へ ↓'
          : gold
            ? '金色の蛾'
            : g.warning && !g.overload
              ? '短音で確認'
              : '未探知'
      : show
        ? '岩柱 ' + Math.max(0, Math.ceil(depth - p.s)) + ' m'
        : '反響なし',
    0,
    161,
  );
  c.restore();
}
