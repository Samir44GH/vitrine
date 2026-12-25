// L'image de partage de chaque fiche : son signe gravé, son titre, son résultat.
// C'est elle qui s'affiche quand on envoie le lien d'un projet sur une
// messagerie ou un réseau social. Elle se fabrique seule à la construction.
import type { APIRoute, GetStaticPaths } from 'astro';
import { join } from 'node:path';
import { Resvg, type ResvgRenderOptions } from '@resvg/resvg-js';
import { projetsRanges, type Projet } from '../../projets';
import { signes } from '../../signes';
import { site, themes } from '../../site';
import { fr } from '../../typographie';

const ENCRE = '#16130e';
const PAPIER = '#efe9db';
const DOUX = '#5f574a';
const FILET = '#cdc4b0';

// resvg lit des polices TTF, pas des WOFF2 : voir scripts/polices.py.
const police = (f: string) => join(process.cwd(), 'scripts/polices', f);
const reglages: ResvgRenderOptions = {
  fitTo: { mode: 'width', value: 1200 },
  font: { fontFiles: [police('titre.ttf'), police('signature.ttf')], loadSystemFonts: false, defaultFontFamily: 'Titres' },
};

const propre = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const largeurs = new Map<string, number>();
function largeur(texte: string, corps: number) {
  const cle = `${corps}|${texte}`;
  if (!largeurs.has(cle)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="200"><text x="0" y="120" font-family="Titres" font-size="${corps}">${propre(texte)}</text></svg>`;
    largeurs.set(cle, new Resvg(svg, reglages).getBBox()?.width ?? 0);
  }
  return largeurs.get(cle)!;
}

// Coupe un texte en lignes qui tiennent dans la largeur donnée. Les espaces
// insécables ne se coupent pas : seule l'espace ordinaire sépare les mots.
function lignes(texte: string, corps: number, max: number) {
  const sorties: string[] = [];
  let ligne = '';
  for (const mot of texte.split(' ')) {
    const essai = ligne ? `${ligne} ${mot}` : mot;
    if (ligne && largeur(essai, corps) > max) { sorties.push(ligne); ligne = mot; } else ligne = essai;
  }
  return ligne ? [...sorties, ligne] : sorties;
}

// Le même nombre de lignes, mais de longueurs voisines : pas de mot seul à la fin.
function equilibrer(texte: string, corps: number, max: number) {
  const n = lignes(texte, corps, max).length;
  let largeurMax = max;
  while (largeurMax > max / 3 && lignes(texte, corps, largeurMax - 20).length === n) largeurMax -= 20;
  return lignes(texte, corps, largeurMax);
}

function dessiner(p: Projet) {
  const d = p.data;
  const max = 700;
  const titre = fr(d.title);
  // Le plus grand corps qui garde le titre sur deux lignes.
  const corps = [84, 74, 64].find((c) => lignes(titre, c, max).length <= 2) ?? 56;
  const t = equilibrer(titre, corps, max);
  const r = equilibrer(fr(d.bref?.resultat ?? d.summary), 31, max).slice(0, 4);
  // Le texte se centre sur le signe (son milieu est à 324).
  const pas = corps * 1.06;
  const hautTitre = 324 - (t.length * pas + 30 + r.length * 42) / 2 + corps * 0.82;
  const hautResultat = hautTitre + (t.length - 1) * pas + corps * 0.24 + 30 + 28;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPIER}"/>
  <rect x="820" y="170" width="308" height="308" rx="54" fill="${ENCRE}"/>
  <g transform="translate(862 212) scale(4.667)" fill="none" stroke="${PAPIER}" color="${PAPIER}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${signes[d.sigil].replaceAll(' pathLength="1"', '')}</g>
  <text x="72" y="104" font-family="Great Vibes" font-size="58" fill="${ENCRE}">${propre(site.name)}</text>
  ${t.map((l, i) => `<text x="72" y="${hautTitre + i * pas}" font-family="Titres" font-size="${corps}" fill="${ENCRE}">${propre(l)}</text>`).join('\n  ')}
  ${r.map((l, i) => `<text x="72" y="${hautResultat + i * 42}" font-family="Titres" font-size="31" fill="${DOUX}">${propre(l)}</text>`).join('\n  ')}
  <path d="M72 536H1128" stroke="${FILET}" stroke-width="1.5"/>
  <text x="72" y="580" font-family="Titres" font-size="25" fill="${ENCRE}">${propre(fr(themes[d.theme].nom))}</text>
</svg>`;
}

export const getStaticPaths = (async () => {
  const { liste } = await projetsRanges();
  return liste.map((p) => ({ params: { id: p.id }, props: { p } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ p: Projet }> = ({ props }) =>
  new Response(new Uint8Array(new Resvg(dessiner(props.p), reglages).render().asPng()), { headers: { 'Content-Type': 'image/png' } });
