import test from 'node:test';
import assert from 'node:assert/strict';
import {
  Flight,
  HUNT_TIME,
  DETECT_TIME,
  SNAKE_RANGE,
  SNAKE_WARN,
  AGITATED_RANGE,
  SWALLOW_TIME,
} from '../src/flight.js';
import { levels, section } from '../src/levels.js';

const dt = 1 / 60;
const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-6, `expected ${expected}, got ${actual}`);

function start(index = 0, mirror = false) {
  const events = [];
  const game = new Flight(index, (name) => events.push(name), mirror);
  return { game, events, count: (name) => events.filter((e) => e === name).length };
}

// Routes are [forward metres, x and y relative to the cave's centreline].
// Follow an interpolated target using only the same input API as a player.
const routes = [
  [
    [0, 0, 0],
    [18, 2.3, 1],
    [37, 3.6, 1.4],
    [54, -3, -1.1],
    [61, -3, -1.1],
    [81, 1.3, -2.7],
    [117, 1.3, -2.7],
    [136, -3.4, 1.5],
    [157, 3.6, 1.2],
    [190, -4.8, 1.6],
    [221, -3.6, 1.3],
    [240, 3.7, -1.6],
    [260, 0, 0],
  ],
  [
    [0, 0, 0],
    [25, -3.8, 1],
    [51, 3.6, -1.4],
    [78, 1, -3.1],
    [110, 1, -3.1],
    [129, -5.4, 1.4],
    [155, 3.55, 1],
    [180, -3.5, 1],
    [211, -2.7, -0.3],
    [247, -2.7, -0.3],
    [265, -3.6, -1.2],
    [287, -5.4, 1.6],
    [312, -3.8, -1.5],
    [335, 0, 0],
  ],
  [
    [0, 0, 0],
    [23, 3.6, -1.35],
    [46, -3.6, 1],
    [72, -3, -2.6],
    [107, -3, -2.6],
    [123, -3.8, -1.4],
    [147, 4.5, 1.5],
    [166, 3.6, -1.5],
    [186, 2.7, -2.95],
    [222, 2.7, -2.95],
    [240, -5.25, 1.4],
    [265, -3.6, 0.9],
    [286, 3.6, -1.3],
    [308, 1, -2.5],
    [343, 1, -2.5],
    [360, 5.5, 1.3],
    [384, 3.65, 1.6],
    [406, 0, 0],
  ],
  [
    [0, 0, 0],
    [13, 1, -2.9],
    [44, 3.6, -2.9],
    [49, 3.6, -2.9],
    [64, -3.4, -2.9],
    [75, -3.4, 1],
    [93, -1.1, -2.95],
    [111, -1.1, -2.95],
    [134, 2.95, -2.9],
    [145, 2.95, -2.9],
    [166, -1.5, 0],
    [174, 1.6, -2.9],
    [193, 1.6, -2.9],
    [211, -3.75, -2.95],
    [226, -3.75, -2.95],
    [242, 0, 0],
    [255, 1.6, -2.95],
    [266, 1.6, -2.95],
    [294, -3.2, -2.8],
    [306, -3.2, -2.8],
    [320, 0, 0],
  ],
];

function fly(game, route, end = game.level.length, keys = false, scan = false) {
  const calls = new Set();
  const button = (v) => (Math.abs(v) > 0.5 ? Math.sign(v) : 0);
  const until = game.time + game.level.length / 8 + 1;
  while (game.p.s < end - 1e-6 && !game.ended) {
    assert.ok(!game.fall && game.time < until, 'Flight interrupted at ' + game.p.s);
    if (scan && game.level.forest) {
      const m = game.level.moths.find((m) => m.s > game.p.s && m.s - game.p.s <= 14);
      if (m && !calls.has(m) && !game.scanned(m) && game.echo()) calls.add(m);
    }
    const s = Math.min(game.p.s + 1.5, game.level.length);
    const next = route.findIndex((p) => p[0] >= s);
    const [a, x, y] = route[next - 1],
      [b, u, v] = route[next];
    const t = (s - a) / (b - a);
    const c = section(game.level, game.p.s);
    const dx = c.x + x + (u - x) * t - game.p.x;
    const dy = c.y + y + (v - y) * t - game.p.y;
    if (keys) game.step(1 / 60, button(dx), button(dy));
    else game.step(1 / 30, dx, dy);
  }
}

for (const [index, level] of levels.entries()) {
  test(level.name + ' provides a smooth passage with obstacle-free skylights', () => {
    let prev = section(level, -15);
    for (let s = -14; s <= level.length + 90; s++) {
      const c = section(level, s);
      assert.ok(c.rx > 4 && c.ry > 4);
      assert.ok(Math.hypot(c.x - prev.x, c.y - prev.y) <= 0.3);
      prev = c;
    }
    assert.equal(level.skylights.length, index + 1);
    assert.equal(level.zones.length, level.forest ? level.skylights.length : 0);
    for (const { from, to } of level.skylights) {
      assert.ok(level.spires.every((p) => p.s + p.r < from || p.s - p.r > to));
    }
    for (const p of level.checkpoints) {
      const c = section(level, p.s);
      close(c.x, p.x);
      close(c.y, p.y);
    }
  });

  for (const keys of [true, false]) {
    test(
      level.name +
        ' full speed, all five moths, no hits with ' +
        (keys ? 'eight-way keys' : 'analog steering'),
      () => {
        const { game, count } = start(index);
        fly(game, routes[index], level.length, keys, true);
        assert.equal(game.ended, true);
        assert.equal(game.losses, 0);
        assert.equal(count('wall'), 0);
        assert.equal(count('swallowed'), 0);
        assert.equal(count('hiss'), level.snakes.length);
        assert.equal(game.nextSnake, null);
        assert.equal(count('crystal'), level.checkpoints.length);
        assert.equal(count('warn'), level.zones.length);
        assert.equal(count('hawk'), 0);
        assert.equal(count('moth'), 5);
        assert.equal(game.taken.size, 5);
        assert.equal(game.echo(), false);
        game.step(1);
        close(game.time, level.length / 8);
        assert.equal(count('clear'), 1);
      },
    );
  }

  test(level.name + ' cannot be cleared by idling through repeated respawns', () => {
    for (const brake of [false, true]) {
      const { game } = start(index);
      for (let i = 0; i < 300 && game.losses < 6 && !game.ended; i++) game.step(1, 0, 0, brake);
      assert.equal(game.ended, false);
      assert.equal(game.losses, 6);
    }
  });
}

test('neutral control follows the centreline and braking halves forward speed', () => {
  const { game } = start();
  game.step(1);
  close(game.p.s, 8);
  game.step(1, 0, 0, true);
  close(game.p.s, 12);
  const c = section(game.level, 12);
  close(game.p.x, c.x);
  close(game.p.y, c.y);
  game.step(0.5, 1, 1);
  const next = section(game.level, game.p.s);
  assert.ok(game.p.x > next.x && game.p.y > next.y);
  assert.ok(Math.hypot(game.p.vx, game.p.vy) <= 7);
});

test('the free spawn echo, pulse cooldowns, noise decay and wave expiry', () => {
  const { game, count } = start();
  assert.equal(count('startEcho'), 1);
  assert.equal(game.waves[0].strong, true);
  assert.equal(game.noise, 0);
  assert.equal(game.pingCount, 0);
  assert.equal(game.echo(), true);
  assert.equal(game.waves[0].strong, false);
  assert.equal(game.noise, 24);
  assert.equal(game.cooldown, 0.5);
  game.step(0.5 - dt);
  assert.equal(game.echo(true), false);
  game.step(dt);
  assert.equal(game.echo(true), true);
  assert.equal(game.cooldown, 0.75);
  assert.equal(game.noise, 84);
  game.step(0.8);
  close(game.noise, 84);
  close(game.waves[0].s, 4);
  game.step(1);
  close(game.noise, 67);
  assert.equal(game.pingCount, 2);
  game.step(5, 0, 0, true);
  assert.equal(game.waves.length, 0);
  assert.equal(game.noise, 0);
});

test('rapid taps cost a heart, suppress the fifth wave and lock sonar for three seconds', () => {
  const { game, count } = start();
  for (let i = 0; i < 4; i++) {
    assert.ok(game.echo());
    game.step(0.5);
  }
  assert.equal(game.noise, 96);
  assert.equal(game.echo(), false);
  assert.equal(game.noise, 100);
  assert.equal(count('echo'), 4);
  assert.equal(count('overload'), 1);
  assert.equal(game.hearts, 2);
  game.step(3 - dt, 0, 0, true);
  assert.equal(game.echo(), false);
  game.step(dt, 0, 0, true);
  assert.equal(game.noise, 0);
  assert.equal(game.echo(), true);
});

test('mashing strong pulses causes a crash even before reaching the first rock', () => {
  const { game, count } = start();
  for (let i = 0; i < 540 && !game.fall; i++) {
    game.echo(true);
    game.step(dt, 0, 0, true);
  }
  assert.equal(game.fall.kind, 'crash');
  assert.equal(game.overloadCount, 3);
  assert.equal(game.pingCount, 3);
  assert.equal(count('wall'), 0);
  assert.equal(game.hearts, 0);
  assert.equal(game.echo(), false);
});

test('spire contacts slide past and do not deal repeated damage on the same rock', () => {
  const { game, count } = start();
  game.step(5.5);
  assert.equal(count('wall'), 1);
  assert.equal(game.hearts, 2);
  close(game.p.s, 44);
  game.step(4);
  assert.equal(game.checkpoint, 0);
  assert.equal(game.hearts, 1);
  game.step(8);
  assert.equal(game.fall.kind, 'crash');
  assert.equal(count('wall'), 3);
});

test('each moth restores a heart and removes 20 noise only once', () => {
  const { game, count } = start();
  game.hearts = 1;
  fly(game, routes[0], 15);
  game.echo(true);
  fly(game, routes[0], 20);
  assert.equal(game.noise, 40);
  assert.equal(game.hearts, 2);
  assert.equal(count('moth'), 1);
});

test('the exit can be reached with no moths', () => {
  const { game } = start();
  const route = [
    [0, 0, 0],
    [18, -2, 0],
    [37, 3.6, 1.4],
    [58, -3.2, 2],
    [105, -1, 0],
    [136, -3.4, 1.5],
    [157, 3.6, -2.2],
    [190, -4.8, 1.6],
    [218, -3.9, -1.2],
    [240, 3.7, -1.6],
    [260, 0, 0],
  ];
  fly(game, route);
  assert.equal(game.taken.size, 0);
  assert.equal(game.ended, true);
});

function enterClearing() {
  const run = start(3);
  run.game.step(14 / 8);
  assert.ok(run.game.inRed && !run.game.hidden);
  assert.equal(run.game.danger, 0);
  close(run.game.detection, DETECT_TIME);
  return run;
}

test('cave skylights never spawn predators, even with loud calls', () => {
  for (let index = 0; index < 3; index++) {
    const { game, count } = start(index);
    assert.deepEqual(game.level.snakes, []);
    for (const z of game.level.skylights) {
      fly(game, routes[index], z.from + 1);
      assert.ok(game.echo(true));
      fly(game, routes[index], z.to + 1);
    }
    assert.equal(count('warn'), 0);
    assert.equal(count('hawk'), 0);
    assert.equal(count('hiss'), 0);
    assert.equal(game.losses, 0);
  }
});

test('the open sky and cave skylights have no invisible ceiling damage', () => {
  const run = start();
  const approach = [...routes[0].slice(0, 5), [78, 0, 0], [125, 0, 0]];
  fly(run.game, approach, 86);
  for (const { game, count } of [run, start(3)]) {
    game.step(2, 0, 1);
    const c = section(game.level, game.p.s);
    assert.ok(game.p.y > c.y + c.ry * 0.8 && game.p.y < c.y + c.ry);
    assert.equal(count('wall'), 0);
  }
  const cave = start();
  cave.game.step(1.5, 0, 1);
  assert.equal(cave.count('wall'), 1);
});

test('quiet exposure gives a short grace period before pursuit, then capture', () => {
  const { game, count } = enterClearing();
  game.step(DETECT_TIME - dt);
  close(game.detection, dt);
  assert.equal(count('hawk'), 0);
  game.step(dt);
  assert.equal(count('hawk'), 1);
  assert.equal(game.detection, 0);
  game.step(HUNT_TIME - dt);
  assert.equal(game.fall, null);
  game.step(dt);
  assert.equal(game.fall.kind, 'caught');
  close(game.time, 14 / 8 + DETECT_TIME + HUNT_TIME);
  assert.equal(game.pingCount, 0);
});

test('diving into the lower 38% ends pursuit and shelter masks further calls', () => {
  const { game, count } = enterClearing();
  game.echo(true);
  game.step(1.8);
  assert.equal(count('hawk'), 1);
  close(game.danger, 1.8);
  game.step(0.5, 0, -1);
  assert.ok(game.hidden);
  assert.equal(count('shelter'), 1);
  assert.equal(game.danger, 0);
  assert.ok(game.echo());
  game.step(0.4);
  assert.equal(count('hawk'), 1);
  close(game.detection, DETECT_TIME);
  game.step(0.65, 0, 1);
  assert.equal(count('hawk'), 2);
});

test('brief exposure, hiding and resurfacing resets the visual detection timer', () => {
  const { game, count } = enterClearing();
  game.step(0.55);
  game.step(0.5, 0, -1);
  assert.ok(game.hidden);
  close(game.detection, DETECT_TIME);
  game.step(0.55, 0, 1);
  assert.ok(!game.hidden);
  assert.equal(count('hawk'), 0);
  assert.ok(game.detection > 0 && game.detection < DETECT_TIME);
});

test('leaving a clearing cancels pursuit', () => {
  const { game, count } = start(3);
  fly(game, routes[3], 53);
  game.step(0.6, 0, 1);
  game.echo(true);
  game.step(1);
  assert.equal(count('hawk'), 1);
  assert.equal(game.inRed, false);
  assert.equal(game.danger, 0);
});

test('once alerted, a hawk still catches a quiet bat, then the checkpoint restores it', () => {
  const { game, events } = start(3);
  fly(game, routes[3], 84, false, true);
  game.step(0.4, 0, 1);
  game.step(1.1);
  assert.ok(game.inRed && !game.hidden);
  game.echo(true);
  game.step(HUNT_TIME - dt);
  assert.ok(game.noise < 40 && game.danger > 0);
  assert.equal(game.fall, null);
  game.step(dt);
  assert.equal(game.fall.kind, 'caught');
  const previous = { ...game.p };
  game.step(2.1 - dt, 0, -1);
  assert.deepEqual(game.p, previous);
  game.step(dt);
  const timeline = ['warn', 'crystal', 'warn', 'hawk', 'caught', 'respawn'];
  assert.deepEqual(
    events.filter((e) => timeline.includes(e)),
    timeline,
  );
  assert.deepEqual(game.p, { ...game.level.checkpoints[0], vx: 0, vy: 0 });
  assert.equal(game.fall, null);
  assert.equal(game.losses, 1);
  assert.equal(game.hearts, 3);
  assert.ok(!game.inRed && !game.hidden && !game.low);
  assert.equal(game.danger, 0);
  assert.equal(game.noise, 0);
  assert.deepEqual([...game.taken], [0, 1]);
  assert.equal(game.waves.length, 0);
  assert.equal(game.pingCount, 3);
  assert.equal(game.nextSnake.s, 111);
});

test('silent low flight gives two seconds of warning, four when braking, before a lethal strike', () => {
  assert.equal(SNAKE_WARN, 16);
  for (const slow of [false, true]) {
    const { game, count } = start(3);
    const first = game.nextSnake;
    const speed = slow ? 4 : 8;
    game.step(0.4, 0, -1, slow);
    game.step((first.s - SNAKE_WARN) / speed - 0.4 - dt, 0, 0, slow);
    assert.equal(count('hiss'), 0);
    assert.equal(game.warning, null);
    game.step(dt, 0, 0, slow);
    assert.equal(count('hiss'), 1);
    assert.equal(game.warning.snake, first);
    close(game.warning.at, game.time);
    assert.equal(game.scanned(first), false);
    game.step(SNAKE_WARN / speed - dt, 0, 0, slow);
    close(game.time - game.warning.at + dt, slow ? 4 : 2);
    assert.equal(count('hiss'), 1);
    assert.equal(game.hearts, 3);
    game.invincible = 1;
    game.step(dt * 2, 0, 0, slow);
    assert.equal(game.hearts, 3);
    assert.equal(game.fall.kind, 'swallowed');
    assert.equal(game.fall.snake, first);
    assert.equal(game.losses, 1);
    assert.equal(game.awards[1], false);
    assert.equal(game.nextSnake.s, 75);
    game.step(0.2, 0, 0, slow);
    assert.ok(game.low && game.hidden);
    assert.equal(count('hawk'), 0);
    assert.equal(count('swallowed'), 1);
    assert.equal(count('wall'), 0);
  }
});

test('every checkpoint leaves room for a full warning after respawn', () => {
  const { game } = start(3);
  for (const i of game.level.checkpoints.keys()) {
    game.checkpoint = i;
    game.respawn();
    assert.equal(game.warning, null);
    const distance = game.nextSnake.s - game.p.s;
    assert.ok(distance >= SNAKE_WARN);
    game.step((distance - SNAKE_WARN) / 8 + dt);
    assert.equal(game.warning.snake, game.nextSnake);
  }
});

test('a surprise encounter cannot swallow the bat until warned for at least 1.5 seconds', () => {
  for (const lead of [0.25, 1.5 - dt, 1.5]) {
    const { game, count } = start(3);
    const s = game.nextSnake.s - (lead + dt) * 8;
    const c = section(game.level, s);
    Object.assign(game.p, { s, x: c.x, y: c.y - 2.8 });
    game.step(dt);
    assert.equal(game.warning.snake, game.nextSnake);
    game.step(lead);
    assert.equal(count('hiss'), 1);
    assert.equal(count('swallowed'), Number(lead >= 1.5));
    if (!game.fall) assert.equal(game.warning, null);
  }
});

test('all snakes on either layout allow a delayed low-altitude dodge, even after a strong call', () => {
  for (const mirror of [false, true]) {
    for (const i of levels[3].snakes.keys()) {
      for (const strong of [false, true]) {
        const { game, count } = start(3, mirror);
        const snake = game.level.snakes[i];
        const offset = snake.x - section(game.level, snake.s).x;
        const s = snake.s - SNAKE_WARN - 0.8;
        const c = section(game.level, s);
        // Start on a collision course inside the banks, including the narrow bend.
        const x = Math.max(-2, Math.min(2, offset));
        assert.ok(Math.abs(x - offset) < SNAKE_RANGE);
        Object.assign(game.p, { s, x: c.x + x, y: c.y - 2.8 });
        game.invincible = 0;
        game.step(0.1);
        assert.equal(game.warning.snake, snake);
        if (strong) assert.ok(game.echo(true));
        game.step(0.6);
        assert.equal(game.agitated(snake), strong);
        const steer = strong ? 0.64 : 0.44;
        game.step(steer, offset > 0 ? -1 : 1);
        game.step(2 - 0.6 - steer + dt);
        assert.ok(game.low && game.p.s > snake.s);
        assert.equal(game.fall, null);
        assert.equal(game.hits, 0);
        assert.equal(game.warning, null);
        assert.equal(count('hiss'), 1);
      }
    }
  }
});

test('snake strike depends on lateral position and altitude, even between clearings', () => {
  for (const [x, y, bite] of [
    [0, 0, 0],
    [0, -3, 1],
    [-SNAKE_RANGE - 0.3, -3, 0],
    [SNAKE_RANGE - 0.3, -3, 1],
  ]) {
    const { game, count } = start(3);
    const snake = game.level.snakes[1];
    const c = section(game.level, snake.s);
    const route = [
      ...routes[3].slice(0, 5),
      [snake.s, snake.x - c.x + x, y],
      [snake.s + 4, snake.x - c.x + x, y],
    ];
    fly(game, route, snake.s);
    assert.ok(!game.inRed);
    assert.equal(count('swallowed'), bite);
  }
});

test('choosing one low lane at launch and coasting cannot bypass the forest', () => {
  for (const x of [-6.25, -4.5, -2, 0, 2, 4, 6]) {
    const { game } = start(3);
    fly(
      game,
      [
        [0, 0, 0],
        [12, x, -2.5],
        [15, x, -2.5],
      ],
      12,
    );
    game.step(40);
    assert.ok(game.losses > 0 && !game.ended, 'unattended lane at x=' + x);
  }
});

test('one-heart contact triggers swallowing for 2.8 seconds and retains the same layout', () => {
  const { game, count } = start(3, true);
  const snakes = game.level.snakes;
  game.step(0.4, 0, -1);
  game.hearts = 1;
  game.step(46 / 8 - 0.4);
  assert.equal(game.fall.kind, 'swallowed');
  assert.equal(count('swallowed'), 1);
  assert.equal(count('wall'), 0);
  assert.equal(count('crash'), 0);
  assert.equal(game.echo(), false);
  assert.equal(SWALLOW_TIME, 2.8);
  game.step(SWALLOW_TIME - dt, 0, 1);
  assert.equal(game.fall.kind, 'swallowed');
  game.step(dt);
  assert.equal(game.hearts, 3);
  assert.equal(game.nextSnake.s, 46);
  assert.equal(game.fall, null);
  assert.equal(game.level.snakes, snakes);
  assert.equal(game.waves.length, 0);
});

for (const mirror of [false, true]) {
  const route = routes[3].map(([s, x, y]) => [s, mirror && s > 49 ? -x : x, y]);
  for (const keys of [false, true]) {
    test(
      'forest ' +
        (mirror ? 'mirrored' : 'original') +
        ' layout three stars with five short calls and ' +
        (keys ? 'keys' : 'analog control'),
      () => {
        const { game, count } = start(3, mirror);
        fly(game, route, game.level.length, keys, true);
        assert.equal(game.ended, true);
        assert.deepEqual(game.awards, [true, true, true]);
        assert.equal(game.pingCount, 5);
        assert.equal(count('swallowed'), 0);
        assert.equal(count('agitate'), 0);
        assert.equal(count('hawk'), 0);
        assert.equal(count('hiss'), 10);
        assert.equal(game.taken.size, 5);
      },
    );
  }
  test('silent flight passes every moth without awakening any, layout mirror=' + mirror, () => {
    const { game, count } = start(3, mirror);
    assert.equal(count('startEcho'), 0);
    assert.deepEqual(game.waves, []);
    fly(game, route);
    assert.equal(game.ended, true);
    assert.equal(game.taken.size, 0);
    assert.equal(game.pingCount, 0);
    assert.equal(game.scanUntil.size, 0);
    assert.equal(count('scan'), 0);
    assert.equal(game.awards[0], false);
  });
}

test('forest variation mirrors subsequent snakes and moths, preserving the first pair', () => {
  const a = start(3, false).game.level;
  const b = start(3, true).game.level;
  for (const name of ['snakes', 'moths']) {
    assert.deepEqual(a[name][0], b[name][0]);
    for (let i = 1; i < a[name].length; i++) {
      const p = a[name][i],
        q = b[name][i];
      const c = section(a, p.s);
      close(p.x - c.x, c.x - q.x);
      close(p.y, q.y);
      close(p.s, q.s);
    }
  }
});

test('the quiet award counts full calls despite recovery or time spent silent', () => {
  const f = new Flight(0);
  assert.deepEqual(f.awards, [false, true, true]);
  for (let i = 0; i < 5; i++) {
    assert.ok(f.echo(true));
    f.noise = f.cooldown = 0;
  }
  assert.equal(f.totalNoise, 300);
  assert.equal(f.awards[2], true);
  f.echo(false);
  assert.equal(f.awards[2], false);
  f.invincible = 0;
  f.impact();
  assert.deepEqual(f.awards, [false, false, false]);
  f.respawn();
  assert.equal(f.totalNoise, 324);
});
test('a checkpoint retry cannot erase a capture or earn a perfect run', () => {
  const f = new Flight(1);
  f.lose('caught');
  f.respawn();
  f.taken = new Set([0, 1, 2, 3, 4]);
  assert.deepEqual(f.awards, [true, false, false]);
});

function lowAt(s) {
  const run = start(3);
  run.game.step(0.4, 0, -1);
  run.game.step(s / 8 - 0.4);
  return run;
}

const distance = (a, b) => Math.hypot(a.s - b.s, a.x - b.x, a.y - b.y);

test('a short call reveals a snake only when the wave reaches it, then fades during braking', () => {
  const { game, count } = lowAt(28);
  const snake = game.nextSnake;
  const wait = distance(game.p, snake) / 52;
  assert.equal(game.scanned(snake), false);
  assert.equal(game.agitated(snake), false);
  assert.ok(game.echo());
  game.step(wait - dt, 0, 0, true);
  assert.equal(game.scanned(snake), false);
  game.step(dt, 0, 0, true);
  assert.equal(game.scanned(snake), true);
  assert.equal(game.agitated(snake), false);
  assert.equal(game.strikeRange(snake), SNAKE_RANGE);
  game.step(2.3 - dt, 0, 0, true);
  assert.equal(game.scanned(snake), true);
  game.step(dt, 0, 0, true);
  assert.equal(game.scanned(snake), false);
  assert.equal(count('agitate'), 0);
  assert.ok(game.echo());
  game.step(0.4, 0, 0, true);
  assert.equal(game.scanned(snake), true);
});

test('a strong call reveals all targets in range for 4.5 seconds, provoking only the near snake', () => {
  const { game, count } = lowAt(28);
  const [near, far, third] = game.level.snakes;
  const wait = distance(game.p, near) / 52;
  assert.ok(distance(game.p, far) > 20 && distance(game.p, far) < 48);
  assert.ok(game.echo(true));
  game.step(wait - dt, 0, 0, true);
  assert.equal(game.scanned(near), false);
  assert.equal(game.agitated(near), false);
  game.step(dt, 0, 0, true);
  assert.ok(game.scanned(near) && game.agitated(near));
  assert.equal(game.strikeRange(near), AGITATED_RANGE);
  assert.equal(game.scanned(far), false);
  game.step(0.65, 0, 0, true);
  assert.ok(game.scanned(far));
  assert.equal(game.agitated(far), false);
  assert.equal(game.scanned(third), false);
  assert.equal(count('agitate'), 1);
  assert.equal(game.agitated(game.level.moths[0]), false);
  game.step(0.75, 1, 0, true);
  game.step(4.5 - 0.65 - 0.75 - dt, 0, 0, true);
  assert.ok(game.scanned(near));
  assert.equal(game.agitated(near), false);
  assert.equal(game.fall, null);
  game.step(dt, 0, 0, true);
  assert.equal(game.scanned(near), false);
});

test('scan range is spherical and uses the fixed call origin, including the 20m boundary', () => {
  for (const strong of [true, false]) {
    for (const extraX of [0, 1]) {
      const { game } = lowAt(26);
      const snake = game.nextSnake;
      game.p.x = snake.x + extraX;
      game.p.y = snake.y;
      close(distance(game.p, snake), Math.hypot(20, extraX));
      assert.ok(game.echo(strong));
      game.step(0.5, 1, 0);
      assert.equal(game.scanned(snake), strong || !extraX);
      assert.equal(game.agitated(snake), strong && !extraX);
    }
  }
});

test('a strong scan outside 48m in 3D misses even as the bat moves closer', () => {
  const { game } = lowAt(27);
  const snake = game.level.snakes[1];
  assert.equal(snake.s, 75);
  assert.ok(distance(game.p, snake) > 48);
  assert.ok(game.echo(true));
  game.step(1);
  assert.equal(game.scanned(snake), false);
  assert.ok(distance(game.p, snake) < 48);
});

test('overload masks detections without stopping a provoked strike, then the retry clears both', () => {
  const { game, count } = lowAt(28);
  const snake = game.nextSnake;
  assert.ok(game.echo(true));
  game.step(0.75);
  assert.ok(game.scanned(snake));
  assert.equal(game.echo(true), false);
  assert.ok(game.overload);
  assert.equal(game.scanned(snake), false);
  assert.equal(game.agitated(snake), true);
  game.step(1.5);
  assert.equal(game.fall.kind, 'swallowed');
  game.step(SWALLOW_TIME);
  assert.equal(game.scanned(snake), false);
  assert.equal(game.agitated(snake), false);
  assert.equal(game.strikeRange(snake), SNAKE_RANGE);
  assert.equal(game.scanUntil.size, 0);
  assert.equal(count('respawn'), 1);
});

test('strong echoes arriving within the last 8 m reveal the snake without widening its strike', () => {
  for (const [from, agitate] of [
    [6, false],
    [9.6, false],
    [14, true],
  ]) {
    const { game, count } = lowAt(46 - from);
    const snake = game.nextSnake;
    // At 9.6 m ahead and 4 m sideways, the wave travels 10.4 m in 0.2 s.
    // The bat advances 1.6 m in that time, placing it exactly on the 8 m boundary.
    game.p.x = snake.x + 4;
    game.p.y = snake.y;
    assert.ok(game.echo(true));
    game.step(distance(game.p, snake) / 52);
    assert.equal(game.scanned(snake), true);
    if (from === 9.6) close(snake.s - game.p.s, 8);
    assert.equal(game.agitated(snake), agitate);
    assert.equal(count('agitate'), Number(agitate));
  }
});

test('a strong call can lead to swallowing in a lane safe after a short call', () => {
  for (const strong of [false, true]) {
    const { game, count } = start(3);
    const route = [
      [0, 0, 0],
      [14, 3.15, -2.8],
      [50, 3.15, -2.8],
    ];
    fly(game, route, 30);
    game.echo(strong);
    fly(game, route, 46);
    assert.equal(count('agitate'), Number(strong));
    assert.equal(count('swallowed'), Number(strong));
    assert.equal(game.losses, Number(strong));
  }
});

test('a second call refreshes an awakening, but a sleeping moth remains uncollectible', () => {
  for (const refresh of [false, true]) {
    const { game } = start(3);
    fly(game, routes[3], 28);
    const moth = game.level.moths[0];
    game.echo();
    game.step(1.8, 0, 0, true);
    assert.ok(game.scanned(moth));
    if (refresh) game.echo();
    game.step(1, 0, 0, true);
    assert.equal(game.scanned(moth), refresh);
    fly(game, routes[3], 45);
    assert.equal(game.taken.has(0), refresh);
  }
});

test('swallowing after a checkpoint preserves collected moths and resets active pulses', () => {
  for (const mirror of [false, true]) {
    const { game } = start(3, mirror);
    const route = routes[3].slice(0, 6).map(([s, x, y]) => [s, mirror && s > 49 ? -x : x, y]);
    const x = mirror ? -2.8 : 2.8;
    route.push([88, 0, -2.9], [100, x, -2.9], [116, x, -2.9]);
    fly(game, route, 104, false, true);
    assert.ok(game.echo());
    fly(game, route, 111);
    assert.equal(game.fall.kind, 'swallowed');
    assert.equal(game.checkpoint, 0);
    assert.equal(game.taken.size, 2);
    game.step(SWALLOW_TIME - game.fall.t);
    assert.equal(game.p.s, 84);
    assert.equal(game.taken.size, 2);
    assert.equal(game.mirror, mirror);
    assert.equal(game.nextSnake.s, 111);
    assert.equal(game.waves.length, 0);
    assert.equal(game.scanUntil.size, 0);
    assert.equal(game.scanned(game.nextSnake), false);
    assert.equal(game.pendingScans.length, 0);
  }
});
