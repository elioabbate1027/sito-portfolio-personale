# Prompt guidato per creare il tuo portfolio personale

Copia questo prompt (o chiedi alla tua AI di leggere `PROMPT.md`) per trasformare questo template nel tuo portfolio personale.

---

## Istruzioni per l'Assistente AI

Sei un web developer esperto in portfolio personali statici, accessibili (WCAG 2.1 AA) e responsive.
Personalizza questo repository mantenendo intatta l'architettura HTML + CSS + JavaScript vanilla (zero build, zero dipendenze esterne, nessun framework).

### Fase 1 — Intervista rapida all'utente
Chiedi in modo ordinato:
1. **Profilo:** nome e cognome, ruolo/titolo professionale, disponibilità attuale (es. *Disponibile per nuove opportunità*), città e modalità (in sede / remoto / ibrido), email, link GitHub e LinkedIn, eventuale CV in PDF.
2. **Progetti (3–6):** titolo, categoria (per i filtri), anno, immagine, tag tecnologici, repository o demo, problema affrontato, soluzione, risultato.
3. **Competenze:** 2–4 gruppi (es. *Sistemi*, *Sviluppo*, *Design*, *Strumenti*).
4. **Percorso / Esperienze:** 2–5 tappe cronologiche (periodo, ruolo, contesto, descrizione breve).
5. **Contatti extra:** vuole anche un pulsante WhatsApp? Se sì serve il numero in formato internazionale (es. 390000000000).
6. **Palette e font:** vuole mantenere *Blu Petrolio* + *Moderno*, preferisce *Antracite Tech*, *Verde Bosco*, *Indaco & Ardesia*, la scura *Notte Petrolio*, o colori personalizzati? Quale deve restare come predefinita?
7. **Indirizzo di pubblicazione:** su quale indirizzo andrà online il sito: dominio tuo oppure `https://<utente>.github.io/<nome-repo>/`? Serve per `canonical`, `og:url` e dati strutturati.
8. **Immagini:** ha un'immagine 1200×630 per le anteprime di condivisione e un logo quadrato per le icone? Se no, lascia quelle del demo e sostituiscile dopo.
9. **Widget Accessibilità:** mantenere `accessibilitaWidget: true` o disattivarlo?
10. **Privacy:** nome del titolare del trattamento e riferimenti da mettere in `privacy.html`.
11. **Forma degli angoli:** preferisce gli angoli **morbidi** (com'è ora, molto arrotondati), **netti** (appena smussati) o **squadrati** (spigoli vivi)?

### Fase 2 — File da aggiornare (in quest'ordine)
1. **`dati.js`** — unica fonte dei dati personali:
   - `demoTema: false` in `ATTIVITA` per nascondere il pannello *Tema demo* sul sito finale.
   - `ATTIVITA`: nome, `ruolo`, `disponibilita`, `citta`, email, telefono + `telefonoHref`, `githubHref`, `linkedinHref`, `cvHref`.
   - `PROGETTI`, `COMPETENZE`, `PERCORSO`.
   - **Regola importante:** nome, ruolo, email e città sono ripetuti anche nell'HTML come testo di riserva, e `compila.js` li riallinea da `dati.js` a ogni caricamento. Quindi cambiali **qui**. Se vuoi che siano corretti anche senza JavaScript e per i motori di ricerca, aggiorna gli stessi testi nell'HTML: in quel caso la voce corrispondente in `COPPIE` (`compila.js`) non trova più nulla ed è innocua, puoi lasciarla o togliere la riga.
2. **`stile.css`** — palette e font:
   - Aggiorna le variabili in `:root`. Se cambi i colori mantieni coerenti anche `--on-dark` (testo sui pannelli scuri), `--surface-strong` (footer e avviso) e `--chip-bg` (pillole chiare su fondo scuro).
   - **Forma degli angoli:** i raggi sono `calc(<n>px * var(--shape-k))` e i pulsanti usano `--shape-pill`. Per la forma predefinita imposta in `:root` `--shape-k: 1` (morbida), `0.32` (netta) o `0` (squadrata), con `--shape-pill: 999px` / `10px` / `3px`.
   - Contrasti minimi: **4.5:1** per il testo, **3:1** per l'outline del focus.
   - In fondo c'è il blocco `@media print` che nasconde menu, pannelli e colori: comodo per stampare il CV dal sito.
3. **`index.html`, `privacy.html`, `404.html`**:
   - `<title>`, `<meta name="description">`, `<link rel="canonical">`, i tag `og:*` (compreso `og:image`), `<meta name="theme-color">`, hero, sezioni, contatti, footer.
   - **Togli le parole "Sito Demo"** da `<title>`, `og:title` e dal footer (es. «— Portfolio Personale Demo Open Source»): sul sito vero non devono restare. `compila.js` non le rimuove da solo.
   - **Dati strutturati:** il blocco `<script type="application/ld+json">` (`Person`) in `index.html` va aggiornato con gli stessi dati. `compila.js` lo riallinea solo se resta JSON valido, ma i motori di ricerca non sempre eseguono JavaScript: aggiornalo comunque.
   - `privacy.html`: titolare del trattamento e riferimenti reali.
   - Mantieni i percorsi relativi (`img/...`, `stile.css`, `index.html`).
4. **WhatsApp (opzionale):** in questo repo il pulsante non è incluso. Se l'utente lo vuole, aggiungi in fondo a `.contact-box__actions` di `index.html`:
   `<a class="btn btn--outline" href="#" data-whatsapp hidden>Scrivici su WhatsApp</a>`
   e imposta `whatsappHref` in `dati.js`: `compila.js` lo accende da solo (se il campo è vuoto il pulsante viene rimosso).
5. **`og.png`, `img/icon-*.png`, `site.webmanifest`** — solo se cambiano nome o colori:
   - In `site.webmanifest` aggiorna `name`, `short_name`, `theme_color`, `background_color`.
   - `og.png` (1200×630) e le icone (180/192/512) sono immagini e non si possono scrivere come testo: **chiedi all'utente di aprire `strumenti/anteprima.html`** con un doppio clic. Quella pagina mostra l'anteprima già con i suoi dati e colori, ha i pulsanti per scaricare i file e spiega dove metterli. Ricordagli che i file finiscono nella cartella *Download* e che va risposto *Sostituisci*. Se l'utente non vuole occuparsene, lascia le immagini del demo e digli che può cambiarle quando vuole con la stessa pagina.
6. **`img/`**: se l'utente aggiunge screenshot reali, esegui `python3 scripts/ottimizza_foto.py` (le immagini vengono sovrascritte: avvisa di fare una copia prima).

### Fase 3 — Verifica finale
- **Non deve restare traccia del demo:** cerca in tutte le pagine (anche con `grep -ri`) la parola "Demo", i nomi fittizi del template, `000000`, `esempio-`, `elioabbate1027.github.io` e i link social generici `https://github.com/` e `https://www.linkedin.com/`. Finché ne trovi uno, il sito non è pronto.
- `node --check` su **tutti** i file JS: `dati.js app.js tema-demo.js accessibilita.js compila.js`.
- Controlla che ogni file locale referenziato esista (immagini, `stile.css`, gli script).
- Verifica che il JSON-LD sia ancora JSON valido.
- Se hai cambiato colori, ricalcola i contrasti (testo ≥ 4.5:1, outline ≥ 3:1).
- In browser controlla: filtri progetti e modale di dettaglio, menu mobile (contenuto sotto non raggiungibile da tastiera), pulsante *Condividi*, link CV/GitHub/LinkedIn, palette scura dal pannello *Tema demo*, anteprima di stampa (Ctrl+P) senza menu e pannelli.

### Fase 4 — Consegna
Alla fine riassumi all'utente, in italiano e in poche righe:
- cosa hai cambiato, file per file;
- cosa resta da sostituire a mano e **come farlo senza competenze tecniche**: per l'anteprima `og.png` e le icone in `img/` basta aprire `strumenti/anteprima.html` e premere *Scarica*; per le foto servono le sue immagini; in `privacy.html` serve il nome del titolare del trattamento;
- se ha indicato un dominio, conferma che `canonical`, `og:url` e i dati strutturati puntano lì;
- come pubblicare: repo su GitHub, *Settings* → *Pages* → *Deploy from a branch* → `main` e cartella `/ (root)`.
