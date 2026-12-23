import {
  WebGLRenderer,
  Scene,
  OrthographicCamera,
  PlaneGeometry,
  ShaderMaterial,
  Mesh,
  CanvasTexture,
  Texture,
  NearestFilter,
  LinearFilter,
  Vector2,
  Vector3,
} from 'three';
import alea from 'alea';
import { createNoise2D } from 'simplex-noise';
import { ceilingAt, floorAt } from './levels.js';
import { clamp } from './flight.js';

const palettes = [
  ['#020416', '#061134', '#0e2454', '#123885', '#125ca5', '#0c94ca', '#2de0ff', '#bffcfd'],
  ['#06041a', '#101034', '#182769', '#363597', '#4659b0', '#4f95d2', '#50dbff', '#c7f5ff'],
  ['#040415', '#090e30', '#191d56', '#313783', '#375aac', '#707bd2', '#b096ff', '#eee5ff'],
];

// Bake a half-resolution pixel-art texture once per stage. Transparent pixels are air.
// This same texture drives both the WebGL echo shader and the 2D fallback.
function stone(l, index) {
  const tex = document.createElement('canvas');
  tex.width = l.length / 2;
  tex.height = 300;
  const c = tex.getContext('2d', { willReadFrequently: true }),
    rnd = alea(l.name),
    noise = createNoise2D(rnd);
  const pal = palettes[index];
  c.scale(0.5, 0.5);
  c.lineJoin = 'round';
  function polygon(pts) {
    const p = new Path2D();
    for (const v of pts) p.lineTo(v.x, v.y);
    p.closePath();
    return p;
  }
  const big = polygon([...l.ceiling, ...[...l.floor].reverse()]);
  const all = new Path2D();
  all.rect(-100, -100, l.length + 200, 800);
  all.addPath(big);
  for (const poly of l.islands) all.addPath(polygon(poly));
  c.save();
  c.clip(all, 'evenodd');
  c.fillStyle = pal[0];
  c.fillRect(0, 0, l.length, 600);
  for (const [w, k] of [
    [208, 1],
    [104, 2],
    [55, 3],
    [28, 4],
    [13, 5],
    [6, 6],
  ]) {
    c.strokeStyle = pal[k];
    c.lineWidth = w;
    c.stroke(all);
  }
  // Angular mineral strata and short stepped ledges on the echo-facing facets.
  for (let i = 0; i < l.length * 1.2; i++) {
    const x = rnd() * l.length,
      y = rnd() * 600;
    const w = 4 + rnd() ** 2 * 38,
      h = 8 + rnd() ** 2 * 55,
      s = noise(x / 200, y / 200) * 0.55;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + w, y - 6);
    c.lineTo(x + w + h * s, y + h * 0.7);
    c.lineTo(x + w * 0.3 + h * s, y + h);
    c.lineTo(x + h * s, y + h * 0.9);
    c.closePath();
    c.fillStyle = rnd() < 0.15 ? '#5299ff25' : '#00021d66';
    c.fill();
    c.strokeStyle = rnd() < 0.4 ? '#40bfff30' : '#00011388';
    c.lineWidth = 2;
    c.stroke();
  }
  c.restore();
  const img = c.getImageData(0, 0, tex.width, 300),
    d = img.data;
  for (let y = 0; y < 300; y++)
    for (let x = 0; x < tex.width; x++) {
      const j = (y * tex.width + x) * 4;
      if (!d[j + 3]) continue;
      const grain = noise(x * 0.14, y * 0.07) * 0.27 + noise(x * 0.032, y * 0.024) * 0.27 + rnd() * 0.22;
      const lum = Math.round((0.82 + grain) * 6) / 6;
      for (let k = 0; k < 3; k++) d[j + k] *= lum;
    }
  c.putImageData(img, 0, 0);
  c.lineWidth = 2.6;
  c.strokeStyle = pal[6];
  c.stroke(all);
  c.save();
  c.clip(all, 'evenodd');
  for (let i = 0; i < l.length * 0.65; i++) {
    let x = Math.floor((rnd() * l.length) / 2) * 2;
    const s = rnd() > 0.5 ? 1 : -1;
    let y = Math.round((s === 1 ? floorAt(l, x) : ceilingAt(l, x)) / 2) * 2;
    const n = rnd(),
      h = 2 + n * n * 42;
    c.fillStyle = pal[rnd() > 0.2 ? 4 : 2];
    c.fillRect(x, y, 2, h * s);
    c.fillStyle = pal[7];
    c.fillRect(x, y, 2 + rnd() * 5, 2 * s);
    if (n > 0.76) {
      c.fillStyle = pal[5];
      c.fillRect(x + 3, y + 10 * s, 2, 6 * s);
    }
  }
  c.restore();
  return tex;
}

const vertexShader = `
  varying vec2 pos;
  void main(){
    pos=vec2(uv.x,1.-uv.y);
    gl_Position=projectionMatrix * modelViewMatrix * vec4(position,1.);
  }`;
const fragmentShader = `
  varying vec2 pos;
  uniform sampler2D art,terrain;
  uniform float clock, span, title, echoAssist;
  uniform vec2 view,origin,bat;
  uniform vec3 wave[6];
  void main(){
    vec2 at=pos;
    if(title>.5){
      float water=smoothstep(.745,.86,at.y)*(1.-smoothstep(.18,.34,abs(at.x-.5)));
      float row=floor(pos.y*450.);
      at.x+=water*(sin(clock*1.3+row*1.7)+cos(row*4.1-clock))*0.0016;
      vec3 pic=texture2D(art,at).rgb;
      float g=clamp((pos.y-.86)*5.,0.,.66);
      gl_FragColor=vec4(pic*(1.-g),1.);return;
    }
    vec2 p=origin+pos*view;
    vec2 tc=p/vec2(span,600.);
    if(tc.y<0.||tc.y>1.||tc.x<0.||tc.x>1.){
      gl_FragColor=vec4(.004,.009,.024,1.);return;
    }
    vec4 rock=texture2D(terrain,tc);
    float close=length(p-bat);
    float lit=max(echoAssist,.64*(1.-smoothstep(22.,92.,close)));
    float rim=0.;
    float rings=0.;
    for(int i=0;i<6;i++){
      if(wave[i].z<0.)break;
      float d=distance(p,wave[i].xy);
      float delta=wave[i].z*680.-d;
      float reach=1.-smoothstep(375.,527.,d);
      float head=smoothstep(-12.,12.,delta);
      lit=max(lit,reach*head*(1.-smoothstep(160.,1800.,delta)));
      rim=max(rim,reach*(1.-smoothstep(0.,46.,abs(delta))));
      float stripe=1.-smoothstep(.2,2.1,abs(delta));
      stripe+=.44*(1.-smoothstep(.1,1.4,abs(delta-15.)));
      rings=max(rings,reach*stripe*(1.-smoothstep(10.,480.,d)*.65));
    }
    vec2 bgUV=vec2(0.,tc.y*.87);
    bgUV.x=.07+.86*abs(1.-mod((p.x-origin.x*.78)/1050.,2.));
    vec3 distant=texture2D(art,bgUV).rgb;
    vec3 air=vec3(.003,.009,.025)+distant*(.075+.25*lit)
           +vec3(.006,.047,.092)*lit+vec3(.0,.07,.14)*rim;
    vec3 cliff=rock.rgb*(lit*(.95+rim*1.75)+.017);
    vec3 rgb=mix(air,cliff,rock.a);
    rgb+=vec3(.2,.79,1.)*rings*(1.-.65*rock.a);
    rgb+=vec3(.02,.17,.28)*pow(max(0.,1.-close/140.),3.);
    rgb*=.50+.50*smoothstep(0.,.12,min(tc.y,1.-tc.y));
    gl_FragColor=vec4(rgb,1.);
  }`;

export class Cavern {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      powerPreference: 'low-power',
    });
    if (!gl) {
      this.ctx = canvas.getContext('2d');
      return;
    }
    this.renderer = new WebGLRenderer({ canvas, context: gl, alpha: false, antialias: false });
    this.scene = new Scene();
    this.camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 4);
    this.camera.position.z = 1;
    const u = (this.u = {});
    for (const [key, value] of Object.entries({
      art: null,
      terrain: null,
      span: 1,
      clock: 0,
      title: 1,
      origin: new Vector2(),
      bat: new Vector2(),
      view: new Vector2(),
      echoAssist: 0,
      wave: Array.from({ length: 6 }, () => new Vector3(0, 0, -1)),
    }))
      u[key] = { value };
    this.scene.add(
      new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ vertexShader, fragmentShader, uniforms: u })),
    );
  }
  background(img) {
    this.image = img;
    if (!this.u) return;
    this.u.art.value?.dispose();
    const t = new Texture(img);
    t.flipY = false;
    t.generateMipmaps = false;
    t.minFilter = LinearFilter;
    t.needsUpdate = true;
    this.u.art.value = t;
  }
  level(l, index) {
    if (this.l === l) return;
    this.l = l;
    this.map = stone(l, index);
    if (!this.u) return;
    this.u.terrain.value?.dispose();
    const tex = new CanvasTexture(this.map);
    tex.magFilter = tex.minFilter = NearestFilter;
    tex.generateMipmaps = false;
    tex.flipY = false;
    this.u.terrain.value = tex;
    this.u.span.value = l.length;
  }
  resize(w, h) {
    if (this.renderer) this.renderer.setSize(w, h, false);
    else {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }
  draw(t, g, cam, assist) {
    const u = this.u;
    if (!u) return this.flat(g, cam, assist);
    u.clock.value = t;
    u.title.value = g ? 0 : 1;
    if (g) {
      u.origin.value.set(cam.x, cam.y);
      u.view.value.set(cam.w, cam.h);
      u.bat.value.set(g.p.x, g.p.y);
      u.echoAssist.value = assist ? 0.29 : 0;
      u.wave.value.forEach((v, i) => {
        const a = g.waves[i];
        if (a) v.set(a.x, a.y, a.age);
        else v.z = -1;
      });
    }
    this.renderer.render(this.scene, this.camera);
  }
  flat(g, cam, assist) {
    const c = this.ctx,
      w = this.canvas.width,
      h = this.canvas.height;
    c.fillStyle = '#010307';
    c.fillRect(0, 0, w, h);
    if (!g) {
      if (this.image) c.drawImage(this.image, 0, 0, w, h);
      return;
    }
    c.save();
    c.scale(w / cam.w, h / cam.h);
    c.translate(-cam.x, -cam.y);
    c.imageSmoothingEnabled = false;
    if (this.image) {
      c.globalAlpha = 0.12;
      c.drawImage(this.image, cam.x, 0, cam.w, 600);
    }
    const map = () => c.drawImage(this.map, 0, 0, g.level.length, 600);
    c.globalAlpha = assist ? 0.29 : 0.015;
    map();
    for (const a of [...g.waves].reverse().concat([{ ...g.p, age: 0.12 }])) {
      const r = a.age * 680;
      c.globalAlpha = clamp(1 - (a.age - 0.7) / 2.35);
      c.save();
      c.beginPath();
      c.arc(a.x, a.y, Math.min(462, r), 0, Math.PI * 2);
      c.clip();
      map();
      c.restore();
      if (r > 82 && r < 490) {
        c.strokeStyle = '#6beaff';
        c.lineWidth = 1.6;
        c.stroke();
      }
    }
    c.restore();
  }
}
