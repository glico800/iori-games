# いおりゲームズ

いおりが作ったゲームのまとめサイト。

https://glico800.github.io/iori-games/

ゲーム本体は、1本ずつ `iori-` で始まるリポジトリにあります。作りは [ぐりこヤタヌプリ](https://github.com/glico800/yatanuppli) がベースで、ゲームごとの詳細ページを足しています。

## ゲームの追加

1. `iori-xxx` リポジトリにゲームを置いて、GitHub Pages で公開する（`icon.png` 512×512 と `ogp.png` 1200×630 も一緒に置く）。新しいゲームの `index.html` にも `<meta name="robots" content="noindex">` を入れる（検索に出にくくするため）
2. `images/xxx/` に、スクリーンショットを `1.jpg`〜`4.jpg`（780×1440）で置く
3. `apps.js` の `window.APPS` に1件追加する（`slug` は `xxx`）。パソコン向けなら `pc: true`、クロードが考えたゲームなら `box: "claude"` も付ける（まとめページの「クロードゲームズ」の四角に入る）
4. `node build.js` を実行する（詳細ページと「ほかのゲーム」がまとめて更新される）
5. commit して push する

## ローカルで確認

アイコンとシェア画像はゲームのリポジトリのものを使うので、全部のリポジトリを同じフォルダに並べて、その親フォルダで配信する。

```bash
python3 -m http.server 8000
# http://localhost:8000/iori-games/
```

## ファイル

| ファイル | 役割 |
| --- | --- |
| `index.html` | まとめページ |
| `apps.js` | 掲載ゲームの一覧 |
| `main.js` | カードの生成と、名前での絞り込み |
| `style.css` | まとめページと詳細ページの見た目 |
| `build.js` | `apps.js` から詳細ページを作る（Node.js） |
| `share.js` | 詳細ページの「シェア」ボタン |
| `xxx/index.html` | 詳細ページ（`build.js` が作るので、直接は編集しない） |
| `images/` | スクリーンショット |
