function extractEvents() {
  const items = document.querySelectorAll("li.article-list_vertical-item.separator");
  const results = [];

  items.forEach(item => {
    // タイトルとURL
    const link = item.querySelector("a.article-link.pr_text");
    const title = item.querySelector(".article-list_vertical-item-text p")?.innerText.trim();

    // 開催場所（例：新宿区）
    const place = item.querySelector(".event-area p a")?.innerText.trim();

    // 日付
    const date = item.querySelector(".event-date._date")?.innerText.trim();

    results.push({
      title,
      url: link?.href,
      place,
      date
    });
  });

  return results;
}

// 動的レンダリング対策（MutationObserver）
let ready = false;

const observer = new MutationObserver(() => {
  const items = document.querySelectorAll("li.article-list_vertical-item.separator");
  if (items.length > 0) {
    ready = true;
  }
});
observer.observe(document.body, { childList: true, subtree: true });

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg === "extract") {
    if (!ready) {
      sendResponse({ error: "イベント読み込み前です" });
      return;
    }
    sendResponse(extractEvents());
  }
});
