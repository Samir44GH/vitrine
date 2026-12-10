---
title: "Les Oubliés du refuge"
summary: "Chaque dimanche, le portrait de l'animal qui attend une famille depuis le plus longtemps au refuge."
year: 2026
category: automatisation
status: en-cours
stack: [n8n, Telegram, DeepSeek, Data Tables]
sigil: refuge
order: 8
theme: quotidien
bref:
  probleme: "Dans un refuge, certains animaux attendent des mois sans que personne ne parle d'eux."
  reponse: "Chaque dimanche, le portrait de celui qui attend depuis le plus longtemps — choisi par le code."
  resultat: "L'IA ne reçoit que quatre informations : elle écrit, mais ne choisit rien et n'invente rien."
flux:
  - { etape: "Fiches tenues à la main", qui: humain }
  - { etape: "Durées d'attente, choix", qui: code }
  - { etape: "Portrait", qui: ia }
  - { etape: "Contrôle des chiffres", qui: code }
  - { etape: "Message du dimanche", qui: sortie }
voirAussi: [paperasse, journal-energie, souffle-du-jour]
---
Dans un refuge, certains animaux attendent des mois sans que personne ne parle d'eux. Ce workflow leur donne un rendez-vous hebdomadaire.

## Ce qu'il fait

Chaque dimanche à 10 h, un message présente l'animal qui attend depuis le plus longtemps. Pour ne pas toujours parler du même, il alterne chaque semaine entre les trois qui attendent le plus.

## Le choix revient au code, pas à l'IA

C'est le code qui calcule les durées d'attente, retient les trois plus anciennes et désigne celui de la semaine. L'IA ne reçoit ensuite que quatre informations : le nom, l'espèce, la durée d'attente et une particularité. Elle écrit un texte chaleureux à partir de ces seuls faits, sans inventer de caractère ni d'histoire, et **sans avoir le droit d'écrire un chiffre**.

C'est la même règle que dans mes autres projets : quand une machine est touchante, il faut qu'elle soit exacte.

## Quand il n'y a rien à dire

Si la table ne contient aucun animal, le workflow envoie un message qui le dit, explique quoi remplir — et **n'appelle pas le modèle du tout**. Il n'y a rien à raconter : inutile de dépenser un appel pour produire une phrase creuse.

Le contrôle des chiffres, lui, tourne quand même, et confirme qu'il n'a rien trouvé à redire.

## Une contrainte assumée

Aucun refuge ne publie ses pensionnaires par une interface programmable — la plupart passent par leur page Facebook. Les fiches sont donc tenues à la main dans une table, avec une case à décocher le jour de l'adoption plutôt qu'une ligne à supprimer.
