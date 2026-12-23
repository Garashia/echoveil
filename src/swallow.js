import { Scene, PerspectiveCamera, AmbientLight, DirectionalLight, Vector3 } from 'three';
import { SWALLOW_TIME as DURATION } from './flight.js';
import { makeSnake } from './snake.js';
import { makeBat } from './fauna.js';

const { sin, cos, atan, PI } = Math;
const FRAMES = 30,
  COLS = 5,
  WIDTH = 576,
  HEIGHT = 592;
const clamp = (t) => Math.max(0, Math.min(1, t));
function ramp(t, lo, hi) {
  const a = clamp((t - lo) / (hi - lo));
  return a * a * (3 - 2 * a);
}

// Each wing is a mirrored instance of the same animated mesh. The wrist
// tucks against the shoulder and the long fingers sweep back along the flank.
function foldedWings(bat) {
  const pieces = new Set();
  bat.traverse((obj) => {
    if (['Patagium', 'Digits', 'Wing margins'].includes(obj.name)) pieces.add(obj.geometry);
  });
  return (fold) => {
    if (!fold) return;
    for (const geo of pieces) {
      const attr = geo.attributes.position,
        a = attr.array;
      for (let i = 0; i < a.length; i += 3) {
        const x = a[i],
          y = a[i + 1],
          z = a[i + 2];
        const arm = ramp(x, 0.072, 0.38),
          finger = clamp((x - 0.34) / 0.65);
        const wrist = 0.148 + 0.038 * arm;
        const side = wrist - 0.086 * finger + 0.044 * sin(finger * PI) + 0.062 * z;
        a[i] += fold * arm * (side - x);
        a[i + 1] += fold * arm * (0.046 - 0.048 * finger + 0.044 * sin(z * 21) - 0.69 * y);
        a[i + 2] += fold * arm * (-0.135 + 0.653 * finger + 0.38 * z - z);
      }
      attr.needsUpdate = true;
      geo.computeVertexNormals();
    }
  };
}

export class Swallow {
  constructor(renderer) {
    this.r = renderer;
    if (!renderer) {
      this.sheet = new Image();
      this.sheet.src = 'swallow.webp';
      return;
    }
    this.scene = new Scene();
    this.camera = new PerspectiveCamera(40, 1, 0.05, 35);
    this.bat = makeBat();
    this.fold = foldedWings(this.bat);
    this.snake = makeSnake();
    this.skull = this.snake.userData.skull;
    this.focus = new Vector3();
    const key = new DirectionalLight(0xbeddff, 7.1);
    key.position.set(-1, 1, 0.25);
    const rim = new DirectionalLight(0xffbb85, 5);
    rim.position.set(0.1, 0.75, -1);
    this.scene.add(this.snake, this.bat, key, rim, new AmbientLight(0xaebaff, 2.44));
  }
  pose(t) {
    const rear = ramp(t, 0, 0.46),
      strike = ramp(t, 0.45, 0.85),
      pull = ramp(t, 1.03, 1.71);
    const arch = ramp(t, 1.29, 1.97),
      ease = ramp(t, 1.98, 2.7);
    const open = 0.19 + 0.81 * ramp(t, 0.14, 0.59) - ramp(t, 1.26, 1.78);
    const twitch = sin(16 * t) * 0.025;
    const pose = {
      x: -0.05 + 0.058 * cos(t * 4),
      y: -0.73 + 0.395 * rear + 0.372 * strike + 0.128 * arch - 0.58 * ease + twitch,
      z: -0.46 - 0.117 * rear + 1.19 * strike - 0.523 * pull - 0.372 * ease,
      k: 0.5 + 0.5 * strike - 0.34 * ease,
      pitch: 0.235 + 0.291 * rear - 0.114 * strike + 0.762 * arch - 0.871 * ease,
      yaw: -0.08 + 0.061 * cos(t * 3),
      bank: 0.072 * sin(t * 7),
      open,
      tuck: ramp(t, 0.94, 1.38),
      throat: -0.029 + 0.392 * ramp(t, 1.49, 2.85),
      swell: ramp(t, 1.39, 1.83) * (1 - ramp(t, 2.36, 2.78)),
    };
    this.snake.userData.capture(t, pose);
    const bat = this.bat;
    bat.visible = t < 1.705;
    if (bat.visible) {
      const grab = ramp(t, 0.42, 0.8),
        fold = ramp(t, 0.73, 1.215);
      bat.userData.animate(t + 0.09, 1.05 - 0.93 * fold);
      this.fold(fold);
      // Pull the bat through the hinge in the moving mouth's own frame.
      bat.position.set(0, -0.071 - 0.277 * open, 0.84 - 1.21 * ramp(t, 0.926, 1.835));
      bat.position.applyQuaternion(this.skull.quaternion).add(this.skull.position);
      this.focus.set(-0.1 + 0.18 * sin(t * 5), 0.033 + 0.083 * cos(t * 10), 1.665 - 0.31 * t);
      bat.position.lerp(this.focus, 1 - grab);
      bat.rotation.set(
        0.124 - 0.18 * grab + 0.036 * sin(t * 17),
        -0.45 * (1 - grab),
        0.25 * cos(t * 6) * (1 - fold),
      );
      const align = ramp(t, 0.99, 1.47);
      bat.rotation.x += align * (-pose.pitch + 0.45 * open);
      bat.rotation.z += align * pose.bank;
      bat.rotation.y += align * pose.yaw;
      bat.scale.setScalar(1.04);
    }
    const push = ramp(t, 0.26, 1.07),
      retreat = ramp(t, 1.62, 2.68);
    const lift = 0.45 * ramp(t, 1.31, 1.92) * (1 - ramp(t, 2.1, 2.68));
    this.focus.set(
      0,
      -0.311 + 0.221 * strike - 0.508 * retreat + lift,
      0.517 + 0.543 * strike - 0.94 * pull - 0.41 * ease,
    );
    const angle = 0.829 + 0.316 * push - 0.33 * retreat;
    const d = 6.4 - 1.87 * push + 1.55 * retreat;
    this.camera.position
      .set(-d * sin(angle), d * (0.199 - 0.132 * push + 0.076 * retreat), d * cos(angle))
      .add(this.focus);
    this.camera.lookAt(this.focus);
  }
  draw(ctx, w, h, elapsed) {
    const t = Math.min(DURATION, Math.max(0, elapsed));
    const unit = Math.min(w / 4, h / 2.47);
    if (!this.r) {
      const i = Math.round((t / DURATION) * (FRAMES - 1));
      if (this.sheet.naturalWidth)
        ctx.drawImage(
          this.sheet,
          (i % COLS) * WIDTH,
          Math.floor(i / COLS) * HEIGHT,
          WIDTH,
          HEIGHT,
          w * 0.5 - (WIDTH / 176) * unit,
          h * 0.5 - (158 / 88) * unit,
          (WIDTH / 88) * unit,
          (HEIGHT / 88) * unit,
        );
      return;
    }
    this.pose(t);
    const c = this.camera;
    c.fov = (360 / PI) * atan(h / (12 * unit));
    c.aspect = w / h;
    c.updateProjectionMatrix();
    this.r.clearDepth();
    this.r.render(this.scene, c);
  }
}
