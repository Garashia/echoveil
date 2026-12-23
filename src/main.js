import {
  createElement,
  BookOpen,
  Headphones,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Settings,
  Pause,
  X,
  Radio,
  Move,
  RotateCcw,
  Home,
} from 'lucide';
import { Flight, clamp, distance, HUNT_TIME, NEED, ECHO_TIME, timeString } from './flight.js';
import { levels } from './levels.js';
import { Cavern } from './cavern.js';
import { Actors, titleArt, wordmark } from './art.js';
import { drawMoth, drawBat, drawCrystal, drawHawk } from './sprites.js';
import { drawChart } from './chart.js';
import { Sound } from './sound.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const icons = {
  BookOpen,
  Headphones,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Settings,
  Pause,
  X,
  Radio,
  Move,
  RotateCcw,
  Home,
};
const icon = (name) => {
  const node = createElement(icons[name]);
  node.setAttribute('aria-hidden', 'true');
  return node;
};
function decorate() {
  $$('[data-ico]').forEach((i) => i.replaceWith(icon(i.dataset.ico)));
  $$('[data-sprite]').forEach((i) => {
    ({ moth: drawMoth, bat: drawBat, hawk: drawHawk, gem: drawCrystal })[i.dataset.sprite](
      i.getContext('2d'),
      40,
      39,
      i.dataset.sprite === 'gem' ? 46 : 78,
      0,
    );
  });
}
const app = $('#app'),
  modal = $('#modal'),
  sound = new Sound(),
  view = new Cavern($('#cave')),
  c = $('#actors').getContext('2d');
const keys = new Set();
const cam = { x: 0, y: 0, s: 1, w: 0, h: 0 };
let g = null,
  actors,
  screen = 'title',
  clock = 0,
  W,
  H,
  ratio,
  picture = '',
  lastFrame = 0,
  lastDraw = 0;
let tip = '',
  tipUntil = 0,
  tipColor = false,
  lastCharge = '',
  inputSince = 0,
  moved = false,
  usedEcho = false;
const preferences = {
  sound: true,
  assist: false,
  repeat: false,
  motion: !matchMedia('(prefers-reduced-motion: reduce)').matches,
};
let best = [null, null, null];
try {
  const data = JSON.parse(localStorage.getItem('echoveil-1'));
  if (data?.options)
    for (const key of Object.keys(preferences))
      if (typeof data.options[key] === 'boolean') preferences[key] = data.options[key];
  if (Array.isArray(data?.best))
    best = best.map((_, i) => {
      const d = data.best[i];
      return Number.isFinite(d?.time) && Number.isInteger(d?.moths)
        ? { time: d.time, moths: clamp(d.moths, 3, 5) }
        : null;
    });
} catch {}
function save() {
  try {
    localStorage.setItem('echoveil-1', JSON.stringify({ options: preferences, best }));
  } catch {}
}
function soundUI() {
  sound.setEnabled(preferences.sound);
  $('#sound').replaceChildren(icon(preferences.sound ? 'Volume2' : 'VolumeX'));
  $('#sound').ariaLabel = preferences.sound ? '音声を切る' : '音声を入れる';
}
function touchMode(on) {
  app.classList.toggle('touch', on);
}
const touch = () => app.classList.contains('touch');
touchMode(matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0);
decorate();
soundUI();
wordmark($('#logo'));
drawMoth($('#count canvas').getContext('2d'), 29, 26, 56, 0);
$('#fullscreen').hidden = !document.fullscreenEnabled;
$('#fullscreen').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await app.requestFullscreen();
  } catch {
    $('#fullscreen').hidden = true;
  }
};
document.addEventListener('fullscreenchange', () => {
  $('#fullscreen').replaceChildren(icon(document.fullscreenElement ? 'Minimize' : 'Maximize'));
  $('#fullscreen').ariaLabel = document.fullscreenElement ? '全画面を終了' : '全画面表示';
  resize();
});
$('#sound').onclick = () => {
  preferences.sound = !preferences.sound;
  soundUI();
  save();
  sound.play('select');
};
$('#settings').onclick = () => panel('options');
$('#guide').onclick = () => panel('guide');
$('#credit').onclick = () => panel('credits');
$('#pause').onclick = () => panel('pause');
$('#start').onclick = () => (best[0] ? panel('maps') : start(0));
$('#back').onclick = back;
document.addEventListener(
  'pointerdown',
  (e) => {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') touchMode(true);
    sound.unlock();
  },
  { passive: true },
);
document.addEventListener('click', (e) => {
  if (e.target.closest('button') && !e.target.closest('#sound,#start,#pulse')) sound.play('select');
});
modal.addEventListener('cancel', (e) => {
  e.preventDefault();
  back();
});
modal.addEventListener('click', (e) => {
  if (e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) back();
});
const num = (x) => String(x + 1).padStart(2, '0');
function back() {
  if (screen === 'clear' || screen === 'end') return;
  if (screen === 'pause') resume();
  else if (g) panel('pause');
  else home();
}
function closeModal() {
  if (modal.open) modal.close();
  document.activeElement?.blur();
}
function home() {
  closeModal();
  stopInput();
  g = null;
  screen = 'title';
  sound.setScene('title');
  $('#play').hidden = true;
  $('#title').hidden = false;
  $('#tools').hidden = false;
  $('#settings').hidden = false;
  $('#pause').hidden = true;
  $('#start span').textContent = best[0] ? 'エリア選択' : 'ゲームスタート';
  resize();
}
function resume() {
  closeModal();
  stopInput();
  screen = 'play';
  sound.setScene('play');
  lastFrame = performance.now();
  $('#tools').hidden = false;
}
function start(index) {
  stopInput();
  closeModal();
  screen = 'play';
  tip = '';
  tipUntil = 0;
  lastCharge = '';
  inputSince = 0;
  moved = false;
  usedEcho = false;
  actors = new Actors();
  sound.setScene('play');
  sound.play('start');
  g = new Flight(index, onEvent);
  $('#title').hidden = true;
  $('#play').hidden = false;
  $('#tools').hidden = false;
  $('#pause').hidden = false;
  $('#settings').hidden = true;
  $('#stage').innerHTML = '<b>AREA ' + num(index) + '</b>' + g.level.name;
  $$('.track i').forEach(
    (el, i) => (el.style.left = (100 * g.level.checkpoints[i].x) / g.level.length + '%'),
  );
  view.level(g.level, index);
  sizeWorld(true);
  updateHud();
  lastFrame = performance.now();
}
function done() {
  const i = g.index,
    old = best[i],
    end = i === levels.length - 1;
  best[i] = {
    moths: Math.max(old?.moths || 0, g.taken.size),
    time: Math.min(old?.time || Infinity, g.time),
  };
  save();
  sound.play(end ? 'end' : 'clear');
  panel(end ? 'end' : 'clear');
}
function panel(id) {
  stopInput();
  screen = id;
  modal.dataset.panel = id;
  const result = id === 'clear' || id === 'end';
  sound.setScene(result ? id : g ? 'pause' : 'title');
  $('#tools').hidden = true;
  $('#back').hidden = result;
  const heading = (en, ja) => '<div class="eyebrow">' + en + '</div><h2 id="heading">' + ja + '</h2>';
  const buttons = [];
  const button = (text, fn, css = 'outline', symbol = '') => {
    const i = buttons.push(fn) - 1;
    return (
      '<button data-action="' +
      i +
      '" class="' +
      css +
      '">' +
      (symbol ? '<i data-ico="' + symbol + '"></i>' : '') +
      text +
      '</button>'
    );
  };
  const row = (sprite, title, detail) =>
    '<div class="row">' +
    (icons[sprite]
      ? '<i data-ico="' + sprite + '"></i>'
      : '<canvas width="80" height="76" data-sprite="' + sprite + '"></canvas>') +
    '<div><b>' +
    title +
    '</b><small>' +
    detail +
    '</small></div></div>';
  const stat = (name, value) => '<div class="statrow">' + name + '<b>' + value + '</b></div>';
  const setting = (key, name, about) =>
    '<button class="setting" data-key="' +
    key +
    '" aria-pressed="' +
    preferences[key] +
    '"><span><b>' +
    name +
    '</b><small>' +
    about +
    '</small></span><span>' +
    (preferences[key] ? 'ON' : 'OFF') +
    '</span></button>';
  let html = '';
  if (id === 'pause') {
    html =
      '<div class="survey">' +
      heading('PAUSE', '一時停止') +
      '<small>AREA ' +
      num(g.index) +
      '　' +
      g.level.name +
      '　 /　' +
      timeString(g.time) +
      '</small>' +
      '<canvas id="chart" aria-label="超音波で調べた地図"></canvas><div class="legend"><span>➤ 現在地</span><span>● 未回収</span><span>◆ 水晶</span><span>□ 出口</span></div></div><div>' +
      button('飛行を再開', resume, 'primary') +
      button('遊び方', () => panel('guide'), 'outline', 'BookOpen') +
      button('設定', () => panel('options'), 'outline', 'Settings') +
      button('このエリアをやり直す', () => start(g.index), 'outline', 'RotateCcw') +
      button('タイトルに戻る', home, 'subtle', 'Home') +
      '</div>';
  } else if (id === 'guide') {
    html =
      heading('HOW TO PLAY', '遊び方') +
      row(
        'bat',
        '洞窟を右へ飛ぶ',
        touch()
          ? '左スティックを倒して移動。指を離すとその場で止まります。'
          : '矢印キーか WASD で移動。キーを離すとその場で止まります。',
      ) +
      row(
        'Radio',
        '超音波で道を探す',
        (touch() ? '右の超音波ボタン' : 'スペースキー') + 'で岩壁が浮かびます。長押しで連射できます。',
      ) +
      row('moth', '金色の蛾を集める', '5匹中3匹で右端の出口が開きます。1匹ごとに体力が1つ回復。') +
      row(
        'gem',
        '水晶で全回復',
        '岩にぶつかると体力が1つ減ります。体力が尽きると最後に通過した水晶から再開。集めた蛾は残ります。',
      ) +
      row(
        'hawk',
        '赤い空では青い輪へ',
        '姿をさらすと2.7秒で鷹に連れ去られます。青い輪に入ると追跡がリセットされます。',
      ) +
      button(g ? '戻る' : '閉じる', back, 'primary');
  } else if (id === 'options') {
    html =
      heading('SETTINGS', '設定') +
      setting('sound', 'サウンド', '音楽と効果音を再生') +
      setting('repeat', '自動ソナー', '一定間隔で超音波を発射') +
      setting('assist', '地形ガイド', '反響が消えた後も岩壁を薄く表示') +
      setting('motion', '背景アニメーション', '光の粒や水面を動かす') +
      button('決定', back, 'primary');
  } else if (id === 'maps') {
    html =
      heading('AREA SELECT', 'エリア選択') +
      levels
        .map((l, i) => {
          const open = i === 0 || best[i - 1];
          const info = best[i]
            ? '金色の蛾 ' + best[i].moths + '/5　最速 ' + timeString(best[i].time)
            : l.subtitle;
          return open
            ? button('0' + (i + 1) + '　' + l.name, () => start(i), !best[i] ? 'primary' : 'outline') +
                '<small>' +
                info +
                '</small>'
            : '<div class="row"><small>0' + (i + 1) + '　前のエリアをクリアすると解放</small></div>';
        })
        .join('') +
      button('タイトルに戻る', home, 'subtle');
  } else if (id === 'credits') {
    html =
      heading('CREDITS', 'クレジット') +
      '<p>ECHOVEIL　/　エコーヴェイル<br>キャラクターはドット絵、音楽と効果音は Web Audio によるオリジナルです。洞窟背景は OpenAI の画像生成を使用しました。</p>' +
      '<p>Three.js　·　simplex-noise　·　Alea<br>Lucide　·　DotGothic16</p>' +
      '<a href="licenses.txt" target="_blank" rel="noopener">OSS ライセンス</a>　<a href="https://github.com/Garashia/echoveil" target="_blank" rel="noopener">GitHub</a>' +
      button('閉じる', back, 'primary');
  } else if (result) {
    const end = id === 'end',
      all = best.reduce((v, d) => v + (d?.moths || 0), 0);
    html =
      heading(end ? 'ALL CLEAR' : 'AREA CLEAR', end ? '夜明けの空へ' : g.level.name + '　踏破') +
      '<div class="award">' +
      Array.from(
        { length: 5 },
        (_, i) =>
          '<canvas data-sprite="moth" width="80" height="76" class="' +
          (i < g.taken.size ? 'gold' : 'empty') +
          '"></canvas>',
      ).join('') +
      '</div>' +
      stat('金色の蛾', g.taken.size + ' / 5') +
      stat('飛行時間', timeString(g.time)) +
      stat('復帰した回数', g.losses + ' 回') +
      (end ? stat('全エリアの最高記録', all + ' / 15') : '') +
      (end && all === 15 ? '<small>すべての蛾を見つけました！</small>' : '') +
      (end
        ? button(
            'エリア選択',
            () => {
              g = null;
              home();
              panel('maps');
            },
            'primary',
          )
        : button('次のエリアへ', () => start(g.index + 1), 'primary')) +
      button('もう一度飛ぶ', () => start(g.index), 'outline', 'RotateCcw') +
      button('タイトルに戻る', home, 'subtle');
  }
  $('#story').innerHTML = html;
  if (id === 'pause') drawChart($('#chart'), g);
  decorate();
  $$('[data-action]').forEach((b) => (b.onclick = buttons[+b.dataset.action]));
  $$('[data-key]').forEach(
    (b) =>
      (b.onclick = () => {
        const key = b.dataset.key;
        preferences[key] = !preferences[key];
        b.setAttribute('aria-pressed', String(preferences[key]));
        b.lastElementChild.textContent = preferences[key] ? 'ON' : 'OFF';
        soundUI();
        save();
      }),
  );
  if (!modal.open) modal.showModal();
  if (!touch()) $('#story button')?.focus({ preventScroll: true });
  modal.scrollTop = 0;
}
function notify(text, seconds = 1.8, warning = false) {
  tip = text;
  tipColor = warning;
  tipUntil = g.time + seconds;
}
function onEvent(name, p, n) {
  if (name === 'echo') {
    if (!n) {
      usedEcho = true;
      sound.play('echo');
    }
    return;
  }
  if (name === 'clear') {
    done();
    return;
  }
  if (name === 'respawn') {
    sound.setScene('play');
    actors = new Actors();
    sizeWorld(true);
    notify(g.checkpoint < 0 ? 'スタート地点から再開' : '水晶から再開');
    return;
  }
  if (name === 'crash' || name === 'caught') {
    sound.setScene('caught');
    sound.play('caught');
    actors.burst(p, '#ff8877');
    notify(name === 'caught' ? '鷹に連れ去られた！' : '体力が尽きた', 2.2, true);
    stopInput();
    return;
  }
  sound.play(name);
  if (name === 'moth') {
    actors.burst(p, '#ffe385');
    notify(
      n === 5
        ? '金色の蛾をすべて集めた！'
        : n < NEED
          ? 'あと ' + (NEED - n) + ' 匹で出口が開く'
          : '金色の蛾　' + n + ' / 5',
    );
  }
  if (name === 'wall') {
    actors.burst(p, '#91ecff');
    notify('岩に衝突　−1', 1.1, true);
  }
  if (name === 'open') notify('出口が開いた！　右へ進もう →', 2.5);
  if (name === 'crystal') {
    actors.burst(p, '#8affff');
    notify('水晶を通過　体力全回復');
  }
  if (name === 'warn' || name === 'shelter') tipUntil = 0;
}

let stickID = null,
  pulseID = null,
  baseX = 0,
  baseY = 0,
  joyX = 0,
  joyY = 0;
const knob = $('#stick i'),
  stick = $('#stick');
function releaseStick() {
  stickID = null;
  joyX = joyY = 0;
  knob.style.transform = '';
  stick.style.left = stick.style.top = stick.style.bottom = '';
}
function stopInput() {
  keys.clear();
  pulseID = null;
  releaseStick();
}
function aim(e) {
  if (e.pointerId !== stickID) return;
  const dx = e.clientX - baseX,
    dy = e.clientY - baseY;
  const len = Math.hypot(dx, dy) || 0.01,
    range = stick.offsetWidth * 0.32;
  const v = clamp((len - 3) / (range - 3));
  joyX = (dx * v) / len;
  joyY = (dy * v) / len;
  knob.style.transform = 'translate(' + joyX * range + 'px,' + joyY * range + 'px)';
}
$('#play').addEventListener('pointerdown', (e) => {
  if (screen !== 'play' || g.fall || e.button !== 0) return;
  if (e.target.closest('#pulse') || e.clientX > W * 0.55) {
    if (pulseID !== null) return;
    pulseID = e.pointerId;
    g.echo();
  } else {
    if (stickID !== null) return;
    stickID = e.pointerId;
    const r = stick.getBoundingClientRect();
    baseX = r.left + r.width / 2;
    baseY = r.top + r.height / 2;
    if (!touch() || Math.hypot(e.clientX - baseX, e.clientY - baseY) > r.width * 0.64) {
      baseX = e.clientX;
      baseY = e.clientY;
      stick.style.left = baseX - r.width / 2 + 'px';
      stick.style.top = baseY - r.height / 2 + 'px';
      stick.style.bottom = 'auto';
    }
    aim(e);
  }
  e.currentTarget.setPointerCapture(e.pointerId);
  e.preventDefault();
});
$('#play').addEventListener('pointermove', aim);
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  $('#play').addEventListener(event, (e) => {
    if (e.pointerId === stickID) releaseStick();
    if (e.pointerId === pulseID) pulseID = null;
  });
}
const motion = ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'KeyW', 'KeyA', 'KeyS', 'KeyD'];
window.addEventListener('keydown', (e) => {
  sound.unlock();
  if (modal.open) return;
  if (
    screen === 'title' &&
    ['Enter', 'Space'].includes(e.code) &&
    !e.repeat &&
    !document.activeElement?.closest('button')
  ) {
    e.preventDefault();
    $('#start').click();
    return;
  }
  if (screen !== 'play' || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (!e.repeat) {
      e.preventDefault();
      panel('pause');
    }
    return;
  }
  if (motion.includes(e.code) || e.code === 'Space') {
    e.preventDefault();
    if (e.repeat || g.fall) return;
    touchMode(false);
    keys.add(e.code);
    if (e.code === 'Space') g.echo();
  }
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
function suspend() {
  stopInput();
  if (screen === 'play') panel('pause');
}
window.addEventListener('blur', suspend);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) suspend();
});
function step(dt) {
  const held = (a, b) => Number(keys.has(a) || keys.has(b));
  const dx = joyX + held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft');
  const dy = joyY + held('KeyS', 'ArrowDown') - held('KeyW', 'ArrowUp');
  if (dx || dy) {
    if (!moved) inputSince = g.time;
    moved = true;
  }
  g.step(
    dt,
    dx,
    dy,
    pulseID !== null ||
      keys.has('Space') ||
      (preferences.repeat && (!g.waves.length || g.waves[0].age >= 1.35)),
  );
  sound.setDanger(g.danger / HUNT_TIME);
  cam.x += (targetCamera() - cam.x) * (1 - Math.exp(-dt * 6));
}
const textIfChanged = (element, value) => {
  if (element.textContent !== value) element.textContent = value;
};
function updateHud() {
  const n = g.taken.size,
    red = g.inRed && !g.fall,
    l = g.level;
  textIfChanged($('#count b'), String(n));
  textIfChanged($('time'), timeString(g.time));
  $$('#hearts i').forEach((i, k) => i.classList.toggle('lost', k >= g.hearts));
  const position = ((g.p.x / l.length) * 100).toFixed(2) + '%';
  $('.track span').style.width = position;
  $('.track em').style.left = position;
  $$('.track i').forEach((i, k) => (i.style.backgroundColor = k <= g.checkpoint ? '#8dfbff' : ''));
  $('#zone').hidden = !red;
  if (red) {
    $('#zone').classList.toggle('safe', g.hidden);
    textIfChanged(
      $('#zone div'),
      g.hidden ? '青い輪の中　安全' : '鷹が接近！　青い輪へ　' + (HUNT_TIME - g.danger).toFixed(1) + ' 秒',
    );
    $('#zone span').style.transform = 'scaleX(' + clamp(1 - g.danger / HUNT_TIME) + ')';
  }
  let msg = '',
    warn = false;
  if (g.time < tipUntil) {
    msg = tip;
    warn = tipColor;
  } else if (!red) {
    if (distance(g.p, l.goal) < 182 && n < NEED) {
      msg = '出口は閉じている　← あと ' + (NEED - n) + ' 匹';
      warn = true;
    } else if ((!moved && g.time < 3.2) || (moved && g.time - inputSince < 2.3 && n === 0 && g.time < 3))
      msg = l.subtitle;
    else if (!moved)
      msg = touch() ? '左スティックで移動　右ボタンで超音波' : '矢印キーで移動　スペースで超音波';
    else if (!usedEcho && g.time > 3.2)
      msg = touch() ? '右の超音波ボタンを長押し' : 'スペース長押しで超音波を連射';
    else if (l.zones.some((z) => z.from > g.p.x && z.from - g.p.x < 240)) {
      msg = 'この先は鷹の縄張り　青い輪へ';
      warn = true;
    }
  }
  textIfChanged($('#tip'), msg);
  $('#tip').classList.toggle('warn', warn);
  const charge = Math.round((1 - g.cooldown / ECHO_TIME) * 100) + '%';
  if (lastCharge !== charge) {
    $('#pulse').style.setProperty('--charge', charge);
    lastCharge = charge;
  }
}
function targetCamera() {
  const x = g.p.x - cam.w * 0.355 + g.p.vx * 0.135;
  return clamp(x, 0, Math.max(0, g.level.length - cam.w));
}
function sizeWorld(snap) {
  cam.s = Math.min(H / 600, W / 510);
  cam.w = W / cam.s;
  cam.h = H / cam.s;
  cam.y = 300 - cam.h * 0.5 + (H > W ? Math.min(42, (cam.h - 600) * 0.13) : 0);
  if (snap && g) cam.x = targetCamera();
}
const images = {};
function resize() {
  W = app.clientWidth;
  H = app.clientHeight;
  ratio = clamp(devicePixelRatio, 1, Math.min(2, 2100 / Math.max(W, H)));
  c.canvas.width = Math.round(W * ratio);
  c.canvas.height = Math.round(H * ratio);
  c.setTransform(ratio, 0, 0, ratio, 0, 0);
  const factor = Math.min(1.4, 1550 / Math.max(W, H), devicePixelRatio);
  view.resize(Math.floor(W * factor), Math.floor(H * factor));
  sizeWorld(true);
  releaseStick();
  const name = !g && W <= H ? 'deep.webp' : 'cave.webp';
  if (name !== picture) {
    picture = name;
    if (images[name]?.naturalWidth) view.background(images[name]);
    else {
      const img = (images[name] = new Image());
      img.onload = () => {
        if (picture === name) view.background(img);
      };
      img.src = name;
    }
  }
}
function frame(now) {
  const dt = clamp((now - lastFrame) / 1000, 0, 0.1);
  lastFrame = now;
  if (!g) clock += dt;
  requestAnimationFrame(frame);
  if (document.hidden) return;
  if (g && screen === 'play') {
    for (let left = dt; left > 0 && screen === 'play'; left -= 1 / 120) step(Math.min(1 / 120, left));
    updateHud();
  } else if (now - lastDraw < (g ? 150 : 30)) return;
  lastDraw = now;
  if (g && screen === 'play') clock += dt;
  view.draw(preferences.motion ? clock : 0, g, cam, preferences.assist);
  c.clearRect(0, 0, W, H);
  if (g) actors.paint(c, g, cam, clock, screen === 'play' ? dt : 0, !preferences.motion);
  else titleArt(c, W, H, clock, !preferences.motion);
}
window.addEventListener('resize', resize);
home();
$('#loading').hidden = true;
requestAnimationFrame(frame);
