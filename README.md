# Réviser l’examen d’introduction au droit

Ce dépôt rassemble le cours de Jean-Emmanuel Ray à Paris 1 Panthéon-Sorbonne, des fiches de révision et des annales.

Dans **Obsidian**, ouvre le dossier [droit-examen](droit-examen/) comme coffre, puis va au [tableau de bord](droit-examen/00%20-%20Tableau%20de%20bord.md) pour suivre tes progrès. Sur **GitHub**, utilise directement les liens ci-dessous.

## Préparer une séance

1. Choisis l’une des six séances de la [feuille de route](droit-examen/01%20-%20Feuille%20de%20route.md). Prévois 60 à 90 minutes.
2. Lis les pages indiquées dans le [cours en PDF](droit-examen/ressources/P17_intro_droit.pdf). Ferme le document et reformule les notions de mémoire.
3. Choisis une question ou un mini-cas dans l’[index des fiches](droit-examen/annales/recueils/00%20-%20Index%20des%20recueils.md). Rédige ta réponse avant de lire les pistes de résolution.
4. Reprends les points qui t’ont posé problème avec le [guide de révision](droit-examen/02%20-%20Guide%20de%20révision.md).

## S’entraîner en conditions d’examen

Choisis un [sujet par année](droit-examen/annales/par-annee/) et traite-le sans consulter tes notes. Si une transcription existe, compare ton raisonnement à celui de la copie. **Les copies d’étudiants ne sont pas des corrigés officiels.**

Pour choisir le prochain thème à travailler, consulte l’[analyse des annales](droit-examen/03%20-%20Analyse%20des%20annales%20et%20questions%20probables.md).

## Consulter avec MkDocs

Depuis la racine du dépôt, avec Python 3.10 ou plus récent :

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-dev.txt
```

Le fichier [mkdocs.yml](mkdocs.yml) utilise directement le coffre `droit-examen/`. La navigation est générée à partir des notes ; les liens Obsidian, les encadrés, les tableaux et les cases à cocher sont pris en charge. Les paramètres personnels `.obsidian/` et la corbeille `.trash/` sont exclus du site.

Pour vérifier la configuration et les extensions sans générer de HTML :

```sh
python scripts/check_mkdocs.py
yamllint -s mkdocs.yml
pymarkdown --disable-rules MD013 scan README.md droit-examen/index.md
git diff --check
```

La règle de longueur des lignes est désactivée pour respecter les paragraphes sans coupure imposée. Ces contrôles ne remplacent pas la vérification du rendu et des liens dans le site généré.

Pour lancer ensuite l’aperçu local :

```sh
mkdocs serve
```

Ouvre [l’aperçu local](http://127.0.0.1:8000/). Cette commande génère le HTML pour l’aperçu. Le thème clair reprend la vue de lecture d’Obsidian : navigation grise repliable, colonne centrée de 700 px et texte de 16 px. Sur mobile, le bouton de navigation ouvre les fichiers ; la recherche et les raccourcis MkDocs restent disponibles. Les cases reflètent l’état enregistré dans les notes et se modifient dans le coffre Obsidian.

La présentation du site est isolée dans [le gabarit](overrides/main.html), [la feuille de style](droit-examen/assets/stylesheets/reading.css) et [le script de navigation](droit-examen/assets/javascripts/reading.js). Elle ne modifie pas les notes du coffre. Les captures locales de `style-references/` servent de référence pour le mode clair ; l’export sombre fournit uniquement des mesures de typographie et de composants.

## Publier sur GitHub Pages

Le [site de révision](https://sebls.github.io/droit-revisions-P23.5/) est généré et publié par le [workflow GitHub Actions](.github/workflows/pages.yml) à chaque push sur `main`. Dans les paramètres du dépôt, **Pages → Build and deployment → Source** doit être réglé sur **GitHub Actions**. Le workflow peut aussi être lancé manuellement depuis l’onglet **Actions**.

Pour générer le HTML localement :

```sh
python -m mkdocs build --strict
```

Le résultat se trouve dans `site/`. Ce dossier, l’environnement `.venv/`, les caches Python, les sources originales et les références visuelles locales sont ignorés par Git. Le workflow transmet uniquement le contenu de `site/` à GitHub Pages ; le HTML généré n’est pas commité sur `main`.
