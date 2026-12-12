ENVOL.lancer({
  id: 'maths-c4-ex25-37', fiche: 'Ex. 25 et 37 p. 70-71', titre: 'Multiplier deux nombres décimaux', chapitre: 'Maths · Chapitre 4 · Multiplication de nombres décimaux', duree: 20, retour: '../index.html#maths',
  objectifs: [['Estimer', 'un ordre de grandeur avant de calculer'], ['Calculer', 'une multiplication posée sans les virgules'], ['Placer', 'la virgule en comptant les chiffres après la virgule']],
  explique: { mots: ['ordre de grandeur', 'sans les virgules', 'je compte les chiffres après la virgule'], aide: 'Par exemple : « Pour 9,4 × 3,7, je calcule d’abord 94 × 37 sans les virgules, puis… »' },
  etapes: [
    { titre: 'La méthode', ecrans: [
      { t: 'rappel', titre: 'Je me souviens ?', cartes: [
        { q: '7 × 8 = ?', r: '56' },
        { q: 'Arrondis 48,07 à la dizaine.', r: '50' },
        { q: 'Combien de chiffres après la virgule dans 4,27 ?', r: '2 chiffres : le 2 et le 7.' },
        { q: 'Devine : 0,5 × 1 000 = ?', r: '500. Multiplier par 0,5, c’est prendre la moitié !' }] },
      { t: 'info', id: 'methode-mult', titre: 'Ma méthode en 4 étapes', c: 1, html: `<ol class="etapes">
        <li><b>J’estime</b> un <b>ordre de grandeur</b> : j’arrondis chaque nombre à un nombre simple.</li>
        <li><b>Je pose</b> la multiplication <b>sans les virgules</b>, comme avec des nombres entiers.</li>
        <li><b>Je compte</b> les chiffres après la virgule dans les deux nombres, et j’additionne.</li>
        <li><b>Je place la virgule</b> dans le résultat : autant de chiffres après la virgule. Puis je compare à mon ordre de grandeur.</li></ol>
        <div class="tab-wrap"><table class="tab"><tr><th>2,3</th><th>×</th><th>1,2</th><th>→</th><th class="tot">2,76</th></tr>
        <tr><td class="bg1">1 chiffre</td><td>+</td><td class="bg1">1 chiffre</td><td>=</td><td class="tot"><b>2 chiffres</b> après la virgule</td></tr></table></div>
        <p class="note">Un <b>ordre de grandeur</b>, c’est un résultat « à peu près », facile à calculer de tête. Il sert à repérer une virgule mal placée.</p>` },
      { t: 'exemple', id: 'ex-mult', titre: 'Exemple : 2,3 × 1,2', enonce: 'Regarde la méthode, étape par étape.',
        etapes: ['<b>Ordre de grandeur</b> : 2 × 1 = <b>2</b>. Le résultat sera proche de 2.',
          '<b>Sans les virgules</b> : <span class="calc">23 × 12 = 276</span>.',
          '<b>Je compte</b> : 2,3 a 1 chiffre après la virgule, 1,2 en a 1. 1 + 1 = <b>2 chiffres</b>.',
          '<b>Je place la virgule</b> : 276 → <b>2,76</b>. C’est bien proche de 2 ✔️'],
        pourquoi: { q: 'Pourquoi le résultat n’est pas 27,6 ?', choix: ['27,6 est très loin de l’ordre de grandeur 2', 'Parce qu’on met toujours la virgule à droite', 'Parce que 27,6 est trop petit'], bon: 0, exp: 'Oui ! L’ordre de grandeur 2 montre que 27,6 est faux : la virgule serait mal placée.' } }
    ] },
    { titre: 'Ex. 25 b) et d) p. 70', ecrans: [
      { t: 'qcm', id: 'e25b-og', titre: 'Ex. 25 b) · Ordre de grandeur', q: 'Quel est un bon ordre de grandeur de <span class="calc">304 × 48,07</span> ?',
        choix: ['300 × 50 = 15 000', '300 × 5 = 1 500', '30 × 50 = 1 500'], bon: 0, indice: '304 est proche de 300. 48,07 est proche de quelle dizaine ?', exp: '304 ≈ 300 et 48,07 ≈ 50. Donc 300 × 50 = 15 000.', revoir: 'methode-mult' },
      { t: 'pas', id: 'e25b-calc', titre: 'Ex. 25 b) · Je pose l’opération', q: 'Je calcule <b>4 807 × 304</b> sans les virgules, ligne par ligne.', expr: '48,07 × 304',
        etapes: [{ consigne: 'Ligne des unités (le 4) :', calc: '4 807 × 4', r: '19228', ligne: '4 807 × 4 = 19 228' },
          { consigne: 'Le 0 des dizaines donne une ligne de 0. Ligne des centaines (le 3, donc × 300) :', calc: '4 807 × 300', r: '1442100', ligne: '4 807 × 300 = 1 442 100', indice: '4 807 × 3 = 14 421, puis on ajoute deux 0.' },
          { consigne: 'J’additionne les lignes :', calc: '19 228 + 1 442 100', r: '1461328', ligne: '4 807 × 304 = 1 461 328' },
          { consigne: '48,07 a <b>2</b> chiffres après la virgule, 304 en a <b>0</b>. Place la virgule dans 1 461 328 :', calc: '48,07 × 304', r: '14613,28', ligne: '<b>304 × 48,07 = 14 613,28</b>', indice: '2 + 0 = 2 chiffres après la virgule : …,28' }],
        exp: '14 613,28 est proche de 15 000 ✔️ La virgule est bien placée.', revoir: 'methode-mult' },
      { t: 'qcm', id: 'e25d-og', titre: 'Ex. 25 d) · Ordre de grandeur', q: 'Quel est un bon ordre de grandeur de <span class="calc">982 × 0,46</span> ?',
        choix: ['1 000 × 0,5 = 500', '1 000 × 5 = 5 000', '100 × 0,5 = 50'], bon: 0, indice: '982 est proche de 1 000. Et 0,46 est proche de 0,5.', exp: '982 ≈ 1 000 et 0,46 ≈ 0,5. 1 000 × 0,5 = la moitié de 1 000 = 500.', revoir: 'methode-mult' },
      { t: 'pas', id: 'e25d-calc', titre: 'Ex. 25 d) · Je pose l’opération', q: 'Je calcule <b>982 × 46</b> sans les virgules.', expr: '982 × 0,46',
        etapes: [{ consigne: 'Ligne des unités (le 6) :', calc: '982 × 6', r: '5892', ligne: '982 × 6 = 5 892' },
          { consigne: 'Ligne des dizaines (le 4, donc × 40) :', calc: '982 × 40', r: '39280', ligne: '982 × 40 = 39 280', indice: '982 × 4 = 3 928, puis on ajoute un 0.' },
          { consigne: 'J’additionne :', calc: '5 892 + 39 280', r: '45172', ligne: '982 × 46 = 45 172' },
          { consigne: '0,46 a <b>2</b> chiffres après la virgule. Place la virgule dans 45 172 :', calc: '982 × 0,46', r: '451,72', ligne: '<b>982 × 0,46 = 451,72</b>' }],
        exp: '451,72 est proche de 500 ✔️', revoir: 'methode-mult' },
      { t: 'qcm', id: 'e25-piege', type: 'Je réfléchis', titre: 'Le détective de la virgule', q: 'Tom a trouvé <b>982 × 0,46 = 4 517,2</b>. Comment sait-on tout de suite que c’est faux ?',
        choix: ['4 517,2 est très loin de l’ordre de grandeur 500', 'Il faut toujours 3 chiffres après la virgule', 'On ne peut pas le savoir sans calculatrice'], bon: 0,
        indice: 'Compare 4 517,2 avec ton ordre de grandeur.', exp: 'L’ordre de grandeur (500) trahit l’erreur : Tom a mis 1 chiffre après la virgule au lieu de 2.', revoir: 'methode-mult' }
    ] },
    { titre: 'Ex. 37 p. 71', ecrans: [
      { t: 'qcm', id: 'e37a-nb', titre: 'Ex. 37 a) · Je compte d’abord', q: 'Dans <span class="calc">9,4 × 3,7</span>, combien de chiffres après la virgule aura le résultat ?',
        choix: ['1', '2', '3'], bon: 1, indice: '9,4 : 1 chiffre. 3,7 : combien ?', exp: '1 + 1 = 2 chiffres après la virgule.', revoir: 'methode-mult' },
      { t: 'pas', id: 'e37a', titre: 'Ex. 37 a) · 9,4 × 3,7', q: 'Ordre de grandeur : 9 × 4 = 36. Je calcule <b>94 × 37</b> sans les virgules.', expr: '9,4 × 3,7',
        etapes: [{ consigne: 'Ligne du 7 :', calc: '94 × 7', r: '658', ligne: '94 × 7 = 658' },
          { consigne: 'Ligne du 3 (donc × 30) :', calc: '94 × 30', r: '2820', ligne: '94 × 30 = 2 820' },
          { consigne: 'J’additionne :', calc: '658 + 2 820', r: '3478', ligne: '94 × 37 = 3 478' },
          { consigne: '2 chiffres après la virgule. Place la virgule :', calc: '9,4 × 3,7', r: '34,78', ligne: '<b>9,4 × 3,7 = 34,78</b>' }],
        exp: '34,78 est proche de 36 ✔️', revoir: 'methode-mult' },
      { t: 'pas', id: 'e37b', titre: 'Ex. 37 b) · 3,75 × 5,6', q: 'Ordre de grandeur : 4 × 5 = 20. Je calcule <b>375 × 56</b> sans les virgules.', expr: '3,75 × 5,6',
        etapes: [{ consigne: 'Ligne du 6 :', calc: '375 × 6', r: '2250', ligne: '375 × 6 = 2 250' },
          { consigne: 'Ligne du 5 (donc × 50) :', calc: '375 × 50', r: '18750', ligne: '375 × 50 = 18 750', indice: '375 × 5 = 1 875, puis on ajoute un 0.' },
          { consigne: 'J’additionne :', calc: '2 250 + 18 750', r: '21000', ligne: '375 × 56 = 21 000' },
          { consigne: '3,75 : 2 chiffres, 5,6 : 1 chiffre → <b>3 chiffres</b> après la virgule. Écris le résultat :', calc: '3,75 × 5,6', r: '21', ligne: '21,000 = <b>21</b>', indice: '21 000 avec 3 chiffres après la virgule : 21,000.' }],
        exp: '21,000 = 21 : les 0 à la fin après la virgule ne servent à rien, on les enlève. Et 21 est proche de 20 ✔️', revoir: 'methode-mult' },
      { t: 'pas', id: 'e37c', titre: 'Ex. 37 c) · 9,85 × 4,27', q: 'Ordre de grandeur : 10 × 4 = 40. Je calcule <b>985 × 427</b> : il y a 3 lignes !', expr: '9,85 × 4,27',
        etapes: [{ consigne: 'Ligne du 7 :', calc: '985 × 7', r: '6895', ligne: '985 × 7 = 6 895' },
          { consigne: 'Ligne du 2 (donc × 20) :', calc: '985 × 20', r: '19700', ligne: '985 × 20 = 19 700' },
          { consigne: 'Ligne du 4 (donc × 400) :', calc: '985 × 400', r: '394000', ligne: '985 × 400 = 394 000', indice: '985 × 4 = 3 940, puis on ajoute deux 0.' },
          { consigne: 'J’additionne les 3 lignes :', calc: '6 895 + 19 700 + 394 000', r: '420595', ligne: '985 × 427 = 420 595' },
          { consigne: '2 + 2 = <b>4 chiffres</b> après la virgule. Place la virgule :', calc: '9,85 × 4,27', r: '42,0595', ligne: '<b>9,85 × 4,27 = 42,0595</b>', indice: 'Compte 4 chiffres depuis la droite : 42,0595.' }],
        exp: '42,0595 est proche de 40 ✔️', revoir: 'methode-mult' }
    ] },
    { titre: 'Je récapitule', ecrans: [
      { t: 'relier', id: 'recap-relier', titre: 'Chaque calcul avec son résultat', q: 'Relie chaque multiplication à son résultat. Aide-toi des ordres de grandeur !',
        g: ['304 × 48,07', '982 × 0,46', '9,4 × 3,7', '3,75 × 5,6', '9,85 × 4,27'],
        d: ['42,0595', '21', '14 613,28', '34,78', '451,72'],
        paires: [[0, 2], [1, 4], [2, 3], [3, 1], [4, 0]], indice: 'Calcule l’ordre de grandeur, puis cherche le résultat le plus proche.', exp: 'Bravo, tout est relié !' },
      { t: 'saisie', id: 'recap-og', type: 'Je me souviens · chapitre 5', titre: 'Ordre de grandeur d’une addition', q: 'Comme au chapitre 5 : donne un ordre de grandeur de <span class="calc">198 + 302</span>.', champs: [{ l: 'Environ', r: '500' }],
        indice: '198 ≈ 200 et 302 ≈ 300.', exp: '200 + 300 = 500.' },
      { t: 'saisie', id: 'recap-tab', type: 'Je me souviens · tables', titre: 'Petit défi des tables', q: '<span class="calc">6 × 7 = ?</span>', champs: [{ l: 'Résultat :', r: '42' }], indice: '6 × 7 = 7 × 6. Pense à 5 × 7 = 35, plus 7.', exp: '6 × 7 = 42.' },
      { t: 'info', id: 'cahier', titre: 'Dans ton cahier', c: 2, html: `<p>Pour chaque calcul, écris <b>l’ordre de grandeur</b>, puis <b>pose l’opération</b> en colonnes :</p>
        <ul><li>25 b) 304 × 48,07 ≈ 15 000 → <b>14 613,28</b></li><li>25 d) 982 × 0,46 ≈ 500 → <b>451,72</b></li>
        <li>37 a) 9,4 × 3,7 = <b>34,78</b></li><li>37 b) 3,75 × 5,6 = <b>21</b></li><li>37 c) 9,85 × 4,27 = <b>42,0595</b></li></ul>
        <p class="note">Pour papa : piège fréquent = placer la virgule « à l’œil ». Demande-lui toujours : « Combien de chiffres après la virgule en tout ? » puis « C’est proche de ton ordre de grandeur ? ». La ligne du 0 (dans × 304) peut être écrite avec des 0 ou sautée en décalant.</p>` }
    ] }
  ]
});
