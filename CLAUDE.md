# Istruzioni per l'agente (Claude / Antigravity / Cursor / Codex)

Repository template statico (HTML, CSS, JS vanilla) per **portfolio personali** (developer, sistemisti IT, designer, freelance).

## Quando l'utente chiede di personalizzare il sito
Segui [PROMPT.md](PROMPT.md): fai prima le domande dell'intervista rapida, poi aggiorna `dati.js`, `stile.css`, `index.html`, `privacy.html` e `404.html`.

## Architettura
- `dati.js`: `ATTIVITA`, `PROGETTI` (con `tag`, `repoUrl`, `problema`, `soluzione`, `risultato`), `COMPETENZE`, `PERCORSO`, flag `demoTema` e `accessibilitaWidget`.
- `app.js`: rendering progetti con filtri per categoria, modale dettaglio (`#project-modal`), competenze, timeline percorso, menu mobile.
- `tema-demo.js`: selettore live di 4 palette e 3 stili font (attivo solo se `ATTIVITA.demoTema === true`).
- `accessibilita.js`: pannello locale accessibilità (dimensione testo, alto contrasto, riduci animazioni, evidenzia link; zero tracker).
- `scripts/ottimizza_foto.py`: ottimizza screenshot/immagini reali inserite in `img/`.
- `stile.css`: design system basato su variabili CSS in `:root` e font locali in `font/`.
