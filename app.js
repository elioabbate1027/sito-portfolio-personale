/* ==========================================================================
   LOGICA INTERATTIVA PORTFOLIO PERSONALE
   ========================================================================== */
(function () {
  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---- Filtro e griglia Progetti ---- */
  const filtersEl = document.getElementById("filtri-progetti");
  const gridEl = document.getElementById("griglia-progetti");
  let activeFilter = "Tutti";

  function renderProjects() {
    if (!gridEl || typeof PROGETTI === "undefined") return;
    const list = activeFilter === "Tutti" ? PROGETTI : PROGETTI.filter((p) => p.categoria === activeFilter);
    gridEl.innerHTML = list
      .map(
        (p) =>
          `<article class="proj-card">` +
          `<div class="proj-card__media"><img src="${esc(p.immagine)}" alt="${esc(p.titolo)}" width="800" height="500" loading="lazy"></div>` +
          `<div class="proj-card__body">` +
          `<div class="proj-card__meta"><span>${esc(p.categoria)}</span><span>${esc(p.anno)}</span></div>` +
          `<h3>${esc(p.titolo)}</h3>` +
          `<p>${esc(p.sintesi)}</p>` +
          `<ul class="tag-list">${p.tag.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` +
          `<div class="proj-card__actions">` +
          `<button type="button" class="proj-card__btn" data-proj-open="${esc(p.id)}">Dettagli &rarr;</button>` +
          `<a class="proj-card__link" href="${esc(p.repoUrl)}" target="_blank" rel="noopener">GitHub</a>` +
          `</div></div></article>`
      )
      .join("");
  }

  if (filtersEl && typeof PROGETTI !== "undefined") {
    const cats = ["Tutti", ...new Set(PROGETTI.map((p) => p.categoria))];
    filtersEl.innerHTML = cats
      .map((cat) => `<button type="button" class="filter-pill" data-filter="${esc(cat)}" aria-pressed="${cat === activeFilter}">${esc(cat)}</button>`)
      .join("");
    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      filtersEl.querySelectorAll("[data-filter]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.filter === activeFilter)));
      renderProjects();
    });
    renderProjects();
  }

  /* ---- Competenze & Percorso ---- */
  const skillsEl = document.getElementById("lista-competenze");
  if (skillsEl && typeof COMPETENZE !== "undefined") {
    skillsEl.innerHTML = COMPETENZE.map(
      (g) =>
        `<div class="skill-group"><h3>${esc(g.gruppo)}</h3>` +
        `<ul class="tag-list">${g.voci.map((v) => `<li>${esc(v)}</li>`).join("")}</ul></div>`
    ).join("");
  }

  const timelineEl = document.getElementById("timeline-percorso");
  if (timelineEl && typeof PERCORSO !== "undefined") {
    timelineEl.innerHTML = PERCORSO.map(
      (item) =>
        `<article class="timeline-item">` +
        `<span class="timeline-item__period">${esc(item.periodo)}</span>` +
        `<h3>${esc(item.ruolo)}</h3>` +
        `<p class="timeline-item__place">${esc(item.luogo)}</p>` +
        `<p class="timeline-item__desc">${esc(item.descrizione)}</p>` +
        `</article>`
    ).join("");
  }

  /* ---- Menu mobile ---- */
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const menu = document.getElementById("menu");
  if (menuBtn && menu) {
    /* il menu copre la pagina: il contenuto sotto non deve restare raggiungibile.
       I selettori si leggono a ogni apertura perché il pannello Tema e quello
       Accessibilità vengono creati dopo questo script. */
    const SFONDO = "a.skip, main, footer, .a11y-widget, .demo-tema";
    const inertSfondo = (on) => document.querySelectorAll(SFONDO).forEach((el) => { el.inert = on; });
    const closeMenu = () => {
      menu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Apri il menu");
      document.documentElement.classList.remove("is-menu-open");
      inertSfondo(false);
    };
    menuBtn.addEventListener("click", () => {
      const opening = menu.hidden;
      menu.hidden = !opening;
      menuBtn.setAttribute("aria-expanded", String(opening));
      menuBtn.setAttribute("aria-label", opening ? "Chiudi il menu" : "Apri il menu");
      document.documentElement.classList.toggle("is-menu-open", opening);
      inertSfondo(opening);
    });
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    window.matchMedia("(min-width: 1021px)").addEventListener("change", (e) => { if (e.matches && !menu.hidden) closeMenu(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) { closeMenu(); menuBtn.focus(); }
    });
  }

  /* ---- Modale Dettaglio Progetto ---- */
  const modal = document.getElementById("project-modal");
  if (modal && typeof PROGETTI !== "undefined") {
    const mImg = modal.querySelector("[data-proj-img]");
    const mMeta = modal.querySelector("[data-proj-meta]");
    const mTitle = modal.querySelector("[data-proj-title]");
    const mProblem = modal.querySelector("[data-proj-problem]");
    const mSolution = modal.querySelector("[data-proj-solution]");
    const mResult = modal.querySelector("[data-proj-result]");
    const mRepo = modal.querySelector("[data-proj-repo]");
    const closeBtn = modal.querySelector("[data-proj-close]");
    let lastTrigger = null;

    function openProj(id, trigger) {
      const item = PROGETTI.find((x) => x.id === id);
      if (!item) return;
      lastTrigger = trigger || document.activeElement;
      mImg.src = item.immagine;
      mImg.alt = item.titolo;
      mMeta.textContent = `${item.categoria} · ${item.anno}`;
      mTitle.textContent = item.titolo;
      mProblem.textContent = item.problema;
      mSolution.textContent = item.soluzione;
      mResult.textContent = item.risultato;
      mRepo.href = item.repoUrl;
      modal.hidden = false;
      document.querySelectorAll("a.skip, header, main, footer").forEach((el) => { el.inert = true; });
      document.documentElement.classList.add("is-locked");
      closeBtn.focus();
    }

    function closeProj() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.querySelectorAll("a.skip, header, main, footer").forEach((el) => { el.inert = false; });
      document.documentElement.classList.remove("is-locked");
      if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-proj-open]");
      if (btn) openProj(btn.dataset.projOpen, btn);
    });
    closeBtn.addEventListener("click", closeProj);
    modal.querySelector(".proj-modal__backdrop").addEventListener("click", closeProj);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeProj();
    });
  }

  /* ---- Desktop: click su tel: copia il numero ---- */
  if (!window.matchMedia("(pointer:coarse)").matches) {
    let timer;
    document.addEventListener("click", (e) => {
      const tel = e.target.closest('a[href^="tel:"]');
      if (!tel) return;
      e.preventDefault();
      const num = ATTIVITA.telefonoDisplay;
      try { navigator.clipboard.writeText(num).catch(() => {}); } catch (_) {}
      let el = document.getElementById("avviso");
      if (!el) {
        el = document.createElement("div");
        el.id = "avviso";
        el.setAttribute("role", "status");
        document.body.appendChild(el);
      }
      el.textContent = "Telefono copiato: " + num;
      el.classList.add("on");
      clearTimeout(timer);
      timer = setTimeout(() => el.classList.remove("on"), 3200);
    });
  }
})();
