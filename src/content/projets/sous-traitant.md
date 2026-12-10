---
title: "Le Sous-traitant"
summary: "Un serveur MCP construit dans n8n : une IA confie les grosses lectures à une autre, moins chère, et ne reçoit qu'un rapport court avec ses références."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, MCP, DeepSeek, GitHub, OAuth]
sigil: passerelle
order: 20
theme: systeme
bref:
  probleme: "Relire des millions de caractères dans une conversation coûte cher et la noie."
  reponse: "Un serveur MCP construit dans n8n : une IA confie les grosses lectures à une autre, moins chère."
  resultat: "Un rapport de 12 000 caractères au plus, avec ses références, pour une douzaine de centimes."
flux:
  - { etape: "Consigne de Claude", qui: source }
  - { etape: "Lecture et découpage", qui: code }
  - { etape: "Masque", qui: code }
  - { etape: "Lecture en parallèle", qui: ia }
  - { etape: "Synthèse", qui: ia }
  - { etape: "Rapport avec références", qui: sortie }
voirAussi: [masquer, carte-qui-s-ecrit-seule, assistant-samir]
---
Quand je travaille avec Claude sur mon système, certaines questions demandent de tout relire : « quels workflows appellent tel service, et depuis quel nœud ? ». Relire des millions de caractères dans une conversation coûte cher et la noie.

Le Sous-traitant règle ça. C'est un **serveur MCP** — le protocole qui permet à une IA d'utiliser des outils extérieurs — construit entièrement dans n8n.

## Comment il travaille

Claude lui envoie une **consigne**, une **source** et des **cibles** : la sauvegarde nocturne des workflows, les workflows en direct, ou quelques pages web publiques.

Le workflow lit, **compacte** — un workflow devient une liste de nœuds et de paramètres — et découpe en morceaux. Chaque morceau passe d'abord par un filtre qui masque les données sensibles : si le filtre échoue, rien ne part. Puis un modèle peu coûteux lit tous les morceaux **en parallèle**, et un modèle plus puissant fusionne leurs réponses.

Claude reçoit au plus 12 000 caractères, avec les références : fichier, workflow, nœud. Une lecture complète de la sauvegarde coûte une douzaine de centimes.

## Lecture seule, de bout en bout

Le serveur est accessible depuis Internet, puisque Claude s'y connecte depuis ses propres serveurs. Il est donc fermé par une connexion au compte n8n, et chaque clé qu'il utilise ne donne que le droit de lire.

Il refuse les adresses internes, les réseaux privés et tout ce qui n'est pas en https. Il plafonne le nombre de fichiers et de morceaux par appel. Il ne garde aucune trace des exécutions réussies.

## Ce qu'il ne remplace pas

Le rapport d'un sous-traitant reste un rapport. Ce qui compte vraiment est revérifié avant d'être affirmé. Et rien, dans ce montage, ne permet de **modifier** le système : la décision reste humaine.
