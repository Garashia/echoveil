// Distances are metres. Three.js draws a point at (x, y, -s).
// Keep the centreline smooth even behind the spawn and beyond the exit.
// Its maximum combined gradient is below 0.3.
export function section(level, s) {
  const { phase, narrows } = level;
  const x =
    4.8 * (Math.sin(s / 29 + phase) - Math.sin(phase)) + 1.6 * (Math.sin(s / 18 - phase) + Math.sin(phase));
  const y = 2.1 * (Math.sin(s / 24 - phase) + Math.sin(phase)) + 0.76 * Math.sin(s / 15);
  let pinch = 0;
  for (const [at, depth] of narrows) {
    if (Math.abs(s - at) < 20) pinch += (depth * (1 + Math.cos(((s - at) * Math.PI) / 20))) / 2;
  }
  return {
    x,
    y,
    rx: 8.45 + 0.75 * Math.sin(s / 21 + phase) + 0.52 * Math.sin(s / 11) - pinch,
    ry: 6.45 + 0.54 * Math.cos(s / 19 - phase) + 0.41 * Math.sin(s / 9) - pinch * 0.65,
  };
}

// The handwritten placements below are offsets from the flight path.
// Convert once so rendering, collision tests and pickups share world coordinates.
function area(data) {
  function place([s, dx = 0, dy = 0]) {
    const { x, y } = section(data, s);
    return { s, x: x + dx, y: y + dy };
  }
  // A cave skylight lights the rock but never spawns a hunter.
  const skylights = data.skylights.map(([from, to]) => ({ from, to }));
  return {
    ...data,
    forest: !!data.forest,
    skylights,
    zones: data.forest ? skylights : [],
    snakes: (data.snakes || []).map(place),
    checkpoints: data.checkpoints.map((s) => place([s])),
    moths: data.moths.map(place),
    // [distance, lateral offset, base radius, signed fraction of tunnel height].
    // A positive spire grows from the floor, a negative one hangs from the roof.
    spires: data.spires.map(([s, dx, r, fraction]) => {
      const c = section(data, s);
      const atWall = c.ry * Math.sqrt(1 - (dx / c.rx) ** 2);
      const up = fraction > 0;
      const y = c.y + (up ? -atWall : atWall);
      return { s, x: c.x + dx, y, r, h: 2 * atWall * Math.abs(fraction), up };
    }),
  };
}

export const levels = [
  area({
    name: '雫の洞窟',
    subtitle: '反響を頼りに、岩の間を飛び抜けよう',
    length: 260,
    phase: 0,
    narrows: [
      [58, 1.25],
      [157, 1.5],
      [219, 1.25],
    ],
    skylights: [[85, 121]],
    checkpoints: [72, 171],
    moths: [
      [18, 2.3, 1],
      [54, -2.8, -1.05],
      [104, 1.3, -2.7],
      [157, 2.7, 1.2],
      [221, -3.3, 1.4],
    ],
    spires: [
      [37, -0.45, 4.8, 0.87],
      [58, 1.4, 4.4, -0.81],
      [136, 0.65, 5.1, 0.9],
      [157, -1.35, 4.75, -0.78],
      [190, -1.2, 4.3, 0.87],
      [191, 3.1, 4.4, -0.78],
      [218, 0.45, 5.1, 0.91],
      [240, -0.55, 4.7, -0.86],
    ],
  }),
  area({
    name: '風切りの峡谷',
    subtitle: '上下から迫る岩柱の隙間を探そう',
    length: 335,
    phase: 1.6,
    narrows: [
      [50, 1.6],
      [155, 1.8],
      [266, 1.5],
      [312, 1.5],
    ],
    skylights: [
      [76, 111],
      [211, 247],
    ],
    checkpoints: [64, 198],
    moths: [
      [26, -3.6, 1],
      [92, 1, -3.1],
      [153, 3.5, 1],
      [231, -2.7, -0.3],
      [311, -3, -1.6],
    ],
    spires: [
      [25, 0.45, 5.2, 0.9],
      [51, -1, 5, -0.9],
      [128, -1.65, 5.1, 0.92],
      [130, 2.95, 4, -0.74],
      [155, -0.4, 4.6, -0.91],
      [180, 0.5, 5.4, 0.94],
      [265, 1.05, 5.25, -0.92],
      [287, -1.7, 4.5, 0.87],
      [288, 2.4, 4.8, -0.83],
      [312, 0.35, 5, -0.9],
    ],
  }),
  area({
    name: '夜明けの断崖',
    subtitle: '３つの天窓を抜けて、森の入口へ',
    length: 406,
    phase: 3.75,
    narrows: [
      [46, 1.8],
      [147, 1.8],
      [266, 1.95],
      [382, 2],
    ],
    skylights: [
      [72, 107],
      [186, 222],
      [308, 343],
    ],
    checkpoints: [61, 174, 296],
    moths: [
      [23, 3.55, -1.35],
      [120, -3.6, -1.4],
      [201, 2.7, -2.95],
      [264, -3.55, 0.9],
      [383, 3.5, 1.6],
    ],
    spires: [
      [23, -0.25, 5.15, -0.93],
      [46, 0.85, 5.5, 0.94],
      [123, 0.2, 5.35, -0.92],
      [146, -2.2, 5, -0.86],
      [147, 1.6, 4.7, 0.91],
      [166, -0.45, 5, -0.95],
      [239, -1.1, 5.1, 0.91],
      [240, 2.65, 4.25, -0.79],
      [265, 0.3, 5.6, 0.94],
      [286, -0.35, 5.2, -0.94],
      [360, 2.15, 4.9, 0.86],
      [361, -1.65, 4.9, -0.92],
      [384, -0.4, 5.1, -0.92],
    ],
  }),
  area({
    name: '月影の森',
    subtitle: '低空で鷹をかわし、短い超音波でヘビを探そう',
    forest: true,
    length: 320,
    phase: 2.4,
    narrows: [
      [79, 0.7],
      [158, 0.8],
      // The trees close in here. A bat coasting down either bank must steer again.
      [182, 3.1],
      [237, 0.75],
    ],
    skylights: [
      [14, 64],
      [95, 145],
      [174, 226],
      [255, 306],
    ],
    checkpoints: [84, 151, 231],
    moths: [
      [44, 3.6, -2.9],
      [75, -3.4, 1],
      [134, 2.95, -2.9],
      [211, -3.75, -2.95],
      [294, -3.2, -2.8],
    ],
    // Keep a full warning distance after each checkpoint and between snakes.
    // The first moth guides the bat past the first snake.
    snakes: [
      [46, 0, -2.8],
      [75, -3.45, -2.7],
      [111, 2.8, -2.8],
      [136, -1.35, -2.9],
      [168, 3.5, -2.7],
      [193, -3.75, -2.9],
      [219, 0, -2.8],
      [248, 3.35, -2.7],
      [266, -3.6, -2.8],
      [294, 1.1, -2.9],
    ],
    spires: [],
  }),
];

// Keep the opening encounter reproducible, then mirror the remainder of the
// route about its local centreline. The selected layout belongs to the run.
export function levelForRun(index, mirror) {
  const level = levels[index];
  if (!level.forest || !mirror) return level;
  const alternate = (at, i) =>
    i === 0
      ? at
      : {
          ...at,
          x: 2 * section(level, at.s).x - at.x,
        };
  return { ...level, snakes: level.snakes.map(alternate), moths: level.moths.map(alternate) };
}
