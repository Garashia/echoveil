import { NEED } from './flight.js';

// Reconstruct just the parts touched by the expanding calls. The chart is
// painted on demand when paused, without exposing the unvisited cave.
export function drawChart(canvas, g) {
  const c = canvas.getContext('2d');
  const l = g.level,
    w = l.length;
  canvas.width = 1260;
  canvas.height = 224;
  c.scale(1260 / w, 224 / 740);
  c.translate(0, 70);
  c.fillStyle = '#010617';
  c.fillRect(0, -70, w, 740);
  c.fillStyle = '#192945';
  for (let x = 60; x < w; x += 100) for (let y = 30; y < 600; y += 100) c.fillRect(x, y, 10, 10);
  const visible = new Path2D();
  for (const pulse of g.scanned.values()) {
    const r = Math.min(464, 680 * (g.time - pulse.time));
    visible.moveTo(pulse.x + r, pulse.y);
    visible.arc(pulse.x, pulse.y, r, 0, Math.PI * 2);
  }
  c.save();
  c.clip(visible);
  const cave = new Path2D();
  const shape = (points) => {
    cave.moveTo(points[0].x, points[0].y);
    for (const p of points) cave.lineTo(p.x, p.y);
    cave.closePath();
  };
  shape([...l.ceiling, ...[...l.floor].reverse()]);
  l.islands.forEach(shape);
  c.fillStyle = '#102f56';
  c.fill(cave, 'evenodd');
  c.lineWidth = 10;
  c.strokeStyle = '#3da6d6';
  c.stroke(cave);
  for (const { from, to } of l.zones) {
    c.fillStyle = '#d4311c55';
    c.fillRect(from, 0, to - from, 600);
  }
  for (const { x, y, r } of l.cover) {
    c.fillStyle = '#237dc8';
    c.strokeStyle = '#84f9ff';
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }
  for (const [i, p] of l.checkpoints.entries()) {
    c.save();
    c.translate(p.x, p.y);
    c.rotate(Math.PI * 0.25);
    c.fillStyle = i <= g.checkpoint ? '#c0fcff' : '#52b0ec';
    c.fillRect(-29, -29, 58, 58);
    c.restore();
  }
  for (const [i, m] of l.moths.entries()) {
    c.beginPath();
    c.arc(m.x, m.y, 33, 0, Math.PI * 2);
    if (!g.taken.has(i)) {
      c.fillStyle = '#ffcf55';
      c.fill();
    } else {
      c.strokeStyle = '#7d7354';
      c.stroke();
    }
  }
  c.restore();
  c.lineWidth = 14;
  c.strokeStyle = g.taken.size >= NEED ? '#78f8ff' : '#6f788e';
  c.strokeRect(l.goal.x - 30, l.goal.y - 52, 60, 104);
  c.fillStyle = '#fff';
  c.strokeStyle = '#02081e';
  c.lineWidth = 16;
  c.beginPath();
  c.moveTo(g.p.x + 64, g.p.y);
  c.lineTo(g.p.x - 48, g.p.y - 53);
  c.lineTo(g.p.x - 24, g.p.y);
  c.lineTo(g.p.x - 48, g.p.y + 53);
  c.closePath();
  c.stroke();
  c.fill();
}
