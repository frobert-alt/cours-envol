ENVOL.lancer({
  id: 'maths-c5-f2', fiche: 'Fiche 2', titre: 'Ordre de grandeur', chapitre: 'Maths · Chapitre 5 · Addition et soustraction', duree: 15, retour: '../index.html#maths',
  objectifs: [['Arrondir', 'un nombre au nombre rond le plus proche'], ['Estimer', 'un résultat sans faire le calcul exact'], ['Vérifier', 'si un résultat est possible']],
  explique: { mots: ['arrondir', 'ordre de grandeur', 'vérifier'], aide: 'Par exemple : « Pour 19 + 49, j’arrondis… »' },
  etapes: [
    { titre: 'Arrondir', ecrans: [
      { t: 'rappel', titre: 'Je me souviens de la fiche 1 ?', cartes: [
        { q: '6,3 + 8,9 = ?', r: '15,2 (virgule sous virgule)' },
        { q: 'Le résultat d’une soustraction s’appelle…', r: 'la différence' },
        { q: 'Dans une addition, peut-on changer l’ordre des termes ?', r: 'Oui ! La somme ne change pas.' }] },
      { t: 'mots', cartes: [
        { q: '<b class="c1">arrondir</b>', r: 'Remplacer un nombre par le <b>nombre rond</b> le plus proche (dizaine, centaine…).' },
        { q: '<b class="c2">ordre de grandeur</b>', r: 'Un résultat <b>proche</b> et facile à calculer, qui donne une idée du vrai résultat.' },
        { q: '<b class="c3">estimer</b>', r: 'Trouver un résultat approché, sans calcul exact.' }] },
      { t: 'exemple', id: 'ex-arrondi', titre: '19 + 49 sans calculer', enonce: 'Quel est l’ordre de grandeur de <span class="calc">19 + 49</span> ?',
        schema: { droite: { min: 40, max: 50, pas: 1, points: [{ v: 49, l: '49' }], aria: '49 est placé tout près de 50' } },
        etapes: ['Sur la droite, <b>49</b> est entre 40 et 50, <b>tout près de 50</b> → j’arrondis à <b>50</b>.', 'De la même façon, <b>19</b> est tout près de <b>20</b>.',
          'Je calcule avec les nombres ronds : <span class="calc">20 + 50 = 70</span>.', 'L’ordre de grandeur de 19 + 49 est <b>70</b>. (Le vrai résultat est 68 : c’est très proche !)'],
        pourquoi: { q: 'Pourquoi 70 est-il un bon ordre de grandeur ?', choix: ['Parce qu’il est très proche du vrai résultat 68', 'Parce que 70 est le plus grand choix', 'Parce que ça finit par 0'], bon: 0, exp: 'Oui : un ordre de grandeur doit être proche du vrai résultat et facile à calculer.' } },
      { t: 'qcm', id: 'f2-arr', titre: 'À toi d’arrondir', q: 'Arrondis <b>712</b> à la centaine la plus proche.', schema: { droite: { min: 700, max: 800, pas: 10, points: [{ v: 712, l: '712' }] } },
        choix: ['700', '710', '800'], bon: 0, indice: 'Sur la droite, 712 est-il plus près de 700 ou de 800 ?', exp: '712 est tout près de 700 : on arrondit à 700.', revoir: 'ex-arrondi' }
    ] },
    { titre: 'Exercice 1 · Le meilleur ordre de grandeur', ecrans: [
      { t: 'qcm', id: 'f2-e1a', titre: 'a) 19 + 49', q: 'Sans calculer, choisis le meilleur ordre de grandeur de <span class="calc">19 + 49</span>.', choix: ['50', '70', '60'], bon: 1,
        indice: 'Arrondis 19 et 49 à la dizaine.', exp: '20 + 50 = 70.', revoir: 'ex-arrondi' },
      { t: 'qcm', id: 'f2-e1b', titre: 'b) 712 − 504', q: 'Sans calculer : <span class="calc">712 − 504</span> ≈ ?', choix: ['300', '200', '1 200'], bon: 1,
        indice: '712 ≈ 700 et 504 ≈ 500.', exp: '700 − 500 = 200. (1 200, ce serait une addition !)', revoir: 'ex-arrondi' },
      { t: 'qcm', id: 'f2-e1c', titre: 'c) 282 + 394', q: 'Sans calculer : <span class="calc">282 + 394</span> ≈ ?', choix: ['500', '600', '700'], bon: 2,
        indice: '282 ≈ 300 et 394 ≈ 400.', exp: '300 + 400 = 700.', revoir: 'ex-arrondi' },
      { t: 'qcm', id: 'f2-e1d', titre: 'd) 785 − 283', q: 'Sans calculer : <span class="calc">785 − 283</span> ≈ ?', choix: ['600', '500', '400'], bon: 1,
        indice: '785 ≈ 800 et 283 ≈ 300.', exp: '800 − 300 = 500.', revoir: 'ex-arrondi' },
      { t: 'qcm', id: 'f2-e1e', titre: 'e) 347,32 + 59,29', q: 'Sans calculer : <span class="calc">347,32 + 59,29</span> ≈ ?', choix: ['300', '400', '500'], bon: 1,
        indice: 'Oublie ce qu’il y a après la virgule : 347 ≈ 350 et 59 ≈ 60.', exp: '350 + 60 = 410, donc environ 400.', revoir: 'ex-arrondi' },
      { t: 'qcm', id: 'f2-e1f', titre: 'f) 978 − 299', q: 'Sans calculer : <span class="calc">978 − 299</span> ≈ ?', choix: ['600', '200', '700'], bon: 2,
        indice: '978 ≈ 1 000 et 299 ≈ 300.', exp: '1 000 − 300 = 700.', revoir: 'ex-arrondi' }
    ] },
    { titre: 'Exercice 2 · Associer', ecrans: [
      { t: 'relier', id: 'f2-e2', titre: 'Exercice 2 · Chaque opération avec son ordre de grandeur', q: 'Relie chaque opération à l’ordre de grandeur de son résultat. Un ordre de grandeur peut servir <b>plusieurs fois</b>.', multi: true,
        g: ['378,9 + 1 639,6', '127 402 − 68 389', '138,9 − 42,9', '185 083 + 21 045', '2 796,36 − 789,55', '71,4 + 27,8', '579,96 − 83,21'],
        d: ['100', '500', '2 000', '60 000', '200 000'], paires: [[0, 2], [1, 3], [2, 0], [3, 4], [4, 2], [5, 0], [6, 1]],
        indices: { 0: '378,9 ≈ 400 et 1 639,6 ≈ 1 600 : 400 + 1 600 = ?', 1: '127 402 ≈ 130 000 et 68 389 ≈ 70 000 : 130 000 − 70 000 = ?', 2: '138,9 ≈ 140 et 42,9 ≈ 40 : 140 − 40 = ?',
          3: '185 083 ≈ 185 000 et 21 045 ≈ 21 000 : environ 206 000. Quel nombre rond est le plus proche ?', 4: '2 796,36 ≈ 2 800 et 789,55 ≈ 800 : 2 800 − 800 = ?', 5: '71,4 ≈ 70 et 27,8 ≈ 30 : 70 + 30 = ?', 6: '579,96 ≈ 580 et 83,21 ≈ 80 : 580 − 80 = ?' },
        exp: 'Bravo ! On arrondit chaque nombre, puis on calcule avec les nombres ronds.' },
      { t: 'qcm', id: 'f2-verif', titre: 'À quoi ça sert ?', q: 'Léa calcule <span class="calc">378,9 + 1 639,6</span> et trouve <b>5 418,5</b>. Est-ce possible ?',
        choix: ['Oui, c’est sûrement juste', 'Non : l’ordre de grandeur est 2 000, elle s’est trompée', 'On ne peut pas savoir'], bon: 1,
        indice: 'Quel ordre de grandeur as-tu trouvé pour ce calcul juste avant ?', exp: '400 + 1 600 = 2 000. 5 418,5 est bien trop loin : il y a une erreur. L’ordre de grandeur sert à <b>vérifier</b> !' },
      { t: 'qcm', id: 'f2-rec', type: 'Je me souviens', titre: 'Fiche 1 · Sans regarder !', q: 'Pour calculer <span class="calc">14,7 + 2,75</span>, que dois-tu faire d’abord ?',
        choix: ['Aligner les virgules (14,70 + 2,75)', 'Aligner les chiffres à droite', 'Enlever les virgules'], bon: 0,
        indice: 'Souviens-toi de la règle d’or de la fiche 1.', exp: 'Virgule sous virgule : 14,70 + 2,75 = 17,45.' }
    ] }
  ]
});
