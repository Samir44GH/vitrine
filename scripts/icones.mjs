// Refait les icônes PNG à partir de public/favicon.svg : l'onglet pour les
// navigateurs qui ne lisent pas le SVG, et l'écran d'accueil des téléphones.
// À lancer à la main si l'icône change : node scripts/icones.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';

const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
// resvg ne connaît pas le thème du visiteur : on fixe la version claire.
const svg = readFileSync(join(pub, 'favicon.svg'), 'utf8').replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*\}/, '');
const png = (source, taille) => new Resvg(source, { fitTo: { mode: 'width', value: taille } }).render().asPng();

writeFileSync(join(pub, 'favicon-96.png'), png(svg, 96));
// iOS arrondit lui-même les coins : on lui donne un carré plein.
writeFileSync(join(pub, 'apple-touch-icon.png'), png(svg.replace('rx="14"', ''), 180));
console.log('favicon-96.png et apple-touch-icon.png refaits');
