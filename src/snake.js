// Emerald pit viper facing +Z. Its raised head reaches local (0,0,0) on the bite.
import {
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  DoubleSide,
  DynamicDrawUsage,
  Float32BufferAttribute,
  Group,
  Mesh,
  ShaderMaterial,
  Sphere,
  Vector3,
} from 'three';
const { PI, sin, cos } = Math,
  TAU = PI * 2;
const vec = (x, y, z) => new Vector3(x, y, z);
const colour = (hex) => new Color(hex);

function skinMaterial() {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: { waterY: { value: -1000 } },
    vertexShader: `
      attribute vec3 shade;
      uniform float waterY;
      varying float aboveWater;
      varying vec2 st;
      varying vec3 tone, N, V;
      void main(){
        tone=shade;
        st=uv;
        N=normalMatrix*normal;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        aboveWater=(modelMatrix*vec4(position,1.)).y-waterY;
        V=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }
    `,
    fragmentShader: `
      varying vec3 tone, N, V;
      varying float aboveWater;
      varying vec2 st;
      void main(){
        if(aboveWater<0.) discard;
        vec3 n=normalize(N),v=normalize(V);
        if(dot(n,v)<0.)n=-n;
        vec3 c=tone;
        float rough=.45;
        // Readable yellow-edged, dark dorsal saddles and pale belly plates.
        if(st.y>=0.){
          float a=6.283185*st.x;
          float belly=cos(a);
          float ring=st.y*14.+.48*belly+.1*sin(a*4.+st.y*23.);
          float saddle=abs(fract(ring)-.5);
          float aa=min(.1,fwidth(ring)*.45)+.015;
          vec3 jade=vec3(.039,.56,.208);
          c=mix(jade,vec3(.006,.082,.056),smoothstep(.24-aa,.24+aa,saddle));
          c=mix(c,vec3(.80,.71,.088),1.-smoothstep(.016,.042+aa,abs(saddle-.236)));
          c=mix(c,vec3(.89,.72,.308),smoothstep(.77,.85,belly));
          // Overlapping rows of keeled scales. Filter the fine detail at distance.
          vec2 tile=st*vec2(19.,84.);
          float scaleAA=max(fwidth(tile).x,fwidth(tile).y);
          vec2 p=fract(tile+vec2(.5*mod(floor(tile.y),2.),0.))-.5;
          float edge=smoothstep(.33,.54,length(p*vec2(1.,.87)));
          float plate=1.-smoothstep(.4,.5,abs(p.y));
          float sculpt=mix(1.08-.32*edge+.31*p.y,.72+.28*plate,smoothstep(.76,.86,belly));
          c*=mix(sculpt,.94,smoothstep(.22,.85,scaleAA));
          rough=.36+.33*edge;
        }
        // Moonlight from above and a low warm bounce from the reflected call.
        vec3 L=normalize(vec3(-.55,.82,.56));
        float lambert=max(0.,dot(n,L));
        float gloss=pow(max(0.,dot(n,normalize(L+v))),32./rough);
        float rim=pow(1.-max(0.,dot(n,v)),3.);
        vec3 rgb=c*(vec3(.24,.32,.38)+lambert*vec3(.58,.86,1.07));
        rgb+=c*vec3(.44,.24,.18)*max(0.,dot(n,normalize(vec3(.71,-.56,.28))));
        rgb+=vec3(.36,.85,.99)*(gloss*.47+rim*.31*max(.12,n.y+.26));
        if(st.y< -1.5)rgb=c*(1.+lambert*.42)+gloss*.74;
        gl_FragColor=vec4(rgb,1.);
        #include <colorspace_fragment>
      }
    `,
  });
}

// Mesh patches grouped by their articulation, with one draw call per joint.
function surface(parent, mat) {
  const xyz = [],
    shades = [],
    uv = [],
    indices = [];
  function grid(nx, ny, fn) {
    const base = xyz.length / 3;
    for (let y = 0; y <= ny; y++)
      for (let x = 0; x <= nx; x++) {
        const [p, c, u = 0, v = -1] = fn(x / nx, y / ny);
        xyz.push(p.x, p.y, p.z);
        shades.push(c.r, c.g, c.b);
        uv.push(u, v);
        if (x && y) {
          const i = base + y * (nx + 1) + x;
          indices.push(i - nx - 2, i - 1, i, i - nx - 2, i, i - nx - 1);
        }
      }
  }
  function oval(center, radius, hex, tilt = 0, glow = false, n = 14) {
    const c = colour(hex);
    grid(n, Math.ceil(n * 0.65), (u, v) => {
      const a = TAU * u,
        b = PI * v;
      const p = vec(cos(a) * sin(b) * radius[0], cos(b) * radius[1], sin(a) * sin(b) * radius[2]);
      p.applyAxisAngle(vec(0, 1, 0), tilt).add(vec(...center));
      return [p, c, 0, glow ? -2 : -1];
    });
  }
  function cord(points, radius, hex, n = 10, across = 7) {
    const axis = new CatmullRomCurve3(points.map((v) => vec(...v)));
    const frames = axis.computeFrenetFrames(n, false),
      c = colour(hex);
    grid(across, n, (u, v) => {
      const i = Math.round(n * v),
        r = typeof radius === 'function' ? radius(v) : radius;
      return [
        axis
          .getPointAt(v)
          .addScaledVector(frames.normals[i], r * cos(TAU * u))
          .addScaledVector(frames.binormals[i], r * sin(TAU * u)),
        c,
      ];
    });
  }
  function finish() {
    const geo = new BufferGeometry();
    geo.setAttribute('position', new Float32BufferAttribute(xyz, 3));
    geo.setAttribute('shade', new Float32BufferAttribute(shades, 3));
    geo.setAttribute('uv', new Float32BufferAttribute(uv, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new Mesh(geo, mat);
    parent.add(mesh);
    return mesh;
  }
  return { grid, oval, cord, finish };
}

function head(root, mat) {
  const pivot = new Group();
  root.add(pivot);
  const crown = surface(pivot, mat),
    teeth = surface(pivot, mat),
    jaw = surface(pivot, mat),
    tongue = surface(pivot, mat);
  // Vipers have a wide triangular crown tapering towards their snout.
  crown.grid(40, 26, (u, v) => {
    const a = TAU * u,
      b = PI * v,
      r = Math.pow(sin(b), 0.66);
    const x = 0.602 * cos(a) * r * (1 - 0.27 * cos(b));
    const y = 0.196 + 0.255 * r * sin(a) + 0.044 * cos(b);
    const z = 0.675 * cos(b) - 0.026;
    const c = colour(0x159565).lerp(colour(0x6bd541), 0.35 + 0.29 * sin(a));
    const stripe = sin(18 * x + Math.sin(z * 8) * 1.6);
    if (sin(a) > 0.57) c.multiplyScalar(0.77 + 0.21 * stripe + 0.13 * cos(z * 33));
    if (sin(a) < -0.32) c.lerp(colour(0xffdb6c), 0.83);
    return [vec(x, y, z), c];
  });
  crown.oval([0, 0.033, 0.01], [0.491, 0.099, 0.592], 0x8e2137, 0, false, 24);
  crown.oval([0, -0.105, -0.295], [0.399, 0.231, 0.167], 0x4c1026);
  const throatPad = surface(pivot, mat);
  throatPad.oval([0, 0, 0], [0.408, 0.239, 0.19], 0x679743, 0, false, 18);
  const chin = throatPad.finish();
  chin.position.set(0, -0.107, -0.295);
  chin.visible = false;
  crown.oval([0, 0.04, 0.62], [0.064, 0.042, 0.038], 0xf3db74, 0, false, 10);
  jaw.oval([0, -0.023, 0.944], [0.038, 0.026, 0.024], 0xf27773, 0, false, 9);
  for (const sign of [-1, 1]) {
    const pts = (arr) => arr.map(([x, y, z]) => [sign * x, y, z]);
    const shape = [0, 0.04, 0.62];
    crown.cord(
      pts([
        shape,
        [0.211, 0.05, 0.58],
        [0.365, 0.06, 0.42],
        [0.535, 0.047, 0.12],
        [0.55, 0.026, -0.25],
        [0.39, 0.022, -0.49],
      ]),
      (v) => 0.038 + 0.03 * sin(v * PI),
      0xf3db74,
      19,
      8,
    );
    crown.cord(
      pts([
        [0.075, 0.012, 0.58],
        [0.211, 0.016, 0.54],
        [0.393, 0.002, 0.314],
        [0.472, -0.009, 0.004],
        [0.335, -0.075, -0.35],
      ]),
      0.045,
      0xd95859,
      15,
    );
    // Deep pits under the eyes, with a long dark temporal stripe.
    crown.cord(
      pts([
        [0.281, 0.176, 0.551],
        [0.42, 0.178, 0.433],
        [0.569, 0.167, 0.212],
        [0.614, 0.122, -0.007],
        [0.576, 0.102, -0.35],
      ]),
      (v) => 0.026 + 0.055 * sin(v * PI),
      0x032928,
      14,
    );
    crown.oval([0.201 * sign, 0.237, 0.621], [0.046, 0.025, 0.019], 0x08211e, sign * 0.42);
    crown.oval([0.29 * sign, 0.14, 0.54], [0.036, 0.033, 0.021], 0x111822, sign * 0.5);
    const yaw = sign * 0.54,
      eye = [sign * 0.414, 0.273, 0.369];
    crown.oval(eye, [0.164, 0.162, 0.139], 0x002825, yaw, false, 18);
    crown.oval([0.435 * sign, 0.279, 0.415], [0.124, 0.129, 0.116], 0xffb918, yaw, true, 22);
    crown.oval([0.475 * sign, 0.277, 0.491], [0.094, 0.103, 0.047], 0xffe13a, yaw, true, 18);
    crown.oval([0.498 * sign, 0.278, 0.53], [0.021, 0.097, 0.012], 0x070716, yaw, false, 12);
    crown.oval([0.5 * sign - 0.028, 0.327, 0.54], [0.024, 0.025, 0.013], 0xfff9d7, yaw, true, 9);
    crown.cord(
      pts([
        [0.243, 0.241, 0.532],
        [0.342, 0.344, 0.518],
        [0.459, 0.412, 0.423],
        [0.574, 0.443, 0.262],
        [0.584, 0.399, 0.127],
      ]),
      (v) => 0.019 + 0.044 * sin(PI * v),
      0x70c247,
      13,
    );
    teeth.cord(
      pts([
        [0.235, 0, 0],
        [0.255, -0.13, 0.046],
        [0.226, -0.279, 0.026],
        [0.181, -0.39, -0.062],
      ]),
      (v) => 0.073 * (1 - v ** 1.6) + 0.002,
      0xfff8d5,
      12,
      11,
    );
    for (let j = 0; j < 3; j++) {
      const x = 0.312 + j * 0.043,
        z = 0.384 - j * 0.122;
      crown.cord(
        pts([
          [x, 0.025, z],
          [x * 0.96, -0.102, z - 0.046],
        ]),
        (v) => 0.03 * (1 - v),
        0xffedb1,
        3,
        5,
      );
    }
    // The lower jaw uses a hinge behind the head. Coordinates are relative to it.
    jaw.cord(
      pts([
        [0, -0.023, 0.944],
        [0.22, -0.027, 0.853],
        [0.34, -0.035, 0.61],
        [0.405, -0.027, 0.27],
        [0.336, 0, -0.046],
      ]),
      (v) => 0.022 + 0.037 * sin(v * PI),
      0xf27773,
      14,
    );
    tongue.cord(
      pts([
        [0, 0, 0.85],
        [0.071, 0.018, 1.061],
        [0.144, -0.027, 1.281],
      ]),
      (v) => 0.029 * (1 - v) + 0.001,
      0xff3259,
      8,
    );
  }

  jaw.oval([0, -0.076, 0.452], [0.427, 0.119, 0.523], 0x9ad14a, 0, false, 22);
  jaw.oval([0, -0.009, 0.456], [0.362, 0.075, 0.483], 0xa92c4b, 0, false, 19);
  tongue.cord(
    [
      [0, 0.01, -0.085],
      [0, -0.014, 0.251],
      [0, 0.039, 0.589],
      [0, 0, 0.85],
    ],
    (v) => 0.068 - 0.038 * v,
    0xff264d,
    13,
  );
  crown.finish();
  const lower = jaw.finish(),
    tip = tongue.finish(),
    fangs = teeth.finish();
  fangs.position.set(0, 0.031, 0.501);
  lower.position.set(0, -0.086, -0.343);
  tip.position.set(0, -0.137, -0.22);
  root.userData.skull = pivot;
  return (t, k, x, y, z, pose) => {
    pivot.position.set(x, y, z);
    pivot.rotation.set(-0.055 - 0.189 * k, 0.13 * sin(t * 2.6) * (1 - k), 0.077 * cos(t * 2.34));
    lower.rotation.x = 0.211 + k * 0.49;
    fangs.rotation.x = (1 - k) * 0.92;
    tip.rotation.x = 0.116 + 0.325 * k + 0.084 * cos(t * 17);
    tip.scale.z = 0.906 + 0.21 * sin(t * 15);
    tip.position.y = -0.094 - 0.004 * k;
    tip.visible = !pose;
    if (pose) {
      chin.visible = pose.open < 0.47;
      chin.scale.setScalar(Math.min(1, 1.7 - pose.open * 2.5));
      pivot.rotation.set(-pose.pitch, pose.yaw, pose.bank);
      lower.rotation.x = -0.109 + pose.open * 1.09;
      lower.position.y = -0.084 + 0.016 * (1 - pose.open);
      fangs.visible = pose.open > 0.21;
      fangs.rotation.x = 1.28 * Math.max(1 - pose.open, pose.tuck);
    }
  };
}

// Parallel transport keeps the belly facing forward through the S-shaped neck.
function body(root, mat) {
  const patch = surface(root, mat),
    n = 92,
    m = 19;
  patch.grid(m, n, (u, v) => [vec(0, 0, 0), colour(0xffffff), u, v]);
  const geo = patch.finish().geometry;
  const position = geo.attributes.position,
    normal = geo.attributes.normal;
  position.setUsage(DynamicDrawUsage);
  normal.setUsage(DynamicDrawUsage);
  geo.boundingSphere = new Sphere(vec(0, -1.7, -0.25), 3.25);
  const path = new CatmullRomCurve3([
    vec(0, 0, -0.2),
    vec(0.38, 0, -0.61),
    vec(0.71, -0.52, -0.68),
    vec(0.43, -1.21, -0.77),
    vec(-0.64, -1.99, -0.57),
    vec(-0.9, -2.51, -0.18),
    vec(-0.46, -2.902, 0.265),
    vec(0.37, -2.959, 0.484),
    vec(1.22, -3.135, -0.07),
    vec(1.14, -3.19, -0.96),
    vec(0.06, -3.16, -1.28),
    vec(-1.31, -3.2, -0.71),
    vec(-1.36, -3.28, 0.354),
    vec(-0.388, -3.342, 0.801),
    vec(1.164, -3.42, 0.572),
    vec(1.532, -3.488, 0.467),
    vec(1.248, -3.492, 0.25),
  ]);
  const up = vec(),
    side = vec(),
    point = vec(),
    tangent = vec();
  return (t, k, x, y, z, pose) => {
    const s = 1 - k;
    const wave = sin(t * 2.35) * 0.094;
    path.points[0].set(x, y + 0.072, z - 0.247);
    path.points[1].set(x + 0.35, y + 0.011, z - 0.688);
    path.points[2].set(0.713 + wave + 0.15 * s, -0.54 - 0.916 * s, -0.64 - 0.62 * s);
    path.points[3].set(0.456 + wave, -1.19 - 0.84 * s, -0.73 - 0.39 * s);
    path.points[4].set(-0.602 + 0.061 * sin(t * 1.9), -1.96 - 0.465 * s, -0.648);
    path.points[5].set(-0.902 - 0.181 * s, -2.52 - 0.125 * s, -0.24);
    if (pose) {
      // The axis of the neck stays attached to the rotating base of the skull.
      const tilt = pose.pitch;
      path.points[0].set(x, y - 0.247 * sin(tilt) - 0.066, z - 0.245 * cos(tilt));
      path.points[1].set(x + 0.17, y - 0.565 * sin(tilt), z - 0.695 * cos(tilt));
      path.points[2].set(0.46 + 0.24 * s, -0.575 - 0.5 * s, -0.655 - 0.4 * s + z * 0.39);
    }
    up.set(0, -1, 0);
    for (let i = 0; i <= n; i++) {
      const v = i / n;
      path.getPoint(v, point);
      path.getTangent(v, tangent);
      side.crossVectors(up, tangent).normalize();
      up.crossVectors(tangent, side).normalize();
      const swallow = pose?.swell ?? 0;
      const bulge = swallow > 0 ? 0.161 * swallow * Math.exp(-(((v - pose.throat) / 0.046) ** 2)) : 0;
      const r = (0.267 + 0.051 * sin(v * 3.7)) * (1 - Math.pow(v, 6.5)) + 0.008 + bulge;
      for (let j = 0; j <= m; j++) {
        const a = (TAU * j) / m,
          idx = i * (m + 1) + j;
        const dx = up.x * cos(a) + side.x * sin(a),
          dy = up.y * cos(a) + side.y * sin(a),
          dz = up.z * cos(a) + side.z * sin(a);
        normal.setXYZ(idx, dx, dy, dz);
        position.setXYZ(idx, point.x + dx * r, point.y + dy * r, point.z + dz * r);
      }
    }
    normal.needsUpdate = position.needsUpdate = true;
  };
}

export function makeSnake() {
  const group = new Group(),
    mat = skinMaterial();
  const animateHead = head(group, mat),
    animateBody = body(group, mat);
  group.userData.animate = (time, strike = 0, waterY = -1000) => {
    mat.uniforms.waterY.value = waterY;
    const k = Math.min(1, Math.max(0, strike)),
      s = 1 - k;
    const x = 0.24 * sin(time * 2.45) * s,
      y = (-1.28 + 0.087 * cos(time * 2.2)) * s,
      z = -0.52 * s;
    animateHead(time, k, x, y, z);
    animateBody(time, k, x, y, z);
  };
  group.userData.capture = (time, pose) => {
    const { x, y, z, k } = pose;
    animateHead(time, k, x, y, z, pose);
    animateBody(time, k, x, y, z, pose);
  };
  group.userData.animate(0, 0);
  return group;
}
