import type { WhatsNewDictionary } from './types';

export const de: WhatsNewDictionary = {
  meta: {
    title: 'Was neu ist – Magic Notebook',
    desc: 'Änderungsverlauf von Magic Notebook.',
  },
  page: {
    title: 'Was neu ist',
    versionLabel: 'Version',
  },
  legend: [
    {
      tone: 'new',
      label: 'neu',
      shortLabel: 'N',
    },
    {
      tone: 'improvement',
      label: 'verbessert',
      shortLabel: 'V',
    },
    {
      tone: 'fix',
      label: 'behoben',
      shortLabel: 'B',
    },
  ],
  releases: [
    {
      date: '15. Dezember 2026',
      version: '1.4.0',
      items: [
        {
          tone: 'improvement',
          text: 'Überarbeitetes Mini-Notizbuch. Es ist nicht mehr einfach die Haupt-App, die über den Infobereich oder die Menüleiste geöffnet wird. Das Mini-Notizbuch hat jetzt ein eigenes Fenster für schnelle Notizen. So können Sie Gedanken festhalten, ohne die gerade verwendete App zu verlassen. Zum ausführlichen Bearbeiten können Sie dieselbe Notiz im Hauptfenster öffnen.',
        },
        {
          tone: 'new',
          text: 'Dokumente im Schnellzugriff. Behalten Sie Notizen, die Sie für verschiedene Projekte und alltägliche Aufgaben benötigen, stets griffbereit. Sie sind unabhängig vom geöffneten Arbeitsordner in der Seitenleiste und im Mini-Notizbuch verfügbar.',
        },
        {
          tone: 'new',
          text: 'Zwei Oberflächengrößen. Wählen Sie in den Einstellungen zwischen „Standard“ und „Groß“, um die Größe von Texten und Symbolen der Benutzeroberfläche anzupassen. Die Schriftgröße Ihrer Dokumente bleibt unverändert.',
        },
        {
          tone: 'improvement',
          text: 'Neuer Platz für geöffnete Dokumente. Statt horizontaler Tabs verwendet Magic Notebook eine ausklappbare Liste geöffneter Dokumente. Diese befindet sich jetzt in einem eigenen Menü, das über die untere Leiste erreichbar ist.',
        },
        {
          tone: 'new',
          text: 'Schwebende Formatierungsleiste. Sie kann direkt neben dem markierten Text erscheinen. Aktivieren Sie die Leiste in den Einstellungen oder nutzen Sie weiterhin die gewohnten Formatierungsmenüs in der unteren Leiste.',
        },
      ],
      images: [
        '2026-12-06-mini-notebook',
        '2026-12-06-files',
        '2026-12-06-floating-toolbar',
      ],
    },
    {
      date: '1. Oktober 2026',
      version: '1.3.1',
      items: [
        { tone: 'new', text: 'Version für den Mac App Store hinzugefügt.' },
        { tone: 'fix', text: 'Kleine Fehlerbehebungen und Verbesserungen an der Benutzeroberfläche.' },
      ],
    },
    {
      date: '19. August 2026',
      version: '1.3.0',
      items: [
        {
          tone: 'new',
          text: 'Kompaktmodus hinzugefügt: Die App kann in den Infobereich neben der Uhr minimiert werden und bleibt so immer griffbereit.',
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
      date: '4. August 2026',
      version: '1.2.0',
      items: [
        { tone: 'new', text: 'Klappen Sie Abschnitte großer Dokumente anhand von Zwischenüberschriften ein.' },
        { tone: 'new', text: 'Ein Theme im Stil eines Code-Editors wurde hinzugefügt.' },
        { tone: 'improvement', text: 'Dokumente lassen sich jetzt aus jedem zugänglichen Ordner öffnen.' },
        {
          tone: 'improvement',
          text: 'Die Symbolleiste wird beim Lesen ausgeblendet und bei Bedarf wieder eingeblendet.',
        },
        { tone: 'improvement', text: 'Die App ist jetzt schneller und reaktionsfreudiger.' },
        { tone: 'improvement', text: 'Die Windows-Integration wurde verbessert.' },
      ],
    },
    {
      date: '26. Juni 2026',
      version: '1.1.3',
      items: [
        { tone: 'new', text: 'Magic Notebook ist jetzt für Windows verfügbar.' },
        {
          tone: 'improvement',
          text: 'Das Erstellen von Dateien über die Seitenleiste ist jetzt schneller und stabiler.',
        },
        { tone: 'fix', text: 'Einige kleinere Fehler wurden behoben.' },
      ],
    },
    {
      date: '15. Mai 2026',
      version: '1.1.1',
      items: [
        {
          tone: 'new',
          text: 'Bearbeiten Sie Notizen in einem komfortablen visuellen Editor.',
        },
        {
          tone: 'new',
          text: 'Arbeiten Sie mit Word-Dateien, Markdown oder einfachem Text.',
        },
        {
          tone: 'new',
          text: 'Formatieren Sie Texte mit Überschriften, Listen, Links und anderen vertrauten Elementen.',
        },
        {
          tone: 'new',
          text: 'Fügen Sie Tabellen, Bilder und Codeblöcke in Ihre Notizen ein.',
        },
        {
          tone: 'new',
          text: 'Fügen Sie Inhalte aus anderen Quellen ein – Webseiten oder KI-Chats – und behalten Sie Tabellen und Bilder bei.',
        },
        {
          tone: 'new',
          text: 'Suchen Sie Text im aktuellen Dokument.',
        },
        {
          tone: 'new',
          text: 'Änderungen werden automatisch gespeichert.',
        },
        {
          tone: 'new',
          text: 'Öffnen Sie Ordner auf Ihrem Computer und arbeiten Sie direkt in der App mit Dateien.',
        },
        {
          tone: 'new',
          text: 'Erstellen Sie neue Notizen und Ordner, benennen Sie sie um und verschieben Sie sie bequem zwischen Bereichen.',
        },
        {
          tone: 'new',
          text: 'Finden Sie Dateien schneller mit Sortierung und Suche nach Namen.',
        },
        {
          tone: 'new',
          text: 'Öffnen Sie Dateien direkt aus der App im Finder.',
        },
        {
          tone: 'new',
          text: 'Passen Sie die App an: Sprache, helles oder dunkles Design und Entwicklermodus.',
        },
        {
          tone: 'new',
          text: 'Wenn etwas unklar ist, öffnen Sie einfach die kurze Hilfeseite.',
        },
        {
          tone: 'new',
          text: 'Als Entwickler können Sie während der Arbeit zwischen visueller Ansicht und Markdown-Ansicht wechseln.',
        },
      ],
    },
  ],
};
