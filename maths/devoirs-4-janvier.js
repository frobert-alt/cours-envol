/* Pyramide : chaque case = produit des deux cases du dessous */
const PY = (bas, milieu, haut) => {
  const c = v => `<span style="display:inline-block;min-width:3.6em;padding:.4em .5em;margin:3px;border-radius:12px;background:${v === '?' ? '#fff' : '#FFC8A2'};border:2px ${v === '?' ? 'dashed #E0457B' : 'solid #FFC8A2'};font-weight:800;color:#3B2140;text-align:center">${v}</span>`;
  return `<div role="img" aria-label="Pyramide de nombres" style="text-align:center;margin:12px 0;padding:12px;border-radius:20px;background:#FFF6FA">
    <div>${c(haut)}</div><div>${milieu.map(c).join('')}</div><div>${bas.map(c).join('')}</div>
    <p class="note" style="margin:.4em 0 0">Chaque case = les 2 cases du dessous <b>multipliées</b>.</p></div>`;
};

ENVOL.lancer({
  id: 'maths-c4-devoirs-4jan', fiche: 'Devoirs du 4/01', titre: 'Mes devoirs de maths pour la rentrée', chapitre: 'Maths · Chapitre 4 · Multiplication de nombres décimaux', duree: 15, retour: '../index.html#maths',
  objectifs: [['Utiliser', 'un produit connu pour trouver d’autres produits'], ['Multiplier', 'deux décimaux dans une pyramide'], ['Décoder', 'le mot caché de l’exercice 57']],
  explique: { mots: ['sans les virgules', 'je compte les chiffres après la virgule', 'ordre de grandeur'], aide: 'Par exemple : « 12,6 × 0,49, c’est 126 × 49 = 6 174, puis je place la virgule… »' },
  etapes: [
    { titre: 'Ex. 34 p. 71', ecrans: [
      { t: 'rappel', titre: 'Je me souviens ?', cartes: [
        { q: '9,4 × 3,7 : combien de chiffres après la virgule dans le résultat ?', r: '1 + 1 = 2 chiffres : 34,78.' },
        { q: '0,4 × 0,5 = ?', r: '4 × 5 = 20, puis 2 chiffres après la virgule : 0,20 = 0,2.' }] },
      { t: 'exemple', id: 'ex34-methode', titre: 'Utiliser un produit connu', enonce: 'On sait que <span class="calc">126 × 49 = 6 174</span>. Le prof demande de ne pas recalculer !',
        etapes: ['<span class="calc">12,6 × 49</span> : mêmes chiffres que 126 × 49.', 'Chiffres après la virgule : 12,6 → 1, 49 → 0. Total : <b>1</b>.', 'Je place la virgule dans 6 174 : <b>617,4</b>.', 'Vérification : 13 × 50 = 650, c’est proche ✔️'],
        pourquoi: { q: 'Pourquoi le résultat est 617,4 et pas 61,74 ?', choix: ['Il y a 1 seul chiffre après la virgule en tout', 'Parce que 49 est grand', 'On met toujours la virgule au milieu'], bon: 0, exp: 'Oui : 1 chiffre après la virgule en tout, donc 617,4. Et 617,4 est proche de 650.' } },
      { t: 'saisie', id: 'e34-ab', titre: 'Ex. 34 a) et b)', q: '126 × 49 = 6 174. Complète sans poser l’opération.',
        champs: [{ l: 'a. 12,6 × 49 =', r: '617,4' }, { l: 'b. 12,6 × 0,49 =', r: '6,174' }],
        indice: 'b. 12,6 → 1 chiffre, 0,49 → 2 chiffres. Total : 3 chiffres après la virgule.', exp: 'a. 617,4 (1 chiffre) · b. 6,174 (1 + 2 = 3 chiffres).', revoir: 'ex34-methode' },
      { t: 'saisie', id: 'e34-cd', titre: 'Ex. 34 c) et d) · Le nombre qui manque', q: 'Cette fois, c’est un facteur qui manque. Les chiffres sont toujours 126 et 49.',
        champs: [{ l: 'c. … × 4,9 = 6,174', r: '1,26' }, { l: 'd. 1,26 × … = 61,74', r: '49' }],
        indice: 'c. 6,174 a 3 chiffres après la virgule, 4,9 en a 1 : il en manque 2 → 1,26. d. 61,74 a 2 chiffres, 1,26 en a déjà 2 : il en manque 0.', exp: 'c. 1,26 × 4,9 = 6,174 · d. 1,26 × 49 = 61,74', revoir: 'ex34-methode' }
    ] },
    { titre: 'Ex. 40 p. 71', ecrans: [
      { t: 'saisie', id: 'e40a', titre: 'Ex. 40 a) · La pyramide', q: 'Complète la pyramide de bas en haut.', schema: { html: PY(['0,3', '0,4', '0,5'], ['?', '?'], '?') },
        champs: [{ l: '0,3 × 0,4 =', r: '0,12' }, { l: '0,4 × 0,5 =', r: ['0,2', '0,20'] }, { l: 'en haut : 0,12 × 0,2 =', r: '0,024' }],
        indice: '3 × 4 = 12, et 2 chiffres après la virgule → 0,12. En haut : 12 × 2 = 24, et 3 chiffres → 0,024.', exp: '0,12 et 0,2, puis en haut 0,024.' },
      { t: 'saisie', id: 'e40b', titre: 'Ex. 40 b) · La pyramide', q: 'À toi, de bas en haut.', schema: { html: PY(['2,5', '0,2', '6'], ['?', '?'], '?') },
        champs: [{ l: '2,5 × 0,2 =', r: ['0,5', '0,50'] }, { l: '0,2 × 6 =', r: '1,2' }, { l: 'en haut : 0,5 × 1,2 =', r: ['0,6', '0,60'] }],
        indice: '25 × 2 = 50 → 2 chiffres après la virgule : 0,50 = 0,5.', exp: '0,5 et 1,2, puis en haut 0,6.' }
    ] },
    { titre: 'Ex. 57 p. 72 · Le mot caché', ecrans: [
      { t: 'info', id: 'e57-regle', titre: 'Le code secret', c: 3, html: `<p>Chaque résultat donne une <b>lettre</b> : <b>1 → A</b>, <b>2 → B</b>, <b>3 → C</b>… (le rang de la lettre dans l’alphabet).</p>
        <div class="tab-wrap"><table class="tab"><tr>${'ABCDEFGHIJKLM'.split('').map((l, i) => `<td><b>${l}</b><br><small>${i + 1}</small></td>`).join('')}</tr>
        <tr>${'NOPQRSTUVWXYZ'.split('').map((l, i) => `<td><b>${l}</b><br><small>${i + 14}</small></td>`).join('')}</tr></table></div>` },
      { t: 'saisie', id: 'e57-1', titre: 'Ex. 57 · Les calculs (1/2)', q: 'Calcule de tête.',
        champs: [{ l: '50 × 0,1 =', r: '5' }, { l: '40 × 0,45 =', r: '18' }, { l: '0,25 × 4 =', r: '1' }, { l: '1,2 × 5 =', r: '6' }],
        indice: '× 0,1 = ÷ 10. 40 × 0,45 : 4 × 45 = 180, puis ÷ 10. 0,25 × 4 = 4 quarts.', exp: '5 → E · 18 → R · 1 → A · 6 → F', revoir: 'e57-regle' },
      { t: 'saisie', id: 'e57-2', titre: 'Ex. 57 · Les calculs (2/2)', q: 'Encore 3 !',
        champs: [{ l: '2 × 1,5 =', r: '3' }, { l: '42 × 0,5 =', r: '21' }, { l: '0,02 × 1 000 =', r: '20' }],
        indice: '× 0,5 = la moitié. × 1 000 : la virgule glisse de 3 rangs vers la droite.', exp: '3 → C · 21 → U · 20 → T', revoir: 'e57-regle' },
      { t: 'saisie', id: 'e57-mot', titre: 'Ex. 57 · Le mot caché', q: 'Tes 7 lettres : <b>E, R, A, F, C, U, T</b>. Remets-les dans l’ordre pour trouver un métier : il apporte le courrier !',
        champs: [{ l: 'Le mot :', r: ['facteur', 'le facteur'], txt: 1 }], indice: 'Il commence par F et finit par R.', exp: '<b>FACTEUR</b> 📬' },
      { t: 'info', id: 'tables', titre: 'Et les tables ?', c: 2, html: `<p>Mme Vassaux demande aussi à certains élèves de <b>réviser les tables</b>. 5 minutes suffisent :</p>
        <p><a class="btn" href="tables-multiplication.html">Jeu des tables de multiplication</a></p>
        <p class="note">Pour papa : dans le cahier, Lily écrit chaque calcul en entier. Ex. 34 : pas d’opération posée, on se sert de 126 × 49 = 6 174. Ex. 57 : réponse FACTEUR.</p>` }
    ] }
  ]
});
