/* ENVOL · Anglais · Words « Mascots » (E for English 6e, p. 46)
   Voix : chaque mot anglais est lu par une voix ANGLAISE (en-US), jamais par la voix française. */
(() => {
  const css = `.mc-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:12px 0}
  .mc{margin:0;background:#FFF6FA;border-radius:18px;padding:8px;text-align:center;box-shadow:0 2px 8px #e0457b1a}
  .mc img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px;background:#F9C6D9}
  .mc b{display:block;font-size:1.15rem;margin-top:6px}
  .mc small{display:block;color:#6B4A70}.mc .cr{display:block;font-size:.62rem;color:#8a7a8c;margin-top:2px}
  .hp{border:0;background:#E0457B;color:#fff;border-radius:999px;padding:.25em .7em;font-size:1rem;cursor:pointer;margin:4px 2px}
  .hp:disabled{background:#c9b8c9;cursor:default}
  .mot{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:14px;background:#FFF6FA;margin:6px 0}
  .mot b{min-width:9em}.choix img,.saisie img{width:110px;height:110px;object-fit:cover;border-radius:12px;display:block}
  .choix button{display:inline-flex;flex-direction:column;align-items:center}
  .saisie>span:first-child{min-width:0}`;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

  /* ---------- voix anglaise (en-US, le manuel utilise l'anglais américain : school colors (US)) ---------- */
  let vEN = null, vFR = null;
  const choisir = () => {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    const us = vs.filter(v => /^en[-_]US/i.test(v.lang)), en = us.length ? us : vs.filter(v => /^en/i.test(v.lang));
    vEN = en.find(v => /natural|neural|online|google|samantha|aria|jenny|ava|guy/i.test(v.name)) || en[0] || null;
    const fr = vs.filter(v => /^fr/i.test(v.lang));
    vFR = fr.find(v => /natural|neural|online|google|am[ée]lie|denise/i.test(v.name)) || fr[0] || null;
    document.querySelectorAll('[data-en]').forEach(b => { if (!vEN && vs.length) { b.disabled = true; b.title = 'Voix anglaise indisponible'; } });
  };
  if ('speechSynthesis' in window) { choisir(); speechSynthesis.onvoiceschanged = choisir; }
  const dire = (txt, en) => {
    const u = new SpeechSynthesisUtterance(txt);
    if (en) { if (!vEN) return false; u.lang = 'en-US'; u.voice = vEN; u.rate = .85; }
    else { u.lang = 'fr-FR'; if (vFR) u.voice = vFR; u.rate = .92; }
    speechSynthesis.speak(u); return true;
  };
  window.sayEN = t => { speechSynthesis.cancel(); if (!dire(t, true)) avert(); };
  const avert = () => { const fb = document.getElementById('fb'); if (fb) fb.innerHTML = '<div class="retour ko"><div><b>Voix anglaise indisponible</b><p>Ton appareil n’a pas de voix anglaise. Écoute les mots sur le manuel numérique (ENT).</p></div></div>'; };
  // 🔊 sur un mot anglais
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-en]');
    if (b) { e.preventDefault(); e.stopImmediatePropagation(); sayEN(b.dataset.en); return; }
    // bouton « Écouter la consigne » : le français en voix française, l'anglais en voix anglaise, en lectures séparées
    const ec = e.target.closest('.ecoute');
    if (!ec) return;
    e.stopImmediatePropagation();
    const txt = ec.closest('.consigne').querySelector('.txt');
    const morceaux = [];
    const marche = n => {
      if (n.nodeType === 3) { const t = n.textContent.replace(/\s+/g, ' '); if (t.trim()) { const en = !!n.parentElement.closest('[lang="en"]'); const d = morceaux.at(-1); if (d && d.en === en) d.t += t; else morceaux.push({ t, en }); } return; }
      if (n.nodeType === 1 && !n.matches('[data-en],.cr,button')) n.childNodes.forEach(marche);
    };
    marche(txt);
    speechSynthesis.cancel();
    morceaux.forEach(m => dire(m.t.replace(/×/g, ' fois '), m.en));
  }, true);
})();

/* ---------- les mots et leurs photos (Unsplash) ---------- */
const U = id => `https://images.unsplash.com/photo-${id}?w=320&h=320&fit=crop&crop=entropy&q=70&fm=jpg`;
const M = {
  dog: { en: 'a dog', fr: 'un chien', id: '1497993950456-cdb57afd1cf1', cr: 'Ken Reid', alt: 'Un chien noir avec un collier blanc.' },
  bulldog: { en: 'a bulldog', fr: 'un bouledogue', id: '1530100493986-978cbf8b782a', cr: 'David Manning', alt: 'Un bouledogue anglais en noir et blanc.' },
  cat: { en: 'a cat', fr: 'un chat', id: '1490650034439-fd184c3c86a5', cr: 'Kari Shea', alt: 'Un chat tigré gris.' },
  lion: { en: 'a lion', fr: 'un lion', id: '1517221307009-b7d9ee4d630e', cr: 'David Howard', alt: 'La tête d’un lion avec sa crinière.', tip: '« i » se dit /aɪ/' },
  tiger: { en: 'a tiger', fr: 'un tigre', id: '1570250363652-0d8340128223', cr: 'mana5280', alt: 'Un tigre qui regarde l’objectif.', tip: '« i » se dit /aɪ/' },
  knight: { en: 'a knight', fr: 'un chevalier', id: '1792224994610-58729ef96c7c', cr: 'Alexander Chernin', alt: 'Deux chevaliers en armure qui s’entraînent.', tip: 'le k ne se prononce pas !' },
  eagle: { en: 'an eagle', fr: 'un aigle', id: '1744790405197-9ba0366351dd', cr: 'Hunter Masters', alt: 'Un pygargue à tête blanche (aigle américain) en vol.', tip: '« an » devant une voyelle' },
  dragon: { en: 'a dragon', fr: 'un dragon', id: '1759695463472-d044c7241b2a', cr: 'John Cardamone', alt: 'Une sculpture de dragon en bois dans la forêt.' },
  panther: { en: 'a panther', fr: 'une panthère', id: '1769001669086-69c1cc0217e7', cr: 'Linh Quach', alt: 'Une silhouette de panthère noire.', tip: '« th » se dit /θ/, langue entre les dents' },
  cougar: { en: 'a cougar', fr: 'un puma', id: '1786091321191-d99c4c3d7c43', cr: 'Kamil Adamowski', alt: 'Un puma qui marche dans un rayon de lumière.' },
  cardinal: { en: 'a cardinal', fr: 'un cardinal (oiseau rouge)', id: '1595166295888-394769dcafb4', cr: 'Robert Woeger', alt: 'Un cardinal rouge dans l’herbe.' },
  ram: { en: 'a ram', fr: 'un bélier', id: '1768148810103-f1c8fa5b69f0', cr: 'Ben Bramhall', alt: 'Un mouflon mâle (bélier) sur un rocher.' }
};
const hp = t => `<button class="hp" data-en="${t}" aria-label="Écouter ${t} en anglais">🔊</button>`;
const carte = k => `<figure class="mc"><img src="${U(M[k].id)}" alt="${M[k].alt}" loading="lazy"><figcaption><b lang="en">${M[k].en}</b>${hp(M[k].en)}<small>${M[k].fr}${M[k].tip ? '<br><em>' + M[k].tip + '</em>' : ''}</small><span class="cr">Photo ${M[k].cr} / Unsplash</span></figcaption></figure>`;
const grille = ks => `<div class="mc-grille">${ks.map(carte).join('')}</div>`;
const img = k => `<img src="${U(M[k].id)}" alt="${M[k].alt}">`;
const mot = (en, fr) => `<div class="mot"><b lang="en">${en}</b>${hp(en)}<span>${fr}</span></div>`;
const E = t => `<span lang="en">${t}</span>`;

ENVOL.lancer({
  id: 'anglais-words-mascots', fiche: 'Words p. 46', titre: 'Mascots · apprendre le vocabulaire', chapitre: 'Anglais · E for English · Words « Mascots »', duree: 10, retour: '../index.html#anglais',
  objectifs: [['Reconnaître', 'les 8 mascottes de la leçon et les 4 en plus'], ['Prononcer', 'chaque mot avec une vraie voix anglaise'], ['Écrire', 'les noms des mascottes sans erreur, pour ton polycopié']],
  explique: { mots: ['a knight', 'an eagle', 'a tiger'], aide: 'Montre les mots à papa et dis-lui les 3 pièges : le k muet, « an » devant une voyelle, le i qui se dit /aɪ/.' },
  etapes: [
    { titre: 'Les mascottes', ecrans: [
      { t: 'rappel', titre: 'Je me souviens ?', cartes: [
        { q: `Comment dit-on « grand » pour décrire quelqu’un ?`, r: `${E('tall')} (Tom’s World)` },
        { q: 'Devine : une « mascot », c’est quoi ?', r: 'Un animal ou un personnage qui représente une équipe ou une école. Aux États-Unis, chaque école a la sienne !' }] },
      { t: 'info', id: 'mots-mascottes', titre: 'Les 8 mascottes', c: 0, html: `<p>Clique sur 🔊 pour écouter chaque mot. Répète-le à voix haute, 2 fois.</p>${grille(['dog', 'bulldog', 'cat', 'lion', 'tiger', 'knight', 'eagle', 'dragon'])}` },
      { t: 'info', id: 'prono', titre: 'Les 3 pièges de prononciation', c: 1, html: `
        <div class="mot"><b lang="en">a knight</b>${hp('a knight')}<span>Le <b>k</b> est <b>muet</b> : on ne l’entend pas !</span></div>
        <div class="mot"><b lang="en">a lion · a tiger · a knight</b>${hp('a lion, a tiger, a knight')}<span>Le <b>i</b> se dit /aɪ/, comme dans « aïe ».</span></div>
        <div class="mot"><b lang="en">an eagle</b>${hp('an eagle')}<span>« <b>an</b> » et pas « a », car <span lang="en">eagle</span> commence par une voyelle.</span></div>` },
      { t: 'qcm', id: 'ecoute-tiger', type: 'J’écoute', titre: 'Écoute et choisis', q: `Clique sur ${hp('a tiger')} puis choisis la bonne photo.`,
        choix: [img('lion'), img('tiger'), img('cat')], bon: 1, indice: 'Écoute encore : le mot se termine par « -ger ».', exp: `C’est ${E('a tiger')}, un tigre.`, revoir: 'mots-mascottes' },
      { t: 'qcm', id: 'an-eagle', titre: 'a ou an ?', q: `${img('eagle')}<br>Comment écrit-on le nom de cette mascotte ?`,
        choix: ['a eagle', 'an eagle', 'an egle'], bon: 1, indice: 'Le mot commence par une voyelle (e).', exp: `${E('an eagle')} : « an » devant une voyelle, et on écrit « ea ».`, revoir: 'prono' },
      { t: 'relier', id: 'relier-mascottes', titre: 'Anglais ↔ français', q: 'Relie chaque mot anglais à sa traduction.',
        g: ['a dog', 'a bulldog', 'a cat', 'a lion', 'a tiger', 'a knight', 'an eagle', 'a dragon'],
        d: ['un chevalier', 'un chat', 'un aigle', 'un chien', 'un dragon', 'un tigre', 'un bouledogue', 'un lion'],
        paires: [[0, 3], [1, 6], [2, 1], [3, 7], [4, 5], [5, 0], [6, 2], [7, 4]], indice: 'Commence par les mots qui se ressemblent en français (lion, dragon).', exp: 'Bravo, les 8 mascottes sont reliées !' },
      { t: 'saisie', id: 'ecrire-1', type: 'Comme sur ton polycopié', titre: 'J’écris les noms (1/2)', q: 'Écris le nom anglais sous chaque mascotte (avec ou sans « a »).',
        champs: [{ l: img('dog'), r: ['dog', 'a dog'], txt: 1 }, { l: img('cat'), r: ['cat', 'a cat'], txt: 1 }, { l: img('lion'), r: ['lion', 'a lion'], txt: 1 }, { l: img('tiger'), r: ['tiger', 'a tiger'], txt: 1 }],
        indice: 'Vérifie l’orthographe : tiger s’écrit avec « i » puis « e ».', exp: 'a dog · a cat · a lion · a tiger', revoir: 'mots-mascottes' },
      { t: 'saisie', id: 'ecrire-2', type: 'Comme sur ton polycopié', titre: 'J’écris les noms (2/2)', q: 'Les plus difficiles ! Attention au k muet et au « an ».',
        champs: [{ l: img('bulldog'), r: ['bulldog', 'a bulldog'], txt: 1 }, { l: img('knight'), r: ['knight', 'a knight'], txt: 1 }, { l: img('eagle'), r: ['eagle', 'an eagle'], txt: 1 }, { l: img('dragon'), r: ['dragon', 'a dragon'], txt: 1 }],
        indice: 'knight : k-n-i-g-h-t (le k et le gh ne s’entendent pas). eagle : e-a-g-l-e.', exp: 'a bulldog · a knight · an eagle · a dragon', revoir: 'prono' }
    ] },
    { titre: 'Pour en dire plus', ecrans: [
      { t: 'info', id: 'mots-plus', titre: 'Bonus : 4 mascottes en plus', c: 2, html: `<p>Ces mascottes sont très courantes dans les écoles américaines. Écoute-les une fois.</p>${grille(['panther', 'cougar', 'cardinal', 'ram'])}` },
      { t: 'qcm', id: 'ecoute-ram', type: 'J’écoute', titre: 'Écoute et choisis', q: `Clique sur ${hp('a ram')} puis choisis la bonne photo.`,
        choix: [img('cougar'), img('cardinal'), img('ram')], bon: 2, indice: 'Un mot très court, qui rime avec « jam ».', exp: `C’est ${E('a ram')}, un bélier.`, revoir: 'mots-plus' },
      { t: 'info', id: 'poly', titre: 'Ton polycopié et ta leçon', c: 2, html: `
        <ol class="etapes"><li><b>Recopie</b> le nom de chaque mascotte sur le polycopié collé dans ton cahier : <span lang="en">a dog, a bulldog, a cat, a lion, a tiger, a knight, an eagle, a dragon</span>.</li>
        <li><b>Écoute</b> les mots sur le manuel numérique de l’ENT (page 46) et <b>répète</b> à voix haute.</li>
        <li><b>Cache</b> les mots anglais, regarde les images et dis-les de mémoire.</li></ol>
        <p class="note">Pour papa : montre une photo, Lily dit le mot en anglais, puis l’écrit. Pièges : le k muet de <span lang="en">knight</span>, « <span lang="en">an eagle</span> », le « i » de <span lang="en">tiger</span> qui se dit /aɪ/. Révision conseillée : demain, dans 3 jours, puis dans 7 jours.</p>` }
    ] }
  ]
});
