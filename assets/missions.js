/* ENVOL · missions de révision (ce que Lily doit réviser, et quand).
   Une mission = un contrôle (titre, matière, date du contrôle) + des séances réparties avant.
   Chaque séance : jour (AAAA-MM-JJ) + liste de fiches dans l'ordre.
   Une fiche : id (celui du catalogue), consigne courte, et si besoin url (lien direct vers une partie).
   La mission disparaît toute seule le lendemain du contrôle. */
window.MISSIONS = [
  { cle: 'anglais-test-2026-12-14', titre: 'Test d’anglais', matiere: 'anglais', date: '2026-12-14',
    but: 'Savoir te décrire, et décrire une autre personne.',
    seances: [
      { jour: '2026-12-11', fiches: [
        { id: 'anglais-project1', consigne: 'Apprends ta description par cœur, puis récite-la sans regarder.' }
      ] },
      { jour: '2026-12-12', fiches: [
        { id: 'anglais-tw-words', url: 'anglais/family-people.html#appear', consigne: 'Partie Appearance seulement : le tableau du livre p. 36.' },
        { id: 'anglais-project1', consigne: 'Rappel 5 min : redis ta description sans regarder.', rappel: true }
      ] },
      { jour: '2026-12-13', fiches: [
        { id: 'anglais-tw-guesswho', consigne: 'Décris d’autres personnes : cheveux, yeux, taille, lunettes.' },
        { id: 'anglais-tw-words', url: 'anglais/family-people.html#appear', consigne: 'Rappel 5 min : le quiz Appearance.', rappel: true }
      ] }
    ] }
];
