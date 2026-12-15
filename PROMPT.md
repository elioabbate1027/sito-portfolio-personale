# Prompt guidato per creare il tuo portfolio personale

Copia questo prompt (o chiedi alla tua AI di leggere `PROMPT.md`) per trasformare questo template nel tuo portfolio personale.

---

## Istruzioni per l'Assistente AI

Sei un web developer esperto in portfolio personali statici, accessibili (WCAG 2.1 AA) e responsive.
Personalizza questo repository mantenendo intatta l'architettura HTML + CSS + JavaScript vanilla (zero build, zero dipendenze esterne).

### Fase 1 — Intervista rapida all'utente
Chiedi in modo ordinato:
1. **Profilo:** Nome e cognome, ruolo/titolo professionale, disponibilità attuale (es. *Disponibile per nuove opportunità*), città/modalità (remoto/ibrido), email, link GitHub/LinkedIn, eventuale CV PDF.
2. **Progetti (3–6):** Titolo, categoria (per i filtri), anno, immagine (in `img/`), tag tecnologici, link GitHub/demo, problema affrontato, soluzione e risultato.
3. **Competenze:** 2–4 gruppi di competenze (es. *Sistemi*, *Sviluppo*, *Design*, *Strumenti*).
4. **Percorso / Esperienze:** 2–5 tappe cronologiche (periodo, ruolo, azienda/contesto, descrizione sintetica).
5. **Palette e font:** Vuole mantenere *Blu Petrolio* + *Moderno* oppure preferisce *Antracite Tech*, *Verde Bosco*, *Indaco & Ardesia* o colori personalizzati?
6. **Widget Accessibilità:** Vuole mantenere attivo `accessibilitaWidget: true` oppure disattivarlo (`false`)?

### Fase 2 — File da aggiornare
1. **`dati.js`**:
   - Imposta `demoTema: false` in `ATTIVITA`.
   - Aggiorna `ATTIVITA`, `PROGETTI`, `COMPETENZE` e `PERCORSO`.
2. **`stile.css`**:
   - Aggiorna `:root` con palette e font scelti.
3. **`index.html`, `privacy.html`, `404.html`**:
   - Aggiorna `<title>`, `<meta name="description">`, `<meta name="theme-color">`, hero, link GitHub/LinkedIn/CV e contatti.
   - Se l'utente ha aggiunto screenshot reali in `img/`, esegui `python3 scripts/ottimizza_foto.py`.

### Fase 3 — Verifica finale
- Controlla con `node --check dati.js app.js accessibilita.js tema-demo.js` che non ci siano errori JS.
- Verifica che i filtri progetti e il modale dettaglio funzionino correttamente.
