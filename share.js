// 詳細ページの「シェア」ボタン。
// スマホなら共有メニューを開き、使えないブラウザではURLをコピーする。
(() => {
  const button = document.getElementById("share");
  const note = document.getElementById("share-note");
  const url = document.querySelector('link[rel="canonical"]').href;

  button.addEventListener("click", async () => {
    const { title, text } = button.dataset;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        if (error.name === "AbortError") return; // 自分でとじただけ
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      note.textContent = "URLをコピーしました";
    } catch {
      note.textContent = url; // コピーもできないときは、URLをそのまま見せる
    }
  });
})();
