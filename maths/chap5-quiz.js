ENVOL.lancer({
  id: 'maths-c5-quiz', fiche: 'Quiz', titre: 'Grand quiz mélangé', chapitre: 'Maths · Chapitre 5 · Révision des fiches 1 à 4', duree: 12, retour: '../index.html#maths',
  objectifs: [['Retrouver', 'les règles des 4 fiches sans regarder'], ['Choisir', 'la bonne méthode quand tout est mélangé'], ['Vérifier', 'tes résultats avec un ordre de grandeur']],
  explique: { mots: ['différence', 'ordre de grandeur', 'parenthèses'], aide: 'Explique à papa la question qui t’a semblé la plus difficile.' },
  etapes: [
    { titre: 'Échauffement', ecrans: [
      { t: 'rappel', titre: 'Les 4 règles en cartes', cartes: [
        { q: 'Fiche 1 : la règle d’or ?', r: 'Virgule sous virgule (et le 0 invisible : 2,5 = 2,50).' },
        { q: 'Fiche 2 : ordre de grandeur ?', r: 'J’arrondis chaque nombre, puis je calcule avec les nombres ronds.' },
        { q: 'Fiche 3 : pour un problème ?', r: 'Je dessine les barres : grande barre → +, petite barre → −.' },
        { q: 'Fiche 4 : dans quel ordre ?', r: 'Parenthèses d’abord, puis de gauche à droite.' }] }
    ] },
    { titre: 'Défis mélangés', ecrans: [
      { t: 'saisie', id: 'q1', titre: 'Défi 1', q: '<span class="calc">9,6 − 4,25 = ?</span>', champs: [{ l: 'Résultat', r: '5,35' }], indice: '9,6 = 9,60.', exp: '9,60 − 4,25 = 5,35.' },
      { t: 'qcm', id: 'q2', titre: 'Défi 2', q: 'Ordre de grandeur de <span class="calc">498 + 203</span> ?', choix: ['700', '600', '300'], bon: 0, indice: '498 ≈ 500 et 203 ≈ 200.', exp: '500 + 200 = 700.' },
      { t: 'saisie', id: 'q3', titre: 'Défi 3', q: '<span class="calc">20 − (8 + 2)</span>', champs: [{ l: 'Résultat', r: '10' }], indice: 'Parenthèses d’abord.', exp: '8 + 2 = 10, puis 20 − 10 = 10.' },
      { t: 'saisie', id: 'q4', titre: 'Défi 4', q: 'Emma a 12 ans. Elle a 3 ans de plus que son frère. Quel âge a son frère ?',
        champs: [{ l: 'Son frère a', r: '9', u: 'ans' }], indice: 'Qui a la grande barre ? Emma. On cherche la petite.', exp: '12 − 3 = 9 : son frère a 9 ans.' },
      { t: 'qcm', id: 'q5', titre: 'Défi 5', q: 'Dans <span class="calc">7,5 + 2,5 = 10</span>, comment s’appellent 7,5 et 2,5 ?', choix: ['les termes', 'les sommes', 'les différences'], bon: 0, indice: 'Ce sont les nombres qu’on additionne.', exp: 'Ce sont les termes ; 10 est la somme.' },
      { t: 'saisie', id: 'q6', titre: 'Défi 6', q: '<span class="calc">30 − 12 + 5</span>', champs: [{ l: 'Résultat', r: '23' }], indice: 'De gauche à droite : 30 − 12 d’abord.', exp: '30 − 12 = 18, puis 18 + 5 = 23.' },
      { t: 'saisie', id: 'q7', titre: 'Défi 7', q: 'Regroupe malin : <span class="calc">36 + 17 + 64 + 3</span>', champs: [{ l: 'Résultat', r: '120' }], indice: '36 + 64 = 100 et 17 + 3 = 20.', exp: '100 + 20 = 120.' },
      { t: 'qcm', id: 'q8', titre: 'Défi 8', q: 'Hugo trouve <span class="calc">812 − 296 = 1 108</span>. Est-ce possible ?', choix: ['Oui', 'Non, l’ordre de grandeur est 500'], bon: 1, indice: '800 − 300 = ?', exp: '800 − 300 = 500 : 1 108 est impossible (il a sûrement additionné).' },
      { t: 'saisie', id: 'q9', titre: 'Défi 9', q: 'Nina a 4,50 € de moins que Sacha. Nina a 10 €. Combien a Sacha ?', champs: [{ l: 'Sacha a', r: '14,5', u: '€' }], indice: 'Nina a moins : Sacha a la grande barre.', exp: '10 + 4,50 = 14,50 €.' },
      { t: 'saisie', id: 'q10', titre: 'Défi 10', q: '<span class="calc">50 − (20 − (6 + 4))</span>', champs: [{ l: 'Résultat', r: '40' }], indice: 'Poupées russes : 6 + 4 d’abord.', exp: '6 + 4 = 10 ; 20 − 10 = 10 ; 50 − 10 = 40.' }
    ] }
  ]
});
