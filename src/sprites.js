// ECHOVEIL • original pixel sprites. A few animated bones drive the polygon
// fills, then we keep the finished frames as nearest-neighbour canvas tiles.
const frames = new Map();
const inks = new Map();
const TAU = Math.PI * 2;

function frame(t, hz, count) {
  return ((Math.round(t * hz * count) % count) + count) % count;
}

function sprite(ctx, key, x, y, width, tilt, flip, radius, height, paint) {
  let tile = frames.get(key);
  if (!tile) {
    tile = document.createElement('canvas');
    tile.width = radius * 2 + 1;
    tile.height = height * 2 + 1;
    paint(pixels(tile, radius, height));
    frames.set(key, tile);
  }
  ctx.save();
  ctx.translate(x, y);
  if (tilt) ctx.rotate(tilt);
  if (flip) ctx.scale(-1, 1);
  const transform = ctx.getTransform();
  ctx.imageSmoothingEnabled = width * Math.hypot(transform.a, transform.b) < tile.width * 0.92;
  const h = (width * tile.height) / tile.width;
  ctx.drawImage(tile, -width / 2, -h / 2, width, h);
  ctx.restore();
}

// Scanline fill and integer edges avoid blended seams at subpixel joints.
function pixels(tile, cx, cy) {
  const c = tile.getContext('2d');
  const { width: w, height: h } = tile;
  const bitmap = c.createImageData(w, h);
  let ink,
    mirror = true;
  function mix(color) {
    if (!inks.has(color)) inks.set(color, [color >>> 16, (color >>> 8) & 255, color & 255, 255]);
    ink = inks.get(color);
  }
  function put(x, y) {
    if (x < -cx || x > cx || y < -cy || y > cy) return;
    const i = (cy + y) * w + cx;
    bitmap.data.set(ink, (i + x) * 4);
    if (mirror) bitmap.data.set(ink, (i - x) * 4);
  }
  function stroke(a, b, x, y) {
    const d = Math.max(Math.abs(x - a), Math.abs(y - b), 1);
    for (let i = 0; i <= d; ++i) put(Math.round(a + ((x - a) * i) / d), Math.round(b + ((y - b) * i) / d));
  }
  function brush(map = (x, y) => [x, y]) {
    function draw(color, fill, coords) {
      mix(color);
      const xy = [];
      for (let i = 0; i < coords.length; i += 2) xy.push(map(coords[i], coords[i + 1]).map(Math.round));
      if (fill) {
        const rows = xy.map((p) => p[1]);
        const limit = Math.max(...rows);
        for (let y = Math.min(...rows); y < limit; ++y) {
          const cuts = [];
          let [a, b] = xy[xy.length - 1];
          for (const [x, v] of xy) {
            if (v <= y !== b <= y) cuts.push(a + ((x - a) * (y - b)) / (v - b));
            a = x;
            b = v;
          }
          cuts.sort((a, b) => a - b);
          for (let j = 0; j < cuts.length; j += 2)
            for (let x = Math.ceil(cuts[j]); x <= cuts[j + 1]; ++x) put(x, y);
        }
      }
      for (let i = 1; i < xy.length; ++i) stroke(...xy[i - 1], ...xy[i]);
      if (fill) stroke(...xy[0], ...xy[xy.length - 1]);
      if (xy.length === 1) put(...xy[0]);
    }
    return {
      p: (color, ...coords) => draw(color, true, coords),
      l: (color, ...coords) => draw(color, false, coords),
    };
  }
  return {
    brush,
    asymmetric: () => {
      mirror = false;
    },
    finish: () => c.putImageData(bitmap, 0, 0),
  };
}

function batWing(image, phase) {
  const swing = Math.sin(phase),
    bend = Math.cos(phase);
  const wrist = 11 * swing + 3 * (bend - 1);
  const tip = 28 * swing + 9 * (1 - bend);
  const { p, l } = image.brush((x, y) => {
    const u = Math.min(1, Math.max(0, (x - 8) / 15));
    const v = Math.max(0, (x - 23) / 29);
    const f = (y + 10) / 24;
    const shift = wrist * (1 - v) + tip * v;
    const spread =
      x - u * (3 * (1 - bend) + v * (7 * swing * swing - 2 * (1 - bend)) + (4 + v * 5) * f * swing);
    return [Math.min(52, spread), y + u * (shift - f * (4 + v * 6) * swing - 4 * f * (1 - bend))];
  });
  // Scalloped membranes under a near-black border.
  p(
    0x070c27,
    5,
    3,
    14,
    -6,
    20,
    -12,
    23,
    -13,
    25,
    -17,
    26,
    -17,
    26,
    -14,
    33,
    -15,
    43,
    -17,
    52,
    -21,
    48,
    -15,
    46,
    -10,
    45,
    -4,
    45,
    1,
    47,
    7,
    41,
    3,
    38,
    3,
    35,
    5,
    33,
    9,
    33,
    12,
    28,
    8,
    26,
    8,
    24,
    9,
    22,
    12,
    21,
    15,
    17,
    11,
    14,
    11,
    11,
    13,
    7,
    10,
  );
  p(
    0x16276b,
    7,
    3,
    20,
    -10,
    25,
    -12,
    35,
    -13,
    48,
    -18,
    45,
    -12,
    43,
    -6,
    43,
    0,
    45,
    4,
    40,
    1,
    37,
    1,
    33,
    4,
    31,
    9,
    28,
    6,
    24,
    6,
    21,
    11,
    17,
    9,
    12,
    10,
    8,
    9,
  );
  // The fingers divide the wing into successively darker facets.
  p(0x3439a1, 27, -10, 38, -13, 49, -18, 44, -11, 43, -6, 43, 0, 45, 4, 36, -5);
  p(0x5550cd, 28, -10, 38, -13, 49, -18, 44, -11, 43, -5, 41, -1, 36, -6);
  p(0x716eed, 28, -10, 38, -13, 48, -17, 42, -10, 39, -9, 37, -7);
  p(0x333794, 26, -9, 34, -5, 42, 2, 37, 1, 33, 4, 32, 9, 29, 0);
  p(0x4a49c3, 26, -9, 34, -5, 40, 1, 36, 0, 33, 2, 31, 5, 30, -1);
  p(0x2b348b, 23, -8, 28, -2, 32, 9, 28, 6, 25, 6, 21, 11);
  p(0x4142b3, 24, -7, 28, -2, 30, 5, 26, 4, 24, 5, 22, 8);
  p(0x2c337f, 21, -7, 20, 3, 21, 11, 17, 8, 13, 9, 14, 3);
  p(0x101942, 7, 4, 22, -10, 16, 1, 13, 9, 10, 10, 8, 8);
  // Finger joints, leading edge, and the hooked thumb.
  p(0x131946, 25, -11, 33, -9, 38, -5, 44, 2, 34, -5, 30, -7);
  l(0x91b5ff, 30, -9, 36, -7, 42, -1);
  p(0x10173c, 23, -10, 28, -6, 31, 1, 32, 9, 28, -1, 25, -5);
  l(0x8b91f7, 26, -9, 30, -4, 32, 2, 32, 6);
  p(0x101739, 22, -9, 24, -7, 22, 2, 21, 10, 20, 3);
  l(0x6d74e3, 24, -6, 23, 2, 21, 9);
  l(0x6291f6, 13, 6, 16, 1, 20, -4);
  p(
    0x0a1234,
    6,
    2,
    14,
    -4,
    19,
    -10,
    23,
    -12,
    25,
    -16,
    25,
    -13,
    32,
    -14,
    42,
    -16,
    51,
    -20,
    45,
    -16,
    36,
    -12,
    26,
    -10,
    22,
    -7,
    16,
    -1,
    14,
    3,
    11,
    4,
  );
  p(
    0x304095,
    9,
    0,
    16,
    -5,
    20,
    -10,
    23,
    -12,
    25,
    -16,
    25,
    -13,
    34,
    -14,
    45,
    -17,
    51,
    -20,
    43,
    -15,
    32,
    -12,
    24,
    -11,
    21,
    -8,
    16,
    -4,
    14,
    0,
  );
  l(0x649af8, 11, -1, 17, -6, 21, -10, 24, -12, 33, -13, 43, -16, 49, -19);
  l(0x92daff, 10, -2, 15, -5, 20, -11, 23, -12, 25, -16);
  l(0x8cdbff, 25, -13, 32, -14, 42, -16, 51, -20);
  l(0xf0ffff, 18, -9, 20, -11, 22, -12);
  l(0xf0ffff, 25, -16, 25, -15);
  l(0xdcffff, 44, -17, 50, -20);
  // Rim catchlights and tiny dots on the outer web.
  l(0x789bff, 49, -17, 46, -13, 44, -8, 44, -5);
  l(0x75acf8, 45, 2, 46, 5, 41, 2);
  l(0x83b8ff, 35, 4, 33, 7, 33, 10, 30, 8);
  l(0x727efa, 23, 10, 21, 13, 19, 11);
  l(0xbbbafa, 40, -9, 41, -10);
  l(0xabb3ff, 38, -8);
  l(0x928bfd, 34, -3);
  l(0x7e77e7, 27, 2);
}

function bat(image, phase) {
  batWing(image, phase);
  const { p, l } = image.brush();
  // Paws, tail, and a little ruff.
  p(0x060c25, 0, 7, 7, 4, 7, 9, 4, 13, 4, 15, 2, 14, 0, 17);
  p(0x363776, 0, 8, 6, 6, 4, 10, 1, 13, 0, 15);
  l(0x9fa2ff, 6, 7, 6, 9, 4, 12, 4, 14);
  l(0x7778cd, 1, 12, 0, 15);
  p(0x1d224c, 0, 8, 6, 4, 3, 10, 1, 11);
  p(0x847ad5, 0, 5, 5, 4, 2, 8, 0, 10);
  p(0xc2c3ff, 0, 5, 4, 5, 1, 7, 0, 9);
  // Tall pinnae with cool outer light and warm ear folds.
  p(0x060b21, 3, -6, 5, -12, 8, -15, 12, -17, 12, -11, 11, -5, 9, -1);
  p(0x323683, 4, -6, 5, -11, 8, -14, 11, -16, 11, -8, 9, -1);
  p(0x7c81e6, 5, -7, 7, -12, 11, -16, 10, -9, 9, -4);
  p(0x272852, 5, -6, 8, -12, 10, -14, 10, -8, 8, -4);
  p(0x865bb4, 6, -6, 9, -12, 9, -8, 8, -4);
  l(0xd69aea, 8, -8, 9, -11);
  l(0x74bdff, 11, -16, 11, -11, 10, -6);
  l(0xa1dfff, 4, -8, 6, -12, 9, -15, 11, -16);
  l(0xffffff, 10, -15, 11, -16, 11, -14);
  // Tufty forehead and cheeks.
  p(
    0x060b21,
    0,
    -9,
    3,
    -10,
    2,
    -8,
    6,
    -7,
    9,
    -4,
    11,
    -4,
    10,
    -1,
    11,
    0,
    9,
    2,
    10,
    4,
    7,
    4,
    6,
    6,
    4,
    6,
    3,
    7,
    0,
    7,
  );
  p(0x252b5e, 0, -8, 3, -9, 2, -7, 5, -6, 9, -3, 8, -2, 9, 1, 8, 2, 6, 3, 4, 5, 0, 6);
  p(0x33387a, 0, -8, 2, -9, 2, -7, 6, -6, 8, -3, 5, -4, 0, -5);
  l(0x686fc3, 1, -8, 6, -6, 9, -3, 10, -3);
  l(0x91c4ff, 3, -7, 6, -6, 8, -4);
  l(0x659bfb, 9, 0, 10, 0, 7, 3, 5, 4);
  p(0x101431, 0, -6, 3, -5, 8, -2, 8, 1, 6, 3, 2, 5, 0, 5);
  p(0x060b20, 0, -4, 3, -4, 7, -3, 8, -1, 7, 2, 3, 3, 0, 2);
  l(0x4d579e, 2, -3, 5, -4, 6, -4);
  // Eyes and tiny canines.
  p(0x1b97eb, 2, -1, 6, -3, 6, 0, 5, 2, 3, 2, 2, 1);
  p(0x77efff, 2, -1, 6, -2, 5, 1, 3, 1);
  p(0xf5ffff, 3, -1, 5, -2, 5, 0, 4, 1, 3, 0);
  l(0xffffff, 6, -2);
  l(0x827bae, 1, 2, 0, 3);
  l(0xe4faff, 3, 4, 3, 5);
  image.finish();
}

export function drawBat(ctx, x, y, width, t, tilt = 0) {
  const i = frame(t, 2.35, 22);
  sprite(ctx, 'bat' + i, x, y, width, tilt, false, 52, 44, (img) => bat(img, (TAU * i) / 22));
}

function hawkWing(image, phase) {
  const s = Math.sin(phase),
    c = Math.cos(phase);
  const { p, l } = image.brush((x, y) => {
    const f = Math.max(0, (x - 9) / 59);
    const tip = Math.max(0, (x - 31) / 37);
    const fold = (y + 20) / 30;
    const sweep = 24 * s + 2 * (c - 1);
    return [
      x - f * (7 * s * s + 4 * (1 - c) + 12 * fold * s),
      y + f * (sweep + 8 * tip * (s + 1 - c) - 8 * s * fold),
    ];
  });
  // Flight feathers fan out from the wrist. Build each with its own rachis.
  const feathers = [
    [31, -12, 59, -36],
    [35, -10, 66, -28],
    [37, -8, 68, -18],
    [36, -6, 68, -8],
    [35, -5, 64, 1],
    [33, -3, 58, 8],
    [31, -3, 49, 12],
    [28, -2, 41, 14],
    [24, -2, 34, 15],
    [20, -2, 28, 15],
    [16, -2, 22, 15],
    [12, -2, 16, 14],
  ];
  for (let i = feathers.length - 1; i >= 0; --i) {
    const [x, y, a, b] = feathers[i];
    const f = Math.atan2(b - y, a - x);
    const nx = -Math.sin(f) * 4.5,
      ny = Math.cos(f) * 4.5;
    const u = x + 0.62 * (a - x),
      v = y + 0.62 * (b - y);
    p(0x200f22, x - nx, y - ny, u - nx, v - ny, a, b, a - 1, b + 2, u + nx, v + ny, x + nx, y + ny);
    p(0x782331, x - nx, y - ny, u - nx, v - ny, a, b, u + nx * 0.52, v + ny * 0.7, x + nx, y + ny);
    p(0x42152d, x, y, u, v, a - 1, b, u + nx * 0.52, v + ny * 0.64, x + nx, y + ny);
    p(0xcd4022, x - nx, y - ny, u - nx, v - ny, a, b, u - nx * 0.45, v - ny * 0.56, x, y);
    l(i < 6 ? 0xff9250 : 0xf96e41, u - nx, v - ny, a, b);
    l(0xffce80, a - 2, b, a, b);
    if (i >= 5) {
      l(0x9a432e, u - nx, v - ny, u + nx * 0.4, v + ny * 0.4);
      l(0xfa904b, u - 1, v - 2, u + nx * 0.4, v + ny * 0.4);
    }
  }
  // Patterned underwing coverts.
  p(
    0x59192b,
    6,
    -7,
    17,
    -10,
    30,
    -19,
    36,
    -19,
    46,
    -22,
    44,
    -15,
    52,
    -14,
    48,
    -11,
    53,
    -7,
    48,
    -6,
    51,
    -2,
    46,
    -2,
    46,
    2,
    40,
    1,
    40,
    4,
    35,
    3,
    34,
    6,
    30,
    5,
    30,
    7,
    25,
    6,
    24,
    8,
    20,
    7,
    18,
    9,
    10,
    8,
  );
  p(
    0xb63722,
    10,
    -7,
    19,
    -10,
    30,
    -18,
    36,
    -18,
    46,
    -21,
    42,
    -15,
    50,
    -14,
    45,
    -10,
    51,
    -7,
    44,
    -7,
    48,
    -3,
    42,
    -4,
    44,
    0,
    36,
    -2,
    38,
    2,
    32,
    0,
    33,
    4,
    28,
    1,
    28,
    5,
    23,
    2,
    23,
    6,
    17,
    3,
    16,
    5,
  );
  p(
    0xf5662c,
    9,
    -7,
    19,
    -9,
    30,
    -17,
    36,
    -18,
    44,
    -21,
    40,
    -16,
    46,
    -14,
    39,
    -12,
    46,
    -9,
    38,
    -9,
    40,
    -6,
    33,
    -7,
    35,
    -4,
    29,
    -4,
    29,
    -1,
    24,
    -3,
    24,
    0,
    19,
    -3,
    18,
    1,
  );
  p(
    0xffb265,
    8,
    -8,
    18,
    -10,
    29,
    -18,
    34,
    -19,
    39,
    -18,
    33,
    -15,
    41,
    -14,
    37,
    -13,
    32,
    -13,
    35,
    -11,
    29,
    -12,
    26,
    -10,
    28,
    -8,
    22,
    -9,
    23,
    -7,
    17,
    -8,
    14,
    -6,
  );
  l(0xffe1a8, 9, -8, 18, -10, 29, -18, 34, -19, 39, -18);
  l(0xfff1cb, 24, -14, 29, -18, 32, -19);
  p(0x8a2221, 8, -6, 15, -7, 20, -6, 23, -5, 19, -4, 23, -2, 18, -2, 21, 2, 16, 1, 17, 4, 9, 7);
  l(0xe45d2d, 17, -1, 18, 0);
  l(0xe45d2d, 20, 2, 21, 3);
}

function hawk(image, phase) {
  let { p, l } = image.brush();
  p(0x351426, 0, 5, 8, 10, 14, 22, 8, 21, 8, 23, 5, 22, 4, 24, 0, 23);
  p(0x9e2a27, 0, 5, 6, 8, 12, 20, 7, 19, 5, 21, 0, 21);
  p(0x4b1b2a, 0, 6, 5, 9, 9, 17, 0, 19);
  hawkWing(image, phase);
  p(0x361225, 0, -8, 12, -8, 16, -5, 15, 0, 17, -1, 15, 6, 13, 10, 9, 15, 6, 16, 0, 17);
  p(0x81222b, 0, -6, 12, -7, 14, -5, 12, -2, 15, -3, 14, 1, 11, 4, 14, 3, 12, 8, 8, 13, 0, 15);
  p(0xc55632, 0, -6, 10, -3, 12, 0, 10, 4, 13, 2, 11, 7, 7, 11, 0, 14);
  p(0xf3a260, 0, -3, 8, -2, 11, 1, 9, 4, 12, 3, 9, 8, 5, 11, 0, 12);
  p(0xffdc9f, 0, -3, 7, 0, 10, 2, 8, 4, 10, 4, 7, 7, 4, 8, 0, 11);
  l(0x873223, 9, 5, 6, 6, 5, 5);
  l(0xa73a25, 2, 7, 1, 8, 0, 8);
  l(0xa73a25, 5, 9, 4, 10);
  // Legs, hooked talons, dark tips.
  p(
    0x2f1225,
    7,
    10,
    11,
    9,
    12,
    15,
    16,
    17,
    17,
    21,
    15,
    24,
    14,
    20,
    12,
    19,
    13,
    24,
    10,
    27,
    10,
    21,
    7,
    20,
    6,
    22,
    6,
    26,
    3,
    23,
    3,
    19,
    6,
    16,
  );
  p(0xee7827, 8, 11, 10, 11, 11, 16, 15, 17, 16, 20, 12, 18, 11, 22, 9, 19, 7, 19, 4, 21, 5, 18, 8, 16);
  l(0xffdd71, 9, 12, 9, 15, 6, 17, 5, 19);
  l(0xffd781, 10, 17, 11, 19, 11, 21);
  l(0xffedb3, 15, 19, 16, 21, 15, 23);
  l(0xffe4b4, 11, 22, 11, 24, 10, 25);
  l(0xffe4b4, 4, 21, 4, 23, 5, 24);
  p(0x91322a, 6, 9, 11, 7, 13, 6, 13, 10, 11, 14, 10, 12, 7, 14, 7, 11);
  p(0xe3783a, 8, 10, 12, 7, 11, 11, 10, 10, 8, 12);
  image.asymmetric();
  // Side-facing head and hooked bill.
  ({ p, l } = image.brush((x, y) => [x * 1.18 - 1, y * 1.18]));
  p(
    0x240e1b,
    -16,
    -4,
    -15,
    -10,
    -7,
    -15,
    1,
    -15,
    7,
    -12,
    12,
    -12,
    10,
    -9,
    13,
    -8,
    9,
    -6,
    12,
    -3,
    7,
    -3,
    10,
    0,
    4,
    0,
    5,
    3,
    -1,
    1,
    -3,
    4,
    -8,
    2,
    -10,
    -1,
  );
  p(
    0x9d3025,
    -14,
    -5,
    -12,
    -10,
    -6,
    -14,
    0,
    -14,
    7,
    -11,
    11,
    -11,
    8,
    -9,
    11,
    -7,
    7,
    -7,
    10,
    -4,
    5,
    -5,
    8,
    -1,
    2,
    -2,
    4,
    1,
    -2,
    0,
    -4,
    2,
    -9,
    -1,
  );
  p(
    0xed6929,
    -13,
    -7,
    -11,
    -10,
    -6,
    -14,
    0,
    -14,
    6,
    -11,
    9,
    -11,
    5,
    -9,
    8,
    -8,
    2,
    -9,
    4,
    -7,
    -4,
    -9,
    -10,
    -7,
  );
  l(0xffca75, -13, -8, -9, -12, -6, -14, 0, -14, 4, -12);
  p(0xffe8bd, -11, -4, -6, -5, 0, -7, -1, -4, 5, -3, 2, -2, 3, 0, -2, -1, -3, 2, -8, 0);
  p(0x441020, -13, -7, -10, -8, -1, -9, -6, -4, -13, -3);
  p(0xff9f27, -12, -6, -6, -8, -7, -5, -10, -4);
  l(0xfff8ce, -11, -6, -7, -7);
  l(0x260d20, -10, -6, -10, -5);
  l(0xfff8ce, -9, -6);
  l(0xffcd84, -15, -8, -11, -7, -6, -8, 0, -10);
  l(0xfff5d2, -13, -8, -10, -8, -7, -9);
  p(0x220d19, -13, -5, -10, -3, -5, -2, -9, 1, -14, 1, -15, 4, -19, 2, -19, -2, -16, -5);
  p(0xf18a2d, -13, -5, -10, -3, -8, -2, -13, 0, -15, 0, -16, 2, -17, -1);
  p(0xffce51, -13, -5, -10, -3, -14, -2, -16, 0, -16, -2);
  l(0xffefab, -17, -1, -13, -5);
  l(0x8f3923, -13, -3, -12, -3);
  image.finish();
}

export function drawHawk(ctx, x, y, width, t, dir = -1) {
  const i = frame(t, 1.62, 18);
  sprite(ctx, 'hawk' + i, x, y, width, 0, dir > 0, 69, 64, (img) => hawk(img, (TAU * i) / 18));
}

function moth(image, phase) {
  const lift = Math.sin(phase);
  const open = 0.7 + 0.3 * Math.cos(phase);
  const wings = image.brush((x, y) => [x * open, y - 0.31 * x * lift]);
  const { p, l } = wings;
  p(0xf98d13, 1, 0, 10, 1, 11, 5, 9, 8, 7, 8, 4, 11, 4, 7, 2, 6);
  p(0xffce3b, 1, 0, 9, 1, 10, 4, 8, 6, 5, 7, 3, 6);
  l(0xfff791, 3, 4, 6, 5, 8, 4);
  p(0xd8680b, 1, -2, 7, -7, 13, -9, 16, -9, 15, -3, 12, 2, 6, 3, 2, 1);
  p(0xffbb24, 1, -2, 7, -7, 13, -9, 16, -9, 14, -3, 11, 1, 7, 2, 3, 0);
  p(0xffec6c, 2, -2, 8, -7, 15, -9, 13, -4, 9, 0, 5, 0);
  p(0xfffcce, 2, -2, 8, -6, 12, -7, 7, -2, 4, 0);
  l(0xffffff, 5, -5, 9, -8, 15, -9);
  l(0xe68c04, 9, -3, 10, -4);
  l(0xffffcb, 9, -2, 11, -4);
  const body = image.brush();
  body.l(0xffe36d, 1, -3, 3, -7, 5, -8);
  body.l(0xfff4bf, 5, -8);
  body.p(0xee930e, 0, -5, 2, -3, 2, 1, 0, 6);
  body.p(0xfff69b, 0, -5, 1, -4, 2, 0, 0, 4);
  body.l(0xffffff, 0, -4, 0, 2);
  image.finish();
}

export function drawMoth(ctx, x, y, width, t) {
  const i = frame(t, 3, 14);
  sprite(ctx, 'moth' + i, x, y, width, 0, false, 16, 15, (img) => moth(img, (TAU * i) / 14));
}

function crystal(image, glint) {
  image.asymmetric();
  const { p, l } = image.brush();
  p(0x1a40a8, -8, -10, 1, -24, 8, -10, 7, 11, 0, 21, -7, 12);
  p(0x22adec, -7, -10, 1, -23, 7, -10, 6, 11, 0, 19, -6, 12);
  p(0x8af7ff, -7, -10, 1, -23, -2, -7);
  p(0xffffff, 1, -23, 3, -11, -2, -7);
  p(0x50dafa, 1, -23, 7, -10, 3, -11);
  p(0x0c8de3, 7, -10, 3, -11, 2, 8, 6, 11);
  p(0x54f7ff, -2, -7, 3, -11, 2, 9, 0, 16);
  p(0x2053cd, -7, -10, -3, -7, -2, 9, -6, 12);
  p(0x1684ee, -6, -6, 0, 8, -6, 11);
  l(0xb3ffff, -7, 2, -7, -10, 1, -23, 7, -10, 7, 3);
  l(0xe2ffff, -7, -10, -2, -7, 3, -11, 7, -10);
  l(0xdcffff, -2, -7, -1, 7);
  // Two smaller growths at the base.
  p(0x1a54be, -16, -3, -7, 2, 0, 19, -10, 14);
  p(0x239df0, -16, -3, -7, 2, -10, 5, -2, 17, -9, 14);
  p(0x63f4ff, -16, -3, -7, 2, -10, 5);
  p(0x98faff, -13, 4, -10, 5, -4, 16, -8, 12);
  l(0xcbffff, -10, 5, -16, -3, -7, 2, -3, 10);
  p(0x1449be, 15, -7, 14, 5, 9, 13, 0, 19, 6, 0);
  p(0x1688ea, 15, -7, 13, 4, 8, 12, 0, 18, 6, 0);
  p(0x4bd4fb, 15, -7, 10, 4, 1, 17, 6, 0);
  p(0xbffaff, 15, -7, 10, 4, 6, 0);
  l(0xcbffff, 6, 0, 15, -7, 13, 4, 10, 4, 1, 17);
  l(0x6befff, -10, 14, 0, 20, 9, 13);
  p(0x1fa7f0, -5, 14, 0, 6, 5, 14, 0, 20);
  p(0x88faff, -5, 14, 0, 6, 1, 14);
  l(0xc5feff, -5, 14, 0, 6, 5, 14);
  const side = glint < 8 ? -1 : 1;
  const h = Math.abs((glint % 8) - 4);
  if (h > 0) {
    const x = side < 0 ? -6 : 10,
      y = side < 0 ? -11 : 3;
    l(0xffffff, x - h, y, x + h, y);
    l(0xffffff, x, y - h - 1, x, y + h + 1);
    if (h >= 3) p(0xeaffff, x - 2, y, x, y - 2, x + 2, y, x, y + 2);
  }
  image.finish();
}

export function drawCrystal(ctx, x, y, width, t) {
  const i = frame(t, 0.75, 16);
  sprite(ctx, 'quartz' + i, x, y, width, 0, false, 16, 24, (img) => crystal(img, i));
}
