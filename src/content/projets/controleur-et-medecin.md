---
title: "Le Contrôleur et le Médecin"
summary: "Un système d'automatisations qui s'examine lui-même : chaque nuit, un contrôleur mesure ; chaque samedi, un médecin interprète."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, API n8n, GitHub, DeepSeek, Data Tables]
sigil: pouls
order: 16
theme: systeme
bref:
  probleme: "Au-delà de quelques dizaines de workflows, les réglages oubliés ne plantent pas : ils attendent."
  reponse: "Chaque nuit, un contrôleur sans IA vérifie les règles ; chaque samedi, un médecin interprète."
  resultat: "35 écarts au premier passage, dont un filet de secours qui n'aurait jamais rien rattrapé."
flux:
  - { etape: "API n8n en lecture seule", qui: source }
  - { etape: "Règles de santé, chaque nuit", qui: code }
  - { etape: "Table des écarts", qui: code }
  - { etape: "Avis du samedi", qui: ia }
  - { etape: "Bilan", qui: sortie }
voirAussi: [carte-qui-s-ecrit-seule, filet-de-securite, veille-technique]
---
Au-delà de quelques dizaines de workflows, on ne voit plus tout. Un réglage oublié, un outil jamais publié, un nœud qui disparaîtra à la prochaine version de n8n : rien de tout cela ne plante. Ça attend.

Deux workflows se partagent la surveillance, avec une règle de partage stricte.

## Le Contrôleur mesure

Chaque nuit, **sans aucune IA**, il lit tous les workflows par l'API de n8n, avec une clé en lecture seule, et vérifie les règles de santé : gestionnaire d'erreurs branché, outils publiés, appels mal formés, bots en conflit, clés écrites en dur, nœuds retirés dans la prochaine version majeure.

Il ne prévient que d'un écart **nouveau**. La deuxième nuit, si rien n'a changé, il se tait. Le dimanche, il donne l'état complet, avec l'ancienneté de chaque écart.

## Le Médecin interprète

Le samedi matin, il rassemble ce que le Contrôleur ne fait pas : les échecs de la semaine, les workflows programmés qui ne tournent plus, les sauvegardes, les nouveautés de n8n, les combinaisons possibles entre workflows. Puis un modèle de langage rédige un avis.

La consigne lui demande de traiter d'abord **les écarts les plus anciens**. Ce qui traîne depuis trois semaines compte plus que ce qui est apparu hier.

## Une seule copie de chaque règle

Au départ, les deux vérifiaient chacun de leur côté les mêmes règles. Deux copies d'une même règle finissent toujours par se contredire.

Désormais, les règles ne sont écrites qu'à **un seul endroit**, dans le Contrôleur. Il inscrit chaque écart dans une table commune, avec le jour où il est apparu et le jour où il a été réglé. Le Médecin la lit. Une nouvelle règle s'ajoute une fois, et les deux en profitent.

## Ce qu'il a trouvé

Au premier passage, sur une sauvegarde réelle, le Contrôleur a relevé 35 écarts. Le plus grave n'était visible nulle part : l'adresse du signal de détresse — celui qui doit prévenir par e-mail quand la messagerie est muette — était écrite deux fois de suite. Le nœud, réglé pour continuer en cas d'erreur, restait vert. Le filet de secours n'aurait jamais rien rattrapé.

C'est exactement le genre de panne qu'un système doit trouver lui-même, parce que personne ne la cherche.
