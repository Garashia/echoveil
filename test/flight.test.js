import test from 'node:test';
import assert from 'node:assert/strict';
import { Flight, ECHO_TIME, HUNT_TIME, NEED, distance } from '../src/flight.js';
import { levels, blocked, ceilingAt, floorAt } from '../src/levels.js';

const point = (x, y) => ({ x, y });

// Only the turns are fixed coordinates. The other targets are the actual
// pickups, shelters, checkpoints and gate. No position writes during runs.
const routes = [
  ({ moths: m, checkpoints: c, goal }) => [
    m[0],
    point(833, 402),
    point(936, 383),
    c[0],
    point(1420, 170),
    m[1],
    point(1760, 174),
    point(1930, 316),
    m[2],
    point(2190, 350),
    c[1],
    point(2620, 403),
    m[3],
    point(3035, 388),
    point(3160, 249),
    m[4],
    goal,
  ],
  ({ moths: m, checkpoints: c, cover: h, goal }) => [
    m[0],
    point(675, 210),
    point(915, 370),
    c[0],
    h[0],
    m[1],
    h[1],
    h[2],
    m[2],
    point(2510, 350),
    point(2580, 285),
    point(2670, 207),
    point(2740, 174),
    m[3],
    point(3010, 195),
    c[1],
    point(3380, 424),
    point(3520, 374),
    m[4],
    point(3860, 260),
    goal,
  ],
  ({ moths: m, checkpoints: c, cover: h, goal }) => [
    point(395, 215),
    m[0],
    point(695, 231),
    point(874, 372),
    c[0],
    h[0],
    m[1],
    h[1],
    h[2],
    point(2275, 306),
    point(2510, 279),
    m[2],
    point(2865, 289),
    c[1],
    h[3],
    h[4],
    m[3],
    h[5],
    h[6],
    point(4470, 303),
    point(4560, 292),
    m[4],
    point(4840, 243),
    goal,
  ],
];

function start(index) {
  const events = [];
  const game = new Flight(index, (name) => events.push(name));
  return { game, events, count: (name) => events.filter((e) => e === name).length };
}

function steer(game, targets, { keys = false, fps = 60, strength = 1 } = {}) {
  const eighth = Math.PI / 4;
  for (const target of targets) {
    const deadline = game.time + 10;
    while (distance(game.p, target) > 17 && !game.ended) {
      assert.ok(!game.fall && game.time < deadline, 'Failed to reach ' + JSON.stringify(target));
      const angle = Math.atan2(target.y - game.p.y, target.x - game.p.x);
      if (keys) {
        const snapped = Math.round(angle / eighth) * eighth;
        game.step(1 / fps, Math.round(Math.cos(snapped)), Math.round(Math.sin(snapped)), true);
      } else {
        game.step(1 / fps, strength * Math.cos(angle), strength * Math.sin(angle), true);
      }
    }
  }
}

const dt = 1 / 60;
function tick(game, seconds, dx = 0, dy = 0) {
  for (let i = 0; i < Math.round(seconds / dt); ++i) game.step(dt, dx, dy, false);
}

for (const [index, level] of levels.entries()) {
  for (const controls of [
    { name: '8-way keyboard', keys: true, fps: 60 },
    { name: 'half-speed analog', strength: 0.5, fps: 30 },
  ]) {
    test(level.name + ' clears without damage using ' + controls.name, () => {
      const { game, count } = start(index);
      steer(game, routes[index](level), controls);
      assert.ok(game.ended);
      assert.equal(game.losses, 0);
      assert.equal(count('wall'), 0);
      assert.equal(count('crystal'), level.checkpoints.length);
      assert.equal(count('shelter'), level.cover.length);
      assert.equal(game.taken.size, 5);
      assert.equal(count('open'), 1);
      assert.equal(count('clear'), 1);
      assert.equal(game.echo(), false);
      const finish = game.time;
      tick(game, 1, -1);
      assert.equal(game.time, finish);
      assert.equal(count('clear'), 1);
    });
  }
}

test('sonar starts visible, holds its origin, respects cooldown and fades', () => {
  const { game, count } = start(0);
  assert.deepEqual(game.waves, [{ ...game.level.spawn, age: 0 }]);
  assert.equal(game.echo(), true);
  tick(game, ECHO_TIME - 2 * dt, 1);
  assert.equal(game.echo(), false);
  assert.equal(count('echo'), 2);
  assert.equal(game.waves[0].x, game.level.spawn.x);
  assert.ok(game.p.x > game.waves[0].x);
  tick(game, 4 * dt);
  assert.equal(game.echo(), true);
  assert.equal(game.waves[0].x, game.p.x);
  tick(game, 4);
  assert.equal(game.waves.length, 0);
});

test('the bat disc intersects cave boundaries, island edges and interiors', () => {
  const level = levels[0];
  const { x, y } = level.spawn;
  assert.ok(!blocked(level, x, y));
  assert.ok(blocked(level, 10, y));
  assert.ok(blocked(level, level.length - 10, y));
  assert.ok(blocked(level, x, ceilingAt(level, x) + 10));
  assert.ok(blocked(level, x, floorAt(level, x) - 10));
  assert.ok(blocked(level, 1600, 290));
  const tip = level.islands[0][0];
  assert.ok(!blocked(level, tip.x - 8, tip.y, 0));
  assert.ok(blocked(level, tip.x - 8, tip.y));
});

test('holding against a wall respects hit protection, crashes and restores HP', () => {
  const { game, count } = start(0);
  tick(game, 1.4, -1);
  assert.equal(game.hearts, 2);
  tick(game, 1, -1);
  assert.equal(game.hearts, 2);
  assert.ok(!blocked(game.level, game.p.x, game.p.y));
  tick(game, 2, -1);
  assert.equal(count('wall'), 3);
  assert.equal(game.hearts, 0);
  assert.equal(game.fall.kind, 'crash');
  assert.equal(game.losses, 1);
  tick(game, 1.5);
  assert.equal(count('respawn'), 1);
  assert.equal(distance(game.p, game.level.spawn), 0);
  assert.equal(game.hearts, 3);
});

test('only a new moth heals, and three distinct moths unlock the gate', () => {
  const { game, count } = start(0);
  const { moths, goal } = game.level;
  function visit(target) {
    Object.assign(game.p, target);
    tick(game, dt);
  }
  game.hearts = 1;
  visit(moths[0]);
  assert.equal(game.hearts, 2);
  visit(moths[0]);
  assert.equal(game.hearts, 2);
  visit(moths[1]);
  visit(goal);
  assert.equal(game.taken.size, 2);
  assert.equal(count('open'), 0);
  assert.ok(!game.ended);
  visit(moths[2]);
  assert.equal(game.taken.size, NEED);
  assert.equal(count('open'), 1);
  assert.ok(!game.ended);
  visit(goal);
  assert.ok(game.ended);
});

test('crossing a checkpoint off-center heals once and cannot undo later progress', () => {
  const { game, count } = start(0);
  const [first, second] = game.level.checkpoints;
  game.hearts = 1;
  Object.assign(game.p, point(first.x - 3, first.y + 55));
  tick(game, 0.1, 1);
  assert.ok(distance(game.p, first) > 32);
  assert.equal(game.checkpoint, 0);
  assert.equal(game.hearts, 3);
  Object.assign(game.p, second);
  tick(game, dt);
  assert.equal(game.checkpoint, 1);
  game.hearts = 2;
  Object.assign(game.p, first);
  tick(game, dt);
  assert.equal(game.checkpoint, 1);
  assert.equal(game.hearts, 2);
  assert.equal(count('crystal'), 2);
});

// Reach the first hunting ground through normal flight, then hover before
// the first ring. Both the warning and capture have to arise from exposure.
function enterHuntingGround() {
  const run = start(1);
  const { game } = run;
  const approach = routes[1](game.level).filter((t) => t.x < game.level.zones[0].from);
  steer(game, [...approach, point(1320, 320)]);
  assert.ok(game.inRed && !game.hidden);
  assert.equal(game.checkpoint, 0);
  assert.equal(game.taken.size, 1);
  return run;
}

test('reaching cover cancels an active hunt and leaving starts a fresh timer', () => {
  const { game, count } = enterHuntingGround();
  tick(game, 1.5);
  assert.equal(count('hawk'), 1);
  steer(game, [game.level.cover[0]]);
  assert.ok(game.hidden);
  assert.equal(game.danger, 0);
  tick(game, HUNT_TIME + 1);
  assert.equal(game.losses, 0);
  steer(game, [point(1320, 320)]);
  assert.ok(!game.hidden && game.inRed);
  assert.ok(game.danger > 0 && game.danger < 1);
  assert.equal(count('hawk'), 1);
});

test('exposure triggers a hawk, capture, and a single checkpoint respawn', () => {
  const { game, events, count } = enterHuntingGround();
  tick(game, HUNT_TIME - game.danger - 2 * dt);
  assert.equal(count('hawk'), 1);
  assert.equal(game.fall, null);
  tick(game, 4 * dt);
  assert.equal(game.fall.kind, 'caught');
  assert.equal(game.losses, 1);
  assert.ok(game.danger >= HUNT_TIME);
  assert.equal(game.echo(), false);
  const position = { ...game.p };
  tick(game, 1.9, 1);
  assert.deepEqual(game.p, position);
  assert.equal(count('respawn'), 0);
  tick(game, 0.3);
  const timeline = ['crystal', 'warn', 'hawk', 'caught', 'respawn'];
  assert.deepEqual(
    events.filter((e) => timeline.includes(e)),
    timeline,
  );
  assert.equal(distance(game.p, game.level.checkpoints[0]), 0);
  assert.equal(game.fall, null);
  assert.equal(game.hearts, 3);
  assert.equal(game.danger, 0);
  assert.ok(!game.inRed && !game.hidden);
  assert.deepEqual([...game.taken], [0]);
  assert.equal(game.waves.length, 1);
  assert.equal(distance(game.p, game.waves[0]), 0);
  assert.equal(game.echo(), true);
});
