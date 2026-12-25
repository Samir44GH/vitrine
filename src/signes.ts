// Signes gravés, un par projet. Dessins géométriques originaux, dans un carré de 48.
// Pour en ajouter un : une entrée ici, et c'est tout — son nom devient aussitôt
// utilisable dans l'en-tête d'une fiche (champ « sigil »).
//
// Chaque forme porte pathLength="1" : sa longueur est ainsi normalisée, ce qui
// permet de la faire tracer au survol avec une seule règle CSS, quelle que soit
// sa taille réelle. Les formes pleines portent class="plein" : elles ne se
// tracent pas, elles apparaissent.
export const signes = {
  barres: '<path pathLength="1" d="M6 42V26"/><path pathLength="1" d="M16 42V14"/><path pathLength="1" d="M26 42V6"/><path pathLength="1" d="M36 42V18"/><path pathLength="1" d="M44 42V30"/>',
  cercles: '<circle class="plein" cx="24" cy="24" r="3.2" fill="currentColor" stroke="none"/><circle pathLength="1" cx="24" cy="24" r="10"/><circle pathLength="1" cx="24" cy="24" r="17.5"/>',
  rayons: '<path pathLength="1" d="M24 4v12M24 32v12M4 24h12M32 24h12"/><path pathLength="1" d="M10 10l8.5 8.5M29.5 29.5 38 38M38 10l-8.5 8.5M18.5 29.5 10 38"/>',
  vague: '<path pathLength="1" d="M5 18c6.3 0 6.3 8 12.7 8s6.3-8 12.6-8 6.4 8 12.7 8"/><path pathLength="1" d="M5 32c6.3 0 6.3 8 12.7 8s6.3-8 12.6-8 6.4 8 12.7 8" opacity=".55"/><path pathLength="1" d="M5 8c6.3 0 6.3 6 12.7 6S24 8 30.3 8 36.7 14 43 14" opacity=".3"/>',
  trame: '<path pathLength="1" d="M8 8v32M18 8v32M30 8v32M40 8v32"/><path pathLength="1" d="M6 16h36M6 26h36M6 36h36" opacity=".45"/>',
  chevrons: '<path pathLength="1" d="m8 18 16-10 16 10"/><path pathLength="1" d="m8 28 16-10 16 10" opacity=".6"/><path pathLength="1" d="m8 38 16-10 16 10" opacity=".3"/>',
  losange: '<rect pathLength="1" x="11" y="11" width="26" height="26" transform="rotate(45 24 24)"/><circle class="plein" cx="24" cy="24" r="5" fill="currentColor" stroke="none"/>',
  grille: '<rect pathLength="1" x="7" y="7" width="34" height="34" rx="2"/><path pathLength="1" d="M24 7v34M7 24h34"/>',
  // Une boucle : le trait qui revient sur lui-même, et la marque qu'il corrige
  boucle: '<path pathLength="1" d="M38 18.5A16 16 0 1 0 40 26"/><path pathLength="1" d="M31 17h8V9"/><circle class="plein" cx="24" cy="26" r="4" fill="currentColor" stroke="none"/>',
  // Un faisceau : plusieurs sources qui convergent en un seul point
  faisceau: '<path pathLength="1" d="M7 9 24 30M18 7l6 23M30 7l-6 23M41 9 24 30"/><path pathLength="1" d="M13 39h22" opacity=".5"/><circle class="plein" cx="24" cy="33" r="3.6" fill="currentColor" stroke="none"/>',
  // Une lueur : le point et son halo rompu
  lueur: '<circle class="plein" cx="24" cy="24" r="5" fill="currentColor" stroke="none"/><path pathLength="1" d="M24 8.5a15.5 15.5 0 0 1 13.4 7.7"/><path pathLength="1" d="M37.4 31.8A15.5 15.5 0 0 1 24 39.5"/><path pathLength="1" d="M10.6 31.8A15.5 15.5 0 0 1 10.6 16.2"/>',
  // Un refuge : l'abri et ce qui attend dessous
  refuge: '<path pathLength="1" d="M7 23 24 8l17 15"/><path pathLength="1" d="M12 23v17h24V23" opacity=".55"/><circle class="plein" cx="24" cy="32" r="4.5" fill="currentColor" stroke="none"/>',
  // L'aube : l'horizon, le disque qui monte, les premiers rayons
  aube: '<path pathLength="1" d="M4 38h40"/><path pathLength="1" d="M34 38a10 10 0 0 0-20 0"/><path pathLength="1" d="M24 10v6M10.5 16.5l4 4M37.5 16.5l-4 4" opacity=".6"/>',
  // Une balance : le fléau, les deux plateaux, le pivot
  balance: '<path pathLength="1" d="M24 8v32M15 40h18"/><path pathLength="1" d="M8 14h32"/><path pathLength="1" d="M8 14 3 26h10zM40 14l-5 12h10z" opacity=".6"/><circle class="plein" cx="24" cy="10" r="3" fill="currentColor" stroke="none"/>',
  // Des boules : cinq tirées, une à part, le témoin
  boules: '<circle pathLength="1" cx="12" cy="16" r="6"/><circle pathLength="1" cx="27" cy="13" r="6"/><circle pathLength="1" cx="19" cy="29" r="6"/><circle pathLength="1" cx="34" cy="27" r="6" opacity=".55"/><circle class="plein" cx="37" cy="40" r="3.4" fill="currentColor" stroke="none"/>',
  // Un interrupteur : le circuit ouvert, le levier levé
  interrupteur: '<path pathLength="1" d="M4 30h10M34 30h10"/><path pathLength="1" d="M14 30 31 18"/><circle class="plein" cx="14" cy="30" r="3.2" fill="currentColor" stroke="none"/><circle pathLength="1" cx="34" cy="30" r="3.2"/>',
  // Un pouls : la ligne qui bat, et le point qui la surveille
  pouls: '<path pathLength="1" d="M4 26h10l4-10 6 20 5-14 3 4h12"/><circle class="plein" cx="40" cy="12" r="3.4" fill="currentColor" stroke="none"/><path pathLength="1" d="M4 40h40" opacity=".35"/>',
  // Une carte : trois panneaux pliés et un repère
  carte: '<path pathLength="1" d="M6 12l12-5 12 5 12-5v29l-12 5-12-5-12 5z"/><path pathLength="1" d="M18 7v29M30 12v29" opacity=".5"/><circle class="plein" cx="24" cy="22" r="3.2" fill="currentColor" stroke="none"/>',
  // Un épi : la tige et ses grains, l'almanach des champs
  epi: '<path pathLength="1" d="M24 44V10"/><path pathLength="1" d="M24 16c-5-1-8-5-8-9 5 1 8 5 8 9zM24 16c5-1 8-5 8-9-5 1-8 5-8 9zM24 27c-5-1-8-5-8-9 5 1 8 5 8 9zM24 27c5-1 8-5 8-9-5 1-8 5-8 9z" opacity=".7"/><circle class="plein" cx="24" cy="6" r="2.8" fill="currentColor" stroke="none"/>',
  // Les saisons : quatre quarts d'un cercle, et l'un d'eux qui glisse
  saisons: '<path pathLength="1" d="M24 8A16 16 0 0 1 40 24"/><path pathLength="1" d="M40 24A16 16 0 0 1 24 40" opacity=".7"/><path pathLength="1" d="M24 40A16 16 0 0 1 8 24" opacity=".45"/><path pathLength="1" d="M10.5 15A16 16 0 0 1 21 8.3" opacity=".3"/><circle class="plein" cx="24" cy="24" r="3.6" fill="currentColor" stroke="none"/>',
  // Une passerelle : deux rives et le pont qui les relie
  passerelle: '<path pathLength="1" d="M4 34h8M36 34h8"/><path pathLength="1" d="M12 34c4-12 20-12 24 0"/><path pathLength="1" d="M18 28v6M24 26v8M30 28v6" opacity=".5"/><circle class="plein" cx="8" cy="34" r="3" fill="currentColor" stroke="none"/>',
  // Une sonde : l'antenne et ses ondes qui guettent
  sonde: '<path pathLength="1" d="M24 22v20M16 42h16"/><path pathLength="1" d="M17 15a10 10 0 0 1 14 0"/><path pathLength="1" d="M12 10a17 17 0 0 1 24 0" opacity=".5"/><circle class="plein" cx="24" cy="21" r="3.4" fill="currentColor" stroke="none"/>',
  // Un filet : les mailles tendues, et ce qu'elles retiennent
  filet: '<path pathLength="1" d="M4 12c10 10 30 10 40 0"/><path pathLength="1" d="M10 17 18 38M24 19v21M38 17l-8 21M7 26c11 6 23 6 34 0" opacity=".55"/><circle class="plein" cx="24" cy="31" r="3.4" fill="currentColor" stroke="none"/>',
  // Un banc d'essai : deux colonnes côte à côte, A et B, sur la même ligne
  banc: '<path pathLength="1" d="M4 40h40"/><path pathLength="1" d="M10 40V18h10v22"/><path pathLength="1" d="M28 40V12h10v28" opacity=".55"/><circle class="plein" cx="24" cy="8" r="3.2" fill="currentColor" stroke="none"/>',
  // Un masque : le loup, deux yeux, le trait qui efface
  masque: '<path pathLength="1" d="M5 18c6-4 13-4 19 1 6-5 13-5 19-1-1 9-6 14-12 14-3 0-5-2-7-5-2 3-4 5-7 5-6 0-11-5-12-14z"/><path pathLength="1" d="M12 22h6M30 22h6"/><path pathLength="1" d="M8 41h32" opacity=".45"/>',
} as const;

export type NomSigne = keyof typeof signes;
export const nomsSignes = Object.keys(signes) as [NomSigne, ...NomSigne[]];
