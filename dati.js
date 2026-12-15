/* ==========================================================================
   DATI E CONFIGURAZIONE PORTFOLIO PERSONALE
   Modifica questo file (o chiedi all'AI seguendo PROMPT.md) per inserire
   i tuoi dati, progetti, competenze ed esperienze.
   ========================================================================== */

const ATTIVITA = Object.freeze({
  demoTema: true, // Imposta false sul sito reale per nascondere il selettore "Tema demo"
  accessibilitaWidget: true, // Imposta false per nascondere il pannello Accessibilità locale
  nome: "Marco Neri",
  ruolo: "Systems & Automation Specialist",
  disponibilita: "Disponibile per nuove opportunità e collaborazioni",
  titoloPagina: "Marco Neri | Portfolio Personale Demo",
  citta: "Parma / Remoto",
  email: "marco.neri@esempio-portfolio.it",
  telefonoDisplay: "+39 000 000 0000",
  telefonoHref: "tel:+390000000000",
  githubHref: "https://github.com/",
  linkedinHref: "https://www.linkedin.com/",
  cvHref: "#contatti", // Sostituisci con "cv.pdf" quando aggiungi il tuo CV
});

const PROGETTI = [
  {
    id: "prog-1",
    categoria: "Infrastruttura",
    anno: "2026",
    titolo: "Dashboard Monitoraggio & Alert",
    sintesi: "Pannello leggero per monitorare servizi Docker, stato backup e certificati SSL con notifiche Telegram.",
    immagine: "img/prog-1.svg",
    tag: ["Docker", "Linux", "Prometheus", "Telegram Bot"],
    demoUrl: "#progetti",
    repoUrl: "https://github.com/",
    problema: "Controllare manualmente decine di container e scadenze SSL portava via tempo e rischiava sviste.",
    soluzione: "Stack containerizzato con healthcheck automatici, soglie su disco/RAM e alert istantanei su Telegram.",
    risultato: "Tempi di diagnosi ridotti dell'80% e zero interruzioni non rilevate.",
  },
  {
    id: "prog-2",
    categoria: "Web & UI",
    anno: "2026",
    titolo: "Sito Vetrina & Design System",
    sintesi: "Template statici accessibili (WCAG 2.1 AA) in HTML, CSS e JS vanilla con zero dipendenze esterne.",
    immagine: "img/prog-2.svg",
    tag: ["HTML5", "CSS3", "JavaScript", "WCAG 2.1 AA"],
    demoUrl: "#progetti",
    repoUrl: "https://github.com/",
    problema: "Le piccole attività locali avevano siti lenti, pieni di cookie e difficili da aggiornare.",
    soluzione: "Architettura statica con configurazione separata in dati.js, font locali e pannello accessibilità integrato.",
    risultato: "Caricamento istantaneo, punteggio accessibilità elevato e manutenzione immediata.",
  },
  {
    id: "prog-3",
    categoria: "Automazione",
    anno: "2025",
    titolo: "Pipeline Backup & Verifiche",
    sintesi: "Script automatizzati per backup incrementali cifrati su object storage con report settimanali.",
    immagine: "img/prog-3.svg",
    tag: ["Python", "Bash", "Restic", "S3"],
    demoUrl: "#progetti",
    repoUrl: "https://github.com/",
    problema: "Mancava una verifica automatica dell'integrità dei backup fuori sede.",
    soluzione: "Job schedulati con cifratura lato client, test mensile di ripristino e log centralizzati.",
    risultato: "Backup verificati al 100% con ripristino testato in meno di 15 minuti.",
  },
  {
    id: "prog-4",
    categoria: "Web & UI",
    anno: "2025",
    titolo: "App Web Gestione Attività",
    sintesi: "Interfaccia veloce per pianificazione task personali, note tecniche e filtri istantanei lato client.",
    immagine: "img/prog-4.svg",
    tag: ["JavaScript", "LocalStorage", "Responsive UI"],
    demoUrl: "#progetti",
    repoUrl: "https://github.com/",
    problema: "Tenere traccia di interventi tecnici e procedure ricorrenti senza strumenti pesanti.",
    soluzione: "Web app single-page offline-first con esportazione Markdown/JSON e scorciatoie da tastiera.",
    risultato: "Utilizzo quotidiano fluido su desktop e smartphone senza account esterni.",
  },
];

const COMPETENZE = [
  {
    gruppo: "Infrastruttura & Sistemi",
    voci: ["Linux (Debian/Ubuntu)", "Windows Server & AD", "Docker & Compose", "Reverse Proxy (Traefik)", "Backup & Disaster Recovery", "Reti & VPN"],
  },
  {
    gruppo: "Sviluppo & Automazione",
    voci: ["HTML5 / CSS3", "JavaScript Vanilla", "Python", "Bash / PowerShell", "Git & GitHub Actions", "REST API"],
  },
  {
    gruppo: "Metodo & Qualità",
    voci: ["Documentazione tecnica", "Accessibilità WCAG 2.1", "Monitoraggio proattivo", "Sicurezza & Hardening"],
  },
];

const PERCORSO = [
  {
    periodo: "2024 — Oggi",
    ruolo: "Systems & Automation Specialist",
    luogo: "Azienda Tecnologica Esempio · Parma",
    descrizione: "Gestione infrastruttura ibrida, automazione deploy e procedure di sicurezza e backup.",
  },
  {
    periodo: "2022 — 2024",
    ruolo: "IT Support & Junior SysAdmin",
    luogo: "Società Servizi Digitali · Modena",
    descrizione: "Supporto L1/L2, amministrazione Microsoft 365, virtualizzazione e manutenzione reti aziendali.",
  },
  {
    periodo: "2019 — 2022",
    ruolo: "Progetti Web & Formazione Tecnica",
    luogo: "Percorso indipendente",
    descrizione: "Sviluppo siti statici accessibili, self-hosting homelab e scripting Python/Bash.",
  },
];
