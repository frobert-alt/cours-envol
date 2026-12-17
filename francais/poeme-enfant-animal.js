/* ENVOL · Français · Écrire le 4e poème « l'enfant-animal » (modèle : Indian-castor, Bruno Doucey)
   Le brouillon de Lily est gardé sur cet appareil (localStorage) ; rien n'est envoyé. */
(() => {
  const K = 'envol:francais-poeme-brouillon';
  const lire = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch { return {}; } };
  const ecrire = d => { try { localStorage.setItem(K, JSON.stringify(d)); } catch {} };
  document.head.insertAdjacentHTML('beforeend', `<style>
    .brouillon textarea{width:100%;min-height:3.2em;font:inherit;font-size:1.05rem;padding:.6em .8em;border-radius:14px;border:2px solid #B9A4E8;background:#fff;color:#3B2140;margin:.3em 0 .9em}
    .brouillon label{font-weight:800;display:block}.idees{display:flex;flex-wrap:wrap;gap:6px;margin:.4em 0}
    .idees span{background:#F9C6D9;border-radius:999px;padding:.2em .8em;font-size:.95rem}
    .plan{background:#FFF6FA;border-radius:18px;padding:14px 18px}.plan p{margin:.3em 0}.plan i{color:#8a7a8c}</style>`);
  document.addEventListener('input', e => { const t = e.target.closest('textarea[data-k]'); if (!t) return; const d = lire(); d[t.dataset.k] = t.value; ecrire(d); });
  const remplir = () => {
    const d = lire();
    document.querySelectorAll('textarea[data-k]').forEach(t => { if (!t.value && d[t.dataset.k]) t.value = d[t.dataset.k]; });
    const p = document.getElementById('monplan');
    if (p) {
      const v = k => (d[k] || '').trim() ? (d[k] || '').trim().replace(/[<>]/g, '').replace(/\n/g, '<br>') : '<i>(pas encore rempli)</i>';
      const h = `<p><b>Mon animal :</b> l’enfant-${(d.animal || '…').trim().replace(/[<>]/g, '')}</p><p><b>1. Le lieu de mon enfance :</b> ${v('lieu')}</p><p><b>2. Une saison, un moment :</b> ${v('saison')}</p>
        <p><b>3. Ce que je faisais (verbes en -ais) :</b> ${v('actions')}</p><p><b>4. Le secret / je deviens l’animal :</b> ${v('secret')}</p>
        <p><b>5. Aujourd’hui :</b> ${v('aujourdhui')}</p><p><b>6. Mais je reste… :</b> ${v('fin')}</p>`;
      if (p.dataset.h !== h) { p.dataset.h = h; p.innerHTML = h; }
    }
  };
  new MutationObserver(remplir).observe(document.getElementById('app'), { childList: true, subtree: true });
})();

const T = (k, label, aide, ph) => `<label for="t-${k}">${label}</label>${aide ? `<p class="note" style="margin:.1em 0">${aide}</p>` : ''}<textarea id="t-${k}" data-k="${k}" placeholder="${ph || ''}"></textarea>`;

ENVOL.lancer({
  id: 'francais-poeme-enfant-animal', fiche: 'Devoir du 4/01', titre: 'Mon poème de l’enfant-animal', chapitre: 'Français · Poésie · D’après « Indian-castor » de Bruno Doucey', duree: 15, retour: '../index.html#francais',
  objectifs: [['Repérer', 'les étapes du poème Indian-castor'], ['Choisir', 'mon animal et mes souvenirs'], ['Préparer', 'le brouillon de mon 4e poème, puis l’écrire dans mon cahier']],
  explique: { mots: ['un souvenir d’enfance', 'l’imparfait', 'l’enfant-animal'], aide: 'Lis ton brouillon à papa, puis explique-lui quel animal tu deviens et pourquoi.' },
  etapes: [
    { titre: 'Je comprends le modèle', ecrans: [
      { t: 'rappel', titre: 'Avant de commencer', cartes: [
        { q: 'Relis d’abord le poème « Indian-castor » (feuille de M. Mirgaine). Qui parle ?', r: 'Le poète, avec « je ». Il raconte un souvenir de son enfance.' },
        { q: 'Un vers, c’est quoi ? Et une strophe ?', r: 'Un vers = une ligne du poème. Une strophe = un groupe de vers séparé par un blanc.' }] },
      { t: 'qcm', id: 'sens', titre: 'De quoi parle le poème ?', q: 'Dans « Indian-castor », que faisait l’enfant près du ruisseau ?',
        choix: ['Il construisait un barrage, comme un castor', 'Il pêchait des poissons', 'Il nageait avec ses parents'], bon: 0,
        indice: 'Relis la strophe où il arrache des pierres et racle la terre.', exp: 'Il dressait un barrage : il devenait « l’enfant-castor ». C’est l’idée de l’enfant-animal !' },
      { t: 'info', id: 'recette', titre: 'La recette du poème', c: 1, html: `<p>Le poème suit ces étapes. <b>Ton poème suivra les mêmes.</b></p>
        <ol class="etapes"><li><b>Un lieu</b> de mon enfance (chez lui : un ruisseau de montagne).</li>
        <li><b>Les saisons</b> qui passent (la fin de l’hiver, puis l’été).</li>
        <li><b>Ce que je faisais</b>, avec des verbes d’action : « j’arrachais », « je raclais »…</li>
        <li><b>Le secret</b> : personne ne savait que je devenais un animal (« l’enfant-castor »).</li>
        <li><b>Aujourd’hui</b> : ce qui a changé (le sentier a disparu).</li>
        <li><b>La fin</b> : « Mais je reste… » : l’animal est toujours en moi.</li></ol>
        <p class="note">Les vers sont <b>libres</b> : pas de rimes obligatoires, des vers courts ou longs.</p>` },
      { t: 'qcm', id: 'imparfait', titre: 'Le temps des souvenirs', q: '« j’arrachais », « je raclais », « je dressais » : à quel temps sont ces verbes ?',
        choix: ['à l’imparfait', 'au présent', 'au futur'], bon: 0, indice: 'Ils finissent tous par -ais et racontent des habitudes du passé.', exp: 'L’imparfait (je …ais) : le temps des souvenirs et des habitudes. Utilise-le dans ton poème !', revoir: 'recette' },
      { t: 'relier', id: 'animaux-verbes', titre: 'Chaque animal a ses actions', q: 'Relie chaque enfant-animal à ce qu’il faisait. Ça va t’aider à trouver tes verbes.',
        g: ['l’enfant-castor', 'l’enfant-écureuil', 'l’enfant-chien', 'l’enfant-oiseau'],
        d: ['je grimpais aux branches', 'je dressais un barrage', 'je courais en reniflant l’herbe', 'je sautais du muret, les bras ouverts'],
        paires: [[0, 1], [1, 0], [2, 2], [3, 3]], indice: 'Pense à ce que fait chaque animal dans la nature.', exp: 'Bravo ! À toi de trouver les actions de TON animal.' }
    ] },
    { titre: 'Je prépare mon brouillon', ecrans: [
      { t: 'info', id: 'b1', titre: 'Mon animal et mon lieu', c: 0, html: `<div class="brouillon">
        <p>Choisis un animal qui te ressemble quand tu étais petite. Des idées :</p>
        <div class="idees"><span>chien 🐶</span><span>chat</span><span>écureuil</span><span>hirondelle</span><span>renard</span><span>loutre</span><span>lapin</span><span>cheval</span></div>
        ${T('animal', 'Je suis l’enfant-…', '', 'ex. : chien')}
        ${T('lieu', '1. Le lieu de mon enfance', 'Un jardin, un bois, une plage, la cour de mamie… Ajoute un détail que l’on voit ou entend.', 'Mes idées…')}</div>
        <p class="note">Ton brouillon est gardé sur cet appareil. Tu peux revenir plus tard.</p>` },
      { t: 'info', id: 'b2', titre: 'Mes souvenirs', c: 3, html: `<div class="brouillon">
        ${T('saison', '2. Une saison, un moment', 'L’hiver, l’été, le mercredi après-midi… Comment était le lieu ?', '')}
        ${T('actions', '3. Ce que je faisais (3 ou 4 verbes à l’imparfait)', 'Comme dans le poème : « je …ais ». Un verbe par ligne.', 'je …ais\nje …ais\nje …ais')}</div>` },
      { t: 'info', id: 'b3', titre: 'Le secret et la fin', c: 2, html: `<div class="brouillon">
        ${T('secret', '4. Le secret : personne ne savait que…', 'Que tu devenais l’enfant-… de quel endroit ?', '')}
        ${T('aujourdhui', '5. Aujourd’hui…', 'Qu’est-ce qui a changé ? (tu as grandi, le lieu a changé…)', '')}
        ${T('fin', '6. Mais je reste…', 'La dernière phrase : l’animal est toujours en toi.', 'Mais je reste…')}</div>` },
      { t: 'info', id: 'plan', titre: 'Mon plan complet', c: 1, html: `<div class="plan" id="monplan"></div>
        <ol class="etapes"><li><b>Écris ton poème dans ton cahier</b> en suivant ton plan, une strophe par étape.</li>
        <li>Transforme tes idées en <b>vers courts</b>, comme dans « Indian-castor ».</li>
        <li>Relis : verbes à l’imparfait en <b>-ais</b> ? Majuscule au début ? Titre : « Enfant-… » ?</li></ol>
        <p class="note">Pour papa : c’est Lily qui écrit ses idées et ses vers. Tu peux lui poser 3 questions : « Où étais-tu ? Que faisais-tu ? Quel animal devenais-tu ? ». Ne pas écrire à sa place.</p>` }
    ] }
  ]
});
