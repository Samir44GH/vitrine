---
title: "Le Coupe-circuit"
summary: "Un service commun que tout agent doit consulter avant d'agir : quotas, anti-boucle, disjoncteur, bouton d'urgence — et un journal de chaque demande."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, Telegram, Data Tables]
sigil: interrupteur
order: 15
theme: garde-fous
bref:
  probleme: "Un agent IA qui écrit ou envoie peut faire des dégâts — surtout s'il boucle."
  reponse: "Un service commun que tout outil consulte avant d'agir : quotas, anti-boucle, disjoncteur, bouton d'urgence."
  resultat: "Un agent ne peut jamais se remettre en marche lui-même ; un mot suffit à tout couper."
flux:
  - { etape: "Demande d'un agent", qui: source }
  - { etape: "Masque", qui: code }
  - { etape: "Sept contrôles", qui: code }
  - { etape: "✅ ou ❌ si nécessaire", qui: humain }
  - { etape: "Autorisé ou bloqué, et journal", qui: sortie }
voirAussi: [masquer, filet-de-securite, assistant-samir]
---
Un agent IA qui lit ne fait de mal à personne. Un agent qui **écrit**, envoie ou supprime, si. Ma règle était simple : un agent qui agit doit demander la permission, et c'est l'outil qui demande, pas l'agent. Le Coupe-circuit fait de cette règle un service commun.

Tout outil qui écrit l'appelle **avant** d'agir. Il répond `autorise: true` ou `false`, et l'outil n'agit que sur `true`.

## Sept contrôles, dans l'ordre

Le code décide, jamais l'IA. Le premier contrôle qui dit non arrête tout.

1. **Masquage** : la demande passe d'abord par un filtre qui retire les données sensibles. S'il échoue, tout est bloqué.
2. **Forme** : un agent et une action lisibles.
3. **Interrupteur** : le circuit est-il coupé, pour tous ou pour cet agent ?
4. **Politique** : l'action est-elle interdite ?
5. **Boucle** : la même demande pour la troisième fois en dix minutes ?
6. **Quota** : trop de fois dans l'heure ou dans la journée ?
7. **Niveau** : *libre* passe tout de suite ; *confirmer* envoie un ✅/❌ sur Telegram.

Une action absente de la politique n'est **jamais libre** : elle demande confirmation par défaut.

## Le disjoncteur

Cinq blocages d'un même agent en une heure, et il est coupé. Il le reste jusqu'à ce qu'un humain le remette en marche.

Et **un agent ne peut jamais se remettre en marche lui-même** : l'action qui rallume le circuit est toujours bloquée, quel que soit celui qui la demande. Seul un bot séparé, qui n'obéit qu'à un seul compte, peut couper ou remettre. Un mot — `stop` — suffit à tout arrêter.

## Le journal

Chaque demande y laisse une ligne : qui, quoi, la décision, la raison. Les détails sont enregistrés **déjà masqués** ; si le masquage échoue, seuls les noms de l'agent et de l'action sont gardés. Deux demandes identiques portent la même empreinte : c'est ainsi que les boucles se repèrent.

## Ce qu'il ne fait pas

Il ne protège que les outils qui l'appellent. Ce n'est pas une limite cachée : c'est écrit dans son guide, et c'est la raison pour laquelle chaque nouvel outil qui écrit commence par ces deux nœuds — l'appel au Coupe-circuit, puis la condition sur sa réponse.

Le kit est autonome : avec une politique vide et un autre compte Telegram, il protégerait les agents de n'importe qui.
