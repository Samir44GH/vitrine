import { defineMiddleware } from 'astro:middleware';
import { typographie } from './typographie';

// Chaque page passe ici une fois construite : c'est là que se pose la
// typographie française, sans qu'aucune fiche ait à s'en occuper.
export const onRequest = defineMiddleware(async (_contexte, suite) => {
  const reponse = await suite();
  if (!reponse.headers.get('content-type')?.includes('text/html')) return reponse;
  return new Response(typographie(await reponse.text()), reponse);
});
