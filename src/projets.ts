import { getCollection, type CollectionEntry } from 'astro:content';
import { site, themes } from './site';

export type Projet = CollectionEntry<'projets'>;
export type Famille = keyof typeof themes;

// L'ordre des projets, décidé ici et nulle part ailleurs : famille après
// famille (l'ordre de site.ts), puis « order » dans chaque famille. L'accueil,
// la numérotation et les liens « Précédent / Suivant » s'en servent tous.
export async function projetsRanges() {
  const tous = (await getCollection('projets')).sort(
    (a, b) => a.data.order - b.data.order || b.data.year - a.data.year,
  );
  const groupes = (Object.keys(themes) as Famille[])
    .map((k) => ({ k, ...themes[k], projets: tous.filter((p) => p.data.theme === k) }))
    .filter((g) => g.projets.length > 0);
  const liste = groupes.flatMap((g) => g.projets);
  const parId = new Map(liste.map((p) => [p.id, p]));

  // Un renvoi vers une fiche qui n'existe pas arrête la compilation, avec le
  // nom du fichier fautif : mieux vaut une erreur qu'un lien disparu en silence.
  for (const p of liste) {
    for (const v of p.data.voirAussi) {
      if (!parId.has(v)) throw new Error(`${p.id}.md : « voirAussi » cite « ${v} », absent de src/content/projets/.`);
    }
  }
  for (const { projet } of site.these.preuves) {
    if (!parId.has(projet)) throw new Error(`src/site.ts : une preuve cite « ${projet} », absent de src/content/projets/.`);
  }

  return { groupes, liste, parId };
}
