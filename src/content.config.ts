import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { nomsSignes } from './signes';

// Une fiche = un fichier Markdown dans src/content/projets/.
const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(220),
    year: z.number(),
    category: z.enum(['automatisation', 'web', 'conception']),
    status: z.enum(['en-ligne', 'en-cours', 'archive']).default('en-ligne'),
    stack: z.array(z.string()).default([]),
    // Signe gravé du projet — la liste est dans src/signes.ts
    sigil: z.enum(nomsSignes).default('grille'),
    // Famille de la page d'accueil — voir themes dans src/site.ts
    theme: z.enum(['garde-fous', 'verifier', 'systeme', 'marches', 'quotidien', 'creation']),
    // L'encadré « En bref », en tête de fiche
    bref: z.object({ probleme: z.string(), reponse: z.string(), resultat: z.string() }).optional(),
    // Le schéma du parcours : chaque étape dit qui agit
    flux: z.array(z.object({
      etape: z.string(),
      qui: z.enum(['source', 'code', 'ia', 'humain', 'sortie']),
    })).default([]),
    // Fiches voisines, par identifiant de fichier
    voirAussi: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { projets };
