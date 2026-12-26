/* Tutti i testi della storia. Si cambiano qui, senza toccare altro.
   Prima della rivelazione (scena 3) niente deve far capire dove si va. */
window.TESTI = {
  nome: 'Mimma',
  pdf: { nomeScaricato: 'Buono-spa-Mimma.pdf' },
  casa: {
    titolo: ['Mimma esce di casa', 'Dove va?'], pulsante: 'Scoprilo!', nota: 'Con l’audio acceso è più bella',
    pensieri: ['Ho preso tutto?', 'Boh!'], fermata: ['Adliswil', 'Büchel', ['153']], cartello: '? ? ?', annuncio: 'In carrozza!'
  },
  bus: {
    /* fermate vere del percorso, dall’orario ufficiale (dicembre 2026) */
    tratte: [
      { linea: '153', citta: 'Adliswil', fermate: ['Büchel', 'Landolt-Junker-Str.', 'Wanneten-/Haldenstr.', 'Bahnhof'] },
      { linea: '184', citta: 'Adliswil', fermate: ['Krone', 'Tiefacker', 'Grüt', 'Sunnau'] },
      { linea: '184', citta: 'Zürich', fermate: ['Dangelstrasse', 'Wollishoferplatz', 'Butzenstrasse', 'Morgental'] },
      { linea: '72', citta: 'Zürich', fermate: ['Jugendherberge', 'Thujastrasse', 'Brunau/Mutschellenstr.', 'Hügelstrasse', 'Waffenplatz-/Bederstr.'] }
    ],
    prossima: 'Prossima fermata', cambio: 'Si cambia!', titoli: [['Si parte!'], ['Dove andiamo?', 'Non si dice'], ['Quasi arrivati', 'Occhi chiusi!']], fumetti: ['Muuu?', 'Qua qua!', 'Biglietti, prego!']
  },
  rivelazione: { attesa: ['Pronta?', '3', '2', '1'], titolo: ['Alla spa!'], sotto: 'Hürlimannbad, Zurigo' },
  tetto: { titolo: ['Oggi Mimma', 'non fa niente'], gradi: 'Acqua a 35 gradi', battute: ['Il telefono?', 'In vacanza', 'Ancora 5 minuti…'] },
  finale: {
    titolo: ['È per te,', 'Mimma!'], saluto: 'Cara Mimma,', lettera: 'fin qui era un cartone animato. Adesso tocca a te, per davvero.', chiusa: 'Con tanto affetto',
    buono: ['Buono per Mimma', 'Ingresso alla spa'], luogo: 'Hürlimannbad, Zurigo',
    compreso: ['Rituale spa romano-irlandese', 'Vasche termali e piscina sul tetto', 'Accappatoio e asciugamano', 'Tè e acqua'],
    scarica: 'Scarica il buono (PDF)', rivedi: 'Rivedi la storia', apri: 'Apri il buono', apro: 'Un attimo…', fatto: 'Scaricato! Buon relax, Mimma',
    senzaChiave: 'Per il buono serve il link completo che hai ricevuto, compresa la parte dopo il simbolo #.', errore: 'Il buono non si è aperto. Ricarica la pagina dal link completo e riprova.'
  },
  comandi: { pausa: 'Pausa', riprendi: 'Riprendi', indietro: 'Scena precedente', avanti: 'Scena successiva', audioSi: 'Accendi l’audio', audioNo: 'Spegni l’audio', buono: 'Salta alla fine' }
};
