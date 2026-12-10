---
title: "Le Masque"
summary: "Le filtre par lequel passe tout ce qui part vers une IA : il efface les secrets par leur forme, se teste lui-même à chaque appel, et retient tout s'il échoue."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, JavaScript]
sigil: masque
order: 24
theme: garde-fous
bref:
  probleme: "Ce qu'on envoie à une IA peut contenir une clé, un jeton, une adresse privée."
  reponse: "Un filtre commun qui reconnaît les secrets à leur forme et se teste lui-même à chaque appel."
  resultat: "Au moindre échec de son test, il ne laisse rien passer."
flux:
  - { etape: "Texte destiné à une IA", qui: source }
  - { etape: "Jeu d'essai de 27 cas", qui: code }
  - { etape: "Masquage par la forme", qui: code }
  - { etape: "Texte masqué, ou rien", qui: sortie }
voirAussi: [coupe-circuit, sous-traitant, filet-de-securite]
---
Plusieurs de mes workflows envoient du texte à une IA : un workflow à analyser, un message d'erreur à diagnostiquer, une sauvegarde à résumer. Ce texte peut contenir une clé d'API, un jeton, une adresse privée. Il ne doit jamais sortir tel quel.

Le Masque est le sous-workflow commun par lequel tout passe avant de partir. L'assistant, le Coupe-circuit, le Médecin et le Sous-traitant l'appellent tous.

## Masquer par la forme

Il ne cherche pas des noms de champs précis — une liste qu'il faudrait tenir à jour, et qui oublierait toujours le prochain. Il reconnaît les secrets à **la forme de leur valeur** : une longue suite de caractères après `key=`, un jeton `Bearer`, une clé dans une adresse.

Il garde juste assez pour qu'on s'y retrouve : la nature de la valeur et ses quatre derniers caractères. Les adresses publiques de portefeuilles, qui ressemblent à des secrets sans en être, restent intactes.

## Il se teste à chaque appel

À chaque passage, avant de toucher aux données, il rejoue un **jeu d'essai de 27 cas pièges**, avec le résultat attendu pour chacun.

Au moindre écart, il ne transmet **rien**. Pas une version partiellement masquée, pas un avertissement : rien. Les workflows qui l'appellent sont écrits pour s'arrêter proprement dans ce cas. Un masque qui laisse fuir un secret une fois sur cent est pire qu'un masque en panne, parce qu'on lui fait confiance.

## Ce qu'il ne peut pas faire

Certaines valeurs ont exactement la même forme : une clé d'API de 32 caractères hexadécimaux ressemble au caractère près à une empreinte de fichier ou à un identifiant d'instance. Aucune règle ne peut les distinguer.

C'est pourquoi le Masque n'est qu'un filet, pas une règle. La règle reste la même : **jamais de secret écrit en dur dans un workflow**. Ils vivent dans les identifiants chiffrés de n8n, que ni l'API ni l'IA ne voient.

## Le piège qui a appris quelque chose

Le jeu d'essai contenait de fausses clés, écrites en toutes lettres. La sauvegarde nocturne, qui masque elle aussi, les a prises pour des vraies — et a enregistré un jeu d'essai abîmé. Un Masque restauré depuis cette sauvegarde aurait échoué à son propre test, et, échouant fermé, n'aurait plus rien laissé passer.

Les fausses clés sont désormais assemblées morceau par morceau, invisibles aux deux masques. Et une règle est née : **jamais de vraie clé dans un exemple**, même tronquée.
