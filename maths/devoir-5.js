ENVOL.lancer({
  id: 'maths-c5-devoir5', fiche: 'Devoir 5', titre: 'Je m’entraîne pour le devoir 5', chapitre: 'Maths · Chapitre 5 · Addition, soustraction et problèmes', duree: 30, retour: '../index.html#maths',
  objectifs: [['Poser', 'une addition ou une soustraction, virgule sous virgule'], ['Contrôler', 'un résultat avec un ordre de grandeur'], ['Résoudre', 'un problème avec un schéma en barres et un tableau']],
  explique: { mots: ['virgule sous virgule', 'ordre de grandeur', 'la grande barre'], aide: 'Par exemple : « Pour poser 512,3 − 87,65, je mets… »' },
  etapes: [
    /* ---------- ÉTAPE 1 · Vocabulaire (Fiche 1 Ex 1 · Ex 5 p. 54 · Ex 22 p. 55) ---------- */
    { titre: 'Le vocabulaire', ecrans: [
      { t: 'rappel', titre: 'Je me souviens ?', cartes: [
        { q: 'Dans 23,58 : quel est le chiffre des centièmes ?', r: '8 (2e chiffre après la virgule)' },
        { q: '7 × 8 = ?', r: '56' },
        { q: 'Devine : 12 + 7 = 7 + 12 ? Et 12 − 7 = 7 − 12 ?', r: 'Oui pour l’addition, NON pour la soustraction !' }] },
      { t: 'mots', id: 'v-mots', titre: 'Les mots du devoir', cartes: [
        { q: 'les <b class="c1">termes</b>', r: 'Les nombres qu’on additionne ou qu’on soustrait.' },
        { q: 'la <b class="c2">somme</b>', r: 'Le résultat d’une <b>addition</b> (+).' },
        { q: 'la <b class="c3">différence</b>', r: 'Le résultat d’une <b>soustraction</b> (−).' }] },
      { t: 'qcm', id: 'd5-v1', titre: 'Ex 5 · Le bon mot', q: 'En effectuant la ……… des termes 8,4 et 2,6, on obtient 11.',
        choix: ['somme', 'différence', 'terme'], bon: 0, indice: '8,4 et 2,6 donnent 11 : on a fait + ou − ?', exp: '8,4 + 2,6 = 11 : c’est une addition, donc 11 est la <b>somme</b>.', revoir: 'v-mots' },
      { t: 'saisie', id: 'd5-v2', titre: 'Ex 22 · Le bon mot', q: '<span class="calc">14,6 − 9,2 = 5,4</span><br>5,4 est la ……… de 14,6 et 9,2.',
        champs: [{ l: '5,4 est la', r: ['différence', 'la différence'], txt: true }], indice: 'Le signe est « − ». Comment s’appelle le résultat d’une soustraction ?', exp: 'Résultat d’une soustraction = <b>différence</b>.', revoir: 'v-mots' },
      { t: 'qcm', id: 'd5-v3', titre: 'Ex 22 · Les termes', q: 'Dans <span class="calc">34,5 − 27,3 = 7,2</span>, comment s’appellent 34,5 et 27,3 ?',
        choix: ['les sommes', 'les termes', 'les différences'], bon: 1, indice: 'Les nombres qu’on soustrait ont le même nom que dans une addition.', exp: '34,5 et 27,3 sont les <b>termes</b>. 7,2 est la différence.', revoir: 'v-mots' },
      { t: 'relier', id: 'd5-v4', titre: 'Relie chaque phrase à son résultat', q: 'Calcule dans ta tête, puis relie.',
        g: ['La somme de 12 et 3,5', 'La différence de 12 et 3,5', 'La somme de 4,2 et 0,8', 'La différence de 7 et 0,5'],
        d: ['6,5', '15,5', '5', '8,5'], paires: [[0, 1], [1, 3], [2, 2], [3, 0]],
        indice: 'Somme → +  ·  Différence → −', exp: '12 + 3,5 = 15,5 · 12 − 3,5 = 8,5 · 4,2 + 0,8 = 5 · 7 − 0,5 = 6,5.' }
    ] },

    /* ---------- ÉTAPE 2 · Poser et ordre de grandeur (Ex 15, 17, 20, 21, 34, 35 · Fiche 2) ---------- */
    { titre: 'Poser et contrôler', ecrans: [
      { t: 'info', id: 'd5-poser', titre: 'Poser une opération', c: 3, html: `<ol class="etapes">
        <li><b>Virgule sous virgule</b> : unités sous unités, dixièmes sous dixièmes…</li>
        <li>Je complète avec des <b>zéros</b> : 512,3 = 512,30.</li>
        <li>Je calcule <b>en commençant par la droite</b>, sans oublier les <b>retenues</b>.</li>
        <li>Je <b>contrôle</b> avec un <b>ordre de grandeur</b> : j’arrondis, je calcule vite.</li></ol>` },
      { t: 'exemple', id: 'd5-ex-poser', titre: 'Exemple · 125,47 + 38,6', enonce: 'Pose et effectue <b>125,47 + 38,6</b>, puis contrôle.',
        etapes: ['Ordre de grandeur : 125 + 40 = <b>165</b>. Le résultat sera proche de 165.',
          'Je pose : <span class="calc">125,47 + 38,60</span> (virgule sous virgule, j’ajoute un 0).',
          'Centièmes : 7 + 0 = 7 · Dixièmes : 4 + 6 = 10, j’écris 0, je retiens 1.',
          'Unités : 5 + 8 + 1 = 14, j’écris 4, je retiens 1 · Dizaines : 2 + 3 + 1 = 6 · Centaines : 1.',
          'Résultat : <b>164,07</b>. C’est proche de 165 ✔️'],
        pourquoi: { q: 'Pourquoi écrit-on 38,60 au lieu de 38,6 ?', choix: ['Pour que chaque chiffre soit sous le bon rang', 'Parce que c’est plus joli', 'Pour changer le nombre'], bon: 0, exp: 'Oui ! 38,6 = 38,60 : le nombre ne change pas, mais les rangs sont bien alignés.' } },
      { t: 'qcm', id: 'd5-p1', titre: 'Ex 17 · D’abord l’ordre de grandeur', q: 'Avant de poser <b>247,8 + 36,95</b> : quel ordre de grandeur ?',
        choix: ['250 + 40 = 290', '200 + 30 = 230', '2 500 + 400 = 2 900'], bon: 0, indice: 'Arrondis 247,8 à la dizaine : 250. Et 36,95 ?', exp: '247,8 ≈ 250 et 36,95 ≈ 40 : le résultat est proche de <b>290</b>.', revoir: 'd5-poser' },
      { t: 'colonne', id: 'd5-p2', titre: 'Ex 15 · Pose et effectue', q: 'Calcule <b>247,8 + 36,95</b>. Remplis chaque case, en commençant par la droite.', op: '+',
        lignes: ['247,80', '36,95'], res: '□□□,□□', sol: ['247,80', '36,95', '284,75'],
        indice: 'Centièmes : 0 + 5. Dixièmes : 8 + 9 = 17, j’écris 7 et je retiens 1.', exp: '247,80 + 36,95 = <b>284,75</b>. Proche de 290 ✔️', revoir: 'd5-poser' },
      { t: 'colonne', id: 'd5-p3', titre: 'Ex 34 · Pose et effectue', q: 'Calcule <b>512,3 − 87,65</b>. On a déjà écrit 512,30.', op: '−',
        lignes: ['512,30', '87,65'], res: '□□□,□□', sol: ['512,30', '87,65', '424,65'],
        indice: 'Centièmes : 0 − 5, impossible → 10 − 5 = 5 et je retiens 1 en bas.', exp: '512,30 − 87,65 = <b>424,65</b>. Ordre de grandeur : 510 − 90 = 420 ✔️', revoir: 'd5-poser' },
      { t: 'qcm', id: 'd5-p4', titre: 'Ex 35 · Possible ou pas ?', q: 'En 6e, laquelle de ces soustractions est <b>impossible</b> ?',
        choix: ['3 − 0,48', '2,5 − 7', '15,2 − 15,2'], bon: 1, indice: 'Peut-on enlever 7 € quand on n’a que 2,50 € ?', exp: 'On ne peut pas enlever 7 à 2,5 : 7 est <b>plus grand</b>. Le premier terme doit être le plus grand (ou égal).' },
      { t: 'qcm', id: 'd5-p5', titre: 'Ex 21 · Le plus proche', q: 'Lequel est le plus proche de <b>618,4 + 79,8</b> ?',
        choix: ['600', '700', '800', '7 000'], bon: 1, indice: '618,4 ≈ 620 et 79,8 ≈ 80.', exp: '620 + 80 = 700. Le résultat exact est 698,2.', revoir: 'd5-poser' },
      { t: 'qcm', id: 'd5-p6', titre: 'Ex 20 · Le seul résultat correct', q: 'Sans poser l’opération : <b>1 203 − 389,5 = …</b>',
        choix: ['81,35', '813,5', '1 592,5'], bon: 1, indice: 'Ordre de grandeur : 1 200 − 400 = ?', exp: '1 200 − 400 = 800 : seul <b>813,5</b> est proche de 800. (1 592,5 est une somme : trop grand !)', revoir: 'd5-poser' }
    ] },

    /* ---------- ÉTAPE 3 · À trous (Fiche 1 Ex 3 · Ex 40 et 50 p. 56) ---------- */
    { titre: 'Les opérations à trous', ecrans: [
      { t: 'info', id: 'd5-trous', titre: 'Mon astuce de détective', c: 2, html: `<ol class="etapes">
        <li>Je commence <b>tout à droite</b>.</li>
        <li>Addition : je cherche le chiffre qui donne le bon chiffre des unités… <b>sans oublier la retenue</b>.</li>
        <li>Soustraction : <b>résultat + nombre du bas = nombre du haut</b>.</li>
        <li>À la fin, je <b>vérifie</b> en refaisant le calcul.</li></ol>` },
      { t: 'colonne', id: 'd5-t1', titre: 'Ex 40 · Addition à trous', q: 'Retrouve les chiffres cachés. Commence par la droite !', op: '+',
        lignes: ['2□4,□6', '5□,8□'], res: '□23,21', sol: ['264,36', '58,85', '323,21'],
        indice: 'Tout à droite : 6 + □ doit finir par 1. Donc 6 + 5 = 11, je retiens 1.', exp: '264,36 + 58,85 = <b>323,21</b>.', revoir: 'd5-trous' },
      { t: 'colonne', id: 'd5-t2', titre: 'Ex 50 · Soustraction à trous', q: 'Retrouve les chiffres cachés.', op: '−',
        lignes: ['80□,40', '2□6,85'], res: '528,□5', sol: ['805,40', '276,85', '528,55'],
        indice: 'Résultat + nombre du bas = nombre du haut. Fais 528,□5 + 276,85 dans ta tête, colonne par colonne.', exp: '805,40 − 276,85 = <b>528,55</b>. Vérification : 528,55 + 276,85 = 805,40 ✔️', revoir: 'd5-trous' },
      { t: 'saisie', id: 'd5-t3', titre: 'Le nombre caché', q: 'Trouve le nombre manquant.<br><span class="calc">… + 4,75 = 12</span>',
        champs: [{ l: 'Le nombre est', r: '7,25' }], indice: 'Le nombre caché est un morceau : 12 − 4,75.', exp: '12 − 4,75 = <b>7,25</b>. Vérification : 7,25 + 4,75 = 12 ✔️', revoir: 'd5-trous' },
      { t: 'saisie', id: 'd5-t4', titre: 'Le nombre caché', q: '<span class="calc">20 − … = 13,6</span>',
        champs: [{ l: 'Le nombre est', r: '6,4' }], indice: 'Combien faut-il ajouter à 13,6 pour arriver à 20 ?', exp: '20 − 13,6 = <b>6,4</b>. Vérification : 20 − 6,4 = 13,6 ✔️', revoir: 'd5-trous' }
    ] },

    /* ---------- ÉTAPE 4 · Regroupements et parenthèses (Fiche 2 Ex 1 · Fiche 4 Ex 1-2) ---------- */
    { titre: 'Calculer malin', ecrans: [
      { t: 'exemple', id: 'd5-regroup', titre: 'Les regroupements astucieux', enonce: 'Dans une <b>somme</b>, je peux changer l’ordre des termes pour faire des <b>nombres ronds</b>.<br><span class="calc">3,7 + 18 + 6,3 + 2</span>',
        etapes: ['Je cherche les termes qui « vont ensemble » : 3,7 et 6,3 · 18 et 2.',
          'Je regroupe : <span class="calc">(3,7 + 6,3) + (18 + 2)</span>',
          '<span class="calc">10 + 20 = 30</span>'],
        pourquoi: { q: 'Pourquoi 3,7 va avec 6,3 ?', choix: ['Parce que 3,7 + 6,3 = 10, un nombre rond', 'Parce qu’ils ont un 3', 'Parce qu’ils sont à côté'], bon: 0, exp: 'Oui : 7 dixièmes + 3 dixièmes = 1 unité. On obtient 10, très facile.' } },
      { t: 'saisie', id: 'd5-r1', titre: 'Fiche 2 Ex 1 · Regroupe', q: '<span class="calc">7,5 + 13 + 2,5 + 7</span>', champs: [{ l: 'Résultat', r: '30' }],
        indice: '7,5 + 2,5 = 10. Et 13 + 7 ?', exp: '(7,5 + 2,5) + (13 + 7) = 10 + 20 = <b>30</b>.', revoir: 'd5-regroup' },
      { t: 'saisie', id: 'd5-r2', titre: 'Fiche 2 Ex 1 · Regroupe', q: '<span class="calc">0,8 + 46 + 1,2 + 4</span>', champs: [{ l: 'Résultat', r: '52' }],
        indice: '0,8 + 1,2 = 2. Et 46 + 4 ?', exp: '(0,8 + 1,2) + (46 + 4) = 2 + 50 = <b>52</b>.', revoir: 'd5-regroup' },
      { t: 'info', id: 'd5-paren', titre: 'Organiser un calcul', c: 1, html: `<ol class="etapes">
        <li><b>Sans parenthèses</b> (que des + et des −) : je calcule <b>de gauche à droite</b>.</li>
        <li><b>Avec parenthèses</b> : je calcule <b>d’abord les parenthèses</b>, en commençant par celles <b>de l’intérieur</b>.</li>
        <li>Une <b>étape</b> = une ligne = un seul petit calcul.</li></ol>` },
      { t: 'qcm', id: 'd5-o1', titre: 'Le piège', q: '<span class="calc">20 − 5 + 3 = ?</span>', choix: ['12', '18'], bon: 1,
        indice: 'De gauche à droite : on commence par 20 − 5.', exp: '20 − 5 = 15, puis 15 + 3 = <b>18</b>. (12, c’est si on fait 5 + 3 d’abord : interdit !)', revoir: 'd5-paren' },
      { t: 'pas', id: 'd5-o2', titre: 'Fiche 4 Ex 1 · Sans parenthèses', q: 'Calcule de gauche à droite, une étape à la fois.', expr: 'A = 45 − 18 + 7 − 20',
        etapes: [{ consigne: 'Étape 1 :', calc: '45 − 18', r: '27', ligne: 'A = 27 + 7 − 20' }, { consigne: 'Étape 2 :', calc: '27 + 7', r: '34', ligne: 'A = 34 − 20' }, { consigne: 'Étape 3 :', calc: '34 − 20', r: '14', ligne: '<b>A = 14</b>' }],
        exp: 'A = 14.', revoir: 'd5-paren' },
      { t: 'pas', id: 'd5-o3', titre: 'Fiche 4 Ex 2 · Avec parenthèses', q: 'Les parenthèses d’abord !', expr: 'B = 60 − (25 + 13)',
        etapes: [{ consigne: 'Les parenthèses :', calc: '25 + 13', r: '38', ligne: 'B = 60 − 38' }, { consigne: 'Puis :', calc: '60 − 38', r: '22', ligne: '<b>B = 22</b>' }],
        exp: 'B = 22.', revoir: 'd5-paren' },
      { t: 'pas', id: 'd5-o4', titre: 'Fiche 4 Ex 2 · Parenthèses dans les parenthèses', q: 'Commence par les parenthèses de l’<b>intérieur</b>.', expr: 'C = 100 − (40 − (12 + 8))',
        etapes: [{ consigne: 'Intérieur :', calc: '12 + 8', r: '20', ligne: 'C = 100 − (40 − 20)' }, { consigne: 'Parenthèses :', calc: '40 − 20', r: '20', ligne: 'C = 100 − 20' }, { consigne: 'Enfin :', calc: '100 − 20', r: '80', ligne: '<b>C = 80</b>' }],
        exp: 'C = 80.', revoir: 'd5-paren' }
    ] },

    /* ---------- ÉTAPE 5 · Problèmes (②④ p. 53 · Ex 29, 51, 54, 55, 78, 86, 87, 92 · Fiche 3 Ex 1) ---------- */
    { titre: 'Schématiser et résoudre', ecrans: [
      { t: 'info', id: 'd5-barres', titre: 'Ma méthode des barres', c: 1, html: `<ol class="etapes">
        <li><b>Je lis</b> et je souligne la question.</li><li><b>Je dessine</b> les barres : qui a le plus ? qui a le moins ?</li>
        <li>Je cherche <b>la grande barre</b> (le tout) → <b>+</b> · je cherche <b>un morceau</b> → <b>−</b></li>
        <li>Je calcule, je contrôle, et j’écris une <b>phrase réponse</b> avec l’unité.</li></ol>` },
      { t: 'exemple', id: 'd5-ex-moins', titre: 'Exemple · Le piège du « de moins » (② p. 53)', enonce: 'La tour en Kapla de Lily mesure 1,35 m, soit 0,28 m <b>de moins</b> que celle de son cousin. Quelle est la hauteur de la tour du cousin ?',
        schema: { barres: { lignes: [{ nom: 'Cousin', parts: [{ v: '1,35 m', w: 135, c: 'bg2' }, { v: '0,28', w: 28, c: 'bg4' }] }, { nom: 'Lily', parts: [{ v: '1,35 m', w: 135, c: 'bg2' }] }], aria: 'La barre du cousin est plus longue de 0,28 que celle de Lily, qui mesure 1,35.' } },
        etapes: ['Lily a <b>moins</b> : sa barre est la plus courte. Le cousin a la <b>grande barre</b>.', 'On cherche la grande barre → addition : <span class="calc">1,35 + 0,28 = 1,63</span>', '<b>La tour du cousin mesure 1,63 m.</b>'],
        pourquoi: { q: 'Pourquoi fait-on une addition alors qu’on lit « de moins » ?', choix: ['Parce qu’on cherche la grande barre', 'Parce que « moins » veut dire +', 'Par hasard'], bon: 0, exp: 'C’est le schéma qui décide, pas le mot ! On cherche la grande barre → +.' } },
      { t: 'qcm', id: 'd5-pb1', titre: 'Ex 51 · Le parachute', q: 'Un avion vole à 2 800 m d’altitude. Zoé saute et chute de 1 450 m avant d’ouvrir son parachute. À quelle altitude l’ouvre-t-elle ?',
        schema: { barres: { lignes: [{ nom: 'Avion', parts: [{ v: '2 800 m', w: 2800, c: 'bg3' }] }, { nom: '', parts: [{ v: 'chute 1 450 m', w: 1450, c: 'bg4' }, { v: '?', w: 1350, q: true }] }] } },
        choix: ['2 800 + 1 450', '2 800 − 1 450'], bon: 1, indice: '2 800 m, c’est le tout. On cherche un morceau.', exp: 'On cherche un morceau : 2 800 − 1 450 = 1 350. <b>Elle ouvre son parachute à 1 350 m.</b>', revoir: 'd5-barres' },
      { t: 'saisie', id: 'd5-pb2', titre: 'Ex 29 · Le seau de sable', q: 'Un seau vide pèse 0,65 kg. Rempli de sable, il pèse 4,2 kg. Quelle est la masse du sable ?',
        schema: { barres: { lignes: [{ nom: 'Seau plein', parts: [{ v: '4,2 kg', w: 420, c: 'bg3' }] }, { nom: '', parts: [{ v: 'seau 0,65', w: 65, c: 'bg4' }, { v: 'sable ?', w: 355, q: true }] }] } },
        champs: [{ l: 'Le sable pèse', r: '3,55', u: 'kg' }], indice: 'Sable = tout − seau : 4,20 − 0,65.', exp: '4,20 − 0,65 = 3,55. <b>Le sable pèse 3,55 kg.</b> Ordre de grandeur : 4 − 0,5 ≈ 3,5 ✔️', revoir: 'd5-barres' },
      { t: 'pas', id: 'd5-pb3', titre: 'Ex 54 · Le sac de courses', q: 'Un sac de 6 kg contient 1,5 kg de pommes, 2 kg de farine, 0,75 kg de beurre et des œufs. Quelle est la masse des œufs ?',
        expr: 'œufs = 6 − (1,5 + 2 + 0,75)',
        etapes: [{ consigne: 'Ce qu’on connaît (parenthèses) :', calc: '1,5 + 2 + 0,75', r: '4,25', ligne: 'œufs = 6 − 4,25' }, { consigne: 'Le morceau qui manque :', calc: '6 − 4,25', r: '1,75', ligne: '<b>Les œufs pèsent 1,75 kg.</b>' }],
        exp: 'Les œufs pèsent 1,75 kg.', revoir: 'd5-barres' },
      { t: 'qcm', id: 'd5-pb4', titre: 'Ex 86 · Le bon calcul', q: 'Gaëlle paie avec un billet de 10 €. Elle achète une salade à 5,20 € et une boisson à 1,75 €. Quelle expression donne la monnaie rendue ?',
        choix: ['10 + 5,20 − 1,75', '(10 − 5,20) + 1,75', '10 − (5,20 + 1,75)'], bon: 2, indice: 'On additionne d’abord ce qu’elle achète, puis on l’enlève du billet.', exp: '10 − (5,20 + 1,75) = 10 − 6,95 = 3,05. <b>On lui rend 3,05 €.</b>', revoir: 'd5-paren' },
      { t: 'saisie', id: 'd5-pb5', titre: 'Ex 86 · Je calcule', q: '<span class="calc">10 − (5,20 + 1,75) = ?</span>', champs: [{ l: 'On lui rend', r: ['3,05', '3,050'], u: '€' }],
        indice: '5,20 + 1,75 = 6,95. Il reste 10 − 6,95.', exp: '<b>On rend 3,05 € à Gaëlle.</b>', revoir: 'd5-paren' },
      { t: 'pas', id: 'd5-pb6', titre: 'Ex 87 · Deux étapes', q: 'Inès avait 12 €. Mamie donne la même somme à Inès et à Paul. Inès a maintenant 20,50 €. Paul avait 7,25 €. Combien Paul a-t-il maintenant ?',
        expr: 'Paul = 7,25 + (20,50 − 12)',
        etapes: [{ consigne: 'Ce que Mamie a donné :', calc: '20,50 − 12', r: '8,5', ligne: 'Mamie a donné 8,50 €' }, { consigne: 'Ce que Paul a maintenant :', calc: '7,25 + 8,50', r: '15,75', ligne: '<b>Paul a maintenant 15,75 €.</b>' }],
        exp: 'Paul a 15,75 €.', revoir: 'd5-barres' },
      { t: 'pas', id: 'd5-pb7', titre: 'Ex 92 · Le défi des deux étapes', q: 'Une course de vélo a deux étapes : 48,5 km en tout. La 1re étape fait 6,5 km <b>de plus</b> que la 2e. Quelle est la longueur de chaque étape ?',
        expr: 'Barres : 1re = 2e + 6,5 · total 48,5',
        etapes: [{ consigne: 'J’enlève ce qui dépasse : il reste deux barres égales.', calc: '48,5 − 6,5', r: '42', ligne: 'Deux barres égales = 42 km' },
          { consigne: 'La 2e étape, c’est la moitié de 42 :', calc: '42 ÷ 2', r: '21', ligne: '2e étape = 21 km' },
          { consigne: 'La 1re étape a 6,5 km de plus :', calc: '21 + 6,5', r: '27,5', ligne: '<b>1re étape : 27,5 km · 2e étape : 21 km</b>' }],
        exp: 'Vérification : 27,5 + 21 = 48,5 ✔️', revoir: 'd5-barres' }
    ] },

    /* ---------- ÉTAPE 6 · Tableau à double entrée (Fiche 3 Ex 2-3-4 · Ex 77 p. 59) ---------- */
    { titre: 'Le tableau à double entrée', ecrans: [
      { t: 'exemple', id: 'd5-tab', titre: 'Le secret du TOTAL', enonce: 'Chaque <b>ligne</b> et chaque <b>colonne</b> s’additionne pour faire le <b>TOTAL</b>.',
        schema: { html: '<div class="tab-wrap"><table class="tab"><tr><th></th><th>Filles</th><th>Garçons</th><th class="tot">TOTAL</th></tr><tr><th>6e</th><td>34</td><td class="bg1"><b>?</b></td><td class="tot">71</td></tr></table></div>' },
        etapes: ['Ligne 6e : <b>34 + ? = 71</b>.', 'La case qui manque est un morceau : <b>TOTAL − l’autre case</b>.', '<span class="calc">71 − 34 = 37</span> garçons.'],
        pourquoi: { q: 'Pourquoi fait-on 71 − 34 ?', choix: ['Le TOTAL est la grande barre, on cherche un morceau', 'Parce qu’on soustrait toujours', 'Parce que 34 est plus petit'], bon: 0, exp: 'Oui : TOTAL = grande barre. Un morceau = TOTAL − les autres morceaux.' } },
      { t: 'tableau', id: 'd5-tab1', titre: 'Fiche 3 · Le club de sport', q: 'Complète le tableau des élèves du club de sport.',
        entetes: ['', 'Filles', 'Garçons', 'TOTAL'], totCol: 3, totLigne: 2,
        lignes: [['6e', '34', null, '71'], ['5e', null, '27', '58'], ['TOTAL', null, null, null]],
        sol: [[null, null, '37', null], [null, '31', null, null], [null, '65', '64', '129']],
        indice: 'Commence par les lignes : 71 − 34, puis 58 − 27. Ensuite les colonnes.', exp: 'Vérifie : 65 + 64 = 129 et 71 + 58 = 129 ✔️ Les deux totaux sont égaux !', revoir: 'd5-tab' },
      { t: 'tableau', id: 'd5-tab2', titre: 'Ex 77 · Avec des décimaux', q: 'Masse de fruits achetés au marché (en kg). Complète.',
        entetes: ['', 'Pommes', 'Poires', 'TOTAL'], totCol: 3, totLigne: 2,
        lignes: [['Samedi', '2,5', null, '4,25'], ['Dimanche', null, '1,4', '3'], ['TOTAL', null, null, null]],
        sol: [[null, null, '1,75', null], [null, '1,6', null, null], [null, '4,1', '3,15', '7,25']],
        indice: 'Samedi : 4,25 − 2,5. Dimanche : 3 − 1,4 (pense 3,0 − 1,4).', exp: 'Vérifie : 4,1 + 3,15 = 7,25 et 4,25 + 3 = 7,25 ✔️', revoir: 'd5-tab' }
    ] },

    /* ---------- ÉTAPE 7 · Grand mélange (entrelacement) ---------- */
    { titre: 'Le grand mélange', ecrans: [
      { t: 'qcm', id: 'd5-m1', titre: 'Mélange 1', q: 'Ordre de grandeur de <b>389 + 211,7</b> ?', choix: ['500', '600', '700'], bon: 1, indice: '389 ≈ 400 et 211,7 ≈ 200.', exp: '400 + 200 = 600 (exact : 600,7).', revoir: 'd5-poser' },
      { t: 'saisie', id: 'd5-m2', titre: 'Mélange 2', q: '<span class="calc">50 − (18 + 12) = ?</span>', champs: [{ l: 'Résultat', r: '20' }], indice: 'Les parenthèses d’abord : 18 + 12.', exp: '50 − 30 = 20.', revoir: 'd5-paren' },
      { t: 'saisie', id: 'd5-m3', titre: 'Mélange 3 · Problème', q: 'Le chat de Lily pèse 4,3 kg. Il pèse 1,8 kg <b>de plus</b> que le lapin. Combien pèse le lapin ?',
        champs: [{ l: 'Le lapin pèse', r: '2,5', u: 'kg' }], indice: 'Le chat a la grande barre. On cherche la petite.', exp: '4,3 − 1,8 = 2,5. <b>Le lapin pèse 2,5 kg.</b> Le mot « plus » ne veut pas dire « + » !', revoir: 'd5-barres' },
      { t: 'qcm', id: 'd5-m4', titre: 'Rappel d’un ancien chapitre', q: 'Quel est le plus grand nombre ?', choix: ['3,9', '3,12', '3,099'], bon: 0, indice: 'Compare les dixièmes : 9, 1 et 0.', exp: '3,9 = 3,900 : 9 dixièmes, c’est le plus grand.' },
      { t: 'saisie', id: 'd5-m5', titre: 'Mélange 5 · Regroupe', q: '<span class="calc">2,4 + 9 + 0,6 + 11</span>', champs: [{ l: 'Résultat', r: '23' }], indice: '2,4 + 0,6 = 3. Et 9 + 11 ?', exp: '3 + 20 = 23.', revoir: 'd5-regroup' }
    ] }
  ]
});
