import {
  Scene,
  WebGLRenderer,
  PerspectiveCamera,
  Vector3,
  AmbientLight,
  DirectionalLight,
  PointLight,
  Mesh,
} from 'three';
import { makeBat, makeHawk, makeMoth } from './fauna.js';
import { Forest } from './forest.js';
import { Swallow } from './swallow.js';
import { makeSnake } from './snake.js';
import { section } from './levels.js';
import { clamp, HUNT_TIME, SNAKE_WARN, SWALLOW_TIME } from './flight.js';
import { chunk, STRIDE, sunlight } from './grotto.js';
import { rockShader } from './stone.js';
import { Raster } from './software.js';
import alea from 'alea';

const V = new Vector3(),
  rng = alea('drift');
const specks = Array.from({ length: 420 }, () => [rng() * 2 - 1, rng() * 2 - 1, rng(), rng()]);
const tint = [
  [0.28, 0.68, 0.89],
  [0.34, 0.81, 0.76],
  [0.55, 0.48, 0.97],
];
const sprite = { bat: [440, 250, 3.15], hawk: [360, 220, 1.38], moth: [84, 76, 3.2] };
function glimmer(c, x, y, r, col, alpha) {
  if (r < 0.5 || alpha <= 0) return;
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha = clamp(alpha);
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col + 'dd');
  g.addColorStop(0.24, col + '65');
  g.addColorStop(1, col + '00');
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
  c.restore();
}
function readImg(src) {
  const i = new Image();
  i.src = src;
  return i;
}
function addLights(scene) {
  const ambient = new AmbientLight(0x9aa2cc, 1.02),
    sun = new DirectionalLight(0xbbdfff, 3.8);
  sun.position.set(-0.6, 1, -1);
  const torch = new PointLight(0xffbf8b, 2.55, 7);
  scene.add(ambient, sun, torch);
  return torch;
}
export function reached(g, m) {
  if (g.overload) return 0;
  let a = 0;
  for (const w of g.waves) {
    const d = Math.hypot(m.x - w.x, m.y - w.y, m.s - w.s);
    const age = w.age - d / 52;
    if (age >= 0 && d <= (w.strong ? 48 : 20))
      a = Math.max(a, clamp(2 - (2 * age) / (w.strong ? 3.7 : 1.85)));
  }
  return a;
}
export class Cavern {
  constructor(canvas, overlay) {
    this.canvas = canvas;
    this.ctx = overlay.getContext('2d');
    this.camera = new PerspectiveCamera(63, 1, 0.08, 76);
    this.chunks = new Map();
    this.resolution = 1;
    this.slowTime = 0;
    this.fastTime = 0;
    this.images = { rock: readImg('rock.jpg'), normal: readImg('normal.jpg') };
    this.dust = [];
    this.damage = 0;
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    if (!gl) {
      this.cpu = new Raster(canvas, this.images);
      for (const id in sprite) this.images[id] = readImg(id + '.webp');
      return;
    }
    const r = (this.r = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true }));
    r.autoClear = false;
    r.setClearColor(0x000000, 0);
    const scene = (this.scene = new Scene()),
      critters = (this.critters = new Scene());
    this.key = addLights(critters);
    this.material = rockShader(this.images);
    this.bat = makeBat();
    this.hawk = makeHawk();
    this.moths = [makeMoth(), makeMoth()];
    critters.add(this.bat, this.hawk, ...this.moths);
  }
  resize(w, h) {
    this.w = w;
    this.h = h;
    const dpr = Math.min(devicePixelRatio, 2, 2200 / Math.max(w, h));
    const c = this.ctx;
    c.canvas.width = Math.round(w * dpr);
    c.canvas.height = Math.round(h * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const ar = w / h;
    this.camera.aspect = ar;
    this.camera.fov = clamp(62 + 32 * (1 - ar), 62, 84);
    this.camera.updateProjectionMatrix();
    this.f = h / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
    this.fitSurface();
  }
  fitSurface() {
    const { w, h } = this;
    const scale =
      this.resolution *
      (this.cpu
        ? Math.min(1.18, 870 / Math.max(w, h))
        : Math.min(devicePixelRatio, 2, 1610 / Math.max(w, h)));
    if (this.cpu) this.cpu.resize(w * scale, h * scale);
    else this.r.setSize(Math.round(w * scale), Math.round(h * scale), false);
  }
  // During sustained GPU load, trade some rock pixels for input responsiveness.
  // The DOM and the overlay always keep their original size.
  adjust(dt) {
    this.slowTime = dt > 1 / 27 ? this.slowTime + dt : Math.max(0, this.slowTime - 2 * dt);
    this.fastTime = dt < 1 / 52 ? this.fastTime + dt : Math.max(0, this.fastTime - 4 * dt);
    if (this.slowTime < 1.4 && this.fastTime < 7) return;
    const factor = clamp(this.resolution + (this.slowTime >= 1.4 ? -0.16 : 0.08), 0.52, 1);
    this.slowTime = this.fastTime = 0;
    if (Math.abs(this.resolution - factor) < 0.01) return;
    this.resolution = factor;
    this.fitSurface();
  }
  level(l) {
    if (this.l !== l) {
      this.l = l;
      for (const { mesh, geo } of this.chunks.values()) {
        if (mesh) this.scene.remove(mesh);
        geo.dispose();
      }
      this.chunks.clear();
    }
    this.damage = 0;
    this.dust = [];
    if (l.forest) {
      if (!this.woods) this.woods = new Forest(this, l);
      this.woods.level = l;
      if (!this.swallow) this.swallow = new Swallow(this.r);
      if (this.r && !this.serpents) {
        this.serpents = [makeSnake(), makeSnake(), makeSnake()];
        this.critters.add(...this.serpents);
      }
      if (!this.r && !this.images.snake) this.images.snake = readImg('snake.webp');
    } else this.tiles(0);
  }
  tiles(s) {
    const first = Math.floor((s - 8) / STRIDE),
      last = Math.floor((s + (this.cpu ? 49 : 61)) / STRIDE);
    for (const [id, { mesh, geo }] of this.chunks) {
      if (id >= first && id <= last) continue;
      if (mesh) this.scene.remove(mesh);
      geo.dispose();
      this.chunks.delete(id);
    }
    for (let i = first; i <= last; i++) {
      if (this.chunks.has(i)) continue;
      const geo = chunk(this.l, i, !!this.cpu);
      const mesh = this.cpu ? null : new Mesh(geo, this.material);
      if (mesh) this.scene.add(mesh);
      this.chunks.set(i, { geo, mesh });
    }
  }
  project(x, y, s) {
    const v = V.set(x, y, -s).applyMatrix4(this.camera.matrixWorldInverse);
    if (v.z > -0.18) return { x: -400, y: -400, k: 0 };
    const k = -this.f / v.z;
    return { x: this.w * 0.5 + v.x * k, y: this.h * 0.5 - v.y * k, k };
  }
  flare(p, color) {
    for (let j = 0; j < 24; j++) {
      this.dust.push({
        x: p.x,
        y: p.y,
        s: p.s,
        vx: (rng() - 0.5) * 5,
        vy: (rng() - 0.5) * 4,
        vs: rng() * 6,
        color,
        life: rng() * 0.55 + 0.23,
      });
    }
  }
  pose(g, still) {
    const cam = this.camera,
      { p, level: l } = g;
    const a = section(l, p.s),
      b = section(l, p.s - 4.8),
      next = section(l, p.s + 10);
    const back = 4.8,
      tilt = still ? 0 : -p.vx * 0.005 + Math.sin(g.time * 2) * 0.004;
    const ox = p.x - a.x,
      oy = p.y - a.y;
    const cx = b.x + ox * 0.82 - p.vx * 0.071;
    const cy = b.y + oy * (oy < 0 ? 0.97 : 0.81) + 1.06 - p.vy * 0.028;
    cam.position.set(cx, cy, -p.s + back);
    cam.lookAt(next.x + ox * 0.68, next.y + oy * 0.84 - 0.29 - p.vy * 0.025, -p.s - 10);
    cam.rotateZ(tilt);
    if (!still && this.damage > 0) cam.rotateX(Math.sin(g.time * 57) * this.damage * 0.024);
    cam.updateMatrixWorld();
  }
  actor(id, obj, x, y, s, width, t, bank, pitch = 0, effort = 1) {
    if (this.r) {
      obj.visible = true;
      obj.position.set(x, y, -s);
      obj.rotation.set(pitch, 0, bank);
      obj.scale.setScalar(width / (id === 'bat' ? 2 : id === 'hawk' ? 4 : 0.58));
      obj.userData.animate(t, effort);
      return;
    }
    const im = this.images[id];
    if (!im.naturalWidth) return;
    const { x: u, y: v, k } = this.project(x, y, s);
    const c = this.ctx,
      [w, h, hz] = sprite[id],
      i = Math.round(t * hz * 12) % 12;
    const size = width * k * 1.14;
    c.save();
    c.translate(u, v);
    c.rotate(-bank);
    c.drawImage(
      im,
      (i % 4) * w,
      Math.floor(i / 4) * h,
      w,
      h,
      -size / 2,
      ((-size * h) / w) * 0.5,
      size,
      (size * h) / w,
    );
    c.restore();
  }
  paintTitle(t, still) {
    const w = this.w,
      h = this.h,
      c = this.ctx,
      cam = this.camera;
    const y = h * (h < 520 && w > h ? 0.45 : 0.493);
    const size = Math.min(0.59 * w, 0.46 * h, 570);
    cam.position.set(0, 1.1, 4.4);
    cam.lookAt(0, 0, 0);
    cam.updateMatrixWorld();
    const beat = still ? 0 : t * 0.39;
    const yPos = ((h * 0.5 - y) * 4.5) / this.f + Math.sin(beat * 3) * 0.053;
    if (this.r) this.key.position.set(1, 0.55, 1.5);
    glimmer(c, w * 0.5, y, size * 0.46, '#40cfff', 0.13);
    this.actor(
      'bat',
      this.bat,
      0,
      yPos,
      0,
      (size * 4.51) / this.f,
      beat,
      0.045 * Math.sin(beat * 2),
      0,
      0.62,
    );
    for (const [a, b, d, q] of specks.slice(0, 95)) {
      const u = w * (a * 0.5 + 0.5) + Math.sin(beat + q * 30) * 10;
      const v = h * (b * 0.34 + 0.63) + Math.sin(beat * 1.3 + d * 30) * 7;
      const sz = 0.52 + d * 1.5;
      const color = q < 0.65 ? '#ffd697' : '#a7edff';
      c.globalAlpha = 0.19 + 0.55 * Math.abs(Math.sin(q * 53 + beat * 1.5));
      c.fillStyle = color;
      c.beginPath();
      c.arc(u, v, sz * 0.67, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = 1;
      if (d > 0.65) glimmer(c, u, v, 9, color, 0.28);
    }
    if (this.r) this.r.render(this.critters, cam);
  }
  wildlife(g, t, still) {
    const c = this.ctx,
      p = g.p;
    // One continuous rise whether the first cue was an echo or a hiss.
    // Repeated pulses and a fading scan must not restart the animation.
    if (this.lastScans !== g.scanUntil) {
      this.lastScans = g.scanUntil;
      this.surfacing = new Map();
    }
    let slot = 0;
    for (const q of g.level.snakes) {
      const d = q.s - p.s;
      if (d < -0.75 || d > 48 || (this.r && slot === this.serpents.length)) continue;
      const ping = g.scanned(q);
      if (!ping && g.warning?.snake !== q && d > 0) {
        this.surfacing.delete(q);
        continue;
      }
      if (!this.surfacing.has(q)) {
        if (d <= 0) continue;
        this.surfacing.set(q, g.time);
      }
      const age = g.time - this.surfacing.get(q);
      const rise = clamp(age / 0.65);
      const surfaced = rise * rise * (3 - 2 * rise);
      const agitated = g.agitated(q);
      const reach = g.strikeRange(q);
      const m = clamp(((agitated ? 17 : 11) - d) / (agitated ? 13 : 9));
      const strike = m * m * (3 - 2 * m);
      const ground = section(g.level, q.s);
      const waterY = ground.y - ground.ry + 0.18;
      const height = (q.y - waterY) / 3.44;
      const y = q.y - (1 - surfaced) * 3.5 * height;
      const o = this.project(q.x, y, q.s);
      const water = this.project(q.x, waterY, q.s);
      if (!o.k || !water.k) continue;
      const lift = 1.25 * (1 - strike) * height;
      if (this.r) {
        const obj = this.serpents[slot++];
        obj.visible = true;
        obj.position.set(q.x, y, -q.s);
        obj.scale.y = height;
        obj.userData.animate(still ? 0 : t, strike, waterY);
      } else {
        const im = this.images.snake,
          i = Math.round(strike * 11);
        if (im.naturalWidth) {
          c.save();
          c.beginPath();
          c.rect(0, 0, this.w, Math.max(0, water.y));
          c.clip();
          c.drawImage(
            im,
            (i % 4) * 320,
            Math.floor(i / 4) * 400,
            320,
            400,
            o.x - 2 * o.k,
            o.y - height * o.k,
            4 * o.k,
            5 * height * o.k,
          );
          c.restore();
        }
      }
      c.save();
      const h = o.y + o.k * lift;
      if (d > 0) {
        c.save();
        const warm = d <= SNAKE_WARN;
        c.strokeStyle = warm ? '#ffc37d' : '#bdf7e6';
        c.lineWidth = warm ? 1.65 : 1.1;
        const intensity = warm ? 1 : 0.65;
        // The first crest must clear the wings even on a narrow phone.
        const crest = warm ? clamp(1 - (SNAKE_WARN - d) / 7) : 0;
        glimmer(c, water.x, water.y, water.k * 1.8 + 12, warm ? '#ff843c' : '#72fff2', 0.32 * intensity);
        for (let i = 0; i < 4; i++) {
          const cycle = ((still ? 0.12 : age * 0.74) + i / 4) % 1;
          c.globalAlpha = intensity * (1 - cycle) * (1 + crest * cycle);
          c.beginPath();
          c.ellipse(
            water.x,
            water.y,
            water.k * (0.72 + cycle * 1.65 + crest * (0.7 + 1.65 * cycle)),
            water.k * (0.12 + cycle * 0.34 + crest * 0.24),
            0,
            0,
            Math.PI * 2,
          );
          c.stroke();
        }
        c.restore();
      }
      glimmer(
        c,
        o.x,
        h,
        o.k * 1.38 + 8,
        agitated ? '#ff3f23' : ping && d > SNAKE_WARN ? '#75fff2' : '#ff8647',
        surfaced * (0.25 + 0.14 * strike),
      );
      if (ping && d > 1.2) {
        // Project the exact low-altitude danger strip at the snake's depth.
        // One outline spans the area a lateral dodge actually needs to clear.
        const a = ground,
          high = a.y - a.ry * 0.24,
          low = a.y - a.ry + 0.2;
        const left = Math.max(a.x - a.rx, q.x - reach),
          right = Math.min(a.x + a.rx, q.x + reach);
        const [u, v, b, l] = [
          [left, high],
          [right, high],
          [right, low],
          [left, low],
        ].map(([x, y]) => this.project(x, y, q.s));
        const warn = agitated || d < 9;
        const alpha = clamp((d - 1.2) / 3) * clamp((g.scanUntil.get(q) - g.time) * 4);
        const line = warn ? '#ff654d' : '#ffaf72';
        c.globalAlpha = alpha;
        const curtain = c.createLinearGradient(u.x, u.y, l.x, l.y);
        curtain.addColorStop(0, warn ? '#f53f274c' : '#ff69372e');
        curtain.addColorStop(1, '#eb330500');
        c.beginPath();
        c.moveTo(u.x, u.y);
        c.lineTo(v.x, v.y);
        c.lineTo(b.x, b.y);
        c.lineTo(l.x, l.y);
        c.closePath();
        c.fillStyle = curtain;
        c.fill();
        c.strokeStyle = line;
        c.lineWidth = 1.6;
        c.setLineDash([5, 4]);
        c.beginPath();
        c.moveTo(u.x, u.y);
        c.lineTo(v.x, v.y);
        c.stroke();
        c.setLineDash([]);
        c.lineWidth = 2.5;
        for (const [end, sgn] of [
          [u, 1],
          [v, -1],
        ]) {
          c.beginPath();
          c.moveTo(end.x, end.y + 11);
          c.lineTo(end.x, end.y);
          c.lineTo(end.x + sgn * 8, end.y);
          c.stroke();
        }
        c.globalAlpha = alpha * 0.6;
        c.lineWidth = 1.1;
        c.beginPath();
        c.moveTo(u.x, u.y);
        c.lineTo(l.x, l.y);
        c.moveTo(v.x, v.y);
        c.lineTo(b.x, b.y);
        c.stroke();
      }
      c.restore();
    }
  }
  draw(t, g, dt, still) {
    const { w, h, ctx: c, r, camera: cam } = this;
    c.clearRect(0, 0, w, h);
    const forest = !!g?.level.forest;
    if (this.woods) this.woods.canvas.hidden = !forest;
    this.canvas.style.visibility = (g && !forest) || r ? 'visible' : 'hidden';
    if (r) {
      r.clear();
      this.bat.visible = this.hawk.visible = false;
      for (const m of this.moths) m.visible = false;
      if (this.serpents) for (const n of this.serpents) n.visible = false;
    }
    if (!g) return this.paintTitle(t, still);
    this.damage = Math.max(0, this.damage - dt * 2.7);
    const { p, level: l } = g;
    this.pose(g, still);
    if (!forest) this.tiles(p.s);
    const next = l.checkpoints[g.checkpoint + 1];
    const sun = forest ? 0 : sunlight(l, p.s);
    const alert = clamp(g.danger / HUNT_TIME);
    if (g.fall?.kind === 'swallowed') {
      // Freeze the trees behind the close-up, then draw this encounter with
      // its own camera. No other actor or HUD marker can obscure the strike.
      const outside = this.woods.canvas;
      if (this.cut !== g.fall || this.cutW !== w || this.cutH !== h) {
        this.woods.draw(this, g, t);
        if (r) {
          this.woods.ctx.drawImage(this.canvas, 0, 0, outside.width, outside.height);
          r.clear();
        }
        this.cut = g.fall;
        this.cutW = w;
        this.cutH = h;
      }
      this.swallow.draw(c, w, h, g.fall.t);
      const fade = clamp((g.fall.t - SWALLOW_TIME + 0.38) / 0.38);
      const glow = c.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.59);
      glow.addColorStop(0, 'rgba(1,5,12,' + fade + ')');
      glow.addColorStop(0.56, 'rgba(2,7,13,' + clamp(0.04 + fade) + ')');
      glow.addColorStop(1, 'rgba(2,5,10,' + clamp(0.84 + fade) + ')');
      c.fillStyle = glow;
      c.fillRect(0, 0, w, h);
      return;
    }
    if (forest) this.woods.draw(this, g, still ? 0 : t);
    else if (r) {
      const u = this.material.uniforms;
      u.bat.value.set(p.x, p.y, -p.s);
      u.tint.value.fromArray(tint[g.index]);
      u.time.value = t;
      u.blackout.value = g.overload ? 1 : 0;
      u.zone.value = sun;
      if (next) u.glow.value.set(next.x, next.y, -next.s);
      else u.glow.value.set(0, 0, 1000);
      u.calls.value.forEach((v, i) => {
        const q = g.waves[i];
        if (q) v.set(q.x, q.y, -q.s, (q.strong ? 1 : -1) * Math.max(q.age, 0.0001));
        else v.set(0, 0, 0, 0);
      });
      r.render(this.scene, cam);
    } else
      this.cpu.render(
        cam,
        Array.from(this.chunks.values(), (v) => v.geo),
        g,
        t,
      );
    const ahead = section(l, p.s + 23),
      focus = this.project(ahead.x, ahead.y, p.s + 23);
    const beam = clamp((p.s - l.length + 27) / 27);
    const lit = reached(g, { ...ahead, s: p.s + 21 });
    glimmer(
      c,
      focus.x,
      focus.y,
      h * 0.39,
      sun > 0.2 ? '#ffaa4b' : '#46c4ff',
      0.048 + lit * 0.12 + sun * 0.12,
    );
    if (beam > 0) glimmer(c, focus.x, focus.y, h * (0.14 + beam * 0.85), '#fff2ce', beam * 1.47);
    if (sun > 0.01) {
      const shaft = c.createLinearGradient(0, 0, 0, h * 0.79);
      shaft.addColorStop(0, 'rgba(255,207,127,' + sun * 0.36 + ')');
      shaft.addColorStop(1, '#ffd08000');
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.fillStyle = shaft;
      for (let i = 0; i < 8; i++) {
        const x = w * 0.71 + h * (i * 0.036 + Math.sin(i * 27 + t * 0.95) * 0.049);
        c.globalAlpha = 0.12 + Math.sin(i * 4) ** 4 * 0.28;
        c.beginPath();
        c.moveTo(x, 0);
        c.lineTo(x + h * 0.05, 0);
        c.lineTo(x - h * 0.36, h * 0.84);
        c.lineTo(x - h * 0.49, h * 0.84);
        c.fill();
      }
      c.restore();
    }
    if (next && next.s - p.s < 29) {
      const q = this.project(next.x, next.y, next.s),
        alpha = clamp(1 - (next.s - p.s) / 30);
      glimmer(c, q.x, q.y, q.k * 2.3, '#72dfeb', alpha * 0.49);
      c.save();
      c.globalAlpha = alpha;
      c.translate(q.x, q.y);
      c.rotate(Math.PI / 4);
      c.strokeStyle = '#bbfaff';
      c.lineWidth = 1.3;
      const size = clamp(q.k * 0.38, 4, 21);
      c.strokeRect(-size, -size, size * 2, size * 2);
      c.fillStyle = '#caffff';
      c.fillRect(-2, -2, 4, 4);
      c.restore();
    }
    if (forest) {
      // Draw the moving return across the stream, independent of the device's
      // 3D path. The pale front also shows how far a short call has travelled.
      if (!g.overload)
        for (const pulse of g.waves) {
          const reach = pulse.strong ? 48 : 20;
          const r = pulse.age * 52;
          if (r >= reach || r < 1) continue;
          c.save();
          c.lineWidth = 1.8;
          c.strokeStyle = '#89fbff';
          c.globalAlpha = 0.68 * clamp((reach - r) / 6);
          c.beginPath();
          for (let i = -24; i <= 24; i++) {
            const angle = i * 0.049;
            const x = pulse.x + Math.sin(angle) * r,
              s = pulse.s + Math.cos(angle) * r;
            const a = section(g.level, s);
            const pt = this.project(x, a.y - a.ry + 0.3, s);
            if (i === -24) c.moveTo(pt.x, pt.y);
            else c.lineTo(pt.x, pt.y);
          }
          c.stroke();
          c.restore();
        }
      this.wildlife(g, t, still);
    }
    let mSlot = 0;
    const body = this.project(p.x, p.y, p.s);
    for (const [i, m] of l.moths.entries()) {
      const distance = m.s - p.s;
      if (g.taken.has(i) || distance > (forest ? 48 : 42) || distance < -1.1) continue;
      const ping = reached(g, m);
      if (forest ? !g.scanned(m) : distance > 18 && !ping) continue;
      const x = m.x + Math.sin(t * 3.3) * 0.11,
        y = m.y + Math.sin(t * 4.3) * 0.12;
      const u = this.project(x, y, m.s);
      glimmer(c, u.x, u.y, u.k * 1.13 + 15, '#ff9c18', 0.43);
      glimmer(c, u.x, u.y, u.k * 0.27 + 6, '#ffbc37', 0.67);
      this.actor('moth', this.moths?.[mSlot++], x, y, m.s, 0.65, t, Math.sin(t * 6) * 0.25);
      if (forest) {
        // The diminishing ring shows how long the moth will keep flying.
        const left = g.remainingEcho(m);
        c.save();
        c.globalAlpha = 0.92;
        c.strokeStyle = '#ffda82';
        c.lineWidth = 1.75;
        c.beginPath();
        c.arc(u.x, u.y, clamp(u.k * 0.43 + 6, 10, 62), -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * left);
        c.stroke();
        c.restore();
      }
      if (distance > 3.5) {
        c.save();
        c.fillStyle = '#ffdf9b';
        c.shadowColor = '#090304';
        c.shadowBlur = 4;
        c.textAlign = 'center';
        c.font = '600 12px system-ui';
        let labelY = u.y - Math.max(18, u.k * 0.46 + (forest ? 9 : 0));
        if (Math.abs(u.x - body.x) < body.k * 1.1 + 15 && Math.abs(labelY - body.y) < body.k * 0.45 + 11)
          labelY = body.y - body.k * 0.45 - 11;
        c.fillText(Math.round(distance) + ' m', u.x, labelY);
        c.restore();
      }
    }
    if (!still)
      for (const [u, v, q, z] of specks) {
        const s = p.s + (0.5 + ((q * 34 - (p.s % 34) + 34) % 34));
        const sec = section(l, s);
        const a = this.project(
          sec.x + u * sec.rx * 0.88,
          sec.y + v * sec.ry * 0.9 + Math.sin(t + z * 12) * 0.1,
          s,
        );
        if (a.x < 0 || a.x > w || a.y < 0 || a.y > h) continue;
        if (forest && z > 0.81) {
          const alpha = 0.47 + 0.36 * Math.sin((still ? 0 : t) * 2 + q * 187);
          glimmer(c, a.x, a.y, clamp(a.k * 0.1, 4, 14), '#98ffb2', alpha * 0.75);
          c.fillStyle = '#fff7af';
          c.globalAlpha = alpha;
        } else {
          c.globalAlpha = clamp((0.06 + lit * 0.19 + sun * 0.26) * z + 0.02);
          c.fillStyle = sun > 0.2 ? '#ffebbb' : '#b6e7ff';
        }
        const sz = clamp(0.017 * a.k * z, 1, 2.9);
        c.fillRect(a.x, a.y, sz, sz);
      }
    c.globalAlpha = 1;
    let bx = p.x,
      by = p.y + Math.cos(t * 3.6) * 0.053,
      bs = p.s;
    const caught = g.fall?.kind === 'caught';
    if (caught) {
      const rise = clamp((g.fall.t - 0.2) / 1.4);
      by += rise * rise * 9;
      bx += rise * 2;
      bs += rise * 4;
    }
    const scale = clamp(w / h, 0.7, 1);
    if (this.r) this.key.position.set(bx + 0.88, by + 0.52, 1.12 - bs);
    if (!g.fall || caught) {
      const u = this.project(bx, by, bs);
      glimmer(c, u.x, u.y, u.k * 1.1, '#409dda', 0.145);
      this.actor(
        'bat',
        this.bat,
        bx,
        by,
        bs,
        1.92 * scale,
        t,
        caught ? 2.5 : -p.vx * 0.075,
        p.vy * 0.041,
        g.braking ? 0.42 : 0.93,
      );
    }
    // In open sky the hawk banks into view, dives and takes the bat upward.
    // Light shining through a cave opening has no connection to predators.
    if (forest && (!g.fall || caught)) {
      const zone = l.zones.find((z) => p.s <= z.to + 4 && p.s >= z.from - 20);
      if (zone || caught) {
        const glide = 1 - alert * alert * (3 - 2 * alert),
          far = p.s + 11;
        const q = section(l, far),
          bank = Math.sin(t * 1.07);
        const x = bx + (q.x + bank * 3.4 - bx) * glide;
        const y = by + 0.46 + (q.y + 3.55 + 0.44 * Math.sin(t * 2) - by - 0.46) * glide;
        const spread = caught ? 3.7 : 4.1;
        const fade = zone ? Math.min(1, (p.s - zone.from + 20) / 6, (zone.to + 4 - p.s) / 4) : 1;
        this.actor(
          'hawk',
          this.hawk,
          x,
          y,
          bs + 11 * glide,
          spread * clamp(fade, 0.12, 1),
          t,
          glide * 0.45 * Math.cos(t * 1.07) + 0.09 * bank,
          0.19 * Math.sin(alert * Math.PI),
        );
      }
    }
    if (this.r) {
      r.clearDepth();
      r.render(this.critters, cam);
    }
    for (const q of this.dust) {
      q.life -= dt;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      q.s += q.vs * dt;
      const a = this.project(q.x, q.y, q.s);
      if (a.k) {
        c.fillStyle = q.color;
        c.globalAlpha = clamp(q.life * 2);
        c.fillRect(a.x, a.y, 2.5, 2.5);
      }
    }
    c.globalAlpha = 1;
    this.dust = this.dust.filter((q) => q.life > 0);
    if (alert || this.damage || g.overload) {
      const pulse = c.createRadialGradient(
        w * 0.5,
        h * 0.5,
        h * 0.19,
        w * 0.5,
        h * 0.5,
        Math.hypot(w, h) * 0.56,
      );
      pulse.addColorStop(0, '#e94d3000');
      pulse.addColorStop(
        1,
        'rgba(230,55,21,' + clamp(alert * 0.51 + this.damage * 0.55 + (g.overload ? 0.27 : 0)) + ')',
      );
      c.fillStyle = pulse;
      c.fillRect(0, 0, w, h);
    }
  }
}
