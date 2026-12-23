import { levels, levelForRun, section } from './levels.js';

export const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const timeString = (seconds) =>
  [Math.floor(seconds / 60), Math.floor(seconds) % 60].map((n) => String(n).padStart(2, '0')).join(':');

export const HUNT_TIME = 2.4;
export const DETECT_TIME = 1.2;
export const SNAKE_RANGE = 2.45;
export const AGITATED_RANGE = 3.7;
// The warning is independent of active sonar. Even a full-speed approach
// gives two seconds to react. Freeze the reach for the final eight metres.
export const SNAKE_WARN = 16;
const MIN_WARNING_TIME = 1.5;
const LOCK_REACH = 8;
export const SWALLOW_TIME = 2.8;
const BAT = 0.38;
const EPS = 1e-8;
const countdown = (t, dt) => (t <= dt + EPS ? 0 : t - dt);

// At a fixed depth and height a cone blocks a horizontal interval. Offset
// the sloped face along its normal by the bat radius and round the tip.
function halfWidth(rock, s, y) {
  const height = (y - rock.y) * (rock.up ? 1 : -1);
  const ds = s - rock.s;
  if (height > rock.h + BAT || Math.abs(ds) > rock.r + BAT) return 0;
  const slope = rock.r / rock.h;
  const normal = Math.hypot(1, slope);
  let radiusSq;
  if (height > rock.h + (BAT * slope) / normal) {
    radiusSq = BAT * BAT - (height - rock.h) ** 2;
  } else {
    const radius = Math.min(rock.r + BAT, (rock.h - height) * slope + BAT * normal);
    radiusSq = radius * radius;
  }
  return Math.sqrt(Math.max(0, radiusSq - ds * ds));
}

// Find a clear position at the current depth. Checking the other cone as
// well prevents a slide out of one spire pushing the bat into its neighbour.
function slidePast(p, c, rocks) {
  let best = Infinity,
    tx = p.x,
    ty = p.y;
  function candidate(y) {
    const fraction = (y - c.y) / (c.ry - BAT);
    if (Math.abs(fraction) > 1) return;
    const w = (c.rx - BAT) * Math.sqrt(1 - fraction ** 2);
    const min = c.x - w,
      max = c.x + w;
    let left = clamp(p.x, min, max),
      right = left;
    for (let pass = 0; pass < rocks.length; ++pass) {
      for (const rock of rocks) {
        const width = halfWidth(rock, p.s, y);
        if (Math.abs(left - rock.x) < width) left = rock.x - width - EPS;
        if (Math.abs(right - rock.x) < width) right = rock.x + width + EPS;
      }
    }
    if (left < min && right > max) return;
    const x = right > max || (left >= min && p.x - left < right - p.x) ? left : right;
    const cost = (x - p.x) ** 2 + (y - p.y) ** 2;
    if (cost < best) {
      best = cost;
      tx = x;
      ty = y;
    }
  }
  candidate(p.y);
  for (let d = 0.08; d < 2 * c.ry && d * d < best; d += 0.08) {
    candidate(p.y + d);
    candidate(p.y - d);
  }
  slide(p, tx, ty);
}

function slide(p, x, y) {
  const dx = x - p.x,
    dy = y - p.y;
  const length = Math.hypot(dx, dy);
  if (length < EPS) return;
  const inward = Math.min(0, (p.vx * dx + p.vy * dy) / length);
  p.vx -= (inward * dx) / length;
  p.vy -= (inward * dy) / length;
  p.x = x;
  p.y = y;
}

export class Flight {
  constructor(index, emit = () => {}, mirror) {
    this.index = index;
    this.mirror = levels[index].forest && (mirror ?? Math.random() < 0.5);
    this.level = levelForRun(index, this.mirror);
    this.emit = emit;
    this.scanTargets = this.level.forest ? [...this.level.snakes, ...this.level.moths] : [];
    this.checkpoint = -1;
    this.taken = new Set();
    this.time = 0;
    this.losses = 0;
    this.pingCount = this.totalNoise = this.hits = 0;
    this.quietGoal = [300, 390, 480, 360][index];
    this.overloadCount = 0;
    this.ended = false;
    this.respawn();
  }

  get detection() {
    return this.danger ? 0 : countdown(DETECT_TIME, this.exposure);
  }

  get nextSnake() {
    return this.level.snakes.find((snake) => snake.s > this.p.s + EPS) ?? null;
  }

  scanned(target) {
    return !this.overload && this.time + EPS < (this.scanUntil.get(target) ?? 0);
  }

  remainingEcho(target) {
    if (!this.scanned(target)) return 0;
    return clamp((this.scanUntil.get(target) - this.time) / this.scanDuration.get(target));
  }

  agitated(snake) {
    return this.alerted.has(snake);
  }

  strikeRange(snake) {
    return this.agitated(snake) ? AGITATED_RANGE : SNAKE_RANGE;
  }

  get awards() {
    return [
      this.taken.size === 5,
      !this.losses && !this.hits && !this.overloadCount,
      this.totalNoise <= this.quietGoal && !this.overloadCount && !this.losses,
    ];
  }

  respawn() {
    const { x, y } = section(this.level, 0);
    const start = this.level.checkpoints[this.checkpoint] ?? { s: 0, x, y };
    this.p = { ...start, vx: 0, vy: 0 };
    this.hearts = 3;
    this.invincible = 1;
    this.touched = new Set();
    this.noise = this.cooldown = this.overload = this.quiet = this.danger = 0;
    this.inRed = this.hidden = this.low = false;
    this.exposure = 0;
    this.recenter = false;
    this.fall = null;
    this.pendingScans = [];
    this.scanUntil = new Map();
    this.scanDuration = new Map();
    this.alerted = new Set();
    this.warning = null;
    this.waves = [];
    if (!this.level.forest) {
      this.waves.push({ ...start, age: 0, strong: true });
      this.emit('startEcho', this.p, true);
    }
  }

  echo(strong = false) {
    if (this.ended || this.fall || this.cooldown || this.overload) return false;
    this.quiet = 0;
    const cost = strong ? 60 : 24;
    this.totalNoise += cost;
    this.noise = Math.min(100, this.noise + cost);
    if (this.noise === 100) {
      this.overload = 3;
      this.overloadCount++;
      this.hearts--;
      this.emit('overload', this.p);
      if (!this.hearts) this.lose('crash');
      return false;
    }
    this.pingCount++;
    this.cooldown = strong ? 0.75 : 0.5;
    const { s, x, y } = this.p;
    this.waves.unshift({ s, x, y, age: 0, strong });
    this.waves.length = Math.min(6, this.waves.length);
    // Distance is measured from the call's origin, not the moving bat.
    for (const target of this.scanTargets) {
      if (target.s <= s) continue;
      const d = Math.hypot(target.s - s, target.x - x, target.y - y);
      if (d > (strong ? 48 : 20) + EPS) continue;
      const arrival = this.time + d / 52;
      const agitate = strong && d <= 20 + EPS && this.level.snakes.includes(target);
      this.pendingScans.push({ target, arrival, until: arrival + (strong ? 4.5 : 2.3), agitate });
    }
    this.emit('echo', this.p, strong);
    return true;
  }

  receiveScans() {
    for (let i = this.pendingScans.length - 1; i >= 0; i--) {
      const { target, arrival, until, agitate } = this.pendingScans[i];
      if (this.time + EPS < arrival) continue;
      this.pendingScans.splice(i, 1);
      if (target.s < this.p.s) continue;
      if (until > (this.scanUntil.get(target) ?? 0)) {
        this.scanUntil.set(target, until);
        this.scanDuration.set(target, until - arrival);
      }
      this.emit('scan', target);
      if (agitate && target.s - this.p.s > LOCK_REACH + EPS && !this.agitated(target)) {
        this.alerted.add(target);
        this.emit('agitate', target);
      }
    }
  }

  lose(kind, snake) {
    this.fall = { kind, t: 0 };
    if (snake) this.fall.snake = snake;
    this.losses++;
    this.emit(kind, this.p, snake);
  }

  impact() {
    if (this.invincible) return;
    this.invincible = 1.5;
    this.hits++;
    this.hearts--;
    this.recenter = true;
    this.emit('wall', this.p);
    if (!this.hearts) this.lose('crash');
  }

  move(dt, dx, dy, brake) {
    const { p, level } = this;
    const prev = section(level, p.s);
    p.s = Math.min(level.length, p.s + dt * (brake ? 4 : 8));
    const c = section(level, p.s);
    // Velocity is relative to the bend, so a neutral stick follows the cave.
    // Briefly guide an unsteered bat off the wall after impact. Steering
    // always takes priority and normal coasting retains the chosen offset.
    if (this.recenter && this.invincible && this.hearts < 3 && !dx && !dy) {
      dx = (prev.x - p.x) * 0.32;
      dy = (prev.y - p.y) * 0.32;
    }
    const gain = 1 - Math.exp(-12 * dt);
    const speed = 7 / Math.max(1, Math.hypot(dx, dy));
    p.vx += (speed * dx - p.vx) * gain;
    p.vy += (speed * dy - p.vy) * gain;
    p.x += c.x - prev.x + p.vx * dt;
    p.y += c.y - prev.y + p.vy * dt;

    const u = p.x - c.x,
      v = p.y - c.y;
    const radial = Math.hypot(u / (c.rx - BAT), v / (c.ry - BAT));
    if (radial > 1 + EPS) {
      slide(p, c.x + u / radial, c.y + v / radial);
      // Above an open roof this is a flight-height limit, not a rock.
      const open =
        v > c.ry * 0.5 &&
        (level.forest ||
          p.s >= level.length - 14 ||
          level.skylights.some((z) => p.s >= z.from - 5 && p.s <= z.to + 5));
      if (!open) this.impact();
    }
    for (const rock of level.spires) {
      if (Math.abs(p.s - rock.s) > rock.r + BAT) continue;
      if (Math.abs(p.x - rock.x) >= halfWidth(rock, p.s, p.y)) continue;
      const adjacent = level.spires.filter((r) => Math.abs(p.s - r.s) <= r.r + BAT);
      slidePast(p, c, adjacent);
      if (!this.touched.has(rock)) {
        this.touched.add(rock);
        this.impact();
      }
      break;
    }
    return c;
  }

  hunt(dt, c, snake, previousS) {
    const { p, level } = this;
    if (!level.forest) return;
    this.low = p.y < c.y - 0.24 * c.ry;
    // Compare the snake selected before moving to the position after moving.
    // This catches the crossing even if no frame lands exactly on the strike.
    if (snake) {
      if (snake.s - p.s <= SNAKE_WARN + EPS && this.warning?.snake !== snake) {
        this.warning = { snake, at: this.time };
        this.emit('hiss', snake);
      }
      if (p.s + EPS >= snake.s) {
        // A new checkpoint or a skipped approach must never create an
        // unannounced capture, even when the bat is already in range.
        const armed = this.time - this.warning.at + EPS >= MIN_WARNING_TIME;
        this.warning = null;
        if (armed && this.low && Math.abs(p.x - snake.x) <= this.strikeRange(snake)) {
          this.lose('swallowed', snake);
          return;
        }
        this.alerted.delete(snake);
      }
    }
    const zone = level.zones.find((z) => p.s + EPS >= z.from && p.s + EPS < z.to);
    if (zone && !this.inRed) {
      this.emit('warn', p);
      // Only count the part of the step that was actually inside the clearing.
      dt *= clamp((p.s - zone.from) / (p.s - previousS));
    }
    this.inRed = !!zone;
    this.hidden = this.inRed && this.low;
    if (!zone || this.hidden) {
      if (this.hidden && this.danger > 0) this.emit('shelter', p);
      this.danger = this.exposure = 0;
      return;
    }
    // Silence buys a short interval in the open. Once the hawk has a visual
    // lock, the bat must actually dive or leave the clearing.
    if (!this.danger) {
      if (this.noise <= 40) {
        const grace = this.detection;
        this.exposure += dt;
        if (dt + EPS < grace) return;
        dt = Math.max(0, dt - grace);
      }
      this.emit('hawk', p);
    }
    // Keep the lock on an exact frame boundary without charging a whole tick.
    this.danger = clamp(this.danger + dt, Number.EPSILON, HUNT_TIME);
    if (this.danger >= HUNT_TIME - EPS) this.lose('caught');
  }

  step(dt, dx = 0, dy = 0, brake = false) {
    // Bound forward movement to 13.4 cm per substep, even after a slow frame.
    const ticks = Math.ceil(dt * 60);
    for (let i = 0; i < ticks && !this.ended; i++) this.advance(dt / ticks, dx, dy, brake);
  }

  advance(dt, dx, dy, brake) {
    // Stop the timer at the exact moment of crossing, even between frames.
    if (!this.fall) dt = Math.min(dt, (this.level.length - this.p.s) / (brake ? 4 : 8));
    this.time += dt;
    for (const wave of this.waves) wave.age += dt;
    this.waves = this.waves.filter((w) => w.age < (w.strong ? 6.5 : 3));
    if (this.fall) {
      this.fall.t += dt;
      const duration = this.fall.kind === 'swallowed' ? SWALLOW_TIME : 2.1;
      if (this.fall.t >= duration - EPS) {
        this.respawn();
        this.emit('respawn', this.p);
      }
      return;
    }
    this.invincible = countdown(this.invincible, dt);
    this.cooldown = countdown(this.cooldown, dt);
    if (this.overload) {
      this.overload = countdown(this.overload, dt);
      if (!this.overload) this.noise = 0;
    } else {
      this.quiet += dt;
      const decay = clamp(this.quiet - 0.8, 0, dt);
      this.noise = Math.max(0, this.noise - 17 * decay);
    }

    const { p, level } = this;
    const snake = this.nextSnake,
      previousS = p.s;
    const c = this.move(dt, dx, dy, brake);
    if (this.fall) return;
    // Resolve the arrival at the bat's current depth before testing the strike.
    if (this.pendingScans.length) this.receiveScans();
    this.hunt(dt, c, snake, previousS);
    if (this.fall) return;
    for (const [i, m] of level.moths.entries()) {
      if (level.forest && !this.scanned(m)) continue;
      if (this.taken.has(i) || Math.hypot(p.s - m.s, p.x - m.x, p.y - m.y) > 1.55) continue;
      this.taken.add(i);
      this.hearts = Math.min(3, this.hearts + 1);
      this.noise = Math.max(0, this.noise - 20);
      this.emit('moth', m, this.taken.size);
    }
    const next = level.checkpoints[this.checkpoint + 1];
    if (next && p.s >= next.s - EPS) {
      this.checkpoint++;
      this.emit('crystal', next, this.checkpoint);
    }
    if (p.s >= level.length - EPS) {
      p.s = level.length;
      this.ended = true;
      this.emit('clear', p);
    }
  }
}
