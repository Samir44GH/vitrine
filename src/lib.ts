// Construit une adresse interne fiable quel que soit le format de BASE_URL.
export const url = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
};

// La même, complète (https://…) : pour les moteurs de recherche et les réseaux.
export const adresse = (path = '') => new URL(url(path), import.meta.env.SITE).href;
