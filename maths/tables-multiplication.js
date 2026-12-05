ENVOL.lancer({
  id: 'maths-tables-multiplication', fiche: 'Révision', titre: 'Les tables de multiplication', chapitre: 'Maths · Révisions · Tables de multiplication', duree: 25, retour: '../index.html#maths',
  objectifs: [['Réciter', 'les tables de 2 à 9'], ['Utiliser', 'des astuces pour les tables difficiles'], ['Retrouver', 'un résultat sans compter sur ses doigts']],
  explique: { mots: ['facteur', 'produit', 'commutativité'], aide: 'Par exemple : « Dans 7 × 8, les deux facteurs sont 7 et 8, et leur produit est 56… »' },
  etapes: [
    { titre: 'Les tables faciles : 2, 5 et 10', ecrans: [
      { t: 'rappel', titre: 'Je me souviens ?', cartes: [
        { q: '2 × 6', r: '<b>12</b>' },
        { q: '5 × 7', r: '<b>35</b>' },
        { q: '10 × 4', r: '<b>40</b>' },
        { q: '2 × 9', r: '<b>18</b>' },
        { q: '5 × 9', r: '<b>45</b>' },
        { q: '10 × 8', r: '<b>80</b>' }] },
      { t: 'mots', cartes: [
        { q: 'une <b class="c1">table de multiplication</b>', r: 'La liste de tous les résultats d’un nombre multiplié par 1, 2, 3… jusqu’à 10.' },
        { q: 'un <b class="c2">facteur</b>', r: 'Chacun des deux nombres que l’on multiplie. Dans 7 × 8, les facteurs sont 7 et 8.' },
        { q: 'le <b class="c3">produit</b>', r: 'Le résultat d’une multiplication. Le produit de 7 × 8 est 56.' },
        { q: 'un <b class="c4">multiple</b>', r: 'Un nombre que l’on trouve dans une table. 15 est un multiple de 5, car 3 × 5 = 15.' }] },
      { t: 'tableau', id: 'tm-grille-faciles', titre: 'À toi de compléter !', q: 'Remplis le tableau des tables de 2, 5 et 10.',
        entetes: ['×', '2', '5', '10'],
        lignes: [
          [1, null, null, null], [2, null, null, null], [3, null, null, null], [4, null, null, null], [5, null, null, null],
          [6, null, null, null], [7, null, null, null], [8, null, null, null], [9, null, null, null], [10, null, null, null]
        ],
        sol: [
          [null, '2', '5', '10'], [null, '4', '10', '20'], [null, '6', '15', '30'], [null, '8', '20', '40'], [null, '10', '25', '50'],
          [null, '12', '30', '60'], [null, '14', '35', '70'], [null, '16', '40', '80'], [null, '18', '45', '90'], [null, '20', '50', '100']
        ],
        exp: 'Astuce : la table de 10, c’est juste le facteur suivi d’un 0 !' }
    ] },
    { titre: 'Deux astuces pour aller plus vite', ecrans: [
      { t: 'exemple', id: 'tm-astuce4', titre: 'Astuce · La table de 4', enonce: 'Multiplier par 4, c’est comme doubler deux fois de suite ! Essayons avec 4 × 7.',
        etapes: ['Je veux calculer <b>4 × 7</b>.', 'Multiplier par 4 = doubler, puis redoubler.', 'Je double 7 : <span class="calc">7 + 7 = 14</span>.', 'Je redouble 14 : <span class="calc">14 + 14 = 28</span>.', 'Donc <b>4 × 7 = 28</b>.'],
        pourquoi: { q: 'Pourquoi « doubler deux fois » donne-t-il bien × 4 ?', choix: ['Parce que 2 × 2 = 4, donc doubler deux fois revient à multiplier par 4', 'Parce que 4 est un nombre pair', 'Ça marche seulement avec 7'], bon: 0,
          exp: 'Exactement ! 2 × 2 = 4, donc doubler deux fois équivaut à multiplier par 4.' } },
      { t: 'tableau', id: 'tm-grille-moyennes', titre: 'À toi de compléter !', q: 'Remplis le tableau des tables de 3, 4 et 6.',
        entetes: ['×', '3', '4', '6'],
        lignes: [
          [1, null, null, null], [2, null, null, null], [3, null, null, null], [4, null, null, null], [5, null, null, null],
          [6, null, null, null], [7, null, null, null], [8, null, null, null], [9, null, null, null], [10, null, null, null]
        ],
        sol: [
          [null, '3', '4', '6'], [null, '6', '8', '12'], [null, '9', '12', '18'], [null, '12', '16', '24'], [null, '15', '20', '30'],
          [null, '18', '24', '36'], [null, '21', '28', '42'], [null, '24', '32', '48'], [null, '27', '36', '54'], [null, '30', '40', '60']
        ] },
      { t: 'qcm', id: 'tm-qcm-6x7', titre: 'Vérifions', q: '6 × 7 =', choix: ['42', '48', '36'], bon: 0,
        indice: 'Pense à 6 × 6 = 36, puis ajoute encore un 6.', exp: '6 × 7 = 42.' },
      { t: 'qcm', id: 'tm-qcm-4x9', titre: 'Encore une', q: '4 × 9 =', choix: ['32', '36', '40'], bon: 1,
        indice: 'Utilise l’astuce : double 9 (= 18), puis redouble (= 36).', exp: '4 × 9 = 36.' }
    ] },
    { titre: 'Les tables qui piquent : 7, 8, 9', ecrans: [
      { t: 'exemple', id: 'tm-astuce9', titre: 'Astuce · La table de 9 sur tes doigts', enonce: 'Lève tes 10 doigts devant toi. Pour calculer <b>9 × 6</b>, baisse ton <b>6ᵉ doigt</b> en partant de la gauche.',
        etapes: ['Je lève mes 10 doigts, et je baisse le 6ᵉ doigt.', 'Je compte les doigts <b>avant</b> celui qui est baissé : il y en a <b>5</b>. Ce sont les dizaines : 50.', 'Je compte les doigts <b>après</b> : il y en a <b>4</b>. Ce sont les unités : 4.', 'Résultat : <span class="calc">50 + 4 = 54</span>. Donc <b>9 × 6 = 54</b>.'],
        pourquoi: { q: 'Pourquoi cette astuce marche-t-elle pour la table de 9 ?', choix: ['Parce que 9 = 10 − 1, donc chaque doigt baissé « enlève » une dizaine', 'Parce que 9 est un nombre impair', 'C’est un hasard, ça ne marche pas vraiment'], bon: 0,
          exp: 'Oui ! 9 × n = 10 × n − n, et l’astuce des doigts fait exactement ce calcul sans s’en rendre compte.' } },
      { t: 'rappel', titre: 'Les tables difficiles, sans réfléchir', cartes: [
        { q: '7 × 8', r: '<b>56</b>' },
        { q: '9 × 6', r: '<b>54</b>' },
        { q: '8 × 8', r: '<b>64</b>' },
        { q: '9 × 9', r: '<b>81</b>' },
        { q: '7 × 9', r: '<b>63</b>' },
        { q: '7 × 7', r: '<b>49</b>' }] },
      { t: 'qcm', id: 'tm-commutativite', titre: 'Un résultat pour deux calculs', q: 'Tu sais que 7 × 8 = 56. Que vaut alors 8 × 7 ?', choix: ['56', '64', '48'], bon: 0,
        indice: 'Changer l’ordre des facteurs ne change pas le résultat : c’est la commutativité.',
        exp: '8 × 7 = 56 aussi ! Dans une multiplication, on peut échanger l’ordre des facteurs sans changer le résultat.' },
      { t: 'relier', id: 'tm-relier', titre: 'Mélange final', q: 'Relie chaque calcul à son résultat.',
        g: ['6 × 7', '9 × 8', '7 × 7', '8 × 6', '9 × 9', '7 × 9'], d: ['63', '48', '81', '42', '72', '49'],
        paires: [[0, 3], [1, 4], [2, 5], [3, 1], [4, 2], [5, 0]],
        indice: 'Calcule chaque produit un par un, puis cherche-le dans l’autre colonne.' },
      { t: 'saisie', id: 'tm-final', titre: 'Dernier défi', q: 'Calcule ces trois produits, sans aide cette fois.',
        champs: [{ l: '6 × 9 =', r: '54' }, { l: '8 × 7 =', r: '56' }, { l: '9 × 8 =', r: '72' }],
        indice: 'Repense aux tables difficiles que tu viens de revoir.',
        exp: '6 × 9 = 54, 8 × 7 = 56, 9 × 8 = 72. Bravo, tu maîtrises les tables difficiles !', revoir: 'tm-commutativite' }
    ] }
  ]
});
