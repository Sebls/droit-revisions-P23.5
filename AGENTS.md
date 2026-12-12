# Instructions pour les agents — Notes de révision en Markdown

Ces règles s'appliquent à l'ensemble du dépôt. Leur objectif est de rendre les notes faciles à lire, à parcourir et à réviser dans Obsidian. Respecter en priorité les consignes explicites de l'utilisateur.

## Organisation du dépôt

- `droit-examen/` est la racine du coffre Obsidian. Tous les chemins des liens internes au coffre partent de ce dossier.
- Les notes `00` à `03` servent respectivement de tableau de bord, de feuille de route, de guide de révision et d'analyse des annales.
- `droit-examen/annales/par-annee/` contient les sujets et les transcriptions, nommés `AAAA-examen.md` et `AAAA-reponse-transcription.md`.
- `droit-examen/annales/recueils/connaissances-generales/` contient les fiches thématiques numérotées `NN - Sujet.md`.
- `droit-examen/annales/recueils/mini-cas/` contient les cas thématiques nommés `A - Sujet.md`, `B - Sujet.md`, etc.
- `droit-examen/annales/recueils/00 - Index des recueils.md` répertorie les fiches des deux catégories.
- `droit-examen/ressources/` contient les supports de cours. `sources-originales/` conserve les documents bruts : ne pas les réécrire lors d'un travail de présentation.
- Les instructions, rapports d'audit et documents de maintenance restent à la racine du dépôt pour ne pas encombrer les notes de révision.

## Langue et rédaction

- Rédiger les notes et les libellés de navigation en français, avec les accents.
- Écrire des phrases directes et des paragraphes courts, chacun consacré à une idée. Viser deux à quatre phrases par paragraphe, sans couper une phrase pour respecter une longueur arbitraire.
- Développer un sigle lors de sa première utilisation dans une nouvelle synthèse autonome.
- Dans les nouvelles synthèses, présenter les conditions, exceptions et distinctions sous des libellés explicites lorsque cela aide la lecture. Ne pas inventer de règle, d'exemple ou d'exception pour compléter un plan.
- Utiliser le gras pour les notions et libellés essentiels, l'italique pour les noms d'affaires ou une courte citation. Éviter les paragraphes entièrement en gras, les majuscules décoratives et les accumulations d'encadrés.
- Conserver les références précises fournies : article, code, juridiction, date et page. Ne pas transformer une reformulation en citation littérale.

## Titres et espacement

- Chaque note possède exactement un titre principal `#`, qui reprend le sujet du fichier.
- Garder `"showInlineTitle": false` dans `droit-examen/.obsidian/appearance.json` pour éviter qu'Obsidian affiche le nom du fichier en plus du titre Markdown. Ne pas supprimer le titre `#` pour masquer ce doublon.
- Suivre la hiérarchie `#` → `##` → `###` → `####`, sans sauter de niveau. Garder les titres courts et distincts dans une même note pour faciliter les liens vers les sections.
- Placer les faits, sources, notes obtenues, fréquences et dates sous le titre concerné plutôt que dans un titre très long.
- Laisser une ligne vide autour des titres, paragraphes, listes, tableaux et blocs de code. Les éléments courts d'une même liste peuvent rester sur des lignes consécutives.
- Ajouter un `## Sommaire` avec des liens vers les sections principales aux notes longues ou aux pages de navigation. Éviter un sommaire systématique dans les fiches courtes.
- Employer les séparateurs `---` entre de grands blocs seulement ; ne pas en ajouter entre chaque paragraphe.
- Ne pas imposer de coupure de ligne à largeur fixe dans les paragraphes. Ne jamais séparer une abréviation de son nom (`M. Dupont`, `Art. 1242`) ni conserver une coupure de page OCR au milieu d'une phrase.

## Listes, tableaux et encadrés

- Utiliser `1.`, `2.`, etc. pour une démarche ordonnée et `-` pour des éléments parallèles. Éviter les numérotations intégrées à un long paragraphe (`1 /`, `2 /`, etc.).
- Utiliser `- [ ]` ou `- [x]` pour un suivi réellement actionnable. Ne pas placer les cases dans les cellules d'un tableau et conserver les cases déjà cochées.
- Préférer une liste simple ; limiter l'imbrication à un niveau lorsque possible.
- Réserver les tableaux aux comparaisons courtes, généralement sur deux ou trois colonnes. Si les cellules deviennent des paragraphes, présenter les éléments sous des sous-titres, en conservant toutes les informations.
- Employer les encadrés natifs d'Obsidian avec parcimonie : `[!question]` pour un énoncé, `[!info]` pour la provenance ou le contexte, `[!note]` pour une note obtenue. Garder les explications principales visibles sans dépliage obligatoire.
- Privilégier Markdown et les fonctions natives d'Obsidian ; ne pas ajouter de dépendance à un thème, à du HTML, à du CSS ou à une extension pour une mise en forme ordinaire.

## Navigation et noms de fichiers

- Dans le coffre, utiliser des liens `[[chemin/Note|Libellé court]]`, sans extension `.md`, et `[[#Titre de section|Libellé]]` pour un sommaire local.
- Dans un tableau, échapper le séparateur d'alias : `[[chemin/Note\|Libellé]]`.
- Depuis une archive annuelle, proposer le retour vers `[[00 - Tableau de bord#Entraînement sur les annales|Annales par année]]`, l'index thématique et le sujet ou la transcription de la même année lorsqu'ils existent.
- Depuis une fiche thématique, proposer l'index et le tableau de bord en haut ; conserver les liens précédent/suivant en bas selon l'ordre de la collection, sans lien vers une fiche inexistante.
- Lors de l'ajout d'une fiche, mettre à jour l'index, ses décomptes éventuels et les liens des fiches voisines. Lors de l'ajout d'une année, mettre à jour le tableau de bord.
- Conserver les noms existants. Pour un nouveau fichier, suivre le modèle de son dossier et éviter les caractères qui gênent les chemins ou les liens, notamment `#`, `|`, `[`, `]`, `/` et `:`.
- Dans le `README.md` et les documents à la racine du dépôt, utiliser des liens Markdown relatifs, lisibles sur GitHub.

## Séparation des sources et des notes d'étude

- Distinguer visiblement l'énoncé, la synthèse ou les pistes de résolution, et les copies d'étudiants. Une copie ne doit pas être présentée comme un corrigé validé.
- Conserver la provenance disponible et les notes obtenues. Ne pas attribuer une note ou une source absente du document d'origine.
- Lors d'une demande de mise en forme, conserver le fond, les montants, les références, les scores et l'ordre des réponses. Les changements de titres, de listes et de paragraphes ne doivent pas changer le sens.
- Ne pas corriger silencieusement le droit ou la formulation d'une copie. Si une correction de contenu est demandée, la placer dans une section éditoriale distincte, avec sa source, tout en préservant la transcription d'origine.
- Ne pas compléter les parties manquantes d'une transcription par supposition ; signaler une lacune lorsqu'elle est constatée.
- Dans une transcription qui reproduit aussi le sujet, préfixer les sections principales par « Énoncé — » et « Réponses — ». Utiliser des titres courts pour les questions et les cas, avec la note obtenue sur une ligne séparée.

## Plans des fiches

Une fiche de connaissances suit ce plan, en omettant les sections pour lesquelles aucune matière n'est disponible :

```markdown
# NN - Sujet

[[annales/recueils/00 - Index des recueils|← Index des recueils]] · [[00 - Tableau de bord|Tableau de bord]]

## Synthèse et pistes de cours

## Réponses et copies d'étudiants

### Étudiant 1
```

Une fiche de mini-cas suit ce plan. Ajouter les variantes et étudiants seulement lorsqu'ils existent dans les sources :

```markdown
# A - Sujet

[[annales/recueils/00 - Index des recueils|← Index des recueils]] · [[00 - Tableau de bord|Tableau de bord]]

## Énoncés et pistes de résolution

### Variante A1

> [!question] Énoncé
> Texte de l'énoncé.

#### Pistes de résolution

## Réponses et copies d'étudiants

### Étudiant 1
```

Ces plans décrivent une structure : remplacer les exemples par le texte disponible et ne pas laisser de section vide ou de texte factice dans une note livrée.

## Vérification avant livraison

- Lire les modifications et préserver les changements préexistants de l'utilisateur. Ne pas déplacer ou supprimer des notes pour une simple harmonisation de présentation.
- Vérifier le titre unique, la hiérarchie, l'espacement et la distinction entre sources et commentaires.
- Résoudre les liens nouveaux ou modifiés depuis la racine du coffre, y compris les ancres de titres et les liens précédent/suivant. Vérifier les séparateurs de tableaux et les alias échappés.
- Comparer les passages remaniés à leur état avant modification pour détecter les omissions, surtout les conditions, exceptions, nombres, notes et références.
- Exécuter `git diff --check`. Examiner aussi les nouveaux fichiers, qui ne figurent pas dans un diff Git ordinaire tant qu'ils ne sont pas suivis.
- Pour un changement de présentation, vérifier le rendu dans Obsidian si l'application est accessible. Sinon, indiquer que la vérification porte sur la structure Markdown et que le rendu visuel n'a pas été contrôlé.
- Ne pas ajouter de tests automatisés pour une simple retouche éditoriale ; vérifier les liens et la structure à une échelle adaptée au changement.
