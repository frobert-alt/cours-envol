ENVOL.lancer({
  id: 'maths-c5-devoirs-8dec', fiche: 'Devoirs du mardi 8/12', titre: 'Mes devoirs pour mardi', chapitre: 'Maths · Chapitre 5 · Addition et soustraction', duree: 20, retour: '../index.html#maths',
  objectifs: [['Dessiner', 'deux barres pour résoudre un problème « de plus »'], ['Compléter', 'un tableau avec des totaux'], ['Calculer', 'd’abord les parenthèses, de l’intérieur vers l’extérieur']],
  explique: { mots: ['la grande barre', 'TOTAL − les autres cases', 'parenthèses d’abord'], aide: 'Par exemple : « Pour l’âge de Paul, je dessine deux barres et je cherche… »' },
  etapes: [
    { titre: 'Fiche 3 · Ex 1 a) et b)', ecrans: [
      { t: 'rappel', titre: 'Je me souviens ?', cartes: [
        { q: 'Dans « Tom a 5 € de plus que Léa », qui a la grande barre ?', r: 'Tom : il a plus.' },
        { q: '45 − 18 = ?', r: '27' },
        { q: 'Devine : un père a 30 ans de plus que son fils. Le fils est-il plus jeune ou plus vieux ?', r: 'Plus jeune ! Sa barre est la plus courte.' }] },
      { t: 'info', id: 'methode-d8', titre: 'Ma méthode des barres', c: 1, html: `<ol class="etapes">
        <li><b>Je lis</b> et je souligne la question.</li><li><b>Je dessine</b> deux barres : qui a le plus ? qui a le moins ?</li>
        <li><b>Je choisis</b> : je cherche la grande barre → <b>+</b> · je cherche la petite barre → <b>−</b></li><li><b>Je calcule</b> et j’écris une <b>phrase réponse</b> avec l’unité.</li></ol>` },
      { t: 'qcm', id: 'd8-a1', titre: 'Problème a) · Qui a le plus ?', q: 'Le père de Paul a 42 ans. Il a 29 ans <b>de plus</b> que Paul. <br>Qui a la grande barre ?',
        choix: ['Paul', 'Le père'], bon: 1, indice: 'Qui a « 29 ans de plus » ?', exp: 'Le père a plus : sa barre (42) est la grande. Paul a la petite barre.', revoir: 'methode-d8' },
      { t: 'qcm', id: 'd8-a2', titre: 'Problème a) · Quelle opération ?', q: 'On cherche l’âge de <b>Paul</b>, la petite barre. Quelle opération ?',
        schema: { barres: { lignes: [{ nom: 'Père', parts: [{ v: '42 ans', w: 42, c: 'bg2' }] }, { nom: 'Paul', parts: [{ v: '?', w: 13, q: true }, { v: '29 ans d’écart', w: 29, c: 'bg4' }] }], aria: 'La barre du père mesure 42. La barre de Paul est plus courte de 29.' } },
        choix: ['42 + 29', '42 − 29'], bon: 1, indice: 'Petite barre = grande barre … l’écart ?', exp: 'Petite barre = grande barre − écart : 42 − 29. Le mot « plus » ne veut pas dire « + » !', revoir: 'methode-d8' },
      { t: 'saisie', id: 'd8-a3', titre: 'Problème a) · Je calcule', q: '<span class="calc">42 − 29 = ?</span>', champs: [{ l: 'Paul a', r: '13', u: 'ans' }],
        indice: '42 − 30 = 12, puis on rajoute 1 (on a enlevé 1 de trop).', exp: '<b>Paul a 13 ans.</b> Logique : un fils est plus jeune que son père ✔️', revoir: 'methode-d8' },
      { t: 'qcm', id: 'd8-b1', titre: 'Problème b) · Qui a le plus ?', q: 'Tom a 85 euros. Léa a 15,3 euros <b>de plus</b>. De quelle somme dispose Léa ? <br>Quelle opération ?',
        schema: { barres: { lignes: [{ nom: 'Tom', parts: [{ v: '85 €', w: 85, c: 'bg3' }] }, { nom: 'Léa', parts: [{ v: '85 €', w: 85, c: 'bg3' }, { v: '15,3', w: 15.3, c: 'bg4' }] }] } },
        choix: ['85 + 15,3', '85 − 15,3'], bon: 0, indice: 'Léa a plus que Tom : cherche-t-on la grande ou la petite barre ?', exp: 'Léa a plus : c’est la grande barre → addition.', revoir: 'methode-d8' },
      { t: 'pas', id: 'd8-b2', titre: 'Problème b) · Virgule sous virgule', q: '15,3 = 15,30 et 85 = 85,00. Pose l’addition dans ta tête.', expr: '85 + 15,3',
        etapes: [{ consigne: 'Les unités et dizaines :', calc: '85 + 15', r: '100', ligne: '85 + 15 = 100' },
          { consigne: 'On ajoute les dixièmes :', calc: '100 + 0,3', r: '100,3', ligne: '<b>Léa dispose de 100,30 €.</b>' }], exp: 'Phrase réponse : Léa dispose de 100,30 €.', revoir: 'methode-d8' }
    ] },
    { titre: 'Fiche 3 · Ex 3 · Le tableau', ecrans: [
      { t: 'exemple', id: 'ex-tab-d8', titre: 'Le secret du TOTAL', enonce: 'Dans un tableau, chaque ligne s’additionne pour faire le <b>TOTAL</b>.',
        schema: { html: '<div class="tab-wrap"><table class="tab"><tr><th></th><th>2GT</th><th>2PRO</th><th>A</th><th>R</th><th class="tot">TOTAL</th></tr><tr><th>3°B</th><td>8</td><td>7</td><td class="bg1"><b>?</b></td><td>2</td><td class="tot">22</td></tr></table></div>' },
        etapes: ['Ligne 3°B : <b>8 + 7 + ? + 2 = 22</b>.', 'Les cases connues : 8 + 7 + 2 = <b>17</b>.', 'La case qui manque : <b>TOTAL − les autres</b> → <span class="calc">22 − 17 = 5</span>.'],
        pourquoi: { q: 'Pourquoi fait-on 22 − 17 ?', choix: ['Le TOTAL est la grande barre, on cherche un morceau', 'Parce qu’on soustrait toujours', 'Parce que 17 est plus petit'], bon: 0, exp: 'Oui : TOTAL = grande barre. Un morceau = TOTAL − les autres morceaux.' } },
      { t: 'saisie', id: 'd8-3a', titre: 'Ligne 3°A', q: '3°A : 9 en 2GT, 7 en 2PRO, 3 en apprentissage, 1 redoublement. Combien d’élèves en 3°A ?', champs: [{ l: 'TOTAL 3°A :', r: '20' }],
        indice: 'Ici rien ne manque : on additionne toute la ligne.', exp: '9 + 7 + 3 + 1 = 20 élèves.', revoir: 'ex-tab-d8' },
      { t: 'qcm', id: 'd8-3c', titre: 'Ligne 3°C · Le piège', q: 'Le total de 3°C n’est pas écrit ! Mais l’énoncé dit : <b>60 élèves de troisième</b> en tout. 3°A = 20, 3°B = 22. Total de 3°C ?',
        choix: ['60 + 20 + 22 = 102', '60 − 20 − 22 = 18', '20 + 22 = 42'], bon: 1, indice: 'Les 60 élèves, c’est le TOTAL des trois classes.', exp: '60 est le grand total : 60 − 20 − 22 = 18 élèves en 3°C.', revoir: 'ex-tab-d8' },
      { t: 'tableau', id: 'd8-3tab', titre: 'Exercice 3 · À toi de compléter !', q: '60 élèves de 3e. 2GT = seconde générale et technologique · 2PRO = seconde professionnelle · A = apprentissage · R = redoublement. Complète toutes les cases vides.',
        entetes: ['', '2GT', '2PRO', 'A', 'R', 'TOTAL'], totCol: 5,
        lignes: [['3°A', 9, 7, 3, 1, null], ['3°B', 8, 7, null, 2, 22], ['3°C', 7, 9, null, 0, null]],
        sol: [[0, 0, 0, 0, 0, 20], [0, 0, 0, 5, 0, 0], [0, 0, 0, 2, 0, 18]],
        indice: '3°A : additionne. 3°B : 22 − 8 − 7 − 2. 3°C : total = 60 − 20 − 22, puis A = total − 7 − 9 − 0.',
        exp: '3°A : 20 · 3°B : A = 5 · 3°C : total 18, A = 18 − 16 = 2.', revoir: 'ex-tab-d8' },
      { t: 'saisie', id: 'd8-3v', titre: 'Je vérifie', q: 'Bonus pour ton cahier : combien d’élèves en apprentissage (colonne A) dans les 3 classes ?', champs: [{ l: 'Total A :', r: '10' }],
        indice: 'Additionne la colonne A : 3 + 5 + 2.', exp: '3 + 5 + 2 = 10. Vérification : 2GT 24 + 2PRO 23 + A 10 + R 3 = 60 ✔️' }
    ] },
    { titre: 'Fiche 4 · Ex 2 G, H, I', ecrans: [
      { t: 'qcm', id: 'd8-rap', type: 'Je me souviens', titre: 'Les parenthèses', q: 'Dans <span class="calc">D = (9 − 6) + (10 − 7)</span>, que calcule-t-on en premier ?',
        choix: ['Les parenthèses', 'De gauche à droite sans regarder', 'Le plus grand nombre'], bon: 0, indice: 'Tu l’as déjà fait en classe !', exp: 'Les parenthèses d’abord : 3 + 3 = 6.' },
      { t: 'exemple', id: 'ex-ordre-d8', titre: 'L’ordre de calcul', enonce: 'Dans un calcul, on suit cet ordre :',
        etapes: ['① Les <b>parenthèses</b> (les plus à l’intérieur d’abord, comme des poupées russes).', '② Les <b>multiplications</b> ×.', '③ Les + et les − <b>de gauche à droite</b>.'],
        pourquoi: { q: 'Dans 20 − (9 − (3 + 1)), quelle parenthèse en premier ?', choix: ['(3 + 1), la plus à l’intérieur', '(9 − …), la plus grande', 'On commence par 20'], bon: 0, exp: 'Oui : 3 + 1 = 4, puis 9 − 4 = 5, puis 20 − 5 = 15.' } },
      { t: 'pas', id: 'd8-G', titre: 'Exercice 2 · G', q: 'Attention, il y a une multiplication ! Parenthèses, puis ×, puis −.', expr: 'G = 3 × <span class="paren">(4 + 3)</span> − <span class="paren">(2 + 4)</span>',
        etapes: [{ consigne: '1res parenthèses :', calc: '4 + 3', r: '7', ligne: 'G = 3 × 7 − <span class="paren">(2 + 4)</span>' }, { consigne: '2es parenthèses :', calc: '2 + 4', r: '6', ligne: 'G = 3 × 7 − 6' },
          { consigne: 'La multiplication :', calc: '3 × 7', r: '21', ligne: 'G = 21 − 6', indice: '3 fois 7, c’est 7 + 7 + 7.' }, { consigne: 'Pour finir :', calc: '21 − 6', r: '15', ligne: '<b>G = 15</b>' }], exp: 'G = 15.', revoir: 'ex-ordre-d8' },
      { t: 'pas', id: 'd8-H', titre: 'Exercice 2 · H', q: 'Parenthèses d’abord, puis de gauche à droite.', expr: 'H = 15 − <span class="paren">(4 − 3)</span> + 13',
        etapes: [{ consigne: 'Les parenthèses :', calc: '4 − 3', r: '1', ligne: 'H = 15 − 1 + 13' }, { consigne: 'De gauche à droite :', calc: '15 − 1', r: '14', ligne: 'H = 14 + 13', indice: 'Ne commence pas par 1 + 13 : le − concerne seulement le 1.' },
          { consigne: 'Pour finir :', calc: '14 + 13', r: '27', ligne: '<b>H = 27</b>' }], exp: 'H = 27.', revoir: 'ex-ordre-d8' },
      { t: 'pas', id: 'd8-I', titre: 'Exercice 2 · I · Les poupées russes', q: 'Commence par les parenthèses les plus à l’intérieur.', expr: 'I = 25 − (13 − <span class="paren">(2 + 4)</span>)',
        etapes: [{ consigne: 'Tout à l’intérieur :', calc: '2 + 4', r: '6', ligne: 'I = 25 − <span class="paren">(13 − 6)</span>' }, { consigne: 'Les parenthèses suivantes :', calc: '13 − 6', r: '7', ligne: 'I = 25 − 7' },
          { consigne: 'Pour finir :', calc: '25 − 7', r: '18', ligne: '<b>I = 18</b>' }], exp: 'I = 18.', revoir: 'ex-ordre-d8' },
      { t: 'saisie', id: 'd8-mix', titre: 'Défi mélangé', q: 'Sans aide : <span class="calc">30 − (12 − (5 + 2))</span>', champs: [{ l: 'Résultat :', r: '25' }],
        indice: 'Tout à l’intérieur : 5 + 2. Puis 12 − 7.', exp: '5 + 2 = 7 ; 12 − 7 = 5 ; 30 − 5 = 25.', revoir: 'ex-ordre-d8' },
      { t: 'info', id: 'tout-revoir', titre: 'Tu veux retester tout le reste ?', c: 3, html: `<p>Tes devoirs sont prêts ! Pour t’entraîner sur <b>tous</b> les exercices des fiches :</p>
        <div class="rangee"><a class="btn" href="chap5-fiche3.html">Fiche 3 complète · Les problèmes</a><a class="btn" href="chap5-fiche4.html">Fiche 4 complète · Organisation d’un calcul</a><a class="btn doux" href="chap5-quiz.html">Grand quiz mélangé</a></div>
        <p class="note">Pour papa : sur la fiche, le signe entre 3 et (4 + 3) dans G est caché par une étoile. Ici on a pris « × » (G = 15). Si c’était « + », G = 3 + 7 − 6 = 4.</p>` }
    ] }
  ]
});
