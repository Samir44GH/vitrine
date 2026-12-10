---
title: "La Carte qui s'écrit seule"
summary: "Chaque nuit, l'inventaire complet du système se réécrit tout seul : agenda, bots, tables, sous-workflows — et une fiche par workflow."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, API n8n, GitHub]
sigil: carte
order: 17
theme: systeme
bref:
  probleme: "Une documentation écrite à la main est fausse dès le lendemain."
  reponse: "Chaque nuit, l'inventaire complet du système se réécrit tout seul, une fiche par workflow."
  resultat: "Aucune IA, aucune valeur de paramètre recopiée, et aucun commit quand rien n'a bougé."
flux:
  - { etape: "API n8n en lecture seule", qui: source }
  - { etape: "Agenda, bots, tables, liens", qui: code }
  - { etape: "Rien de changé ? Silence", qui: code }
  - { etape: "Commit GitHub", qui: sortie }
voirAussi: [controleur-et-medecin, sous-traitant, assistant-samir]
---
Une documentation écrite à la main a un défaut : elle est fausse dès le lendemain. Celle de mon système mélangeait deux choses qui ne vieillissent pas au même rythme.

**L'inventaire** — quels workflows, à quelle heure, avec quoi — change chaque semaine. **Le savoir** — les règles, les pièges, les décisions et leurs raisons — reste. Ce workflow se charge du premier, pour que le second reste lisible.

## Ce qu'il écrit

Chaque nuit, il lit les workflows par l'API de n8n, en lecture seule, et écrit dans un dépôt GitHub :

- **un état général** : l'agenda heure par heure de tout ce qui tourne, les bots Telegram (qui écoute, qui envoie), les tables de données (qui écrit, qui lit, qui efface), les sous-workflows et ceux qui les appellent, les services externes ;
- **une fiche par workflow** : déclencheurs, modèle d'IA, appels, tables, taille.

Il lit même les expressions cron et les traduit : « du lundi au vendredi, de 16 h à 21 h, à :05 et :35 ».

## Silencieux quand rien ne bouge

Il n'écrit qu'**un seul commit, et seulement si quelque chose a changé**. Deux passages identiques produisent exactement le même contenu, au caractère près : pas de commit inutile, pas d'historique pollué.

## Il ne recopie aucune valeur

Une carte détaillée est aussi une carte au trésor. Celle-ci ne garde que les horaires, les noms de modèles et les noms de domaine appelés. **Aucune valeur de paramètre**, aucun identifiant, aucune clé : c'est vérifié à chaque essai.

## Les garde-fous

Une liste de workflows vide ? Erreur, rien n'est écrit. Plus de la moitié des fiches à retirer d'un coup ? Arrêt. Une réponse de GitHub tronquée ? Rien n'est retiré. Un outil qui documente doit surtout éviter d'effacer la documentation sur un simple accroc réseau.

## Ce que ça change

Quand l'assistant du système a besoin d'un workflow, il lit sa fiche — quelques lignes — au lieu de tout le reste. Et à la question « qu'est-ce qui tourne à 7 h ? », la réponse est exacte à la minute près, sans que personne ait rien recompté.
