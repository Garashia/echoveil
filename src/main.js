import {
  createElement,
  BookOpen,
  Trees,
  Headphones,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Settings,
  Pause,
  X,
  Radio,
  AudioLines,
  Play,
  ChevronsDown,
  Diamond,
  TriangleAlert,
  RotateCcw,
  Home,
} from 'lucide';
import { Flight, clamp, HUNT_TIME, SNAKE_WARN, SWALLOW_TIME, timeString } from './flight.js';
import { levels, section } from './levels.js';
import { Cavern } from './cavern.js';
import { drawChart, radar } from './chart.js';
import { Sound } from './sound.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const icons = {
  BookOpen,
  Trees,
  Headphones,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Settings,
  Pause,
  X,
  Radio,
  AudioLines,
  Play,
  ChevronsDown,
  Diamond,
  TriangleAlert,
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
}
const app = $('#app'),
  modal = $('#modal'),
  sound = new Sound(),
  view = new Cavern($('#cave'), $('#actors'));
const keys = new Set();
let g = null,
  screen = 'title',
  clock = 0,
  lastFrame = 0,
  lastDraw = 0,
  tip = '',
  tipUntil = 0,
  tipColor = false;
let pressed = null,
  stickID = null,
  brakeID = null,
  joyX = 0,
  joyY = 0,
  ready = true;
const preferences = {
  sound: true,
  scanner: true,
  motion: !matchMedia('(prefers-reduced-motion: reduce)').matches,
};
const forestIndex = levels.findIndex((l) => l.forest);
let best = levels.map(() => null);
try {
  const data = JSON.parse(localStorage.getItem('echoveil-2'));
  if (data?.options)
    for (const key of Object.keys(preferences))
      if (typeof data.options[key] === 'boolean') preferences[key] = data.options[key];
  if (Array.isArray(data?.best))
    best = best.map((_, i) => {
      const d = data.best[i];
      return Number.isFinite(d?.time) && Number.isInteger(d?.moths)
        ? {
            time: d.time,
            moths: clamp(d.moths, 0, 5),
            stars: Number.isInteger(d.stars) ? clamp(d.stars, 0, 3) : 0,
          }
        : null;
    });
} catch {}
function save() {
  try {
    localStorage.setItem('echoveil-2', JSON.stringify({ options: preferences, best }));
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
$('#start').onclick = () => (best.some(Boolean) ? panel('maps') : start(0));
$('#forest').onclick = () => start(forestIndex);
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
  app.classList.add('home');
  app.classList.remove('woods', 'capture');
  screen = 'title';
  sound.setScene('title');
  $('#play').hidden = true;
  $('#title').hidden = false;
  $('#tools').hidden = false;
  $('#settings').hidden = false;
  $('#pause').hidden = true;
  $('#start span').textContent = best.some(Boolean) ? 'エリア選択' : '洞窟を飛ぶ';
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
  tipColor = false;
  ready = true;
  app.classList.remove('home');
  sound.setScene('play');
  sound.play('start');
  g = new Flight(index, onEvent);
  app.classList.toggle('woods', g.level.forest);
  g.memory = g.level.forest ? [] : [{ s: 0, r: 48, time: 0 }];
  g.discovered = new Set();

  $('#title').hidden = true;
  $('#play').hidden = false;
  $('#tools').hidden = false;
  $('#pause').hidden = false;
  $('#settings').hidden = true;
  $('#stage').innerHTML = '<b>AREA ' + num(index) + '</b>' + g.level.name;
  $$('.track i,.track b').forEach((node) => node.remove());
  for (const z of g.level.zones) {
    const segment = document.createElement('b');
    segment.style.left = (100 * z.from) / g.level.length + '%';
    segment.style.width = (100 * (z.to - z.from)) / g.level.length + '%';
    $('.track').append(segment);
  }
  for (const cp of g.level.checkpoints) {
    const n = document.createElement('i');
    n.style.left = (100 * cp.s) / g.level.length + '%';
    $('.track').append(n);
  }
  view.level(g.level);
  updateHud();
  lastFrame = performance.now();
}
function done() {
  const i = g.index,
    old = best[i],
    end = i === levels.length - 1;
  best[i] = {
    stars: Math.max(old?.stars || 0, g.awards.filter(Boolean).length),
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
    (icons[sprite] ? '<i data-ico="' + sprite + '"></i>' : '<i class="' + sprite + 'Badge"></i>') +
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
      '<canvas id="chart" aria-label="超音波で調べた地図"></canvas><div class="legend"><span>➤ 現在地</span><span>● 蛾</span><span>◆ 復帰点</span>' +
      (g.level.forest ? '<span>▨ 鷹</span><span class="bite">▲ ヘビ</span>' : '') +
      '</div><small>静かな飛行　累計負荷 ' +
      g.totalNoise +
      ' / ' +
      g.quietGoal +
      '</small></div><div>' +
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
        '自動で前進。障害物をよけて出口へ',
        touch()
          ? '左スティックで上下左右へ。右の減速を押し続けると速度が半分になります。'
          : '矢印キーか WASD で上下左右へ。Shift を押し続けると速度が半分になります。',
      ) +
      row(
        'Radio',
        '超音波は離した瞬間に1発',
        (touch() ? '右の超音波ボタン' : 'スペースキー') +
          'を短く押すと20 m（負荷＋24）、0.55秒以上で48 m（＋60）。断面図の白い印が自分です。',
      ) +
      row(
        'TriangleAlert',
        '負荷100で体力を1つ失う',
        '3秒間、超音波も使えません。0.8秒鳴かずにいると負荷が下がり始めます。',
      ) +
      row(
        'hawk',
        '鷹が来たら低空へ',
        '森の空き地で高く飛ぶと1.2秒で発見。負荷40超なら即追跡。2.4秒以内に青い帯まで降りるか、空き地を抜けましょう。',
      ) +
      row(
        'snake',
        '波紋はヘビの合図',
        '16 m手前で波紋と威嚇音が出たら、低空では左右へ。超音波で赤い攻撃範囲が見えます。20 m以内の強音で範囲が広がり、最後の8 mは固定です。',
      ) +
      row(
        'moth',
        '金色の蛾で体力＋1、負荷−20',
        '森の蛾は音を当てると飛び立ちます。反響が続く短音2.3秒、強音4.5秒の間に触れて回収。',
      ) +
      row(
        'Diamond',
        '水晶を通過して復帰点を更新',
        '岩にぶつかると体力−1。体力が尽きるか、鷹やヘビに捕まると、蛾を保持して最後の復帰点へ戻ります。',
      ) +
      row(
        'AudioLines',
        '星を3つ集める',
        '蛾の全回収、無傷、静かな飛行で各1つ。静かな飛行には、過負荷や復帰をせず、地図にある累計負荷の目標以内でクリアしましょう。',
      ) +
      button(g ? '戻る' : '閉じる', back, 'primary');
  } else if (id === 'options') {
    html =
      heading('SETTINGS', '設定') +
      setting('sound', 'サウンド', '音楽と効果音を再生') +
      setting('scanner', '断面図', '岩柱や低空の目安、ヘビの間合いを表示') +
      setting('motion', '演出', '光の粒や衝突時の揺れを表示') +
      button('決定', back, 'primary');
  } else if (id === 'maps') {
    html =
      heading('AREA SELECT', 'エリア選択') +
      levels
        .map((l, i) => {
          const open = l.forest || i === 0 || best[i - 1];
          const info = best[i]
            ? '★'.repeat(best[i].stars) +
              '☆'.repeat(3 - best[i].stars) +
              '　蛾 ' +
              best[i].moths +
              '/5　最速 ' +
              timeString(best[i].time)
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
      '<p>ECHOVEIL　/　エコーヴェイル<br>生き物、洞窟、月夜の森をコードで造形し、音楽と効果音を Web Audio で合成しています。タイトル背景は OpenAI の画像生成を使用しました。</p>' +
      '<p>岩肌　Rock Face 03（CC0）<br>Dario Barresi · Rico Cilliers / Poly Haven</p><p>Three.js　·　simplex-noise　·　Alea<br>Lucide　·　Cinzel</p>' +
      '<a href="licenses.txt" target="_blank" rel="noopener">素材・OSS ライセンス</a>　<a href="https://github.com/Garashia/echoveil" target="_blank" rel="noopener">GitHub</a>' +
      button('閉じる', back, 'primary');
  } else if (result) {
    const end = id === 'end',
      all = best.reduce((v, d) => v + (d?.moths || 0), 0);
    html =
      '<div>' +
      heading(
        end && best.every(Boolean) ? 'ALL CLEAR' : 'AREA CLEAR',
        end && best.every(Boolean) ? '夜明けの空へ' : g.level.name + '　踏破',
      ) +
      '<div class="award">' +
      Array.from(
        { length: 5 },
        (_, i) => '<i class="mothBadge ' + (i < g.taken.size ? 'gold' : 'empty') + '"></i>',
      ).join('') +
      '</div>' +
      '<div class="medals">' +
      g.awards
        .map(
          (star, i) =>
            '<span class="' +
            (star ? 'win' : '') +
            '">' +
            (star ? '★' : '☆') +
            ' ' +
            ['全回収', '無傷', '静かな飛行'][i] +
            '</span>',
        )
        .join('') +
      '</div>' +
      stat('累計負荷', g.totalNoise + ' / ' + g.quietGoal) +
      stat('飛行時間', timeString(g.time)) +
      stat('発射 / 過負荷', g.pingCount + ' 回 / ' + g.overloadCount + ' 回') +
      stat('復帰した回数', g.losses + ' 回') +
      (end ? stat('全エリアの最高記録', all + ' / ' + levels.length * 5) : '') +
      (end && all === levels.length * 5 ? '<small>すべての蛾を見つけました！</small>' : '') +
      '</div><div class="resultActions">' +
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
        : button(
            g.index + 1 === forestIndex ? '月影の森へ' : '次のエリアへ',
            () => start(g.index + 1),
            'primary',
          )) +
      button('もう一度飛ぶ', () => start(g.index), 'outline', 'RotateCcw') +
      button('タイトルに戻る', home, 'subtle') +
      '</div>';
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
function onEvent(name, p, extra) {
  if (name === 'startEcho') return;
  if (name === 'clear') {
    done();
    return;
  }
  if (name === 'echo' || (name === 'respawn' && !g.level.forest)) {
    g.memory.push({ s: p.s, time: g.time, r: extra || name === 'respawn' ? 48 : 20 });
    // Retain one footprint per metre and reach even on long sessions.
    if (g.memory.length > 300)
      g.memory = Array.from(new Map(g.memory.map((w) => [Math.round(w.s) + ':' + w.r, w])).values());
  }
  const pan = () => clamp((p.x - section(g.level, p.s).x - g.p.x + section(g.level, g.p.s).x) / 6, -1, 1);
  if (name === 'scan') {
    if (g.overload) return;
    g.discovered.add(p);
    sound.play(g.level.snakes.includes(p) ? 'snakeReturn' : 'mothReturn', pan());
    return;
  }
  sound.play(name === 'echo' && extra ? 'strong' : name, name === 'agitate' || name === 'hiss' ? pan() : 0);
  if (name === 'swallowed') {
    stopInput();
    tip = '';
    tipUntil = 0;
    return;
  }
  if (name === 'agitate' && !g.overload) notify('強音でヘビが反応！', 1.25, true);
  if (name === 'overload' || name === 'wall') {
    view.damage = 1;
    notify(
      name === 'overload' ? '過負荷　体力 −1' : g.level.forest ? '岸に衝突　体力 −1' : '岩に衝突　体力 −1',
      1.4,
      true,
    );
  }
  if (name === 'caught' || name === 'crash') {
    stopInput();
    notify(name === 'caught' ? '鷹に連れ去られた…' : '翼が力尽きた…', 2.1, true);
  }
  if (name === 'respawn') {
    notify(
      g.level.forest
        ? '復帰　短音で水辺を探ろう'
        : g.checkpoint < 0
          ? 'もう一度、闇の中へ'
          : '復帰点から再開',
    );
  }
  if (name === 'moth' || name === 'crystal') {
    const gold = name === 'moth';
    notify(gold ? '金色の蛾　体力回復・負荷軽減' : '復帰点を更新', 1.6);
    if (preferences.motion) view.flare(p, gold ? '#ffdb83' : '#7ceaff');
  }
  if (name === 'shelter') notify('鷹を振り切った', 1.1);
}
const stick = $('#stick'),
  pulse = $('#pulse'),
  brake = $('#brake');
const hold = () => (pressed === null ? 0 : clamp((performance.now() - pressed.time) / 550));
function stopInput() {
  keys.clear();
  joyX = joyY = 0;
  stickID = brakeID = pressed = null;
  $('#stick i').style.transform = '';
  brake.classList.remove('on');
  pulse.classList.remove('on');
}
function press(id) {
  if (screen !== 'play' || pressed || g.fall || g.overload) return;
  ready = false;
  pressed = { id, time: performance.now() };
  pulse.classList.add('on');
}
function release(id, cancel = false) {
  if (pressed?.id !== id) return;
  const strong = hold() >= 1;
  pressed = null;
  pulse.classList.remove('on');
  if (!cancel && screen === 'play') g.echo(strong);
}
function steer(e) {
  if (stickID !== e.pointerId) return;
  const b = stick.getBoundingClientRect(),
    x = e.clientX - b.left - b.width / 2,
    y = e.clientY - b.top - b.height / 2;
  const d = Math.hypot(x, y),
    rad = b.width * 0.33,
    mag = clamp((d / rad - 0.08) / 0.92) / Math.max(1, d);
  joyX = x * mag;
  joyY = -y * mag;
  $('#stick i').style.transform = 'translate(' + joyX * rad + 'px,' + -joyY * rad + 'px)';
}
stick.onpointermove = steer;
for (const el of [stick, pulse, brake]) {
  el.oncontextmenu = (e) => e.preventDefault();
  el.onpointerdown = (e) => {
    if (screen !== 'play' || e.button !== 0 || g.fall) return;
    e.preventDefault();
    sound.unlock();
    el.setPointerCapture(e.pointerId);
    if (el === pulse) press(e.pointerId);
    if (el === stick && stickID === null) {
      ready = false;
      stickID = e.pointerId;
      steer(e);
    }
    if (el === brake && brakeID === null) {
      ready = false;
      brakeID = e.pointerId;
      brake.classList.add('on');
    }
  };
  el.onlostpointercapture =
    el.onpointercancel =
    el.onpointerup =
      (e) => {
        if (e.pointerId === stickID) {
          stickID = null;
          joyX = joyY = 0;
          $('#stick i').style.transform = '';
        }
        if (e.pointerId === brakeID) {
          brakeID = null;
          brake.classList.remove('on');
        }
        release(e.pointerId, e.type !== 'pointerup');
      };
}
const moves = [
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ShiftLeft',
  'ShiftRight',
];
window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (!e.repeat) sound.unlock();
  if (modal.open) return;
  if (screen === 'title' && e.code === 'Enter' && !e.target.closest('button')) {
    e.preventDefault();
    if (!e.repeat) $('#start').click();
    return;
  }
  if (screen !== 'play') return;
  if (e.code === 'Escape' || e.code === 'KeyP') {
    e.preventDefault();
    if (!e.repeat) panel('pause');
    return;
  }
  if (e.code === 'Space' || moves.includes(e.code)) {
    e.preventDefault();
    if (e.repeat || g.fall) return;
    if (!navigator.maxTouchPoints) touchMode(false);
    if (e.code === 'Space') press('key');
    else {
      ready = false;
      keys.add(e.code);
    }
  }
});
window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
  if (e.code === 'Space') release('key');
});
function interrupt() {
  stopInput();
  if (screen === 'play') panel('pause');
}
window.addEventListener('blur', interrupt);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) interrupt();
});
function resize() {
  if (!g) view.resolution = 1;
  view.resize(app.clientWidth, app.clientHeight);
  lastDraw = -1000;
}
window.addEventListener('resize', resize);
const scanner = $('#scanner').getContext('2d');
const write = (sel, text) => {
  const el = $(sel);
  if (el.textContent !== String(text)) el.textContent = text;
};
function forestHud(zone) {
  const { level, p, inRed, low, danger, nextSnake: snake } = g;
  const coming = level.zones.find((z) => z.from > p.s && z.from - p.s < 26);
  const dist = snake ? snake.s - p.s : Infinity;
  const seen = snake && g.scanned(snake);
  const close = !!g.warning && g.warning.snake === snake;
  const angry = seen && g.agitated(snake);
  const offset = seen || close ? snake.x - section(level, snake.s).x : 0;
  const aligned = seen && Math.abs(p.x - section(level, p.s).x - offset) < g.strikeRange(snake) + 0.1;
  const side = offset > 1 ? '右' : offset < -1 ? '左' : '中央';
  const hazard = seen || close ? '　' + side + 'にヘビ' : '';
  const steer = offset > 1 ? '← 左へ' : offset < -1 ? '右へ →' : '左右へ';
  const moth = level.moths.find((m, i) => m.s >= p.s && !g.taken.has(i) && g.scanned(m));
  const last = g.waves[0];
  const range = last?.strong ? 48 : 20;
  const arriving = last && last.age < range / 52;
  let title = '',
    hint = '',
    tone = '',
    target = null;
  if (ready) {
    title = '鷹をかわして、水面を探る';
    hint = '低空へ潜り、超音波でヘビと蛾を探そう';
  } else if (danger) {
    title = '鷹が急降下　↓ 低空へ';
    hint = '捕獲まで ' + (HUNT_TIME - danger).toFixed(1) + ' 秒' + hazard;
    tone = 'danger';
  } else if (inRed && !low) {
    title = '鷹の視界　↓ 低空へ';
    hint = '発見まで ' + g.detection.toFixed(1) + ' 秒' + (hazard || '　負荷40超で即発見');
  } else if (seen) {
    target = snake;
    title = (angry ? '威嚇中のヘビ' : 'ヘビ') + '　' + side + ' ' + Math.ceil(dist) + ' m';
    hint = aligned
      ? inRed
        ? '低空のまま ' + steer
        : '上昇 または ' + steer
      : inRed
        ? '低空のまま通過'
        : '赤い範囲を避けよう';
    if (angry) hint = '攻撃範囲拡大　' + (aligned ? steer : 'そのまま通過');
    tone = angry || (low && aligned) ? 'danger' : 'snake';
  } else if (close) {
    title = side + 'に波紋　ヘビに注意';
    hint = inRed ? '低空のまま' + side + 'を避ける' : low ? '上昇 または ' + steer : '高度を保って通過';
    tone = low ? 'danger' : 'snake';
  } else if (moth) {
    target = moth;
    title = '金色の蛾　' + Math.ceil(moth.s - p.s) + ' m';
    hint = '光が消える前に捕まえよう';
  } else if (g.overload) {
    title = '反響を失った';
    hint = '低空ではヘビに注意';
  } else if (arriving) {
    title = '探知中　' + Math.round(last.age * 52) + ' m';
    hint = low ? '低空飛行' : '上空飛行';
    tone = 'safe';
  } else if (coming && !low) {
    title = '鷹の縄張りまで ' + Math.ceil(coming.from - p.s) + ' m';
    hint = '↓ 青い帯まで降りてから鳴こう';
  } else if (last && last.age < range / 52 + 0.84) {
    title = (last.strong ? '強音' : '短音') + '　' + range + ' mまで探知';
    hint = low ? '低空飛行' : '上空飛行';
    tone = 'safe';
  } else if (!g.pingCount || (g.p.s < 42 && g.time < 6)) {
    title = low ? '低空飛行　鷹の死角' : '森の水辺に注意';
    hint = touch() ? '超音波をタップして近くを探る' : 'スペースを短く押して近くを探る';
    tone = 'safe';
  } else if (inRed) {
    title = '低空飛行　鷹の死角';
    hint = '近くは短音、遠くは強音';
    tone = 'safe';
  }
  zone.hidden = !title;
  zone.className = tone;
  zone.classList.toggle('approach', close);
  zone.classList.toggle('tracking', !!target && !close);
  if (close) {
    // This strip follows distance, so braking visibly buys more time.
    zone.style.setProperty('--approach', clamp(dist / SNAKE_WARN) * 100 + '%');
  } else if (target) {
    zone.style.setProperty('--return', g.remainingEcho(target) * 100 + '%');
  }
  write('#zone div', title);
  write('#zone span', hint);
}

function updateHud() {
  const { noise: n, danger, inRed, hidden, level, p, fall } = g;
  app.classList.toggle('capture', fall?.kind === 'swallowed');
  if (fall?.kind === 'swallowed') {
    if (fall.t >= 0.48 && !fall.lunged) {
      sound.play('lunge');
      fall.lunged = true;
    }
    if (fall.t >= 1.54 && !fall.closed) {
      sound.play('gulp');
      fall.closed = true;
    }
    $('#zone').hidden = true;
    $('#tip').classList.remove('warning');
    write('#tip', fall.t < 1.6 ? '' : fall.t < SWALLOW_TIME - 0.28 ? 'ヘビに丸呑みされた…' : '');
    sound.setDanger(0);
    return;
  }
  const q = hold(),
    cost = q >= 1 ? 60 : 24,
    forecast = n + cost,
    hot = forecast >= 100;
  const meter = $('#meter'),
    gauge = $('#gauge');
  write('time', timeString(g.time));
  write('#count b', g.taken.size);
  $$('#hearts i').forEach((heart, i) => heart.classList.toggle('off', i >= g.hearts));
  $('.track span').style.width = (100 * p.s) / level.length + '%';
  $('.track em').style.left = (100 * p.s) / level.length + '%';
  write('#meter header span', Math.ceil(n));
  $('#gauge i').style.width = n + '%';
  $('#gauge b').style.left = n + '%';
  $('#gauge b').style.width = Math.min(cost, 100 - n) + '%';
  gauge.classList.toggle('alert', hot || (inRed && !hidden && forecast > 40));
  meter.classList.toggle('over', !!g.overload);
  meter.classList.toggle('warn', !!danger || n > 75);
  const hints = g.overload
    ? '発射不能　' + g.overload.toFixed(1) + ' 秒'
    : g.cooldown
      ? '反響を受信中'
      : hot
        ? '次の発射で過負荷　−1 ♥'
        : q >= 1
          ? '強音　48 m　＋60'
          : pressed
            ? '短音　20 m　＋24'
            : '短押し ＋24　長押し ＋60';
  write('#meter footer', hints);
  pulse.style.setProperty('--arc', q * 360 + 'deg');
  pulse.classList.toggle('charged', q >= 1);
  pulse.classList.toggle('locked', !!g.overload);
  $('#scanner').hidden = !preferences.scanner;
  if (preferences.scanner) radar(scanner, g);
  const zone = $('#zone');
  zone.hidden = !level.forest || !!fall;
  if (!zone.hidden) forestHud(zone);
  let text = ready
    ? touch()
      ? '左スティックで飛行開始'
      : '方向キーで飛行開始　·　スペースで超音波'
    : g.time < tipUntil
      ? tip
      : '';
  if (!level.forest && !ready && !text && g.time > 2.35 && g.time < 5 && !g.pingCount)
    text = touch() ? '超音波を押して離す' : 'スペースを押して離す';
  if (!level.forest && !ready && !text && !g.fall && g.time > 5 && g.time < 8 && !g.pingCount)
    text = '長押しで48 m　負荷100で体力 −1';
  if (ready && level.forest)
    text = touch() ? '左スティックで飛行開始' : '方向キーで飛行開始　·　スペースで超音波';
  app.classList.toggle('ready', ready);
  if (pressed && !danger)
    text = hot
      ? '離すと過負荷！　回復を待とう'
      : q >= 1
        ? level.forest
          ? '強音　近くのヘビに注意'
          : '強音　48 m　離して発射'
        : '短音　20 m　長押しで強音';
  $('#tip').classList.toggle('warning', pressed ? hot : tipColor && !ready && g.time < tipUntil);
  write('#tip', text);
  sound.setDanger(danger / HUNT_TIME);
}
const key = (a, b) => +(keys.has(a) || keys.has(b));
function loop(now) {
  requestAnimationFrame(loop);
  if (document.hidden) return;
  const dt = clamp((now - lastFrame) * 0.001, 0, 0.1);
  lastFrame = now;
  if (screen !== 'play' && now - lastDraw < (g ? 1000 : 32)) return;
  lastDraw = now;
  if (screen === 'play') {
    if (!ready) view.adjust(dt);
    g.braking = brakeID !== null || !!key('ShiftLeft', 'ShiftRight');
    if (ready) {
      if (g.waves[0]) {
        g.waves[0].age = Math.min(0.92, g.waves[0].age + dt);
        g.memory[0].time = -g.waves[0].age;
      }
    } else
      g.step(
        dt,
        joyX + key('ArrowRight', 'KeyD') - key('ArrowLeft', 'KeyA'),
        joyY + key('ArrowUp', 'KeyW') - key('ArrowDown', 'KeyS'),
        g.braking,
      );
    updateHud();
  }
  if (!g || screen === 'play') clock += dt;
  view.draw(clock, g, dt, !preferences.motion);
}
home();
if (new URLSearchParams(location.search).get('stage') === 'forest') start(forestIndex);
$('#loading').hidden = true;
requestAnimationFrame(loop);
