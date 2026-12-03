ENVOL.lancer({
  id: 'maths-c5-f4', fiche: 'Fiche 4', titre: 'Organisation d’un calcul', chapitre: 'Maths · Chapitre 5 · Addition et soustraction', duree: 20, retour: '../index.html#maths',
  objectifs: [['Calculer', 'de gauche à droite une suite de + et de −'], ['Repérer', 'les parenthèses et les calculer d’abord'], ['Organiser', 'un long calcul étape par étape']],
  explique: { mots: ['de gauche à droite', 'parenthèses d’abord', 'étape par étape'], aide: 'Par exemple : « Dans 10 − 4 + 2, je commence par… »' },
  etapes: [
    { titre: 'Sans parenthèses', ecrans: [
      { t: 'rappel', titre: 'Je me souviens ?', cartes: [
        { q: '35 − 17 = ?', r: '18' },
        { q: 'Ordre de grandeur de 19 + 49 ?', r: '20 + 50 = 70' },
        { q: 'Léa a 15 € de plus que Tom, qui a 20 €. Léa a… ?', r: '20 + 15 = 35 € (Léa = la grande barre)' }] },
      { t: 'mots', cartes: [
        { q: 'les <b class="c2">parenthèses</b> ( )', r: 'Elles entourent un calcul à faire <b>en premier</b>.' },
        { q: '<b class="c1">de gauche à droite</b>', r: 'Dans le sens de la lecture, un calcul après l’autre.' },
        { q: 'une <b class="c3">étape</b> de calcul', r: 'Une ligne où l’on a fait <b>un seul</b> petit calcul.' }] },
      { t: 'exemple', id: 'ex-gd', titre: 'Le piège de 10 − 4 + 2', enonce: 'Sans parenthèses, avec seulement des + et des −, on calcule <b>de gauche à droite</b>.',
        etapes: ['<span class="calc"><span class="surl">10 − 4</span> + 2</span> → je commence à gauche : 10 − 4 = 6.', '<span class="calc"><span class="surl">6 + 2</span></span> = 8.', 'Résultat : <b>10 − 4 + 2 = 8</b>.',
          '⚠️ Si on commençait par 4 + 2, on ferait 10 − 6 = 4 : <b>faux</b> !'],
        pourquoi: { q: 'Pourquoi ne peut-on pas commencer par 4 + 2 ?', choix: ['Parce que le − ne concerne que le 4 : on enlève 4, puis on ajoute 2', 'Parce que 4 + 2 est trop facile', 'On peut, c’est pareil'], bon: 0,
          exp: 'Exactement. Pense à ton porte-monnaie : 10 €, tu dépenses 4 €, puis on te donne 2 €. Il te reste 8 €.' } },
      { t: 'pas', id: 'f4-A', titre: 'Exercice 1 · A', q: 'Calcule de gauche à droite, une étape à la fois.', expr: 'A = 37 + 46 − 12 + 5 − 54',
        etapes: [{ consigne: 'Étape 1 :', calc: '37 + 46', r: '83', ligne: 'A = 83 − 12 + 5 − 54' }, { consigne: 'Étape 2 :', calc: '83 − 12', r: '71', ligne: 'A = 71 + 5 − 54' },
          { consigne: 'Étape 3 :', calc: '71 + 5', r: '76', ligne: 'A = 76 − 54' }, { consigne: 'Étape 4 :', calc: '76 − 54', r: '22', ligne: '<b>A = 22</b>' }], exp: 'A = 22.', revoir: 'ex-gd' },
      { t: 'pas', id: 'f4-B', titre: 'Exercice 1 · B', q: 'Même méthode avec des virgules (virgule sous virgule dans ta tête).', expr: 'B = 25,75 + 6,91 − 2,52 + 5,2 − 0,59',
        etapes: [{ consigne: 'Étape 1 :', calc: '25,75 + 6,91', r: '32,66', ligne: 'B = 32,66 − 2,52 + 5,2 − 0,59' }, { consigne: 'Étape 2 :', calc: '32,66 − 2,52', r: '30,14', ligne: 'B = 30,14 + 5,2 − 0,59' },
          { consigne: 'Étape 3 :', calc: '30,14 + 5,2', r: '35,34', ligne: 'B = 35,34 − 0,59', indice: '5,2 = 5,20' }, { consigne: 'Étape 4 :', calc: '35,34 − 0,59', r: '34,75', ligne: '<b>B = 34,75</b>' }], exp: 'B = 34,75.', revoir: 'ex-gd' },
      { t: 'pas', id: 'f4-C', titre: 'Exercice 1 · C', q: 'Encore de gauche à droite.', expr: 'C = 7,4 − 1,1 + 7,7 − 12,8 + 2,1 − 1,3',
        etapes: [{ consigne: 'Étape 1 :', calc: '7,4 − 1,1', r: '6,3', ligne: 'C = 6,3 + 7,7 − 12,8 + 2,1 − 1,3' }, { consigne: 'Étape 2 :', calc: '6,3 + 7,7', r: '14', ligne: 'C = 14 − 12,8 + 2,1 − 1,3' },
          { consigne: 'Étape 3 :', calc: '14 − 12,8', r: '1,2', ligne: 'C = 1,2 + 2,1 − 1,3' }, { consigne: 'Étape 4 :', calc: '1,2 + 2,1', r: '3,3', ligne: 'C = 3,3 − 1,3' },
          { consigne: 'Étape 5 :', calc: '3,3 − 1,3', r: '2', ligne: '<b>C = 2</b>' }], exp: 'C = 2.', revoir: 'ex-gd' },
      { t: 'saisie', id: 'f4-D', titre: 'Exercice 1 · D · Toute seule !', q: '<span class="calc">D = 43 − 13 + 17 − 34 + 19 + 6</span><br>Écris tes étapes sur ton cahier, puis donne le résultat.',
        champs: [{ l: 'D =', r: '38' }], indice: 'De gauche à droite : 43 − 13 = 30, puis 30 + 17 = …', exp: '30 → 47 → 13 → 32 → 38. D = 38.', revoir: 'ex-gd' }
    ] },
    { titre: 'Avec parenthèses', ecrans: [
      { t: 'exemple', id: 'ex-par', titre: 'Les parenthèses passent devant', enonce: 'Calculons <span class="calc">B = 6,8 − <span class="paren">(3 + 0,1)</span></span>.',
        etapes: ['Je repère les parenthèses : <span class="paren">(3 + 0,1)</span>.', 'Je les calcule <b>d’abord</b> : 3 + 0,1 = 3,1.', 'Je réécris : <span class="calc">B = 6,8 − 3,1</span>.', '<span class="calc">B = 3,7</span>'],
        pourquoi: { q: 'Que se passerait-il sans les parenthèses : 6,8 − 3 + 0,1 ?', choix: ['On trouverait 3,9 : un autre résultat !', 'Pareil : 3,7', 'On ne pourrait pas calculer'], bon: 0,
          exp: 'Oui : 6,8 − 3 = 3,8 puis 3,8 + 0,1 = 3,9. Les parenthèses changent le résultat, il faut les respecter.' } },
      { t: 'saisie', id: 'f4-2A', titre: 'Exercice 2 · A', q: '<span class="calc">A = 27 − 13 + 20</span> (pas de parenthèses : de gauche à droite)', champs: [{ l: 'A =', r: '34' }],
        indice: '27 − 13 d’abord.', exp: '27 − 13 = 14, puis 14 + 20 = 34.', revoir: 'ex-gd' },
      { t: 'pas', id: 'f4-2C', titre: 'Exercice 2 · C', q: 'Parenthèses d’abord !', expr: 'C = <span class="paren">(12 + 5)</span> − 0,6',
        etapes: [{ consigne: 'Les parenthèses :', calc: '12 + 5', r: '17', ligne: 'C = 17 − 0,6' }, { consigne: 'Puis :', calc: '17 − 0,6', r: '16,4', ligne: '<b>C = 16,4</b>', indice: '17 = 17,0. 17,0 − 0,6 = ?' }], exp: 'C = 16,4.', revoir: 'ex-par' },
      { t: 'pas', id: 'f4-2D', titre: 'Exercice 2 · D', q: 'Deux paires de parenthèses : on calcule les deux, puis le reste.', expr: 'D = <span class="paren">(9 − 6)</span> + <span class="paren">(10 − 7)</span>',
        etapes: [{ consigne: '1res parenthèses :', calc: '9 − 6', r: '3', ligne: 'D = 3 + <span class="paren">(10 − 7)</span>' }, { consigne: '2es parenthèses :', calc: '10 − 7', r: '3', ligne: 'D = 3 + 3' },
          { consigne: 'Pour finir :', calc: '3 + 3', r: '6', ligne: '<b>D = 6</b>' }], exp: 'D = 6.', revoir: 'ex-par' },
      { t: 'pas', id: 'f4-2E', titre: 'Exercice 2 · E', q: 'Parenthèses d’abord, puis de gauche à droite.', expr: 'E = 12 − <span class="paren">(5,5 − 3)</span> − 0,4',
        etapes: [{ consigne: 'Les parenthèses :', calc: '5,5 − 3', r: '2,5', ligne: 'E = 12 − 2,5 − 0,4' }, { consigne: 'De gauche à droite :', calc: '12 − 2,5', r: '9,5', ligne: 'E = 9,5 − 0,4' },
          { consigne: 'Pour finir :', calc: '9,5 − 0,4', r: '9,1', ligne: '<b>E = 9,1</b>' }], exp: 'E = 9,1.', revoir: 'ex-par' },
      { t: 'saisie', id: 'f4-2F', titre: 'Exercice 2 · F · Toute seule !', q: '<span class="calc">F = (36 − 6) + (17 − 12)</span>', champs: [{ l: 'F =', r: '35' }],
        indice: 'Calcule chaque parenthèse : (36 − 6) = 30 et (17 − 12) = …', exp: '30 + 5 = 35.', revoir: 'ex-par' },
      { t: 'saisie', id: 'f4-2B', titre: 'Exercice 2 · B · Je me souviens', q: 'Sans regarder l’exemple : <span class="calc">B = 6,8 − (3 + 0,1)</span>', champs: [{ l: 'B =', r: '3,7' }],
        indice: 'Que calcule-t-on en premier ?', exp: '6,8 − 3,1 = 3,7.', revoir: 'ex-par' }
    ] },
    { titre: 'Les défis', ecrans: [
      { t: 'exemple', id: 'ex-poupee', titre: 'Des parenthèses dans des parenthèses', enonce: 'Comme des poupées russes : on ouvre d’abord la plus <b>petite</b>, celle du milieu. Exemple : <span class="calc">20 − (9 − <span class="paren">(3 + 1)</span>)</span>',
        etapes: ['Les parenthèses <b>les plus à l’intérieur</b> : 3 + 1 = 4.', '<span class="calc">20 − <span class="paren">(9 − 4)</span></span> → 9 − 4 = 5.', '<span class="calc">20 − 5 = 15</span>'],
        pourquoi: { q: 'Par où commence-t-on ?', choix: ['Par les parenthèses les plus à l’intérieur', 'Par la gauche', 'Par le plus grand nombre'], bon: 0, exp: 'Oui : de l’intérieur vers l’extérieur.' } },
      { t: 'pas', id: 'f4-2G', titre: 'Exercice 2 · G', q: 'Attention, il y a une multiplication ! Ordre : parenthèses, puis ×, puis − .', expr: 'G = 3 × <span class="paren">(4 + 3)</span> − <span class="paren">(2 + 4)</span>',
        etapes: [{ consigne: '1res parenthèses :', calc: '4 + 3', r: '7', ligne: 'G = 3 × 7 − <span class="paren">(2 + 4)</span>' }, { consigne: '2es parenthèses :', calc: '2 + 4', r: '6', ligne: 'G = 3 × 7 − 6' },
          { consigne: 'La multiplication :', calc: '3 × 7', r: '21', ligne: 'G = 21 − 6', indice: '3 fois 7, c’est 7 + 7 + 7.' }, { consigne: 'Pour finir :', calc: '21 − 6', r: '15', ligne: '<b>G = 15</b>' }], exp: 'G = 15.', revoir: 'ex-par' },
      { t: 'saisie', id: 'f4-2H', titre: 'Exercice 2 · H', q: '<span class="calc">H = 15 − (4 − 3) + 13</span>', champs: [{ l: 'H =', r: '27' }],
        indice: 'Parenthèses : (4 − 3) = 1. Puis de gauche à droite : 15 − 1 + 13.', exp: '15 − 1 = 14, puis 14 + 13 = 27.', revoir: 'ex-par' },
      { t: 'pas', id: 'f4-2I', titre: 'Exercice 2 · I · Les poupées russes', q: 'Commence par les parenthèses les plus à l’intérieur.', expr: 'I = 25 − (13 − <span class="paren">(2 + 4)</span>)',
        etapes: [{ consigne: 'Tout à l’intérieur :', calc: '2 + 4', r: '6', ligne: 'I = 25 − <span class="paren">(13 − 6)</span>' }, { consigne: 'Les parenthèses suivantes :', calc: '13 − 6', r: '7', ligne: 'I = 25 − 7' },
          { consigne: 'Pour finir :', calc: '25 − 7', r: '18', ligne: '<b>I = 18</b>' }], exp: 'I = 18.', revoir: 'ex-poupee' },
      { t: 'qcm', id: 'f4-rec', type: 'Je me souviens', titre: 'Fiche 3 · Sans regarder !', q: 'Arthur a 10 € de moins que Louise. Arthur a 52 €. Quelle opération pour trouver l’argent de Louise ?',
        choix: ['52 − 10', '52 + 10'], bon: 1, indice: 'Qui a la grande barre ?', exp: 'Louise a plus (Arthur a moins) : on cherche la grande barre → 52 + 10 = 62 €.' }
    ] }
  ]
});
