# Vitrine de projets

Site statique construit avec [Astro](https://astro.build), publié sur GitHub Pages.
**Ajouter un projet = déposer un fichier Markdown.**

## Ajouter un projet

1. Crée un fichier dans `src/content/projets/`, par exemple `mon-projet.md`. Le nom du fichier devient l'adresse : `/projets/mon-projet/`.
2. Copie cet en-tête et remplis-le :

```md
---
title: "Nom du projet"
summary: "Une ou deux phrases (220 caractères maximum)."
year: 2026
category: automatisation   # automatisation | web | conception
status: en-ligne           # en-ligne | en-cours | archive
stack: [n8n, Telegram]
sigil: cercles             # signe gravé : voir la liste dans src/signes.ts
order: 10                  # plus petit = placé plus haut dans sa famille
theme: verifier            # famille : garde-fous | verifier | systeme | marches | quotidien | creation
bref:                      # l'encadré « En bref », en tête de fiche (facultatif)
  probleme: "Le problème, en une phrase."
  reponse: "Ce que fait le projet."
  resultat: "Le résultat, avec un chiffre si possible."
flux:                      # le schéma du parcours (facultatif)
  - { etape: "Archives officielles", qui: source }   # qui : source | code | ia | humain | sortie
  - { etape: "Jugement", qui: code }
  - { etape: "Palmarès", qui: sortie }
voirAussi: [juge-du-loto, almanach-verifie]          # fiches voisines (nom du fichier)
links:
  - { label: Voir le site, url: "https://exemple.fr" }
---
Ici, le texte de la fiche en Markdown : titres `##`, listes, citations.
```

3. Envoie sur la branche `main` : le site se met à jour tout seul en une minute environ.

> Mets toujours le titre et le résumé **entre guillemets** : un deux-points sans guillemets fait échouer la compilation.

Un en-tête incorrect (catégorie inconnue, année manquante, `voirAussi` vers une fiche qui n'existe pas…) arrête la compilation avec le nom du fichier fautif. Le site en ligne, lui, ne bouge pas.

Tout le reste suit seul : la numérotation, la frise de l'accueil, les liens « Précédent / Suivant », le sommaire de la fiche, son image de partage, la recherche et le plan du site.

Les familles (titre et phrase d'introduction) se règlent dans `src/site.ts`, objet `themes`.

### Ce que les cartes ne disent pas

Une carte ne montre que ce qui distingue son projet. L'accueil retire donc, tout seul :

- « En ligne », puisque c'est le cas normal — « En cours » et « Archive » restent affichés, et le compte est donné une fois à côté du titre « Projets » ;
- l'année, tant que tous les projets ont la même ;
- une technologie présente sur au moins 80 % des fiches (n8n aujourd'hui).

La fiche, elle, donne tout. Les seuils sont en haut de `src/pages/index.astro`.

## Modifier les textes généraux

Tout est dans `src/site.ts` : nom, phrase d'accroche, « À propos », liens. Pour une nouvelle catégorie, ajoute-la aussi dans `src/content.config.ts`.

### La typographie française

Écris au clavier, avec des espaces et des apostrophes ordinaires. À la construction, `src/typographie.ts` pose les apostrophes courbes et les espaces insécables : un deux-points ou un guillemet ne se retrouve plus seul en début de ligne, « 21 h » et « 2 800 » ne se coupent plus. Le code n'est jamais touché. Dans un message reproduit (`.recu-corps`), aucun caractère visible ne change : seulement des espaces de même largeur.

## Travailler en local

```bash
npm install
npm run dev        # http://localhost:4321/vitrine/
npm run build      # produit le dossier dist/ et l'index de recherche
```

## Publier sur GitHub Pages (une seule fois)

1. Crée un dépôt, par exemple `vitrine`, et envoie-y ce dossier.
2. Dans **Settings → Pages**, choisis la source **GitHub Actions**.
3. Chaque envoi sur `main` publie le site à `https://<ton-compte>.github.io/vitrine/`.

### Adresse courte (`samir44gh.github.io`)

Nomme le dépôt `<ton-compte>.github.io` et remplace dans `.github/workflows/deploy.yml` la ligne `BASE_PATH` par `BASE_PATH: /`. Pour le développement local, lance `BASE_PATH=/ npm run dev`.

### Nom de domaine personnel

Mets le domaine dans `SITE_URL`, `BASE_PATH: /`, et ajoute un fichier `public/CNAME` contenant le domaine.

## La direction visuelle

« Encre » : une seule matière, deux encres. En thème clair, encre noire sur papier crème ; en thème sombre, encre crème sur plaque noire. Le grain est une texture de papier en clair, un grain argentique en sombre. Tout est monochrome : ce sont les signes gravés qui portent l'œil.

### Montrer la sortie d'un workflow

Un workflow ne se voit pas. Le bloc `.recu` compose son **vrai message** dans la matière du site, plutôt que d'en coller une capture d'écran de Telegram — qui jurerait avec le monochrome.

À placer directement dans le Markdown d'une fiche :

```html
<figure class="recu">
<figcaption><b>Nom du workflow</b> <span>reçu le ..., sur Telegram</span></figcaption>
<div class="recu-corps">
  <h4><span class="mk">🎯</span> Un titre de section</h4>
  <p>Le texte du message.</p>
  <p class="recu-pari">Une prédiction.<em>Le critère qui la tranchera.</em></p>
  <p class="recu-coulisses">Coulisses : ce que la machine a lu.</p>
</div>
</figure>
```

Classes disponibles : `recu-src` (mention de source, en petit), `recu-pari` (filet à gauche), `recu-q` (question finale, en sérif), `recu-coulisses` (pied, séparé par un filet), `recu-avert` (avertissement, en italique).

Pour un message qui répète la même grille sur plusieurs objets — une alerte par actif, par exemple — enveloppe chacun dans `recu-actif`, avec `recu-tick` pour sa ligne de titre, `recu-verdict` pour sa pastille et `recu-dl` pour la liste `dt` / `dd` des critères. Voir `crypto-agents.md`.

Le contenu s'écrit en HTML, pas en Markdown.

**Reproduire le message sans le retoucher** : c'est sa valeur de preuve. Un exemple complet se trouve dans `src/content/projets/souffle-du-jour.md`.

### La frise

Sous l'accroche, tous les signes gravés sur une ligne, dans l'ordre des familles. Survolé, un signe se retrace et donne le nom de son projet. Elle se compose seule à partir des fiches ; la phrase en dessous se change dans `src/site.ts` (`hero.frise`).

Elle est masquée aux lecteurs d'écran et ne s'arrête pas au clavier : les mêmes liens existent plus bas, sur les cartes, avec leur titre.

### Le signe qui voyage

Quand on ouvre une fiche, son signe glisse de la carte à l'en-tête ; au retour, il reprend sa place. C'est une transition native du navigateur : le script est dans l'en-tête de `src/layouts/Base.astro`, et un navigateur qui ne la connaît pas change simplement de page.

### L'ordre des projets

Il se décide à un seul endroit, `src/projets.ts` : famille après famille, puis `order` dans chaque famille. L'accueil, la numérotation et « Précédent / Suivant » s'en servent tous les trois.

Chaque famille a son adresse : `…/vitrine/#marches` ouvre l'accueil sur cette famille seule. Ce sont les clés de l'objet `themes`.

### Les matières

Deux textures dans `public/tex/`, en deux versions chacune (claire et sombre), et un grain :

| Fichier | Rôle |
|---|---|
| `papier.webp` · `papier-sombre.webp` | La matière de toute la page, en mosaïque de 320 px |
| `encre.webp` · `encre-sombre.webp` | Une passe d'encre sur l'ouverture seulement, qui s'efface vers le bas |
| `grain-sombre.webp` | Le grain argentique, en thème sombre seulement |

Pour en changer : repasse ton image par `scripts/prep_texture.py` (passe-haut, amplitude douce, raccords fondus), sinon elle assombrira la page et sa mosaïque se verra. Le réglage se fait par les variables `--tex-*` en haut de `global.css`.

Le grain était calculé en direct par un filtre SVG animé : la page se redessinait environ quarante fois par seconde, même quand personne n'y touchait. C'est maintenant une petite image, qui ne bouge que sur ordinateur et par simple déplacement. Au repos, la page ne redessine plus rien.

### Les images de partage

C'est l'aperçu affiché quand un lien est envoyé sur une messagerie ou un réseau social. Aucune n'est dessinée à la main.

- **L'accueil** : `public/og.png`, refabriquée par `scripts/og.mjs` à chaque construction, parce qu'elle affiche le nombre de projets. Le script est branché sur `prebuild` dans `package.json`.
- **Chaque fiche** : son signe, son titre et la ligne « Le résultat » de son encadré « En bref ». Elles sont dessinées par `src/pages/og/[id].png.ts`.

Le rendu passe par `resvg`, qui lit des polices **TTF** et non des WOFF2. Les fichiers de `scripts/polices/` ne sont jamais envoyés au navigateur.

### L'icône

`public/favicon.svg` est le S de la signature, encre et papier, inversé en thème sombre. `node scripts/icones.mjs` en refait les versions PNG.

### Le filigrane de l'ouverture

Les carrés emboîtés derrière le titre d'accueil (`.marque`, dans `src/pages/index.astro`) sont **trois SVG empilés**, et non trois formes dans un même SVG. La raison est technique : la rotation d'un élément entier est confiée au compositeur du navigateur, alors que celle d'une forme *à l'intérieur* d'un SVG oblige à redessiner toute l'ouverture à chaque image.

Le carré extérieur tourne dans un sens (18 s par tour), l'intérieur dans l'autre (12,7 s), et le carré plein du centre ne tourne pas. Les deux rotations s'arrêtent pour qui a demandé moins d'animations dans son système.

L'animation porte sur `transform`, pas sur la propriété `rotate` : avec cette dernière, Chrome garde le calcul sur le processeur, et l'intérêt des trois calques est perdu.

L'opacité se règle par `--marque-opacity`, plus haute en thème sombre : l'encre claire sur fond noir ressort moins que l'inverse.

### Les polices

Toutes sortent de `scripts/polices.py`, qui part des polices complètes et ne garde que ce qui sert : le français, les graisses utilisées, et les signes du site (flèches, ≈, −, espaces insécables). Les dessins et les chasses sont ceux d'origine : rien ne change à l'œil, sauf le poids. Le mode d'emploi est en tête du script.

| Fichier | Rôle | Poids |
|---|---|---|
| `texte.woff2` | Inter, de 400 à 700 : tout le texte courant | 25 Ko |
| `titre.woff2` | Source Serif 4, de 400 à 600 : tout ce qui porte `--font-display` | 49 Ko |
| `etiquettes-cormorant-sc.woff2` | Cormorant SC Medium : les étiquettes | 9 Ko |
| `titre-italic-mot.woff2` | L'italique, réduite au mot « travaillent » | 2 Ko |
| `signature-mot.woff2` | La signature, réduite au nom « Samir » | 4 Ko |

`titre.woff2` garde deux axes, la graisse et la **taille optique**. `font-optical-sizing: auto` laisse le navigateur ajuster le dessin au corps réel : le même fichier donne des titres de 50 px ouverts et des étiquettes de 16 px plus robustes.

**Changer le mot en italique ou la signature** : il suffit de les écrire dans `src/site.ts`. Si une lettre manque au petit fichier, le navigateur la prend dans le fichier complet (`titre-italic.woff2`, `signature-great-vibes.woff2`). Pour retrouver le poids minimal, relance `scripts/polices.py` et recopie dans `global.css` les deux lignes `unicode-range` qu'il affiche.

### Les étiquettes

`public/fonts/etiquettes-cormorant-sc.woff2` est **Cormorant SC Medium** (9 Ko), utilisée pour les étiquettes qui encadrent la page : navigation, sur-titre, retour, titres de colonne.

Ce sont de **vraies petites capitales** : leur texte s'écrit normalement, en minuscules, et c'est la police qui les dessine. Ne remets donc jamais `text-transform: uppercase` dessus, cela détruirait l'effet.

Le Regular de cette famille casse en 11 px sur fond sombre ; d'où le Medium. Ne descends pas sous `0.95rem` : les petites capitales paraissent bien plus petites que leur corps. Les étiquettes de données — index `01 / 24`, piles techniques, filtres — restent en Inter : elles sont fonctionnelles, pas ornementales, et ce contraste entre sérif et sans-sérif est ce qui tient la direction.

### La signature

Deux écritures manuscrites sont installées dans `public/fonts/`, sous-ensemblées aux caractères latins et aux accents français. Licences SIL OFL jointes. Les familles CSS sont renommées, s'agissant de versions modifiées.

| Fichier | Famille CSS | Poids |
|---|---|---|
| `signature-great-vibes.woff2` | `Signature Great Vibes` | 27 Ko — **en service**, 4 Ko pour les seules lettres de « Samir » |
| `signature-alex-brush.woff2` | `Signature Alex Brush` | 21 Ko |

Le navigateur ne télécharge que celle qui sert. Pour changer de main, une seule ligne en haut de `global.css` :

```css
--font-signature: 'Signature Alex Brush';
```

Elle sert à deux endroits : le logotype en haut à gauche (`--font-brand`) et la signature au bas du « À propos » (`--font-signature`). Les deux sont liés par défaut ; pour les séparer, donne une autre valeur à `--font-brand`.

Ailleurs, elle n'apparaît pas : une écriture manuscrite utilisée plus d'une fois cesse d'être une signature. Le nom signé se change dans `src/site.ts` (`signature`).

### Les signes

Ils vivent dans `src/signes.ts`. **Deux règles pour en ajouter un :**

- chaque forme tracée porte `pathLength="1"`, ce qui normalise sa longueur et permet de l'animer sans connaître sa taille réelle ;
- chaque forme pleine porte `class="plein"` : elle ne se trace pas, elle paraît.

Au survol d'une carte, le signe se retrace à la plume, forme après forme. Il est **complet au repos** : l'animation rejoue un dessin déjà visible, elle n'en dévoile pas un caché. Elle est désactivée si le visiteur a demandé moins d'animations. Une entrée dans ce fichier suffit : son nom devient aussitôt utilisable dans l'en-tête d'une fiche.

## La recherche

`scripts/recherche.mjs` construit l'index après le site, avec Pagefind. Il couvre le corps des fiches et leurs technologies. Il travaille sur une copie des pages où les apostrophes sont droites : Pagefind ne sait pas trouver « essai » dans « d’essai ». Une recherche se partage : `…/recherche/?q=hasard`.

## Ce qui est inclus

- Thème clair / sombre (suit le système, mémorisé au choix de l'utilisateur), couleur de la barre du téléphone comprise
- Transitions de page natives, désactivées si « réduire les animations » est actif
- Site adapté au téléphone dès 320 px, navigation au clavier, lien d'évitement, contrastes conformes (WCAG AA)
- Filtre par famille, collé sous l'en-tête et inscrit dans l'adresse (les projets restent tous visibles sans JavaScript)
- Sommaire des fiches, qui suit la lecture
- Données structurées (schema.org), image de partage par fiche, plan du site
- Aucun service externe : polices, styles et recherche sont embarqués
