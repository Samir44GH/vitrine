---
title: "Les Saisons qui glissent"
summary: "Une fois par mois, la mesure de ce qui change vraiment dans les saisons : dernières gelées, premières chaleurs, jours sans gel — sur 85 ans."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, Copernicus ERA5, DeepSeek, Telegram]
sigil: saisons
order: 19
theme: verifier
bref:
  probleme: "« Il n'y a plus de saisons » : une impression, rarement une mesure."
  reponse: "Chaque mois, cinq marqueurs des saisons mesurés sur 85 ans, avec leur tendance par décennie."
  resultat: "Un glissement n'est annoncé que s'il est net ; sinon, le marqueur est dit stable."
flux:
  - { etape: "Historique de l'Almanach", qui: source }
  - { etape: "Régression par marqueur", qui: code }
  - { etape: "Net ou stable ?", qui: code }
  - { etape: "Commentaire", qui: ia }
  - { etape: "Message du 1er du mois", qui: sortie }
voirAussi: [almanach-verifie, juge-du-loto, souffle-du-jour]
---
« Il n'y a plus de saisons. » La phrase revient chaque année. Ce workflow la remplace par une mesure.

Le premier de chaque mois, il reprend les 85 années de météo déjà chargées par l'Almanach vérifié — sans aucun nouvel appel réseau — et regarde cinq marqueurs.

| Marqueur | Ce qu'il mesure |
|---|---|
| ❄️ Dernière gelée de printemps | le dernier matin gelé avant l'été |
| 🍁 Première gelée d'automne | le premier matin où il regèle |
| 🌤️ Premier jour à 20 °C | l'arrivée de la vraie chaleur |
| 🔥 Jour le plus chaud | le pic de l'année |
| 🌱 Saison sans gel | la durée entre les deux gelées |

## Glissement net, ou simple bruit ?

Pour chaque marqueur, le code calcule sa date pour chacune des années, puis une régression linéaire : la pente donne le glissement en jours par décennie, et la corrélation dit si la tendance est nette ou si c'est le hasard d'une année sur l'autre.

Un glissement n'est annoncé comme **net** qu'à deux conditions : plus d'un jour par décennie, et une corrélation suffisante pour que la tendance explique une part réelle de la variation. Sinon, le marqueur est dit **stable** — même si une pente existe sur le papier.

C'est la partie la plus importante. Une courbe trace toujours une pente. Ce qui compte, c'est de savoir quand elle ne veut rien dire.

## La même discipline que l'Almanach

Le code mesure, l'IA raconte. Elle commente en mots ce que le code a déjà tranché, et tout chiffre qu'elle écrirait est comparé au dossier ; s'il n'y figure pas, le message porte un avertissement.

En dessous de trente années de données, le workflow refuse de conclure.
