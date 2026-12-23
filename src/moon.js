import alea from 'alea';
import { createNoise2D } from 'simplex-noise';

// The mountains occupy a distant plane. Closer stands of trees have their own
// world coordinates, so the skyline and banks move at very different speeds.
export function nightSky() {
  const rng = alea('lunar-silver'),
    noise = createNoise2D(rng);
  const canvas = document.createElement('canvas');
  const w = (canvas.width = 2400),
    h = (canvas.height = 900);
  const c = canvas.getContext('2d'),
    sky = c.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of [
    [0, '#010619'],
    [0.3, '#0c2443'],
    [0.57, '#366982'],
    [0.77, '#75b2bb'],
    [1, '#17384d'],
  ])
    sky.addColorStop(at, color);
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  for (let n = 0; n < 3400; n++) {
    const s = 0.33 + Math.pow(rng(), 6) * 1.9;
    const x = rng() * w,
      y = rng() * h * 0.65;
    c.fillStyle = rng() < 0.8 ? '#d0f7ff' : '#ffd7bb';
    c.globalAlpha = (0.15 + rng() * 0.8) * (1 - y / h);
    c.fillRect(x, y, s, s);
    if (s > 2) {
      c.globalAlpha *= 0.32;
      c.fillRect(x - 3, y + 0.6, 8, 0.6);
      c.fillRect(x + 0.6, y - 3, 0.6, 8);
    }
  }
  c.globalAlpha = 1;
  const mx = 1130,
    my = 330,
    r = 54;
  const halo = c.createRadialGradient(mx, my, 5, mx, my, 387);
  for (const [stop, col] of [
    [0, '#ffffff'],
    [0.14, '#adfaffcc'],
    [0.22, '#5ec8eb85'],
    [0.48, '#49b0e038'],
    [1, '#2686cb00'],
  ])
    halo.addColorStop(stop, col);
  c.fillStyle = halo;
  c.fillRect(mx - 400, 0, 800, h);
  c.save();
  c.beginPath();
  c.arc(mx, my, r, 0, Math.PI * 2);
  c.clip();
  c.fillStyle = '#f2ffff';
  c.fillRect(mx - r, my - r, 2 * r, 2 * r);
  for (let i = -r; i <= r; i++)
    for (let j = -r; j <= r; j++) {
      const d = Math.hypot(i, j) / r;
      if (d > 1) continue;
      const rock = Math.max(
        0,
        noise(i * 0.04, j * 0.04) +
          0.53 * noise(i * 0.12, j * 0.12) +
          0.29 * noise(i * 0.31, j * 0.31) +
          0.25 * rng(),
      );
      c.globalAlpha = Math.min(0.48, 0.21 * rock + 0.13 * d ** 6);
      c.fillStyle = '#57849e';
      c.fillRect(mx + i, my + j, 1, 1);
    }
  c.restore();
  // A low, layered bank of hand-coded fractal clouds.
  const fog = document.createElement('canvas');
  fog.width = w / 3;
  fog.height = h / 3;
  const f = fog.getContext('2d'),
    data = f.createImageData(fog.width, fog.height);
  for (let y = 0; y < fog.height; y++)
    for (let x = 0; x < fog.width; x++) {
      const i = 4 * (x + y * fog.width);
      const v =
        noise(x * 0.008, y * 0.026) +
        noise(x * 0.017, y * 0.057) * 0.61 +
        noise(x * 0.04, y * 0.11) * 0.29 +
        noise(x * 0.11, y * 0.19) * 0.18;
      const glow = Math.max(0, 1 - Math.hypot(x - mx / 3, y - my / 3) / 150);
      data.data.set([58 + glow * 116, 100 + glow * 104, 140 + glow * 80, Math.max(0, v - 0.1) * 78], i);
    }
  f.putImageData(data, 0, 0);
  c.drawImage(fog, 0, 0, w, h);
  for (let n = 0; n < 4; n++) {
    c.fillStyle = ['#396782', '#2b5671', '#204966', '#163649'][n];
    c.beginPath();
    c.moveTo(0, h);
    for (let i = 0; i <= w; i++) {
      const edge =
        75 * noise(i * 0.002, n) +
        28 * noise(i * 0.006, n) +
        10 * noise(i * 0.021, n) +
        4 * noise(i * 0.053, n);
      const tree = n > 1 ? rng() ** 3 * 13 : 0;
      c.lineTo(i, 575 + n * 44 + edge - tree);
    }
    c.lineTo(w, h);
    c.closePath();
    c.fill();
  }
  const mist = c.createLinearGradient(0, 486, 0, h);
  mist.addColorStop(0, '#74bac900');
  mist.addColorStop(0.55, '#86d6df70');
  mist.addColorStop(1, '#0f262e');
  c.fillStyle = mist;
  c.fillRect(0, 486, w, 414);
  return canvas;
}
