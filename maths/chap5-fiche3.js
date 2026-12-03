ENVOL.lancer({
  id: 'maths-c5-f3', fiche: 'Fiche 3', titre: 'Les problèmes', chapitre: 'Maths · Chapitre 5 · Addition et soustraction', duree: 20, retour: '../index.html#maths',
  objectifs: [['Dessiner', 'un schéma en barres pour comprendre un problème'], ['Choisir', 'entre addition et soustraction sans se faire piéger'], ['Compléter', 'un tableau avec des totaux']],
  explique: { mots: ['schéma en barres', 'de plus / de moins', 'phrase réponse'], aide: 'Par exemple : « Le père de Paul a 29 ans de plus, donc je dessine… »' },
  etapes: [
    { titre: 'La méthode des barres', ecrans: [
      { t: 'rappel', titre: 'Je me souviens ?', cartes: [
        { q: 'Ordre de grandeur de 712 − 504 ?', r: '700 − 500 = 200' },
        { q: 'La différence entre 35 et 17 ?', r: '35 − 17 = 18' },
        { q: 'Devine : « Tom a 5 € de plus que Léa ». Qui a le plus ?', r: 'Tom ! On va apprendre à le dessiner.' }] },
      { t: 'mots', cartes: [
        { q: '« de <b class="c1">plus</b> que »', r: 'Celui dont on parle a <b>plus</b> : sa barre est la plus longue.' },
        { q: '« de <b class="c3">moins</b> que »', r: 'Celui dont on parle a <b>moins</b> : sa barre est la plus courte.' },
        { q: 'l’<b class="c2">écart</b>', r: 'La différence entre la grande et la petite barre.' },
        { q: 'la <b class="c4">phrase réponse</b>', r: 'Une phrase qui répond à la question, avec l’unité (ans, €, km…).' }] },
      { t: 'info', id: 'methode', titre: 'Ma méthode en 4 étapes', c: 1, html: `<ol class="etapes">
        <li><b>Je lis</b> et je souligne la question.</li><li><b>Je dessine</b> deux barres : qui a le plus ? qui a le moins ?</li>
        <li><b>Je choisis</b> : je cherche la grande barre → <b>+</b> · je cherche la petite barre → <b>−</b></li><li><b>Je calcule</b> et j’écris une <b>phrase réponse</b>.</li></ol>` },
      { t: 'exemple', id: 'ex-barres', titre: 'Problème a) · Le piège du « de plus »', enonce: 'Le père de Paul a 42 ans. Il a 29 ans <b>de plus</b> que Paul. Quel est l’âge de Paul ?',
        schema: { barres: { lignes: [{ nom: 'Père', parts: [{ v: '42 ans', w: 42, c: 'bg2' }] }, { nom: 'Paul', parts: [{ v: '?', w: 13, q: true }, { v: '29 ans d’écart', w: 29, c: 'bg4' }] }], aria: 'La barre du père mesure 42. La barre de Paul est plus courte de 29.' } },
        etapes: ['Qui a le plus ? <b>Le père</b> (il a 29 ans de plus) : c’est la grande barre, 42.', 'Paul a donc <b>moins</b> : sa barre est plus courte de 29.',
          'Je cherche la <b>petite barre</b> → soustraction : <span class="calc">42 − 29 = 13</span>.', 'Phrase réponse : <b>Paul a 13 ans.</b> (Logique : un enfant est plus jeune que son père ✔️)'],
        pourquoi: { q: 'Pourquoi fait-on une soustraction alors que l’énoncé dit « de plus » ?', choix: ['Parce qu’on cherche la plus petite barre (Paul)', 'Parce que « de plus » veut toujours dire −', 'Au hasard'], bon: 0,
          exp: 'Oui ! On ne choisit pas l’opération avec les mots « plus » ou « moins », mais avec le schéma : quelle barre cherche-t-on ?' } }
    ] },
    { titre: 'Exercice 1 · Les problèmes', ecrans: [
      { t: 'saisie', id: 'f3-b', titre: 'Problème b)', q: 'Tom a 85 euros. Léa a 15,3 euros de plus. De quelle somme d’argent dispose Léa ?',
        schema: { barres: { lignes: [{ nom: 'Tom', parts: [{ v: '85 €', w: 85, c: 'bg3' }] }, { nom: 'Léa', parts: [{ v: '85 €', w: 85, c: 'bg3' }, { v: '15,3', w: 15.3, c: 'bg4' }] }] } },
        champs: [{ l: 'Léa a', r: '100,3', u: '€' }], indice: 'Léa a plus que Tom : on cherche la grande barre → addition. 85 + 15,3 = ?',
        exp: '85 + 15,3 = 100,3. <b>Léa dispose de 100,30 €.</b>', revoir: 'ex-barres' },
      { t: 'qcm', id: 'f3-c1', titre: 'Problème c) · D’abord, qui a le plus ?', q: 'Arthur a 103 euros <b>de moins</b> que Louise. Arthur a 52 euros. <br>Qui a la plus grande barre ?',
        choix: ['Arthur', 'Louise'], bon: 1, indice: 'Arthur a « de moins » : sa barre est plus courte ou plus longue ?', exp: 'Arthur a moins, donc Louise a plus : la grande barre est celle de Louise.', revoir: 'ex-barres' },
      { t: 'saisie', id: 'f3-c2', titre: 'Problème c) · Combien Louise a-t-elle ?', q: 'Arthur a 103 euros de moins que Louise. Arthur a 52 euros. Combien Louise a-t-elle ?',
        schema: { barres: { lignes: [{ nom: 'Louise', parts: [{ v: '?', w: 155, q: true }] }, { nom: 'Arthur', parts: [{ v: '52 €', w: 52, c: 'bg3' }, { v: '103 € d’écart', w: 103, c: 'bg4' }] }] } },
        champs: [{ l: 'Louise a', r: '155', u: '€' }], indice: 'On cherche la grande barre (Louise) : petite barre + écart.', exp: '52 + 103 = 155. <b>Louise a 155 €.</b> Le piège : « de moins » mais c’est une addition !', revoir: 'ex-barres' },
      { t: 'saisie', id: 'f3-d', titre: 'Problème d)', q: 'Aujourd’hui, j’ai parcouru 393 km, c’est 54 km <b>de moins</b> qu’hier. Combien de km avais-je parcourus hier ?',
        champs: [{ l: 'Hier :', r: '447', u: 'km' }], indice: 'Dessine dans ta tête : aujourd’hui = moins. Hier = la grande barre. Grande barre = petite + écart.',
        exp: '393 + 54 = 447. <b>Hier, j’avais parcouru 447 km.</b>', revoir: 'ex-barres' },
      { t: 'saisie', id: 'f3-e', titre: 'Problème e) · En deux temps', q: '« J’ai 46,55 € de plus que toi » dit Paul à Eric. « Et moi, j’ai 17 € de moins que Paul » dit Edouard à Paul. Eric possède 320,50 €. Calcule la somme de Paul, puis celle d’Edouard.',
        schema: { barres: { lignes: [{ nom: 'Eric', parts: [{ v: '320,50 €', w: 320, c: 'bg3' }] }, { nom: 'Paul', parts: [{ v: '320,50 €', w: 320, c: 'bg3' }, { v: '+46,55', w: 46, c: 'bg4' }] }, { nom: 'Edouard', parts: [{ v: '?', w: 350, q: true }, { v: '−17', w: 17, c: 'bg1' }] }] } },
        champs: [{ l: 'Paul a', r: '367,05', u: '€' }, { l: 'Edouard a', r: '350,05', u: '€' }],
        indice: 'Paul a plus qu’Eric : 320,50 + 46,55. Puis Edouard a moins que Paul : résultat de Paul − 17.', exp: 'Paul : 320,50 + 46,55 = 367,05 €. Edouard : 367,05 − 17 = 350,05 €.', revoir: 'ex-barres' },
      { t: 'pas', id: 'f3-f', titre: 'Problème f) · Ce qu’il doit encore', q: 'M. Cuisin me devait 45,73 €. Il m’a remboursé 14,88 €, puis 12,06 €, et enfin 10,67 €. Combien me doit-il encore ? Enlève les remboursements un par un.',
        expr: '45,73 − 14,88 − 12,06 − 10,67',
        etapes: [
          { consigne: '1er remboursement :', calc: '45,73 − 14,88', r: '30,85', ligne: '30,85 − 12,06 − 10,67', indice: 'Virgule sous virgule. Centièmes : 3 − 8 impossible, emprunte une dizaine.' },
          { consigne: '2e remboursement :', calc: '30,85 − 12,06', r: '18,79', ligne: '18,79 − 10,67' },
          { consigne: '3e remboursement :', calc: '18,79 − 10,67', r: '8,12', ligne: '<b>Il me doit encore 8,12 €.</b>' }],
        exp: 'Autre méthode : on additionne les remboursements (37,61 €), puis 45,73 − 37,61 = 8,12 €.' },
      { t: 'qcm', id: 'f3-rec', type: 'Je me souviens', titre: 'Fiche 2 · Sans regarder !', q: 'Ordre de grandeur de <span class="calc">393 + 54</span> ?', choix: ['450', '350', '4 000'], bon: 0,
        indice: '393 ≈ 400 et 54 ≈ 50.', exp: '400 + 50 = 450. Et le résultat exact du problème d) était 447 : c’est cohérent ✔️' }
    ] },
    { titre: 'Les tableaux', ecrans: [
      { t: 'exemple', id: 'ex-tableau', titre: 'Le secret des tableaux', enonce: 'Dans un tableau avec des <b>TOTAL</b>, chaque ligne et chaque colonne s’additionne.',
        schema: { html: '<div class="tab-wrap"><table class="tab"><tr><th></th><th>Externes</th><th>½ pens.</th><th class="tot">TOTAL</th></tr><tr><th>Cinquième</th><td class="bg1"><b>?</b></td><td>64</td><td class="tot">112</td></tr></table></div>' },
        etapes: ['Dans une ligne : <b>case 1 + case 2 = TOTAL</b>.', 'Ici il manque une case : <b>? + 64 = 112</b>.', 'Pour trouver une case qui manque : <b>TOTAL − l’autre case</b> → <span class="calc">112 − 64 = 48</span>.',
          'Astuce : commence toujours par les lignes ou colonnes où il ne manque <b>qu’une seule</b> case.'],
        pourquoi: { q: 'Pourquoi fait-on 112 − 64 ?', choix: ['Parce que le TOTAL est la grande barre et qu’on cherche un morceau', 'Parce qu’on additionne toujours', 'Parce que 64 est plus petit'], bon: 0, exp: 'Oui : le TOTAL, c’est la grande barre. Un morceau = TOTAL − l’autre morceau.' } },
      { t: 'tableau', id: 'f3-ex2', titre: 'Exercice 2 · Le collège', q: 'Complète le tableau. Commence par les lignes où il ne manque qu’une case.',
        entetes: ['Niveaux', 'Externes', '½ pensionnaires', 'TOTAL'], totCol: 3, totLigne: 4,
        lignes: [['Sixième', 60, 70, null], ['Cinquième', null, 64, 112], ['Quatrième', 59, null, 125], ['Troisième', null, null, null], ['TOTAL', 207, 256, null]],
        sol: [[0, 0, 0, 130], [0, 48, 0, 0], [0, 0, 66, 0], [0, 40, 56, 96], [0, 0, 0, 463]],
        indice: 'Sixième : 60 + 70. Cinquième : 112 − 64. Quatrième : 125 − 59. Troisième : utilise les colonnes, 207 − 60 − 48 − 59.',
        exp: 'Sixième 130 · Cinquième 48 · Quatrième 66 · Troisième 40 et 56 (total 96) · Total général 463 (207 + 256 ✔️).', revoir: 'ex-tableau' },
      { t: 'tableau', id: 'f3-ex3', titre: 'Exercice 3 · L’orientation des 60 élèves', q: '60 élèves de 3e. 2GT = seconde générale et technologique · 2PRO = seconde professionnelle · A = apprentissage · R = redoublement. Complète.',
        entetes: ['', '2GT', '2PRO', 'A', 'R', 'TOTAL'], totCol: 5,
        lignes: [['3°A', 9, 7, 3, 1, null], ['3°B', 8, 7, null, 2, 22], ['3°C', 7, 9, null, 0, null]],
        sol: [[0, 0, 0, 0, 0, 20], [0, 0, 0, 5, 0, 0], [0, 0, 0, 2, 0, 18]],
        indice: '3°A : additionne la ligne. 3°B : 22 − 8 − 7 − 2. 3°C : il y a 60 élèves en tout, donc 60 − 20 − 22 = ?',
        exp: '3°A : 20 élèves · 3°B : A = 5 · 3°C : total 60 − 20 − 22 = 18, donc A = 18 − 7 − 9 − 0 = 2.', revoir: 'ex-tableau' },
      { t: 'qcm', id: 'f3-ex4a', titre: 'Exercice 4 · Bien lire', q: '« 27 clients ne sont satisfaits <b>que</b> du produit B. » Que veut dire cette phrase ?',
        choix: ['Satisfaits de B et aussi de A', 'Satisfaits de B, mais PAS de A', 'Satisfaits de B en tout'], bon: 1,
        indice: 'Le mot « que » (= seulement) est important.', exp: '« Que du produit B » = seulement B, donc pas A. Le nombre 27 va dans la case « Satisfaits de B / Non satisfaits de A ».' },
      { t: 'tableau', id: 'f3-ex4', titre: 'Exercice 4 · L’hypermarché', q: '100 clients · <span class="bg1">20 satisfaits des deux produits</span> · <span class="bg2">35 satisfaits du produit A</span> · <span class="bg3">27 satisfaits seulement du produit B</span>. Complète.',
        entetes: ['Nombre de clients', 'Satisfaits du produit A', 'Non satisfaits du produit A', 'TOTAL'], totCol: 3, totLigne: 2,
        lignes: [['Satisfaits du produit B', null, null, null], ['Non satisfaits du produit B', null, null, null], ['TOTAL', null, null, null]],
        sol: [[0, 20, 27, 47], [0, 15, 38, 53], [0, 35, 65, 100]],
        indice: 'Place d’abord les 4 nombres de l’énoncé : 20 (A et B), 27 (B sans A), 35 (total de la colonne A), 100 (total général). Puis complète par des soustractions.',
        exp: 'Colonne A : 35 − 20 = 15. Ligne B : 20 + 27 = 47. Total colonne « non A » : 100 − 35 = 65. Puis 65 − 27 = 38 et 15 + 38 = 53.', revoir: 'ex-tableau' }
    ] }
  ]
});
