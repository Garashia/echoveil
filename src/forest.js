import {
  BufferGeometry,
  Float32BufferAttribute,
  Scene,
  CanvasTexture,
  ShaderMaterial,
  Mesh,
  DoubleSide,
  Vector4,
  Vector3,
} from 'three';
import { createNoise2D } from 'simplex-noise';
import alea from 'alea';
import { clamp } from './flight.js';
import { section } from './levels.js';
import { nightSky } from './moon.js';
import { plant } from './botany.js';

const noise = createNoise2D(alea('moss'));
const span = 12;
const vert = `
attribute float kind;
varying vec3 P;
varying vec2 st;
varying float feature;
uniform float time;
void main(){
  P=position;st=uv;feature=kind;
  if(kind>1.5)P.x+=sin(time*1.48+position.z)*.076*uv.y*uv.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`;
const frag = `
uniform vec4 waves[6];
uniform sampler2D flora;
uniform sampler2D soil;
uniform float time;
uniform vec3 bat;
varying float feature;
varying vec2 st;
varying vec3 P;
void main(){
  vec3 pos=P-cameraPosition;
  float depth=-pos.z;
  float fog=1.-exp(-.00081*depth*depth);
  // A sphere expands from each call. Its sharp leading edge and its
  // phosphorescent tail are timed by the same world distance as the animals.
  vec4 leaf=vec4(0.);
  if(feature>1.5){
    leaf=texture2D(flora,st);
    if(leaf.a<.18||depth<.8)discard;
  }
  float bloom=0.,wave=0.,edge=0.;
  for(int i=0;i<6;i++){
    vec4 w=waves[i];
    if(w.w==0.)break;
    float d=distance(w.xyz,P);
    float lag=abs(w.w)-d/52.;
    float radius=w.w>0.?48.:20.;
    float span=w.w>0.?3.7:1.85;
    float reach=1.-smoothstep(radius*.82,radius,d);
    float alpha=smoothstep(-.009,.006,lag)*reach;
    bloom=max(bloom,alpha*(1.-smoothstep(.19*span,span,lag)));
    wave=max(wave,alpha*(1.-smoothstep(.008,.103,lag)));
    edge=max(edge,reach*(1.-smoothstep(.002,.011,abs(lag-.007))));
  }
  vec3 haze=vec3(.22,.406,.50);
  vec3 col;
  float opacity=1.;
  float fade=1.-smoothstep(50.,67.,depth);
  if(feature>1.5){
    // The upper third of the atlas contains all of the treetops.
    float crown=smoothstep(.43,.85,st.y);
    col=(leaf.rgb*.75+vec3(.002,.012,.017))*(.11+.89*crown);
    float needle=.065+leaf.g*1.14+leaf.b*.22;
    col+=vec3(.15,1.,.92)*needle*bloom*(1.-.42*crown);
    fog*=mix(.28,1.,crown);
    opacity=leaf.a*fade*smoothstep(.8,2.8,depth);
    if(opacity<.04)discard;
    fog*=.89;
  }else if(feature>.5){
    // Shadowed, damp banks, with patches of moss on the up-facing faces.
    vec3 n=normalize(cross(dFdx(P),dFdy(P)));
    float f=texture2D(soil,st).r;
    float l=.42+.8*max(0.,dot(n,vec3(-.54,.67,-.48)));
    float sheen=pow(1.-abs(dot(n,normalize(pos))),3.);
    col=vec3(.002,.005,.009)+vec3(.006,.023,.021)*f*f*l;
    col+=bloom*(vec3(.06,.72,.71)*(.07+f*f*1.7)*l+vec3(.12,.52,.68)*sheen*f);
    fog*=.31;
  }else{
    // Stream under the flight path. Lunar glints are broken up by two
    // independent bands of ripples moving in world space.
    vec2 p=P.xz;
    float d=texture2D(soil,p*vec2(.055,.36)+vec2(0.,time*.067)).r;
    float e=texture2D(soil,p*vec2(.15,.8)-vec2(0.,time*.115)).r;
    float offset=(pos.x+.18*depth)/max(depth,1.);
    float light=exp(-abs(offset+.045*(d-e))*(15.+d*4.));
    float crest=pow(max(0.,e+d-.4),4.);
    col=vec3(.002,.008,.014)+vec3(.017,.055,.093)*crest;
    col+=vec3(.48,.8,.88)*light*(.1+1.8*crest)*smoothstep(2.,16.,depth);
    col+=vec3(.055,.46,.58)*bloom*(.24+crest*.73+.23*light);
    fog*=.41;
  }
  col=mix(col,haze,fog);
  col+=vec3(.02,.53,.55)*wave+vec3(.57,.98,1.)*edge;
  if(feature<1.5)opacity=fade;
  gl_FragColor=vec4(col,opacity);
}`;

// CPU rendering uses the same silhouette for moonlight and echolocation.
// Bake the two looks once rather than filtering hundreds of images per frame.
function echoLeaves(plant, index) {
  const lit = document.createElement('canvas');
  lit.width = plant.width / 2;
  lit.height = plant.height / 2;
  const bright = lit.getContext('2d');
  bright.drawImage(plant, 0, 0, lit.width, lit.height);
  bright.globalCompositeOperation = 'source-atop';
  bright.fillStyle = index < 4 ? '#12d4cf32' : '#1debd836';
  bright.fillRect(0, 0, lit.width, lit.height);
  bright.globalCompositeOperation = 'lighter';
  bright.drawImage(plant, 0, 0, lit.width, lit.height);
  // Feather the exposed bases where the projected cards meet the banks.
  bright.globalCompositeOperation = 'destination-in';
  const base = bright.createLinearGradient(0, lit.height * (index < 4 ? 0.92 : 0.72), 0, lit.height);
  base.addColorStop(0, '#000');
  base.addColorStop(1, '#0000');
  bright.fillStyle = base;
  bright.fillRect(0, 0, lit.width, lit.height);
  const normal = plant.getContext('2d');
  normal.globalCompositeOperation = 'source-atop';
  const dark = normal.createLinearGradient(0, 0, 0, plant.height);
  dark.addColorStop(0, index < 4 ? '#00030800' : '#000308b9');
  dark.addColorStop(0.79, '#000308e5');
  normal.fillStyle = dark;
  normal.fillRect(0, 0, plant.width, plant.height);
  normal.globalCompositeOperation = 'source-over';
  return lit;
}

// Midpoints are the full steady return. Extra energy adds the crest.
const terrainRamp = (water) =>
  Array.from({ length: 97 }, (_, i) => {
    const e = Math.min(1, i / 32),
      crest = clamp((i - 32) / 19),
      core = clamp((i - 51) / 36);
    const r = 1 + 7 * e + 12 * crest + 124 * core;
    const g = (water ? 8 : 5) + (water ? 63 : 49) * e + 124 * crest + 68 * core;
    const b = (water ? 17 : 8) + (water ? 77 : 46) * e + 120 * crest + 85 * core;
    return 'rgb(' + Math.round(r) + ',' + Math.round(g) + ',' + Math.round(b) + ')';
  });
const waterLight = terrainRamp(true),
  mossLight = terrainRamp(false);

function fan() {
  const xyz = [],
    uv = [],
    k = [],
    indices = [];
  return {
    add(x, y, s, u, v, kind) {
      xyz.push(x, y, -s);
      uv.push(u, v);
      k.push(kind);
      return k.length - 1;
    },
    quad(a, b, c, d) {
      indices.push(a, b, c, b, d, c);
    },
    finish() {
      const geo = new BufferGeometry();
      for (const [name, data, size] of [
        ['position', xyz, 3],
        ['uv', uv, 2],
        ['kind', k, 1],
      ])
        geo.setAttribute(name, new Float32BufferAttribute(data, size));
      geo.setIndex(indices);
      geo.computeBoundingSphere();
      return geo;
    },
  };
}
const shore = (l, s, side) => {
  const a = section(l, s);
  const width = a.rx * (0.42 + 0.095 * Math.sin(s * 0.25 + side * 2.1) + 0.09 * noise(s * 0.43, side));
  return { a, width, y: a.y - a.ry + 0.18 };
};
function ground(l, base) {
  const geo = fan();
  for (let j = 0; j <= 24; j++) {
    const s = base + j * 0.5,
      { a, y } = shore(l, s, 1);
    const i = geo.add(a.x - 12, y, s, 0, 0, 0);
    geo.add(a.x + 12, y, s, 1, 1, 0);
    if (j) geo.quad(i - 2, i - 1, i, i + 1);
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j <= 24; j++) {
      const s = base + j * 0.5,
        { a, width, y } = shore(l, s, side);
      for (let m = 0; m <= 20; m++) {
        const u = m / 20,
          x = a.x + side * (width + 15 * u);
        const z =
          1.5 * Math.sqrt(u) + 6.3 * u + 0.82 * noise(x * 0.7, s * 0.44) + 0.35 * noise(x * 2, s * 2.3);
        const h = m === 0 ? -0.55 : z;
        const i = geo.add(x, y + h, s, x * 0.2, s * 0.2, 1);
        if (j && m) geo.quad(i - 22, i - 21, i - 1, i);
      }
    }
  }
  return geo.finish();
}

// A deterministic stand for each twelve metres. Trees vary in depth and scale.
// Roots and animals are positioned from the same section as the flight path.
function stand(l, base) {
  const rand = alea('canopy' + base),
    plants = [];
  for (const side of [-1, 1]) {
    for (let j = 0; j < 35; j++) {
      const s = base + span * rand(),
        { a, y, width } = shore(l, s, side);
      const gap = l.zones.some((z) => s >= z.from - 1 && s <= z.to + 1);
      const tree = j < 11;
      const id = tree ? (j < 3 && !gap ? 2 : 0) + Math.floor(rand() * 2) : 4 + Math.floor(rand() * 2);
      const offset = tree
        ? a.rx + (j < 4 ? rand() * 2 : 3 + rand() * 16)
        : width + 0.3 + rand() ** 1.4 * (a.rx - width + 2.5);
      const height = tree
        ? (j < 4 ? 10 + rand() * 8 : 12 + rand() * 17) * (gap ? 0.76 : 1.04)
        : 0.56 + rand() * 2.55;
      const x = a.x + side * offset,
        h = y + (tree ? 0.3 : 0.36 + (offset - width) * 0.43);
      const w = height * (id < 2 ? 0.5 : id < 4 ? 0.75 : 2) * (0.77 + rand() * 0.32);
      plants.push({ s, x, y: h, h: height, w, id, flip: rand() > 0.5 });
    }
  }
  return plants.sort((a, b) => b.s - a.s);
}
function cards(plants) {
  const f = fan();
  for (const { x, y, s, w, h, id, flip } of plants) {
    const start = id < 4 ? id * 512 : 0,
      end = id < 4 ? start + 512 : 512;
    const bottom = id < 4 ? 1024 : 1024 + 256 * (id - 3);
    const size = id < 4 ? 1024 : 256;
    const u = (start + 2) / 2048,
      v = (end - 2) / 2048;
    const a = 1 - (bottom - 2) / 1536,
      b = 1 - (bottom - size + 2) / 1536;
    const i = f.add(x - w / 2, y, s, flip ? v : u, a, 2);
    f.add(x + w / 2, y, s, flip ? u : v, a, 2);
    f.add(x - w / 2, y + h, s, flip ? v : u, b, 2);
    f.add(x + w / 2, y + h, s, flip ? u : v, b, 2);
    f.quad(i, i + 1, i + 2, i + 3);
  }
  return f.finish();
}

export class Forest {
  constructor(view, level) {
    this.level = level;
    this.sky = nightSky();
    this.canvas = document.querySelector('#outside');
    this.ctx = this.canvas.getContext('2d', { alpha: false });
    this.plants = ['fir', 'fir', 'oak', 'oak', 'fern', 'fern'].map((kind, i) => plant(kind, 'silva' + i));
    this.sectors = new Map();
    if (view.r) {
      const atlas = document.createElement('canvas');
      atlas.width = 2048;
      atlas.height = 1536;
      const c = atlas.getContext('2d');
      this.plants.forEach((im, i) =>
        c.drawImage(im, i < 4 ? i * 512 : 0, i < 4 ? 0 : 1024 + (i - 4) * 256, 512, i < 4 ? 1024 : 256),
      );
      this.scene = new Scene();
      const uniforms = (this.uniforms = {
        flora: { value: new CanvasTexture(atlas) },
        soil: view.material.uniforms.wall,
        waves: { value: Array.from({ length: 6 }, () => new Vector4()) },
        time: { value: 0 },
        bat: { value: new Vector3() },
      });
      this.materials = [false, true].map(
        (transparent) =>
          new ShaderMaterial({
            uniforms,
            vertexShader: vert,
            fragmentShader: frag,
            transparent: true,
            depthWrite: !transparent,
            side: DoubleSide,
          }),
      );
      for (const m of this.materials) m.forceSinglePass = true;
    } else this.echoPlants = this.plants.map(echoLeaves);
  }
  extend(s) {
    const from = Math.floor((s - 6) / span),
      to = Math.floor((s + 67) / span);
    for (const [id, tile] of this.sectors) {
      if (id >= from && id <= to) continue;
      for (const obj of tile.meshes) {
        this.scene.remove(obj);
        obj.geometry.dispose();
      }
      this.sectors.delete(id);
    }
    for (let id = from; id <= to; id++) {
      if (this.sectors.has(id)) continue;
      const p = stand(this.level, id * span),
        meshes = [];
      if (this.scene) {
        for (const [i, geo] of [ground(this.level, id * span), cards(p)].entries()) {
          const obj = new Mesh(geo, this.materials[i]);
          obj.renderOrder = (i ? 0 : -100) - id;
          this.scene.add(obj);
          meshes.push(obj);
        }
      }
      this.sectors.set(id, { p, meshes });
    }
  }
  draw(view, g, t) {
    const { p } = g,
      cam = view.camera;
    this.extend(p.s);
    const c = this.ctx,
      ar = view.w / view.h;
    const width = Math.max(
        1,
        Math.round(
          Math.min(view.w * 1.25, 1500, 1600 * ar) * (view.r ? 1 : Math.max(0.72, view.resolution)),
        ),
      ),
      height = Math.max(1, Math.round(width / ar));
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    const scale = height * 0.00096,
      scaleX = Math.max(scale, width / 1790);
    const axis = cam.matrixWorld.elements;
    const dx = axis[8] * Math.min(0.36 * height, 0.4 * width);
    const dy = clamp(axis[9] * 0.26, -0.052, 0.06) * height;
    const moonX = width * 0.5 - Math.min(0.19 * height, 0.165 * width) + dx;
    const moonY = height * (ar < 0.8 ? 0.285 : 0.251) + dy;
    c.fillStyle = '#0a1a21';
    c.fillRect(0, 0, width, height);
    // Continue the sky to the very edges of ultrawide screens without
    // stretching the lunar disc.
    const left = moonX - 1130 * scale;
    const top = moonY - 330 * scale;
    c.drawImage(this.sky, left, top, 2400 * scale, 900 * scale);
    if (scaleX > scale) {
      if (left > 0) c.drawImage(this.sky, 0, 0, 8, 900, 0, top, left + 1, 900 * scale);
      if (left + 2400 * scale < width)
        c.drawImage(
          this.sky,
          2392,
          0,
          8,
          900,
          left + 2400 * scale - 1,
          top,
          width - left - 2400 * scale + 1,
          900 * scale,
        );
    }
    if (view.r) {
      const u = this.uniforms;
      u.time.value = t;
      u.bat.value.set(p.x, p.y, -p.s);
      u.waves.value.forEach((v, i) => {
        const q = g.waves[i];
        if (!g.overload && q) v.set(q.x, q.y, -q.s, (q.strong ? 1 : -1) * Math.max(0.0001, q.age));
        else v.set(0, 0, 0, 0);
      });
      view.r.render(this.scene, cam);
    } else {
      c.save();
      c.scale(width / view.w, height / view.h);
      this.software(view, g, t, (moonX * view.w) / width);
      c.restore();
    }
  }
  software(view, g, t, mx) {
    const { w, h } = view,
      { p, level: l } = g,
      c = this.ctx;
    const horizon = h * 0.47;
    const gradient = c.createLinearGradient(0, horizon, 0, h);
    for (const [stop, color] of [
      [0, '#376b7900'],
      [0.16, '#0b1f2a'],
      [0.6, '#01060a'],
      [1, '#01040a'],
    ])
      gradient.addColorStop(stop, color);
    c.fillStyle = gradient;
    c.fillRect(0, horizon, w, h - horizon);
    const pulses = g.overload ? [] : g.waves;
    const smooth = (a) => a * a * (3 - 2 * a);
    // A level of 1 is full afterglow. Values above 1 light the wavefront.
    const glow = (x, y, s) => {
      let value = 0;
      for (const q of pulses) {
        const r = q.strong ? 48 : 20;
        const d2 = (x - q.x) ** 2 + (y - q.y) ** 2 + (s - q.s) ** 2;
        if (d2 >= r * r) continue;
        const d = Math.sqrt(d2);
        const lag = q.age - d / 52;
        if (lag < -0.009) continue;
        const span = q.strong ? 3.7 : 1.85;
        const reach = smooth(clamp((r - d) / (0.18 * r)));
        const tail = 1 - smooth(clamp((lag / span - 0.19) / 0.81));
        const front = smooth(clamp((lag + 0.009) / 0.015)) * (1 - smooth(clamp((lag - 0.008) / 0.095)));
        const edge = clamp(1 - Math.abs(lag - 0.007) / 0.019);
        value = Math.max(value, reach * (tail + 0.62 * front + 1.45 * edge));
      }
      return value;
    };
    const buckets = Array.from({ length: 68 }, () => []);
    for (const { p: plants } of this.sectors.values())
      for (const tree of plants) {
        const d = tree.s - p.s;
        if (d > -4 && d < 64) buckets[Math.floor(d) + 4].push(tree);
      }
    const quad = (a, b, u, v) => {
      c.beginPath();
      c.moveTo(a.x, a.y);
      c.lineTo(b.x, b.y);
      c.lineTo(u.x, u.y);
      c.lineTo(v.x, v.y);
      c.closePath();
      c.fill();
    };
    // Near an edge of the stream, a bank vertex can be behind the eye.
    // Keep its direction during clipping instead of projecting a sentinel.
    const eye = new Vector3();
    const edge = (x, y, s) => {
      eye.set(x, y, -s).applyMatrix4(view.camera.matrixWorldInverse);
      const k = view.f / Math.max(0.15, -eye.z);
      return { x: w * 0.5 + eye.x * k, y: h * 0.5 - eye.y * k, k };
    };
    const point = (s, side) => {
      const { a, width, y } = shore(l, s, side);
      const x = a.x + side * width;
      return [edge(x, y, s), edge(a.x + side * 18, y + 1.7 + noise(x * 0.22, s * 0.51), s), glow(x, y, s)];
    };
    const surface = (a, b, u, v, far, near, ramp) => {
      const first = ramp[Math.min(96, Math.round(far * 32))];
      const last = ramp[Math.min(96, Math.round(near * 32))];
      if (first !== last) {
        const fill = c.createLinearGradient(0, (a.y + b.y) * 0.5, 0, (v.y + u.y) * 0.5);
        fill.addColorStop(0, first);
        fill.addColorStop(1, last);
        c.fillStyle = fill;
      } else c.fillStyle = first;
      quad(a, b, u, v);
      if (near > 0.08 || far > 0.08) {
        c.strokeStyle = c.fillStyle;
        c.stroke();
      }
    };
    c.lineWidth = 1.2;
    c.lineJoin = 'round';
    let left = point(p.s + 64, -1),
      right = point(p.s + 64, 1);
    for (let d = 63; d >= -4; d--) {
      const s = p.s + d,
        west = point(s, -1),
        east = point(s, 1),
        echo = (west[2] + east[2]) * 0.5,
        fog = clamp((d - 7) / 58);
      c.globalAlpha = 1 - fog;
      surface(left[0], right[0], east[0], west[0], (left[2] + right[2]) * 0.5, echo, waterLight);
      surface(left[0], left[1], west[1], west[0], left[2], west[2], mossLight);
      surface(right[0], right[1], east[1], east[0], right[2], east[2], mossLight);
      for (let j = 0; j < 11; j++) {
        const a = Math.sin((Math.floor(s) * 31 + j) * 75.9) * 0.49 + 0.5;
        const k = ((s % 1) + j / 11) % 1;
        const x = west[0].x + (east[0].x - west[0].x) * a;
        const y = west[0].y + (east[0].y - west[0].y) * a + k * (left[0].y - west[0].y);
        c.fillStyle = Math.abs(x - mx) < w * 0.095 ? '#98e6fa' : '#59aac6';
        c.globalAlpha = clamp((1 - fog) * (0.06 + echo * 0.11 + 0.09 * Math.sin(a * 73 + t * 2)));
        c.fillRect(x, y, Math.min(36, west[0].k * 0.45), 1);
      }
      left = west;
      right = east;
    }
    for (let d = 63; d >= -4; d--) {
      const fog = clamp((d - 7) / 58);
      for (const q of buckets[d + 4]) {
        const o = view.project(q.x, q.y, q.s);
        const size = q.w * o.k;
        if (
          o.k <= 0 ||
          o.x + size * 0.5 < 0 ||
          o.x - size * 0.5 > w ||
          o.y < 0 ||
          o.y - q.h * o.k > h ||
          o.k > view.f * 0.9
        )
          continue;
        const opacity = (1 - fog * 0.98) * clamp((q.s - p.s + 3.6) / 1.8);
        const light = glow(q.x, q.y + q.h * 0.36, q.s);
        const x = o.x - size * 0.5,
          height = q.h * o.k,
          y = o.y - height;
        if (light < 0.985) {
          c.globalAlpha = opacity;
          c.drawImage(this.plants[q.id], x, y, size, height);
        }
        if (light > 0.012) {
          c.globalAlpha = opacity * Math.min(1, light);
          c.drawImage(this.echoPlants[q.id], x, y, size, height);
          if (light > 1.14) {
            c.globalCompositeOperation = 'lighter';
            c.globalAlpha = opacity * clamp((light - 1) * 0.77);
            c.drawImage(this.echoPlants[q.id], x, y, size, height);
            c.globalCompositeOperation = 'source-over';
          }
        }
      }
    }
    c.globalAlpha = 1;
  }
}
