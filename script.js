// スムーススクロール（同一ページ内の #anchor ）
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute("href");
  const el = document.querySelector(id);
  if (el) {
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", id);
  }
});

// 「詳細」ボタンで data/ 配下のページへ遷移
document.querySelectorAll(".detail[data-detail]").forEach(btn => {
  btn.addEventListener("click", () => {
    const url = btn.getAttribute("data-detail");
    if (url) location.href = url;
  });
});

// 将来：外部HTMLをモーダルで読み込みたい場合の雛形（今は未使用）
// async function openDetailModal(url) {
//   const html = await fetch(url).then(r => r.text());
//   // ここでモーダル生成＆挿入
// }
