# ECHOVEIL　エコーヴェイル

**[ブラウザで遊ぶ](https://garashia.github.io/echoveil/)**

闇の中で超音波を放つと、岩肌が一瞬だけ青く浮かぶ。小さなコウモリを操って、夜明けの断崖を目指す短編探索ゲームです。

## 遊び方

1. 超音波を飛ばして上と下の岩壁を探り、右へ進みます。音の輪は発射位置から広がり、反響は数秒で消えます。
2. 各エリアで金色の蛾を5匹中3匹以上集めると、右端の出口が開きます。全3エリアで15匹の回収にも挑戦できます。
3. 岩に当たると体力を1つ失い、蛾で1つ回復します。新しい水晶の位置まで進むと体力が全回復し、再開地点が更新されます。
4. 赤い空は鷹の縄張りです。連続で2.7秒間姿をさらすと連れ去られます。青い輪に入るか縄張りを抜けると追跡がリセットされます。
5. 体力が尽きたときや鷹に捕まったときは、直前の水晶から自動で再開します。最初の水晶まではスタート地点に戻ります。回収済みの蛾と、それまでに調べた地図は残ります。

| 操作 | キーボード | タッチ |
| --- | --- | --- |
| 飛行 | 矢印キー、WASD | 左のスティック、または画面左側をドラッグ |
| 超音波 | スペース | 右の超音波ボタン |
| 一時停止と地図 | Esc、P で一時停止 | 右上の一時停止ボタン |

超音波は長押しで連射できます。ポーズ画面では超音波で調べた範囲、現在地、未回収の蛾、水晶、出口を確認できます。設定で自動ソナー、地形ガイド、サウンド、背景アニメーションを切り替えられます。

| エリア | 地形 | 鷹の縄張り |
| --- | --- | --- |
| 01　雫の洞窟 | 広い入口と上下に分かれる通路 | なし |
| 02　風切りの峡谷 | 青い輪を渡って進む谷と岩棚 | 1区間 |
| 03　夜明けの断崖 | 狭い回廊と高低差のある分岐 | 2区間 |

## 実装と保存

- Three.js の正投影カメラとシェーダーで、発射位置ごとに反響の到達、減衰、残光を描画します。地形と当たり判定には同じマップを使用します。WebGL 2 が使えない環境向けに Canvas 2D の簡易描画も用意しています。
- ドット絵はコードから生成し、音楽と効果音は Web Audio で合成します。タイトル背景と洞窟の遠景には、OpenAI の画像生成で作成した縦・横の背景を使用しています。
- 設定、各エリアの最多回収数と最短タイムは、ブラウザの localStorage に保存します。保存領域が使えない場合もプレイできます。プレイ途中の状態はリロード時にリセットされます。
- 配布ファイルはすべて同一サイトから読み込みます。外部 CDN、解析タグ、アカウント登録、マイクは使用しません。

## 開発

Node.js 22 以降と npm を使用します。

```sh
npm ci
npm test
npm run build
python3 -m http.server 8000 --directory docs
```

[ローカルで開く](http://localhost:8000/)　·　配信元は `main` ブランチの `/docs` です。

| 場所 | 内容 |
| --- | --- |
| [src/levels.js](src/levels.js) | マップの座標、地形の補間、衝突判定 |
| [src/flight.js](src/flight.js) | 飛行、反響、追跡、回復、クリア条件 |
| [src/cavern.js](src/cavern.js) | 岩肌の生成、Three.js、反響シェーダー、簡易描画 |
| [src/sprites.js](src/sprites.js)・[src/art.js](src/art.js) | キャラクター、ロゴ、パーティクル |
| [src/chart.js](src/chart.js) | 反響から復元する地図 |
| [src/sound.js](src/sound.js) | オリジナル楽曲、環境音、効果音 |
| [src/main.js](src/main.js) | 入力、画面遷移、設定、記録 |
| [test/flight.test.js](test/flight.test.js) | 全面踏破、衝突、回復、鷹による捕獲と復帰の自動テスト |

`docs/index.html`、`docs/style.css`、`docs/bat.svg`、背景2点は静的ファイルです。ビルドすると `docs/game.js`、`docs/dot.woff2`、`docs/licenses.txt` を更新します。

## 利用素材とライセンス

[第三者の著作権表示・ライセンス全文](docs/licenses.txt) は配布物に同梱し、ゲーム内の「クレジット」からも参照できます。

| ライブラリ・書体 | 用途 | ライセンス |
| --- | --- | --- |
| [Three.js](https://github.com/mrdoob/three.js) | 描画 | MIT |
| [simplex-noise](https://github.com/jwagner/simplex-noise.js) | 岩肌の模様 | MIT |
| [Alea](https://www.npmjs.com/package/alea) | 再現可能な乱数列 | MIT |
| [Lucide](https://lucide.dev/) / [Feather](https://github.com/feathericons/feather) | 操作アイコン | ISC / MIT |
| [DotGothic16](https://github.com/fontworks-fonts/DotGothic16) | 日本語表示。Fontsource 収録の WOFF2 をそのまま使用 | SIL OFL 1.1 |

ビルドには [esbuild](https://github.com/evanw/esbuild)（MIT）を使用しています。独自のゲームコード、音楽、グラフィックについては、このリポジトリで別途の再利用ライセンスを設定していません。
