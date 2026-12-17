# Istruzioni per l'agente (Claude / Antigravity / Cursor / Codex)

Repository template statico (HTML, CSS, JS vanilla) per **portfolio personali** (developer, sistemisti IT, designer, freelance).

## Quando l'utente chiede di personalizzare il sito
Segui [PROMPT.md](PROMPT.md): prima l'intervista (dati, link CV/social, dominio, immagini), poi aggiorna `dati.js`, `stile.css`, gli HTML e — se cambiano nome o colori — `og.png`, le icone e `site.webmanifest`.

## Da dove arrivano i testi
- `dati.js` è la fonte unica di nome, ruolo, disponibilità, città, email e link.
- `compila.js` (ultimo script caricato) riporta quei valori nell'HTML a ogni caricamento, sostituendo i testi del demo elencati in `COPPIE`. Basta aggiornare `dati.js`; aggiornare anche l'HTML serve per chi non ha JavaScript e per i motori di ricerca, e rende inattiva (innocua) la voce corrispondente in `COPPIE`.
- I testi lunghi (hero, sezioni, footer) vivono negli HTML e si modificano a mano.

## Architettura
- `dati.js`: `ATTIVITA` (`ruolo`, `disponibilita`, `citta`, `githubHref`, `linkedinHref`, `cvHref`), `PROGETTI` (con `tag`, `repoUrl`, `problema`, `soluzione`, `risultato`), `COMPETENZE`, `PERCORSO`, flag `demoTema` e `accessibilitaWidget`.
- `app.js`: rendering progetti con filtri per categoria, modale dettaglio (`#project-modal`), competenze, timeline del percorso, menu mobile (con `inert` sul contenuto sotto).
- `compila.js`: riallinea nome e contatti su tutte le pagine, aggiorna i dati strutturati se restano JSON validi, fa funzionare il pulsante *Condividi* e l'eventuale pulsante WhatsApp (`[data-whatsapp]`, spento se `whatsappHref` è vuoto).
- `tema-demo.js`: 4 palette + la scura *Notte Petrolio*, 3 stili font e 3 forme degli angoli (attivo solo con `ATTIVITA.demoTema === true`).
- `accessibilita.js`: pannello locale accessibilità (testo, contrasto, riduci animazioni, evidenzia link; zero tracker).
- `stile.css`: design system a variabili in `:root`, font locali in `font/`, foglio di stampa `@media print` in fondo (utile per stampare il CV).
- Forma degli angoli: `--shape-k` moltiplica i raggi (1 = com'è ora), `--shape-pill` vale per i pulsanti; il pannello *Tema demo* ha la voce *Forma*.
- `site.webmanifest` + `img/icon-*.png` + `og.png`: icona su telefono e anteprima nelle condivisioni.
- `strumenti/anteprima.html`: pagina di servizio, non fa parte del sito. Genera `og.png` e le icone dal nome e dai colori reali, con pulsanti di scaricamento. Per le immagini rimanda sempre l'utente qui: non chiedergli comandi, programmi o immagini già pronte.
- `scripts/ottimizza_foto.py`: ridimensiona screenshot e immagini in `img/` (sovrascrive: fare una copia prima).

## Regole di compatibilità
- Zero framework, zero bundler, zero dipendenze esterne; nessun build step.
- Ordine degli script: `dati.js`, `tema-demo.js`, `accessibilita.js`, `app.js`, `compila.js` — `compila.js` per ultimo.
- `accessibilita.js` è identico nei 4 template della suite: non riscriverlo.
- Percorsi relativi (`img/...`, `stile.css`, `index.html`) per funzionare anche in sottocartella.
- WCAG 2.1 AA: contrasti (testo 4.5:1, outline 3:1), `aria-*`, tastiera, `prefers-reduced-motion`.
- Non usare `.sr-only` su `<caption>`: i browser non lo nascondono, usa `aria-label` sulla tabella.
- Il blocco JSON-LD deve restare JSON valido.
