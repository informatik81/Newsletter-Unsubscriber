(function () {
  const STORAGE_KEY = "objectionKiller.customObjections.v1";
  const THEME_KEY = "objectionKiller.theme.v1";
  const state = {
    activeCategory: "all",
    query: "",
    trainQueue: [],
    trainIndex: 0,
  };

  const CATEGORY_ICONS = {
    msp: "monitor",
    rgpd: "shieldCheck",
    cyber: "shieldAlert",
    cloud: "cloud",
    backup: "database",
    general: "chat",
    m365: "mail",
    choix: "scales",
    migration: "refresh",
    cout: "coin",
    adoption: "users",
    integration: "link",
  };

  function categoryIcon(id) {
    return CATEGORY_ICONS[id] || "folder";
  }

  function loadCustom() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveCustom(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getAllCategories() {
    return OBJECTIONS_DB;
  }

  function getMergedItems(categoryId) {
    const custom = loadCustom();
    return (custom[categoryId] || []).map((item) => ({ ...item, custom: true }));
  }

  function getCategoryItems(cat) {
    return [...cat.items, ...getMergedItems(cat.id)];
  }

  function matchesQuery(item, query) {
    if (!query) return true;
    const q = query.toLowerCase();
    const haystack = [
      item.objection,
      item.contexte || "",
      (item.reponses || []).join(" "),
      item.technique || "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  }

  function renderFilters() {
    const container = document.getElementById("categoryFilters");
    container.innerHTML = "";
    const allBtn = document.createElement("button");
    allBtn.className = "filter-chip" + (state.activeCategory === "all" ? " active" : "");
    allBtn.textContent = "Toutes";
    allBtn.dataset.category = "all";
    container.appendChild(allBtn);

    getAllCategories().forEach((cat) => {
      const btn = document.createElement("button");
      btn.className = "filter-chip" + (state.activeCategory === cat.id ? " active" : "");
      btn.innerHTML = `${icon(categoryIcon(cat.id))}<span>${escapeHtml(cat.label)}</span>`;
      btn.dataset.category = cat.id;
      container.appendChild(btn);
    });

    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      render();
    });
  }

  function populateCategorySelect() {
    const select = document.getElementById("newCategory");
    select.innerHTML = "";
    getAllCategories().forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = cat.label;
      select.appendChild(opt);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function renderObjectionCard(item, cat) {
    const card = document.createElement("div");
    card.className = "objection-card";
    card.dataset.id = item.id;

    const reponsesHtml = (item.reponses || [])
      .map(
        (r, i) =>
          `<li class="reponse-item"><span class="num">${i + 1}</span><span>${escapeHtml(r)}</span></li>`
      )
      .join("");

    card.innerHTML = `
      <div class="objection-header">
        <p class="objection-title">${escapeHtml(item.objection)}${item.custom ? '<span class="custom-badge">PERSO</span>' : ""}</p>
        <span class="objection-toggle">${icon("chevronDown")}</span>
      </div>
      <div class="objection-body">
        ${item.contexte ? `<div class="objection-context">${escapeHtml(item.contexte)}</div>` : ""}
        <ul class="reponses-list">${reponsesHtml}</ul>
        ${item.technique ? `<span class="technique-tag">${escapeHtml(item.technique)}</span>` : ""}
        <div class="card-actions">
          <button class="icon-btn copy-btn" type="button">${icon("copy")}<span class="copy-label">Copier les réponses</span></button>
          ${item.custom ? `<button class="icon-btn danger delete-btn" type="button">${icon("trash")}<span>Supprimer</span></button>` : ""}
        </div>
      </div>
    `;

    card.querySelector(".objection-header").addEventListener("click", () => {
      card.classList.toggle("open");
    });

    card.querySelector(".copy-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const btn = e.currentTarget;
      const text = (item.reponses || []).map((r, i) => `${i + 1}. ${r}`).join("\n");
      navigator.clipboard.writeText(text).then(() => {
        const label = btn.querySelector(".copy-label");
        const original = label.textContent;
        btn.querySelector(".icon").outerHTML = icon("check");
        label.textContent = "Copié";
        setTimeout(() => {
          btn.querySelector(".icon").outerHTML = icon("copy");
          label.textContent = original;
        }, 1500);
      });
    });

    const deleteBtn = card.querySelector(".delete-btn");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const custom = loadCustom();
        custom[cat.id] = (custom[cat.id] || []).filter((i) => i.id !== item.id);
        saveCustom(custom);
        render();
      });
    }

    return card;
  }

  function render() {
    renderFilters();
    const list = document.getElementById("objectionsList");
    list.innerHTML = "";

    const categories = getAllCategories().filter(
      (cat) => state.activeCategory === "all" || state.activeCategory === cat.id
    );

    let totalShown = 0;
    let totalAll = 0;

    categories.forEach((cat) => {
      const items = getCategoryItems(cat);
      totalAll += items.length;
      const filtered = items.filter((item) => matchesQuery(item, state.query));
      if (filtered.length === 0) return;
      totalShown += filtered.length;

      const heading = document.createElement("div");
      heading.className = "category-heading";
      heading.style.color = cat.color;
      heading.innerHTML = `<span class="cat-icon-wrap">${icon(categoryIcon(cat.id))}</span><span>${escapeHtml(cat.label)}</span>`;
      list.appendChild(heading);

      filtered.forEach((item) => list.appendChild(renderObjectionCard(item, cat)));
    });

    if (totalShown === 0) {
      list.innerHTML = `<div class="empty-state">Aucune objection ne correspond à votre recherche.</div>`;
    }

    document.getElementById("stats").textContent = `${totalShown} objection${totalShown > 1 ? "s" : ""} affichée${totalShown > 1 ? "s" : ""} sur ${totalAll} au total`;
  }

  function setupSearch() {
    const input = document.getElementById("searchInput");
    input.addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      render();
    });
  }

  function setupAddForm() {
    populateCategorySelect();
    const form = document.getElementById("addForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const categoryId = document.getElementById("newCategory").value;
      const objection = document.getElementById("newObjection").value.trim();
      const contexte = document.getElementById("newContext").value.trim();
      const reponses = document
        .getElementById("newReponses")
        .value.split("\n")
        .map((r) => r.trim())
        .filter(Boolean);

      if (!objection || reponses.length === 0) return;

      const custom = loadCustom();
      if (!custom[categoryId]) custom[categoryId] = [];
      custom[categoryId].push({
        id: "custom-" + Date.now(),
        objection,
        contexte,
        reponses,
        technique: "Objection personnalisée",
      });
      saveCustom(custom);
      form.reset();
      render();
    });
  }

  function getAllItemsForTraining() {
    const all = [];
    getAllCategories().forEach((cat) => {
      getCategoryItems(cat).forEach((item) => all.push({ ...item, categoryId: cat.id, categoryLabel: cat.label }));
    });
    return all;
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function openTrainModal() {
    state.trainQueue = shuffle(getAllItemsForTraining());
    state.trainIndex = 0;
    document.getElementById("trainModal").classList.remove("hidden");
    showTrainCard();
  }

  function closeTrainModal() {
    document.getElementById("trainModal").classList.add("hidden");
  }

  function showTrainCard() {
    const item = state.trainQueue[state.trainIndex];
    if (!item) return;
    document.getElementById("trainProgress").textContent = `${state.trainIndex + 1} / ${state.trainQueue.length}`;
    document.getElementById("trainCategory").innerHTML = `${icon(categoryIcon(item.categoryId))}<span>${escapeHtml(item.categoryLabel)}</span>`;
    document.getElementById("trainObjection").textContent = `« ${item.objection} »`;
    document.getElementById("trainContext").textContent = item.contexte || "";
    document.getElementById("trainReponses").innerHTML = (item.reponses || [])
      .map((r) => `<li>${escapeHtml(r)}</li>`)
      .join("");
    document.getElementById("trainTechnique").innerHTML = item.technique
      ? `<span class="technique-tag">${escapeHtml(item.technique)}</span>`
      : "";
    document.getElementById("trainAnswerBlock").classList.add("hidden");
    document.getElementById("revealBtn").classList.remove("hidden");
    document.getElementById("nextBtn").classList.add("hidden");
  }

  function setupTrainMode() {
    document.getElementById("trainBtn").addEventListener("click", openTrainModal);
    document.getElementById("closeTrainBtn").addEventListener("click", closeTrainModal);
    document.getElementById("revealBtn").addEventListener("click", () => {
      document.getElementById("trainAnswerBlock").classList.remove("hidden");
      document.getElementById("revealBtn").classList.add("hidden");
      document.getElementById("nextBtn").classList.remove("hidden");
    });
    document.getElementById("nextBtn").addEventListener("click", () => {
      state.trainIndex = (state.trainIndex + 1) % state.trainQueue.length;
      showTrainCard();
    });
    document.getElementById("trainModal").addEventListener("click", (e) => {
      if (e.target.id === "trainModal") closeTrainModal();
    });
  }

  function setupViewTabs() {
    const tabs = document.querySelectorAll(".view-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const view = tab.dataset.view;
        document.getElementById("view-objections").classList.toggle("hidden", view !== "objections");
        document.getElementById("view-products").classList.toggle("hidden", view !== "products");
      });
    });
  }

  function confidenceBadge(confiance) {
    if (confiance === "verifier") return '<span class="confidence-badge verifier">à vérifier</span>';
    if (confiance === "aCompleter") return '<span class="confidence-badge acompleter">à compléter</span>';
    return "";
  }

  function renderProductCard(product) {
    const card = document.createElement("div");
    card.className = "product-card";

    const beneficesHtml = (product.benefices || [])
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join("");

    const questionsHtml = (product.questions || [])
      .map((q) => `<li>${escapeHtml(q)}</li>`)
      .join("");

    const tarifsHtml = (product.tarifs || [])
      .map(
        (t) => `
        <tr>
          <td>${escapeHtml(t.plan)}</td>
          <td>${escapeHtml(t.prix)}${confidenceBadge(t.confiance)}</td>
          <td>${escapeHtml(t.inclus || "")}</td>
        </tr>`
      )
      .join("");

    const sourcesHtml = (product.sources || [])
      .map((s) => `<a href="${escapeHtml(s)}" target="_blank" rel="noopener">${escapeHtml(s)}</a>`)
      .join("<br>");

    card.innerHTML = `
      <div class="product-header" style="color: ${product.color}">
        <span class="cat-icon-wrap">${icon(categoryIcon(product.id))}</span>
        <h3>${escapeHtml(product.label)}</h3>
      </div>
      <p class="product-description">${escapeHtml(product.description || "")}</p>
      <div class="product-columns">
        <div>
          <h4>Bénéfices clés</h4>
          <ul class="benefices-list">${beneficesHtml}</ul>
        </div>
        <div>
          <h4>Questions de découverte</h4>
          <ul class="questions-list">${questionsHtml}</ul>
        </div>
      </div>
      <h4>Grille tarifaire</h4>
      <div class="tarifs-table-wrap">
        <table class="tarifs-table">
          <thead><tr><th>Plan</th><th>Prix</th><th>Inclus</th></tr></thead>
          <tbody>${tarifsHtml}</tbody>
        </table>
      </div>
      ${product.derniereMiseAJour ? `<p class="product-meta">Dernière mise à jour : ${escapeHtml(product.derniereMiseAJour)}</p>` : ""}
      ${product.noteFiabilite ? `<p class="product-note">${escapeHtml(product.noteFiabilite)}</p>` : ""}
      ${sourcesHtml ? `<p class="product-sources">Sources : ${sourcesHtml}</p>` : ""}
    `;
    return card;
  }

  function renderProducts() {
    const list = document.getElementById("productsList");
    if (!list) return;
    list.innerHTML = "";
    (typeof PRODUCTS_DB !== "undefined" ? PRODUCTS_DB : []).forEach((product) => {
      list.appendChild(renderProductCard(product));
    });
  }

  function applyTheme(theme) {
    if (theme) {
      document.documentElement.setAttribute("data-theme", theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }

  function setupTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    applyTheme(stored);
    document.getElementById("themeToggle").addEventListener("click", () => {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const current = document.documentElement.getAttribute("data-theme") || (prefersDark ? "dark" : "light");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  function injectStaticIcons() {
    const map = {
      brandIcon: "target",
      trainBtnIcon: "graduationCap",
      tabIconObjections: "chat",
      tabIconProducts: "folder",
      searchIcon: "search",
      addIcon: "plus",
      closeTrainBtn: "close",
      revealIcon: "lightbulb",
      nextIcon: "arrowRight",
      themeIconSun: "sun",
      themeIconMoon: "moon",
      hintIcon: "lightbulb",
    };
    Object.entries(map).forEach(([id, name]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = icon(name);
    });
  }

  function init() {
    injectStaticIcons();
    setupTheme();
    setupSearch();
    setupAddForm();
    setupTrainMode();
    setupViewTabs();
    render();
    renderProducts();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
