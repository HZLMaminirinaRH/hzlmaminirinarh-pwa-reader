export function initFavorites({
  storageKey = "pwa_reader_favs_v1",
  favBtn = null,
  listBtn = null,
  dialogEl = null,
  listEl = null,
  closeBtn = null,
  getCurrentItem = () => null,
  onSelectItem = null,
  formatLabel = (it) => String(it.label || it.id || "")
} = {}) {
  const load = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch { return []; }
  };

  let items = load();
  const save = () => { try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch {} };
  const has = (id) => items.some((x) => x.id === id);

  const sync = () => {
    const cur = getCurrentItem();
    const active = Boolean(cur && cur.id && has(cur.id));
    if (favBtn) {
      favBtn.textContent = active ? "★" : "☆";
      favBtn.setAttribute("aria-pressed", String(active));
    }
    if (listBtn) listBtn.textContent = `Favoris (${items.length})`;
  };

  const renderDialog = () => {
    if (!listEl) return;
    listEl.innerHTML = "";
    if (!items.length) {
      const p = document.createElement("p");
      p.textContent = "Aucun favori enregistré.";
      listEl.appendChild(p);
      return;
    }
    for (const it of items) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fav-item-btn";
      btn.textContent = formatLabel(it);
      btn.addEventListener("click", () => {
        if (dialogEl && typeof dialogEl.close === "function") dialogEl.close();
        if (onSelectItem) onSelectItem(it);
      });
      listEl.appendChild(btn);
    }
  };

  const toggle = () => {
    const cur = getCurrentItem();
    if (!cur || !cur.id) return false;
    items = has(cur.id) ? items.filter((x) => x.id !== cur.id) : [cur, ...items];
    save();
    sync();
    return has(cur.id);
  };

  if (favBtn) favBtn.addEventListener("click", toggle);
  if (listBtn && dialogEl) {
    listBtn.addEventListener("click", () => {
      renderDialog();
      if (typeof dialogEl.showModal === "function") dialogEl.showModal();
    });
  }
  if (closeBtn && dialogEl) closeBtn.addEventListener("click", () => dialogEl.close());
  sync();

  return { toggle, has, getAll: () => [...items], syncButton: sync };
}
