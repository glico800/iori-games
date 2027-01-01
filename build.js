// apps.js をもとに、ゲームごとの詳細ページ（＜slug＞/index.html）を作るスクリプト。
// SNSのシェア用カード（OGP）は JavaScript で書きかえても読まれないので、HTMLファイルとして書き出しておく。
// 使い方： node build.js （ライブラリは不要）
const fs = require("fs");
const path = require("path");

const OWNER = "https://glico800.github.io";
const SITE = `${OWNER}/iori-games/`;

global.window = {};
require("./apps.js");
const apps = window.APPS;

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const gameUrl = (app) => `${OWNER}/iori-${app.slug}/`;

// 「ほかのゲーム」の1件ぶん
const otherItem = (app) => `
        <li>
          <a class="other" href="../${app.slug}/">
            <img class="icon" src="${gameUrl(app)}icon.png" alt="" width="72" height="72" loading="lazy">
            <span><strong>${esc(app.name)}</strong>${esc(app.tagline)}</span>
          </a>
        </li>`;

const shot = (app, n) =>
  `<li><img src="../images/${app.slug}/${n}.jpg" alt="「${esc(app.name)}」の画面 ${n}" width="780" height="1440"${n > 2 ? ' loading="lazy"' : ""}></li>`;

const page = (app) => {
  const url = `${SITE}${app.slug}/`;
  const others = apps.filter((a) => a !== app);
  const description = app.description.replace(/ /g, "");
  return `<!DOCTYPE html>
<!-- このファイルは build.js が作ったもの。直すときは apps.js か build.js を編集してください -->
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>${esc(app.name)} | いおりゲームズ</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">

  <!-- SNSでシェアしたときのカード -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="いおりゲームズ">
  <meta property="og:title" content="${esc(app.name)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${gameUrl(app)}ogp.png">
  <meta property="og:locale" content="ja_JP">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="icon" href="${gameUrl(app)}icon.png">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mochiy+Pop+One&amp;display=swap">
  <link rel="stylesheet" href="../style.css">
</head>
<body>
  <nav class="site-nav"><a href="../">いおりゲームズ</a></nav>

  <main class="detail">
    <header class="app-head">
      <img class="icon" src="${gameUrl(app)}icon.png" alt="" width="128" height="128">
      <div>
        <h1>${esc(app.name)}</h1>
        <p class="tagline">${esc(app.tagline)}</p>
      </div>
      <div class="actions">
        <a class="play" href="${gameUrl(app)}" target="_blank" rel="noopener">あそぶ</a>
        <button id="share" class="share" type="button" data-title="${esc(app.name)}" data-text="${esc(app.tagline)}">シェア</button>
      </div>
      <p id="share-note" class="share-note" aria-live="polite"></p>
    </header>

    <ul class="shots" tabindex="0" aria-label="ゲームの画面">
      ${[1, 2, 3, 4].map((n) => shot(app, n)).join("\n      ")}
    </ul>

    <section>
      <h2>どんなゲーム？</h2>
      <p>${esc(app.description)}</p>
    </section>

    <section>
      <h2>あそびかた</h2>
      <ul class="howto">
        ${app.howto.map((h) => `<li>${esc(h)}</li>`).join("\n        ")}
      </ul>
    </section>

    <section>
      <h2>じょうほう</h2>
      <dl class="info">
        <div><dt>おと</dt><dd>${app.sound ? "あり（ゲームの中で消せます）" : "なし"}</dd></div>
        <div><dt>あそべるもの</dt><dd>${app.pc ? "パソコンのブラウザ（マウスとキーボード）" : "スマホ・タブレット・パソコンのブラウザ"}</dd></div>
        ${app.by ? `<div><dt>つくった人</dt><dd>${esc(app.by)}</dd></div>\n        ` : ""}<div><dt>公開日</dt><dd>${app.date.replace(/-0?/g, "/")}</dd></div>
      </dl>
    </section>

    <section>
      <h2>ほかのゲーム</h2>
      <ul class="others">${others.map(otherItem).join("")}
      </ul>
      <p class="all"><a href="../">ぜんぶのゲームを見る</a></p>
    </section>
  </main>

  <script src="../share.js"></script>
</body>
</html>
`;
};

for (const app of apps) {
  fs.mkdirSync(app.slug, { recursive: true });
  fs.writeFileSync(path.join(app.slug, "index.html"), page(app));
  console.log(`${app.slug}/index.html`);
}
