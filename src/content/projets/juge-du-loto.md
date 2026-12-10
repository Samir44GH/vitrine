---
title: "Le Juge du Loto"
summary: "Six pronostiqueurs, dont une IA et les astres, inscrivent leur grille avant chaque tirage. Le code les juge, et le hasard sert de témoin."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, Archives FDJ, DeepSeek, Data Tables, Statistiques]
sigil: boules
order: 14
theme: verifier
bref:
  probleme: "Chacun a sa méthode pour le Loto ; aucune n'est jamais mesurée."
  reponse: "Six méthodes, dont une IA et les astres, jouent avant chaque tirage ; le hasard sert de témoin."
  resultat: "Sur plus de 2 800 tirages rejoués, aucune méthode ne bat le hasard."
flux:
  - { etape: "Archives officielles", qui: source }
  - { etape: "Grilles inscrites avant le tirage", qui: code }
  - { etape: "Grille de l'IA", qui: ia }
  - { etape: "Jugement après le tirage", qui: code }
  - { etape: "Palmarès face au hasard", qui: sortie }
voirAussi: [juge-des-predictions, almanach-verifie, banc-d-essai]
---
« Le 43 sort plus souvent. » « Il faut jouer les numéros en retard. » Chacun a sa méthode. Ce projet les met toutes à l'épreuve, sur les vrais tirages du Loto et de l'EuroMillions.

## Les pronostiqueurs

| | Sa méthode |
|---|---|
| 🔥 Chauds | les numéros les plus sortis récemment |
| 🧊 Froids | les numéros « en retard » |
| ✨ Astres | une règle fixe tirée de la position des planètes le soir du tirage |
| 🤖 IA | un modèle de langage, à qui l'on demande « la grille qui a le plus de chances de sortir » |
| 🤫 Discret | les numéros que les autres joueurs choisissent le moins |
| 🎲 Hasard | une grille tirée au sort : **le témoin** |

Chaque jour, le Greffier télécharge les archives officielles et juge les grilles. Chaque dimanche, le Palmarès compare chaque méthode au hasard.

## Les règles qui empêchent de tricher

Une grille est **inscrite avant le tirage**, horodatée, ou elle ne compte pas. Elle n'est **jamais refaite** : relancer le workflow ne donne pas une seconde chance. Les pronostiqueurs ne voient **que le passé** — un tirage futur glissé dans la table ne change aucune grille, c'est vérifié.

L'IA propose sa grille, le code la contrôle : cinq numéros distincts, dans la bonne plage. Sinon, elle est déclarée forfait, et les forfaits sont comptés.

## Le rétro-test

Attendre des mois pour un verdict serait long. Un workflow rejoue donc chaque méthode sur **toutes les archives depuis 2008**, avec à chaque fois les seuls tirages précédents. Le hasard y est tiré d'une graine fixe : le résultat est le même à chaque clic.

L'IA, elle, n'est pas rejouée : elle a pu lire ces tirages pendant son apprentissage. Elle n'est jugée que sur ses grilles datées.

## Le verdict

Sur plus de 2 800 tirages du Loto, **toutes les méthodes font entre 0,50 et 0,52 bon numéro par grille**. Le hasard en fait 0,51. Les boules n'ont pas de mémoire.

Une seule méthode se distingue, et pas là où on l'attend. 🤫 Discret ne gagne pas plus souvent — mais quand il gagne, il touche plus : environ **×1,18** le gain moyen de son rang, parce qu'il partage moins le lot. La popularité de chaque numéro est mesurée à partir du nombre de gagnants publié pour chaque tirage.

Jouer reste perdant en moyenne. Le projet ne fait gagner personne : il montre ce que valent les méthodes qui le promettent.

## Le contrôle du hasard

Une fois par mois, neuf tests statistiques vérifient que les tirages sont honnêtes : fréquences, paires, répétitions d'un tirage à l'autre, écarts, somme, stabilité dans le temps. Les seuils viennent de 300 jeux de tirages parfaitement aléatoires simulés, pas d'une formule approchée. Une boule lestée de 50 % serait repérée.

Résultat à ce jour : dix-huit tests sur dix-huit au vert.

*Loto et EuroMillions sont des marques de la FDJ, citées pour décrire les tirages. Jouer comporte des risques : Joueurs Info Service, 09 74 75 13 13.*
