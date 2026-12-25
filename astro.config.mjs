import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Adresse de publication. Pour un dépôt nommé « vitrine » :
//   https://samir44gh.github.io/vitrine/
// Pour le dépôt spécial « samir44gh.github.io » : mettre BASE_PATH="/" (voir README).
const site = process.env.SITE_URL ?? 'https://samir44gh.github.io';
const base = process.env.BASE_PATH ?? '/vitrine';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Une fiche se charge d'avance quand on survole son lien, pas dès qu'il est à
  // l'écran : la frise de l'accueil en montre vingt-quatre d'un coup.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Plan du site pour les moteurs de recherche (sans la page de recherche ni la 404).
  integrations: [sitemap({ filter: (page) => !/\/(recherche|404)\/?$/.test(page) })],
});
