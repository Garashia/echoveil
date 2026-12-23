import { levels, blocked } from './levels.js';

export const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const ECHO_TIME = 0.64,
  HUNT_TIME = 2.7,
  NEED = 3;
export const inZone = (level, x) => level.zones.some((z) => x >= z.from && x <= z.to);
export const sheltered = (level, p) => level.cover.some((h) => distance(h, p) <= h.r);
export const timeString = (t) =>
  Math.floor(t / 60)
    .toString()
    .padStart(2, '0') +
  ':' +
  (Math.floor(t) % 60).toString().padStart(2, '0');

// Simulation operates entirely in map coordinates. UI, audio and drawing subscribe
// to discrete game events, so that the same routes can be replayed without a DOM.
export class Flight {
  constructor(index, emit = () => {}) {
    this.index = index;
    this.level = levels[index];
    this.emit = emit;
    this.time = 0;
    this.losses = 0;
    this.checkpoint = -1;
    this.taken = new Set();
    this.scanned = new Map();
    this.ended = false;
    this.respawn();
  }
  respawn() {
    this.p = { ...(this.level.checkpoints[this.checkpoint] || this.level.spawn), vx: 0, vy: 0 };
    this.hearts = 3;
    this.invincible = 1;
    this.danger = 0;
    this.stun = 0;
    this.inRed = false;
    this.hidden = false;
    this.fall = null;
    this.waves = [];
    this.cooldown = 0;
    this.echo(true);
  }
  echo(auto = false) {
    if (this.cooldown > 0 || this.fall || this.ended) return false;
    this.cooldown = auto ? 0 : ECHO_TIME;
    // Merge overlapping origins on a small grid, bounding memory during long flights.
    const { x, y } = this.p,
      key = Math.floor(x / 36) * 100 + Math.floor(y / 36);
    if (!this.scanned.has(key)) this.scanned.set(key, { x, y, time: this.time });
    this.waves.unshift({ x: this.p.x, y: this.p.y, age: 0 });
    this.waves.length = Math.min(this.waves.length, 6);
    this.emit('echo', this.p, auto);
    return true;
  }
  lose(kind) {
    this.fall = { kind, t: 0 };
    this.losses++;
    this.emit(kind, this.p);
  }
  move(dt, dx, dy) {
    const p = this.p;
    const a = 1 - Math.exp(-dt * 14);
    const speed = 215 / Math.max(1, Math.hypot(dx, dy));
    p.vx += (dx * speed - p.vx) * a;
    p.vy += (dy * speed - p.vy) * a;
    const nx = p.x + p.vx * dt,
      ny = p.y + p.vy * dt;
    if (!blocked(this.level, nx, ny)) {
      p.x = nx;
      p.y = ny;
      return;
    }
    // A small radial sweep estimates the inward normal even on angular ledges.
    let ax = 0,
      ay = 0;
    for (let i = 0; i < 16; i++) {
      const x = Math.cos((i * Math.PI) / 8),
        y = Math.sin((i * Math.PI) / 8);
      if (blocked(this.level, p.x + x * 5, p.y + y * 5)) {
        ax -= x;
        ay -= y;
      }
    }
    const len = Math.hypot(ax, ay) || 1;
    ax /= len;
    ay /= len;
    const vn = Math.min(0, p.vx * ax + p.vy * ay);
    const hit = this.invincible <= 0;
    if (hit) {
      this.hearts--;
      this.invincible = 1.5;
      this.stun = 0.1;
      this.emit('wall', p);
    }
    p.vx += ax * ((hit ? 185 : 0) - vn);
    p.vy += ay * ((hit ? 185 : 0) - vn);
    const tx = p.x + p.vx * dt,
      ty = p.y + p.vy * dt;
    if (!blocked(this.level, tx, ty)) {
      p.x = tx;
      p.y = ty;
    } else if (!blocked(this.level, tx, p.y)) p.x = tx;
    else if (!blocked(this.level, p.x, ty)) p.y = ty;
    if (this.hearts < 1) this.lose('crash');
  }
  step(dt, dx, dy, echo) {
    if (this.ended) return;
    this.time += dt;
    for (const w of this.waves) w.age += dt;
    while (this.waves.at(-1)?.age > 3.65) this.waves.pop();
    if (this.fall) {
      this.fall.t += dt;
      if (this.fall.t > (this.fall.kind === 'caught' ? 2.1 : 1.35)) {
        this.respawn();
        this.emit('respawn', this.p);
      }
      return;
    }
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.invincible = Math.max(0, this.invincible - dt);
    this.stun = Math.max(0, this.stun - dt);
    if (echo) this.echo();
    this.move(dt, this.stun ? 0 : dx, this.stun ? 0 : dy);
    if (this.fall) return;
    const { p, level: l } = this;
    const red = inZone(l, p.x);
    const hide = sheltered(l, p);
    if (red && !this.inRed) this.emit('warn', p);
    if (hide && !this.hidden) this.emit('shelter', p);
    const prev = this.danger;
    this.inRed = red;
    this.hidden = hide;
    this.danger = red && !hide ? prev + dt : 0;
    if (this.danger >= 1.7 && prev < 1.7) this.emit('hawk', p);
    if (this.danger >= HUNT_TIME) {
      this.lose('caught');
      return;
    }
    for (const [id, m] of l.moths.entries()) {
      if (!this.taken.has(id) && distance(p, m) < 35) {
        this.taken.add(id);
        this.hearts = Math.min(3, this.hearts + 1);
        this.emit('moth', m, this.taken.size);
        if (this.taken.size === NEED) this.emit('open', m);
      }
    }
    // Crossing a crystal saves progress even if the player takes a different tunnel.
    for (const [i, c] of l.checkpoints.entries()) {
      if (i > this.checkpoint && (p.x >= c.x || distance(p, c) < 32)) {
        this.checkpoint = i;
        this.hearts = 3;
        this.emit('crystal', c);
      }
    }
    if (this.taken.size >= NEED && distance(p, l.goal) < 45) {
      this.ended = true;
      this.emit('clear', l.goal);
    }
  }
}
