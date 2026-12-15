import type { WhatsNewDictionary } from './types';

export const it: WhatsNewDictionary = {
  meta: {
    title: 'Novità – Magic Notebook',
    desc: 'Cronologia aggiornamenti di Magic Notebook.',
  },

  page: {
    title: 'Novità',
    versionLabel: 'Versione',
  },

  legend: [
    {
      tone: 'new',
      label: 'nuovo',
      shortLabel: 'N',
    },
    {
      tone: 'improvement',
      label: 'migliorato',
      shortLabel: 'M',
    },
    {
      tone: 'fix',
      label: 'corretto',
      shortLabel: 'C',
    },
  ],

  releases: [
    {
      date: '15 dicembre 2026',
      version: '1.4.0',
      items: [
        {
          tone: 'improvement',
          text: 'Mini blocco note rinnovato. Non è più semplicemente l’app principale aperta dall’area di notifica o dalla barra dei menu. Ora dispone di una finestra dedicata agli appunti veloci, per annotare un pensiero senza lasciare l’app che stai utilizzando. Quando vuoi approfondire il lavoro, puoi continuare a modificare la stessa nota nella finestra principale.',
        },
        {
          tone: 'new',
          text: 'Documenti ad accesso rapido. Tieni sempre a portata di mano gli appunti utili ai tuoi diversi progetti e alle attività quotidiane. Sono disponibili nella barra laterale e nel mini blocco note, indipendentemente dalla cartella di lavoro aperta.',
        },
        {
          tone: 'new',
          text: 'Due dimensioni dell’interfaccia. Scegli «Normale» o «Grande» nelle impostazioni per modificare le dimensioni del testo e delle icone dell’interfaccia. Le dimensioni del testo nei documenti rimangono invariate.',
        },
        {
          tone: 'improvement',
          text: 'Nuova posizione dei documenti aperti. Al posto delle schede orizzontali, Magic Notebook utilizza un elenco a discesa dei documenti aperti. Ora l’elenco ha un menu dedicato, accessibile dalla barra inferiore.',
        },
        {
          tone: 'new',
          text: 'Barra di formattazione mobile. Può comparire accanto al testo selezionato. Attivala nelle impostazioni oppure continua a usare i consueti menu di formattazione nella barra inferiore.',
        },
      ],
      images: [
        '2026-12-06-mini-notebook',
        '2026-12-06-files',
        '2026-12-06-floating-toolbar',
      ],
    },
    {
      date: '1 ottobre 2026',
      version: '1.3.1',
      items: [
        { tone: 'new', text: 'Aggiunta una versione per il Mac App Store.' },
        { tone: 'fix', text: 'Piccole correzioni e miglioramenti all’interfaccia.' },
      ],
    },
    {
      date: '19 agosto 2026',
      version: '1.3.0',
      items: [
        {
          tone: 'new',
          text: 'Aggiunta la modalità compatta: l’app può essere ridotta nell’area di notifica accanto all’orologio, così resta sempre a portata di mano.',
        },
      ],
      images: [
        '2026-08-18-macos-settings',
        '2026-08-18-macos-doc',
        '2026-08-18-windows-settings',
        '2026-08-18-windows-doc',
      ],
    },
    {
      date: '4 agosto 2026',
      version: '1.2.0',
      items: [
        { tone: 'new', text: 'Comprimi le sezioni dei documenti più lunghi in base ai sottotitoli.' },
        { tone: 'new', text: 'Aggiunto un tema ispirato a un editor di codice.' },
        { tone: 'improvement', text: 'Ora puoi aprire documenti da qualsiasi cartella accessibile.' },
        {
          tone: 'improvement',
          text: 'La barra degli strumenti si nasconde durante la lettura e torna quando serve.',
        },
        { tone: 'improvement', text: 'L’app ora è più veloce e reattiva.' },
        { tone: 'improvement', text: 'Migliorata l’integrazione con Windows.' },
      ],
    },
    {
      date: '26 giugno 2026',
      version: '1.1.3',
      items: [
        { tone: 'new', text: 'Magic Notebook è ora disponibile per Windows.' },
        {
          tone: 'improvement',
          text: 'La creazione di file dalla barra laterale è ora più rapida e stabile.',
        },
        { tone: 'fix', text: 'Corretti alcuni piccoli bug.' },
      ],
    },
    {
      date: '15 maggio 2026',
      version: '1.1.1',

      items: [
        {
          tone: 'new',
          text: 'Modifica le note in un editor visivo semplice e piacevole.',
        },
        {
          tone: 'new',
          text: 'Lavora con file Word, Markdown o testo semplice.',
        },
        {
          tone: 'new',
          text: 'Formatta i tuoi testi con titoli, liste, link e altri elementi familiari.',
        },
        {
          tone: 'new',
          text: 'Inserisci tabelle, immagini e blocchi di codice nelle note.',
        },
        {
          tone: 'new',
          text: 'Incolla contenuti da altre fonti — pagine web o chat IA — mantenendo tabelle e immagini.',
        },
        {
          tone: 'new',
          text: 'Cerca testo nel documento corrente.',
        },
        {
          tone: 'new',
          text: 'Le modifiche vengono salvate automaticamente.',
        },
        {
          tone: 'new',
          text: 'Apri cartelle del computer e lavora direttamente con i file nell’app.',
        },
        {
          tone: 'new',
          text: 'Crea nuove note e cartelle, rinominale e spostale facilmente.',
        },
        {
          tone: 'new',
          text: 'Trova i file più velocemente con ordinamento e ricerca per nome.',
        },
        {
          tone: 'new',
          text: 'Apri i file direttamente nel Finder.',
        },
        {
          tone: 'new',
          text: 'Personalizza l’app: lingua, tema chiaro o scuro e modalità sviluppatore.',
        },
        {
          tone: 'new',
          text: 'Se qualcosa non è chiaro, apri semplicemente la guida rapida integrata.',
        },
        {
          tone: 'new',
          text: 'Gli sviluppatori possono passare dalla vista visuale al Markdown mentre lavorano.',
        },
      ],
    },
  ],
};
