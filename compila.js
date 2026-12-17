/* ==========================================================================
   DATI DI dati.js RIPETUTI NELL'HTML

   Nome, ruolo, disponibilita', email e citta' sono scritti anche nelle pagine
   HTML, cosi' restano visibili a chi non usa JavaScript e ai motori di ricerca.
   Questo file li riallinea da solo ai valori di dati.js: cambi dati.js e la
   pagina cambia, senza toccare l'HTML.

   Va caricato per ultimo, dopo dati.js e app.js.

   In piu' fa funzionare il pulsante "Condividi" e quello di WhatsApp.
   shortcut: qui sotto sono elencati i testi del demo. Se modifichi quei testi
   nell'HTML, la voce corrispondente non trova piu' nulla e la pagina resta
   com'e': in quel caso aggiorna anche l'HTML a mano. Da rivedere se un giorno
   i testi verranno generati da uno script di build.
   ========================================================================== */
(function () {
  if (typeof ATTIVITA === "undefined") return;

  /* Dal testo piu' lungo al piu' corto: altrimenti le sostituzioni si accavallano. */
  const COPPIE = [
    ["Disponibile per nuove opportunità e collaborazioni", ATTIVITA.disponibilita],
    ["Systems & Automation", ATTIVITA.ruolo],
    ["marco.neri@esempio-portfolio.it", ATTIVITA.email],
    ["Parma / Remoto", ATTIVITA.citta],
    ["Marco Neri", ATTIVITA.nome],
    ["tel:+390000000000", ATTIVITA.telefonoHref],
    ["+39 000 000 0000", ATTIVITA.telefonoDisplay],
    ["https://github.com/", ATTIVITA.githubHref],
    ["https://www.linkedin.com/", ATTIVITA.linkedinHref],
  ].filter(function (coppia) { return coppia[0] && coppia[1] && coppia[0] !== coppia[1]; });

  const ATTRIBUTI = ["href", "alt", "aria-label", "title", "content", "placeholder"];

  function cambia(testo) {
    for (let i = 0; i < COPPIE.length; i++) testo = testo.split(COPPIE[i][0]).join(COPPIE[i][1]);
    return testo;
  }

  function nuovoValore(testo) {
    const nuovo = cambia(testo);
    return nuovo === testo ? null : nuovo;
  }

  function fuoriDaScript(nodo) {
    const padre = nodo.parentNode && nodo.parentNode.nodeName;
    return padre !== "SCRIPT" && padre !== "STYLE";
  }

  function avvia() {
    const titolo = nuovoValore(document.title);
    if (titolo !== null) document.title = titolo;

    if (document.body) {
      const cammino = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let nodo = cammino.nextNode(); nodo; nodo = cammino.nextNode()) {
        if (!fuoriDaScript(nodo)) continue;
        const nuovo = nuovoValore(nodo.nodeValue);
        if (nuovo !== null) nodo.nodeValue = nuovo;
      }
    }

    document.querySelectorAll("[href],[alt],[aria-label],[title],[content],[placeholder]").forEach(function (el) {
      ATTRIBUTI.forEach(function (nome) {
        const valore = el.getAttribute(nome);
        if (!valore) return;
        const nuovo = nuovoValore(valore);
        if (nuovo !== null) el.setAttribute(nome, nuovo);
      });
    });

    /* Dati strutturati per Google: aggiorno i campi per nome, non per sostituzione
       di testo, così un ruolo che contiene un'altra parola non si duplica. */
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function (blocco) {
      let dati;
      try { dati = JSON.parse(blocco.textContent); } catch (_) { return; }
      if (ATTIVITA.nome) dati.name = ATTIVITA.nome;
      if (ATTIVITA.ruolo) dati.jobTitle = ATTIVITA.ruolo;
      if (ATTIVITA.email) dati.email = ATTIVITA.email;
      if (Array.isArray(dati.sameAs)) {
        dati.sameAs = dati.sameAs.map(function (u) {
          if (u === "https://github.com/") return ATTIVITA.githubHref;
          if (u === "https://www.linkedin.com/") return ATTIVITA.linkedinHref;
          return u;
        }).filter(Boolean);
      }
      blocco.textContent = JSON.stringify(dati);
    });
  }

  /* ---- Condividi la pagina: condivisione nativa dove c'è, altrimenti copia il link ---- */
  function avviaCondividi() {
    const bottone = document.querySelector("[data-condividi]");
    if (!bottone) return;
    const etichetta = bottone.textContent.trim();
    bottone.addEventListener("click", () => {
      const esito = (ok) => {
        if (ok === null) return;
        bottone.textContent = ok ? "Link copiato" : "Copia non riuscita: copia l'indirizzo dalla barra";
        setTimeout(() => { bottone.textContent = etichetta; }, ok ? 2200 : 4500);
      };
      if (navigator.share) {
        navigator.share({ title: document.title, url: location.href }).then(() => esito(null), () => esito(null));
        return;
      }
      try { navigator.clipboard.writeText(location.href).then(() => esito(true), () => esito(false)); } catch (_) { esito(false); }
    });
  }

  /* ---- WhatsApp: il pulsante compare solo se in dati.js c'è un indirizzo wa.me ---- */
  function avviaWhatsapp() {
    const link = document.querySelector("[data-whatsapp]");
    if (!link) return;
    if (ATTIVITA.whatsappHref) {
      link.href = ATTIVITA.whatsappHref;
      link.hidden = false;
    } else {
      link.remove();
    }
  }

  /* ---- CV: il pulsante punta a ATTIVITA.cvHref; se è vuoto, sparisce ---- */
  function avviaCv() {
    document.querySelectorAll("[data-cv]").forEach(function (link) {
      if (ATTIVITA.cvHref) link.href = ATTIVITA.cvHref;
      else link.remove();
    });
  }

  function avviaExtra() {
    avviaCondividi();
    avviaWhatsapp();
    avviaCv();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => { avvia(); avviaExtra(); });
  else { avvia(); avviaExtra(); }
})();
