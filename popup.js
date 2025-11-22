document.getElementById("btn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tab.id, "extract", (res) => {
    if (!res) {
      document.getElementById("output").textContent = "データを取得できませんでした";
      return;
    }
    document.getElementById("output").textContent = JSON.stringify(res, null, 2);
  });
});
