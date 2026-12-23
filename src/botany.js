import alea from 'alea';

function sheet(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext('2d');
}

// Little clumps of leaves are rendered once, then scattered at different angles,
// depths and scales. All variation comes from the local seed.
export function plant(kind, seed = 0) {
  const rand = alea('moonwood', kind, seed);
  const between = (min, max) => min + (max - min) * rand();
  const fern = kind === 'fern',
    fir = kind === 'fir';
  const ctx = sheet(kind === 'oak' ? 768 : 512, fern ? 256 : 1024);
  const shade = ['#020c13', '#06161c', '#0a2327', '#103339', '#194852', '#27626b', '#3e8490', '#6eaab5'];
  function blade(c, x, y, dx, dy, width) {
    const m = width / (Math.abs(dx) + Math.abs(dy) + 0.001);
    const a = -dy * m,
      b = dx * m;
    c.moveTo(x, y);
    c.lineTo(x + dx * 0.39 + a, y + dy * 0.39 + b);
    c.lineTo(x + dx, y + dy);
    c.lineTo(x + dx * 0.52 - a, y + dy * 0.52 - b);
  }
  function trace(points, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.stroke();
  }
  // Tapered bark with a broken rim along the moon-facing edge.
  function wood(points, w, tip) {
    const n = points.length - 1;
    const left = [],
      right = [];
    for (let i = 0; i <= n; i++) {
      const [x, y] = points[i],
        a = points[Math.max(i - 1, 0)],
        b = points[Math.min(i + 1, n)];
      const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      const r = (w + ((tip - w) * i) / n) * between(0.85, 1.15);
      const dx = Math.sin(ang) * r,
        dy = -Math.cos(ang) * r;
      left.push([x + dx, y + dy]);
      right.push([x - dx, y - dy]);
    }
    ctx.fillStyle = '#061018';
    ctx.beginPath();
    for (const [x, y] of left) ctx.lineTo(x, y);
    for (let i = n; i >= 0; i--) ctx.lineTo(...right[i]);
    ctx.fill();
    if (w > 4) {
      const lit = left[0][0] + left[0][1] * 0.58 < right[0][0] + right[0][1] * 0.58 ? left : right;
      // Build a curved gradient from overlapping strips following the trunk.
      for (let j = 0; j < 4; j++) {
        ctx.fillStyle = '#41666d29';
        ctx.beginPath();
        const start = Math.floor(n * 0.14);
        for (let i = start; i <= n; i++) ctx.lineTo(...lit[i]);
        for (let i = n; i >= start; i--) {
          const [x, y] = points[i],
            t = j * 0.226;
          ctx.lineTo(x + (lit[i][0] - x) * t, y + (lit[i][1] - y) * t);
        }
        ctx.fill();
      }
      for (let i = 0; i < Math.min(21, w); i++) {
        const t = rand();
        const p = points.map(([x, y], k) => [
          x + (lit[k][0] - x) * t + between(-3, 3),
          y + (lit[k][1] - y) * t + between(-2, 2),
        ]);
        const start = Math.floor(rand() * (n - 1));
        trace(
          p.slice(start, start + 2 + Math.floor(rand() * (n - start))),
          t > 0.65 ? '#37626a84' : '#37525c61',
          between(0.5, 3),
        );
      }
      trace(lit, '#4d929e94', Math.min(2, w * 0.16));
      if (w > 9) {
        // Joint shadows and irregular shelves of bark break up the trunk.
        for (let k = 1; k < n; k++) {
          const [x, y] = points[k],
            [a, b] = lit[k];
          const r = Math.abs(a - x) + Math.abs(b - y);
          for (let j = 0; j < 3; j++) {
            const m = (1 + j) * 0.25;
            const xx = x + (a - x) * m,
              yy = y + (b - y) * m;
            trace(
              [
                [xx, yy],
                [xx + (b - y) * 0.64, yy - (a - x) * 0.64],
              ],
              '#020b1580',
              r * 0.055,
            );
          }
        }
      }
    }
  }

  if (fern) {
    function grass(palette, n, h) {
      for (let j = 0; j < palette.length; j++) {
        ctx.fillStyle = palette[j];
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const x = rand() * 512,
            y = between(252, 276);
          const f = Math.sin((Math.PI * x) / 512);
          const dx = between(-45, 45) * f,
            dy = -between(0.25, 1) * h * (0.28 + 0.72 * f);
          const a = between(0.6, 4);
          ctx.moveTo(x - a, y);
          ctx.quadraticCurveTo(x + dx * 0.2, y + dy * 0.91, x + dx, y + dy);
          ctx.quadraticCurveTo(x + dx * 0.32 + a, y + dy * 0.86, x + a, y);
        }
        ctx.fill();
      }
    }
    grass([shade[1], shade[3], shade[2], shade[0]], 90, 137);
    for (let j = 0; j < 27; j++) {
      const base = between(77, 435);
      const reach = between(90, 250) * (1 - j * 0.019);
      const dir = rand() > 0.5 ? 1 : -1;
      const spread = dir * between(0.11, 1);
      const bend = between(0.35, 1.42);
      const tone = 1 + Math.floor(rand() * 3);
      const line = [];
      let x = base,
        y = 263;
      for (let i = 0; i <= 29; i++) {
        const f = i / 29,
          a = spread + dir * bend * f * f;
        const u = Math.sin(a),
          v = -Math.cos(a);
        x += (u * reach) / 29;
        y += (v * reach) / 29;
        line.push([x, y]);
        if (i < 4) continue;
        const scale = (1 - f) ** 0.65 * (0.3 + Math.sin(f * 3)) * reach * 0.146;
        for (const d of [-1, 1]) {
          const t = between(0.67, 1.15) * scale;
          const dx = t * (u * 0.53 + v * d),
            dy = t * (v * 0.53 - u * d);
          ctx.fillStyle = shade[tone + (dx < 0 ? 2 : 0) + (rand() > 0.81 ? 1 : 0)];
          ctx.beginPath();
          blade(ctx, x, y, dx, dy, t * 0.157 + 0.7);
          ctx.fill();
          if (dx < 0)
            trace(
              [
                [x, y],
                [x + dx, y + dy],
              ],
              '#86ccdf6b',
              0.68,
            );
        }
      }
      trace(line, shade[tone + 1], 1.3);
    }
    grass([shade[0], shade[2], shade[4]], 74, 64);
    return ctx.canvas;
  }

  if (fir) {
    const trunk = [];
    const lean = between(-25, 25);
    const axis = (y) => 256 + lean * (1 - y / 1024) + Math.sin(y * 0.011) * 3;
    for (let y = 1036; y > 0; y -= 28) trunk.push([axis(y), y]);
    wood(trunk, 14, 1);
    const sprays = [];
    // Rows of needles grow from smaller branchlets off a drooping central stem.
    for (let tone = 0; tone < 4; tone++) {
      const c = sheet(112, 80);
      for (let row = 0; row < 3; row++) {
        c.fillStyle = shade[tone + row];
        c.beginPath();
        for (let i = 0; i < 25; i++) {
          const x = rand() * 86 + 3,
            y = 39 - Math.sin(x * 0.037) * 5;
          const dir = rand() > 0.5 ? 1 : -1;
          const u = between(10, 24) * (1 - x * 0.005),
            v = dir * between(6, 32) * (1 - x * 0.008);
          blade(c, x, y, u, v, 3.5);
          for (let k = 1; k < 6; k++) {
            const f = k / 6;
            blade(c, x + u * f, y + v * f, between(4, 11), dir * between(-4, 11), 1);
          }
        }
        c.fill();
      }
      sprays.push(c.canvas);
    }
    ctx.drawImage(sprays[2], axis(8) - 6, 4, 10, 34);
    const limbs = [];
    for (let i = 0; i < 64; i++) {
      const y = 22 + (i + rand()) * 14;
      const radius = 8 + Math.pow(y / 950, 0.83) * 202;
      const side = i % 2 ? -1 : 1;
      limbs.push({ y, side, len: radius * between(0.56, 1.13), depth: rand() });
      if (rand() < 0.46) limbs.push({ y, side: -side, len: radius * between(0.15, 0.63), depth: rand() });
    }
    limbs.sort((a, b) => a.depth - b.depth);
    for (const { y, side, len, depth } of limbs) {
      const sag = between(0.18, 0.59) * (y / 900 + 0.3);
      const crown = between(0.11, 0.22);
      const path = [];
      const steps = Math.floor(len / 10) + 4;
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const x = axis(y) + side * Math.min(len, 208) * f;
        const z =
          y + Math.min(len, (988 - y) / (sag + 0.001)) * (sag * f - crown * f ** 4) + between(-3, 3);
        path.push([x, z]);
      }
      trace(path, shade[0], 1.2 + len * 0.01);
      const b = side < 0 ? 1 : 0;
      for (let i = 0; i <= steps; i++) {
        const [x, z] = path[i];
        const f = i / steps;
        const w = (26 + len * 0.22) * between(0.7, 1.19) * (1 - 0.42 * f);
        const dir = i % 2 === 0 ? 1 : -1;
        const index = Math.min(
          3,
          Math.floor((b + rand()) * (dir < 0 ? 1.4 : 0.2) + depth * 0.55 + f * 0.37),
        );
        const a = dir * between(0.15, 1.12) + sag * 0.5;
        ctx.setTransform(side * Math.cos(a), Math.sin(a), -side * Math.sin(a), Math.cos(a), x, z);
        ctx.drawImage(sprays[index], -w * 0.08, -0.33 * w, w, w * 0.71);
        ctx.resetTransform();
      }
    }
    return ctx.canvas;
  }

  // Crooked oak. Connect branching targets with tapered, kinked segments.
  const clusters = [];
  for (let tone = 0; tone < 4; tone++) {
    const c = sheet(148, 120);
    for (let j = 0; j < 37; j++) {
      const a = rand() * Math.PI * 2,
        r = Math.sqrt(rand());
      const cx = 74 + Math.cos(a) * r * 54,
        cy = 60 + Math.sin(a) * r * 43;
      c.fillStyle = shade[tone + (cx + cy < 105 ? 1 : 0) + (rand() > 0.7 ? 1 : 0)];
      c.beginPath();
      for (let k = 0; k < 38; k++) {
        const x = cx + between(-12, 12),
          y = cy + between(-9, 9);
        blade(c, x, y, between(-7, 7), between(-7, 7), between(1.3, 4.7));
      }
      c.fill();
    }
    clusters.push(c.canvas);
  }
  const leaves = [],
    moss = [];
  function branch(x, y, tx, ty, w, depth) {
    const path = [[x, y]];
    let px = x,
      py = y;
    const sway = between(-0.21, 0.23);
    for (let j = 1; j <= 7; j++) {
      const f = j / 7;
      const d = Math.sin(Math.PI * f) * (sway + between(-0.065, 0.065));
      px = x + (tx - x) * f + (ty - y) * d;
      py = y + (ty - y) * f - (tx - x) * d;
      path.push([px, py]);
    }
    wood(path, w, Math.max(0.45, w * 0.32));
    if (w > 4) moss.push(path[2], path[4], path[6]);
    if (depth) {
      for (const i of [3, 5, 7]) {
        const [ax, ay] = path[i];
        const dir = rand() < 0.52 ? -1 : 1;
        const dx = (tx - x) * 0.33 + dir * between(20, 66) * depth * 0.5;
        const ux = Math.max(52, Math.min(716, ax + dx));
        const uy = Math.max(76, ay - between(26, 64) * depth * 0.76);
        branch(ax, ay, ux, uy, w * 0.4, depth - 1);
      }
    } else {
      for (let i = 0; i < 3; i++) {
        const [x, y] = path[i * 2 + 3];
        if (rand() < 0.13) continue;
        const len = between(16, 52);
        const dx = between(-38, 38);
        trace(
          [
            [x, y],
            [x + dx * 0.67, y - len * 0.32],
            [x + dx, y - len],
          ],
          shade[1],
          1.1,
        );
        if (rand() < 0.7) leaves.push([x + dx, y - len]);
      }
    }
  }
  const stem = [];
  const curl = between(38, 63) * (rand() < 0.5 ? -1 : 1);
  for (let j = 0; j <= 15; j++) {
    const f = j / 15;
    stem.push([384 + curl * Math.sin(f * 6) * f + between(-8, 8), 1035 - 655 * f]);
  }
  for (let i = 0; i < 7; i++) {
    const dx = between(48, 128) * (i % 2 ? 1 : -1);
    wood(
      [
        [384, 920],
        [384 + dx * 0.33, 994],
        [384 + dx, 1028],
      ],
      25,
      8,
    );
  }
  wood(stem, 44, 13);
  for (let i = 0; i < 12; i++) {
    const [x, y] = stem[4 + i];
    const sign = i % 2 ? -1 : 1;
    const dist = i < 8 ? between(210, 290) : between(64, 190);
    branch(x, y, 384 + dist * sign, Math.max(206, y - between(90, 280)), between(12, 20), 2);
  }
  branch(stem[15][0], stem[15][1], 384 + between(-52, 52), 175, 16, 2);
  for (const [mx, my] of moss) {
    if (rand() < 0.43) continue;
    let x = mx,
      y = my;
    const n = between(4, 21),
      points = [];
    for (let k = 0; k < n; k++) {
      points.push([x, y]);
      const x0 = x;
      x += between(-2.4, 2.4);
      y += between(3, 8);
      if (rand() < 0.74) {
        ctx.fillStyle = shade[Math.floor(rand() * 4)];
        ctx.beginPath();
        blade(ctx, x0, y - 4, between(-6, 6), between(5, 16), 2);
        ctx.fill();
      }
    }
    trace(points, shade[1], between(0.65, 2));
  }
  for (const [x, y] of leaves) {
    const w = Math.min(between(65, 155), x * 2, 1536 - x * 2, y * 2.4);
    if (w <= 0) continue;
    const tone = Math.floor(rand() * 1.85 + (1 - x / 768) * 1.08 + Math.max(0, 0.9 - y / 460));
    ctx.drawImage(clusters[tone], x - w * 0.5, y - w * 0.4, w, w * 0.81);
  }
  return ctx.canvas;
}
