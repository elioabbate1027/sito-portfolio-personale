/* ==========================================================================
   SELETTORE TEMA DEMO PORTFOLIO PERSONALE (attivo se ATTIVITA.demoTema === true)
   ========================================================================== */
(function () {
  if (typeof ATTIVITA === "undefined" || !ATTIVITA.demoTema) return;

  const PALETTES = [
    {
      id: "petrolio",
      nome: "Blu Petrolio",
      vars: {
        "--cream": "#f5f7f8",
        "--flour": "#e6eef0",
        "--line": "#cad8dc",
        "--bordeaux": "#0f3d4c",
        "--wine": "#1b6278",
        "--mauve": "#526c75",
        "--text-2": "#25505e",
        "--ink": "#10181b",
        "--ink-soft": "#172d36",
        "--blush": "#d8e8ed",
        "--blush-2": "#e8f2f5",
        "--cream-light": "#ffffff",
        "--cream-deep": "#ebf1f3",
      },
    },
    {
      id: "antracite-tech",
      nome: "Antracite Tech",
      vars: {
        "--cream": "#f6f7f9",
        "--flour": "#eaedf2",
        "--line": "#d0d6e0",
        "--bordeaux": "#1b2028",
        "--wine": "#3b495e",
        "--mauve": "#606a78",
        "--text-2": "#384252",
        "--ink": "#111418",
        "--ink-soft": "#1c222b",
        "--blush": "#dce2eb",
        "--blush-2": "#eceff5",
        "--cream-light": "#ffffff",
        "--cream-deep": "#eef0f4",
      },
    },
    {
      id: "verde-bosco",
      nome: "Verde Bosco",
      vars: {
        "--cream": "#f5f7f5",
        "--flour": "#e5ede7",
        "--line": "#c9dacd",
        "--bordeaux": "#173d2b",
        "--wine": "#2b664a",
        "--mauve": "#547362",
        "--text-2": "#29543e",
        "--ink": "#0f1f17",
        "--ink-soft": "#163023",
        "--blush": "#d5e6da",
        "--blush-2": "#e6f0e9",
        "--cream-light": "#ffffff",
        "--cream-deep": "#e8efe9",
      },
    },
    {
      id: "indaco-ardesia",
      nome: "Indaco & Ardesia",
      vars: {
        "--cream": "#f6f6fa",
        "--flour": "#eaeaf5",
        "--line": "#d1d2e6",
        "--bordeaux": "#262859",
        "--wine": "#46498f",
        "--mauve": "#66688a",
        "--text-2": "#3b3d6b",
        "--ink": "#141529",
        "--ink-soft": "#1f2145",
        "--blush": "#dedff2",
        "--blush-2": "#ededf7",
        "--cream-light": "#ffffff",
        "--cream-deep": "#ededf5",
      },
    },
    {
      id: "notte-petrolio",
      nome: "Notte Petrolio",
      scheme: "dark",
      vars: {
        "--cream": "#0e1719",
        "--flour": "#162124",
        "--line": "#28383c",
        "--bordeaux": "#17282d",
        "--wine": "#6fc2d6",
        "--mauve": "#8aa3aa",
        "--text-2": "#bccdd3",
        "--ink": "#e7f0f2",
        "--ink-soft": "#d2e0e4",
        "--blush": "#d3e6ec",
        "--blush-2": "#1f3035",
        "--cream-light": "#17242a",
        "--cream-deep": "#090f11",
        /* nel tema scuro i pannelli sono scuri: il testo sopra non può essere --cream */
        "--on-dark": "#ecf4f7",
        "--surface-strong": "#060c0e",
        "--chip-bg": "#d3e6ec",
      },
    },
  ];

  const FONTS = [
    {
      id: "moderno",
      nome: "Moderno (Geometrico)",
      display: '"Jost", "Avenir Next", "Helvetica Neue", Arial, sans-serif',
      body: '"Jost", "Avenir Next", "Helvetica Neue", Arial, sans-serif',
    },
    {
      id: "editoriale",
      nome: "Editoriale (Serif + Sans)",
      display: '"Cormorant Garamond", Georgia, serif',
      body: '"Jost", "Avenir Next", "Helvetica Neue", Arial, sans-serif',
    },
    {
      id: "sistema",
      nome: "Essenziale (Sistema)",
      display: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      body: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    },
  ];

  /* Forma degli angoli: come le palette, ma per i raggi. */
  const FORME = [
    { id: "morbida", nome: "Morbida", vars: { "--shape-k": "1", "--shape-pill": "999px" } },
    { id: "netta", nome: "Netta", vars: { "--shape-k": "0.32", "--shape-pill": "10px" } },
    { id: "squadrata", nome: "Squadrata", vars: { "--shape-k": "0", "--shape-pill": "3px" } },
  ];

  const STORAGE_KEY = "sito-portfolio-demo-tema";
  let state = { palette: "petrolio", font: "moderno", forma: "morbida" };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && PALETTES.some((p) => p.id === saved.palette)) state.palette = saved.palette;
    if (saved && FONTS.some((f) => f.id === saved.font)) state.font = saved.font;
    if (saved && FORME.some((f) => f.id === saved.forma)) state.forma = saved.forma;
  } catch (_) {}

  const svgCache = new Map();
  let currentPalette = PALETTES[0];

  function recolorSvgText(svgText, pal) {
    const map = {
      "#0f3d4c": pal.vars["--bordeaux"],
      "#1b6278": pal.vars["--wine"],
      "#e6eef0": pal.vars["--flour"],
      "#d8e8ed": pal.vars["--blush"],
      "#f5f7f8": pal.vars["--cream"],
    };
    let out = svgText;
    Object.entries(map).forEach(([srcHex, dstHex]) => {
      out = out.split(srcHex).join(dstHex);
    });
    return out;
  }

  function syncSvgImages() {
    if (location.protocol === "file:") return;
    document.querySelectorAll("img").forEach((img) => {
      const raw = img.getAttribute("src") || "";
      if (raw.endsWith(".svg")) img.dataset.origSvg = raw;
      const orig = img.dataset.origSvg || "";
      if (!orig) return;
      img.dataset.origSvg = orig;
      if (currentPalette.id === "petrolio") {
        if (img.getAttribute("src") !== orig) img.setAttribute("src", orig);
        return;
      }
      const apply = (txt) => {
        const uri = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(recolorSvgText(txt, currentPalette));
        if (img.getAttribute("src") !== uri) img.setAttribute("src", uri);
      };
      if (svgCache.has(orig)) {
        apply(svgCache.get(orig));
      } else {
        fetch(orig)
          .then((r) => (r.ok ? r.text() : ""))
          .then((txt) => {
            if (!txt) return;
            svgCache.set(orig, txt);
            apply(txt);
          })
          .catch(() => {});
      }
    });
  }

  function applyTheme() {
    const pal = PALETTES.find((p) => p.id === state.palette) || PALETTES[0];
    const fnt = FONTS.find((f) => f.id === state.font) || FONTS[0];
    currentPalette = pal;
    const root = document.documentElement;
    Object.entries(pal.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    const fr = FORME.find((f) => f.id === state.forma) || FORME[0];
    Object.entries(fr.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    /* fa combaciare scrollbar, campi e menu di sistema con la palette scelta */
    root.style.colorScheme = pal.scheme === "dark" ? "dark" : "light";
    root.style.setProperty("--f-display", fnt.display);
    root.style.setProperty("--f-body", fnt.body);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", pal.vars["--bordeaux"]);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    syncSvgImages();
  }

  function buildCssSnippet() {
    const pal = PALETTES.find((p) => p.id === state.palette) || PALETTES[0];
    const fnt = FONTS.find((f) => f.id === state.font) || FONTS[0];
    const lines = Object.entries(pal.vars).map(([k, v]) => `  ${k}: ${v};`);
    lines.push(`  color-scheme: ${pal.scheme === "dark" ? "dark" : "light"};`);
    lines.push(`  --f-display: ${fnt.display};`);
    lines.push(`  --f-body: ${fnt.body};`);
    const fr = FORME.find((f) => f.id === state.forma) || FORME[0];
    Object.entries(fr.vars).forEach(([k, v]) => lines.push(`  ${k}: ${v};`));
    return `:root {\n${lines.join("\n")}\n}`;
  }

  applyTheme();

  function mountUI() {
    const wrap = document.createElement("div");
    wrap.className = "demo-tema";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "demo-tema__toggle";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "demo-tema-panel");
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"/></svg>' +
      "<span>Tema demo</span>";

    const panel = document.createElement("div");
    panel.id = "demo-tema-panel";
    panel.className = "demo-tema__panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Personalizza tema demo");

    const palButtons = PALETTES.map(
      (p) =>
        `<button type="button" class="demo-tema__swatch" data-pal="${p.id}" aria-pressed="${state.palette === p.id}">` +
        `<span class="demo-tema__dot" style="background:${p.vars["--bordeaux"]};box-shadow:inset 0 0 0 3px ${p.vars["--cream"]}"></span>` +
        `<span>${p.nome}</span></button>`
    ).join("");

    const fontButtons = FONTS.map(
      (f) => `<button type="button" class="demo-tema__font" data-font="${f.id}" aria-pressed="${state.font === f.id}">${f.nome}</button>`
    ).join("");

    const formaButtons = FORME.map(
      (f) => `<button type="button" class="demo-tema__font" data-forma="${f.id}" aria-pressed="${state.forma === f.id}">${f.nome}</button>`
    ).join("");

    panel.innerHTML =
      `<div class="demo-tema__head"><strong>Personalizza demo</strong><button type="button" class="demo-tema__close" aria-label="Chiudi pannello tema">&times;</button></div>` +
      `<p class="demo-tema__label">Palette colori (WCAG AA)</p><div class="demo-tema__grid">${palButtons}</div>` +
      `<p class="demo-tema__label">Stile tipografico</p><div class="demo-tema__fonts">${fontButtons}</div>` +
      `<p class="demo-tema__label">Forma</p><div class="demo-tema__fonts">${formaButtons}</div>` +
      `<div class="demo-tema__foot"><button type="button" class="demo-tema__copy">Copia CSS :root</button><button type="button" class="demo-tema__reset">Ripristina</button></div>`;

    wrap.appendChild(panel);
    wrap.appendChild(btn);
    document.body.appendChild(wrap);
    syncSvgImages();

    const observer = new MutationObserver(() => syncSvgImages());
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });

    function syncPressed() {
      panel.querySelectorAll("[data-pal]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.pal === state.palette)));
      panel.querySelectorAll("[data-font]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.font === state.font)));
      panel.querySelectorAll("[data-forma]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.forma === state.forma)));
    }

    function setOpen(open) {
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      if (open) panel.querySelector(".demo-tema__close").focus();
    }

    btn.addEventListener("click", () => setOpen(panel.hidden));
    panel.querySelector(".demo-tema__close").addEventListener("click", () => { setOpen(false); btn.focus(); });

    panel.addEventListener("click", (e) => {
      const pBtn = e.target.closest("[data-pal]");
      if (pBtn) { state.palette = pBtn.dataset.pal; applyTheme(); syncPressed(); return; }
      const fBtn = e.target.closest("[data-font]");
      const sBtn = e.target.closest("[data-forma]");
      if (fBtn) { state.font = fBtn.dataset.font; applyTheme(); syncPressed(); }
      if (sBtn) { state.forma = sBtn.dataset.forma; applyTheme(); syncPressed(); }
    });

    panel.querySelector(".demo-tema__reset").addEventListener("click", () => {
      state = { palette: "petrolio", font: "moderno", forma: "morbida" };
      applyTheme();
      syncPressed();
    });

    const copyBtn = panel.querySelector(".demo-tema__copy");
    copyBtn.addEventListener("click", () => {
      const esito = (ok) => {
        copyBtn.textContent = ok ? "CSS copiato!" : "Copia non riuscita: seleziona il CSS a mano";
        setTimeout(() => { copyBtn.textContent = "Copia CSS :root"; }, ok ? 2200 : 4500);
      };
      try { navigator.clipboard.writeText(buildCssSnippet()).then(() => esito(true), () => esito(false)); } catch (_) { esito(false); }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountUI);
  } else {
    mountUI();
  }
})();
