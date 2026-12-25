// La typographie française, posée toute seule sur chaque page.
//
// On écrit les textes au clavier, avec des espaces et des apostrophes
// ordinaires. À la construction, ce fichier les remplace par les bons signes :
// plus de deux-points ni de guillemet seul en début de ligne, plus de « 21 »
// d'un côté et de « h » de l'autre. Il est branché dans src/middleware.ts.

const INSECABLE = '\u00a0';
const FINE = '\u202f'; // espace fine insécable, devant ; ! ? et dans les grands nombres

const APOSTROPHE = /(?<=[\p{L}\d])(?:'|&#39;|&#x27;)/gu;
const UNITES = '%|°C|€|\\$|M\\$|Md\\$|h|min|s|j|pt|ans?|jours?|Ko|Mo';

const REGLES: [RegExp, string][] = [
  [/(?<=«) /g, INSECABLE],
  [/ (?=»)/g, INSECABLE],
  [/ (?=:)/g, INSECABLE],
  [/ (?=[;!?])/g, FINE],
  [/ (?=[→↗])/g, INSECABLE],
  [/(?<=←) /g, INSECABLE],
  [/(?<=n°) (?=\d)/g, INSECABLE],
  // 2 800, 1 134 : jamais coupés
  [/(?<=(?<!\d)\d{1,3}(?:[ \u202f\u00a0]\d{3})*) (?=\d{3}(?!\d))/g, FINE],
  // 21 h, 18,7 %, 20 °C, puis 16 h 06
  [new RegExp(`(?<=\\d) (?=(?:${UNITES})(?![\\p{L}\\d]))`, 'gu'), INSECABLE],
  [/(?<=\d[ \u00a0]h) (?=\d{2}(?!\d))/g, INSECABLE],
];

// Dans un message reproduit « sans retouche », aucun caractère visible n'est
// changé : seulement des espaces de même largeur, qui ne se coupent plus.
export function fr(texte: string, sansRetouche = false): string {
  let t = sansRetouche ? texte : texte.replace(APOSTROPHE, '’');
  for (const [motif, espace] of REGLES) t = t.replace(motif, sansRetouche ? INSECABLE : espace);
  return t;
}

// Le code, les scripts et les dessins ne sont jamais touchés.
const JETON = /<(script|style|pre|code|textarea|svg)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->|<(?:"[^"]*"|'[^']*'|[^'">])*>/gi;

export function typographie(html: string): string {
  let sortie = '';
  let pos = 0;
  let profondeur = 0; // > 0 : on est dans un message reproduit (.recu-corps)
  for (const m of html.matchAll(JETON)) {
    sortie += fr(html.slice(pos, m.index), profondeur > 0) + m[0];
    pos = m.index + m[0].length;
    if (profondeur > 0) {
      if (/^<div[\s>]/i.test(m[0])) profondeur += 1;
      else if (/^<\/div>/i.test(m[0])) profondeur -= 1;
    } else if (/^<div\b[^>]*\brecu-corps\b/i.test(m[0])) profondeur = 1;
  }
  return sortie + fr(html.slice(pos));
}
