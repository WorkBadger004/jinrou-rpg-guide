(function () {
  const roles = Array.isArray(window.JINROU_ROLES) ? window.JINROU_ROLES : [];
  const items = Array.isArray(window.JINROU_ITEMS) ? window.JINROU_ITEMS : [];

  // モバイルナビ
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mainNav.classList.remove("open"));
    });
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 件数表示
  const countAllRoles = document.getElementById("countAllRoles");
  const countAllItems = document.getElementById("countAllItems");
  if (countAllRoles) countAllRoles.textContent = String(roles.length);
  if (countAllItems) countAllItems.textContent = String(items.length);

  // 役職フィルタ・検索
  let activeFaction = "all";
  let roleQuery = "";
  const roleListEl = document.getElementById("roleList");
  const roleEmptyEl = document.getElementById("roleEmpty");

  function renderRoles() {
    if (!roleListEl || !roleEmptyEl) return;
    const q = roleQuery.trim().toLowerCase();
    const filtered = roles.filter((r) => {
      if (activeFaction !== "all" && r.faction !== activeFaction) return false;
      if (!q) return true;
      const hay = `${r.name} ${r.factionLabel} ${r.slot} ${r.startDisplay} ${r.divination} ${r.description} ${r.win} ${r.details}`.toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      roleListEl.innerHTML = "";
      roleEmptyEl.classList.remove("hidden");
      return;
    }
    roleEmptyEl.classList.add("hidden");
    roleListEl.innerHTML = filtered
      .map(
        (r) => `
      <article class="entry-card faction-${escapeHtml(r.faction)}">
        <div class="entry-head">
          <h3>${escapeHtml(r.name)}</h3>
          <span class="badge badge-${escapeHtml(r.faction)}">${escapeHtml(r.factionLabel)}</span>
        </div>
        <p class="entry-desc">${escapeHtml(r.description)}</p>
        <div class="entry-meta">
          <div><strong>枠：</strong>${escapeHtml(r.slot)}</div>
          <div><strong>開始時表示：</strong>${escapeHtml(r.startDisplay)}</div>
          <div><strong>占い結果：</strong>${escapeHtml(r.divination)}</div>
          <div><strong>勝利条件：</strong>${escapeHtml(r.win)}</div>
        </div>
        ${r.details ? `<p class="entry-note">${escapeHtml(r.details)}</p>` : ""}
      </article>`
      )
      .join("");
  }

  document.querySelectorAll("#roleFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#roleFilters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFaction = btn.getAttribute("data-faction") || "all";
      renderRoles();
    });
  });

  const roleSearchEl = document.getElementById("roleSearch");
  if (roleSearchEl) {
    roleSearchEl.addEventListener("input", () => {
      roleQuery = roleSearchEl.value || "";
      renderRoles();
    });
  }

  // アイテムフィルタ・検索
  let activeCategory = "all";
  let itemQuery = "";
  const itemListEl = document.getElementById("itemList");
  const itemEmptyEl = document.getElementById("itemEmpty");

  function renderItems() {
    if (!itemListEl || !itemEmptyEl) return;
    const q = itemQuery.trim().toLowerCase();
    const filtered = items.filter((it) => {
      if (activeCategory !== "all" && it.category !== activeCategory) return false;
      if (!q) return true;
      const hay = `${it.name} ${it.categoryLabel} ${it.price} ${it.vanilla} ${it.who} ${it.timing} ${it.description} ${it.detail}`.toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      itemListEl.innerHTML = "";
      itemEmptyEl.classList.remove("hidden");
      return;
    }
    itemEmptyEl.classList.add("hidden");
    itemListEl.innerHTML = filtered
      .map(
        (it) => `
      <article class="entry-card cat-${escapeHtml(it.category)}">
        <div class="entry-head">
          <h3>${escapeHtml(it.name)}</h3>
          <span class="badge badge-price">${escapeHtml(it.price)}</span>
        </div>
        <p class="entry-desc">${escapeHtml(it.description)}</p>
        <div class="entry-meta">
          <div><strong>分類：</strong>${escapeHtml(it.categoryLabel)}</div>
          <div><strong>見た目：</strong>${escapeHtml(it.vanilla)}</div>
          <div><strong>使用対象：</strong>${escapeHtml(it.who)}</div>
          <div><strong>使用タイミング：</strong>${escapeHtml(it.timing)}</div>
        </div>
        ${it.detail ? `<p class="entry-note">${escapeHtml(it.detail)}</p>` : ""}
      </article>`
      )
      .join("");
  }

  document.querySelectorAll("#itemFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#itemFilters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-category") || "all";
      renderItems();
    });
  });

  const itemSearchEl = document.getElementById("itemSearch");
  if (itemSearchEl) {
    itemSearchEl.addEventListener("input", () => {
      itemQuery = itemSearchEl.value || "";
      renderItems();
    });
  }

  // パッチノート
  const patchNotes = Array.isArray(window.JINROU_PATCH_NOTES) ? window.JINROU_PATCH_NOTES : [];
  const patchListEl = document.getElementById("patchList");
  function renderPatchNotes() {
    if (!patchListEl) return;
    patchListEl.innerHTML = patchNotes
      .map(
        (p, idx) => `
      <article class="patch-card${idx === 0 ? " is-latest" : ""}">
        <div class="patch-head">
          <span class="patch-ver">${escapeHtml(p.version)}</span>
          <span class="patch-date">${escapeHtml(p.date)}</span>
          <span class="patch-status ${escapeHtml(p.status)}">${escapeHtml(p.statusLabel)}</span>
        </div>
        <h3 class="patch-title">${escapeHtml(p.title)}</h3>
        <ul class="patch-items">
          ${(p.changes || [])
            .map(
              (c) => `
            <li>
              <span class="patch-tag ${escapeHtml(c.kind)}">${escapeHtml(c.label)}</span>
              <span>${escapeHtml(c.text)}</span>
            </li>`
            )
            .join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  // 初期表示
  renderRoles();
  renderItems();
  renderPatchNotes();
})();
