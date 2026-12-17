/* Images du diaporama de l'accueil (dossier img/). Ajouter une ligne par image. */
window.DIAPO = [
  { src: 'img/chien-1.jpg', alt: 'Un chiot golden retriever endormi sur un cahier ouvert.' },
  { src: 'img/diapo-1.jpg', alt: 'Un chaton roux endormi sur un cahier.' },
  { src: 'img/chien-2.jpg', alt: 'Un chiot beagle assis à côté d’une pile de livres colorés.' },
  { src: 'img/diapo-2.jpg', alt: 'Un lapin blanc à côté de livres d’école.' },
  { src: 'img/chien-3.jpg', alt: 'Deux chiots cavaliers King Charles qui courent dans les fleurs roses.' },
  { src: 'img/diapo-3.jpg', alt: 'Une figurine de licorne près d’un cahier.' },
  { src: 'img/chien-4.jpg', alt: 'Un chiot samoyède blanc couché près d’une trousse et de crayons.' },
  { src: 'img/diapo-4.jpg', alt: 'Une licorne dans une prairie fleurie.' },
  { src: 'img/chien-5.jpg', alt: 'Un chiot corgi dans un panier de fleurs roses.' },
  { src: 'img/diapo-5.jpg', alt: 'Trois chatons roux dans un panier fleuri.' },
  { src: 'img/accueil-1.jpg', alt: 'Une élève écrit dans son cahier, un chat roux couché à côté d’elle.' }
];

/* ENVOL · catalogue des matières et des fiches.
   Pour ajouter un cours : ajouter une ligne dans "fiches" (num, nom, type, url, id, date AAAA-MM-JJ).
   Le site trie tout seul : la fiche la plus récente apparaît en premier. */
window.CATALOGUE = [
  { cle: 'maths', photo: 'img/maths.jpg', nom: 'Maths', ico: 'maths', c: 'c-maths', phrase: 'Calculer, raisonner, comprendre',
    chapitres: [
      { titre: 'Chapitre 4 · Multiplication de nombres décimaux', fiches: [
        { num: 'Ex. 25 et 37', nom: 'Multiplier deux décimaux · p. 70-71', type: 'Exercices guidés', url: 'maths/multiplier-decimaux-ex25-37.html', id: 'maths-c4-ex25-37', date: '2026-12-12' },
        { num: 'Ex. 16 et 59', nom: 'Multiplier par 10, 100… et par 0,1 ; 0,01… · p. 70 et 72', type: 'Exercices guidés', url: 'maths/multiplier-10-100-0-1-ex16-59.html', id: 'maths-c4-ex16-59', date: '2026-12-15' },
        { num: 'Devoirs 4/01', nom: 'Ex. 34 et 40 p. 71 · Ex. 57 p. 72 (le mot caché)', type: 'Devoirs guidés', url: 'maths/devoirs-4-janvier.html', id: 'maths-c4-devoirs-4jan', date: '2026-12-17' }
      ] },
      { titre: 'Chapitre 5 · Addition et soustraction', fiches: [
        { num: 'Fiche 1', nom: 'Addition, soustraction', type: 'Exercices guidés', url: 'maths/chap5-fiche1.html', id: 'maths-c5-f1', date: '2026-12-03' },
        { num: 'Fiche 2', nom: 'Ordre de grandeur', type: 'Exercices guidés', url: 'maths/chap5-fiche2.html', id: 'maths-c5-f2', date: '2026-12-03' },
        { num: 'Fiche 3', nom: 'Les problèmes', type: 'Exercices guidés', url: 'maths/chap5-fiche3.html', id: 'maths-c5-f3', date: '2026-12-03' },
        { num: 'Fiche 4', nom: 'Organisation d’un calcul', type: 'Exercices guidés', url: 'maths/chap5-fiche4.html', id: 'maths-c5-f4', date: '2026-12-03' },
        { num: 'Devoirs 8/12', nom: 'Fiche 3 Ex 1 a-b et Ex 3 · Fiche 4 Ex 2 G-H-I', type: 'Devoirs guidés', url: 'maths/devoirs-8-dec.html', id: 'maths-c5-devoirs-8dec', date: '2026-12-07' },
        { num: 'Devoir 5', nom: 'Entraînement au devoir du 10/12 · addition, soustraction, problèmes', type: 'Révision du devoir', url: 'maths/devoir-5.html', id: 'maths-c5-devoir5', date: '2026-12-09' },
        { num: 'Ex. 40 et 50', nom: 'Additions et soustractions à trous', type: 'Exercices guidés', url: 'maths/operations-a-trous.html', date: '2026-12-03' },
        { num: 'Ex. 2', nom: 'La course en EPS · nombres décimaux', type: 'Exercice corrigé', url: 'maths/course-eps.html', id: 'maths-c5-course-eps', date: '2026-12-04' },
        { num: 'Quiz', nom: 'Grand quiz mélangé du chapitre', type: 'Révision', url: 'maths/chap5-quiz.html', id: 'maths-c5-quiz', date: '2026-12-03' },
        { num: 'Mémo', nom: 'Fiche mémo, cartes et plan de révision', type: 'À imprimer', url: 'maths/chap5-memo.html', date: '2026-12-03' }
      ] },
      { titre: 'Révisions', fiches: [
        { num: 'Révision', nom: 'Les tables de multiplication', type: 'Jeu de révision', url: 'maths/tables-multiplication.html', id: 'maths-tables-multiplication', date: '2026-12-05' }
      ] }
    ] },
  { cle: 'francais', photo: 'img/francais.jpg', nom: 'Français', ico: 'francais', c: 'c-francais', phrase: 'Lire, écrire, bien conjuguer',
    chapitres: [
      { titre: 'Poésie · L’enfant-animal', fiches: [
        { num: 'Devoir 4/01', nom: 'Mon 4e poème de l’enfant-animal (d’après Indian-castor)', type: 'Écriture guidée', url: 'francais/poeme-enfant-animal.html', id: 'francais-poeme-enfant-animal', date: '2026-12-17' }
      ] }
    ] },
  { cle: 'anglais', photo: 'img/anglais.jpg', nom: 'Anglais', ico: 'anglais', c: 'c-anglais', phrase: 'Speak, play, learn',
    chapitres: [
      { titre: 'Axe 1 · Personnes et personnages · Mascots', fiches: [
        { num: 'Words p. 46', nom: 'Mascots · apprendre le vocabulaire et écrire les noms', type: 'Vocabulaire + jeux', url: 'anglais/mascots.html', id: 'anglais-words-mascots', date: '2026-12-15' }
      ] },
      { titre: 'Tom\'s World · Friends and family', fiches: [
        { num: 'Activité 1', nom: 'His, her ou their ?', type: 'Exercice B', url: 'anglais/determinants-possessifs.html', date: '2026-12-03' },
        { num: 'Activité 2', nom: 'Possessifs et génitif · cours et jeu', type: 'Cours + jeu', url: 'anglais/possessifs-et-genitif.html', date: '2026-12-03' },
        { num: 'Activité 3', nom: 'L’enquête de Tom', type: 'Jeu', url: 'anglais/enquete-tom.html', date: '2026-12-03' },
        { num: 'Activité 4', nom: 'Words · family, people, personality, appearance', type: 'Vocabulaire + jeux', url: 'anglais/family-people.html', id: 'anglais-tw-words', date: '2026-12-05' },
        { num: 'Ex. 3 p. 22', nom: 'Guess who? · décrire une personne', type: 'Cours + jeux', url: 'anglais/guess-who.html', id: 'anglais-tw-guesswho', date: '2026-12-05' },
        { num: 'Project 1', nom: 'My physical description · ma description par cœur', type: 'Par cœur + jeux', url: 'anglais/my-description.html', id: 'anglais-project1', date: '2026-12-07' }
      ] }
    ] },
  { cle: 'histoire', photo: 'img/histoire.jpg', nom: 'Histoire-Géo', ico: 'histoire', c: 'c-histoire', phrase: 'Le passé et le monde',
    chapitres: [
      { titre: 'Thème 1 · La longue histoire de l’humanité et des migrations', fiches: [
        { num: 'Cours 1', nom: 'Chronologie, siècles, premiers hommes et grotte Chauvet', type: 'Cours + jeux + préparation du devoir', url: 'histoire/debuts-humanite.html', id: 'histoire-t1-debuts', date: '2026-12-10' }
      ] }
    ] },
  { cle: 'sciences', photo: 'img/sciences.jpg', nom: 'Sciences', ico: 'sciences', c: 'c-sciences', phrase: 'Observer et expérimenter',
    chapitres: [
      { titre: 'SVT · Chapitre 3 · L’évolution de notre environnement au cours des temps géologiques', fiches: [
        { num: 'Contrôle', nom: 'Révision du contrôle · fossiles, paléoenvironnement, crises biologiques', type: 'Révision du contrôle', url: 'sciences/chap3-revision.html', id: 'svt-c3-revision', date: '2026-12-09' }
      ] }
    ] },
  { cle: 'emc', photo: 'img/emc.jpg', nom: 'EMC', ico: 'emc', c: 'c-emc', phrase: 'Vivre ensemble', chapitres: [] }
];
