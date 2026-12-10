---
title: "Le Juge des prédictions"
summary: "On lui envoie un texte qui promet un prix ; il inscrit la prédiction au greffe, attend l'échéance, rend son verdict — et classe les auteurs."
year: 2026
category: automatisation
status: en-ligne
stack: [n8n, DeepSeek, Binance, Yahoo Finance, Data Tables, Telegram]
sigil: balance
order: 13
theme: verifier
bref:
  probleme: "Les prédictions de prix pullulent, et presque personne ne revient les vérifier."
  reponse: "Il inscrit chaque prédiction au greffe avec le prix du jour, puis rend son verdict à l'échéance."
  resultat: "Une citation inventée est écartée ; les auteurs sont classés par un plancher qui résiste à la chance."
flux:
  - { etape: "Texte reçu", qui: humain }
  - { etape: "Extraction", qui: ia }
  - { etape: "Citation, prix, date vérifiés", qui: code }
  - { etape: "✅ avant inscription", qui: humain }
  - { etape: "Audience chaque matin", qui: code }
  - { etape: "Palmarès du dimanche", qui: sortie }
voirAussi: [juge-du-loto, souffle-du-jour, almanach-verifie]
---
Internet est plein de prédictions : « le Bitcoin à 150 000 $ d'ici la fin de l'année », « cette action va s'effondrer ». Presque personne ne revient les vérifier. Le Juge le fait.

On lui transfère un texte — un post, un article, une vidéo retranscrite, ou sa propre intuition. Il en extrait les prédictions de prix, les inscrit au greffe avec le prix du jour, puis rend son verdict à l'échéance. Chaque dimanche, il publie qui a eu raison.

## Trois workflows, une seule place pour l'IA

| Étape | Quand | Qui décide |
|---|---|---|
| **Greffe** | à chaque texte reçu | l'IA lit, le code vérifie, l'humain confirme |
| **Audience** | chaque matin | le code seul |
| **Palmarès** | chaque dimanche | le code seul |

L'IA n'intervient qu'à un endroit : lire le texte. Elle ne juge rien.

## L'IA propose, le code dispose

Un modèle de langage qui extrait des citations a une tentation : citer de mémoire, arrondir un prix, deviner une date. Chaque champ qu'il rend est donc contrôlé.

La **citation doit exister mot pour mot** dans le texte d'origine. Le **prix visé doit y être écrit** — le code reconnaît onze façons de l'écrire, de `150k` à `1,5 M$`. Les **mots de la date** doivent y figurer, et la date convertie doit tomber sur l'année et le mois écrits. Le **prix de départ** est lu par le code chez Binance ou Yahoo, jamais par l'IA.

Une prédiction qui échoue à l'un de ces contrôles est écartée, et rien n'est inscrit sans un ✅ sur Telegram.

## Trois cases, pas deux

C'est la règle la plus importante du projet. Une prédiction ratée n'est pas toujours la faute de son auteur.

- **À juger** : la prédiction est précise. Elle attend son échéance.
- **Invérifiable** : c'est *l'auteur* qui est flou — pas de date, « bientôt », « un jour ». Elle est inscrite quand même, et fait baisser sa **part vérifiable**. Quelqu'un qui ne prédit jamais rien de précis ne peut jamais avoir tort : le palmarès le montre.
- **Écartée** : c'est *le greffier* qui s'est trompé — citation inventée, date mal convertie, symbole inconnu. Rien n'est inscrit, et l'auteur n'est pas pénalisé.

## Un classement qui résiste à la chance

Le palmarès ne trie pas par taux de réussite brut. Un 3 sur 3 ne passe pas devant un 40 sur 60 : chaque auteur est classé par son **plancher**, le taux qu'il dépasse avec 95 % de confiance vu son nombre de verdicts. En dessous de cinq verdicts tranchés, il reste dans « trop tôt pour juger ».

## Ce qu'il faut savoir

Le palmarès ne vaut que ce qu'on y met : n'envoyer que les prédictions spectaculaires d'un auteur biaiserait son score. Pour juger quelqu'un honnêtement, il faut tout ce qu'il publie sur une période.

Et parce qu'un classement public de personnes nommées demande de la prudence, le palmarès reste privé.
