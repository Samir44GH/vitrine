---
title: "Le banc d'essai"
summary: "Avant de changer le prompt d'un agent, on rejoue les mêmes cas avec l'ancienne et la nouvelle version — sur des données figées, pour que le futur ne fausse rien."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, DeepSeek, Binance, Data Tables, Statistiques]
sigil: banc
order: 23
theme: garde-fous
bref:
  probleme: "Changer le prompt d'un agent sans mesurer, c'est ne jamais savoir si c'est mieux."
  reponse: "Les mêmes cas, rejoués avec l'ancienne et la nouvelle version, sur des données figées."
  resultat: "Sous 30 cas, il refuse de conclure ; sa première passe a révélé une échelle de confiance inutile."
flux:
  - { etape: "Instantanés figés", qui: source }
  - { etape: "Versions A et B", qui: ia }
  - { etape: "Enquête rejouée", qui: code }
  - { etape: "Mesures, sans IA juge", qui: code }
  - { etape: "Résultat, ou refus de conclure", qui: sortie }
voirAussi: [entraineur, crypto-agents, juge-du-loto]
---
Modifier le prompt d'un agent IA, c'est modifier son comportement. Sans mesure, on ne sait jamais si la nouvelle version est meilleure, ou seulement différente. Ce banc d'essai compare deux versions — A, celle en service, et B, la candidate — sur les mêmes cas.

## Figer le passé

La difficulté tient en une phrase : un agent rejoué aujourd'hui sur un signal d'il y a trois semaines **connaît la suite**. S'il va chercher l'actualité en direct, il lira ce qui s'est passé depuis. Ce n'est plus un test, c'est de la triche involontaire.

Le banc rejoue donc chaque cas sur un **instantané** : les données exactes que l'agent avait sous les yeux, enregistrées au moment du signal. Même l'outil d'enquête qu'il peut appeler est rejoué : il renvoie la réponse enregistrée ce jour-là, sans aucune requête réseau.

Premier contrôle : la version A, identique à celle en service, doit retrouver ses propres réponses. Fidélité mesurée : quatre scénarios sur quatre.

## Ce qu'il mesure, sans IA juge

Tout est calculé par le code : justesse à sept jours (corrigée du mouvement du Bitcoin), **répartition des niveaux de confiance**, réussite par niveau, respect du format lu par les autres programmes, longueur, instabilité d'une répétition à l'autre.

Il mesure aussi l'**avocat du diable**, un second agent chargé de contester les signaux les plus sûrs d'eux.

## Ce que la première passe a montré

La découverte la plus utile n'était pas celle qu'on cherchait. Sur 57 signaux, l'agent avait répondu **une fois « forte », 8 fois « moyenne », 48 fois « faible »**. Son échelle de confiance ne servait à rien.

Conséquence en chaîne : l'avocat du diable, qui ne se déclenche que sur « forte », ne s'était quasiment jamais lancé. La meilleure piste d'amélioration est devenue la calibration — et elle se mesure sans attendre sept jours.

## Les règles de prudence

Sous 30 cas, le banc **refuse de conclure**. Les signaux d'un même jour bougent ensemble : le vrai nombre de cas, c'est le nombre de jours distincts. Et si deux passes de la même version diffèrent davantage que A et B, l'écart entre A et B ne veut rien dire.

## Ce qu'il m'a coûté

Une passe a un jour dérapé : un cas qui bouclait sur son outil multipliait les appels, sans plafond, et l'estimation de coût faite avant la passe sous-évaluait le prix réel d'un appel. Quelques dollars perdus, et cinq correctifs : moins d'itérations, plus de relance automatique, un délai maximal, une estimation planchée sur le coût mesuré.

Depuis, toutes les passes se font par petits lots de trois cas. C'est moins spectaculaire, et ça ne surprend plus personne en fin de mois.
