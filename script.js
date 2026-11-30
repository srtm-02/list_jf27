const STORAGE_KEY = "jumpfesta_shopping_list_v1";

// ▼ ここに公式サイトを見ながら欲しいグッズを事前登録できます
const INITIAL_ITEMS = [
  {
    id: 1,
    series: "ONE PIECE",
    name: "サンプル：アクリルスタンド（ルフィ）",
    price: 1650,
    qty: 1,
    purchased: false,
    url: "https://www.jumpfesta.com/market/shop/"
  },
  {
    id: 2,
    series: "呪術廻戦",
    name: "サンプル：缶バッジコレクション（上限5個）",
    price: 550,
    qty: 3,
    purchased: false,
    url: "https://www.jumpfesta.com/market/shop/"
  },
  {
    id: 3,
    series: "SAKAMOTO DAYS",
    name: "サンプル：クリアファイルセット",
    price: 880,
    qty: 1,
    purchased: false,
    url: "https://www.jumpfesta.com/market/shop/"
  }
];

let items = loadItems();

function loadItems() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : structuredClone(INITIAL_ITEMS);
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function updateSeriesFilter() {
  const select = document.getElementById("series-filter");
  const current = select.value;
  const seriesList = [...new Set(items.map(item => item.series))];

  select.innerHTML = `<option value="all">すべての作品</option>`;
  seriesList.forEach(series => {
    const opt = document.createElement("option");
    opt.value = series;
    opt.textContent = series;
    select.appendChild(opt);
  });

  if (seriesList.includes(current)) {
    select.value = current;
  }
}

function render() {
  const listEl = document.getElementById("item-list");
  const filterSeries = document.getElementById("series-filter").value;
  const hidePurchased = document.getElementById("hide-purchased").checked;

  updateSeriesFilter();
  listEl.innerHTML = "";

  let totalCount = 0;
  let totalPrice = 0;

  items.forEach(item => {
    // 合計計算（全アイテム対象）
    totalCount += item.qty;
    totalPrice += item.price * item.qty;

    // 表示フィルター
    if (filterSeries !== "all" && item.series !== filterSeries) return;
    if (hidePurchased && item.purchased) return;

    const card = document.createElement("div");
    card.className = `item-card ${item.purchased ? "purchased" : ""}`;

    card.innerHTML = `
      <input type="checkbox" class="item-check" ${item.purchased ? "checked" : ""}>
      <div class="item-info">
        <span class="badge">${escapeHtml(item.series)}</span>
        <div class="item-name">${escapeHtml(item.name)}</div>
        <div class="item-meta">
          <span>単価: ${item.price.toLocaleString()}円</span>
          <div class="qty-control">
            <button type="button" class="minus-btn">−</button>
            <span>${item.qty}個</span>
            <button type="button" class="plus-btn">＋</button>
          </div>
          <span>小計: <strong>${(item.price * item.qty).toLocaleString()}円</strong></span>
          ${item.url ? `<a class="official-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">公式ページ↗</a>` : ""}
        </div>
      </div>
      <button type="button" class="delete-btn" title="削除">削除</button>
    `;

    card.querySelector(".item-check").addEventListener("change", (e) => {
      item.purchased = e.target.checked;
      saveItems();
      render();
    });

    card.querySelector(".minus-btn").addEventListener("click", () => {
      if (item.qty > 1) {
        item.qty--;
        saveItems();
        render();
      }
    });

    card.querySelector(".plus-btn").addEventListener("click", () => {
      item.qty++;
      saveItems();
      render();
    });

    card.querySelector(".delete-btn").addEventListener("click", () => {
      items = items.filter(i => i.id !== item.id);
      saveItems();
      render();
    });

    listEl.appendChild(card);
  });

  document.getElementById("total-count").textContent = totalCount.toLocaleString();
  document.getElementById("total-price").textContent = totalPrice.toLocaleString();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// フォーム追加処理
document.getElementById("add-item-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const newItem = {
    id: Date.now(),
    series: document.getElementById("new-series").value.trim(),
    name: document.getElementById("new-name").value.trim(),
    price: Number(document.getElementById("new-price").value),
    qty: Number(document.getElementById("new-qty").value),
    purchased: false,
    url: document.getElementById("new-url").value.trim()
  };

  items.push(newItem);
  saveItems();
  e.target.reset();
  document.getElementById("new-qty").value = 1;
  render();
});

document.getElementById("series-filter").addEventListener("change", render);
document.getElementById("hide-purchased").addEventListener("change", render);

document.getElementById("reset-btn").addEventListener("click", () => {
  if (confirm("リストを初期状態に戻しますか？追加・変更した内容は消去されます。")) {
    localStorage.removeItem(STORAGE_KEY);
    items = loadItems();
    render();
  }
});

render();

