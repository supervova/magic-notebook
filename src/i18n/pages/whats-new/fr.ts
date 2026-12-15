import type { WhatsNewDictionary } from './types';

export const fr: WhatsNewDictionary = {
  meta: {
    title: 'Nouveautés – Magic Notebook',
    desc: 'Historique des mises à jour de Magic Notebook.',
  },

  page: {
    title: 'Nouveautés',
    versionLabel: 'Version',
  },

  legend: [
    {
      tone: 'new',
      label: 'nouveau',
      shortLabel: 'N',
    },
    {
      tone: 'improvement',
      label: 'amélioré',
      shortLabel: 'A',
    },
    {
      tone: 'fix',
      label: 'corrigé',
      shortLabel: 'C',
    },
  ],

  releases: [
    {
      date: '15 décembre 2026',
      version: '1.4.0',
      items: [
        {
          tone: 'improvement',
          text: 'Mini-bloc-notes repensé. Il ne s’agit plus simplement de l’application principale ouverte depuis la zone de notification ou la barre des menus. Le mini-bloc-notes dispose désormais de sa propre fenêtre, conçue pour prendre des notes rapidement sans quitter l’application en cours d’utilisation. Pour approfondir votre travail, retrouvez la même note dans la fenêtre principale.',
        },
        {
          tone: 'new',
          text: 'Documents en accès rapide. Gardez à portée de main les notes utiles à vos différents projets et activités quotidiennes. Elles sont accessibles dans la barre latérale et le mini-bloc-notes, quel que soit le dossier de travail ouvert.',
        },
        {
          tone: 'new',
          text: 'Deux tailles d’interface. Choisissez « Normale » ou « Grande » dans les réglages pour ajuster la taille du texte et des icônes de l’interface. La taille du texte de vos documents reste inchangée.',
        },
        {
          tone: 'improvement',
          text: 'Nouvel emplacement des documents ouverts. Plutôt que des onglets horizontaux, Magic Notebook utilise une liste déroulante des documents ouverts. Celle-ci dispose désormais de son propre menu, accessible depuis la barre inférieure.',
        },
        {
          tone: 'new',
          text: 'Barre de mise en forme flottante. Elle peut apparaître à côté du texte sélectionné. Activez-la dans les réglages ou continuez à utiliser les menus de mise en forme habituels de la barre inférieure.',
        },
      ],
      images: [
        '2026-12-06-mini-notebook',
        '2026-12-06-files',
        '2026-12-06-floating-toolbar',
      ],
    },
    {
      date: '1er octobre 2026',
      version: '1.3.1',
      items: [
        { tone: 'new', text: 'Ajout d’une version pour le Mac App Store.' },
        { tone: 'fix', text: 'Petites corrections et améliorations de l’interface.' },
      ],
    },
    {
      date: '19 août 2026',
      version: '1.3.0',
      items: [
        {
          tone: 'new',
          text: 'Ajout du mode compact : l’application peut être réduite dans la zone de notification près de l’horloge pour rester toujours à portée de main.',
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
      date: '4 août 2026',
      version: '1.2.0',
      items: [
        { tone: 'new', text: 'Repliez les sections des longs documents par sous-titre.' },
        { tone: 'new', text: 'Ajout d’un thème inspiré d’un éditeur de code.' },
        { tone: 'improvement', text: 'Vous pouvez désormais ouvrir des documents depuis tout dossier accessible.' },
        {
          tone: 'improvement',
          text: 'La barre d’outils se masque pendant la lecture et revient lorsque nécessaire.',
        },
        { tone: 'improvement', text: 'L’application est désormais plus rapide et plus réactive.' },
        { tone: 'improvement', text: 'L’intégration à Windows a été améliorée.' },
      ],
    },
    {
      date: '26 juin 2026',
      version: '1.1.3',
      items: [
        { tone: 'new', text: 'Magic Notebook est désormais disponible pour Windows.' },
        {
          tone: 'improvement',
          text: 'La création de fichiers depuis la barre latérale est plus rapide et plus stable.',
        },
        { tone: 'fix', text: 'Quelques petits bugs ont été corrigés.' },
      ],
    },
    {
      date: '15 mai 2026',
      version: '1.1.1',

      items: [
        {
          tone: 'new',
          text: 'Modifiez vos notes dans un éditeur visuel simple et confortable.',
        },
        {
          tone: 'new',
          text: 'Travaillez avec des fichiers Word, Markdown ou texte brut.',
        },
        {
          tone: 'new',
          text: 'Mettez vos textes en forme avec des titres, listes, liens et autres éléments familiers.',
        },
        {
          tone: 'new',
          text: 'Ajoutez des tableaux, images et blocs de code dans vos notes.',
        },
        {
          tone: 'new',
          text: 'Collez du contenu depuis d’autres sources — pages web ou chats IA — en conservant tableaux et images.',
        },
        {
          tone: 'new',
          text: 'Recherchez du texte dans le document actuel.',
        },
        {
          tone: 'new',
          text: 'Les modifications sont enregistrées automatiquement.',
        },
        {
          tone: 'new',
          text: 'Ouvrez des dossiers de votre ordinateur et travaillez directement avec les fichiers dans l’application.',
        },
        {
          tone: 'new',
          text: 'Créez de nouvelles notes et dossiers, renommez-les et déplacez-les facilement.',
        },
        {
          tone: 'new',
          text: 'Retrouvez vos fichiers plus vite grâce au tri et à la recherche par nom.',
        },
        {
          tone: 'new',
          text: 'Ouvrez les fichiers directement dans Finder.',
        },
        {
          tone: 'new',
          text: 'Personnalisez l’application : langue, thème clair ou sombre et mode développeur.',
        },
        {
          tone: 'new',
          text: 'Si quelque chose n’est pas clair, ouvrez simplement le guide rapide intégré.',
        },
        {
          tone: 'new',
          text: 'Les développeurs peuvent basculer entre vue visuelle et Markdown pendant l’écriture.',
        },
      ],
    },
  ],
};
