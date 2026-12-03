/* ENVOL · moteur des modules (une idée par écran, feedback expliqué, récupération, progression) */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const COUL = ['#E0457B', '#7E62C9', '#3BB08F', '#F28C4B'];
const ICO_SON = '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#7E62C9"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="#7E62C9" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const norm = v => String(v ?? '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ |\s+/g, '').replace(/[’']/g, "'").replace(/€|km|ans?$/g, '').replace(',', '.');
const egal = (saisi, rep) => {
  const reps = Array.isArray(rep) ? rep : [rep];
  return reps.some(r => {
    const a = norm(saisi), b = norm(r);
    if (a === b) return true;
    const na = parseFloat(a), nb = parseFloat(b);
    return a !== '' && /^-?[\d.]+$/.test(a) && /^-?[\d.]+$/.test(b) && Math.abs(na - nb) < 1e-9;
  });
};

/* ---------- son, voix, confettis ---------- */
let audio, sonOn = store.get('envol:son', false);
function chime(ok = true) {
  if (!sonOn || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    (ok ? [659, 784, 1047] : [330, 262]).forEach((hz, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .1;
      o.type = 'sine'; o.frequency.value = hz;
      g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .25);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .26);
    });
  } catch {}
}
function parle(txt) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(txt.replace(/−|–/g, ' moins ').replace(/×/g, ' fois ').replace(/□/g, ' case vide '));
  u.lang = 'fr-FR'; u.rate = .92;
  const v = speechSynthesis.getVoices().filter(v => v.lang.startsWith('fr'));
  u.voice = v.find(x => /natural|neural|online|google|amélie|denise/i.test(x.name)) || v[0] || null;
  speechSynthesis.speak(u);
}
function confettis(n = 36) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = ['#E0457B', '#B9A4E8', '#8ED8C1', '#FFC8A2', '#FFD36E'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i');
    s.className = 'confetti';
    s.style.left = Math.random() * 100 + 'vw';
    s.style.background = c[i % c.length];
    s.style.animationDelay = Math.random() * .4 + 's';
    s.style.animationDuration = 1.2 + Math.random() * .9 + 's';
    document.body.append(s);
    setTimeout(() => s.remove(), 2600);
  }
}

/* ---------- schémas ---------- */
function barres(sp) {
  const max = Math.max(...sp.lignes.map(l => l.parts.reduce((a, p) => a + p.w, 0)));
  return `<div class="barres" role="img" aria-label="${sp.aria || 'Schéma en barres'}">` + sp.lignes.map(l =>
    `<div class="barre-l"><span>${l.nom}</span><div class="bar">${l.parts.map(p =>
      `<div class="${p.q ? 'q' : p.c || 'bg1'}" style="width:${p.w / max * 100}%">${p.v}</div>`).join('')}</div></div>`).join('')
    + (sp.note ? `<p class="note" style="margin:.4em 0 0">${sp.note}</p>` : '') + '</div>';
}
function droite(sp) {
  const W = 600, H = 96, x = v => 30 + (v - sp.min) / (sp.max - sp.min) * (W - 60);
  let g = `<line x1="20" y1="50" x2="${W - 14}" y2="50" stroke="#3B2140" stroke-width="3"/><path d="M${W - 14} 44l10 6-10 6z" fill="#3B2140"/>`;
  for (let v = sp.min; v <= sp.max + 1e-9; v += sp.pas)
    g += `<line x1="${x(v)}" y1="42" x2="${x(v)}" y2="58" stroke="#3B2140" stroke-width="2"/><text x="${x(v)}" y="82" text-anchor="middle" font-size="15" font-weight="700" fill="#6B4A70">${String(+v.toFixed(2)).replace('.', ',')}</text>`;
  (sp.points || []).forEach(p =>
    g += `<circle cx="${x(p.v)}" cy="50" r="9" fill="${p.c || '#E0457B'}"/><text x="${x(p.v)}" y="26" text-anchor="middle" font-size="15" font-weight="800" fill="${p.c || '#E0457B'}">${p.l}</text>`);
  return `<div class="droite"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${sp.aria || 'Droite graduée'}">${g}</svg></div>`;
}
window.SCHEMA = { barres, droite };

/* ---------- moteur ---------- */
function lancer(M) {
  const app = $('#app');
  const cle = 'envol:' + M.id;
  const data = store.get(cle, { etoiles: 0, fait: false, erreurs: {}, essais: 0 });
  const ecrans = [{ t: 'intro' }];
  M.etapes.forEach((e, ei) => e.ecrans.forEach(s => ecrans.push({ ...s, _e: ei })));
  ecrans.push({ t: 'explique' }, { t: 'fin' });
  const nbQ = ecrans.filter(s => ['qcm', 'saisie', 'relier', 'colonne', 'tableau', 'pas'].includes(s.t)).length;
  let i = 0, retourA = null, premiers = 0;
  document.title = `${M.fiche} · ${M.titre} · ENVOL`;

  // barre du haut
  const sonBtn = $('#son');
  if (sonBtn) {
    const maj = () => { sonBtn.innerHTML = ICO_SON + (sonOn ? 'Son activé' : 'Son coupé'); sonBtn.setAttribute('aria-pressed', sonOn); };
    maj(); sonBtn.onclick = () => { sonOn = !sonOn; store.set('envol:son', sonOn); maj(); chime(); };
  }

  function sauver() { store.set(cle, data); }
  function erreur(s, txtRep) {
    const k = s.id || ('e' + ecrans.indexOf(s));
    const q = (s.q || s.titre || '').replace(/<[^>]+>/g, '');
    data.erreurs[k] = { q, rep: txtRep || '', n: (data.erreurs[k]?.n || 0) + 1 };
    sauver();
  }

  function cadre(s, type, couleur, inner) {
    const e = M.etapes[s._e];
    const pct = Math.round(i / (ecrans.length - 1) * 100);
    app.innerHTML = `
      <div class="entete"><span class="tag">${M.fiche}</span><span class="etape">${s._e != null ? `Étape ${s._e + 1}/${M.etapes.length} · ${e.titre}` : M.titre}</span></div>
      <div class="progression" aria-label="Progression ${pct} %"><i style="width:${pct}%"></i><span class="oiseau" style="left:${Math.max(3, pct)}%">${ART.oiseau()}</span></div>
      ${retourA != null ? `<p><button class="btn lav" id="retourEx">← Je retourne à mon exercice</button></p>` : ''}
      <section class="ecran" aria-live="polite"><span class="bande" style="background:${couleur}"></span>
        ${type ? `<span class="type" style="background:${couleur}22;color:${couleur}">${type}</span>` : ''}
        ${inner}
        <div id="fb"></div>
        <div class="nav-bas">${i > 0 && retourA == null ? '<button class="btn doux" id="prec">← Retour</button>' : '<span></span>'}<button class="btn" id="suite" ${s._pret ? '' : 'disabled'}>Suite →</button></div>
      </section>`;
    const logo = $('.logo .oiseau'); if (logo) logo.style.transform = `translateY(${-pct / 9}px) rotate(${-pct / 12}deg)`;
    $$('.ecoute', app).forEach(b => b.onclick = () => parle(b.closest('.consigne').querySelector('.txt').innerText));
    if ($('#prec')) $('#prec').onclick = () => { i--; rendu(); };
    if ($('#retourEx')) $('#retourEx').onclick = () => { i = retourA; retourA = null; rendu(); };
    $('#suite').onclick = () => { if (retourA != null) { i = retourA; retourA = null; } else i++; rendu(); };
    app.querySelector('h2,.consigne')?.scrollIntoView({ block: 'nearest' });
  }
  const consigne = (html, titre) => `<div class="consigne"><div class="txt">${titre ? `<h2>${titre}</h2>` : ''}${html}</div><button class="ecoute" aria-label="Écouter la consigne">${ICO_SON}</button></div>`;
  const pret = () => { $('#suite').disabled = false; };
  const avecSchema = s => (s.schema ? (s.schema.barres ? barres(s.schema.barres) : s.schema.droite ? droite(s.schema.droite) : s.schema.html || '') : '');

  function feedback(ok, titre, texte, s, extra = '') {
    const rv = s && s.revoir && retourA == null ? `<p><button class="lien" id="revoir">Revoir dans la leçon</button></p>` : '';
    $('#fb').innerHTML = `<div class="retour ${ok ? 'ok' : 'ko'}">${ART.chat(ok ? 'joie' : 'oups')}<div><b>${titre}</b><p>${texte}</p>${extra}${ok ? '' : rv}</div></div>`;
    if ($('#revoir')) $('#revoir').onclick = () => { const k = ecrans.findIndex(x => x.id === s.revoir); if (k >= 0) { retourA = i; i = k; rendu(); } };
  }

  // gestion commune des essais : 1er faux → indice ; 2e faux → explication + solution
  function essais(s, verifier, montrerSol, txtSol) {
    let n = 0, fini = false;
    return () => {
      if (fini) return;
      const r = verifier();
      if (r === null) { feedback(false, 'Il manque une réponse', 'Complète toutes les cases avant de vérifier.', null); return; }
      n++;
      if (r) {
        fini = true; if (n === 1) premiers++;
        chime(true); if (n === 1) confettis(18);
        feedback(true, n === 1 ? 'Bravo, du premier coup !' : 'Oui, c’est ça !', s.exp || '', s);
        $$('#zone input, #zone button').forEach(x => { if (!x.classList.contains('ecoute')) x.disabled = true; });
        $('#verif') && ($('#verif').hidden = true);
        pret();
      } else {
        chime(false);
        if (n === 1) feedback(false, 'Pas encore… petit indice', s.indice || 'Relis la consigne, puis réessaie.', s);
        else {
          erreur(s, txtSol);
          feedback(false, 'On regarde ensemble', (s.exp || '') , s, `<p><button class="btn lav" id="sol">Voir la réponse</button></p>`);
          $('#sol').onclick = () => { fini = true; montrerSol(); feedback(true, 'Voici la réponse', s.exp || '', s); pret(); $('#verif') && ($('#verif').hidden = true); };
        }
      }
    };
  }

  const R = {
    intro() {
      const s = { _pret: true };
      cadre(s, '', COUL[0], `
        <div style="display:grid;grid-template-columns:minmax(0,1fr) 150px;gap:16px;align-items:center">
          <div>${consigne(`<p class="note" style="margin:0">${M.chapitre}</p><h1>${M.titre}</h1><p><b>À la fin, tu sauras :</b></p>
          <ul class="objectifs">${M.objectifs.map((o, k) => `<li><span class="verbe v${k % 3 + 1}">${o[0]}</span> ${o[1]}</li>`).join('')}</ul>
          <p class="note">⏱️ Environ ${M.duree || 15} minutes · ${M.etapes.length} étapes · ${nbQ} défis</p>`)}</div>
          <div>${ART.licorne()}</div></div>`);
      $('#suite').textContent = 'C’est parti ! →';
    },
    rappel(s) { R.cartes(s, s.titre || 'Je me souviens ?', 'Rappel', COUL[1], 'Réponds dans ta tête, puis retourne chaque carte pour vérifier.'); },
    mots(s) { R.cartes(s, s.titre || 'Les mots à connaître', 'Mots-clés', COUL[2], 'Lis le mot, devine sa définition, puis retourne la carte.'); },
    cartes(s, titre, type, coul, aide) {
      cadre(s, type, coul, consigne(`<p>${aide}</p>`, titre) +
        `<div class="cartes">${s.cartes.map(c => `<button class="carte" aria-label="Carte : ${c.q.replace(/<[^>]+>/g, '')}. Clique pour retourner."><div class="in"><div class="f"><div>${c.q}<small>Clique pour retourner</small></div></div><div class="d">${c.r}</div></div></button>`).join('')}</div>`);
      const vues = new Set();
      $$('.carte', app).forEach((c, k) => c.onclick = () => { c.classList.toggle('tournee'); vues.add(k); if (vues.size === s.cartes.length) pret(); });
    },
    info(s) {
      s._pret = true;
      cadre(s, s.type || 'Je découvre', COUL[s.c ?? 0], consigne(s.html, s.titre) + avecSchema(s));
    },
    exemple(s) {
      cadre(s, 'Exemple résolu', COUL[3], consigne(`<p>${s.enonce}</p>`, s.titre) + avecSchema(s) + `<ol class="etapes" id="et"></ol><button class="btn doux" id="pas">Montre-moi l’étape 1</button><div id="pq"></div>`);
      let k = 0;
      $('#pas').onclick = () => {
        $('#et').insertAdjacentHTML('beforeend', `<li>${s.etapes[k]}</li>`); k++;
        if (k < s.etapes.length) $('#pas').textContent = `Montre-moi l’étape ${k + 1}`;
        else { $('#pas').remove(); pourquoi(); }
      };
      function pourquoi() {
        if (!s.pourquoi) { pret(); return; }
        const p = s.pourquoi;
        $('#pq').innerHTML = `<h3 style="margin-top:16px">🤔 ${p.q}</h3><div class="choix">${p.choix.map((c, j) => `<button data-j="${j}">${c}</button>`).join('')}</div>`;
        $$('#pq .choix button').forEach(b => b.onclick = () => {
          const ok = +b.dataset.j === p.bon;
          b.classList.add(ok ? 'bon' : 'faux');
          feedback(ok, ok ? 'Exactement !' : 'Hmm, regarde encore l’exemple.', ok ? p.exp : (p.indice || 'Relis les étapes une par une.'), null);
          if (ok) { chime(); pret(); }
        });
      }
    },
    qcm(s) {
      cadre(s, s.type || 'À toi !', COUL[1], consigne(`<p>${s.q}</p>`, s.titre) + avecSchema(s) + `<div class="choix" id="zone">${s.choix.map((c, j) => `<button data-j="${j}">${c}</button>`).join('')}</div>`);
      let choisi = null;
      const go = essais(s, () => choisi === s.bon, () => $$('#zone button')[s.bon].classList.add('bon'), s.choix[s.bon]);
      $$('#zone button').forEach(b => b.onclick = () => {
        choisi = +b.dataset.j; $$('#zone button').forEach(x => x.classList.remove('faux'));
        const ok = choisi === s.bon; go(); if (!ok) b.classList.add('faux'); else b.classList.add('bon');
      });
    },
    saisie(s) {
      cadre(s, s.type || 'À toi !', COUL[0], consigne(`<p>${s.q}</p>`, s.titre) + avecSchema(s) +
        `<div id="zone">${s.champs.map((c, j) => `<label class="saisie"><span>${c.l || ''}</span><input inputmode="${c.txt ? 'text' : 'decimal'}" autocomplete="off" spellcheck="false" data-j="${j}" aria-label="${(c.l || 'Réponse').replace(/<[^>]+>/g, '')}"><span class="unite">${c.u || ''}</span></label>`).join('')}</div>
        <button class="btn lav" id="verif">Vérifier</button>`);
      const ins = $$('#zone input');
      const go = essais(s, () => {
        if (ins.some(x => !x.value.trim())) return null;
        let tout = true;
        ins.forEach((x, j) => { const ok = egal(x.value, s.champs[j].r); x.classList.toggle('bon', ok); x.classList.toggle('faux', !ok); tout &&= ok; });
        return tout;
      }, () => ins.forEach((x, j) => { x.value = [].concat(s.champs[j].r)[0]; x.className = 'bon'; }), s.champs.map(c => [].concat(c.r)[0]).join(' ; '));
      $('#verif').onclick = go;
      ins.forEach(x => x.onkeydown = e => { if (e.key === 'Enter') go(); });
      ins[0]?.focus({ preventScroll: true });
    },
    relier(s) {
      const coul = ['#E0457B', '#7E62C9', '#2E9C7C', '#E07A2E', '#3A7BD5', '#B8285D', '#6B8E23'];
      cadre(s, 'Relier', COUL[2], consigne(`<p>${s.q}</p><p class="note">Clique sur un élément à gauche, puis sur celui qui va avec à droite.</p>`, s.titre) +
        `<div class="relier" id="zone"><div class="colonne">${s.g.map((x, j) => `<button data-g="${j}">${x}</button>`).join('')}</div><div class="colonne">${s.d.map((x, j) => `<button data-d="${j}">${x}</button>`).join('')}</div></div>`);
      let actif = null, liens = 0, fautes = 0;
      const bonD = g => s.paires.filter(p => p[0] === g).map(p => p[1]);
      $$('[data-g]', app).forEach(b => b.onclick = () => { if (b.classList.contains('lie')) return; $$('[data-g]', app).forEach(x => x.classList.remove('actif')); b.classList.add('actif'); actif = +b.dataset.g; });
      $$('[data-d]', app).forEach(b => b.onclick = () => {
        if (actif == null) { feedback(false, 'Commence à gauche', 'Choisis d’abord un élément dans la colonne de gauche.', null); return; }
        const d = +b.dataset.d;
        if (bonD(actif).includes(d) && (s.multi || !b.classList.contains('lie'))) {
          const c = coul[liens % coul.length], bg = $(`[data-g="${actif}"]`, app);
          [bg, b].forEach(x => { x.classList.remove('actif'); x.classList.add('lie'); x.style.background = c; });
          if (s.multi) b.dataset.n = (+b.dataset.n || 0) + 1;
          liens++; actif = null; chime(); $('#fb').innerHTML = '';
          if (liens === s.g.length) { if (!fautes) { premiers++; confettis(18); } feedback(true, fautes ? 'Tout est relié !' : 'Parfait, sans erreur !', s.exp || '', s); pret(); }
        } else {
          fautes++; b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 400); chime(false);
          if (fautes === 2) erreur(s, '');
          const ind = s.indices?.[actif];
          feedback(false, 'Ce n’est pas la bonne paire', ind || s.indice || 'Calcule, puis cherche le résultat dans l’autre colonne.', s);
        }
      });
    },
    colonne(s) {
      const larg = Math.max(...[...s.lignes, s.res].map(l => l.length)) + 1;
      const cell = (str, row, sig = '') => {
        const pad = larg - str.length;
        let h = `<span class="sig">${sig}</span>` + '<span></span>'.repeat(pad - 1);
        [...str].forEach((ch, k) => h += ch === '□' ? `<span><input maxlength="1" inputmode="numeric" data-r="${row}" data-k="${k}" aria-label="Chiffre manquant"></span>` : `<span>${ch}</span>`);
        return h;
      };
      cadre(s, 'Opération à trous', COUL[3], consigne(`<p>${s.q}</p>`, s.titre) +
        `<div id="zone"><div class="col">${s.lignes.map((l, r) => `<div class="ligne">${cell(l, r, r === s.lignes.length - 1 ? s.op : '')}</div>`).join('')}<div class="ligne res">${cell(s.res, s.lignes.length)}</div></div></div><button class="btn lav" id="verif">Vérifier</button>`);
      const sol = [...s.sol];
      const ins = $$('#zone input');
      ins.forEach((x, k) => x.oninput = () => { if (x.value && ins[k + 1]) ins[k + 1].focus(); });
      $('#verif').onclick = essais(s, () => {
        if (ins.some(x => !x.value.trim())) return null;
        let tout = true;
        ins.forEach(x => { const ok = x.value === sol[+x.dataset.r][+x.dataset.k]; x.classList.toggle('bon', ok); x.classList.toggle('faux', !ok); tout &&= ok; });
        return tout;
      }, () => ins.forEach(x => { x.value = sol[+x.dataset.r][+x.dataset.k]; x.className = 'bon'; }), sol.join(' / '));
    },
    tableau(s) {
      cadre(s, 'Tableau', COUL[1], consigne(`<p>${s.q}</p>`, s.titre) + avecSchema(s) +
        `<div class="tab-wrap" id="zone"><table class="tab"><thead><tr>${s.entetes.map((h, j) => `<th class="${s.totCol === j ? 'tot' : ''}">${h}</th>`).join('')}</tr></thead><tbody>${s.lignes.map((l, r) =>
          `<tr>${l.map((v, c) => c === 0 ? `<th class="${r === s.totLigne ? 'tot' : ''}">${v}</th>` : `<td class="${c === s.totCol || r === s.totLigne ? 'tot' : ''}">${v == null ? `<input inputmode="decimal" data-r="${r}" data-c="${c}" aria-label="${s.entetes[c]}, ${l[0]}">` : v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        <button class="btn lav" id="verif">Vérifier</button>`);
      const ins = $$('#zone input');
      $('#verif').onclick = essais(s, () => {
        if (ins.some(x => !x.value.trim())) return null;
        let tout = true;
        ins.forEach(x => { const ok = egal(x.value, s.sol[+x.dataset.r][+x.dataset.c]); x.classList.toggle('bon', ok); x.classList.toggle('faux', !ok); tout &&= ok; });
        return tout;
      }, () => ins.forEach(x => { x.value = s.sol[+x.dataset.r][+x.dataset.c]; x.className = 'bon'; }), '');
    },
    pas(s) {
      cadre(s, 'Calcul pas à pas', COUL[0], consigne(`<p>${s.q}</p>`, s.titre) + `<div id="zone"><ol class="etapes" id="lignes"><li class="calc">${s.expr}</li></ol><div id="cur"></div></div>`);
      let k = 0, fautes = 0;
      const etape = () => {
        const e = s.etapes[k];
        $('#cur').innerHTML = `<p>${e.consigne}</p><label class="saisie"><span class="calc">${e.calc} =</span><input inputmode="decimal" id="pin" aria-label="Résultat de ${e.calc.replace(/<[^>]+>/g, '')}"><button class="btn lav" id="pok">Valider</button></label>`;
        const inp = $('#pin'); inp.focus({ preventScroll: true });
        let n = 0;
        const v = () => {
          if (!inp.value.trim()) return;
          if (egal(inp.value, e.r)) {
            chime(); $('#fb').innerHTML = '';
            $('#lignes').insertAdjacentHTML('beforeend', `<li class="calc">${e.ligne}</li>`); k++;
            if (k < s.etapes.length) etape();
            else { $('#cur').innerHTML = ''; if (!fautes) { premiers++; confettis(18); } feedback(true, fautes ? 'Calcul terminé !' : 'Calcul parfait !', s.exp || '', s); pret(); }
          } else {
            n++; fautes++; inp.classList.add('faux'); chime(false);
            if (fautes === 2) erreur(s, s.etapes.at(-1).r);
            if (n === 1) feedback(false, 'Pas encore', e.indice || 'Refais ce petit calcul tranquillement.', s);
            else { feedback(false, 'Regarde bien', `${e.calc} = ${e.r}. Écris-le pour continuer.`, s); }
          }
        };
        $('#pok').onclick = v; inp.onkeydown = ev => { if (ev.key === 'Enter') v(); };
        inp.oninput = () => inp.classList.remove('faux');
      };
      etape();
    },
    explique() {
      const s = { _pret: false };
      cadre(s, 'Explique à papa', COUL[2], consigne(`<p>Explique à papa (ou à quelqu’un) ce que tu as appris, <b>à voix haute</b>, en utilisant ces ${M.explique.mots.length} mots :</p>
        <p>${M.explique.mots.map((m, k) => `<span class="verbe v${k % 3 + 1}" style="font-size:1.2rem">${m}</span>`).join(' ')}</p><p class="note">${M.explique.aide}</p>`, 'Deviens la prof ! 👩‍🏫') +
        `<div class="cases">${M.explique.mots.map(m => `<label><input type="checkbox"> J’ai utilisé « ${m} »</label>`).join('')}</div>`);
      const cs = $$('.cases input', app);
      cs.forEach(c => c.onchange = () => { if (cs.every(x => x.checked)) { pret(); chime(); } });
    },
    fin() {
      const ratio = nbQ ? premiers / nbQ : 1;
      const et = ratio >= .85 ? 3 : ratio >= .6 ? 2 : 1;
      data.etoiles = Math.max(data.etoiles || 0, et); data.fait = true; data.essais = (data.essais || 0) + 1; data.date = new Date().toLocaleDateString('fr-FR'); sauver();
      const s = { _pret: true };
      cadre(s, '', COUL[0], `<div class="badge">${ART.licorne()}<h2>Bravo Lily, ${M.fiche} terminée !</h2>
        <div class="etoiles" style="justify-content:center">${[1, 2, 3].map(n => n <= et ? ART.etoile() : ART.etoile('#E8D9E6')).join('')}</div>
        <p>${premiers} défis réussis du premier coup sur ${nbQ}.</p></div>
        <h3>Comment tu te sens avec cette fiche ?</h3><div class="humeurs">${['😟', '🙂', '😃'].map((h, k) => `<button aria-pressed="${data.humeur === k}" data-h="${k}" aria-label="${['Pas encore sûre', 'Ça va', 'Très sûre'][k]}">${h}</button>`).join('')}</div>
        <p class="note" style="text-align:center" id="hum"></p>
        <div class="rangee" style="justify-content:center"><a class="btn" href="${M.retour}">Retour à mes fiches</a><button class="btn doux" id="refaire">Refaire la fiche</button></div>`);
      confettis(60); chime();
      $('#suite').hidden = true;
      $$('.humeurs button').forEach(b => b.onclick = () => {
        data.humeur = +b.dataset.h; sauver();
        $$('.humeurs button').forEach(x => x.setAttribute('aria-pressed', x === b));
        $('#hum').textContent = ['Pas de souci : refais-la dans 1 jour, ça va venir !', 'Super. Une révision dans 3 jours et ce sera solide.', 'Génial ! Révise quand même dans 7 jours pour ne pas oublier.'][data.humeur];
      });
      $('#refaire').onclick = () => { i = 0; premiers = 0; rendu(); };
    }
  };
  function rendu() {
    speechSynthesis?.cancel?.();
    const s = ecrans[i];
    (R[s.t] || R.info)(s);
  }
  rendu();
}
window.ENVOL = { lancer, store, parle, confettis };
})();
