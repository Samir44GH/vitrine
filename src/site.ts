// Textes et réglages généraux : tout se modifie ici.
export const site = {
  name: 'Samir',
  short: 'Samir',
  lang: 'fr',
  // Le titre de l'accueil, tel qu'il s'affiche dans l'onglet et dans un moteur de recherche.
  titre: 'Samir · Automatisations n8n et IA, garde-fous compris',
  // « {projets} » est remplacé par le nombre de fiches, compté à la construction.
  description:
    "{projets} projets personnels d'automatisation avec n8n et l'IA, et les garde-fous qui rendent leurs résultats vérifiables. Montrés tels quels, aucun service.",
  github: 'https://github.com/Samir44GH',

  hero: {
    kicker: 'Automatisation & IA',
    title: 'Des machines qui <em>travaillent</em> à ma place.',
    lead: "Workflows n8n reliés à des modèles d'IA, avec les <span class='insecable'>garde-fous</span> qui rendent leurs résultats vérifiables.",
    // Sous la frise des signes gravés, tant que la souris n'en survole aucun.
    frise: 'Un signe par projet : chacun ouvre sa fiche.',
  },

  // Nom tracé à la main au bas du « À propos ».
  signature: 'Samir',

  // La section qui énonce le fil commun, entre l'accroche et les projets.
  // Chaque preuve renvoie à une fiche (nom du fichier) ; son titre et son signe
  // sont repris de la fiche elle-même.
  these: {
    title: 'Mes machines ont le droit de se tromper. Pas de me le cacher.',
    lead: "Un modèle de langage produit des phrases plausibles : c'est son métier, et c'est aussi son danger. Il énonce un chiffre faux avec le même aplomb qu'un chiffre juste. La plupart du travail ci-dessous ne sert pas à rendre ces machines plus intelligentes, mais à les rendre réfutables.",
    preuves: [
      {
        texte: "Chaque soir, une prédiction datée — accompagnée du critère exact que le code viendra compter quelques jours plus tard.",
        projet: 'souffle-du-jour',
      },
      {
        texte: "Chaque nuit, le bot ressort ses annonces passées et se note. Ses trois règles de comptage font toutes baisser son propre score.",
        projet: 'crypto-agents',
      },
      {
        texte: "Le verdict est donné avec la force de la preuve qui le soutient, et une rubrique désigne ce qui reste à vérifier à la main.",
        projet: 'actions-workflow',
      },
      {
        texte: "L'IA lit les documents et compose les menus ; tout ce qui se mesure est calculé par le code. Un prix est lu sur la page, jamais deviné.",
        projet: 'paperasse',
      },
      {
        texte: "Six méthodes jouent au Loto avant chaque tirage, et le hasard sert de témoin. Sur plus de 2 800 tirages rejoués, aucune ne le bat.",
        projet: 'juge-du-loto',
      },
      {
        texte: "Un agent qui veut agir doit d'abord demander. Il ne peut jamais se remettre en marche lui-même, et un mot suffit à tout couper.",
        projet: 'coupe-circuit',
      },
    ],
  },

  about: {
    title: 'À propos',
    paragraphs: [
      "J'apprends et je construis en même temps : chaque projet ci-dessus est un chantier réel, mené de l'idée jusqu'à la mise en service.",
      "Mon terrain aujourd'hui, ce sont les workflows automatisés reliés à des modèles d'IA — et surtout les garde-fous qui empêchent une machine bavarde de raconter n'importe quoi.",
      "Tous ces workflows tournent chez moi, pour moi. Aucun n'est un service, aucun n'est proposé à qui que ce soit : ce sont des outils personnels, montrés ici pour ce qu'ils sont.",
    ],
    // « {projets} » est remplacé par le nombre de fiches, compté à la construction.
    facts: [
      { value: '{projets}', label: 'Projets présentés sur ce site' },
      { value: '≈ 70', label: 'Workflows n8n en service, sur un serveur personnel' },
      { value: '2 500+', label: 'Tests automatiques passés avant les mises en service' },
      { value: '2019', label: 'Premières pages en HTML, CSS et JavaScript' },
    ],
  },
};

// Les familles de la page d'accueil, dans leur ordre d'affichage.
export const themes = {
  'garde-fous': { nom: 'Garde-fous', intro: "Ce qui empêche une machine d'agir, d'écrire ou de se corriger sans contrôle." },
  verifier: { nom: 'Vérifier le monde', intro: "Des croyances, des dictons et des prédictions passés au crible des données." },
  systeme: { nom: "Le système qui s'observe", intro: "Des workflows qui surveillent, documentent et expliquent les autres." },
  marches: { nom: 'Marchés', intro: "Des outils personnels d'analyse, qui disent ce qui leur manque. Aucun ne passe d'ordre." },
  quotidien: { nom: 'Au quotidien', intro: "Papiers, veille, refuge, journal : des corvées et des rendez-vous confiés à des machines." },
  creation: { nom: 'Création', intro: "Des portes d'entrée vers un roman en cours d'écriture." },
} as const;

export const qui = {
  source: 'Source',
  code: 'Code',
  ia: 'IA',
  humain: 'Humain',
  sortie: 'Résultat',
} as const;

export const categories = {
  automatisation: 'Automatisation',
  web: 'Web',
  conception: 'Conception',
} as const;

export const statuses = {
  'en-ligne': 'En ligne',
  'en-cours': 'En cours',
  archive: 'Archive',
} as const;
