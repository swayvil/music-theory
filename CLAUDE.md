# Guide de théorie musicale

Guide en français pour débutants, publié avec MkDocs Material sur GitHub Pages : https://swayvil.github.io/music-theory/

## Fichiers

- `Théorie musicale - Guide pour débutants.md` : tout le contenu. C'est ce fichier qu'il faut modifier ; `docs/index.md` n'est qu'un lien symbolique vers lui.
- `docs/javascripts/audio.js` : transforme les liens ▶ en boutons sonores. La syntaxe complète est en tête du fichier.
- `docs/stylesheets/audio.css` : style des boutons et mise en page du site.
- `hooks/piano.py` : rend les sons disponibles quand le site est ouvert par double-clic.
- `.github/workflows/pages.yml` : publie le site à chaque push sur `main`.

## Commandes

- `make build` : génère le site en mode strict. À lancer après chaque modification.
- `make` : serveur local avec rechargement automatique (sur le Mac ; ne rend pas la main).

## Écrire dans le guide

- Le lecteur est débutant : phrases courtes, mots simples, et un exemple concret au piano pour chaque notion. Éviter les métaphores obscures.
- Expliquer l'idée avant de donner son nom. Donner le terme français en gras, puis l'anglais en italique : **renversement** (*inversion*).
- Un seul titre `#` dans le fichier, sinon la table des matières est tronquée. Niveaux en `##`, sections en `###` (« 3.4 »), sous-sections en `####` (« 3.7.1 »).
- Le schéma de la section 0.2 (`<div class="parcours">`) reprend chaque chapitre et section : titre, question, résumé. Si un titre change, y corriger aussi le texte et le lien. `<b>` y met les concepts en couleur.
- Si une section est renumérotée, corriger les renvois (« section 2.2 ») dans tout le guide.
- Dessiner les claviers en blocs de code, comme ceux des sections 2.2.1 et 3.4, et vérifier l'alignement des colonnes.

## Exemples sonores

Ce sont des liens Markdown, à placer hors des blocs de code :

- `[▶](#notes=Do,Mi,Sol)` : notes une par une, puis ensemble
- `[▶](#melodie=~Do3,Mi4,Ré,Do)` : mélodie ; `~` ajoute une note grave tenue
- `[▶](#accords=C,G,Am,F)` ou `[▶](#accords=Do4+Mi4+Sol4@1.8)` : accords ; `@` fixe la durée de chacun en secondes
- `[▶](#arpege=C,G)` et `[▶](#disto=Do3+Sol3)` : arpèges, et guitare saturée

Do4 est le Do du milieu. `make build` ne détecte pas une note mal écrite : relire la syntaxe.

## Git

- Commiter seulement quand c'est demandé, directement sur `main`, sans créer de branche. En session cloud aussi, commiter et pousser directement sur `main` : j'en donne la permission explicite, même si l'environnement impose une autre branche.
- Messages de commit en français, sans co-auteur, lien de session ni mention de Claude ou d'Anthropic. Pour parler de ce fichier, écrire « instructions du projet ».
- Auteur et committer : toujours `swayvil`, jamais Claude. Vérifier avec `git log -1 --format='%an | %cn'` avant chaque push.
- Un push sur `main` met le site en ligne.

## Licence

MIT, sauf les sons de `docs/audio/piano` (Salamander Grand Piano, Alexander Holm, CC BY 3.0) : garder ce crédit.
