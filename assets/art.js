/* ENVOL · illustrations originales (SVG) : chat Caramel, licorne Nuage, oiseau ENVOL, icônes de matières */
window.ART = (() => {
  const chat = (mood = 'joie') => `
<svg viewBox="0 0 160 170" class="art chat" aria-hidden="true">
  <ellipse cx="80" cy="160" rx="52" ry="7" fill="#3B2140" opacity=".12"/>
  <path class="queue" d="M118 140 C150 135 152 100 136 92 C128 88 124 98 132 102 C140 108 134 126 112 128Z" fill="#F29A52"/>
  <path d="M40 150 C34 110 50 86 80 86 C110 86 126 110 120 150Z" fill="#F6A964"/>
  <path d="M62 150 C60 124 68 110 80 110 C92 110 100 124 98 150Z" fill="#FFE3C9"/>
  <path d="M38 40 L46 6 L70 30Z" fill="#F6A964"/><path d="M122 40 L114 6 L90 30Z" fill="#F6A964"/>
  <path d="M46 34 L50 16 L62 30Z" fill="#F9C6D9"/><path d="M114 34 L110 16 L98 30Z" fill="#F9C6D9"/>
  <ellipse cx="80" cy="56" rx="46" ry="38" fill="#F6A964"/>
  <path d="M66 22 Q80 30 94 22 M70 30 Q80 36 90 30" stroke="#E0843E" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${mood === 'oups'
    ? `<path d="M56 56 q8 -6 16 0 M88 56 q8 -6 16 0" stroke="#3B2140" stroke-width="4" fill="none" stroke-linecap="round"/>`
    : `<g class="yeux"><ellipse cx="62" cy="56" rx="7" ry="9" fill="#3B2140"/><ellipse cx="98" cy="56" rx="7" ry="9" fill="#3B2140"/>
       <circle cx="64.5" cy="52" r="2.6" fill="#fff"/><circle cx="100.5" cy="52" r="2.6" fill="#fff"/></g>`}
  <ellipse cx="50" cy="70" rx="8" ry="5" fill="#F48FB1" opacity=".55"/><ellipse cx="110" cy="70" rx="8" ry="5" fill="#F48FB1" opacity=".55"/>
  <path d="M76 66 L84 66 L80 71Z" fill="#E0457B"/>
  <path d="M80 71 q-6 8 -12 3 M80 71 q6 8 12 3" stroke="#3B2140" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M30 64 h-18 M30 72 l-16 5 M130 64 h18 M130 72 l16 5" stroke="#3B2140" stroke-width="2" stroke-linecap="round" opacity=".55"/>
  <ellipse cx="64" cy="150" rx="12" ry="7" fill="#FFE3C9"/><ellipse cx="96" cy="150" rx="12" ry="7" fill="#FFE3C9"/>
</svg>`;

  const licorne = () => `
<svg viewBox="0 0 190 190" class="art licorne" aria-hidden="true">
  <defs><linearGradient id="crin" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F48FB1"/><stop offset=".35" stop-color="#B9A4E8"/><stop offset=".7" stop-color="#8ED8C1"/><stop offset="1" stop-color="#FFC8A2"/></linearGradient>
  <linearGradient id="corne" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFD36E"/><stop offset="1" stop-color="#FFF3C4"/></linearGradient></defs>
  <ellipse cx="95" cy="180" rx="60" ry="7" fill="#3B2140" opacity=".1"/>
  <path d="M60 178 C52 140 60 112 80 98 L120 104 C128 130 126 160 122 178Z" fill="#fff" stroke="#E9DDF3" stroke-width="2"/>
  <path d="M70 92 C40 98 36 70 50 50 C60 34 84 26 104 30 C134 36 150 60 146 84 C144 100 130 110 112 108 C100 120 82 118 70 92Z" fill="#fff" stroke="#E9DDF3" stroke-width="2"/>
  <path d="M128 98 C150 96 158 80 152 66 C146 58 136 62 132 70" fill="#FFE8F0"/>
  <path class="corne" d="M92 32 L104 -2 L112 34Z" fill="url(#corne)"/>
  <path d="M96 22 l12 -3 M98 12 l10 -3" stroke="#F2B544" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M80 34 L72 14 L92 30Z" fill="#fff" stroke="#E9DDF3" stroke-width="2"/>
  <path class="criniere" d="M84 30 C56 26 40 48 44 74 C46 92 40 108 30 120 C52 122 66 106 70 92 C62 76 66 54 84 44 C96 40 106 40 116 36 C108 28 96 26 84 30Z" fill="url(#crin)"/>
  <ellipse cx="112" cy="66" rx="7" ry="9" fill="#3B2140"/><circle cx="114.5" cy="62" r="2.6" fill="#fff"/>
  <path d="M104 56 l-4 -5 M110 54 l-1 -6 M116 55 l2 -6" stroke="#3B2140" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="128" cy="84" rx="8" ry="5" fill="#F48FB1" opacity=".6"/>
  <circle cx="146" cy="78" r="2.2" fill="#C98AA6"/>
  <path d="M136 92 q6 4 12 0" stroke="#3B2140" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M60 150 C40 156 36 176 52 176" stroke="url(#crin)" stroke-width="10" fill="none" stroke-linecap="round"/>
</svg>`;

  const oiseau = () => `
<svg viewBox="0 0 64 64" class="art oiseau" aria-hidden="true">
  <path class="aile" d="M30 34 C18 16 4 18 2 26 C14 26 20 32 26 40Z" fill="#B9A4E8"/>
  <ellipse cx="34" cy="38" rx="18" ry="14" fill="#E0457B"/>
  <path d="M40 30 C52 10 62 14 62 22 C54 22 48 28 44 36Z" fill="#F9C6D9"/>
  <circle cx="44" cy="34" r="3" fill="#3B2140"/><circle cx="45" cy="33" r="1" fill="#fff"/>
  <path d="M52 37 l9 2 -9 4Z" fill="#FFC36B"/>
  <path d="M20 44 l-12 6 10 1Z" fill="#E0457B"/>
</svg>`;

  const etoile = (c = '#FFD36E') => `<svg viewBox="0 0 24 24" class="art etoile" aria-hidden="true"><path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6 5.6 21.1 7 14l-5.3-5 7.2-.9z" fill="${c}"/></svg>`;

  const icones = {
    maths: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="8" width="48" height="48" rx="14" fill="#fff" opacity=".7"/><path d="M20 22h10M25 17v10M36 22h10M20 42l8-8M28 42l-8-8M36 38h10M36 44h10" stroke="#3B2140" stroke-width="4" stroke-linecap="round"/></svg>`,
    francais: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 14c8-4 16-4 22 2v36c-6-6-14-6-22-2z" fill="#fff"/><path d="M54 14c-8-4-16-4-22 2v36c6-6 14-6 22-2z" fill="#fff" opacity=".75"/><path d="M16 24h10M16 31h10M38 24h10M38 31h10" stroke="#3B2140" stroke-width="3" stroke-linecap="round"/></svg>`,
    anglais: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 14h40a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H26l-12 9v-9H8a0 0 0 0 1 0 0z" fill="#fff"/><text x="31" y="38" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="17" fill="#3B2140">Hi!</text></svg>`,
    histoire: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="#fff"/><path d="M18 26c6 2 8-4 14-2s4 8 10 8 6-6 8-4M14 38c8-2 10 4 16 2s10-2 14 2" stroke="#3B2140" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
    sciences: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M26 8h12M28 8v16L14 48a6 6 0 0 0 5 9h26a6 6 0 0 0 5-9L36 24V8" fill="#fff" stroke="#3B2140" stroke-width="3" stroke-linejoin="round"/><circle cx="28" cy="46" r="3" fill="#E0457B"/><circle cx="37" cy="40" r="2" fill="#8ED8C1"/></svg>`,
    emc: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 52S10 40 10 24a11 11 0 0 1 22-3 11 11 0 0 1 22 3c0 16-22 28-22 28z" fill="#fff"/><path d="M22 28l7 7 13-13" stroke="#3B2140" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`
  };
  return { chat, licorne, oiseau, etoile, icones };
})();
