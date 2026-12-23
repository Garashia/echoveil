import { BufferGeometry, Float32BufferAttribute } from 'three';
import { createNoise3D } from 'simplex-noise';
import alea from 'alea';
import { section } from './levels.js';
import { clamp } from './flight.js';

export const STRIDE = 12;
const TAU = Math.PI * 2;
const noise = createNoise3D(alea('flowstone'));
export function sunlight(l, s) {
  let sky = clamp((s - l.length + 14) / 18);
  for (const z of l.skylights) sky = Math.max(sky, clamp(Math.min(s - z.from + 5, z.to - s + 5) / 7));
  return sky;
}

// The renderer and the flight model share section coordinates, not a succession
// of screen-scaled images. Every ring is displaced using continuous 3-D noise.
export function chunk(l, id, fast = false) {
  const base = id * STRIDE,
    rng = alea(l.name + id);
  const g = new BufferGeometry(),
    xyz = [],
    st = [],
    sh = [],
    sky = [],
    pool = [],
    idx = [];
  const vert = (x, y, z, u, v, a, water = 0) => {
    xyz.push(x, y, z);
    st.push(u, v);
    sh.push(a);
    sky.push(sunlight(l, -z));
    pool.push(water);
  };
  const grid = (offset, width, height, reverse = false) => {
    for (let j = 0; j < height; j++)
      for (let i = 0; i < width; i++) {
        const a = offset + j * (width + 1) + i,
          b = a + width + 1;
        if (reverse) idx.push(a, b, a + 1, a + 1, b, b + 1);
        else idx.push(a, a + 1, b, a + 1, b + 1, b);
      }
  };
  const steps = fast ? 18 : 36,
    segments = fast ? 44 : 84;
  for (let j = 0; j <= steps; j++) {
    const s = base + (STRIDE * j) / steps;
    const c = section(l, s),
      sun = sunlight(l, s);
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * TAU,
        dx = Math.cos(t),
        dy = Math.sin(t);
      let x = c.x + dx * c.rx,
        y = c.y + dy * c.ry;
      const broad = noise(x * 0.25, y * 0.31, s * 0.17);
      const fold = noise(x * 0.9, y * 0.32, s * 0.85);
      const seam = Math.abs(noise(x * 0.37, y * 1.25 + s * 0.04, s * 0.41));
      const inset = 0.34 + broad * 0.43 + fold * 0.26 - seam * 0.32 + noise(x * 1.9, y * 1.8, s * 2) * 0.13;
      x += dx * inset;
      y += dy * inset;
      y += Math.pow(Math.max(0, dy), 8) * sun * 3.5;
      vert(
        x,
        y,
        -s,
        t * 1.14 + fold * 0.012,
        s * 0.158 + seam * 0.018,
        clamp(0.72 - 0.47 * inset + 0.22 * fold + 0.12 * dy, 0.21, 1.1),
      );
    }
  }
  grid(0, segments, steps);
  // Stalagmites, draperies and dripstone clusters share the collision cone's
  // broad silhouette. Smaller formations stay near the outside of the passage.
  function pillar(x, y, s, r, h, up, detail) {
    const off = sh.length,
      n = detail ? (fast ? 18 : 38) : fast ? 5 : 8,
      rows = detail ? (fast ? 10 : 25) : 4;
    const sign = up ? 1 : -1,
      twist = rng() * TAU,
      tilt = (rng() - 0.5) * 0.2;
    const shadeBase = detail ? 0.94 : 0.71 + rng() * 0.27;
    for (let j = 0; j <= rows; j++) {
      const f = j / rows;
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * TAU;
        // Ribbed flutes, uneven terraces and mineral encrustation.
        const flow = a * 9 + twist + f * 1.3;
        const edge =
          0.093 * Math.cos(a * 5 + twist + f * 1.5) +
          0.072 * Math.sin(flow) +
          0.041 * Math.cos(2 * flow - f * 8);
        const shelf = detail ? noise(Math.sin(a) * 1.7, Math.cos(a) * 1.7, f * 9 + twist) * 0.155 : 0;
        const facet = noise(Math.cos(a) * 4 + twist, Math.sin(a) * 3, f * 4) * 0.055;
        const radius =
          r * (1 - f + 0.004) * (1 + edge + facet + shelf) +
          (detail ? 0.12 * Math.sin(Math.PI * f) ** 0.5 : 0);
        const py = y + sign * (f * h + (1 - f) * Math.sin(a * 6 + twist) * r * 0.065);
        const px = x + radius * Math.cos(a) + tilt * r * f;
        const pz = -s + radius * Math.sin(a);
        vert(
          px,
          py,
          pz,
          (i / n) * Math.max(0.31, r * 1.08) + 0.035 * Math.sin(f * 9 + twist),
          f * h * 0.19 + twist,
          shadeBase * clamp(0.63 + edge * 2.7 + f * 0.26 + facet * 2 + shelf * 2, 0.26, 1.29),
        );
      }
    }
    grid(off, n, rows, up);
  }
  for (const p of l.spires) {
    if (p.s < base || p.s >= base + STRIDE) continue;
    const sign = p.up ? 1 : -1;
    pillar(p.x, p.y - sign * 0.8, p.s, p.r * (1 + 0.8 / p.h), p.h + 0.8, p.up, true);
    for (let j = 0; j < 42; j++) {
      const a = j * 2.4,
        offset = 0.117 + rng() * 0.79;
      const side = p.r * offset;
      pillar(
        p.x + Math.cos(a) * side,
        p.y - sign * 0.65,
        p.s + Math.sin(a) * side,
        p.r * (0.023 + rng() * 0.102),
        p.h * (1 - offset) * (0.91 + rng() * 0.28) + 0.61,
        p.up,
        false,
      );
    }
  }
  // Flows hang in families from the ceiling and keep mixed lengths.
  for (let i = 0; i < (fast ? 6 : 11); i++) {
    const s = base + STRIDE * rng(),
      c = section(l, s);
    const mid = (rng() * 1.78 - 0.89) * c.rx;
    if (sunlight(l, s) > 0.15) continue;
    for (let k = 0; k < (fast ? 5 : 9); k++) {
      const dx = mid + (rng() - 0.5) * 1.3;
      const y = c.y + c.ry * Math.sqrt(1 - (dx / c.rx) ** 2);
      const rad = 0.055 + rng() * 0.29;
      pillar(c.x + dx, y + 0.62, s + rng() - 0.5, rad, 0.5 + rad * 2.1 + rng() * 1.72, false, false);
    }
  }
  for (let i = 0; i < (fast ? 43 : 97); i++) {
    const s = base + STRIDE * rng(),
      c = section(l, s),
      up = rng() < 0.43;
    const a = rng() > 0.5 ? 1 : -1;
    const bend = (up ? 0.55 : 0.0) + rng() * (up ? 0.38 : 0.93);
    const x = c.x + c.rx * bend * a;
    const y = c.y + (up ? -1 : 1) * c.ry * Math.sqrt(1 - bend * bend);
    if (!up && bend < 0.6 && sunlight(l, s) > 0.25) continue;
    const r = 0.06 + Math.pow(rng(), 2.6) * 0.65;
    const h = 0.24 + r * (1.6 + rng() * 1.3) + rng() * (up ? 0.45 : 1.15);
    pillar(x, y + (up ? -0.52 : 0.52), s, r, h, up, false);
  }
  const waterStart = sh.length;
  for (let j = 0; j <= steps; j++) {
    const s = base + (STRIDE * j) / steps,
      c = section(l, s);
    for (const side of [1, -1]) {
      const x = c.x + c.rx * side,
        y = c.y - c.ry + 0.34;
      vert(x, y, -s, x * 0.15, s * 0.15, 1, 1);
    }
  }
  grid(waterStart, 1, steps, true);
  for (const [key, array, size] of [
    ['position', xyz, 3],
    ['uv', st, 2],
    ['shade', sh, 1],
    ['sky', sky, 1],
    ['pool', pool, 1],
  ]) {
    g.setAttribute(key, new Float32BufferAttribute(array, size));
  }
  g.setIndex(idx);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}
