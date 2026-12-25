// Construit l'index de recherche, une fois les pages prêtes (voir « build » dans
// package.json).
//
// Pagefind sait couper « d'essai » en deux mots quand l'apostrophe est droite,
// mais pas quand elle est courbe : chercher « essai » ne trouvait donc pas
// « banc d’essai ». L'index se construit sur une copie des pages où les
// apostrophes sont droites ; les pages, elles, ne sont pas touchées, et la page
// de recherche remet les courbes à l'affichage.
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';
import { close, createIndex } from 'pagefind';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const { index, errors } = await createIndex();
if (!index) throw new Error(errors.join('\n'));

let n = 0;
for (const f of await readdir(dist, { recursive: true })) {
  if (!f.endsWith('.html')) continue;
  const page = await readFile(join(dist, f), 'utf8');
  if (!page.includes('data-pagefind-body')) continue; // seules les fiches sont indexées
  const { errors: e } = await index.addHTMLFile({
    sourcePath: relative('.', f).split(sep).join('/'),
    content: page.replaceAll('’', "'"),
  });
  if (e.length > 0) throw new Error(`${f} : ${e.join(', ')}`);
  n += 1;
}
const { errors: e } = await index.writeFiles({ outputPath: join(dist, 'pagefind') });
if (e.length > 0) throw new Error(e.join('\n'));
await close();
console.log(`recherche — ${n} fiches indexées`);
