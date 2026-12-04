const T = v => [v, v + 's', v.replace(',', '.')];
ENVOL.lancer({
  id: 'maths-c5-course-eps', fiche: 'Exercice 3', titre: 'La course en EPS', chapitre: 'Maths · Chapitre 5 · Addition et soustraction', duree: 20, retour: '../index.html#maths',
  objectifs: [['Lire', 'un temps sur une droite graduée'], ['Comprendre', 'le piège du mot « devancer »'], ['Ranger', 'des temps du plus petit au plus grand']],
  explique: { mots: ['devancer', 'centième', 'ranger'], aide: 'Par exemple : « Adrien a devancé Dounia, donc Dounia a un temps plus grand… »' },
  etapes: [
    { titre: 'Lire les temps', ecrans: [
      { t: 'rappel', titre: 'Je me souviens ?', cartes: [
        { q: '1 dixième, c’est…', r: '<b>0,1</b> (1 chiffre après la virgule)' },
        { q: '1 centième, c’est…', r: '<b>0,01</b> (2 chiffres après la virgule)' },
        { q: 'Devine : dans une course, qui gagne ?', r: 'Celui qui a le <b>plus petit temps</b> ! C’est le plus rapide.' }] },
      { t: 'mots', cartes: [
        { q: '<b class="c1">devancer</b> quelqu’un', r: 'Arriver <b>avant</b> lui : ton temps est <b>plus petit</b> que le sien.' },
        { q: 'terminer <b class="c3">à 85 centièmes</b> de Léana', r: 'Arriver <b>après</b> Léana : on <b>ajoute</b> 0,85 s à son temps.' },
        { q: 'le <b class="c2">classement</b>', r: 'La liste des coureurs, du plus rapide (petit temps) au plus lent (grand temps).' },
        { q: '<b class="c4">ranger</b> dans l’ordre croissant', r: 'Du plus petit au plus grand, avec le signe <b>&lt;</b>.' }] },
      { t: 'info', id: 'enonce', titre: 'L’énoncé de l’exercice', c: 1, html: `<p>En EPS, Léana gagne la course en <b>21 secondes et 19 centièmes</b>.</p>
        <p>Indices :</p><ul><li>Adrien a devancé Dounia de <b>1 centième</b>.</li><li>Soraya a devancé Emilie de <b>3 dixièmes</b>.</li>
        <li>Mariam a devancé Jules de <b>6 centièmes</b>.</li><li>Jules a terminé à <b>85 centièmes</b> de Léana.</li></ul>
        <p><b>Mission :</b> retrouver le temps et le classement des 6 autres coureurs.</p>` },
      { t: 'qcm', id: 'ce-leana', titre: 'Le temps de Léana', q: '« 21 secondes et 19 centièmes » s’écrit :',
        choix: ['21,019 s', '21,19 s', '21,9 s'], bon: 1,
        indice: '19 centièmes : le chiffre des centièmes est le 2e après la virgule.', exp: '19 centièmes = 0,19. Donc <b>21,19 s</b>.' },
      { t: 'saisie', id: 'ce-droite', titre: 'Lis la droite graduée', q: 'Entre deux traits, il y a 0,1 = <b>10 centièmes</b>. Lis les temps d’Adrien et de Soraya.',
        schema: { droite: { min: 21.5, max: 22, pas: 0.1, points: [{ v: 21.55, l: 'Adrien' }, { v: 21.87, l: 'Soraya', c: '#7E62C9' }], aria: 'Droite graduée de 21,5 à 22. Adrien est à mi-chemin entre 21,5 et 21,6. Soraya est entre 21,8 et 21,9.' } },
        champs: [{ l: 'Adrien', r: T('21,55'), u: 's' }, { l: 'Soraya', r: T('21,87'), u: 's' }],
        indice: 'Adrien est pile au milieu entre 21,5 et 21,6. Soraya est 7 carreaux après 21,8.',
        exp: 'Adrien : <b>21,55 s</b>. Soraya : 21,8 + 0,07 = <b>21,87 s</b>.', revoir: 'enonce' }
    ] },
    { titre: 'Le piège de « devancer »', ecrans: [
      { t: 'exemple', id: 'ex-dounia', titre: 'Exemple résolu · Le temps de Dounia', enonce: 'Adrien a devancé Dounia de 1 centième. Adrien : 21,55 s. Quel est le temps de Dounia ?',
        schema: { barres: { lignes: [{ nom: 'Adrien', parts: [{ v: '21,55 s', w: 21.55, c: 'bg3' }] }, { nom: 'Dounia', parts: [{ v: '21,55 s', w: 21.55, c: 'bg3' }, { v: '+0,01', w: 2, c: 'bg4' }] }], aria: 'La barre de Dounia est un peu plus longue que celle d’Adrien.' } },
        etapes: ['Adrien a <b>devancé</b> Dounia : il est arrivé <b>avant</b> elle.', 'Donc Dounia a mis <b>plus de temps</b> : sa barre est la plus longue.',
          '1 centième = 0,01. J’ajoute : <span class="calc">21,55 + 0,01 = 21,56</span>.', 'Phrase réponse : <b>Le temps de Dounia est de 21,56 s.</b>'],
        pourquoi: { q: 'Pourquoi fait-on une addition ?', choix: ['Parce que Dounia est arrivée après Adrien, son temps est plus grand', 'Parce que « devancer » veut dire « plus »', 'Au hasard'], bon: 0,
          exp: 'Oui ! Arriver après = plus de temps = on ajoute. Le schéma décide, pas le mot.' } },
      { t: 'qcm', id: 'ce-emilie-q', titre: 'D’abord, réfléchis', q: '« Soraya a devancé Emilie. » Qui a le <b>plus grand</b> temps ?',
        choix: ['Soraya', 'Emilie', 'Elles ont le même temps'], bon: 1,
        indice: 'Devancer = arriver avant. Qui arrive après ?', exp: 'Emilie arrive après Soraya : elle a le plus grand temps.', revoir: 'ex-dounia' },
      { t: 'saisie', id: 'ce-emilie', titre: 'Le temps d’Emilie', q: 'Soraya (21,87 s) a devancé Emilie de <b>3 dixièmes</b>. Calcule le temps d’Emilie.',
        champs: [{ l: '21,87 + 0,3 =', r: T('22,17'), u: 's' }],
        indice: 'Attention : 3 <b>dixièmes</b> = 0,3 (et pas 0,03). Ajoute au chiffre des dixièmes : 8 + 3 = 11.',
        exp: '21,87 + 0,3 = <b>22,17</b>. Le temps d’Emilie est de 22,17 s.', revoir: 'ex-dounia' },
      { t: 'saisie', id: 'ce-jules', titre: 'Le temps de Jules', q: 'Jules a terminé à <b>85 centièmes</b> de Léana (21,19 s). Calcule le temps de Jules.',
        schema: { barres: { lignes: [{ nom: 'Léana', parts: [{ v: '21,19 s', w: 21.19, c: 'bg2' }] }, { nom: 'Jules', parts: [{ v: '21,19 s', w: 21.19, c: 'bg2' }, { v: '+0,85', w: 4, c: 'bg4' }] }] } },
        champs: [{ l: '21,19 + 0,85 =', r: T('22,04'), u: 's' }],
        indice: 'Léana a gagné : Jules arrive après, on ajoute. 19 centièmes + 85 centièmes = 104 centièmes = 1,04.',
        exp: '21,19 + 0,85 = <b>22,04</b>. Le temps de Jules est de 22,04 s.', revoir: 'ex-dounia' },
      { t: 'qcm', id: 'ce-mariam-q', titre: 'Le temps de Mariam · quelle opération ?', q: 'Mariam a devancé Jules (22,04 s) de 6 centièmes. Quel calcul fais-tu ?',
        choix: ['22,04 + 0,06', '22,04 − 0,06', '22,04 − 0,6'], bon: 1,
        indice: 'Mariam arrive avant Jules : son temps est-il plus grand ou plus petit ?',
        exp: 'Mariam arrive <b>avant</b> : son temps est plus petit, on <b>soustrait</b> 6 centièmes = 0,06.', revoir: 'ex-dounia' },
      { t: 'saisie', id: 'ce-mariam', titre: 'Le temps de Mariam', q: 'Calcule maintenant le temps de Mariam.',
        champs: [{ l: '22,04 − 0,06 =', r: T('21,98'), u: 's' }],
        indice: '22,04 − 0,04 = 22. Il reste encore 0,02 à enlever.',
        exp: '22,04 − 0,06 = <b>21,98</b>. Le temps de Mariam est de 21,98 s.' }
    ] },
    { titre: 'Ranger et classer', ecrans: [
      { t: 'relier', id: 'ce-relier', titre: 'Chaque coureur, son temps', q: 'Sans regarder en arrière : relie chaque coureur à son temps.',
        g: ['Adrien', 'Dounia', 'Soraya', 'Mariam', 'Jules', 'Emilie'], d: ['22,17 s', '21,56 s', '22,04 s', '21,55 s', '21,98 s', '21,87 s'],
        paires: [[0, 3], [1, 1], [2, 5], [3, 4], [4, 2], [5, 0]], indice: 'Retrouve le calcul : par exemple Dounia = Adrien + 0,01.' },
      { t: 'qcm', id: 'ce-compare', titre: 'Comparer', q: 'Quel temps est le plus petit : <b>21,98</b> ou <b>22,04</b> ?',
        choix: ['21,98', '22,04'], bon: 0,
        indice: 'Compare d’abord les parties entières : 21 et 22.', exp: '21 &lt; 22, donc <b>21,98 &lt; 22,04</b>. On n’a même pas besoin de regarder après la virgule !' },
      { t: 'saisie', id: 'ce-classement', titre: 'Le classement', q: 'Range les 6 coureurs du plus rapide au plus lent (Léana a gagné, elle n’est pas dans la liste).<br><span class="calc">21,55 &lt; 21,56 &lt; 21,87 &lt; 21,98 &lt; 22,04 &lt; 22,17</span>',
        champs: [{ l: '2e', r: 'Adrien', txt: 1 }, { l: '3e', r: 'Dounia', txt: 1 }, { l: '4e', r: 'Soraya', txt: 1 }, { l: '5e', r: 'Mariam', txt: 1 }, { l: '6e', r: 'Jules', txt: 1 }, { l: '7e', r: ['Emilie', 'Émilie'], txt: 1 }],
        indice: 'Le plus petit temps = le plus rapide. 21,55 s, c’est qui ?',
        exp: 'Adrien (21,55) – Dounia (21,56) – Soraya (21,87) – Mariam (21,98) – Jules (22,04) – Emilie (22,17).', revoir: 'enonce' },
      { t: 'qcm', id: 'ce-mix', titre: 'Défi mélangé · ordre de grandeur', q: 'Ordre de grandeur de 21,87 + 0,3 ?',
        choix: ['22 + 0 = 22', '21 + 3 = 24', '2 187 + 3'], bon: 0,
        indice: '21,87 est proche de 22, et 0,3 est proche de 0.', exp: '≈ 22. Et 22,17 est bien proche de 22 ✔️ : mon calcul est logique.' }
    ] }
  ]
});
