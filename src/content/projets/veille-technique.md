---
title: "Veille Technique"
summary: "Le guetteur des fournisseurs : il lit leurs notes de version pour repérer ce qui va casser, surveille la santé du système et fait le bilan du dimanche."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, DeepSeek, API n8n, Data Tables, Telegram]
sigil: sonde
order: 21
theme: systeme
bref:
  probleme: "Quand un fournisseur change son API, rien ne prévient : le workflow continue, et se trompe."
  reponse: "Une veille sur les notes de version des fournisseurs, la santé du système et un bilan hebdomadaire."
  resultat: "Elle cherche ce qui casse, pas ce qui brille."
flux:
  - { etape: "Notes de version", qui: source }
  - { etape: "Santé, chaque heure", qui: code }
  - { etape: "Ce qui risque de casser", qui: ia }
  - { etape: "Mémoire de ce qui a été vu", qui: code }
  - { etape: "Alerte et bilan du dimanche", qui: sortie }
voirAussi: [controleur-et-medecin, filet-de-securite, veille-pro]
---
Un système d'automatisations dépend de services qu'il ne contrôle pas : des API de marché, de météo, de messagerie, de modèles d'IA. Le jour où l'un d'eux change un format ou retire une fonction, rien ne prévient. Le workflow continue, et donne des résultats faux.

La Veille Technique surveille ces changements, à trois rythmes.

## Trois rythmes

| Quand | Ce qu'elle fait |
|---|---|
| **Chaque heure** | elle vérifie la santé du système : exécutions en échec, workflows qui ne répondent plus |
| **Chaque matin** | elle lit les notes de version des fournisseurs et repère ce qui touche réellement les outils utilisés |
| **Chaque dimanche** | elle fait le bilan de la semaine |

## Ce qui casse, pas ce qui brille

La différence avec une veille d'actualité tient à la question posée. Il ne s'agit pas de savoir ce qui est nouveau, mais **ce qui risque de casser** : une fonction dépréciée, un changement de format, une limite d'usage abaissée.

Une annonce enthousiaste qui ne change rien aux appels existants est laissée de côté. Une ligne discrète au bas d'un changelog, qui modifie la réponse d'une API utilisée chaque jour, passe en tête.

## Elle garde la mémoire

Chaque élément vu est conservé dans une table, ce qui évite de signaler deux fois la même chose et permet au bilan du dimanche de dire ce qui a bougé dans la semaine.

Elle complète le Médecin sans le doubler : la Veille Technique cherche ce qui **casse** chez les fournisseurs ; le Médecin, ce qu'il faut **adopter, combiner ou supprimer** dans le système lui-même.
