// CPU fallback for devices without WebGL. The mesh, view and simulation are
// shared with the GPU path. Inverse depth doubles as the perspective divisor.
const V = 11; // screen x,y, 1/z, u,v, reflected light, sun, two fronts, clip mask, z
const sat = (n) => Math.min(1, Math.max(0, n));
const smooth = (n) => {
  const f = sat(n);
  return f * f * (3 - 2 * f);
};

export class Raster {
  constructor(canvas, images) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.images = images;
    this.data = new Float32Array(0);
    this.mips = [new Uint8Array(1024 * 1024).fill(128)];
    this.resize(canvas.width || 1, canvas.height || 1);
  }

  resize(w, h) {
    const x = Math.max(1, w | 0),
      y = Math.max(1, h | 0);
    if (x === this.w && y === this.h) return;
    this.canvas.width = this.w = x;
    this.canvas.height = this.h = y;
    this.frame = this.ctx.createImageData(x, y);
    this.pixels = new Uint32Array(this.frame.data.buffer);
    this.depth = new Float32Array(x * y);
  }

  // Bake fine normal detail into the texture once. Lighting on the actual
  // surface remains dynamic. Smaller mip levels reduce shimmer during flight.
  texture() {
    const { rock, normal } = this.images;
    if (
      this.loaded ||
      !rock?.naturalWidth ||
      !normal?.naturalWidth ||
      rock.complete === false ||
      normal.complete === false
    )
      return;
    this.loaded = true;
    const c = document.createElement('canvas');
    c.width = c.height = 1024;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    const read = (im) => {
      ctx.drawImage(im, 0, 0, 1024, 1024);
      return ctx.getImageData(0, 0, 1024, 1024).data;
    };
    let color, norm;
    try {
      color = read(rock);
      norm = read(normal);
    } catch {
      return;
    } // A local file URL may prohibit reading texture pixels.
    let tex = new Uint8ClampedArray(1024 * 1024);
    for (let i = 0, k = 0; i < tex.length; i++, k += 4) {
      const slope = (norm[k + 1] - 128) * 0.87 - (norm[k] - 128) * 0.54;
      tex[i] = 114 + (color[k] - 110) * 1.95 + slope * 1.66 + Math.max(0, slope - 21) * 0.94;
    }
    this.mips = [tex];
    for (let n = 512; n > 0; n >>= 1) {
      const mip = new Uint8ClampedArray(n * n);
      for (let y = 0, i = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
          const p = y * 4 * n + 2 * x;
          mip[i++] = (tex[p] + tex[p + 1] + tex[p + 2 * n] + tex[p + 2 * n + 1]) * 0.25;
        }
      this.mips.push(mip);
      tex = mip;
    }
  }

  render(camera, chunks, g, t) {
    this.texture();
    this.depth.fill(0);
    this.pixels.fill(0xff20150c);
    this.time = t;
    this.waves = g.waves;
    const view = camera.matrixWorldInverse.elements,
      proj = camera.projectionMatrix.elements;
    const p = g.p,
      waves = g.waves;
    const near = Math.max(0.025, camera.near);
    const cx = this.w * 0.5,
      cy = this.h * 0.5;
    const fx = cx * proj[0],
      fy = -cy * proj[5];
    this.horizon = cy - (fy * view[9]) / view[10];
    const flash = (this.flash = g.overload > 0 ? 0 : 1);
    this.red = g.index === 2 ? 87 : g.index === 1 ? 60 : 56;
    this.green = g.index === 2 ? 74 : g.index === 1 ? 109 : 94;
    this.blue = g.index === 2 ? 133 : g.index === 1 ? 103 : 119;
    const beacon = g.level?.checkpoints?.[g.checkpoint + 1];
    // Match the GPU's cutaway when the chase camera passes a stalagmite.
    const batZ = -(view[2] * p.x + view[6] * p.y - view[10] * p.s + view[14]);
    this.batX = cx + ((view[0] * p.x + view[4] * p.y - view[8] * p.s + view[12]) * fx) / batZ;
    this.batY = cy + ((view[1] * p.x + view[5] * p.y - view[9] * p.s + view[13]) * fy) / batZ;
    this.cutDepth = 1 / Math.max(0.01, batZ - 0.15);
    this.cutRadiusSq = 0.39 * fx * fx;
    for (const geometry of chunks) {
      const attr = geometry.attributes;
      const pos = attr.position.array,
        norm = attr.normal.array,
        uv = attr.uv.array;
      const shade = attr.shade.array,
        sky = attr.sky.array,
        pool = attr.pool.array;
      const count = attr.position.count;
      if (this.data.length < (count + 4) * V) this.data = new Float32Array((count + 16) * V);
      const v = this.data;
      for (let i = 0, j = 0, k = 0; i < count; i++, j += 3, k += V) {
        const x = pos[j],
          y = pos[j + 1],
          z = pos[j + 2];
        const depth = -(view[2] * x + view[6] * y + view[10] * z + view[14]);
        const sx = (view[0] * x + view[4] * y + view[8] * z + view[12]) * fx;
        const sy = (view[1] * x + view[5] * y + view[9] * z + view[13]) * fy;
        const behind = depth < near;
        const inv = behind ? 1 : 1 / depth;
        v[k] = behind ? sx : cx + sx * inv;
        v[k + 1] = behind ? sy : cy + sy * inv;
        v[k + 2] = inv;
        v[k + 9] =
          (sx < -cx * depth ? 1 : 0) |
          (sx > cx * depth ? 2 : 0) |
          (sy < -cy * depth ? 4 : 0) |
          (sy > cy * depth ? 8 : 0) |
          (behind ? 16 : 0) |
          (depth > camera.far ? 32 : 0);
        v[k + 10] = depth;
        const nx = norm[j],
          ny = norm[j + 1],
          nz = norm[j + 2];
        const dx = p.x - x,
          dy = p.y - y,
          dz = -p.s - z;
        const range = Math.sqrt(dx * dx + dy * dy + dz * dz + 0.001);
        const face = sat((dx * nx + dy * ny + dz * nz) / range);
        const close = 0.48 * smooth((4.8 - range) / 3.8);
        let light = 0;
        let r0 = 100,
          r1 = 100;
        for (let n = 0; n < waves.length; n++) {
          const w = waves[n],
            radius = w.strong ? 48 : 20;
          const a = w.x - x,
            b = w.y - y,
            c = -w.s - z;
          if (Math.abs(c) > radius + 4 && w.age * 52 > radius + 1) continue;
          const d = Math.sqrt(a * a + b * b + c * c);
          const elapsed = 52 * w.age - d;
          if (w.age * 52 < radius + 0.45) {
            if (n === 0) r0 = elapsed;
            if (n === 1) r1 = elapsed;
          }
          if (d > radius || elapsed < -0.3) continue;
          const fade = smooth((1 - elapsed / (w.strong ? 192.4 : 96.2)) / 0.81);
          const falloff = smooth((radius - d) / (radius * 0.24));
          light = Math.max(light, fade * falloff);
        }
        const directional = sat(0.35 + 0.48 * ny + 0.28 * nx + 0.38 * nz);
        const diffuse = (0.21 + 0.54 * face + 0.44 * directional) * shade[i];
        const sun =
          sky[i] *
          (shade[i] * (0.2 + 0.95 * sat(ny * 0.78 + nx * 0.38 - nz * 0.41)) +
            1.9 * smooth((y - p.y - 5.8) / 6.2));
        let beaconGlow = 0;
        if (beacon && Math.abs(z + beacon.s) < 6) {
          const a = beacon.x - x,
            b = beacon.y - y,
            c = beacon.s + z;
          beaconGlow = shade[i] * smooth(1 - Math.sqrt(a * a + b * b + c * c) / 6);
        }
        const water = pool[i] > 0.5;
        v[k + 3] = (water ? x : uv[2 * i] * 1024) * inv;
        v[k + 4] = (water ? z : -uv[2 * i + 1] * 1024) * inv;
        v[k + 5] = ((Math.max(close, light * flash) + 0.028) * diffuse + 0.86 * beaconGlow) * inv;
        v[k + 6] = sun * inv;
        v[k + 7] = (water ? y : r0) * inv;
        v[k + 8] = r1 * inv;
      }
      const idx = geometry.index.array;
      for (let i = 0; i < idx.length; i += 3) {
        const a = idx[i] * V,
          b = idx[i + 1] * V,
          c = idx[i + 2] * V;
        if (v[a + 9] & v[b + 9] & v[c + 9]) continue;
        const water = pool[idx[i]] > 0.5;
        if ((v[a + 9] | v[b + 9] | v[c + 9]) & 16) this.clip(a, b, c, count * V, near, water);
        else this.triangle(a, b, c, water);
      }
    }
    this.ctx.putImageData(this.frame, 0, 0);
  }

  // The pool spans the tunnel on two very wide triangles. Evaluate pulse
  // radius at each surface point so the near part of the ring stays circular.
  poolColor(x, y, z, sun, fog, screenX, screenY) {
    const t = this.time;
    let echo = 0,
      glow = 0;
    for (let i = 0; i < this.waves.length; i++) {
      const w = this.waves[i],
        range = w.strong ? 48 : 20;
      const a = w.x - x,
        b = w.y - y,
        c = w.s + z;
      const d = Math.sqrt(a * a + b * b + c * c),
        delay = w.age * 52 - d;
      if (delay < -0.75 || d > range) continue;
      glow = Math.max(glow, 1 - Math.abs(delay) * 3.6);
      const fade = smooth((1 - delay / (w.strong ? 192.4 : 96.2)) / 0.81);
      if (delay > 0) echo = Math.max(echo, fade * smooth((range - d) / (range * 0.24)));
    }
    const lut = this.mips[Math.min(2, this.mips.length - 1)];
    const pattern = lut[((Math.floor(z * 29 - t * 6) & 255) << 8) + (Math.floor(x * 10 + t * 2) & 255)];
    const grain = (pattern - 110) / 128;
    const ripple = Math.sin(z * 16 + 1.65 * t + Math.sin(z * 4 + x * 1.82 - 0.88 * t) + grain * 1.6);
    const glint = Math.max(0, ripple - 0.76) * Math.max(0, grain + 0.22);
    const reflectY = (this.horizon * 2 - screenY + ripple * 2.2 + grain * 7) | 0;
    const reflectX = (screenX + grain * 3) | 0;
    const reflection = this.pixels[reflectY * this.w + reflectX] | 0;
    const depth = 1 - 0.75 * fog;
    const gain = (0.34 + ripple * 0.047 + grain * 0.163 + glint * 2.6) * depth;
    const light = echo * gain * this.flash,
      gold = gain * sun;
    glow *= this.flash;
    const red = 2 + 9 * fog + 36 * light + 126 * gold + 57 * glow + (reflection & 255) * 0.32;
    const green = 4 + 16 * fog + 77 * light + 74 * gold + 197 * glow + ((reflection >> 8) & 255) * 0.35;
    const blue = 6 + 24 * fog + 113 * light + 41 * gold + 228 * glow + ((reflection >> 16) & 255) * 0.38;
    return 0xff000000 | (Math.min(255, blue) << 16) | (Math.min(255, green) << 8) | Math.min(255, red);
  }

  // Clip at the near plane before division, even when the camera skims a wall.
  clip(a, b, c, base, near, water) {
    const v = this.data,
      out = [];
    let behind = a;
    for (const next of [b, c, a]) {
      if (v[behind + 10] >= near) out.push(behind);
      if (v[behind + 10] < near !== v[next + 10] < near) {
        const h = v[behind + 10] < near ? behind : next;
        const f = h === next ? behind : next;
        const m = (near - v[h + 10]) / (v[f + 10] - v[h + 10]);
        for (let j = 0; j <= 8; j++) {
          const center = j === 0 ? this.w * 0.5 : j === 1 ? this.h * 0.5 : 0;
          v[base + j] = center + ((1 - m) * v[h + j] + m * (v[f + j] - center) * v[f + 10]) / near;
        }
        v[base + 2] = 1 / near;
        out.push(base);
        base += V;
      }
      behind = next;
    }
    this.triangle(out[0], out[1], out[2], water);
    if (out.length === 4) this.triangle(out[0], out[2], out[3], water);
  }

  // Scan conversion with a half-open edge rule. Interpolate all attributes
  // divided by depth, then recover them using a single reciprocal per pixel.
  triangle(a, b, c, water) {
    const v = this.data,
      pixels = this.pixels,
      depth = this.depth;
    if (v[a + 1] > v[b + 1]) {
      const t = b;
      b = a;
      a = t;
    }
    if (v[b + 1] > v[c + 1]) {
      const t = c;
      c = b;
      b = t;
    }
    if (v[a + 1] > v[b + 1]) {
      const t = b;
      b = a;
      a = t;
    }
    const ax = v[a],
      ay = v[a + 1],
      bx = v[b],
      by = v[b + 1],
      cx = v[c],
      cy = v[c + 1];
    const y0 = Math.max(0, Math.ceil(ay - 0.5)),
      y1 = Math.min(this.h, Math.ceil(cy - 0.5));
    if (y0 >= y1) return;
    const ex = bx - ax,
      ey = by - ay,
      fx = cx - ax,
      fy = cy - ay;
    const area = ex * fy - fx * ey;
    if (Math.abs(area) < 0.0001) return;
    const ab = ey ? ex / ey : 0,
      bc = cy !== by ? (cx - bx) / (cy - by) : 0,
      ac = fx / fy;
    const ix = fy / area,
      jx = -ey / area,
      iy = -fx / area,
      jy = ex / area;
    const iq = v[a + 2],
      iu = v[a + 3],
      iv = v[a + 4],
      il = v[a + 5],
      is = v[a + 6];
    const ir = v[a + 7],
      ik = v[a + 8];
    const dq = (v[b + 2] - iq) * ix + (v[c + 2] - iq) * jx,
      du = (v[b + 3] - iu) * ix + (v[c + 3] - iu) * jx;
    const dv = (v[b + 4] - iv) * ix + (v[c + 4] - iv) * jx,
      dl = (v[b + 5] - il) * ix + (v[c + 5] - il) * jx;
    const ds = (v[b + 6] - is) * ix + (v[c + 6] - is) * jx,
      dr = (v[b + 7] - ir) * ix + (v[c + 7] - ir) * jx;
    const dk = (v[b + 8] - ik) * ix + (v[c + 8] - ik) * jx;
    const eq = (v[b + 2] - iq) * iy + (v[c + 2] - iq) * jy,
      eu = (v[b + 3] - iu) * iy + (v[c + 3] - iu) * jy;
    const ev = (v[b + 4] - iv) * iy + (v[c + 4] - iv) * jy,
      el = (v[b + 5] - il) * iy + (v[c + 5] - il) * jy;
    const es = (v[b + 6] - is) * iy + (v[c + 6] - is) * jy,
      er = (v[b + 7] - ir) * iy + (v[c + 7] - ir) * jy;
    const ek = (v[b + 8] - ik) * iy + (v[c + 8] - ik) * jy;
    const size =
      Math.max(
        Math.abs(du - (iu * dq) / iq),
        Math.abs(dv - (iv * dq) / iq),
        Math.abs(eu - (iu * eq) / iq),
        Math.abs(ev - (iv * eq) / iq),
      ) / iq;
    const mip = Math.min(this.mips.length - 1, Math.max(0, Math.floor(Math.log2(size) - 0.35)));
    const tex = this.mips[mip],
      shift = 10 - mip,
      mask = (1 << shift) - 1;
    for (let y = y0; y < y1; y++) {
      const py = y + 0.5,
        ry = py - ay;
      const side = ax + ac * ry,
        edge = py < by ? ax + ab * ry : bx + bc * (py - by);
      const start = Math.max(0, Math.ceil(Math.min(side, edge) - 0.5));
      const end = Math.min(this.w, Math.ceil(Math.max(side, edge) - 0.5));
      const rx = start + 0.5 - ax;
      let q = iq + dq * rx + eq * ry,
        u = iu + du * rx + eu * ry,
        w = iv + dv * rx + ev * ry;
      let l = il + dl * rx + el * ry,
        s = is + ds * rx + es * ry;
      let r = ir + dr * rx + er * ry,
        k = ik + dk * rx + ek * ry;
      let n = y * this.w + start;
      for (
        let x = start;
        x < end;
        x++, n++, q += dq, u += du, w += dv, l += dl, s += ds, r += dr, k += dk
      ) {
        if (q <= depth[n]) continue;
        if (q > this.cutDepth && (x - this.batX) ** 2 + (y - this.batY) ** 2 < this.cutRadiusSq) continue;
        depth[n] = q;
        const z = 1 / q,
          fog = Math.min(1, z * z * 0.00031);
        if (water) {
          pixels[n] = this.poolColor(u * z, r * z, w * z, s * z, fog, x, y);
          continue;
        }
        const line = Math.min(Math.abs(r), Math.abs(k)) * z;
        const glow = this.flash * (Math.max(0, 1 - line * 4.8) + 0.24 * Math.max(0, 1 - line));
        const tx = ((u * z) >> mip) & mask,
          ty = ((w * z) >> mip) & mask;
        const sample = tex[(ty << shift) + tx];
        const stone = 0.13 + sample * 0.0074;
        const light = l * z * stone * (1 - fog * 0.86);
        const sun = s * z * stone * (1 - fog * 0.76);
        const red = 3 + 9 * fog + this.red * light + 158 * sun + 50 * glow;
        const green = 5 + 16 * fog + this.green * light + 103 * sun + 180 * glow;
        const blue = 8 + 24 * fog + this.blue * light + 53 * sun + 219 * glow;
        pixels[n] =
          0xff000000 | (Math.min(255, blue) << 16) | (Math.min(255, green) << 8) | Math.min(255, red);
      }
    }
  }
}
