---
title: "L'Almanach vérifié"
summary: "Chaque matin, un dicton météo du calendrier — et son verdict, calculé sur plus de quatre-vingts ans de données. L'IA explique, sans écrire un seul chiffre."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, Open-Meteo, Copernicus ERA5, DeepSeek, Telegram]
sigil: epi
order: 18
theme: verifier
bref:
  probleme: "Tout le monde connaît les dictons météo ; presque personne ne les a vérifiés."
  reponse: "Chaque matin, un dicton et son verdict, calculé sur plus de quatre-vingts ans de données."
  resultat: "L'IA explique sans écrire un seul chiffre ; tout chiffre ajouté est signalé."
flux:
  - { etape: "85 ans de météo", qui: source }
  - { etape: "Verdict du dicton", qui: code }
  - { etape: "Explication sans chiffre", qui: ia }
  - { etape: "Contrôle des chiffres", qui: code }
  - { etape: "Almanach du matin", qui: sortie }
voirAussi: [saisons-qui-glissent, juge-du-loto, juge-des-predictions]
---
« Quand il pleut à la Saint-Médard, il pleut quarante jours plus tard. » Tout le monde connaît ces dictons. Presque personne ne les a vérifiés. Cet almanach le fait, chaque matin, sur une ville de la côte atlantique.

## Un message, chaque matin

Le saint du jour, un dicton, puis **le verdict des chiffres** : ✅ vrai, 🌗 un fond de vérité, ❌ faux, ou 🎭 toujours vrai par construction. Suivent les records du jour depuis 1940, la météo de la veille et son rang parmi les mêmes jours, la lumière, la lune.

## Douze dictons, douze tests

Chaque dicton est traduit en une question qu'on peut trancher.

- **Saint-Médard** : quand il pleut le 8 juin, la part de jours pluvieux jusqu'au 18 juillet est-elle plus forte ?
- **Chandeleur couverte** : un 2 février au ciel couvert annonce-t-il quarante jours plus pluvieux que d'habitude ?
- **Saints de glace** : gèle-t-il plus avant le 13 mai qu'après ?
- **Noël au balcon, Pâques au tison** : après les Noëls les plus doux, Pâques est-il plus souvent froid ?

Le verdict suit une règle fixe : un écart d'au moins 20 points donne ✅, de 8 à 20 donne 🌗, en dessous ❌. Avec moins de cinq cas, l'almanach dit qu'il ne sait pas.

Certains dictons sont **infalsifiables** — ils seront vrais quoi qu'il arrive. L'almanach le dit aussi.

## Le code mesure, l'IA explique

Tous les verdicts et tous les nombres sont calculés par le code. L'IA reçoit un dossier fermé, n'a pas le droit de contredire le verdict, et n'a pas le droit d'écrire **un seul chiffre**.

Si elle en écrit un malgré tout, il est recherché dans le dossier. Absent, il est signalé : « ⚠️ chiffre non retrouvé dans les données ». Testé avec une réponse qui inventait « 1453 » et « 73 % » : les deux ont été repérés.

## Les sources, dites clairement

Les données sont une réanalyse climatique (ERA5, Copernicus, via Open-Meteo), sur une maille de quelques kilomètres — pas les relevés d'une station précise. Les valeurs absolues peuvent différer un peu d'un thermomètre local ; les tendances, elles, sont fiables. L'attribution figure dans chaque message.
