// Original score in 6/8. Each row gives a bass, a fifth, and the upper
// voices. A zero in the melody becomes a rest, leaving space for the sonar.
const chords = [
  [38, 45, 53, 64],
  [34, 41, 53, 60],
  [41, 48, 57, 64],
  [36, 43, 52, 62],
  [38, 45, 53, 64],
  [31, 38, 53, 58],
  [34, 41, 57, 60],
  [33, 40, 55, 62],
];
const melody = [
  [76, 0, 77, 81, 0, 0],
  [0, 0, 77, 72, 0, 0],
  [69, 0, 0, 72, 76, 0],
  [74, 0, 0, 0, 0, 0],
  [0, 0, 69, 76, 0, 77],
  [74, 0, 0, 0, 70, 0],
  [69, 0, 72, 77, 0, 0],
  [76, 0, 0, 74, 0, 0],
];
const hz = (note) => 440 * 2 ** ((note - 69) / 12);
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, Number(x) || 0));

export class Sound {
  constructor() {
    this.enabled = true;
    this.scene = 'title';
    this.danger = 0;
    this.step = 0;
    this.last = new Map();
    this.onVisibility = () => this.sync();
  }

  // Called directly in a gesture, including on iOS. Never create a context
  // on page load or while muted.
  unlock() {
    this.gesture = true;
    if (!this.enabled || this.unavailable || typeof document === 'undefined' || document.hidden) return;
    if (this.ctx?.state === 'running' && this.clock) return;
    try {
      // Some mobile browsers discard the old audio device while backgrounded.
      if (this.ctx?.state === 'closed') this.dispose();
      if (!this.ctx) {
        const Context = window.AudioContext || window.webkitAudioContext;
        this.ctx = new Context();
        this.setup();
        document.addEventListener('visibilitychange', this.onVisibility);
      }
      this.sync();
    } catch {
      this.unavailable = true;
      this.dispose();
    }
  }

  setEnabled(enabled) {
    this.enabled = !!enabled;
    if (this.enabled && this.gesture) this.unlock();
    else this.sync();
  }

  setScene(scene) {
    if (this.scene === scene) return;
    this.scene = scene;
    this.danger = 0;
    if (this.ctx) {
      this.next = this.ctx.currentTime + (scene === 'end' ? 2.75 : 0.55);
      this.balance();
    }
  }

  setDanger(value) {
    this.danger = clamp(value, 0, 1);
  }

  setup() {
    const c = this.ctx;
    const master = (this.master = c.createGain());
    master.gain.value = 0;
    const limiter = c.createDynamicsCompressor();
    limiter.threshold.value = -14;
    limiter.knee.value = 8;
    limiter.ratio.value = 5;
    master.connect(limiter).connect(c.destination);

    // Dry sound plus a short, dark repeating reflection.
    this.fx = c.createGain();
    this.music = c.createGain();
    this.music.connect(this.fx);
    this.fx.connect(master);
    const delay = c.createDelay();
    delay.delayTime.value = 0.227;
    const rock = c.createBiquadFilter();
    rock.frequency.value = 1850;
    const send = c.createGain();
    send.gain.value = 0.26;
    this.fx.connect(delay).connect(rock).connect(send);
    send.connect(master);
    send.connect(delay);

    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const samples = this.noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const air = c.createBufferSource();
    air.buffer = this.noise;
    air.loop = true;
    const filter = (this.wind = c.createBiquadFilter());
    filter.type = 'bandpass';
    filter.frequency.value = 320;
    const level = c.createGain();
    level.gain.value = 0.058;
    air.connect(filter).connect(level).connect(this.music);
    air.start();
    this.next = c.currentTime + 0.1;
    this.balance();
  }

  sync() {
    const c = this.ctx;
    if (!c || c.state === 'closed') return;
    clearTimeout(this.sleep);
    clearInterval(this.clock);
    this.clock = null;
    const audible = this.enabled && !document.hidden;
    this.master.gain.setTargetAtTime(audible ? 0.8 : 0, c.currentTime, 0.012);
    if (audible) {
      if (c.state !== 'running') c.resume()?.catch(() => {});
      this.clock = setInterval(() => this.tick(), 90);
    } else {
      // Allow a muted note to decay instead of freezing it for the next tap.
      this.last.clear();
      const suspend = () => {
        // A fast tab switch can restore visibility before suspend() resolves.
        // Recheck both user intent and the context identity at completion.
        c.suspend()
          ?.then(() => {
            if (c === this.ctx && this.enabled && !document.hidden && c.state === 'suspended') this.sync();
          })
          .catch(() => {});
      };
      if (document.hidden) suspend();
      else this.sleep = setTimeout(suspend, 4000);
    }
  }

  balance() {
    const gain = { title: 0.83, play: 0.54, pause: 0, caught: 0.08, clear: 0.24, end: 0.7 };
    this.music.gain.setTargetAtTime(gain[this.scene] ?? 0, this.ctx.currentTime, 0.13);
  }

  // Short lookahead keeps musical time independent of frame rate. Never
  // replay an accumulated backlog after a suspended tab or a slow frame.
  tick() {
    const c = this.ctx;
    if (c.state !== 'running' || this.scene === 'pause') return;
    const now = c.currentTime;
    if (this.next < now) this.next = now + 0.015;
    if (this.next > now + 0.17) return;
    const t = this.next;
    this.next += 0.375;
    const i = this.step++ % 96;
    const bar = Math.floor(i / 6) % 8,
      beat = i % 6;
    const chord = chords[bar];
    const danger = this.scene === 'play' ? this.danger : 0;
    const note = (n, volume, duration, attack, pan) => {
      this.tone(t, hz(n), duration, volume * (1 - 0.75 * danger), pan, 'sine', attack, null, this.music);
    };
    if (beat === 0) {
      note(chord[0], 0.094, 3.6, 0.44, 0);
      note(chord[0] + 12, 0.036, 2.7, 0.32, 0.15);
      this.wind.frequency.setTargetAtTime(270 + 170 * Math.random(), t, 1.3);
    }
    if (beat === 1 || beat === 3 || beat === 5) {
      note(chord[(beat + 1) / 2], 0.039, 2.4, 0.14, beat === 3 ? -0.48 : 0.4);
    }
    const lead = melody[bar][beat];
    if (lead && (i < 48 || this.scene === 'title' || beat === 0)) {
      note(lead, 0.043, 1.7, 0.017, 0.18);
      note(lead + 12.04, 0.009, 0.64, 0.008, -0.36);
    }
    if (danger > 0.02 && beat % (danger > 0.58 ? 2 : 3) === 0) {
      this.tone(t, 116, 0.24, 0.14 * danger, 0, 'triangle', 0.018, 54, this.music);
      this.tone(t + 0.158, 95, 0.18, 0.09 * danger, 0, 'sine', 0.015, 49, this.music);
    }
  }

  voice(src, signal, t, duration, volume, pan, attack, bus) {
    const c = this.ctx,
      env = c.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(volume, t + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    signal.connect(env);
    if (pan && c.createStereoPanner) {
      const panner = c.createStereoPanner();
      panner.pan.value = clamp(pan, -1, 1);
      env.connect(panner).connect(bus);
    } else env.connect(bus);
    src.start(t);
    src.stop(t + duration + 0.01);
  }

  tone(t, frequency, duration, volume, pan, type = 'sine', attack = 0.006, to, bus = this.fx) {
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, t);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t + duration * 0.8);
    this.voice(osc, osc, t, duration, volume, pan, attack, bus);
  }

  rush(t, from, to, duration, volume, pan, attack = 0.015) {
    const c = this.ctx,
      src = c.createBufferSource(),
      band = c.createBiquadFilter();
    src.buffer = this.noise;
    band.type = 'bandpass';
    band.frequency.setValueAtTime(from, t);
    band.frequency.exponentialRampToValueAtTime(to, t + duration);
    src.connect(band);
    this.voice(src, band, t, duration, volume, pan, attack, this.fx);
  }

  play(event, pan = 0) {
    if (!this.ctx || this.ctx.state === 'closed' || !this.enabled || document.hidden) return;
    const t = this.ctx.currentTime + 0.006;
    if (t - this.last.get(event) < (event === 'wall' ? 0.23 : 0.055)) return;
    this.last.set(event, t);
    const p = clamp(pan, -1, 1) * 0.78;
    const bells = (notes, space, duration, volume) =>
      notes.forEach((n, i) => {
        const at = t + i * space;
        this.tone(at, hz(n), duration, volume, p + (i % 2 ? 0.12 : -0.12));
        this.tone(at, hz(n + 12.06), duration * 0.43, volume * 0.16, p, 'sine', 0.003);
      });
    switch (event) {
      case 'select':
        bells([76, 81], 0.046, 0.19, 0.082);
        break;
      case 'start':
        this.rush(t, 380, 1400, 0.75, 0.21, p, 0.16);
        bells([50, 57, 65, 76], 0.091, 1.15, 0.115);
        break;
      case 'echo':
        this.rush(t, 3200, 1200, 0.065, 0.19, p, 0.002);
        this.tone(t, 1700, 0.098, 0.147, p, 'sine', 0.004, 510);
        this.tone(t, 195, 0.39, 0.156, p, 'sine', 0.012, 93);
        this.tone(t + 0.079, 1270, 0.15, 0.064, p - 0.62, 'sine', 0.005, 690);
        this.tone(t + 0.165, 1090, 0.23, 0.035, p + 0.62, 'sine', 0.009, 625);
        break;
      case 'strong':
        // A longer double call with a low resonant body and distant returns.
        this.rush(t, 2640, 520, 0.28, 0.22, p, 0.007);
        this.tone(t, 1380, 0.19, 0.15, p, 'sine', 0.006, 365);
        this.tone(t, 183, 0.76, 0.19, p, 'sine', 0.023, 73);
        this.tone(t + 0.088, 1860, 0.16, 0.104, p, 'sine', 0.005, 734);
        this.tone(t + 0.18, 880, 0.42, 0.094, p - 0.78, 'sine', 0.012, 392);
        this.tone(t + 0.33, 734, 0.48, 0.072, p + 0.78, 'sine', 0.018, 294);
        this.tone(t + 0.52, 587, 0.44, 0.047, p - 0.24, 'sine', 0.017, 220);
        break;
      case 'overload':
        // The return sputters out, followed by a low, collapsing pitch.
        this.rush(t, 1960, 130, 1.25, 0.43, p, 0.042);
        for (let i = 0; i < 3; i++) {
          const pitch = 525 - i * 104;
          this.tone(t + i * 0.098, pitch, 0.153, 0.128, p, 'triangle', 0.009, pitch * 0.59);
        }
        this.tone(t + 0.21, 218, 1.04, 0.169, p, 'triangle', 0.039, 57);
        this.tone(t + 0.25, 226, 1.19, 0.082, p, 'sine', 0.057, 55);
        break;
      case 'hiss':
        this.rush(t, 4300, 6900, 0.42, 0.45, p, 0.08);
        this.rush(t + 0.35, 5700, 2300, 0.43, 0.32, p, 0.046);
        break;
      case 'snakeReturn':
        this.tone(t, 570, 0.135, 0.115, p, 'triangle', 0.006, 265);
        this.tone(t + 0.125, 420, 0.26, 0.096, p, 'sine', 0.007, 195);
        break;
      case 'mothReturn':
        this.tone(t, 1319, 0.24, 0.073, p, 'sine', 0.018, 1568);
        this.tone(t + 0.105, 1976, 0.38, 0.043, p, 'sine');
        break;
      case 'agitate':
        this.rush(t, 1400, 4700, 0.41, 0.38, p, 0.075);
        this.tone(t, 243, 0.48, 0.14, p, 'triangle', 0.033, 119);
        break;
      case 'swallowed':
        this.rush(t, 530, 1930, 0.36, 0.33, -0.22, 0.045);
        this.tone(t, 188, 0.46, 0.18, 0, 'sine', 0.027, 49);
        break;
      case 'lunge':
        this.rush(t, 6200, 240, 0.37, 0.52, 0.23, 0.01);
        this.tone(t + 0.09, 226, 0.28, 0.14, -0.09, 'triangle', 0.005, 69);
        break;
      case 'gulp':
        this.rush(t, 970, 196, 0.23, 0.49, 0.01, 0.013);
        this.tone(t, 315, 0.19, 0.2, 0.06, 'triangle', 0.009, 95);
        this.tone(t + 0.14, 103, 0.28, 0.18, -0.04, 'sine', 0.056, 212);
        this.tone(t + 0.32, 187, 0.43, 0.17, 0, 'sine', 0.014, 55);
        break;
      case 'wall':
        this.rush(t, 890, 150, 0.26, 0.56, p);
        this.tone(t, 161, 0.22, 0.205, p, 'triangle', 0.004, 63);
        break;
      case 'moth':
        bells([77, 81, 86], 0.065, 0.72, 0.115);
        break;
      case 'crystal':
        bells([81, 77, 74, 69], 0.1, 1.56, 0.12);
        break;
      case 'warn':
        for (const at of [t, t + 0.23]) {
          this.tone(at, 466, 0.36, 0.12, p, 'triangle', 0.016, 343);
          this.tone(at, 231, 0.33, 0.106, p, 'sine', 0.01, 170);
        }
        break;
      case 'hawk':
        this.rush(t, 310, 1700, 0.83, 0.62, p || -0.58, 0.18);
        this.rush(t + 0.19, 1250, 210, 0.77, 0.53, -p || 0.58, 0.08);
        this.tone(t, 655, 0.18, 0.05, p, 'triangle', 0.064, 1260);
        this.tone(t + 0.096, 1180, 0.79, 0.097, p, 'triangle', 0.055, 449);
        break;
      case 'caught':
        this.rush(t, 840, 120, 1.44, 0.62, p, 0.07);
        bells([74, 69, 58, 50], 0.145, 1.3, 0.127);
        break;
      case 'clear':
        bells([62, 65, 69, 76, 77, 81], 0.126, 1.56, 0.111);
        break;
      case 'end':
        bells([50, 57, 65, 69, 72, 77, 76, 74, 81, 86], 0.208, 2.1, 0.127);
        break;
      case 'shelter':
        bells([69, 65, 62], 0.095, 1.1, 0.088);
        break;
    }
  }

  dispose() {
    clearTimeout(this.sleep);
    clearInterval(this.clock);
    if (typeof document !== 'undefined')
      document.removeEventListener('visibilitychange', this.onVisibility);
    this.ctx?.close?.()?.catch(() => {});
    this.ctx = null;
    this.last.clear();
  }
}
