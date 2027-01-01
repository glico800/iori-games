(() => {
  const apps = window.APPS || [];
  const list = document.getElementById("app-list");
  const claudeBox = document.getElementById("claude-box"); // 「クロードゲームズ」の四角
  const claudeList = document.getElementById("claude-list");
  const input = document.getElementById("search");
  const count = document.getElementById("count");
  const empty = document.getElementById("empty");

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  const link = (href, className) => {
    const a = el("a", className);
    a.href = href;
    return a;
  };

  const cards = apps.map((app) => {
    const li = el("li", "card");
    const detail = `${app.slug}/`; // カードからは、ゲームの詳細ページへ
    const assets = `../iori-${app.slug}/`; // アイコンなどは、ゲームのリポジトリのものを使う

    const thumb = link(detail, "card-thumb");
    thumb.tabIndex = -1; // ゲーム名リンクと重複するのでフォーカス対象外
    thumb.setAttribute("aria-hidden", "true");
    const img = el("img");
    img.src = `${assets}ogp.png`;
    img.alt = "";
    img.loading = "lazy";
    img.width = 1200;
    img.height = 630;
    img.addEventListener("error", () => img.remove());
    thumb.appendChild(img);
    li.appendChild(thumb);

    const body = el("div", "card-body");
    const title = el("h2", "card-title");
    const titleLink = link(detail, "card-title-link");
    titleLink.textContent = app.name;
    title.appendChild(titleLink);
    body.appendChild(title);
    body.appendChild(el("p", "card-desc", app.tagline));

    const actions = el("div", "card-actions");
    const play = link(assets, "play play-small");
    play.target = "_blank"; // ゲームは別タブで開く（もとのページに戻りやすいように）
    play.rel = "noopener";
    play.textContent = "あそぶ";
    play.setAttribute("aria-label", `${app.name}であそぶ`);
    const more = link(detail, "more");
    more.textContent = "くわしく見る";
    more.setAttribute("aria-label", `${app.name}をくわしく見る`);
    actions.append(play, more);
    body.appendChild(actions);
    li.appendChild(body);

    const inBox = app.box === "claude";
    (inBox ? claudeList : list).appendChild(li);
    return { li, inBox, key: app.name.toLowerCase() };
  });

  const filter = () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    let shownInBox = 0;
    cards.forEach(({ li, inBox, key }) => {
      const hit = !q || key.includes(q);
      li.hidden = !hit;
      if (hit) shown++;
      if (hit && inBox) shownInBox++;
    });
    count.textContent = q ? `${shown} / ${cards.length} こ` : `${cards.length} こ`;
    claudeBox.hidden = shownInBox === 0;
    empty.hidden = shown !== 0;
  };

  input.addEventListener("input", filter);
  filter();
})();
