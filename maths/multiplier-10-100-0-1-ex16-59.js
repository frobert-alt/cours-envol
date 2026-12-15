/* Chaîne d'opérations : départ → flèches → cases */
const CH = (depart, ops, total) => {
  const box = v => `<span style="display:inline-block;min-width:3.2em;padding:.35em .6em;border-radius:14px;background:${v === '…' ? '#fff' : '#F9C6D9'};border:2px ${v === '…' ? 'dashed #E0457B' : 'solid #F9C6D9'};font-weight:800;color:#3B2140;text-align:center">${v}</span>`;
  const fl = o => `<span style="display:inline-flex;flex-direction:column;align-items:center;margin:0 .3em;color:#E0457B;font-weight:800"><small style="font-size:.95rem">${o}</small><span style="font-size:1.5rem;line-height:1">⟶</span></span>`;
  return `<div role="img" aria-label="Chaîne de calculs qui part de ${depart}" style="margin:12px 0;padding:14px;border-radius:20px;background:#FFF6FA;text-align:center">
    ${total ? `<div style="color:#7E62C9;font-weight:800;margin-bottom:6px">⤺ grande flèche : ${total} ⤻</div>` : ''}
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;row-gap:8px">${box(depart)}${ops.map(o => fl(o[0]) + box(o[1])).join('')}</div></div>`;
};

ENVOL.lancer({
  id: 'maths-c4-ex16-59', fiche: 'Ex. 16 p. 70 et 59 p. 72', titre: 'Multiplier par 10, 100… et par 0,1 ; 0,01…', chapitre: 'Maths · Chapitre 4 · Multiplication de nombres décimaux', duree: 15, retour: '../index.html#maths',
  objectifs: [['Déplacer', 'la virgule vers la droite pour × 10, × 100, × 1 000'], ['Déplacer', 'la virgule vers la gauche pour × 0,1, × 0,01, × 0,001'], ['Trouver', 'le nombre de la grande flèche dans une chaîne']],
  explique: { mots: ['la virgule se déplace', 'vers la droite', 'vers la gauche'], aide: 'Par exemple : « Quand je multiplie par 100, la virgule se déplace de 2 rangs… »' },
  etapes: [
    { titre: 'La règle', ecrans: [
      { t: 'rappel', titre: 'Je me souviens ?', cartes: [
        { q: '45 × 10 = ?', r: '450' },
        { q: '7 × 100 = ?', r: '700' },
        { q: 'Combien de chiffres après la virgule dans 9,4 × 3,7 = 34,78 ?', r: '2 chiffres (1 + 1). Tu l’as vu samedi !' },
        { q: 'Devine : 0,1, c’est plus grand ou plus petit que 1 ?', r: 'Plus petit : c’est un dixième.' }] },
      { t: 'info', id: 'regle-virgule', titre: 'La virgule qui glisse', c: 1, html: `
        <p><b>× 10, × 100, × 1 000</b> → le nombre devient <b>plus grand</b> : la virgule se déplace <b>vers la droite</b> de 1, 2 ou 3 rangs.</p>
        <div class="tab-wrap"><table class="tab"><tr><th>3,62 × 10</th><th>3,62 × 100</th><th>3,62 × 1 000</th></tr>
        <tr><td class="bg1"><b>36,2</b><br><small>1 rang →</small></td><td class="bg1"><b>362</b><br><small>2 rangs →</small></td><td class="bg1"><b>3 620</b><br><small>3 rangs → (on ajoute un 0)</small></td></tr></table></div>
        <p><b>× 0,1, × 0,01, × 0,001</b> → le nombre devient <b>plus petit</b> : c’est comme <b>÷ 10, ÷ 100, ÷ 1 000</b>. La virgule se déplace <b>vers la gauche</b>.</p>
        <div class="tab-wrap"><table class="tab"><tr><th>27 × 0,1</th><th>27 × 0,01</th><th>27 × 0,001</th></tr>
        <tr><td class="bg3"><b>2,7</b><br><small>← 1 rang</small></td><td class="bg3"><b>0,27</b><br><small>← 2 rangs</small></td><td class="bg3"><b>0,027</b><br><small>← 3 rangs (on ajoute un 0)</small></td></tr></table></div>
        <p class="note">Astuce : le nombre de 0 dans 100 (deux 0) = le nombre de rangs (2). Pareil pour 0,01 : 2 rangs.</p>` },
      { t: 'exemple', id: 'ex-virgule', titre: 'Exemple : 4,5 × 100 et 4,5 × 0,01', enonce: 'Regarde la virgule glisser.',
        etapes: ['<span class="calc">4,5 × 100</span> : plus grand, 2 rangs <b>vers la droite</b>.', '4,5 → 45 → 450. Donc <b>4,5 × 100 = 450</b> (on a ajouté un 0).',
          '<span class="calc">4,5 × 0,01</span> : plus petit, 2 rangs <b>vers la gauche</b>.', '4,5 → 0,45 → 0,045. Donc <b>4,5 × 0,01 = 0,045</b>.'],
        pourquoi: { q: 'Pourquoi 4,5 × 0,01 est plus petit que 4,5 ?', choix: ['Multiplier par 0,01, c’est diviser par 100', 'Parce que 0,01 a une virgule', 'Ce n’est pas vrai, il est plus grand'], bon: 0, exp: 'Oui : × 0,01 revient à ÷ 100. On prend un centième du nombre.' } }
    ] },
    { titre: 'Ex. 16 p. 70', ecrans: [
      { t: 'qcm', id: 'e16-sens', titre: 'Ex. 16 · Dans quel sens ?', q: 'Pour <span class="calc">3,62 × 10</span>, la virgule se déplace de 1 rang…', schema: { html: CH('3,62', [['× 10', '…'], ['× 100', '…']], '× …') },
        choix: ['vers la droite', 'vers la gauche'], bon: 0, indice: '× 10 : le nombre devient plus grand ou plus petit ?', exp: 'Plus grand → vers la droite : 3,62 → 36,2.', revoir: 'regle-virgule' },
      { t: 'saisie', id: 'e16-cases', titre: 'Ex. 16 · Je complète les cases', q: 'Complète les deux cases de la chaîne.', schema: { html: CH('3,62', [['× 10', '…'], ['× 100', '…']], '× …') },
        champs: [{ l: '3,62 × 10 =', r: '36,2' }, { l: '36,2 × 100 =', r: '3620' }],
        indice: '× 100 : la virgule de 36,2 glisse de 2 rangs vers la droite. Il manque un chiffre ? On ajoute un 0.', exp: '3,62 × 10 = 36,2 puis 36,2 × 100 = 3 620.', revoir: 'regle-virgule' },
      { t: 'qcm', id: 'e16-grande', titre: 'Ex. 16 · La grande flèche', q: 'La grande flèche va directement de <b>3,62</b> à <b>3 620</b>. Par quoi multiplie-t-on ?', schema: { html: CH('3,62', [['× 10', '36,2'], ['× 100', '3 620']], '× …') },
        choix: ['× 110', '× 1 000', '× 100'], bon: 1, indice: '× 10 puis × 100, c’est × (10 × 100). Compte aussi les rangs : 3,62 → 3 620.', exp: '10 × 100 = 1 000, pas 10 + 100 ! La virgule a glissé de 3 rangs : × 1 000.', revoir: 'regle-virgule' }
    ] },
    { titre: 'Ex. 59 a) p. 72', ecrans: [
      { t: 'qcm', id: 'e59a-sens', titre: 'Ex. 59 a) · Plus grand ou plus petit ?', q: '<span class="calc">5 × 0,1</span> donne un nombre…', schema: { html: CH('5', [['× 0,1', '…'], ['× 0,01', '…'], ['× 100', '…']], '× …') },
        choix: ['plus grand que 5', 'plus petit que 5'], bon: 1, indice: '× 0,1, c’est comme ÷ 10.', exp: '× 0,1 = ÷ 10 : 5 devient 0,5. Plus petit !', revoir: 'regle-virgule' },
      { t: 'saisie', id: 'e59a-cases', titre: 'Ex. 59 a) · Je complète les cases', q: 'Astuce : 5 = 5,0. La virgule est cachée après le 5.', schema: { html: CH('5', [['× 0,1', '…'], ['× 0,01', '…'], ['× 100', '…']], '× …') },
        champs: [{ l: '5 × 0,1 =', r: '0,5' }, { l: '0,5 × 0,01 =', r: '0,005' }, { l: '0,005 × 100 =', r: '0,5' }],
        indice: '0,5 × 0,01 : la virgule glisse de 2 rangs vers la gauche → on ajoute des 0 devant : 0,005.', exp: '5 → 0,5 → 0,005 → 0,5. On revient à 0,5 !', revoir: 'regle-virgule' },
      { t: 'qcm', id: 'e59a-grande', titre: 'Ex. 59 a) · La grande flèche', q: 'La grande flèche va directement de <b>5</b> à <b>0,5</b>. Par quoi multiplie-t-on ?', schema: { html: CH('5', [['× 0,1', '0,5'], ['× 0,01', '0,005'], ['× 100', '0,5']], '× …') },
        choix: ['× 0,1', '× 10', '× 0,01'], bon: 0, indice: 'Ne regarde que le départ (5) et l’arrivée (0,5). La virgule glisse de combien de rangs, et dans quel sens ?', exp: '5 → 0,5 : 1 rang vers la gauche, donc × 0,1.', revoir: 'regle-virgule' }
    ] },
    { titre: 'Ex. 59 b) p. 72', ecrans: [
      { t: 'saisie', id: 'e59b-fleches', titre: 'Ex. 59 b) · Je trouve les flèches', q: 'Cette fois, ce sont les <b>multiplicateurs</b> qui manquent. Écris ce qu’il y a sur chaque petite flèche.', schema: { html: CH('27', [['× …', '2,7'], ['× …', '0,27'], ['× …', '0,027']], '× …') },
        champs: [{ l: '27 × … = 2,7', r: '0,1' }, { l: '2,7 × … = 0,27', r: '0,1' }, { l: '0,27 × … = 0,027', r: '0,1' }],
        indice: 'Le nombre devient plus petit, la virgule glisse de 1 rang vers la gauche à chaque flèche.', exp: 'À chaque flèche : 1 rang vers la gauche, donc × 0,1.', revoir: 'regle-virgule' },
      { t: 'qcm', id: 'e59b-grande', titre: 'Ex. 59 b) · La grande flèche', q: 'La grande flèche va directement de <b>27</b> à <b>0,027</b>. Par quoi multiplie-t-on ?', schema: { html: CH('27', [['× 0,1', '2,7'], ['× 0,1', '0,27'], ['× 0,1', '0,027']], '× …') },
        choix: ['× 0,3', '× 0,001', '× 0,01'], bon: 1, indice: 'Compte les rangs : 27 → 0,027. Ce n’est pas 0,1 + 0,1 + 0,1 !', exp: '3 rangs vers la gauche : × 0,001 (comme ÷ 1 000).', revoir: 'regle-virgule' }
    ] },
    { titre: 'Je récapitule', ecrans: [
      { t: 'relier', id: 'recap-v', titre: 'Chaque calcul avec son résultat', q: 'Relie chaque calcul à son résultat.',
        g: ['3,62 × 100', '5 × 0,01', '27 × 0,001', '0,5 × 1 000', '2,7 × 10'],
        d: ['0,05', '27', '362', '500', '0,027'],
        paires: [[0, 2], [1, 0], [2, 4], [3, 3], [4, 1]], indice: 'Plus grand → virgule vers la droite. Plus petit → vers la gauche.', exp: 'Bravo, tout est relié !' },
      { t: 'saisie', id: 'recap-mult', type: 'Je me souviens · samedi', titre: 'Multiplier deux décimaux', q: '<span class="calc">9,4 × 3,7 = ?</span> (94 × 37 = 3 478)', champs: [{ l: 'Résultat :', r: '34,78' }],
        indice: '1 + 1 = 2 chiffres après la virgule.', exp: '9,4 × 3,7 = 34,78.' },
      { t: 'info', id: 'cahier16', titre: 'Dans ton cahier', c: 2, html: `<p>Recopie chaque chaîne et complète-la :</p>
        <ul><li><b>16</b> : 3,62 → <b>36,2</b> → <b>3 620</b> · grande flèche <b>× 1 000</b></li>
        <li><b>59 a)</b> : 5 → <b>0,5</b> → <b>0,005</b> → <b>0,5</b> · grande flèche <b>× 0,1</b></li>
        <li><b>59 b)</b> : 27 → 2,7 → 0,27 → 0,027 · petites flèches <b>× 0,1</b> · grande flèche <b>× 0,001</b></li></ul>
        <p class="note">Pour papa : piège fréquent = additionner les multiplicateurs (10 + 100 = 110) au lieu de les multiplier (10 × 100 = 1 000). Demande : « Le nombre devient plus grand ou plus petit ? De combien de rangs glisse la virgule ? »</p>` }
    ] }
  ]
});
