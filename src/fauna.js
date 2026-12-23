// Animal models point along -Z. Distances in metres, +Y is up.
import {
  Group,
  Mesh,
  MeshStandardMaterial,
  MeshLambertMaterial,
  BufferGeometry,
  Float32BufferAttribute,
  DoubleSide,
  Color,
  Vector3,
  CatmullRomCurve3,
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  DynamicDrawUsage,
} from 'three';
import alea from 'alea';

const vec = (x, y, z) => new Vector3(x, y, z);
const rgb = (c) => new Color(c);
const { sin, cos, PI } = Math;
const TAU = PI * 2;
const sides = [-1, 1];

// Small mesh builder. All parts with the same material share a draw call.
function sculpt() {
  const xyz = [],
    colors = [],
    uv = [],
    index = [];
  function add(point, color, u = 0, v = 0) {
    xyz.push(point.x, point.y, point.z);
    colors.push(color.r, color.g, color.b);
    uv.push(u, v);
  }
  function grid(cols, rows, sample) {
    const base = xyz.length / 3;
    for (let j = 0; j <= rows; ++j)
      for (let i = 0; i <= cols; ++i) {
        const u = i / cols,
          v = j / rows;
        const [pt, color] = sample(u, v);
        add(pt, color, u, v);
        if (i && j) {
          const k = base + j * (cols + 1) + i;
          index.push(k - cols - 2, k - 1, k - cols - 1, k - 1, k, k - cols - 1);
        }
      }
  }
  function triangle(a, b, c, root, tip) {
    const k = xyz.length / 3;
    add(a, root);
    add(b, root);
    add(c, tip);
    index.push(k, k + 1, k + 2);
  }
  function oval(center, radii, color, segments = 14) {
    grid(segments, Math.ceil(segments * 0.68), (u, v) => {
      const y = cos(v * PI),
        r = sin(v * PI);
      const point = vec(r * cos(u * TAU), y, r * sin(u * TAU))
        .multiply(radii)
        .add(center);
      return [point, rgb(color).multiplyScalar(0.76 + 0.21 * y + 0.06 * sin(v * PI))];
    });
  }
  function tube(points, thick, start, end = start, segments = 12, around = 6) {
    const curve = new CatmullRomCurve3(points);
    const basis = vec(0, 1, 0),
      right = vec(),
      up = vec();
    let point, radius, col;
    grid(around, segments, (v, u) => {
      if (!v) {
        const dir = curve.getTangent(u);
        if (Math.abs(basis.dot(dir)) > 0.999) basis.set(0, 0, 1);
        right.crossVectors(basis, dir).normalize();
        up.crossVectors(dir, right);
        basis.copy(up);
        point = curve.getPoint(u);
        col = rgb(start).lerp(rgb(end), u);
        radius = typeof thick === 'number' ? thick : thick(u);
      }
      return [
        point
          .clone()
          .addScaledVector(right, radius * cos(TAU * v))
          .addScaledVector(up, radius * sin(TAU * v)),
        col,
      ];
    });
  }
  function geometry() {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(xyz, 3));
    g.setAttribute('color', new Float32BufferAttribute(colors, 3));
    g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
    g.setIndex(index);
    g.computeVertexNormals();
    return g;
  }
  function attach(parent, material, name) {
    const m = new Mesh(geometry(), material);
    m.name = name;
    parent.add(m);
    return m;
  }
  return { triangle, grid, oval, tube, attach };
}

function velvet(options = {}) {
  const material = new MeshStandardMaterial({
    side: DoubleSide,
    vertexColors: true,
    roughness: 0.83,
    emissive: 0x070510,
    ...options,
  });
  // Grazing light catches fine hairs and the edge of the flight membrane.
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      float softness = pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
      outgoingLight += vec3(.06,.134,.31)*softness*(.63+.37*normal.y);
      #include <opaque_fragment>`,
    );
  };
  return material;
}

function tufts(model, random, center, radii, count, base, tips, size) {
  model.oval(center, radii, base, 20);
  for (let i = 0; i < count; i++) {
    const a = random() * TAU,
      z = random() * 2 - 1,
      r = Math.sqrt(1 - z * z);
    const normal = vec(r * cos(a), r * sin(a), z);
    const p = normal.clone().multiply(radii).add(center);
    const d = size * (0.55 + 0.8 * random());
    const tangent = vec(normal.y, -normal.x, 0).normalize();
    const tip = p
      .clone()
      .addScaledVector(normal, 0.45 * d)
      .addScaledVector(tangent, d * (random() - 0.5) * 0.55);
    tip.z += d;
    const point = tangent.multiplyScalar(0.14 * d);
    const shade = 0.46 + 0.55 * random() + 0.26 * normal.y;
    model.triangle(
      p.clone().sub(point),
      p.add(point),
      tip,
      rgb(base).multiplyScalar(shade),
      rgb(tips).multiplyScalar(shade),
    );
  }
}

// A reusable monochrome relief map. Fine radial fibres run from the wrist
// towards the edge of each panel and break up into smaller secondary veins.
function patagiumMap(random) {
  const n = 256,
    data = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; ++y)
    for (let x = 0; x < n; ++x) {
      const u = x / n,
        v = y / n;
      const d = v + 0.014 * sin(u * 17 + v * TAU * 4) + 0.003 * sin(u * 37 + v * TAU * 9);
      const fibres = sin(TAU * (d * 37 + 0.15 * sin(11 * u))) + sin(TAU * 91 * d);
      const vein = Math.pow(0.5 + 0.5 * cos(TAU * (d * 8 + u * 0.13)), 24);
      const b = 197 + fibres * 7 + random() * 37 - vein * 52;
      const k = (y * n + x) * 4;
      data[k] = data[k + 1] = data[k + 2] = b;
      data[k + 3] = 255;
    }
  const tex = new DataTexture(data, n, n);
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.minFilter = LinearMipmapLinearFilter;
  tex.magFilter = LinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

// The left and right wings use mirrored instances of one deformable surface.
// Preserve the rest mesh to avoid accumulating drift across repeated strokes.
function paired(mesh) {
  const other = mesh.clone();
  other.scale.x = -1;
  mesh.parent.add(other);
  const geo = mesh.geometry,
    attr = geo.attributes.position;
  attr.setUsage(DynamicDrawUsage);
  geo.attributes.normal.setUsage(DynamicDrawUsage);
  geo.computeBoundingSphere();
  geo.boundingSphere.radius *= 2.5;
  return { geo, attr, original: attr.array.slice() };
}

function batWings(parent, random) {
  const skin = sculpt(),
    bones = sculpt(),
    rim = sculpt();
  const wrist = vec(0.395, 0.024, -0.265),
    ankle = vec(0.135, -0.04, 0.263);
  const digits = [
    [wrist, vec(0.576, 0.041, -0.266), vec(0.795, 0.025, -0.237), vec(0.995, -0.012, -0.161)],
    [wrist, vec(0.57, 0.054, -0.143), vec(0.709, 0.018, 0.013), vec(0.788, -0.068, 0.195)],
    [wrist, vec(0.465, 0.042, -0.096), vec(0.486, 0.006, 0.09), vec(0.469, -0.066, 0.295)],
    [wrist, vec(0.146, 0.037, -0.165), vec(0.055, 0.018, -0.056), vec(0.065, -0.008, 0.095), ankle],
  ];
  const ribs = digits.map((f) => new CatmullRomCurve3(f));
  const cut = [
    [-0.078, -0.047],
    [-0.021, -0.085],
    [0.024, -0.078],
  ];
  const panel = (j, u, v) => {
    const pos = ribs[j].getPoint(u).lerp(ribs[j + 1].getPoint(u), v);
    const a = 4 * v * (1 - v),
      scallop = a * u ** 4;
    pos.x += scallop * cut[j][0];
    pos.z += scallop * cut[j][1];
    pos.y += 0.031 * a * sin(PI * u) + 0.013 * scallop + 0.0028 * sin(TAU * 6 * v) * u * (1 - 0.6 * u);
    const tone = rgb(0x351f2c).lerp(rgb(0xa96b70), 0.69 * a * (0.23 + 0.77 * u) + 0.085);
    tone.lerp(rgb(0x544c71), 0.22 + 0.15 * (1 - u)).multiplyScalar(0.9 + random() * 0.14);
    return [pos, tone];
  };
  for (let j = 0; j < 3; j++) {
    skin.grid(20, 15, (u, v) => panel(j, u, v));
    const edge = Array.from({ length: 15 }, (_, i) => panel(j, 1, i / 14)[0]);
    bones.tube(edge, 0.0037, 0x7c6076, 0x4c364d, 18, 5);
    rim.tube(
      edge.map((p) => p.clone().add(vec(0, 0.003, 0))),
      0.0028,
      0x997385,
      0x8fa7db,
      18,
      4,
    );
  }
  for (let i = 0; i < 3; i++) {
    const radius = i === 0 ? 0.013 : 0.009;
    bones.tube(digits[i], (u) => radius * (1 - 0.79 * u), 0x463142, 0x9f7b85, 19, 7);
    rim.tube(
      digits[i].map((q, j) => q.clone().add(vec(0, radius * (1 - (0.79 * j) / 3), 0))),
      (u) => (i === 0 ? 0.0038 : 0.0018) * (1 - 0.68 * u),
      0x7e8ec6,
      0xc1c7df,
      18,
      4,
    );
  }
  // Radius and ulna, upper arm, thumb and the small claw at the wrist.
  const forearm = [vec(0.048, 0.013, -0.112), vec(0.191, 0.043, -0.045), vec(0.285, 0.049, -0.13), wrist];
  bones.tube(forearm, (u) => 0.013 + 0.018 * (1 - u), 0x272234, 0x5b454f, 19, 8);
  bones.tube(digits[3], (u) => 0.011 - 0.006 * u, 0x543441, 0x6f4957, 20);
  bones.oval(wrist, vec(0.018, 0.017, 0.021), 0x765358, 10);
  bones.tube(
    [wrist, vec(0.414, 0.051, -0.305), vec(0.41, 0.067, -0.34), vec(0.399, 0.055, -0.349)],
    (u) => 0.009 * (1 - u * u) + 0.0005,
    0x50353b,
    0xffd7b2,
    10,
  );
  rim.tube(
    digits[3].slice(0, 3).map((p) => p.clone().add(vec(0, 0.01, -0.004))),
    0.0038,
    0xb9ceed,
    0x6f7e99,
  );
  // Tail membrane joins the two ankles to the last caudal vertebra.
  skin.grid(9, 7, (u, v) => {
    const a = vec(0.034, -0.02, 0.09).lerp(ankle, u);
    const b = vec(0, -0.01, 0.106 + 0.255 * u);
    const p = a.lerp(b, v);
    p.z -= 0.032 * sin(PI * v) * u ** 3;
    p.y -= 0.031 * u * v + 0.01 * sin(v * PI);
    return [p, rgb(0x543a4b)];
  });
  bones.tube(
    [vec(0.061, -0.014, 0.088), vec(0.158, -0.025, 0.149), ankle],
    (u) => 0.017 - 0.01 * u,
    0x352737,
    0x6e5453,
  );
  for (let j = -2; j <= 2; j++) {
    bones.tube(
      [ankle, vec(0.139 + j * 0.006, -0.059, 0.283), vec(0.14 + j * 0.007, -0.057, 0.3)],
      (u) => 0.0032 * (1 - u) + 0.0006,
      0x573e4a,
      0xbea993,
      6,
      4,
    );
  }
  const tex = patagiumMap(random);
  const sheets = velvet({
    map: tex,
    bumpMap: tex,
    bumpScale: 0.0022,
    transparent: true,
    opacity: 0.91,
    emissive: 0x210e19,
    roughness: 0.69,
  });
  sheets.forceSinglePass = true;
  const edges = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide, emissive: 0x4373ab });
  return [
    paired(skin.attach(parent, sheets, 'Patagium')),
    paired(bones.attach(parent, velvet({ roughness: 0.63 }), 'Digits')),
    paired(rim.attach(parent, edges, 'Wing margins')),
  ];
}

function batHead(parent, random) {
  const fur = sculpt(),
    ears = sculpt(),
    eyes = sculpt(),
    rim = sculpt();
  tufts(fur, random, vec(0, 0.033, -0.168), vec(0.085, 0.077, 0.089), 1020, 0x362837, 0x695457, 0.022);
  fur.oval(vec(0, 0.014, -0.246), vec(0.043, 0.032, 0.037), 0x5c414c);
  fur.oval(vec(0, 0.023, -0.277), vec(0.023, 0.015, 0.011), 0x302330);
  for (const k of sides) {
    eyes.oval(vec(k * 0.055, 0.044, -0.224), vec(0.012, 0.012, 0.011), 0x171929);
    rim.oval(vec(k * 0.056, 0.048, -0.233), vec(0.003, 0.003, 0.003), 0xaecfff, 8);
    fur.oval(vec(k * 0.012, 0.02, -0.286), vec(0.005, 0.006, 0.004), 0x1d1420, 8);
    const pinna = (u, v) => {
      const t = 2 * v - 1;
      const breadth = 0.041 * (1 - u) ** 0.54 * (0.87 + 0.7 * sin(PI * u));
      const x = k * (0.058 + 0.059 * u + 0.012 * sin(PI * u) + t * breadth);
      const y = 0.061 + 0.177 * u + 0.012 * t * (1 - u);
      const z = -0.164 + 0.06 * u + 0.024 * (1 - t * t) * sin(PI * u) + 0.01 * t - 0.012 * t * t;
      return vec(x, y, z);
    };
    ears.grid(15, 12, (u, v) => {
      const col = rgb(0x463445).lerp(rgb(0x9c6a68), 0.61 * sin(PI * v) + 0.25 * u);
      const point = pinna(u, v);
      point.z += 0.0025 * sin(v * 8 * PI) * sin(u * PI);
      return [point, col];
    });
    for (const edge of [0, 1]) {
      const helix = Array.from({ length: 11 }, (_, i) => pinna(i / 10, edge));
      fur.tube(helix, (u) => 0.007 * (1 - 0.72 * u), 0x332839, 0xb88b80, 14);
      rim.tube(
        helix.map((p) => p.clone().add(vec(k * (edge ? 0.0038 : -0.0038), 0.001, 0))),
        (u) => 0.0027 * (1 - 0.65 * u),
        0x665668,
        0xc7c4d3,
        13,
        4,
      );
    }
  }
  fur.attach(parent, velvet(), 'Head and muzzle');
  ears.attach(parent, velvet({ emissive: 0x180914 }), 'Pinnae');
  eyes.attach(parent, velvet({ roughness: 0.14 }), 'Eyes');
  rim.attach(
    parent,
    new MeshLambertMaterial({ vertexColors: true, side: DoubleSide, emissive: 0x323f5c }),
    'Ear margins',
  );
}

export function makeBat() {
  const bat = new Group(),
    body = new Group(),
    head = new Group();
  bat.name = 'Bat';
  bat.add(body);
  body.add(head);
  const random = alea('night-roost');
  const fur = sculpt();
  tufts(fur, random, vec(0, 0, 0.025), vec(0.091, 0.082, 0.191), 2300, 0x271f31, 0x755e63, 0.026);
  tufts(fur, random, vec(0, 0.002, -0.065), vec(0.103, 0.087, 0.095), 680, 0x352937, 0x594559, 0.021);
  fur.attach(
    body,
    new MeshStandardMaterial({ side: DoubleSide, vertexColors: true, roughness: 0.88, emissive: 0x0b0b16 }),
    'Velvet coat',
  );
  batHead(head, random);
  const wings = batWings(body, random);
  bat.userData.animate = (t, effort = 1) => {
    const beat = t * TAU * 3.15 + 0.46;
    const a = 0.35 + effort * 0.48 * sin(beat),
      b = -0.17 + effort * 0.65 * sin(beat - 0.72);
    const ca = cos(a),
      sa = sin(a),
      cb = cos(b),
      sb = sin(b);
    const fold = effort * Math.max(0, cos(beat - 0.55));
    body.position.y = 0.011 * sin(t * 3) - 0.03 * effort * sin(beat - 0.36);
    body.rotation.x = 0.026 * cos(beat) * effort;
    head.rotation.x = -body.rotation.x * 0.7;
    head.rotation.y = 0.059 * sin(t * 2.1);
    for (const { geo, attr, original } of wings) {
      const p = attr.array;
      for (let i = 0; i < p.length; i += 3) {
        const x = original[i],
          y = original[i + 1],
          z = original[i + 2];
        const span = Math.max(0, x - 0.066);
        const hand = Math.max(0, x - 0.395);
        const arm = span - hand;
        const lag = 1 - 0.57 * (z + 0.265);
        const sweep = fold * hand;
        p[i] = x + arm * (ca - 1) + hand * (cb - 1) - 0.12 * sweep;
        p[i + 1] = y + (arm * sa + hand * sb) * lag + 0.063 * effort * cos(beat) * span * (z + 0.12);
        p[i + 2] = z + 0.2 * sweep + 0.08 * fold * arm;
      }
      attr.needsUpdate = true;
      geo.computeVertexNormals();
    }
  };
  bat.userData.animate(0);
  return bat;
}

// Each flight feather has its own bowed rachis and overlapping, barred web.
function feather(model, root, end, width, base, tip, bar = 0) {
  const shaft = end.clone().sub(root);
  const cross = vec(-shaft.z, 0, shaft.x).normalize();
  model.grid(11, 4, (u, v) => {
    const side = 2 * v - 1;
    const vane = width * (0.34 + 0.66 * Math.sin(PI * u)) * (1 - u ** 12) ** 0.45;
    const point = root
      .clone()
      .lerp(end, u)
      .addScaledVector(cross, side * vane);
    point.y += width * (sin(PI * u) * 0.45 - 0.23 * Math.abs(side) + 0.07 * side);
    point.z += width * 0.37 * sin(PI * u);
    const stripe = bar * Math.max(0, cos(11 * PI * u + side)) ** 3;
    const c = rgb(base).lerp(rgb(tip), Math.min(1, u * u + 0.1));
    c.multiplyScalar((1 - stripe) * (1 - 0.12 * side - 0.24 * Math.abs(side)));
    if (!side) c.lerp(rgb(0xf6c98f), 0.072 * (1 - u));
    if (u > 0.92) c.lerp(rgb(0xefbe95), 0.21);
    return [point, c];
  });
}

function hawkWings(body) {
  const feathers = sculpt();
  const tips = [
    [1.965, 0.049, -0.441],
    [1.994, 0.021, -0.286],
    [1.986, -0.019, -0.126],
    [1.955, -0.047, 0.029],
    [1.903, -0.074, 0.168],
    [1.811, -0.096, 0.281],
    [1.703, -0.113, 0.365],
    [1.582, -0.12, 0.425],
    [1.455, -0.108, 0.434],
    [1.324, -0.093, 0.425],
    [1.204, -0.086, 0.418],
  ];
  for (let i = 0; i < tips.length; i++) {
    const f = i / (tips.length - 1);
    feather(
      feathers,
      vec(1.22 - 0.4 * f, 0.077 - 0.024 * f, -0.31 + 0.136 * f),
      vec(...tips[i]),
      0.139,
      0xba7038,
      0x381e1c,
      0.55,
    );
  }
  for (let i = 0; i < 9; i++) {
    const f = i / 8;
    feather(
      feathers,
      vec(0.815 - 0.739 * f, 0.06 - 0.05 * f, -0.189 + 0.112 * f),
      vec(1.09 - 0.921 * f, -0.078 + 0.054 * f, 0.425 - 0.06 * f),
      0.121,
      0xb96630,
      0x59301e,
      0.58,
    );
  }
  // Contour of the humerus and forearm under the secondary coverts.
  const leading = (u) =>
    vec(
      0.092 + 1.257 * u,
      0.073 + 0.06 * sin(PI * u) - 0.036 * u,
      -0.243 - 0.112 * sin(0.93 * PI * u) + 0.034 * sin(TAU * u),
    );
  feathers.grid(22, 6, (u, v) => {
    const p = leading(u);
    p.y += 0.055 * sin(PI * v) - 0.07 * v;
    p.z += 0.31 * v;
    p.x += 0.065 * v;
    return [p, rgb(0xb76631).multiplyScalar(1.14 - 0.7 * v)];
  });
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 16; i++) {
      const f = i / 15;
      const p = leading(f);
      p.y += 0.02 + j * 0.017;
      p.z += 0.041 - j * 0.042;
      const end = vec(
        0.22 + 1.44 * f - 0.193 * j,
        0.026 + 0.045 * sin(PI * f) + 0.044 * j,
        0.233 - 0.412 * f ** 3 - 0.158 * j,
      );
      feather(
        feathers,
        p,
        end,
        0.107 - 0.02 * j,
        j ? 0xcf8649 : 0xb4632b,
        i % 3 === 1 ? 0x733322 : 0x8b4624,
        0.22,
      );
    }
  const matte = new MeshStandardMaterial({
    side: DoubleSide,
    vertexColors: true,
    roughness: 0.91,
    emissive: 0x331307,
  });
  return paired(feathers.attach(body, matte, 'Primary and secondary feathers'));
}

export function makeHawk() {
  const hawk = new Group(),
    body = new Group(),
    head = new Group(),
    tail = new Group();
  hawk.name = 'Hawk';
  hawk.add(body);
  body.add(head, tail);
  const random = alea('reddish-brown');
  const plumage = sculpt(),
    legs = sculpt(),
    face = sculpt(),
    eyes = sculpt(),
    fan = sculpt();
  tufts(plumage, random, vec(0, 0.004, 0.017), vec(0.216, 0.208, 0.482), 1060, 0x73321b, 0xca894b, 0.057);
  tufts(plumage, random, vec(0, -0.057, -0.103), vec(0.22, 0.204, 0.347), 600, 0xb88558, 0xffedc6, 0.049);
  tufts(face, random, vec(0, 0.079, -0.387), vec(0.164, 0.15, 0.189), 520, 0xc1a37c, 0xf7eee5, 0.051);
  tufts(face, random, vec(0, 0.14, -0.394), vec(0.162, 0.119, 0.184), 360, 0x823d25, 0xb96c38, 0.037);
  face.tube(
    [vec(0, 0.073, -0.529), vec(0, 0.057, -0.607), vec(0, 0.021, -0.646), vec(0, -0.033, -0.643)],
    (u) => 0.082 * (1 - u ** 1.35) + 0.001,
    0xffad30,
    0x341c19,
    12,
    9,
  );
  for (const side of sides) {
    const v = (x, y, z) => vec(side * x, y, z);
    face.tube(
      [v(0.154, 0.082, -0.34), v(0.146, 0.118, -0.482), v(0.092, 0.105, -0.531)],
      (u) => 0.036 - 0.012 * u,
      0x562714,
      0x251010,
      12,
    );
    face.tube(
      [v(0.153, 0.16, -0.354), v(0.147, 0.145, -0.478), v(0.072, 0.128, -0.559)],
      (u) => 0.019 + 0.013 * u,
      0xd2955b,
      0xffd684,
      10,
    );
    eyes.oval(v(0.121, 0.106, -0.509), vec(0.036, 0.028, 0.032), 0xffb526, 12);
    eyes.oval(v(0.132, 0.104, -0.532), vec(0.018, 0.018, 0.016), 0x130c0c, 10);
    plumage.oval(v(0.128, -0.177, -0.06), vec(0.098, 0.128, 0.128), 0xaf6334);
    legs.tube(
      [v(0.113, -0.141, -0.018), v(0.138, -0.291, -0.027), v(0.166, -0.364, -0.16)],
      (u) => 0.044 - 0.019 * u,
      0x8a481b,
      0xffb539,
    );
    for (let j = -1; j <= 1; j++) {
      legs.tube(
        [
          v(0.166, -0.36, -0.158),
          v(0.166 + j * 0.058, -0.365, -0.25),
          v(0.163 + j * 0.081, -0.41, -0.294),
          v(0.163 + j * 0.08, -0.459, -0.277),
        ],
        (u) => 0.023 * (1 - u * u) + 0.001,
        0xffbe45,
        0x201517,
        11,
        5,
      );
    }
    legs.tube(
      [v(0.166, -0.36, -0.158), v(0.172, -0.416, -0.072), v(0.168, -0.461, -0.113)],
      (u) => 0.019 * (1 - u) + 0.001,
      0xf2992e,
      0x201517,
      9,
      5,
    );
  }
  for (let j = -5; j <= 5; j++) {
    const t = j / 5;
    feather(
      fan,
      vec(0.062 * t, 0.014, 0.212),
      vec(0.378 * t, -0.082, 0.924 - 0.086 * t * t),
      0.082,
      0xbf6a31,
      0x85371b,
      0.64,
    );
  }
  const down = new MeshStandardMaterial({
    side: DoubleSide,
    vertexColors: true,
    emissive: 0x291006,
    roughness: 0.85,
  });
  legs.attach(body, down, 'Talons');
  plumage.attach(body, down, 'Chest and back');
  face.attach(head, down, 'Head and bill');
  eyes.attach(
    head,
    new MeshStandardMaterial({ side: DoubleSide, vertexColors: true, roughness: 0.22, emissive: 0x270d00 }),
    'Eyes',
  );
  fan.attach(tail, down, 'Steering feathers');
  const { geo, attr, original } = hawkWings(body);
  hawk.userData.animate = (t, effort = 1) => {
    const phase = TAU * t * 1.38;
    const a = 0.185 + 0.43 * sin(phase) * effort,
      b = -0.06 + 0.47 * sin(phase - 0.77) * effort;
    const ca = cos(a),
      sa = sin(a),
      cb = cos(b),
      sb = sin(b),
      fold = Math.max(0, cos(phase)) * effort;
    const p = attr.array;
    for (let i = 0; i < p.length; i += 3) {
      const x = original[i],
        y = original[i + 1],
        z = original[i + 2];
      const span = Math.max(0, x - 0.135),
        tip = Math.max(0, x - 1.047),
        arm = span - tip;
      p[i] = x + arm * (ca - 1) + tip * (cb - 1) - 0.08 * tip * fold;
      p[i + 1] = y + arm * sa + tip * sb + 0.087 * span * z * fold;
      p[i + 2] = z + 0.26 * tip * fold;
    }
    attr.needsUpdate = true;
    geo.computeVertexNormals();
    body.position.y = -0.056 * effort * sin(phase);
    body.rotation.x = 0.051 * effort * cos(phase);
    head.rotation.x = -body.rotation.x;
    head.rotation.y = 0.103 * sin(2.4 * t);
    tail.rotation.x = 0.055 * sin(phase - 0.36);
    tail.rotation.y = 0.061 * sin(t * 3.1);
  };
  hawk.userData.animate(0);
  return hawk;
}

export function makeMoth() {
  const moth = new Group(),
    body = new Group();
  moth.name = 'Moth';
  moth.add(body);
  const anatomy = sculpt(),
    silk = sculpt();
  const gold = new MeshLambertMaterial({ side: DoubleSide, vertexColors: true, emissive: 0xd78d2e });
  anatomy.oval(vec(0, 0, 0.017), vec(0.029, 0.026, 0.106), 0xffde8a, 9);
  anatomy.oval(vec(0, 0.008, -0.063), vec(0.033, 0.033, 0.043), 0xfff4cb, 8);
  for (const k of sides) {
    anatomy.tube(
      [vec(0.011 * k, 0.02, -0.081), vec(0.042 * k, 0.04, -0.126), vec(0.073 * k, 0.036, -0.148)],
      (u) => 0.0036 - 0.0016 * u,
      0xb66318,
      0xffdb6b,
      5,
      4,
    );
  }
  anatomy.attach(body, gold, 'Thorax and antennae');
  for (const fore of [false, true]) {
    silk.grid(11, 10, (u, v) => {
      const breadth = sin(PI * (0.015 + 0.985 * u)) ** 0.47;
      const x = 0.009 + u * (fore ? 0.278 : 0.207);
      const y = (fore ? 0.009 : -0.004) + 0.026 * sin(PI * u) - 0.016 * v * v * breadth;
      const z = fore
        ? -0.031 - 0.069 * u + 0.202 * breadth * (v - 0.43)
        : 0.029 + 0.051 * u + 0.175 * breadth * (v - 0.52);
      const vein = Math.max(0, cos(TAU * (v * 4 + 0.3 * u))) ** 6;
      const col = rgb(0xfffbd9).lerp(rgb(0xffa926), 0.18 * vein + 0.78 * u ** 3);
      if ((u - 0.76) ** 2 + (v - 0.56) ** 2 < 0.011) col.set(0x974311);
      if (!fore && v > 0.78) col.lerp(rgb(0xe56600), 0.56);
      return [vec(x, y, z), col];
    });
  }
  const amber = new MeshLambertMaterial({ side: DoubleSide, vertexColors: true, emissive: 0xe99a13 });
  const right = silk.attach(body, amber, 'Golden scales'),
    left = right.clone();
  body.add(left);
  left.scale.x = -1;
  moth.userData.animate = (t, effort = 1) => {
    const phase = TAU * t * 3.2;
    right.rotation.z = 0.38 + 0.92 * sin(phase) * effort;
    left.rotation.z = -right.rotation.z;
    body.rotation.x = 0.59 + 0.112 * cos(phase);
    body.rotation.y = 0.26 * sin(3 * t);
    body.position.y = 0.017 * sin(t * 4) - 0.021 * effort * sin(phase);
  };
  moth.userData.animate(0);
  return moth;
}
