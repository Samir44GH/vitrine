---
title: "Le filet de sécurité"
summary: "Ce qui se passe quand un workflow plante, quand la messagerie est muette, ou quand le serveur entier tombe — et les quatorze pannes provoquées exprès pour le vérifier."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, Telegram, healthchecks.io, GitHub, Data Tables]
sigil: filet
order: 22
theme: garde-fous
bref:
  probleme: "Quand un système automatique tombe en panne, il ne le dit pas : le silence ressemble au calme."
  reponse: "Trois étages d'alerte, du message Telegram à l'e-mail envoyé par un service extérieur."
  resultat: "Quatorze pannes provoquées exprès pour vérifier que chacune est bien signalée."
flux:
  - { etape: "Une panne", qui: source }
  - { etape: "Gestionnaire d'erreurs commun", qui: code }
  - { etape: "Alerte Telegram", qui: sortie }
  - { etape: "Telegram muet : e-mail", qui: sortie }
  - { etape: "Serveur muet : battement absent", qui: sortie }
voirAussi: [controleur-et-medecin, coupe-circuit, masquer]
---
Un système automatique a un défaut naturel : quand il tombe en panne, il ne le dit pas. Le workflow s'arrête, et le silence ressemble à un jour sans nouvelles. Ce filet sert à ce qu'aucune panne ne passe pour du calme.

## Trois étages

| Panne | Qui prévient | Délai |
|---|---|---|
| Un workflow plante | un message Telegram, et une ligne dans le journal des erreurs | immédiat |
| Un workflow plante **et** Telegram est muet | un e-mail, par un service extérieur | immédiat |
| Le serveur entier tombe | un e-mail, parce que le battement de cœur s'est tu | une heure au pire |

Le premier étage est un **gestionnaire d'erreurs commun**, branché sur chaque workflow. Il classe la panne — authentification, limite de débit, réseau, code — et ne répète pas la même alerte deux fois en quinze minutes.

Le troisième étage est le plus simple, et le plus important. Toutes les demi-heures, un workflow envoie un signal à un service extérieur. Si les signaux cessent, c'est ce service qui prévient. Un surveillant qui vit sur le serveur qu'il surveille tombe avec lui ; celui-là, non.

## Quatorze pannes provoquées

Un filet qu'on n'a jamais vu fonctionner n'est qu'une hypothèse. Un workflow de test provoque donc **exprès** quatorze pannes différentes : un champ absent, une erreur de syntaxe, une clé refusée, une limite de débit, un service indisponible, une adresse qui n'existe pas, une page HTML reçue à la place de JSON…

Chacune doit produire une alerte, avec le bon workflow et le bon nœud. Le premier passage a révélé quatre formulations d'erreur mal classées. Elles ont été corrigées avant qu'une vraie panne ne les rencontre.

## Le filet qui avait un trou

Le contrôle nocturne du système a fini par trouver une faille dans le filet lui-même : l'adresse du signal de détresse — l'étage de l'e-mail — était écrite deux fois de suite. Le nœud, réglé pour continuer en cas d'erreur, restait vert. Le test initial avait été fait à la main, pas par ce nœud.

La leçon est restée : **un garde-fou se teste par le chemin réel qu'il empruntera**, pas par un raccourci.

## L'entretien

Deux autres workflows tiennent la maison. Chaque nuit, une **sauvegarde** pousse tous les workflows et les tables de données sur GitHub, après avoir masqué les secrets — et un jeu d'essai vérifie ce masquage à chaque passage : s'il échoue, rien n'est poussé. Chaque mois, une **maintenance** purge les journaux trop anciens, chacun selon sa durée de conservation.

Un dernier suit chaque soir le **solde des crédits d'IA** et prévient sous un seuil. Une automatisation qui s'arrête faute de crédit est une panne comme une autre.
