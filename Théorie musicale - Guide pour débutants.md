# La théorie musicale, de l'intérieur

### Guide pour débutants : comprendre la terminologie musicale à partir de sa substance (plutôt que par ses définitions)

> *« Music theory is not for writing great music. It's for understanding what makes music great. »*
> *« It's called music theory, not music fact… there are no rules. »* — Eddie Van Halen

---

## 0. Comment lire ce guide

La plupart des cours de solfège commencent par des **noms** : « tierce majeure », « accord de dominante », « mode dorien ». On apprend l'étiquette avant de savoir ce qu'il y a dans la boîte. Les musiciens qui « ont l'oreille » sans avoir jamais pris de cours ont fait l'inverse : ils connaissent le **contenu** (une sensation, une tension, une envie d'aller quelque part) sans connaître l'étiquette.

Ce guide suit leur chemin. Chaque concept est présenté dans cet ordre :

1. **Ce qui se passe physiquement ou psychologiquement** (la substance)
2. **Le nom qu'on lui donne** (en français, et en anglais car c'est la langue des DAW, des tutos et des synthés)
3. **Comment s'en servir tout de suite** (sur un clavier ou dans un piano roll)

Le guide est construit en **niveaux**. Les niveaux 1 à 3 suffisent pour composer quelque chose qui sonne bien. Les suivants ajoutent de la couleur et de la subtilité.

> **Exemples sonores** : dans la version site web du guide, chaque lien **▶** est un bouton qui fait entendre l'exemple (un second clic l'arrête). Dans un simple éditeur Markdown, ces liens n'ont pas d'effet.

| Niveau | Contenu | Compétence acquise |
|---|---|---|
| **1. Le son** | Vibration, octave, consonance, pourquoi 12 notes | Comprendre *pourquoi* certaines notes « vont ensemble » |
| **2. La gravité** | Tonalité, gamme majeure, rôle de chaque note | Choisir des notes qui ne sonnent jamais « faux » |
| **3. Les accords** | Construire, enchaîner, les 4 accords magiques | Écrire une suite d'accords qui fonctionne |
| **4. Les humeurs** | Mineur, modes, pentatonique | Choisir une couleur émotionnelle volontairement |
| **5. Mélodie et rythme** | Contour, notes d'appui, groove, arpèges | Écrire une mélodie et un groove |
| **6. La carte** | Cercle des quintes, changer de tonalité | Naviguer entre les tonalités |
| **7. La couleur avancée** | 7e, 9e, emprunts, jazz | Enrichir des accords, surprendre l'oreille |
| **8. Pratique** | Workflow DAW, techno, plan d'apprentissage, antisèches | Produire |

### 0.1 Le code des rôles utilisé dans tout le guide

Dans une tonalité, chaque note a un **rôle**, un peu comme les personnages d'une pièce. Ces rôles reviennent partout :

Un **degré** (*scale degree*) est le numéro d'une note dans la gamme, en comptant à partir de la tonique. Exemple en Do majeur : Do = 1, Ré = 2, Mi = 3, Fa = 4, Sol = 5, La = 6, Si = 7. Le tableau décrit le comportement de la note qui occupe chaque position, quelle que soit la tonalité.

| Degré | Note en Do majeur | Note en La majeur | Rôle | Sensation |
|---|---|---|---|---|
| **1** | Do | La | La **maison** (tonique) | Repos total, « on est arrivé » |
| **5** | Sol | Mi | Le **pilier** | Stable, solide, un peu ouvert |
| **3** | Mi | Do# | L'**humeur** | Dit si c'est lumineux (majeur) ou sombre (mineur) |
| **2** | Ré | Si | Une **flottante** | Légèrement instable, douce, colorée |
| **6** | La | Fa# | Une **flottante** | Légèrement instable, douce, colorée |
| **4** | Fa | Ré | Une **aimantée** | Collée à un demi-ton d'une note stable, elle *veut* bouger |
| **7** | Si | Sol# | Une **aimantée** | Collée à un demi-ton d'une note stable, elle *veut* bouger |

À retenir surtout : maison, pilier et humeur (1, 5, 3) = **stable** ; flottantes (2, 6) = **flottent** ; aimantées (4, 7) = **tirent**. C'est 80 % de l'harmonie.

### 0.2 Le parcours du guide en un schéma

On suit la ligne de haut en bas. Chaque étape donne le nom du chapitre, *la question à laquelle il répond*, puis la réponse en une phrase. Les concepts musicaux sont en couleur. Un clic sur un titre ouvre le chapitre.

<div class="parcours" markdown>

- **[0. Comment lire ce guide](#0-comment-lire-ce-guide)**<br>*Comment aborder la théorie sans se noyer dans le vocabulaire ?*<br>On part de ce qu'on entend, on lui donne un nom, puis on l'utilise tout de suite au clavier.
    - **[0.1 Le code des rôles utilisé dans tout le guide](#01-le-code-des-roles-utilise-dans-tout-le-guide)**<br>*Comment décrire le comportement d'une <b>note</b>, quelle que soit la <b>tonalité</b> ?*<br>On numérote les <b>notes</b> de 1 à 7 depuis la <b>maison</b>, et chaque numéro a un rôle : stable, flottant ou aimanté.
- **[NIVEAU 1 — Le son : d'où tout vient](#niveau-1-le-son-dou-tout-vient)**<br>*D'où viennent les <b>notes</b>, et pourquoi certaines vont-elles ensemble ?*<br>Une <b>note</b> est une vibration, et deux <b>notes</b> s'accordent bien quand leurs vitesses forment un rapport simple.
    - **[1.1 Une note, c'est une vitesse de vibration](#11-une-note-cest-une-vitesse-de-vibration)**<br>*Qu'est-ce qui rend un son grave ou aigu ?*<br>Plus l'air vibre vite, plus la <b>note</b> est aiguë.
    - **[1.2 L'octave : la même note, en plus aigu](#12-loctave-la-meme-note-en-plus-aigu)**<br>*Pourquoi deux <b>notes</b> de hauteur différente portent-elles le même nom ?*<br>Quand une <b>note</b> vibre deux fois plus vite qu'une autre, l'oreille entend la même <b>note</b> en plus aigu.
    - **[1.3 Pourquoi certaines notes « vont ensemble » : les rapports simples](#13-pourquoi-certaines-notes-vont-ensemble-les-rapports-simples)**<br>*Pourquoi certaines <b>notes</b> sonnent-elles bien ensemble, et d'autres non ?*<br>Un rapport simple, comme 3 pour 2, sonne doux, alors qu'un rapport compliqué crée un frottement.
    - **[1.4 La série harmonique : l'accord caché dans chaque note](#14-la-serie-harmonique-laccord-cache-dans-chaque-note)**<br>*Que contient vraiment le son d'une seule <b>note</b> ?*<br>Une <b>note</b> contient d'autres <b>notes</b> plus discrètes, et les premières forment déjà un <b>accord</b> <b>majeur</b>.
    - **[1.5 Pourquoi 12 notes ? (et pourquoi 7 parmi elles)](#15-pourquoi-12-notes-et-pourquoi-7-parmi-elles)**<br>*Pourquoi découpe-t-on l'<b>octave</b> en 12 ?*<br>En montant de <b>quinte</b> en <b>quinte</b>, on retombe presque sur la <b>note</b> de départ après 12 pas.
    - **[1.6 Le tempérament égal : le compromis moderne](#16-le-temperament-egal-le-compromis-moderne)**<br>*Comment accorder un instrument pour toutes les <b>tonalités</b> ?*<br>On découpe l'<b>octave</b> en 12 <b>demi-tons</b> égaux : presque tout est très légèrement faux, mais toutes les <b>tonalités</b> sont jouables.
    - **[1.7 Le clavier : la carte du territoire](#17-le-clavier-la-carte-du-territoire)**<br>*Comment se repérer sur un clavier et nommer les touches ?*<br>Chaque touche est à un <b>demi-ton</b> de sa voisine, et le même motif de touches se répète à chaque <b>octave</b>.
- **[NIVEAU 2 — La gravité : tonalité et gamme](#niveau-2-la-gravite-tonalite-et-gamme)**<br>*Quelles <b>notes</b> choisir parmi les 12 ?*<br>On choisit une <b>maison</b> et on garde 7 <b>notes</b>, dont certaines sont stables et d'autres veulent bouger.
    - **[2.1 L'idée centrale : une note devient la « maison »](#21-lidee-centrale-une-note-devient-la-maison)**<br>*Pourquoi une <b>mélodie</b> interrompue donne-t-elle envie d'être terminée ?*<br>L'oreille choisit une <b>note</b> de référence, la <b>tonique</b>, et attend d'y revenir.
    - **[2.2 La gamme majeure : la forme](#22-la-gamme-majeure-la-forme)**<br>*Comment trouver les 7 <b>notes</b> d'une <b>gamme</b> <b>majeure</b> ?*<br>On part de la <b>maison</b> et on suit toujours les mêmes écarts : T T ½ T T T ½.
    - **[2.3 Le rôle de chaque note : pourquoi certaines « tirent »](#23-le-role-de-chaque-note-pourquoi-certaines-tirent)**<br>*Pourquoi certaines <b>notes</b> veulent-elles bouger ?*<br>Les <b>notes</b> situées à un <b>demi-ton</b> d'une <b>note</b> stable, surtout le 7, sont attirées par elle.
    - **[2.4 Les intervalles comme émotions](#24-les-intervalles-comme-emotions)**<br>*Quel effet produit la distance entre deux <b>notes</b> ?*<br>Chaque distance a son caractère, de la fusion de l'<b>octave</b> au frottement du <b>demi-ton</b>.
    - **[2.5 Pourquoi un clavier noir et blanc, et pas 12 touches identiques ?](#25-pourquoi-un-clavier-noir-et-blanc-et-pas-12-touches-identiques)**<br>*Pourquoi le clavier n'a-t-il pas 12 touches identiques ?*<br>L'alternance des touches noires et blanches permet de se repérer à l'œil et au toucher.
- **[NIVEAU 3 — Les accords : jouer plusieurs notes ensemble](#niveau-3-les-accords-jouer-plusieurs-notes-ensemble)**<br>*Que se passe-t-il quand on joue plusieurs <b>notes</b> ensemble ?*<br>On obtient des <b>accords</b>, qu'on enchaîne pour quitter la <b>maison</b>, créer une <b>tension</b>, puis revenir.
    - **[3.1 Un accord = plusieurs notes qui se renforcent](#31-un-accord-plusieurs-notes-qui-se-renforcent)**<br>*Comment construire un <b>accord</b> ?*<br>On prend une <b>note</b> sur deux dans la <b>gamme</b>, comme Do-Mi-Sol.
    - **[3.2 Majeur vs mineur : une seule note change tout](#32-majeur-vs-mineur-une-seule-note-change-tout)**<br>*Qu'est-ce qui rend un <b>accord</b> lumineux ou sombre ?*<br>Tout dépend de la <b>note</b> du milieu, la <b>tierce</b> : un <b>demi-ton</b> plus bas, et l'<b>accord</b> <b>majeur</b> devient <b>mineur</b>.
    - **[3.3 Le power chord : l'accord à deux notes du rock](#33-le-power-chord-laccord-a-deux-notes-du-rock)**<br>*Pourquoi le rock joue-t-il des <b>accords</b> de deux <b>notes</b> ?*<br>Sans la <b>tierce</b>, l'<b>accord</b> n'est ni <b>majeur</b> ni <b>mineur</b>, et il reste net même avec beaucoup de distorsion.
    - **[3.4 Les 7 accords d'une tonalité](#34-les-7-accords-dune-tonalite)**<br>*Quels <b>accords</b> vont naturellement ensemble ?*<br>Ce sont les <b>accords</b> construits sur chaque <b>note</b> de la <b>gamme</b>, avec la même suite de types dans toutes les <b>tonalités</b> <b>majeures</b>.
    - **[3.5 Les fonctions : pourquoi les accords veulent aller quelque part](#35-les-fonctions-pourquoi-les-accords-veulent-aller-quelque-part)**<br>*Pourquoi un <b>accord</b> donne-t-il envie d'en entendre un autre ?*<br>Chaque <b>accord</b> joue un rôle de repos, de départ ou de <b>tension</b>, et la <b>tension</b> appelle le repos.
    - **[3.6 Les progressions : enchaîner les accords](#36-les-progressions-enchainer-les-accords)**<br>*Dans quel ordre enchaîner les <b>accords</b> ?*<br>Les suites qui marchent alternent <b>tension</b> et <b>détente</b>, et changent peu de <b>notes</b> d'un <b>accord</b> à l'autre.
    - **[3.7 Le « voice leading » : jouer les accords intelligemment](#37-le-voice-leading-jouer-les-accords-intelligemment)**<br>*Comment passer d'un <b>accord</b> à l'autre sans que la main saute partout ?*<br>On réordonne les <b>notes</b> de chaque <b>accord</b> pour que chaque doigt bouge le moins possible.
- **[NIVEAU 4 — Les humeurs : mineur, modes, pentatonique](#niveau-4-les-humeurs-mineur-modes-pentatonique)**<br>*Comment changer l'ambiance d'une musique ?*<br>Il suffit souvent de garder les mêmes <b>notes</b> et de changer de <b>maison</b>.
    - **[4.1 Le mineur : mêmes notes, autre maison](#41-le-mineur-memes-notes-autre-maison)**<br>*Comment les mêmes <b>notes</b> peuvent-elles sonner plus sombre ?*<br>Les <b>notes</b> de Do <b>majeur</b>, avec La comme <b>maison</b>, donnent La <b>mineur</b>.
    - **[4.2 Les modes : 7 couleurs avec les mêmes touches](#42-les-modes-7-couleurs-avec-les-memes-touches)**<br>*Quelles couleurs existe-t-il en dehors du <b>majeur</b> et du <b>mineur</b> ?*<br>Chacune des 7 <b>notes</b> de la <b>gamme</b> peut servir de <b>maison</b>, ce qui donne 7 couleurs, de la plus lumineuse à la plus sombre.
    - **[4.3 La pentatonique : la gamme où rien ne sonne faux](#43-la-pentatonique-la-gamme-ou-rien-ne-sonne-faux)**<br>*Comment improviser sans fausse <b>note</b> ?*<br>On enlève de la <b>gamme</b> les deux <b>notes</b> les plus tendues, et les 5 qui restent sonnent bien ensemble.
- **[NIVEAU 5 — Mélodie et rythme](#niveau-5-melodie-et-rythme)**<br>*Que jouer par-dessus les <b>accords</b>, et à quel moment ?*<br>La <b>mélodie</b> et le <b>rythme</b> alternent, comme les <b>accords</b>, entre <b>tension</b> et repos.
    - **[5.1 Une mélodie, c'est une ligne qui raconte une tension](#51-une-melodie-cest-une-ligne-qui-raconte-une-tension)**<br>*Qu'est-ce qui fait une bonne <b>mélodie</b> ?*<br>Elle se pose sur les <b>notes</b> de l'<b>accord</b> aux <b>temps forts</b>, avance surtout par petits pas et répète ses idées en les variant.
    - **[5.2 L'arpège : un accord étalé dans le temps](#52-larpege-un-accord-etale-dans-le-temps)**<br>*Comment mettre un <b>accord</b> en mouvement ?*<br>On joue ses <b>notes</b> l'une après l'autre au lieu de les jouer ensemble.
    - **[5.3 Le rythme : la gravité dans le temps](#53-le-rythme-la-gravite-dans-le-temps)**<br>*Pourquoi un <b>rythme</b> donne-t-il envie de bouger ?*<br>Les <b>temps forts</b> sont stables, et les <b>notes</b> placées entre eux créent une <b>tension</b> qui relance le mouvement.
- **[NIVEAU 6 — La carte : le cercle des quintes](#niveau-6-la-carte-le-cercle-des-quintes)**<br>*Comment les <b>tonalités</b> sont-elles reliées entre elles ?*<br>Rangées de <b>quinte</b> en <b>quinte</b>, les 12 <b>tonalités</b> forment un cercle.
    - **[6.1 Ce que c'est vraiment](#61-ce-que-cest-vraiment)**<br>*Quelles <b>tonalités</b> se ressemblent le plus ?*<br>Deux <b>tonalités</b> voisines sur le cercle partagent 6 <b>notes</b> sur 7.
    - **[6.2 À quoi ça sert concrètement](#62-a-quoi-ca-sert-concretement)**<br>*Comment s'en servir concrètement ?*<br>Il montre d'un coup d'œil les <b>accords</b> d'une <b>tonalité</b> et les changements de <b>tonalité</b> les plus doux.
- **[NIVEAU 7 — Vers la complexité : couleurs avancées](#niveau-7-vers-la-complexite-couleurs-avancees)**<br>*Comment enrichir des <b>accords</b> simples et surprendre l'oreille ?*<br>On ajoute des <b>notes</b>, on emprunte des <b>accords</b> ailleurs, ou on change de <b>maison</b>.
    - **[7.1 Continuer à empiler : 7e, 9e, 11e, 13e](#71-continuer-a-empiler-7e-9e-11e-13e)**<br>*Que se passe-t-il si on ajoute des <b>notes</b> à un <b>accord</b> de trois <b>notes</b> ?*<br>En continuant à prendre une <b>note</b> sur deux, on obtient des <b>accords</b> plus riches, typiques du jazz.
    - **[7.2 L'emprunt modal : voler des accords au mineur](#72-lemprunt-modal-voler-des-accords-au-mineur)**<br>*Comment glisser une touche de <b>mineur</b> dans un morceau <b>majeur</b> ?*<br>On prend un <b>accord</b> de la <b>gamme</b> <b>mineure</b> qui a la même <b>maison</b>, par exemple Fm en Do <b>majeur</b>.
    - **[7.3 Les dominantes secondaires : créer une tension vers n'importe quel accord](#73-les-dominantes-secondaires-creer-une-tension-vers-nimporte-quel-accord)**<br>*Comment créer une attente vers un autre <b>accord</b> que celui de la <b>maison</b> ?*<br>On place juste avant lui l'<b>accord</b> qui serait sa propre <b>dominante</b>.
    - **[7.4 La substitution tritonique (aperçu)](#74-la-substitution-tritonique-apercu)**<br>*Par quoi remplacer l'<b>accord</b> de <b>tension</b> pour surprendre ?*<br>On le remplace par l'<b>accord</b> de <b>septième</b> situé 6 <b>demi-tons</b> plus loin, qui contient les deux mêmes <b>notes</b> de <b>tension</b>.
    - **[7.5 La modulation : changer de maison](#75-la-modulation-changer-de-maison)**<br>*Comment changer de <b>maison</b> en cours de morceau ?*<br>On installe une nouvelle <b>tonique</b>, plus en douceur si les deux <b>tonalités</b> ont beaucoup de <b>notes</b> en commun.
- **[NIVEAU 8 — Pratique : produire avec tout ça](#niveau-8-pratique-produire-avec-tout-ca)**<br>*Comment utiliser tout ça pour faire de la musique ?*<br>On construit un morceau étape par étape, et on apprend le reste en jouant.
    - **[8.1 Recette pour composer un morceau en 30 minutes (DAW + clavier)](#81-recette-pour-composer-un-morceau-en-30-minutes-daw-clavier)**<br>*Par où commencer un morceau ?*<br>On choisit une <b>tonalité</b>, puis on ajoute dans l'ordre 4 <b>accords</b>, une <b>basse</b>, une <b>mélodie</b> et des variations.
    - **[8.2 La théorie appliquée à la techno et à l'électronique](#82-la-theorie-appliquee-a-la-techno-et-a-lelectronique)**<br>*À quoi sert la théorie quand il y a peu d'<b>accords</b> ?*<br>La logique de <b>tension</b> et de <b>résolution</b> reste la même, mais elle passe par le filtre, la densité et le <b>rythme</b>.
    - **[8.3 Plan d'apprentissage progressif](#83-plan-dapprentissage-progressif)**<br>*Que travailler, et dans quel ordre ?*<br>Un objectif par semaine pendant 8 semaines, puis l'analyse des morceaux qu'on aime.
- **[9 — Antisèche (cheat sheet)](#9-antiseche-cheat-sheet)**<br>*Où retrouver vite une formule ?*<br>Les formules du guide sont réunies en tableaux, à consulter pendant qu'on joue.
    - **[9.1 Gammes (en demi-tons depuis la tonique = cases du piano roll)](#91-gammes-en-demi-tons-depuis-la-tonique-cases-du-piano-roll)**<br>*Combien de <b>demi-tons</b> pour chaque <b>gamme</b> ?*<br>Chaque <b>gamme</b> est donnée en nombre de <b>demi-tons</b> depuis la <b>tonique</b>.
    - **[9.2 Accords](#92-accords)**<br>*Combien de <b>demi-tons</b> pour chaque <b>accord</b> ?*<br>Chaque type d'<b>accord</b> a sa formule, valable depuis n'importe quelle <b>note</b>.
    - **[9.3 Accords d'une tonalité](#93-accords-dune-tonalite)**<br>*Quels sont les <b>accords</b> de ma <b>tonalité</b> ?*<br>Un tableau donne la suite des types d'<b>accords</b>, <b>degré</b> par <b>degré</b>.
    - **[9.4 Progressions à connaître par cœur](#94-progressions-a-connaitre-par-cur)**<br>*Quelles suites d'<b>accords</b> apprendre par cœur ?*<br>Quelques <b>progressions</b> suffisent pour jouer une grande partie du répertoire populaire.
- **[10 — Glossaire français / anglais](#10-glossaire-francais-anglais)**<br>*Que veut dire ce mot, et comment se dit-il en anglais ?*<br>Chaque terme est donné dans les deux langues, avec une définition courte.
- **[11 — Pour aller plus loin (sources citées dans les notes)](#11-pour-aller-plus-loin-sources-citees-dans-les-notes)**<br>*Où approfondir ?*<br>Ce chapitre liste les vidéos et les ressources qui ont servi à écrire le guide.

</div>

---

## NIVEAU 1 — Le son : d'où tout vient

### 1.1 Une note, c'est une vitesse de vibration

Un son est une vibration de l'air. Une corde de guitare qui vibre 440 fois par seconde produit ce qu'on appelle un **La** (A) à **440 Hz**. Plus ça vibre vite, plus c'est aigu.

C'est tout. Une « note » n'est qu'un nom donné à une fréquence.

> Le **La 440 Hz** (*A440*, *concert pitch*) est une convention internationale du XXe siècle pour que tous les instruments s'accordent ensemble. Avant, chaque ville ou orchestre avait son propre La.

### 1.2 L'octave : la même note, en plus aigu

**Le phénomène** : si l'on double la fréquence (440 → 880 Hz), l'oreille entend… *la même note*, en plus aigu. Ce n'est pas une convention, c'est universel : toutes les cultures humaines perçoivent cette équivalence.

Pourquoi ? Une note peut être vue comme une série de petits battements réguliers, un par vibration. Chaque `●` ci-dessous est un battement, et la lecture se fait de gauche à droite (c'est le temps qui passe).

```
Note grave (440 Hz)       ●---------●---------●---------●
Octave aiguë (880 Hz)     ●----●----●----●----●----●----●
                          ↑         ↑         ↑         ↑
                          battements simultanés
```

Pour comparer, voici une **quinte** (rapport 3 : 2, voir 1.3). Les battements ne se retrouvent que **toutes les deux** vibrations de la note grave :

```
Note grave                ●-----●-----●
Quinte (1,5 × plus vite)  ●---●---●---●
                          ↑           ↑
                          battements simultanés (plus rares)
```

Plus les battements se retrouvent souvent, plus les deux notes « s'emboîtent » et plus l'effet est stable. L'octave est le cas le plus simple : elles se retrouvent à chaque vibration.


On appelle cela l'**octave** (*octave*). [▶ Do puis Do aigu](#notes=Do,Do5) C'est la raison pour laquelle les notes « tournent en boucle » : Do, Ré, Mi… Si, puis à nouveau Do.

**Toute la musique se passe à l'intérieur de cet espace entre une note et son double.** La question devient : comment découper cet espace ?

### 1.3 Pourquoi certaines notes « vont ensemble » : les rapports simples

C'est le cœur de tout. Deux notes jouées ensemble sonnent **douces** (consonantes) quand leurs fréquences forment un **rapport simple**, et **rugueuses** (dissonantes) quand le rapport est compliqué.

| Rapport | Ce que ça veut dire | Nom | Exemple de couple de notes | Pourquoi ce nom | Sensation |
|---|---|---|---|---|---|
| **1 : 1** | même fréquence | unisson (*unison*) | Do - Do (même note) [▶](#notes=Do,Do) | « Un seul son » : les deux notes sont identiques. C'est la note de départ, comptée « 1 ». Exemple : une chorale et une guitare qui jouent la même note en même temps. | fusion totale |
| **2 : 1** | l'une vibre 2× plus vite | octave | Do - Do aigu [▶](#notes=Do,Do5) | Du latin *octavus*, « huitième ». De Do à Do aigu, on compte 8 notes : Do Ré Mi Fa Sol La Si Do. | « la même note » |
| **3 : 2** | 3 vibrations contre 2 | quinte (*perfect fifth*) | Do - Sol [▶](#notes=Do,Sol) | « Cinquième ». De Do à Sol, on compte 5 notes : Do Ré Mi Fa **Sol**. « Juste » (*perfect*) car c'est sa version naturelle, la plus consonante. | puissant, solide, vide |
| **4 : 3** | 4 contre 3 | quarte (*perfect fourth*) | Do - Fa [▶](#notes=Do,Fa) | « Quatrième ». De Do à Fa : Do Ré Mi **Fa**, 4 notes. Aussi « juste » pour la même raison. | stable, un peu suspendu |
| **5 : 4** | 5 contre 4 | tierce majeure (*major third*) | Do - Mi [▶](#notes=Do,Mi) | « Troisième » : de Do à Mi, 3 notes (Do Ré **Mi**). « Majeure » = la grande des deux tierces possibles (4 demi-tons). | lumineux, doux |
| **6 : 5** | 6 contre 5 | tierce mineure (*minor third*) | Do - Mi♭ (ou La - Do) [▶](#notes=Do,Mi♭) | Toujours une « tierce » (Do à Mi♭ : 3 notes), mais « mineure » = la petite (3 demi-tons). | doux, plus sombre |
| **16 : 15** | 16 contre 15 | demi-ton (*minor second*) | Mi - Fa (ou Do - Do#) [▶](#notes=Mi,Fa) | « Demi-ton » : la moitié d'un ton (le ton étant le pas Do → Ré). En théorie, c'est une « seconde mineure » : 2 notes (Do Ré♭), version petite. | frottement, tension |
| **45 : 32** | ratio compliqué | triton (*tritone*) | Fa - Si (ou Do - Fa#) [▶](#notes=Fa,Si) | « Trois tons » : de Fa à Si, on enjambe 3 tons entiers (Fa-Sol, Sol-La, La-Si), soit 6 demi-tons. | instable, inquiétant |

**Comment lire ces noms.** Trois idées suffisent pour ne plus les trouver arbitraires :

1. **Le nom compte des notes de la gamme, extrémités comprises.** Do à Sol : Do, Ré, Mi, Fa, Sol = 5, donc « quinte ». C'est pour cela que l'unisson est « 1 » et que la « seconde » est le simple voisin. Ces noms viennent de l'époque où l'on chantait des gammes de 7 notes : on comptait des *pas sur l'échelle*, pas des demi-tons.
2. **Le nom ne dit pas la taille exacte.** « Tierce » désigne deux tailles possibles (3 ou 4 demi-tons) : on précise donc **majeure** (la grande) ou **mineure** (la petite). Quarte, quinte et octave n'existent qu'en une version consonante : on les dit **justes**.
3. **Le chiffre du nom et le chiffre du rapport n'ont rien à voir.** Le « 5 » de quinte compte des notes sur l'échelle ; le « 3 : 2 » mesure la physique des vibrations. La quinte vaut 3 : 2 parce que c'est le 3e harmonique d'une note (voir 1.4) ; elle s'appelle quinte parce que c'est la 5e note de la gamme. Deux systèmes de mesure qui se croisent par hasard historique.

**Pourquoi le simple est-il agréable ?** Deux raisons physiques qui se combinent :

1. **Les battements.** Deux fréquences très proches (440 et 445 Hz) s'additionnent et s'annulent alternativement : on entend une pulsation « wouah-wouah-wouah ». [▶ 440 Hz, 445 Hz, puis les deux](#notes=440Hz,445Hz) Quand ce battement est rapide (20 à 40 fois par seconde), on le perçoit comme une **rugosité**. C'est la sensation physique de la dissonance.
2. **Les harmoniques** (voir ci-dessous). Avec un rapport simple, les harmoniques des deux notes tombent sur les mêmes fréquences : rien ne frotte. Avec un rapport compliqué, elles tombent *presque* au même endroit, et c'est ce « presque » qui crée les battements.

> La dissonance n'est pas « mauvaise ». C'est de l'**énergie**. La musique est un jeu entre tension (dissonance) et détente (consonance). Sans tension, pas d'histoire.

### 1.4 La série harmonique : l'accord caché dans chaque note

Quand une corde vibre, elle ne vibre pas seulement sur toute sa longueur. Elle vibre *aussi* en 2 moitiés, en 3 tiers, en 4 quarts… **simultanément**. Chaque note entendue est en réalité un **empilement de fréquences** : la fondamentale × 1, × 2, × 3, × 4, × 5…

Pourtant, on n'entend qu'**une seule note**. La plus grave de ces fréquences, la **fondamentale**, donne la hauteur perçue. Les autres, plus faibles, ne sont pas entendues comme des notes séparées : elles s'y fondent et en forment la couleur.

Ces fréquences s'appellent les **harmoniques** (*harmonics*, *overtones*). Leur dosage, c'est le **timbre** : ce qui fait qu'un La de piano et un La de violon ne sonnent pas pareil. (C'est exactement ce que manipule un synthé avec ses oscillateurs et ses filtres.)

Voici ce que contient un simple **Do grave** (65 Hz), par exemple une corde de piano :

```
Harmonique   Fréquence    Note entendue          Intervalle par rapport au Do
───────────────────────────────────────────────────────────────────────────────
   ×1   ▇           65 Hz    Do   (maison)         fondamentale
   ×2   ▇▇         131 Hz    Do   (maison)         octave
   ×3   ▇▇▇        196 Hz    Sol  (pilier)         quinte (+ octave)
   ×4   ▇▇▇▇       262 Hz    Do   (maison)         2 octaves
   ×5   ▇▇▇▇▇      327 Hz    Mi   (humeur)         tierce majeure (+ 2 octaves)
   ×6   ▇▇▇▇▇▇     392 Hz    Sol  (pilier)         quinte
   ×7   ▇▇▇▇▇▇▇    458 Hz    Si♭  (un peu bas)     septième mineure
   ×8   ▇▇▇▇▇▇▇▇   523 Hz    Do   (maison)         3 octaves
```

[▶ écouter les 8 harmoniques une par une](#melodie=65.41Hz,130.81Hz,196.22Hz,261.63Hz,327.03Hz,392.44Hz,457.85Hz,523.25Hz)

> Ce tableau décrit une corde idéale. Sur un vrai piano, les harmoniques sont très légèrement décalées (les cordes sont rigides) et leur force varie selon la note et la façon de la frapper. Le principe reste le même.

**Les 6 premières harmoniques donnent les notes Do, Sol, Mi.** C'est l'**accord de Do majeur**. [▶ Do-Mi-Sol](#notes=Do,Mi,Sol) L'accord majeur n'a pas été inventé : il est *dans* chaque son, la nature l'y a mis.

**L'origine des harmoniques.** Dire que « la nature l'y a mis » signifie que ces notes ne résultent pas d'un choix humain : elles découlent de la géométrie. Une corde est attachée à ses deux bouts, qui ne peuvent pas bouger. Elle ne peut donc vibrer que selon des formes qui « tiennent » entre ces deux points fixes : une demi-ondulation sur toute la longueur, ou deux, ou trois, ou quatre… toujours un nombre entier. Chaque forme possible correspond à une fréquence, et ces fréquences sont forcément 1×, 2×, 3×, 4×… la fondamentale. Il n'existe pas de forme à « 2,5 ondulations ». Il en va de même pour l'air dans un tuyau (flûte, trompette, orgue) et pour la voix humaine, produite par des cordes vocales. Presque tous les sons qui portent une hauteur claire suivent cette même suite de multiples.

**Pourquoi l'accord majeur y apparaît.** Les harmoniques 4, 5 et 6 ont des fréquences dans le rapport 4 : 5 : 6, et ce sont les notes Do, Mi, Sol. Jouer l'accord de Do majeur n'ajoute donc pas des notes étrangères au son : cela **renforce trois harmoniques qui existent déjà** dans un Do. C'est pourquoi les trois notes se fondent en un seul son plus riche plutôt que de produire des frottements, et pourquoi l'accord paraît si « évident », si stable, si lumineux.

> **L'intuition des autodidactes** : quand un musicien « sent » qu'une note va bien sur un accord, son oreille reconnaît en fait des harmoniques communes. Il entend la physique sans la nommer.

### 1.5 Pourquoi 12 notes ? (et pourquoi 7 parmi elles)

Les Grecs (l'école de Pythagore) se sont demandé : comment remplir l'octave avec des notes qui sonnent bien ensemble ? Leur idée : utiliser l'intervalle le plus consonant (celui qui sonne doux et stable, sans frottement) après l'octave, la **quinte (×3/2)**, et l'empiler.

En partant de Fa et en montant de quinte en quinte :

```
Fa → Do → Sol → Ré → La → Mi → Si → Fa# → Do# → Sol# → Ré# → La# → (Mi#≈Fa)
 F    C    G     D    A    E    B    F#    C#    G#    D#    A#     (≈F)
 1    2    3     4    5    6    7    8     9     10    11    12
```

Après **12 quintes**, on retombe *presque* exactement sur la note de départ (7 octaves plus haut). Le calcul : (3/2)¹² ≈ 129,7 alors que 2⁷ = 128. L'écart minuscule (environ 1,4 %) s'appelle le **comma pythagoricien** (*Pythagorean comma*).

**Pourquoi « comma pythagoricien » ?** « Comma » vient du grec *komma*, « coupure », « morceau coupé » (du verbe *koptein*, couper). C'est le même mot que la virgule en ponctuation (*comma* en anglais) : une petite coupure, un petit fragment. En musique, il désigne un tout petit intervalle, ici le petit « morceau » en trop qui empêche la chaîne de quintes de se refermer exactement. « Comma Pythagoricien » rappelle que ce décalage apparaît quand on construit toutes les notes à partir de quintes pures, comme le faisait l'école de Pythagore.

> **Précision sur les notes de départ** : ce n'est pas après 7 étapes qu'on retombe sur la note de départ, mais après **12 quintes**. Ce qui se passe à 7 est autre chose, et c'est encore plus intéressant (juste en dessous).

**Les 3 tailles de gamme sortent de la même chaîne de quintes :**

```
   F ── C ── G ── D ── A ── E ── B ── F# ── C# ── G# ── D# ── A#
        └──── 5 quintes ────┘
        = PENTATONIQUE (5 notes)
   └─────────── 7 quintes ──────────┘
   = GAMME MAJEURE / DIATONIQUE (7 notes = les touches blanches)
                                      └──── 5 notes restantes ────┘
                                       = les touches NOIRES (une pentatonique !)
   └─────────────────────── 12 quintes = CHROMATIQUE (toutes les notes) ───────┘
```

- **5 quintes consécutives** → la gamme **pentatonique**, la plus « universelle » (on la trouve en Chine, en Afrique, dans le blues, dans le folk écossais). Exemples : les cinq touches noires du piano, la guitare électrique du blues et du rock (la plupart des solos reposent sur elle), le guzheng (cithare chinoise) ou la flûte japonaise shakuhachi. [▶](#melodie=Do,Ré,Mi,Sol,La,Do5)
- **7 quintes consécutives** → la gamme **diatonique** : Do Ré Mi Fa Sol La Si. C'est la gamme de 7 notes de la musique occidentale. Exemples : les touches blanches du piano, la flûte à bec d'école, l'harmonica diatonique ou le glockenspiel (le petit xylophone d'école). [▶](#melodie=Do,Ré,Mi,Fa,Sol,La,Si,Do5)
- **12** → toutes les notes : la gamme **chromatique**. Exemples : le piano au complet (touches blanches et noires), la guitare (chaque case fait monter d'un demi-ton), l'harmonica chromatique ou le vibraphone. [▶](#melodie=Do,Do#,Ré,Ré#,Mi,Fa,Fa#,Sol,Sol#,La,La#,Si,Do5@0.3)

Pourquoi 7 est-il un bon nombre ? Parce qu'avec 7 notes issues de quintes, on obtient un mélange idéal : assez de notes consonantes entre elles pour la stabilité, et juste **deux demi-tons** (Mi-Fa et Si-Do) pour créer de la tension et de l'orientation. On y revient au niveau 2 : ces deux demi-tons sont le moteur de toute la musique tonale.

### 1.6 Le tempérament égal : le compromis moderne

Problème : si on accorde un piano avec des quintes « pures », ça sonne parfait dans une tonalité et faux dans les autres (à cause du comma).

Solution adoptée progressivement à partir du XVIIIe siècle : le **tempérament égal** (*equal temperament*). On divise l'octave en **12 pas parfaitement égaux** (chaque pas multiplie la fréquence par environ 1,0595). Toutes les quintes sont très légèrement fausses (1,498 au lieu de 1,5), mais **toutes les tonalités sonnent pareil**.

**Conséquence pratique énorme** : sur un clavier, tout est une question de **nombre de touches, noires comprises**. Un motif qui sonne bien à partir de Do sonnera exactement aussi bien à partir de n'importe quelle autre note. C'est pour cela que tout peut s'apprendre en **formules de demi-tons**.

### 1.7 Le clavier : la carte du territoire

```
     C#  D#      F#  G#  A#         ← touches noires (5)
  ┌───█───█───┬───█───█───█───┐
  │ C │ D │ E │ F │ G │ A │ B │     ← touches blanches (7)
  └───┴───┴───┴───┴───┴───┴───┘
    Do  Ré  Mi  Fa  Sol La  Si
```

- Deux touches **voisines** (blanche ou noire, peu importe) = **1 demi-ton** (*half step*, *semitone*). C'est le plus petit pas.
- **2 demi-tons** = **1 ton** (*whole step*, *whole tone*).
- À noter : les deux endroits **sans touche noire** se situent entre **Mi-Fa** et entre **Si-Do**. Ce sont les deux demi-tons naturels de la gamme diatonique.
- **#** (dièse, *sharp*) = un demi-ton plus haut. **♭** (bémol, *flat*) = un demi-ton plus bas. Do# et Ré♭ désignent la même touche : le nom choisi dépend du contexte (voir ci-dessous).

**Dans un piano roll** (la grille d'un DAW, un logiciel de musique, sur laquelle on dessine les notes), chaque ligne horizontale est un demi-ton. Compter des demi-tons = compter des lignes.

#### 1.7.1 Pourquoi deux noms pour la même touche ?

Deux notes qui sonnent pareil mais s'écrivent différemment sont dites **enharmoniques** (*enharmonic*). Sur un clavier accordé en tempérament égal (voir 1.6), Do# et Ré♭ sont strictement la même note : le choix du nom ne change rien au son. Il change ce que le nom **dit** de la note. Le « contexte » désigne la **tonalité** dans laquelle on joue et le **rôle** de la note dans cette tonalité. Trois raisons guident le choix :

1. **Une gamme utilise chaque lettre une seule fois.** Une gamme de 7 notes porte les 7 lettres A à G, chacune exactement une fois, dans l'ordre. En Ré majeur, les notes sont Ré, Mi, **Fa#**, Sol, La, Si, **Do#**. Écrire Sol♭ à la place de Fa# donnerait Ré, Mi, Sol♭, Sol… : la lettre Sol apparaîtrait deux fois et Fa aucune, ce qui rend la gamme illisible. De même, en La♭ majeur (La♭, Si♭, Do, **Ré♭**, Mi♭, Fa, Sol), on écrit Ré♭ et non Do#, car la lettre Do est déjà utilisée par le Do naturel, 3e note de cette gamme.
2. **Un accord s'empile en tierces, donc une lettre sur deux.** L'accord de La majeur est La - **Do#** - Mi (lettres A, C, E). L'accord de Si♭ mineur est Si♭ - **Ré♭** - Fa (lettres B, D, F). La même touche noire s'écrit Do# dans le premier et Ré♭ dans le second, parce que le nom suit la place de la note dans l'accord.
3. **Le nom indique la direction.** Par convention, une montée chromatique s'écrit avec des dièses (Do, Do#, Ré) et une descente avec des bémols (Ré, Ré♭, Do). Le nom de la note laisse deviner où la mélodie va.

L'intérêt, au fond, est celui d'une **orthographe** : deux mots qui se prononcent pareil (« saut » et « sceau ») s'écrivent différemment pour montrer leur sens. Ici, le nom d'une note montre sa fonction dans la tonalité, ce qui rend les partitions et les noms d'accords lisibles d'un coup d'œil. La différence n'a pas d'effet audible : la règle pratique est de suivre la tonalité (en Ré majeur, on parle de Fa# ; en La♭ majeur, de Ré♭).

#### 1.7.2 Les noms des notes : deux systèmes

| Latin (France, Italie…) | Do | Ré | Mi | Fa | Sol | La | Si |
|---|---|---|---|---|---|---|---|
| **Anglo-saxon** (DAW, partitions pop, synthés) | **C** | **D** | **E** | **F** | **G** | **A** | **B** |

> **L'histoire en deux lignes.** Les lettres viennent de l'Antiquité et du Moyen Âge (A = la note la plus grave du système d'alors, d'où le décalage A = La). Les syllabes viennent d'un moine, **Guido d'Arezzo** (vers l'an 1000), qui utilisa l'*Hymne à saint Jean-Baptiste* (« *Ut queant laxis…* ») : chaque vers commence une note plus haut. *Ut* est devenu *Do* plus tard (plus facile à chanter), et *Si* vient des initiales de *Sancte Iohannes*. Les Allemands, eux, utilisent H pour Si.

### 1.8 Ce qu'il faut retenir du niveau 1

- Une note = une fréquence. L'octave = fréquence × 2 = « même note ».
- Rapports simples = consonance (doux) ; rapports complexes = dissonance (tension). La dissonance est de l'énergie, pas une erreur.
- L'accord majeur est contenu dans chaque son (série harmonique).
- 5, 7 et 12 notes sortent toutes de la même chaîne de quintes.
- Sur un clavier moderne, tout se compte en demi-tons : les formules sont transposables partout.

---

## NIVEAU 2 — La gravité : tonalité et gamme

### 2.1 L'idée centrale : une note devient la « maison »

Dans une petite mélodie interrompue au milieu, on ressent un manque, une envie de « terminer ». Le cerveau a choisi tout seul une note de référence vers laquelle tout semble retomber. C'est comme la **gravité** : certaines notes sont au sol, d'autres sont en l'air et veulent redescendre.

Cette note-maison s'appelle la **tonique** (*tonic*, *root*, *home*). Le système de gravité autour d'elle s'appelle la **tonalité** (*key*). « Ce morceau est en La majeur » signifie : la maison est La, et on utilise la gamme majeure de La.

Le même groupe de 7 notes peut avoir des maisons différentes (on le verra avec le mineur et les modes). **La tonalité, ce n'est pas un ensemble de notes, c'est une hiérarchie.**

### 2.2 La gamme majeure : la forme

Pour jouer une **gamme majeure** (*major scale*), on part de la maison et on monte de note en note jusqu'à la retrouver une octave plus haut. Entre chaque note et la suivante, il y a un écart, petit ou grand. La suite de ces 7 écarts est toujours la même, quelle que soit la note de départ : c'est elle qui fait qu'une gamme est majeure.

Ces écarts se notent avec deux symboles (voir 1.7) :

- **T** = un **ton** = 2 demi-tons : on avance de deux touches en comptant les noires, donc on en saute une. Exemples : Do → (Do#) → Ré, ou Mi → (Fa) → Fa#. En anglais **W**, pour *whole step*.
- **½** = un **demi-ton** : on va à la touche immédiatement voisine, noire ou blanche, sans en sauter. Exemples : Do → Do#, ou Mi → Fa. En anglais **H**, pour *half step*.

Voici la suite des 7 écarts de la gamme majeure, dans l'ordre :

```
  Ton   Ton   ½   Ton   Ton   Ton   ½
   T     T    ½    T     T     T    ½        (en anglais : W W H W W W H)
   2  +  2  + 1 +  2  +  2  +  2  + 1  = 12 demi-tons (une octave)
```

**En Do majeur**, c'est simplement toutes les touches blanches [▶](#melodie=Do,Ré,Mi,Fa,Sol,La,Si,Do5) :

```
     C#  D#      F#  G#  A#
  ┌───█───█───┬───█───█───█───┬───
  │ C │ D │ E │ F │ G │ A │ B │ C
  └───┴───┴───┴───┴───┴───┴───┴───
      T   T   ½   T   T   T   ½
    1   2   3   4   5   6   7   1
```

| Degré | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 1 |
|---|---|---|---|---|---|---|---|---|
| Rôle | maison | flottante | humeur | aimantée | pilier | flottante | aimantée | maison |
| Do majeur | Do (C) | Ré (D) | Mi (E) | Fa (F) | Sol (G) | La (A) | Si (B) | Do (C) |
| La majeur | La (A) | Si (B) | Do# (C#) | Ré (D) | Mi (E) | Fa# (F#) | Sol# (G#) | La (A) |
| Demi-tons depuis la tonique | 0 | 2 | 4 | 5 | 7 | 9 | 11 | 12 |

La gamme majeure depuis n'importe quelle note = **0, 2, 4, 5, 7, 9, 11** demi-tons au-dessus de la tonique. C'est la formule la plus utile de ce guide.

**Exemple en La majeur** : en partant de La et en appliquant T T ½ T T T ½, on obtient La, Si, Do#, Ré, Mi, Fa#, Sol#, La. [▶](#melodie=La3,Si,Do#,Ré,Mi,Fa#,Sol#,La) Trois touches noires apparaissent parce que la *forme* doit être respectée.

#### 2.2.1 D'où vient cette suite d'écarts ?

La gamme de **Do majeur** se compose des sept notes naturelles (sans dièse ni bémol) : **Do, Ré, Mi, Fa, Sol, La, Si**, puis Do à l'octave. Sur un clavier, ce sont les touches blanches. [▶](#melodie=Do,Ré,Mi,Fa,Sol,La,Si,Do5)

Il suffit de regarder ce qu'il y a entre elles :

```
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│     │█████│     │█████│     │     │█████│     │█████│     │█████│     │     │
│  Do │ Do# │  Ré │ Ré# │  Mi │  Fa │ Fa# │ Sol │ Sol#│  La │ La# │  Si │  Do │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
   └─── T ─────┴──── T ────┴─ ½ ─┴──── T ────┴──── T ────┴──── T ────┴─ ½ ─┘
```

- Une touche noire entre deux blanches : l'écart est d'un **ton** (T).
- Pas de touche noire (Mi-Fa et Si-Do) : l'écart est d'un **demi-ton** (½).

De gauche à droite, on lit T T ½ T T T ½. Pour obtenir une gamme majeure depuis une autre note, on reproduit ces mêmes écarts.

> **Et si on part d'une autre touche blanche ?** Les notes sont les mêmes, mais la « maison » change, et la couleur aussi : en partant de La, on obtient la gamme mineure (voir niveau 4).

#### 2.2.2 Construire une gamme : l'algorithme

Reproduire les écarts donne les bonnes touches, mais n'explique pas pourquoi ces sept notes-là vont ensemble. La réponse est dans la chaîne de quintes (section 1.5) : **la gamme majeure, la mineure naturelle et les autres modes sont faits de 7 notes qui se suivent dans cette chaîne**. On peut donc les construire comme on suit une recette.

**Données de départ** : la maison (la tonique) et le **mode**, c'est-à-dire la couleur voulue (majeur, mineur…). Le mode donne **p**, la position de la maison dans la chaîne de 7 notes :

| Mode | p |
|---|---|
| Lydien | 1 |
| **Majeur** (ionien) | **2** |
| Mixolydien | 3 |
| Dorien | 4 |
| **Mineur naturel** (éolien) | **5** |
| Phrygien | 6 |
| Locrien | 7 |

Seuls le majeur et le mineur servent ici ; les autres modes sont présentés au niveau 4 (section 4.2).

**L'algorithme :**

1. **Choisir** la maison et le mode, et lire p dans le tableau.
2. **Descendre de (p − 1) quintes** à partir de la maison. La note atteinte est le début de la chaîne. Descendre d'une quinte, c'est aller 7 demi-tons plus bas. Exemple : une quinte sous La, il y a Ré (et La est bien la quinte de Ré).
3. **Monter de 6 quintes** à partir de ce début, pour obtenir la chaîne de 7 notes.
4. **Ranger** les 7 notes dans une seule octave, de la plus grave à la plus aiguë, en commençant par la maison.
5. **Vérifier** : chaque lettre de A à G apparaît une seule fois (section 1.7.1), et les écarts suivent la formule du mode.

**Deux exemples, étape par étape :**

| Étape | Do majeur | La mineur naturel |
|---|---|---|
| 1. Choisir | maison = Do, **p = 2** | maison = La, **p = 5** |
| 2. Descendre de (p − 1) quintes | 1 quinte : Do → **Fa** | 4 quintes : La → Ré → Sol → Do → **Fa** |
| 3. Monter de 6 quintes | Fa, **Do**, Sol, Ré, La, Mi, Si | Fa, Do, Sol, Ré, **La**, Mi, Si |
| 4. Ranger depuis la maison | **Do**, Ré, Mi, Fa, Sol, La, Si [▶](#melodie=Do,Ré,Mi,Fa,Sol,La,Si,Do5) | **La**, Si, Do, Ré, Mi, Fa, Sol [▶](#melodie=La3,Si,Do,Ré,Mi,Fa,Sol,La) |
| 5. Vérifier les lettres | C D E F G A B : 7 lettres différentes | A B C D E F G : 7 lettres différentes |
| 5. Vérifier les écarts | T T ½ T T T ½ | T ½ T T ½ T T |

(Le dernier écart est celui qui ramène à la maison, une octave plus haut.)

**Ce que montrent ces exemples** : les deux gammes sortent de la **même chaîne**. Seule change la place de la maison :

```
   Position p :   1     2     3      4     5     6     7
   Chaîne     :   Fa ── Do ── Sol ── Ré ── La ── Mi ── Si
                        ↑                  ↑
                     maison             maison
                  de Do majeur       de La mineur
```

Mêmes notes, autre maison, donc autre couleur : c'est l'idée de la section 2.1, reprise au niveau 4.

**À essayer : La majeur.** La maison est La et p = 2. On descend d'une quinte (La → Ré), puis on monte de 6 : Ré, La, Mi, Si, Fa#, Do#, Sol#. Une fois rangées depuis La : La, Si, Do#, Ré, Mi, Fa#, Sol#. [▶](#melodie=La3,Si,Do#,Ré,Mi,Fa#,Sol#,La) Les trois dièses apparaissent tout seuls, et on retrouve la gamme de la section 2.2.

### 2.3 Le rôle de chaque note : pourquoi certaines « tirent »

Voici le vrai secret. Dans la gamme majeure, il y a **deux demi-tons** : entre 3-4 et entre 7-1. Une note à **un demi-ton** d'une note stable est comme un aimant à 1 mm d'une plaque de métal : elle est *attirée*.

Cela sert surtout à **choisir sur quelle note s'arrêter** quand on compose une mélodie. En Do majeur, sur un clavier :

- **S'arrêter sur Do, Mi ou Sol** : la phrase sonne terminée.
- **S'arrêter sur Ré, Fa, La ou Si** : la phrase sonne inachevée, on attend la suite.

Et les flèches indiquent **quelle note jouer ensuite** pour donner cette impression de fin :

```
   7 (Si, aimantée)   ──½──▶ 1 (Do, maison)    « la sensible » : l'envie la plus forte de toute la musique
   4 (Fa, aimantée)   ──½──▶ 3 (Mi, humeur)    descend se poser sur la tierce
   2 (Ré, flottante)  ──T──▶ 1 (Do) ou 3 (Mi) flotte, se pose facilement
   6 (La, flottante)  ──T──▶ 5 (Sol, pilier)   flotte, retombe sur le pilier
```

Écouter : [▶ Si → Do](#melodie=Si3,Do4) [▶ Fa → Mi](#melodie=Fa4,Mi4) [▶ Ré → Do](#melodie=Ré4,Do4) [▶ La → Sol](#melodie=La4,Sol4)

Le 7e degré s'appelle la **sensible** (*leading tone*) parce qu'il « sent » la tonique et y mène.

**À essayer** : jouer Do Ré Mi Fa Sol La Si… et **s'arrêter sur Si**. L'attente est insupportable : l'oreille *exige* le Do. [▶ arrêt sur Si](#melodie=Do,Ré,Mi,Fa,Sol,La,Si) C'est la gravité tonale qui se fait sentir. Jouer ensuite Do Mi Sol Do : repos total. [▶ Do Mi Sol Do](#melodie=Do4,Mi4,Sol4,Do5)

**Les deux aimantées ensemble (Fa et Si)** forment le **triton** (*tritone*), l'intervalle le plus instable : 6 demi-tons, exactement la moitié de l'octave. Quand ils résolvent ensemble (Si→Do et Fa→Mi), c'est le « clic » de fin le plus fort de la musique tonale. [▶ Fa+Si → Mi+Do](#accords=Fa4+Si4,Mi4+Do5) On le retrouve dans l'accord de dominante (niveau 3.5).

### 2.4 Les intervalles comme émotions

Un **intervalle** (*interval*) est la distance entre deux notes. Chaque distance a une « saveur » liée à son rapport de fréquences. Voici les 12, avec un repère auditif (les premières notes d'airs connus) :

Le clavier déplié ci-dessous montre chaque touche dans l'ordre, noires (█) comprises. Une case = 1 demi-ton. Entre **Mi et Fa** et entre **Si et Do**, il n'y a pas de touche noire : ces notes sont collées.

```
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│     │█████│     │█████│     │     │█████│     │█████│     │█████│     │     │
│  Do │ Do# │  Ré │ Ré# │  Mi │  Fa │ Fa# │ Sol │ Sol#│  La │ La# │  Si │  Do │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
   0     1     2     3     4     5     6     7     8     9     10    11    12    ← demi-tons depuis Do
```

Dans la colonne « Les demi-tons, depuis Do », chaque → = 1 demi-ton ; les notes <mark>surlignées</mark> sont les notes de la gamme, comptées pour le nom ; les deux notes **en gras** sont celles qu'on joue.

<div class="tableau-intervalles" markdown>

| ½ tons | Nom | Nom complet FR (*EN*) | Les demi-tons, depuis Do | Rapport (voir 1.3) | Saveur | Repère (montant) : les notes du saut |
|---|---|---|---|---|---|---|
| 0 | unisson | unisson (*unison*) | 0 ½ ton : **<mark>Do</mark>** et **<mark>Do</mark>** | 1 : 1 | fusion | *Jingle Bells* : Jin(**Mi**) gle(**Mi**) [▶](#notes=Mi,Mi) |
| 1 | seconde | seconde **mineure** (*minor 2nd*) | 1 ½ ton : **<mark>Do</mark>** → **<mark>Ré♭</mark>** | 16 : 15 | frottement, angoisse | *Les Dents de la mer* : ta(**Mi**) DAM(**Fa**) [▶](#notes=Mi,Fa) |
| 2 | seconde | seconde **majeure** (*major 2nd*) | 2 ½ tons : **<mark>Do</mark>** → Do# → **<mark>Ré</mark>** | 9 : 8 | pas neutre, mouvement | *Frère Jacques* : Frè(**Do**) re(**Ré**) [▶](#notes=Do,Ré) |
| 3 | tierce | tierce **mineure** (*minor 3rd*) | 3 ½ tons : **<mark>Do</mark>** → Do# → <mark>Ré</mark> → **<mark>Mi♭</mark>** | 6 : 5 | mélancolie douce | *Smoke on the Water* (riff) : dun(**Sol**) dun(**Si♭**) [▶](#notes=Sol,Si♭) |
| 4 | tierce | tierce **majeure** (*major 3rd*) | 4 ½ tons : **<mark>Do</mark>** → Do# → <mark>Ré</mark> → Ré# → **<mark>Mi</mark>** | 5 : 4 | lumière, joie | *When the Saints Go Marching In* : Oh(**Do**) when(**Mi**) [▶](#notes=Do,Mi) |
| 5 | quarte | quarte **juste** (*perfect 4th*) | 5 ½ tons : **<mark>Do</mark>** → Do# → <mark>Ré</mark> → Ré# → <mark>Mi</mark> → **<mark>Fa</mark>** | 4 : 3 | solennel, suspendu | *La Marseillaise* : en(**Sol**) fants(**Do** aigu) [▶](#notes=Sol,Do) |
| 6 | quarte | quarte **augmentée**, ou triton (*augmented 4th*, *tritone*) | 6 ½ tons : **<mark>Do</mark>** → Do# → <mark>Ré</mark> → Ré# → <mark>Mi</mark> → Fa → **<mark>Fa#</mark>** | 45 : 32 | inquiétant, instable | *Maria* (*West Side Story*) : Ma(**Do**) ri(**Fa#**) a(Sol) [▶](#notes=Do,Fa#) |
| 7 | quinte | quinte **juste** (*perfect 5th*) | 7 ½ tons : **<mark>Do</mark>** → Do# → <mark>Ré</mark> → Ré# → <mark>Mi</mark> → <mark>Fa</mark> → Fa# → **<mark>Sol</mark>** | 3 : 2 | puissant, vide, héroïque | *Star Wars* (thème) : TAAA(**Do**) TAAA(**Sol**) [▶](#notes=Do,Sol) |
| 8 | sixte | sixte **mineure** (*minor 6th*) | 8 ½ tons : **<mark>Do</mark>** → Do# → <mark>Ré</mark> → Ré# → <mark>Mi</mark> → <mark>Fa</mark> → Fa# → <mark>Sol</mark> → **<mark>La♭</mark>** | 8 : 5 | nostalgique, dramatique | *The Entertainer* (le saut) : Ré Ré# **Mi** → **Do** aigu [▶](#notes=Mi,Do) |
| 9 | sixte | sixte **majeure** (*major 6th*) | 9 ½ tons : **<mark>Do</mark>** → Do# → <mark>Ré</mark> → Ré# → <mark>Mi</mark> → <mark>Fa</mark> → Fa# → <mark>Sol</mark> → Sol# → **<mark>La</mark>** | 5 : 3 | tendre, ouvert | *My Bonnie* : My(**Sol**) Bon(**Mi**) [▶](#notes=Sol,Mi) |
| 10 | septième | septième **mineure** (*minor 7th*) | 10 ½ tons : **<mark>Do</mark>** → Do# → <mark>Ré</mark> → Ré# → <mark>Mi</mark> → <mark>Fa</mark> → Fa# → <mark>Sol</mark> → Sol# → <mark>La</mark> → **<mark>Si♭</mark>** | 16 : 9 | bluesy, en attente | *Star Trek* (série originale) : **Do** → **Si♭** [▶](#notes=Do,Si♭) |
| 11 | septième | septième **majeure** (*major 7th*) | 11 ½ tons : **<mark>Do</mark>** → Do# → <mark>Ré</mark> → Ré# → <mark>Mi</mark> → <mark>Fa</mark> → Fa# → <mark>Sol</mark> → Sol# → <mark>La</mark> → La# → **<mark>Si</mark>** | 15 : 8 | rêveur, presque arrivé | *Take On Me* (refrain) : **Do** → **Si** [▶](#notes=Do,Si) |
| 12 | octave | octave (*octave*) | 12 ½ tons : **<mark>Do</mark>** → Do# → <mark>Ré</mark> → Ré# → <mark>Mi</mark> → <mark>Fa</mark> → Fa# → <mark>Sol</mark> → Sol# → <mark>La</mark> → La# → <mark>Si</mark> → **<mark>Do</mark>** | 2 : 1 | même note | *Over the Rainbow* : Some(**Do**) where(**Do** aigu) [▶](#notes=Do,Do5) |

</div>

**Lire le nom.** Compter les notes surlignées donne la colonne « Nom » : 3 notes surlignées (Do, Ré, Mi) = tierce, 4 = quarte. La note d'arrivée compte toujours, même si c'est une touche noire : Mi♭ prend la place de Mi, et Fa# celle de Fa (le Fa n'est donc pas surligné). Le nombre de demi-tons donne ensuite le mot en gras de la colonne « Nom complet » : pour un même nom, la petite version est **mineure** et la grande **majeure** (tierce mineure = 3 demi-tons, tierce majeure = 4). La quarte, la quinte et l'octave n'ont qu'une version standard, dite **juste** ; un demi-ton de plus la rend **augmentée** (la quarte augmentée, ou triton, fait 6 demi-tons).

**Colonne « Repère ».** Le saut se fait entre les deux notes en gras. Ces airs ne partent pas tous de Do (certains sont transposés pour faciliter la lecture), mais peu importe : seul compte le nombre de demi-tons entre les deux notes.

**Colonne « Rapport ».** Plus les deux nombres sont petits, plus les vibrations des deux notes se rejoignent souvent, et plus le mélange sonne lisse (section 1.3). Avec la quinte (3 : 2), elles se rejoignent toutes les 2 vibrations de la note grave ; avec le triton (45 : 32), seulement toutes les 32. Ce sont les rapports « purs », idéaux : un clavier moderne, accordé en tempérament égal (section 1.6), joue des intervalles très proches de ces valeurs, mais pas exactement égaux (une quinte y vaut 1,498 au lieu de 1,5).

<div class="schema-quinte" style="max-width:800px;margin:1em auto;">
<svg viewBox="0 0 800 205" width="100%" role="img" aria-label="Courbes superposées d'une quinte : 2 vibrations du Do pour 3 vibrations du Sol, qui repartent ensemble à chaque cycle" style="font-family:sans-serif">
<line x1="60" y1="105" x2="740" y2="105" stroke="currentColor" stroke-opacity="0.2"/>
<line x1="60.0" y1="35" x2="60.0" y2="175" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="4 4"/>
<text x="56.0" y="195" text-anchor="start" font-size="13" fill="currentColor">↑ rencontre</text>
<line x1="400.0" y1="35" x2="400.0" y2="175" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="4 4"/>
<text x="400.0" y="195" text-anchor="middle" font-size="13" fill="currentColor">↑ rencontre</text>
<line x1="740.0" y1="35" x2="740.0" y2="175" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="4 4"/>
<text x="740.0" y="195" text-anchor="end" font-size="13" fill="currentColor">rencontre ↑</text>
<polyline points="60.0,105.0 60.9,103.3 61.7,101.5 62.5,99.8 63.4,98.1 64.2,96.4 65.1,94.7 66.0,93.0 66.8,91.3 67.7,89.7 68.5,88.0 69.3,86.4 70.2,84.8 71.0,83.2 71.9,81.6 72.8,80.0 73.6,78.5 74.5,77.0 75.3,75.5 76.2,74.1 77.0,72.7 77.8,71.3 78.7,69.9 79.5,68.6 80.4,67.3 81.2,66.1 82.1,64.9 83.0,63.7 83.8,62.6 84.7,61.5 85.5,60.5 86.3,59.5 87.2,58.6 88.0,57.7 88.9,56.8 89.8,56.0 90.6,55.2 91.5,54.5 92.3,53.9 93.2,53.3 94.0,52.7 94.8,52.2 95.7,51.7 96.5,51.3 97.4,51.0 98.2,50.7 99.1,50.4 100.0,50.2 100.8,50.1 101.7,50.0 102.5,50.0 103.3,50.0 104.2,50.1 105.0,50.2 105.9,50.4 106.8,50.7 107.6,51.0 108.5,51.3 109.3,51.7 110.2,52.2 111.0,52.7 111.8,53.3 112.7,53.9 113.5,54.5 114.4,55.2 115.2,56.0 116.1,56.8 117.0,57.7 117.8,58.6 118.7,59.5 119.5,60.5 120.3,61.5 121.2,62.6 122.0,63.7 122.9,64.9 123.8,66.1 124.6,67.3 125.5,68.6 126.3,69.9 127.2,71.3 128.0,72.7 128.8,74.1 129.7,75.5 130.6,77.0 131.4,78.5 132.2,80.0 133.1,81.6 133.9,83.2 134.8,84.8 135.7,86.4 136.5,88.0 137.3,89.7 138.2,91.3 139.1,93.0 139.9,94.7 140.8,96.4 141.6,98.1 142.4,99.8 143.3,101.5 144.2,103.3 145.0,105.0 145.8,106.7 146.7,108.5 147.6,110.2 148.4,111.9 149.2,113.6 150.1,115.3 150.9,117.0 151.8,118.7 152.7,120.3 153.5,122.0 154.3,123.6 155.2,125.2 156.1,126.8 156.9,128.4 157.8,130.0 158.6,131.5 159.4,133.0 160.3,134.5 161.2,135.9 162.0,137.3 162.8,138.7 163.7,140.1 164.6,141.4 165.4,142.7 166.2,143.9 167.1,145.1 167.9,146.3 168.8,147.4 169.7,148.5 170.5,149.5 171.3,150.5 172.2,151.4 173.1,152.3 173.9,153.2 174.8,154.0 175.6,154.8 176.4,155.5 177.3,156.1 178.2,156.7 179.0,157.3 179.8,157.8 180.7,158.3 181.6,158.7 182.4,159.0 183.2,159.3 184.1,159.6 184.9,159.8 185.8,159.9 186.7,160.0 187.5,160.0 188.3,160.0 189.2,159.9 190.1,159.8 190.9,159.6 191.8,159.3 192.6,159.0 193.4,158.7 194.3,158.3 195.2,157.8 196.0,157.3 196.8,156.7 197.7,156.1 198.6,155.5 199.4,154.8 200.2,154.0 201.1,153.2 201.9,152.3 202.8,151.4 203.7,150.5 204.5,149.5 205.3,148.5 206.2,147.4 207.1,146.3 207.9,145.1 208.8,143.9 209.6,142.7 210.4,141.4 211.3,140.1 212.2,138.7 213.0,137.3 213.8,135.9 214.7,134.5 215.6,133.0 216.4,131.5 217.2,130.0 218.1,128.4 218.9,126.8 219.8,125.2 220.7,123.6 221.5,122.0 222.3,120.3 223.2,118.7 224.1,117.0 224.9,115.3 225.8,113.6 226.6,111.9 227.4,110.2 228.3,108.5 229.2,106.7 230.0,105.0 230.8,103.3 231.7,101.5 232.6,99.8 233.4,98.1 234.2,96.4 235.1,94.7 235.9,93.0 236.8,91.3 237.7,89.7 238.5,88.0 239.3,86.4 240.2,84.8 241.1,83.2 241.9,81.6 242.8,80.0 243.6,78.5 244.4,77.0 245.3,75.5 246.2,74.1 247.0,72.7 247.8,71.3 248.7,69.9 249.6,68.6 250.4,67.3 251.2,66.1 252.1,64.9 252.9,63.7 253.8,62.6 254.7,61.5 255.5,60.5 256.4,59.5 257.2,58.6 258.1,57.7 258.9,56.8 259.8,56.0 260.6,55.2 261.4,54.5 262.3,53.9 263.1,53.3 264.0,52.7 264.9,52.2 265.7,51.7 266.6,51.3 267.4,51.0 268.2,50.7 269.1,50.4 269.9,50.2 270.8,50.1 271.6,50.0 272.5,50.0 273.4,50.0 274.2,50.1 275.1,50.2 275.9,50.4 276.8,50.7 277.6,51.0 278.4,51.3 279.3,51.7 280.1,52.2 281.0,52.7 281.9,53.3 282.7,53.9 283.6,54.5 284.4,55.2 285.2,56.0 286.1,56.8 286.9,57.7 287.8,58.6 288.6,59.5 289.5,60.5 290.4,61.5 291.2,62.6 292.1,63.7 292.9,64.9 293.8,66.1 294.6,67.3 295.4,68.6 296.3,69.9 297.1,71.3 298.0,72.7 298.9,74.1 299.7,75.5 300.6,77.0 301.4,78.5 302.2,80.0 303.1,81.6 303.9,83.2 304.8,84.8 305.6,86.4 306.5,88.0 307.4,89.7 308.2,91.3 309.1,93.0 309.9,94.7 310.8,96.4 311.6,98.1 312.4,99.8 313.3,101.5 314.1,103.3 315.0,105.0 315.9,106.7 316.7,108.5 317.6,110.2 318.4,111.9 319.2,113.6 320.1,115.3 320.9,117.0 321.8,118.7 322.6,120.3 323.5,122.0 324.4,123.6 325.2,125.2 326.1,126.8 326.9,128.4 327.8,130.0 328.6,131.5 329.4,133.0 330.3,134.5 331.1,135.9 332.0,137.3 332.9,138.7 333.7,140.1 334.6,141.4 335.4,142.7 336.2,143.9 337.1,145.1 337.9,146.3 338.8,147.4 339.6,148.5 340.5,149.5 341.4,150.5 342.2,151.4 343.1,152.3 343.9,153.2 344.8,154.0 345.6,154.8 346.4,155.5 347.3,156.1 348.1,156.7 349.0,157.3 349.9,157.8 350.7,158.3 351.6,158.7 352.4,159.0 353.2,159.3 354.1,159.6 354.9,159.8 355.8,159.9 356.6,160.0 357.5,160.0 358.4,160.0 359.2,159.9 360.1,159.8 360.9,159.6 361.8,159.3 362.6,159.0 363.4,158.7 364.3,158.3 365.1,157.8 366.0,157.3 366.9,156.7 367.7,156.1 368.6,155.5 369.4,154.8 370.2,154.0 371.1,153.2 371.9,152.3 372.8,151.4 373.6,150.5 374.5,149.5 375.4,148.5 376.2,147.4 377.1,146.3 377.9,145.1 378.8,143.9 379.6,142.7 380.4,141.4 381.3,140.1 382.1,138.7 383.0,137.3 383.9,135.9 384.7,134.5 385.6,133.0 386.4,131.5 387.2,130.0 388.1,128.4 388.9,126.8 389.8,125.2 390.6,123.6 391.5,122.0 392.4,120.3 393.2,118.7 394.1,117.0 394.9,115.3 395.8,113.6 396.6,111.9 397.4,110.2 398.3,108.5 399.1,106.7 400.0,105.0 400.9,103.3 401.7,101.5 402.6,99.8 403.4,98.1 404.2,96.4 405.1,94.7 405.9,93.0 406.8,91.3 407.6,89.7 408.5,88.0 409.4,86.4 410.2,84.8 411.1,83.2 411.9,81.6 412.8,80.0 413.6,78.5 414.4,77.0 415.3,75.5 416.1,74.1 417.0,72.7 417.9,71.3 418.7,69.9 419.6,68.6 420.4,67.3 421.2,66.1 422.1,64.9 422.9,63.7 423.8,62.6 424.6,61.5 425.5,60.5 426.4,59.5 427.2,58.6 428.1,57.7 428.9,56.8 429.8,56.0 430.6,55.2 431.4,54.5 432.3,53.9 433.1,53.3 434.0,52.7 434.9,52.2 435.7,51.7 436.6,51.3 437.4,51.0 438.2,50.7 439.1,50.4 439.9,50.2 440.8,50.1 441.6,50.0 442.5,50.0 443.4,50.0 444.2,50.1 445.1,50.2 445.9,50.4 446.8,50.7 447.6,51.0 448.4,51.3 449.3,51.7 450.1,52.2 451.0,52.7 451.9,53.3 452.7,53.9 453.6,54.5 454.4,55.2 455.2,56.0 456.1,56.8 456.9,57.7 457.8,58.6 458.6,59.5 459.5,60.5 460.4,61.5 461.2,62.6 462.1,63.7 462.9,64.9 463.8,66.1 464.6,67.3 465.4,68.6 466.3,69.9 467.1,71.3 468.0,72.7 468.9,74.1 469.7,75.5 470.6,77.0 471.4,78.5 472.2,80.0 473.1,81.6 473.9,83.2 474.8,84.8 475.6,86.4 476.5,88.0 477.4,89.7 478.2,91.3 479.1,93.0 479.9,94.7 480.8,96.4 481.6,98.1 482.4,99.8 483.3,101.5 484.1,103.3 485.0,105.0 485.9,106.7 486.7,108.5 487.6,110.2 488.4,111.9 489.2,113.6 490.1,115.3 490.9,117.0 491.8,118.7 492.6,120.3 493.5,122.0 494.4,123.6 495.2,125.2 496.1,126.8 496.9,128.4 497.8,130.0 498.6,131.5 499.4,133.0 500.3,134.5 501.1,135.9 502.0,137.3 502.9,138.7 503.7,140.1 504.6,141.4 505.4,142.7 506.2,143.9 507.1,145.1 507.9,146.3 508.8,147.4 509.6,148.5 510.5,149.5 511.4,150.5 512.2,151.4 513.0,152.3 513.9,153.2 514.8,154.0 515.6,154.8 516.5,155.5 517.3,156.1 518.1,156.7 519.0,157.3 519.9,157.8 520.7,158.3 521.5,158.7 522.4,159.0 523.2,159.3 524.1,159.6 525.0,159.8 525.8,159.9 526.6,160.0 527.5,160.0 528.4,160.0 529.2,159.9 530.0,159.8 530.9,159.6 531.8,159.3 532.6,159.0 533.5,158.7 534.3,158.3 535.1,157.8 536.0,157.3 536.9,156.7 537.7,156.1 538.5,155.5 539.4,154.8 540.2,154.0 541.1,153.2 542.0,152.3 542.8,151.4 543.6,150.5 544.5,149.5 545.4,148.5 546.2,147.4 547.0,146.3 547.9,145.1 548.8,143.9 549.6,142.7 550.5,141.4 551.3,140.1 552.1,138.7 553.0,137.3 553.9,135.9 554.7,134.5 555.5,133.0 556.4,131.5 557.2,130.0 558.1,128.4 559.0,126.8 559.8,125.2 560.6,123.6 561.5,122.0 562.4,120.3 563.2,118.7 564.0,117.0 564.9,115.3 565.8,113.6 566.6,111.9 567.5,110.2 568.3,108.5 569.1,106.7 570.0,105.0 570.9,103.3 571.7,101.5 572.5,99.8 573.4,98.1 574.2,96.4 575.1,94.7 576.0,93.0 576.8,91.3 577.6,89.7 578.5,88.0 579.4,86.4 580.2,84.8 581.0,83.2 581.9,81.6 582.8,80.0 583.6,78.5 584.5,77.0 585.3,75.5 586.1,74.1 587.0,72.7 587.9,71.3 588.7,69.9 589.5,68.6 590.4,67.3 591.2,66.1 592.1,64.9 593.0,63.7 593.8,62.6 594.6,61.5 595.5,60.5 596.4,59.5 597.2,58.6 598.0,57.7 598.9,56.8 599.8,56.0 600.6,55.2 601.5,54.5 602.3,53.9 603.1,53.3 604.0,52.7 604.9,52.2 605.7,51.7 606.5,51.3 607.4,51.0 608.2,50.7 609.1,50.4 610.0,50.2 610.8,50.1 611.6,50.0 612.5,50.0 613.4,50.0 614.2,50.1 615.0,50.2 615.9,50.4 616.8,50.7 617.6,51.0 618.5,51.3 619.3,51.7 620.1,52.2 621.0,52.7 621.9,53.3 622.7,53.9 623.5,54.5 624.4,55.2 625.2,56.0 626.1,56.8 627.0,57.7 627.8,58.6 628.6,59.5 629.5,60.5 630.4,61.5 631.2,62.6 632.0,63.7 632.9,64.9 633.8,66.1 634.6,67.3 635.5,68.6 636.3,69.9 637.1,71.3 638.0,72.7 638.9,74.1 639.7,75.5 640.5,77.0 641.4,78.5 642.2,80.0 643.1,81.6 644.0,83.2 644.8,84.8 645.6,86.4 646.5,88.0 647.4,89.7 648.2,91.3 649.0,93.0 649.9,94.7 650.8,96.4 651.6,98.1 652.5,99.8 653.3,101.5 654.1,103.3 655.0,105.0 655.9,106.7 656.7,108.5 657.5,110.2 658.4,111.9 659.2,113.6 660.1,115.3 661.0,117.0 661.8,118.7 662.6,120.3 663.5,122.0 664.4,123.6 665.2,125.2 666.0,126.8 666.9,128.4 667.8,130.0 668.6,131.5 669.5,133.0 670.3,134.5 671.1,135.9 672.0,137.3 672.9,138.7 673.7,140.1 674.5,141.4 675.4,142.7 676.2,143.9 677.1,145.1 678.0,146.3 678.8,147.4 679.6,148.5 680.5,149.5 681.4,150.5 682.2,151.4 683.0,152.3 683.9,153.2 684.8,154.0 685.6,154.8 686.5,155.5 687.3,156.1 688.1,156.7 689.0,157.3 689.9,157.8 690.7,158.3 691.5,158.7 692.4,159.0 693.2,159.3 694.1,159.6 695.0,159.8 695.8,159.9 696.6,160.0 697.5,160.0 698.4,160.0 699.2,159.9 700.0,159.8 700.9,159.6 701.8,159.3 702.6,159.0 703.5,158.7 704.3,158.3 705.1,157.8 706.0,157.3 706.9,156.7 707.7,156.1 708.5,155.5 709.4,154.8 710.2,154.0 711.1,153.2 712.0,152.3 712.8,151.4 713.6,150.5 714.5,149.5 715.4,148.5 716.2,147.4 717.0,146.3 717.9,145.1 718.8,143.9 719.6,142.7 720.5,141.4 721.3,140.1 722.1,138.7 723.0,137.3 723.9,135.9 724.7,134.5 725.5,133.0 726.4,131.5 727.2,130.0 728.1,128.4 729.0,126.8 729.8,125.2 730.6,123.6 731.5,122.0 732.4,120.3 733.2,118.7 734.0,117.0 734.9,115.3 735.8,113.6 736.6,111.9 737.5,110.2 738.3,108.5 739.1,106.7 740.0,105.0" fill="none" stroke="#3f51b5" stroke-width="3" stroke-opacity="0.9"/>
<polyline points="60.0,105.0 60.9,102.4 61.7,99.8 62.5,97.3 63.4,94.7 64.2,92.2 65.1,89.7 66.0,87.2 66.8,84.8 67.7,82.4 68.5,80.0 69.3,77.7 70.2,75.5 71.0,73.4 71.9,71.3 72.8,69.3 73.6,67.3 74.5,65.5 75.3,63.7 76.2,62.1 77.0,60.5 77.8,59.0 78.7,57.7 79.5,56.4 80.4,55.2 81.2,54.2 82.1,53.3 83.0,52.4 83.8,51.7 84.7,51.1 85.5,50.7 86.3,50.3 87.2,50.1 88.0,50.0 88.9,50.0 89.8,50.2 90.6,50.4 91.5,50.8 92.3,51.3 93.2,51.9 94.0,52.7 94.8,53.6 95.7,54.5 96.5,55.6 97.4,56.8 98.2,58.1 99.1,59.5 100.0,61.0 100.8,62.6 101.7,64.3 102.5,66.1 103.3,68.0 104.2,69.9 105.0,72.0 105.9,74.1 106.8,76.3 107.6,78.5 108.5,80.8 109.3,83.2 110.2,85.6 111.0,88.0 111.8,90.5 112.7,93.0 113.5,95.5 114.4,98.1 115.2,100.7 116.1,103.3 117.0,105.9 117.8,108.5 118.7,111.0 119.5,113.6 120.3,116.2 121.2,118.7 122.0,121.2 122.9,123.6 123.8,126.0 124.6,128.4 125.5,130.7 126.3,133.0 127.2,135.2 128.0,137.3 128.8,139.4 129.7,141.4 130.6,143.3 131.4,145.1 132.2,146.8 133.1,148.5 133.9,150.0 134.8,151.4 135.7,152.8 136.5,154.0 137.3,155.1 138.2,156.1 139.1,157.0 139.9,157.8 140.8,158.5 141.6,159.0 142.4,159.5 143.3,159.8 144.2,159.9 145.0,160.0 145.8,159.9 146.7,159.8 147.6,159.5 148.4,159.0 149.2,158.5 150.1,157.8 150.9,157.0 151.8,156.1 152.7,155.1 153.5,154.0 154.3,152.8 155.2,151.4 156.1,150.0 156.9,148.5 157.8,146.8 158.6,145.1 159.4,143.3 160.3,141.4 161.2,139.4 162.0,137.3 162.8,135.2 163.7,133.0 164.6,130.7 165.4,128.4 166.2,126.0 167.1,123.6 167.9,121.2 168.8,118.7 169.7,116.2 170.5,113.6 171.3,111.0 172.2,108.5 173.1,105.9 173.9,103.3 174.8,100.7 175.6,98.1 176.4,95.5 177.3,93.0 178.2,90.5 179.0,88.0 179.8,85.6 180.7,83.2 181.6,80.8 182.4,78.5 183.2,76.3 184.1,74.1 184.9,72.0 185.8,69.9 186.7,68.0 187.5,66.1 188.3,64.3 189.2,62.6 190.1,61.0 190.9,59.5 191.8,58.1 192.6,56.8 193.4,55.6 194.3,54.5 195.2,53.6 196.0,52.7 196.8,51.9 197.7,51.3 198.6,50.8 199.4,50.4 200.2,50.2 201.1,50.0 201.9,50.0 202.8,50.1 203.7,50.3 204.5,50.7 205.3,51.1 206.2,51.7 207.1,52.4 207.9,53.3 208.8,54.2 209.6,55.2 210.4,56.4 211.3,57.7 212.2,59.0 213.0,60.5 213.8,62.1 214.7,63.7 215.6,65.5 216.4,67.3 217.2,69.3 218.1,71.3 218.9,73.4 219.8,75.5 220.7,77.7 221.5,80.0 222.3,82.4 223.2,84.8 224.1,87.2 224.9,89.7 225.8,92.2 226.6,94.7 227.4,97.3 228.3,99.8 229.2,102.4 230.0,105.0 230.8,107.6 231.7,110.2 232.6,112.7 233.4,115.3 234.2,117.8 235.1,120.3 235.9,122.8 236.8,125.2 237.7,127.6 238.5,130.0 239.3,132.3 240.2,134.5 241.1,136.6 241.9,138.7 242.8,140.7 243.6,142.7 244.4,144.5 245.3,146.3 246.2,147.9 247.0,149.5 247.8,151.0 248.7,152.3 249.6,153.6 250.4,154.8 251.2,155.8 252.1,156.7 252.9,157.6 253.8,158.3 254.7,158.9 255.5,159.3 256.4,159.7 257.2,159.9 258.1,160.0 258.9,160.0 259.8,159.8 260.6,159.6 261.4,159.2 262.3,158.7 263.1,158.1 264.0,157.3 264.9,156.4 265.7,155.5 266.6,154.4 267.4,153.2 268.2,151.9 269.1,150.5 269.9,149.0 270.8,147.4 271.6,145.7 272.5,143.9 273.4,142.0 274.2,140.1 275.1,138.0 275.9,135.9 276.8,133.7 277.6,131.5 278.4,129.2 279.3,126.8 280.1,124.4 281.0,122.0 281.9,119.5 282.7,117.0 283.6,114.5 284.4,111.9 285.2,109.3 286.1,106.7 286.9,104.1 287.8,101.5 288.6,99.0 289.5,96.4 290.4,93.8 291.2,91.3 292.1,88.8 292.9,86.4 293.8,84.0 294.6,81.6 295.4,79.3 296.3,77.0 297.1,74.8 298.0,72.7 298.9,70.6 299.7,68.6 300.6,66.7 301.4,64.9 302.2,63.2 303.1,61.5 303.9,60.0 304.8,58.6 305.6,57.2 306.5,56.0 307.4,54.9 308.2,53.9 309.1,53.0 309.9,52.2 310.8,51.5 311.6,51.0 312.4,50.5 313.3,50.2 314.1,50.1 315.0,50.0 315.9,50.1 316.7,50.2 317.6,50.5 318.4,51.0 319.2,51.5 320.1,52.2 320.9,53.0 321.8,53.9 322.6,54.9 323.5,56.0 324.4,57.2 325.2,58.6 326.1,60.0 326.9,61.5 327.8,63.2 328.6,64.9 329.4,66.7 330.3,68.6 331.1,70.6 332.0,72.7 332.9,74.8 333.7,77.0 334.6,79.3 335.4,81.6 336.2,84.0 337.1,86.4 337.9,88.8 338.8,91.3 339.6,93.8 340.5,96.4 341.4,99.0 342.2,101.5 343.1,104.1 343.9,106.7 344.8,109.3 345.6,111.9 346.4,114.5 347.3,117.0 348.1,119.5 349.0,122.0 349.9,124.4 350.7,126.8 351.6,129.2 352.4,131.5 353.2,133.7 354.1,135.9 354.9,138.0 355.8,140.1 356.6,142.0 357.5,143.9 358.4,145.7 359.2,147.4 360.1,149.0 360.9,150.5 361.8,151.9 362.6,153.2 363.4,154.4 364.3,155.5 365.1,156.4 366.0,157.3 366.9,158.1 367.7,158.7 368.6,159.2 369.4,159.6 370.2,159.8 371.1,160.0 371.9,160.0 372.8,159.9 373.6,159.7 374.5,159.3 375.4,158.9 376.2,158.3 377.1,157.6 377.9,156.7 378.8,155.8 379.6,154.8 380.4,153.6 381.3,152.3 382.1,151.0 383.0,149.5 383.9,147.9 384.7,146.3 385.6,144.5 386.4,142.7 387.2,140.7 388.1,138.7 388.9,136.6 389.8,134.5 390.6,132.3 391.5,130.0 392.4,127.6 393.2,125.2 394.1,122.8 394.9,120.3 395.8,117.8 396.6,115.3 397.4,112.7 398.3,110.2 399.1,107.6 400.0,105.0 400.9,102.4 401.7,99.8 402.6,97.3 403.4,94.7 404.2,92.2 405.1,89.7 405.9,87.2 406.8,84.8 407.6,82.4 408.5,80.0 409.4,77.7 410.2,75.5 411.1,73.4 411.9,71.3 412.8,69.3 413.6,67.3 414.4,65.5 415.3,63.7 416.1,62.1 417.0,60.5 417.9,59.0 418.7,57.7 419.6,56.4 420.4,55.2 421.2,54.2 422.1,53.3 422.9,52.4 423.8,51.7 424.6,51.1 425.5,50.7 426.4,50.3 427.2,50.1 428.1,50.0 428.9,50.0 429.8,50.2 430.6,50.4 431.4,50.8 432.3,51.3 433.1,51.9 434.0,52.7 434.9,53.6 435.7,54.5 436.6,55.6 437.4,56.8 438.2,58.1 439.1,59.5 439.9,61.0 440.8,62.6 441.6,64.3 442.5,66.1 443.4,68.0 444.2,69.9 445.1,72.0 445.9,74.1 446.8,76.3 447.6,78.5 448.4,80.8 449.3,83.2 450.1,85.6 451.0,88.0 451.9,90.5 452.7,93.0 453.6,95.5 454.4,98.1 455.2,100.7 456.1,103.3 456.9,105.9 457.8,108.5 458.6,111.0 459.5,113.6 460.4,116.2 461.2,118.7 462.1,121.2 462.9,123.6 463.8,126.0 464.6,128.4 465.4,130.7 466.3,133.0 467.1,135.2 468.0,137.3 468.9,139.4 469.7,141.4 470.6,143.3 471.4,145.1 472.2,146.8 473.1,148.5 473.9,150.0 474.8,151.4 475.6,152.8 476.5,154.0 477.4,155.1 478.2,156.1 479.1,157.0 479.9,157.8 480.8,158.5 481.6,159.0 482.4,159.5 483.3,159.8 484.1,159.9 485.0,160.0 485.9,159.9 486.7,159.8 487.6,159.5 488.4,159.0 489.2,158.5 490.1,157.8 490.9,157.0 491.8,156.1 492.6,155.1 493.5,154.0 494.4,152.8 495.2,151.4 496.1,150.0 496.9,148.5 497.8,146.8 498.6,145.1 499.4,143.3 500.3,141.4 501.1,139.4 502.0,137.3 502.9,135.2 503.7,133.0 504.6,130.7 505.4,128.4 506.2,126.0 507.1,123.6 507.9,121.2 508.8,118.7 509.6,116.2 510.5,113.6 511.4,111.0 512.2,108.5 513.0,105.9 513.9,103.3 514.8,100.7 515.6,98.1 516.5,95.5 517.3,93.0 518.1,90.5 519.0,88.0 519.9,85.6 520.7,83.2 521.5,80.8 522.4,78.5 523.2,76.3 524.1,74.1 525.0,72.0 525.8,69.9 526.6,68.0 527.5,66.1 528.4,64.3 529.2,62.6 530.0,61.0 530.9,59.5 531.8,58.1 532.6,56.8 533.5,55.6 534.3,54.5 535.1,53.6 536.0,52.7 536.9,51.9 537.7,51.3 538.5,50.8 539.4,50.4 540.2,50.2 541.1,50.0 542.0,50.0 542.8,50.1 543.6,50.3 544.5,50.7 545.4,51.1 546.2,51.7 547.0,52.4 547.9,53.3 548.8,54.2 549.6,55.2 550.5,56.4 551.3,57.7 552.1,59.0 553.0,60.5 553.9,62.1 554.7,63.7 555.5,65.5 556.4,67.3 557.2,69.3 558.1,71.3 559.0,73.4 559.8,75.5 560.6,77.7 561.5,80.0 562.4,82.4 563.2,84.8 564.0,87.2 564.9,89.7 565.8,92.2 566.6,94.7 567.5,97.3 568.3,99.8 569.1,102.4 570.0,105.0 570.9,107.6 571.7,110.2 572.5,112.7 573.4,115.3 574.2,117.8 575.1,120.3 576.0,122.8 576.8,125.2 577.6,127.6 578.5,130.0 579.4,132.3 580.2,134.5 581.0,136.6 581.9,138.7 582.8,140.7 583.6,142.7 584.5,144.5 585.3,146.3 586.1,147.9 587.0,149.5 587.9,151.0 588.7,152.3 589.5,153.6 590.4,154.8 591.2,155.8 592.1,156.7 593.0,157.6 593.8,158.3 594.6,158.9 595.5,159.3 596.4,159.7 597.2,159.9 598.0,160.0 598.9,160.0 599.8,159.8 600.6,159.6 601.5,159.2 602.3,158.7 603.1,158.1 604.0,157.3 604.9,156.4 605.7,155.5 606.5,154.4 607.4,153.2 608.2,151.9 609.1,150.5 610.0,149.0 610.8,147.4 611.6,145.7 612.5,143.9 613.4,142.0 614.2,140.1 615.0,138.0 615.9,135.9 616.8,133.7 617.6,131.5 618.5,129.2 619.3,126.8 620.1,124.4 621.0,122.0 621.9,119.5 622.7,117.0 623.5,114.5 624.4,111.9 625.2,109.3 626.1,106.7 627.0,104.1 627.8,101.5 628.6,99.0 629.5,96.4 630.4,93.8 631.2,91.3 632.0,88.8 632.9,86.4 633.8,84.0 634.6,81.6 635.5,79.3 636.3,77.0 637.1,74.8 638.0,72.7 638.9,70.6 639.7,68.6 640.5,66.7 641.4,64.9 642.2,63.2 643.1,61.5 644.0,60.0 644.8,58.6 645.6,57.2 646.5,56.0 647.4,54.9 648.2,53.9 649.0,53.0 649.9,52.2 650.8,51.5 651.6,51.0 652.5,50.5 653.3,50.2 654.1,50.1 655.0,50.0 655.9,50.1 656.7,50.2 657.5,50.5 658.4,51.0 659.2,51.5 660.1,52.2 661.0,53.0 661.8,53.9 662.6,54.9 663.5,56.0 664.4,57.2 665.2,58.6 666.0,60.0 666.9,61.5 667.8,63.2 668.6,64.9 669.5,66.7 670.3,68.6 671.1,70.6 672.0,72.7 672.9,74.8 673.7,77.0 674.5,79.3 675.4,81.6 676.2,84.0 677.1,86.4 678.0,88.8 678.8,91.3 679.6,93.8 680.5,96.4 681.4,99.0 682.2,101.5 683.0,104.1 683.9,106.7 684.8,109.3 685.6,111.9 686.5,114.5 687.3,117.0 688.1,119.5 689.0,122.0 689.9,124.4 690.7,126.8 691.5,129.2 692.4,131.5 693.2,133.7 694.1,135.9 695.0,138.0 695.8,140.1 696.6,142.0 697.5,143.9 698.4,145.7 699.2,147.4 700.0,149.0 700.9,150.5 701.8,151.9 702.6,153.2 703.5,154.4 704.3,155.5 705.1,156.4 706.0,157.3 706.9,158.1 707.7,158.7 708.5,159.2 709.4,159.6 710.2,159.8 711.1,160.0 712.0,160.0 712.8,159.9 713.6,159.7 714.5,159.3 715.4,158.9 716.2,158.3 717.0,157.6 717.9,156.7 718.8,155.8 719.6,154.8 720.5,153.6 721.3,152.3 722.1,151.0 723.0,149.5 723.9,147.9 724.7,146.3 725.5,144.5 726.4,142.7 727.2,140.7 728.1,138.7 729.0,136.6 729.8,134.5 730.6,132.3 731.5,130.0 732.4,127.6 733.2,125.2 734.0,122.8 734.9,120.3 735.8,117.8 736.6,115.3 737.5,112.7 738.3,110.2 739.1,107.6 740.0,105.0" fill="none" stroke="#ff5722" stroke-width="2.5" stroke-opacity="0.9"/>
<circle cx="230.0" cy="105" r="4.5" fill="#3f51b5"/>
<circle cx="570.0" cy="105" r="4.5" fill="#3f51b5"/>
<circle cx="173.3" cy="105" r="4.5" fill="#ff5722"/>
<circle cx="286.7" cy="105" r="4.5" fill="#ff5722"/>
<circle cx="513.3" cy="105" r="4.5" fill="#ff5722"/>
<circle cx="626.7" cy="105" r="4.5" fill="#ff5722"/>
<circle cx="60.0" cy="105" r="9" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="60.0" cy="105" r="4.5" fill="currentColor"/>
<circle cx="400.0" cy="105" r="9" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="400.0" cy="105" r="4.5" fill="currentColor"/>
<circle cx="740.0" cy="105" r="9" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="740.0" cy="105" r="4.5" fill="currentColor"/>
<rect x="60" y="8" width="14" height="4" fill="#3f51b5"/><text x="80" y="15" font-size="13" fill="#3f51b5" font-weight="bold">Do (note grave) : 2 vibrations par cycle</text>
<rect x="390" y="8" width="14" height="4" fill="#ff5722"/><text x="410" y="15" font-size="13" fill="#ff5722" font-weight="bold">Sol (quinte) : 3 vibrations par cycle</text>
</svg>
</div>

Les deux courbes sont superposées ; chaque point marque le début d'une vibration. Pendant que le Do fait **2** vibrations, le Sol en fait exactement **3** : les deux courbes repartent alors ensemble, au même instant (points cerclés, lignes pointillées), et le cycle recommence. C'est ce que veut dire le rapport **3 : 2**. Avec le triton (45 : 32), il faudrait 32 vibrations de la note grave avant une telle rencontre : entre-temps, les deux courbes se décalent sans cesse, et l'oreille perçoit ce désordre comme une tension.

> **Majeur / mineur, juste, augmenté, diminué** : ce sont juste des tailles. « Mineur » = la version un demi-ton plus petite, « majeur » = la plus grande. « Juste » (*perfect*) s'applique aux intervalles ultra-consonants (quarte, quinte, octave) qui n'ont qu'une version naturelle.

### 2.5 Pourquoi un clavier noir et blanc, et pas 12 touches identiques ?

L'octave compte 12 demi-tons, mais la musique occidentale se pense en gammes de 7 notes, et le clavier le montre avec ses touches blanches et noires. On pourrait imaginer plus simple : 12 touches identiques par octave, toutes à égalité. Pourquoi ce n'est pas le cas ?

#### 2.5.1 Pourquoi une gamme de 7 notes, et pas les 12 à égalité ?

Utiliser les 12 notes à égalité est possible : c'est la **musique dodécaphonique** d'Arnold Schoenberg (années 1920), où aucune note ne domine. Mais sans hiérarchie, il n'y a plus de maison (section 2.1) : on perd la tension et le retour, ce qui rend cette musique difficile pour beaucoup d'auditeurs.

Choisir 7 notes, c'est justement ce qui crée la gravité. Et 7 est le bon nombre : avec les 7 premières quintes, on obtient seulement deux demi-tons, bien séparés, qui créent les notes aimantées (section 2.3). Une 8e quinte ajouterait Fa#, collé au Fa : trois demi-tons d'affilée (Mi-Fa-Fa#-Sol), et la gamme perdrait sa forme claire.

#### 2.5.2 Pourquoi le clavier est noir et blanc

1. **L'histoire.** Au Moyen Âge, la musique utilisait la gamme de 7 notes, et les premiers claviers d'orgue ne comptaient presque que ces touches (les futures blanches). Les autres notes ont été ajoutées peu à peu, comme des altérations (le Si♭ d'abord), intercalées en touches plus courtes, d'une autre couleur. Les noms en gardent la trace : 7 lettres, plus des # et des ♭.
2. **Le toucher.** Les touches noires sont surélevées : on les sent sous les doigts, et les groupes de 2 et de 3 indiquent où l'on est sans regarder (le Do est juste à gauche du groupe de 2). Un pianiste ne regarde presque jamais ses mains.
3. **La largeur de la main.** Avec 12 touches de la largeur d'une touche blanche, une octave occuperait 12 largeurs au lieu de 7 : on ne l'atteindrait plus d'une seule main.
4. **L'habitude.** Partitions, méthodes et professeurs sont faits pour ce clavier depuis plus de 300 ans. Comme pour le clavier AZERTY, on en connaît d'autres, mais on garde celui que tout le monde sait utiliser.

#### 2.5.3 Les instruments « tout égal » existent

Des **touches de couleurs différentes** suffiraient pour se repérer visuellement, et cela a été essayé. Il reste à résoudre le toucher et la largeur de la main (points 2 et 3 ci-dessus).

| Instrument | Ce qu'il fait |
|---|---|
| **Guitare** | chaque case du manche = 1 demi-ton, toutes pareilles ; des points incrustés servent de repères |
| **Piano roll d'un DAW** | 12 lignes égales par octave, souvent grisées pour rappeler le clavier |
| **Clavier Jankó** (1882) | touches en rangées décalées : un accord a la même forme dans toutes les tonalités |

Leur avantage : une gamme ou un accord garde la même forme dans toutes les tonalités. Leur inconvénient : moins de repères au toucher, et presque toutes les méthodes sont écrites pour le clavier classique.

### 2.6 Ce qu'il faut retenir du niveau 2

- Une tonalité = une maison (tonique) + une hiérarchie de notes autour.
- Gamme majeure = **T T ½ T T T ½** = **0 2 4 5 7 9 11** demi-tons.
- Gamme majeure ou mineure naturelle = 7 notes qui se suivent dans la chaîne de quintes. Le mode fixe la position p de la maison dans cette chaîne (majeur : 2, mineur naturel : 5) : on descend de (p − 1) quintes, on monte de 6, on range depuis la maison.
- Maison, pilier, humeur (1, 5, 3) sont stables. Les aimantées (4, 7) sont attirées par un demi-ton. Les flottantes (2, 6) flottent.
- Le 7 veut monter vers le 1 : c'est le moteur de la musique tonale.
- 12 cases par octave pour avoir une quinte juste ; 7 notes par gamme pour avoir une maison. Le clavier noir et blanc rend ces 7 notes visibles et repérables au toucher.

---

## NIVEAU 3 — Les accords : jouer plusieurs notes ensemble

### 3.1 Un accord = plusieurs notes qui se renforcent

Rappel : quand on joue un Do seul, le Sol et le Mi sonnent déjà, discrètement, dans ses premières harmoniques : le Sol dès la 3e, le Mi à la 5e. Une note contient bien plus d'harmoniques que celles-là, mais ce sont les premières notes nouvelles qui apparaissent. Jouer Do, Mi et Sol ensemble, c'est **amplifier ce que la nature suggère**. Un accord est une zone de stabilité (ou d'instabilité) construite volontairement.

L'accord de base (*triad*, triade) se construit en **prenant une note sur deux** dans la gamme :

```
  Gamme :   Do   Ré   Mi   Fa   Sol   La   Si
            ●         ●         ●
            1         3         5       → Do-Mi-Sol = accord de Do majeur
```

[▶ écouter Do-Mi-Sol](#notes=Do,Mi,Sol)

« Une note sur deux » = empiler des **tierces**. C'est la seule règle de construction des accords classiques et jazz. On verra au niveau 7 qu'on peut continuer l'empilement (7e, 9e, 11e, 13e…).

#### 3.1.1 Pourquoi l'accord de trois notes est le plus utilisé

La triade est l'accord le plus courant en pop, rock, folk, chanson et musique classique. Le jazz fait exception : il utilise surtout des accords de quatre notes (niveau 7). Quatre raisons expliquent ce succès :

1. **C'est le minimum pour un accord complet.** Chaque note a un rôle différent (voir le code des rôles en début de guide) :
    - la **base** (1), appelée officiellement **fondamentale** (*root*), dit « où on est » ;
    - la **tierce** (3) donne l'humeur, majeure ou mineure ;
    - la **quinte** (5) donne la solidité.

    Avec deux notes seulement, il manque quelque chose : le power chord (section 3.3) n'a pas d'humeur. Avec quatre notes ou plus, on ajoute de la couleur, mais ce n'est plus indispensable.

2. **Il est déjà dans chaque son.** Le Sol et le Mi sonnent déjà dans les harmoniques d'un Do (section 1.4) : l'accord ne fait que renforcer ce que le Do contient. Les trois notes se fondent en un seul son, très stable.

3. **Aucune note ne frotte.** En prenant une note sur deux, on n'a jamais deux notes voisines, donc pas de demi-ton ni de ton qui se heurtent.

4. **Il est facile à jouer.** Trois doigts au piano (pouce, majeur, auriculaire), et les accords de base à la guitare. Même un débutant peut accompagner une chanson avec trois ou quatre triades.

### 3.2 Majeur vs mineur : une seule note change tout

Une triade a trois notes : la **base**, la **tierce** et la **quinte**. Entre elles, il y a deux « étages », et chaque étage est une tierce : soit **petite** (3 demi-tons), soit **grande** (4 demi-tons). Selon l'ordre des étages, on obtient quatre types d'accords.

Tous les exemples ci-dessous partent de Do, pour pouvoir les comparer sur le même clavier :

```
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│     │█████│     │█████│     │     │█████│     │█████│
│  Do │ Do# │  Ré │ Mi♭ │  Mi │  Fa │ Sol♭│ Sol │ Sol#│
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
   0     1     2     3     4     5     6     7     8     ← demi-tons depuis Do
```

| Accord | Notes | 1er étage : base → tierce | 2e étage : tierce → quinte | Base → quinte | Son |
|---|---|---|---|---|---|
| **Majeur** (*major*), noté **C** | Do Mi Sol [▶ notes](#notes=Do,Mi,Sol) [▶ accord](#accords=Do4+Mi4+Sol4@1.8) | Do → Mi = **4** (grande) | Mi → Sol = **3** (petite) | **7** (quinte juste) | lumineux, stable |
| **Mineur** (*minor*), noté **Cm** | Do Mi♭ Sol [▶ notes](#notes=Do,Mi♭,Sol) [▶ accord](#accords=Do4+Mi♭4+Sol4@1.8) | Do → Mi♭ = **3** (petite) | Mi♭ → Sol = **4** (grande) | **7** (quinte juste) | plus sombre, stable |
| **Diminué** (*diminished*), noté **C°** | Do Mi♭ Sol♭ [▶ notes](#notes=Do,Mi♭,Sol♭) [▶ accord](#accords=Do4+Mi♭4+Sol♭4@1.8) | Do → Mi♭ = **3** (petite) | Mi♭ → Sol♭ = **3** (petite) | **6** (triton) | tendu, instable |
| **Augmenté** (*augmented*), noté **C+** | Do Mi Sol# [▶ notes](#notes=Do,Mi,Sol#) [▶ accord](#accords=Do4+Mi4+Sol#4@1.8) | Do → Mi = **4** (grande) | Mi → Sol# = **4** (grande) | **8** | flottant, irréel |

**Comment le lire** :

- **Majeur et mineur ont la même base et la même quinte** (Do et Sol, 7 demi-tons). Seule la note du milieu change : Mi pour le majeur, Mi♭ pour le mineur. C'est la tierce, la note de l'**humeur**.
- **Diminué et augmenté** changent aussi la quinte (6 ou 8 demi-tons au lieu de 7). Le socle solide disparaît : ces accords sonnent instables et servent surtout de passage. Dans la gamme de Do, le seul accord diminué est Si-Ré-Fa (section 3.4).

**Pourquoi le majeur sonne lumineux et le mineur plus sombre ?** Le Mi et le Sol sonnent déjà dans les premières harmoniques d'un Do (section 1.4) : l'accord majeur renforce ce que le Do contient déjà, il sonne « évident ». Le Mi♭ ne fait pas partie des premières harmoniques de Do : l'accord mineur est moins simple pour l'oreille, et on le perçoit comme plus sombre.

> « Majeur = joyeux, mineur = triste » est un raccourci culturel utile mais simpliste. Disons plutôt : majeur = **ouvert, affirmé** ; mineur = **intérieur, introspectif**. Beaucoup de musique dansante est en mineur (*Billie Jean* de Michael Jackson, en Fa# mineur), et beaucoup de chansons tristes sont en majeur (*Tears in Heaven* d'Eric Clapton, en La majeur).

**Sur un clavier** : trois doigts posés sur « une touche blanche sur deux » (pouce, majeur, auriculaire), n'importe où sur les touches blanches, donnent toujours un accord de la gamme de Do. Le clavier fait la théorie à la place du musicien.

Il n'y a que sept positions possibles, une par touche blanche de départ. Les voici toutes :

| Doigts sur | 1er étage | 2e étage | Type | Écouter |
|---|---|---|---|---|
| Do Mi Sol | Do → Mi = 4 (grande) | Mi → Sol = 3 (petite) | majeur, **C** | [▶](#accords=Do4+Mi4+Sol4@1.8) |
| Ré Fa La | Ré → Fa = 3 (petite) | Fa → La = 4 (grande) | mineur, **Dm** | [▶](#accords=Ré4+Fa4+La4@1.8) |
| Mi Sol Si | Mi → Sol = 3 (petite) | Sol → Si = 4 (grande) | mineur, **Em** | [▶](#accords=Mi4+Sol4+Si4@1.8) |
| Fa La Do | Fa → La = 4 (grande) | La → Do = 3 (petite) | majeur, **F** | [▶](#accords=Fa3+La3+Do4@1.8) |
| Sol Si Ré | Sol → Si = 4 (grande) | Si → Ré = 3 (petite) | majeur, **G** | [▶](#accords=Sol3+Si3+Ré4@1.8) |
| La Do Mi | La → Do = 3 (petite) | Do → Mi = 4 (grande) | mineur, **Am** | [▶](#accords=La3+Do4+Mi4@1.8) |
| Si Ré Fa | Si → Ré = 3 (petite) | Ré → Fa = 3 (petite) | diminué, **B°** | [▶](#accords=Si3+Ré4+Fa4@1.8) |

**Pourquoi ça marche à tous les coups.** Chaque étage enjambe deux marches de la gamme. S'il contient l'un des deux demi-tons de la gamme (Mi-Fa ou Si-Do, les touches collées), il vaut 3 demi-tons ; sinon, il en vaut 4. Les étages ne peuvent donc valoir que 3 ou 4 : on retombe toujours sur un des types du tableau précédent, et comme on ne touche que des blanches, toutes les notes sont dans la gamme de Do. Ces sept accords sont exactement ceux de la section 3.4 : trois majeurs, trois mineurs, un diminué.

### 3.3 Le power chord : l'accord à deux notes du rock

#### 3.3.1 Ce que c'est

Un **power chord** (« accord de puissance ») est un accord réduit à **deux notes** : une note de base et sa **quinte** (7 demi-tons au-dessus). Par exemple **Do + Sol**. On y ajoute souvent la note de base une octave plus haut, ce qui ne change pas sa nature : Do + Sol + Do aigu.

```
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│     │█████│     │█████│     │     │█████│     │
│  Do │ Do# │  Ré │ Ré# │  Mi │  Fa │ Fa# │ Sol │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
   ●                                         ●
   0                                         7      ← power chord de Do = Do + Sol
```

[▶ Do + Sol](#notes=Do3,Sol3)

Il se note avec un **5** : **C5** (power chord de Do), **A5** (de La), **E5** (de Mi). Le 5 rappelle qu'il ne contient que la note de base et la quinte.

C'est le son des guitares saturées du rock, du punk et du metal : *You Really Got Me* (The Kinks), *Smells Like Teen Spirit* (Nirvana), presque tout AC/DC.

#### 3.3.2 Ni majeur, ni mineur

Comme on vient de le voir, un accord normal a trois notes : base, tierce, quinte. C'est la **tierce** qui le rend majeur (Do-**Mi**-Sol) ou mineur (Do-**Mi♭**-Sol).

Le power chord **n'a pas de tierce**. Il n'est donc ni joyeux ni triste : il est neutre, massif. Avantage pratique : il va aussi bien dans un morceau majeur que mineur, et on peut le déplacer partout sans se soucier de la gamme.

#### 3.3.3 Pourquoi il sonne si bien avec de la distorsion

Il faut trois idées, toutes vues au niveau 1.

**1. Chaque note contient des harmoniques** (section 1.4) : des fréquences cachées, × 2, × 3, × 4, × 5… la fondamentale. D'habitude, elles sont discrètes.

**2. La distorsion les gonfle.** Une pédale de distorsion « écrase » le son de la guitare : les harmoniques, d'habitude faibles, deviennent presque aussi fortes que la note elle-même. Le son devient épais, agressif.

**3. Deux harmoniques proches mais pas égales produisent des battements** (section 1.3) : une pulsation « wouah-wouah » qui rend le son rugueux. Plus les harmoniques sont fortes, plus ce frottement s'entend.

Il suffit alors de comparer les harmoniques qui se rencontrent dans chaque cas, avec les fréquences réelles d'un clavier :

| Notes jouées | Harmoniques qui se rencontrent | Écart | Résultat avec distorsion |
|---|---|---|---|
| **Do + Sol** (quinte) | 3e harmonique de Do = 392,4 Hz ; 2e harmonique de Sol = 392,0 Hz | 0,4 Hz, quasi identiques | un battement toutes les 2,5 secondes, inaudible : les deux sons **fusionnent** en un bloc massif [▶](#disto=Do3+Sol3@3) |
| **Do + Mi** (tierce majeure) | 5e harmonique de Do = 654 Hz ; 4e harmonique de Mi = 659 Hz | 5 Hz | 5 battements par seconde : le son **grésille**, devient de la bouillie [▶](#disto=Do3+Mi3@3) |

Pourquoi un tel écart ? Avec le tempérament égal (section 1.6), la quinte du clavier est presque parfaite (1,498 au lieu de 1,5), alors que la tierce est nettement fausse (1,260 au lieu de 1,25). Sans distorsion, on ne l'entend presque pas ; avec distorsion, ce petit défaut est amplifié.

> **En résumé** : le power chord garde seulement l'intervalle le plus « propre » après l'octave. La distorsion grossit tout, y compris les défauts : avec une quinte, il n'y a presque rien à grossir.

#### 3.3.4 À essayer

1. Dans un DAW, choisir un son de **guitare saturée** (ou ajouter un effet de distorsion sur un synthé).
2. Jouer **Do + Sol** : le son est massif et net. [▶ avec distorsion](#disto=Do3+Sol3)
3. Jouer **Do + Mi + Sol** (l'accord complet) : le son devient brouillon. [▶ avec distorsion](#disto=Do3+Mi3+Sol3)
4. Revenir à **Do + Sol** et le déplacer : **La + Mi**, puis **Fa + Do**, puis **Sol + Ré** (toujours 7 demi-tons d'écart). On obtient une suite d'accords rock (A5, F5, G5) sans jamais se demander si c'est majeur ou mineur. [▶ A5 F5 G5](#disto=A5,F5,G5)

### 3.4 Les 7 accords d'une tonalité

**Rappel : une gamme** (*scale*) est une sélection de notes, rangées de la plus grave à la plus aiguë, en partant de la maison (la tonique). La gamme majeure garde 7 notes sur les 12 de l'octave, séparées par les écarts T T ½ T T T ½ (section 2.2).

**Exemple : la gamme de Do majeur**, ce sont toutes les touches blanches, de Do à Do. [▶ écouter la gamme](#melodie=Do,Ré,Mi,Fa,Sol,La,Si,Do5)

```
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│     │█████│     │█████│     │     │█████│     │█████│     │█████│     │     │
│  Do │ Do# │  Ré │ Ré# │  Mi │  Fa │ Fa# │ Sol │ Sol#│  La │ La# │  Si │  Do │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
   1           2           3     4           5           6           7     1     ← degrés de la gamme
```

Les touches noires (█) ne font pas partie de cette gamme. Le numéro d'une note s'appelle son **degré** ; en chiffres romains (I, ii, iii…), il désigne l'accord construit sur cette note.

**Les 7 accords de Do majeur** : on part de chaque note de la gamme et on prend une touche blanche sur deux (section 3.1). Chaque ligne ci-dessous est un accord, et les ● montrent les trois touches à jouer. [▶ écouter les 7 accords](#accords=Do4+Mi4+Sol4,Ré4+Fa4+La4,Mi4+Sol4+Si4,Fa4+La4+Do5,Sol4+Si4+Ré5,La4+Do5+Mi5,Si4+Ré5+Fa5@0.8)

```
            ┌─────█─────█─────┬─────█─────█─────█─────┬─────█─────█─────┬─────┐
            │     █     █     │     █     █     █     │     █     █     │     │
            │  Do │  Ré │  Mi │  Fa │ Sol │  La │  Si │  Do │  Ré │  Mi │  Fa │
            └─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
  I    C       ●           ●           ●                                         majeur
  ii   Dm            ●           ●           ●                                   mineur
  iii  Em                  ●           ●           ●                             mineur
  IV   F                         ●           ●           ●                       majeur
  V    G                               ●           ●           ●                 majeur
  vi   Am                                    ●           ●           ●           mineur
  vii° B°                                          ●           ●           ●     diminué
```

La forme est toujours la même (une touche blanche sur deux), mais le type change, car les touches noires sautées ne sont pas réparties régulièrement : Do → Mi fait 4 demi-tons (majeur), Ré → Fa seulement 3 (mineur).

Si on construit un accord sur **chaque** note de la gamme majeure, en restant dans la gamme, on obtient toujours la même suite de types :

| Degré | I | ii | iii | IV | V | vi | vii° |
|---|---|---|---|---|---|---|---|
| Type | Majeur | mineur | mineur | Majeur | Majeur | mineur | diminué |
| **Do majeur** [▶](#accords=C,Dm,Em,F,G,Am,B°@0.8) | **C** | Dm | Em | **F** | **G** | Am | B° |
| **La majeur** [▶](#accords=A,Bm,C#m,D,E,F#m,G#°@0.8) | **A** | Bm | C#m | **D** | **E** | F#m | G#° |
| **Sol majeur** [▶](#accords=G,Am,Bm,C,D,Em,F#°@0.8) | **G** | Am | Bm | **C** | **D** | Em | F#° |
| **Ré majeur** [▶](#accords=D,Em,F#m,G,A,Bm,C#°@0.8) | **D** | Em | F#m | **G** | **A** | Bm | C#° |

C'est le **système de chiffrage romain** (*Roman numeral analysis*, ou *Nashville number system* en version chiffres arabes). **MAJUSCULE = majeur**, minuscule = mineur, ° = diminué. Son immense avantage : une progression « I–V–vi–IV » est **la même** dans toutes les tonalités. Les musiciens pensent en chiffres, pas en noms d'accords.

> **Règle de survie** : dans une tonalité majeure, les trois accords **majeurs** (I, IV, V) sont les piliers ; les trois **mineurs** (ii, iii, vi) sont leurs « cousins mélancoliques » ; le vii° est rarement utilisé seul (on l'entend plutôt comme un V incomplet).

### 3.5 Les fonctions : pourquoi les accords veulent aller quelque part

Chaque accord contient des notes de la gamme, donc il hérite de leurs rôles (maison, humeur et pilier stables ; aimantées instables). Un accord qui contient la tonique est « à la maison » ; un accord qui contient les deux aimantées (4 et 7) est sous tension maximale.

| Fonction | Accords | Contient | Sensation | Métaphore |
|---|---|---|---|---|
| **Tonique** (*tonic*) | **I**, vi, iii | le 1 (maison) | repos, arrivée | la maison |
| **Sous-dominante** (*subdominant*, *predominant*) | **IV**, ii | le 4 (aimantée) mais pas le 7 | départ, éloignement | sortir de chez soi |
| **Dominante** (*dominant*) | **V**, vii° | le 7 (aimantée) et souvent le 4 | tension, attente | être sur le pas de la porte, clé en main |

```mermaid
flowchart LR
    T[" TONIQUE<br/>I · vi · iii<br/>repos"]
    S[" SOUS-DOMINANTE<br/>IV · ii<br/>départ"]
    D[" DOMINANTE<br/>V · vii°<br/>tension"]
    T -->|on part| S
    S -->|on monte en tension| D
    D -->|on rentre !| T
    S -.->|retour doux 'Amen'| T
    T -.->|raccourci| D
    D -.->|surprise : on rentre chez le voisin| VI["vi<br/>(cadence rompue)"]
    classDef home fill:#e74c3c,color:#fff,stroke:#922
    classDef away fill:#f1c40f,color:#000,stroke:#b90
    classDef tension fill:#e67e22,color:#fff,stroke:#a50
    classDef surprise fill:#9b59b6,color:#fff,stroke:#639
    class T home
    class S away
    class D tension
    class VI surprise
```

**Le mécanisme V → I, au microscope** (en Do) : [▶ G → C](#accords=G,C)

```
   G (V)        →       C (I)
   Ré  ───────────────▶ Do    (le 2, flottante, descend se poser)
   Si  ──── +½ ───────▶ Do    (la sensible, aimantée, monte : le "clic")
   Sol ═══════════════  Sol   (note commune, reste sur place)
```

En ajoutant un Fa à l'accord de G (on obtient G7, le « dominant seventh »), on a les **deux** aimants : Si→Do **et** Fa→Mi. C'est la résolution la plus satisfaisante qui existe. C'est le « The End » de la musique classique. [▶ G7 → C](#accords=G7,C)

Ces enchaînements de fin s'appellent des **cadences** (*cadences*) :

| Cadence | Enchaînement | Effet |
|---|---|---|
| Parfaite (*authentic*) | V → I | point final [▶](#accords=C,F,G,C) |
| Plagale (*plagal*) | IV → I | « Amen », douce, gospel [▶](#accords=C,F,C) |
| Demi-cadence (*half cadence*) | … → V | virgule, question en suspens [▶](#accords=C,Am,F,G) |
| Rompue (*deceptive*) | V → vi | on croit rentrer, mais non : surprise émotionnelle [▶](#accords=C,F,G,Am) |

### 3.6 Les progressions : enchaîner les accords

Pourquoi certains enchaînements coulent-ils tout seuls ? Deux raisons :

1. **La fonction** (ci-dessus) : on raconte une histoire maison → départ → tension → retour.
2. **Les notes communes** : deux accords qui partagent des notes s'enchaînent en douceur, parce que l'oreille garde un fil.

```
   C  (I)  :  Do  Mi  Sol
   Am (vi) :  Do  Mi      La     ← 2 notes communes avec C : transition très douce
   F  (IV) :  Do      Fa  La     ← 2 notes communes avec Am
   G  (V)  :      Ré  Sol Si     ← 1 note commune avec C : plus de mouvement
```

#### 3.6.1 La carte des chemins naturels en tonalité majeure

```mermaid
flowchart LR
    iii["iii"] --> vi["vi"]
    vi --> ii["ii"]
    vi --> IV["IV"]
    ii --> V["V"]
    IV --> V
    IV --> I
    V --> I["I<br/>"]
    V -.-> vi
    I --> iii
    I --> vi
    I --> IV
    I --> V
    I --> ii
    classDef home fill:#e74c3c,color:#fff
    classDef pre fill:#f1c40f,color:#000
    classDef dom fill:#e67e22,color:#fff
    classDef ton fill:#3498db,color:#fff
    class I home
    class IV,ii pre
    class V dom
    class vi,iii ton
```

Depuis **I**, on peut aller n'importe où. Ensuite, la musique tend à couler **de gauche à droite** vers V, puis à rentrer en I. Ce n'est pas une règle, c'est la pente naturelle du terrain. Aller contre la pente (V → IV par exemple, très courant en rock) crée un effet volontairement « décontracté ».

#### 3.6.2 Les progressions incontournables

| Progression | En Do | En La | Où on l'entend | Pourquoi elle marche |
|---|---|---|---|---|
| **I – V – vi – IV** | C G Am F [▶](#accords=C,G,Am,F) | A E F#m D | *Let It Be*, *With or Without You*, *No Woman No Cry*… (cf. le sketch [*4 Chord Song*](https://youtu.be/5pidokakU4I) d'Axis of Awesome) | Tour complet des fonctions, notes communes partout, alternance majeur/mineur |
| **vi – IV – I – V** | Am F C G [▶](#accords=Am,F,C,G) | F#m D A E | *Zombie* (Cranberries), d'innombrables tubes pop | La même, démarrée sur le mineur : plus mélancolique, plus « épique » |
| **I – vi – IV – V** | C Am F G [▶](#accords=C,Am,F,G) | A F#m D E | Doo-wop des années 50 (*Stand By Me*) | Ballade classique, très ronde |
| **ii – V – I** | Dm G C [▶](#accords=Dm,G,C) | Bm E A | La base du jazz | Trois sauts de quinte descendante : la chute gravitationnelle parfaite |
| **I – IV – V** | C F G [▶](#accords=C,F,G,C) | A D E | Blues, rock'n'roll, folk | Les trois piliers majeurs, brut et efficace |
| **Blues 12 mesures** | C C C C / F F C C / G F C G [▶](#accords=C,C,C,C,F,F,C,C,G,F,C,G@0.6) | — | Tout le blues, le rock | I-IV-V étalé sur 12 mesures, avec une tension croissante |
| **Pachelbel** | C G Am Em F C F G [▶](#accords=C,G,Am,Em,F,C,F,G@0.9) | — | *Canon* de Pachelbel, et des centaines de reprises | Basse qui descend pas à pas |
| **i – ♭VII – ♭VI – V** (cadence andalouse) | Am G F E [▶](#accords=Am,G,F,E) | — | *Hit the Road Jack*, flamenco | Basse qui descend vers une dominante tendue |
| **i – ♭VI – ♭III – ♭VII** | Am F C G [▶](#accords=Am,F,C,G) | — | Pop épique, musique de film, EDM | Mineur grandiose, jamais de vraie résolution |

> **Un seul secret derrière tout ça** : les progressions populaires sont des chemins qui (1) alternent tension et détente et (2) déplacent le moins de notes possible entre deux accords. Les autodidactes y arrivent à l'oreille parce que leurs doigts cherchent naturellement le chemin le plus court sur le clavier ou le manche.

### 3.7 Le « voice leading » : jouer les accords intelligemment

En jouant C → F → G en position fondamentale (toujours la tonique en bas), la main saute partout et l'enchaînement sonne haché. Les pianistes gardent la main presque immobile en **réordonnant les notes**.

#### 3.7.1 Le renversement : même accord, autre note en bas

Un accord de Do majeur, ce sont les notes Do, Mi et Sol. Mais rien n'oblige à mettre le Do en bas. Un **renversement** (*inversion*), c'est le même accord avec **une autre note que la fondamentale comme note la plus grave**.

Pour passer d'une position à la suivante, on prend la note du bas et on la rejoue une octave plus haut :

```
                        ┌─────█─────█─────┬─────█─────█─────█─────┬─────█─────█─────┐
                        │     █     █     │     █     █     █     │     █     █     │
                        │  Do │  Ré │  Mi │  Fa │ Sol │  La │  Si │  Do │  Ré │  Mi │
                        └─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
Position fondamentale      ●           ●           ●
1er renversement                       ●           ●                 ●
2e renversement                                    ●                 ●           ●
```

| Position | Notes, du grave à l'aigu | Note la plus grave | Notation | Écouter |
|---|---|---|---|---|
| **Position fondamentale** (*root position*) | Do-Mi-Sol | Do, la base | **C** | [▶](#accords=Do4+Mi4+Sol4@1.8) |
| **1er renversement** (*1st inversion*) | Mi-Sol-Do | Mi, la tierce | **C/E** | [▶](#accords=Mi4+Sol4+Do5@1.8) |
| **2e renversement** (*2nd inversion*) | Sol-Do-Mi | Sol, la quinte | **C/G** | [▶](#accords=Sol4+Do5+Mi5@1.8) |

**C/E** se lit « C sur E » : l'accord de Do, avec Mi à la basse. Si on déplace encore la note du bas (Sol), on retrouve Do-Mi-Sol, une octave plus haut : une triade n'a donc que deux renversements.

Ce qui ne change pas : les trois notes, donc le nom de l'accord et son humeur. Ce qui change : la note du bas, donc la couleur et la stabilité. La position fondamentale est la plus posée ; les renversements sonnent plus légers, un peu en suspension.

#### 3.7.2 La conduite des voix : bouger le moins possible

À quoi servent les renversements ? À choisir, pour chaque accord, la position la plus proche de l'accord précédent. Faire bouger chaque note le moins possible s'appelle la **conduite des voix** (*voice leading*). Exemple avec C → F → G → C :

```
                 C         F          G           C
   Aigu    :    Sol   →   La    →   Si     →    Do     (monte doucement)
   Milieu  :    Mi    →   Fa    →   Sol    →    Sol
   Grave   :    Do    →   Do    →   Ré     →    Mi
                ↑ main droite qui bouge à peine, chaque note avance d'1 ou 2 touches
   Main gauche : Do   →   Fa    →   Sol    →    Do     (la basse joue la tonique de chaque accord)
```

Comparer : [▶ la main saute (position fondamentale)](#accords=Do3+Do4+Mi4+Sol4,Fa2+Fa3+La3+Do4,Sol2+Sol3+Si3+Ré4,Do3+Do4+Mi4+Sol4) [▶ la main bouge à peine (renversements)](#accords=Do3+Do4+Mi4+Sol4,Fa2+Do4+Fa4+La4,Sol2+Ré4+Sol4+Si4,Do3+Mi4+Sol4+Do5)

À la main droite, F est joué Do-Fa-La (2e renversement), G est joué Ré-Sol-Si (2e renversement) et le dernier C est joué Mi-Sol-Do (1er renversement).

**Recette pianiste débutant** : main gauche = la note fondamentale de l'accord (une seule note, grave). Main droite = l'accord, dans le renversement le plus proche du précédent. Ça sonne immédiatement « pro ».

### 3.8 Ce qu'il faut retenir du niveau 3

- Accord = une note sur deux dans la gamme. Majeur = 0 4 7, mineur = 0 3 7.
- Power chord = note de base + quinte, sans tierce : neutre, et propre même avec beaucoup de distorsion.
- En majeur : **I ii iii IV V vi vii°** (Maj min min Maj Maj min dim).
- Trois fonctions :  maison (I),  départ (IV, ii),  tension (V). V → I = la résolution reine.
- Les bonnes progressions alternent tension/détente et partagent des notes.
- Jouer les accords en bougeant le moins possible (renversements).

---

## NIVEAU 4 — Les humeurs : mineur, modes, pentatonique

### 4.1 Le mineur : mêmes notes, autre maison

Avec les touches blanches (Do majeur) mais **La comme maison** : La Si Do Ré Mi Fa Sol La. Mêmes notes, ambiance complètement différente. La gravité a changé de centre : c'est la preuve que la tonalité est une **hiérarchie**, pas un stock de notes.

**À écouter** : sur chaque ligne, les deux exemples n'utilisent que les touches blanches. Seule la maison change.

| Expérience | Maison = Do (majeur) | Maison = La (mineur) | Ce qu'il faut remarquer |
|---|---|---|---|
| **1. La gamme** | Do Ré Mi Fa Sol La Si Do [▶](#melodie=Do4,Ré,Mi,Fa,Sol,La,Si,Do5) | La Si Do Ré Mi Fa Sol La [▶](#melodie=La3,Si,Do,Ré,Mi,Fa,Sol,La) | Les mêmes 7 notes, mais un autre point de départ et d'arrivée |
| **2. La même mélodie**, avec une autre main gauche | Main gauche : **Do + Sol**<br>Main droite : Mi Ré Do Ré Mi Sol Mi Do [▶](#melodie=~Do3,~Sol3,Mi4,Ré,Do,Ré,Mi,Sol,Mi,Do@0.55) | Main gauche : **La + Mi**<br>Main droite : Mi Ré Do Ré Mi Sol Mi Do [▶](#melodie=~La2,~Mi3,Mi4,Ré,Do,Ré,Mi,Sol,Mi,Do@0.55) | La mélodie est identique, mais elle paraît claire à gauche et mélancolique à droite |
| **3. Les accords** | C F G C [▶](#accords=C,F,G,C) | Am Dm Em Am [▶](#accords=Am,Dm,Em,Am) | On part de la maison et on y revient : lumineux à gauche, sombre à droite |

L'expérience 2 est la plus parlante. **Pour la jouer au piano :**

- **Main gauche** : deux notes graves, gardées enfoncées pendant toute la mélodie. En majeur, Do + Sol (le Do une octave sous le Do du milieu). En mineur, La + Mi : toute la main glisse de deux touches blanches vers la gauche.
- **Main droite** : la mélodie, autour du Do du milieu, strictement identique les deux fois.

Seule la main gauche change, et c'est elle qui dit à l'oreille où se trouve la maison. Les notes de la mélodie changent alors de rôle : au-dessus de Do, la dernière note (Do) est la maison, et la mélodie semble terminée ; au-dessus de La, ce même Do devient la tierce mineure, d'où la mélancolie.

Cette gamme de La à La, sur les touches blanches, s'appelle la **gamme mineure naturelle** (*natural minor*, *Aeolian*). [▶](#melodie=La3,Si,Do,Ré,Mi,Fa,Sol,La) La mineur est le **relatif mineur** (*relative minor*) de Do majeur : même armure, mêmes notes.

```
   Majeur :  T  T  ½  T  T  T  ½     → 0 2 4 5 7 9 11
   Mineur :  T  ½  T  T  ½  T  T     → 0 2 3 5 7 8 10
                 ↑        ↑     ↑
             3, 6 et 7 sont abaissés d'un demi-ton : tout est plus sombre
```

**Trouver le relatif mineur** : il suffit de descendre de 3 demi-tons depuis la tonique majeure (ou de prendre le 6e degré, le **vi**). Do → La, Sol → Mi, Ré → Si, La → Fa#.

**Accords en La mineur** (les mêmes qu'en Do, vus depuis La) :

| Degré | i | ii° | ♭III | iv | v | ♭VI | ♭VII |
|---|---|---|---|---|---|---|---|
| La mineur | **Am** | B° | C | Dm | Em | F | G |

#### 4.1.1 Le problème du mineur, et sa solution

En mineur naturel, le 7e degré (Sol) est à **un ton** de la tonique, pas un demi-ton. Il n'y a plus de sensible, donc plus d'aimant : le retour à la maison est mou.

Solution historique : on **remonte le 7e degré** d'un demi-ton (Sol → Sol#). On obtient la **gamme mineure harmonique** (*harmonic minor*), avec son parfum « oriental » caractéristique (l'écart de 3 demi-tons entre Fa et Sol#). Résultat : l'accord **v** (Em) devient **V** (**E** majeur), et E → Am retrouve toute sa force. [▶ La mineur harmonique](#melodie=La3,Si,Do,Ré,Mi,Fa,Sol#,La)

**Astuce pratique** : en mineur, on utilise **E (majeur) au lieu de Em** juste avant de revenir à Am. Ce simple changement donne immédiatement un côté dramatique, classique, cinématographique. [▶ avec Em](#accords=Am,Dm,Em,Am) [▶ avec E](#accords=Am,Dm,E,Am)

### 4.2 Les modes : 7 couleurs avec les mêmes touches

Si La comme maison donne le mineur, pourquoi pas Ré, Mi, Fa… ? Chaque choix de maison sur les touches blanches produit une **couleur** différente. Ce sont les **modes** (*modes*).

Plutôt que d'apprendre 7 gammes, mieux vaut les penser comme une **échelle de luminosité**. Chaque mode est le précédent avec **une seule note abaissée** :

| Luminosité | Mode | Touches blanches depuis… | Formule (½ tons) | Note caractéristique | Couleur |
|---|---|---|---|---|---|
| Très lumineux | **Lydien** (*Lydian*) | Fa [▶](#melodie=~Fa2,Fa3,Sol,La,Si,Do,Ré,Mi,Fa) | 0 2 4 **6** 7 9 11 | #4 | rêveur, flottant, « magique » (musiques de film, Disney) |
| Lumineux | **Ionien** = majeur (*Ionian*) | Do [▶](#melodie=~Do3,Do4,Ré,Mi,Fa,Sol,La,Si,Do) | 0 2 4 5 7 9 11 | — | lumineux, résolu |
| Assez lumineux | **Mixolydien** (*Mixolydian*) | Sol [▶](#melodie=~Sol2,Sol3,La,Si,Do,Ré,Mi,Fa,Sol) | 0 2 4 5 7 9 **10** | ♭7 | majeur mais décontracté, rock, funk |
| Mi-clair | **Dorien** (*Dorian*) | Ré [▶](#melodie=~Ré3,Ré4,Mi,Fa,Sol,La,Si,Do,Ré) | 0 2 3 5 7 **9** 10 | 6 naturelle | mineur mais cool, groovy (funk, house, *Oye Como Va*, *So What*) |
| Plutôt sombre | **Éolien** = mineur (*Aeolian*) | La [▶](#melodie=~La2,La3,Si,Do,Ré,Mi,Fa,Sol,La) | 0 2 3 5 7 8 10 | — | mélancolique, introspectif |
| Sombre | **Phrygien** (*Phrygian*) | Mi [▶](#melodie=~Mi3,Mi4,Fa,Sol,La,Si,Do,Ré,Mi) | 0 **1** 3 5 7 8 10 | ♭2 | sombre, menaçant, espagnol, metal, **techno** |
| Très sombre | **Locrien** (*Locrian*) | Si [▶](#melodie=~Si2,Si3,Do,Ré,Mi,Fa,Sol,La,Si) | 0 1 3 5 **6** 8 10 | ♭5 | instable, sans fond (rarement utilisé seul) |

> **Comment « entendre » un mode** : chaque mode, c'est la gamme majeure ou mineure **avec une seule note piment** (la colonne « note caractéristique »). Pour faire sonner un mode, il faut insister sur cette note : c'est elle qui porte la couleur. Sans elle, le dorien sonne juste comme du mineur.

**À essayer** : garder **une seule note de basse** tenue (un bourdon, *drone*), par exemple un Ré grave, et improviser uniquement sur les touches blanches : on est en Ré dorien. [▶ Ré dorien](#melodie=~Ré2,Ré4,Mi,Fa,Sol,La,Si,Do,Ré,Do,La,Si,Ré) En changeant la basse pour Mi, on passe en Mi phrygien. [▶ Mi phrygien](#melodie=~Mi2,Mi4,Fa,Sol,La,Si,Do,Ré,Mi,Ré,Si,Do,Mi) Mêmes touches, autre monde. C'est la manière la plus rapide de « sentir » les modes, et c'est exactement ce qu'on fait en musique électronique avec une ligne de basse qui ne bouge pas.

### 4.3 La pentatonique : la gamme où rien ne sonne faux

En reprenant la gamme majeure et en **retirant les deux aimantées** (le 4 et le 7) :

```
   Majeur       :   1    2    3    4    5    6    7
   Rôle         :   M    F    H    A    P    F    A
   Pentatonique :   1    2    3    ·    5    6    ·

   (M maison, F flottante, H humeur, A aimantée, P pilier)
                                ↑               ↑
                    on retire les deux notes à un demi-ton d'une note stable
```

**Résultat** : il n'y a plus **aucun demi-ton** dans la gamme. Aucune note ne « frotte », aucune ne réclame impérativement de bouger. Ces 5 notes peuvent se jouer dans n'importe quel ordre, sur n'importe quel accord de la tonalité : ça sonne toujours bien. C'est aussi les **5 quintes consécutives** du niveau 1.5 (Do Sol Ré La Mi).

**Pentatonique majeure** (*major pentatonic*) : **0 2 4 7 9** [▶](#melodie=Do,Ré,Mi,Sol,La,Do5). **Pentatonique mineure** (*minor pentatonic*) : **0 3 5 7 10** (mêmes notes, maison sur le 6e degré) [▶](#melodie=La3,Do,Ré,Mi,Sol,La).

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Do pentatonique majeure | C | D | E | G | A |
| La pentatonique mineure | A | C | D | E | G |
| Touches noires (Fa# penta. maj. / Ré# penta. min.) | F# | G# | A# | C# | D# |

**Le cadeau du clavier** : les 5 touches noires forment une pentatonique. [▶](#melodie=~Fa#2,Fa#4,Sol#,La#,Do#,Ré#,Fa#,Ré#,Do#,La#,Fa#) Avec un accord de Fa# ou de Ré#m tenu à la main gauche, une improvisation **uniquement sur les touches noires** ne peut pas sonner faux. C'est le meilleur exercice de première semaine.

#### 4.3.1 La note bleue

En ajoutant à la pentatonique mineure **un seul** demi-ton chromatique, le **♭5** (Ré# en La), on obtient la **gamme blues** (*blues scale*) : **0 3 5 6 7 10**. [▶](#melodie=La3,Do,Ré,Ré#,Mi,Sol,La) Ce ♭5 est un passage, une note qu'on frôle en glissant, jamais une note sur laquelle on s'attarde. C'est le « cri » du blues.

### 4.4 Ce qu'il faut retenir du niveau 4

- Mêmes notes + autre maison = autre humeur. La mineur = Do majeur vu depuis La.
- Mineur = 0 2 3 5 7 8 10. En mineur, jouer V majeur avant de revenir à i.
- Modes = échelle de luminosité, une note change à chaque cran. Dorien = mineur groovy, phrygien = sombre.
- Pentatonique = gamme sans les notes aimantées : rien ne sonne faux.

---

## NIVEAU 5 — Mélodie et rythme

### 5.1 Une mélodie, c'est une ligne qui raconte une tension

Une mélodie efficace alterne **appuis** et **déplacements**. Sur les temps forts, l'oreille veut des notes de l'accord en cours (maison, pilier, humeur : stables). Entre les appuis, on peut passer par n'importe quelle note : elle sera entendue comme un mouvement, pas comme une erreur.

**Les 6 principes qu'appliquent les mélodistes instinctifs :**

1. **Les notes de l'accord sur les temps forts**, les autres en passage. Une note « fausse » sur un temps faible qui se résout vers une note de l'accord devient une note *expressive*.
2. **Surtout des pas, quelques sauts.** La majorité des mouvements se font par notes voisines (*steps*). Un grand saut (*leap*) attire l'attention ; on le « compense » souvent en revenant par pas dans l'autre direction.
3. **Un contour, un sommet.** Une phrase a une forme (monte puis descend, arche, vague). La note la plus haute est le **climax** : à placer une seule fois, à un moment important.
4. **Question / réponse** (*call and response*). Phrase 1 finit en suspens (sur le 2, le 5 ou le 7 : flottante, pilier ou aimantée), phrase 2 répond et finit sur la tonique (maison). C'est la conversation à la base des chansons, du blues, et des motifs de synthé en techno.
5. **Répéter, puis varier.** Le cerveau aime reconnaître. Il s'agit de répéter un motif court (*motif*, *hook*), puis de changer un seul élément : une note, un rythme, la fin.
6. **Le rythme compte plus que les hauteurs.** La même suite de notes avec un rythme différent devient une autre mélodie. À l'inverse, un bon rythme rend mémorable une mélodie sur 2 notes.

```
  Phrase "question"                           Phrase "réponse"
  Mi  Sol  La  Sol  Mi  Ré  · ·    │   Mi  Sol  La  Sol  Mi  Ré  Do · ·
  H   P    F   P    H   F   ?      │   H   P    F   P    H   F   M
                       ↑ suspendu │                          ↑ résolu
  (H humeur, P pilier, F flottante, M maison)
```

[▶ question](#melodie=Mi,Sol,La,Sol,Mi,Ré) [▶ réponse](#melodie=Mi,Sol,La,Sol,Mi,Ré,Do)

### 5.2 L'arpège : un accord étalé dans le temps

Un accord **plaqué** (*block chord*) donne toutes les notes en même temps : un bloc vertical. Un **arpège** (*arpeggio*, de l'italien *arpeggiare*, « jouer de la harpe ») les égrène une par une : le même contenu harmonique devient une ligne **mélodique et rythmique**.

```
  Accord plaqué :          Arpège montant :         Arpège en motif :
     Sol                                  Sol             Sol     Sol
     Mi            →            Mi              →     Mi      Mi
     Do                  Do                       Do              Do
  (tout en même temps)   (l'un après l'autre)     (motif rythmique répétitif)
```

[▶ accord plaqué](#accords=Do4+Mi4+Sol4) [▶ arpège montant](#melodie=Do,Mi,Sol@0.3) [▶ arpège en motif](#melodie=Do,Mi,Sol,Mi,Do,Mi,Sol,Mi,Do@0.2)

Exemples célèbres : le début de la *Sonate au clair de lune* de Beethoven ; l'introduction à la guitare de *Hallelujah* par Jeff Buckley.

#### 5.2.1 L'arpégiateur (*arpeggiator*)

C'est un module (sur la plupart des synthés et claviers maîtres, ou en plugin dans le DAW) qui **automatise l'arpège** :

1. Un accord est maintenu au clavier (par exemple Do-Mi-Sol).
2. L'arpégiateur joue les notes en boucle, à une vitesse calée sur le tempo (*rate* : 1/8, 1/16…).
3. Le **motif** est choisi parmi :
    - **Up** : Do Mi Sol Do Mi Sol…
    - **Down** : Sol Mi Do Sol Mi Do…
    - **Up/Down** (ou *Inclusive/Exclusive*) : aller-retour
    - **Random** : ordre aléatoire
    - **Octave range** : répète sur 1, 2, 3 octaves
    - **Gate** : durée de chaque note (court = staccato, long = legato)

> **Pourquoi c'est un outil de composition puissant** : l'arpégiateur transforme la **théorie des accords** en **mélodie automatique**. En changeant d'accord, la mélodie suit la progression harmonique d'elle-même. Une progression I–V–vi–IV arpégiée en 1/16 donne instantanément un motif de trance ou de synthwave. [▶ I–V–vi–IV arpégée](#arpege=C,G,Am,F,C,G,Am,F)

### 5.3 Le rythme : la gravité dans le temps

Le rythme est le même phénomène que l'harmonie, mais dans le temps : il y a des **instants stables** (les temps forts) et des **instants de tension** (entre les temps). Le corps cherche la pulsation comme l'oreille cherche la tonique.

| Concept FR | EN | Ce que c'est vraiment |
|---|---|---|
| Pulsation | *beat*, *pulse* | Le battement régulier sur lequel on tape du pied |
| Tempo | *tempo*, BPM | La vitesse de ce battement (techno : 125-140 BPM ; house : 120-128) |
| Mesure | *bar*, *measure* | Un groupe de pulsations (4 en général) : l'unité qu'on répète |
| Métrique | *time signature* | Combien de temps par mesure : **4/4** (quasi toute la pop et l'électro), 3/4 (valse), 6/8 (balancé) |
| Subdivision | *subdivision* | Le découpage d'un temps : croches (1/8), doubles croches (1/16) |
| Syncope | *syncopation* | Accentuer *entre* les temps : crée du rebond, du groove |
| Swing / shuffle | *swing* | Retarder légèrement les subdivisions paires : ça « balance » |
| Groove | *groove* | La somme des micro-décalages et accents qui donnent envie de bouger |

#### 5.3.1 La grille de 16 pas (ce qu'on voit dans un séquenceur)

Une mesure de 4/4 découpée en **16 doubles croches**. Le chiffre de chaque temps tombe sur les pas 1, 5, 9, 13.

```
  Pas :      1 . . . 5 . . . 9 . . . 13. . .
  Temps :    1       2       3       4
             │       │       │       │
  Kick     : ■ · · · ■ · · · ■ · · · ■ · · ·    "four on the floor" : un coup par temps (la maison rythmique)
  Clap     : · · · · ■ · · · · · · · ■ · · ·    sur 2 et 4 : le "contretemps" qui fait respirer
  Hi-hat   : · · ■ · · · ■ · · · ■ · · · ■ ·    entre les temps (off-beat) : tension, propulsion
  Basse    : · · ■ ■ · · ■ · · ■ · ■ · · ■ ·    syncopée : remplit les trous du kick
```

**Pourquoi ce motif hypnotise** : le kick sur chaque temps est **stable** (comme la tonique). Le hi-hat sur les contretemps est **instable** (comme une sensible) : il tire vers le temps suivant. L'alternance stable/instable crée un mouvement perpétuel.

#### 5.3.2 Polyrythmie et motifs « qui tournent »

Une astuce très utilisée en techno : un motif de **3 pas** répété sur une grille de **16**. Comme 16 n'est pas divisible par 3, le motif se décale par rapport au kick à chaque répétition et ne retombe « à sa place » qu'au bout de 3 mesures. L'oreille perçoit une évolution permanente alors que rien ne change.

```
  Grille   : 1 . . . 2 . . . 3 . . . 4 . . . │1 . . . 2 . . .
  Motif /3 : ■ · · ■ · · ■ · · ■ · · ■ · · ■ │· · ■ · · ■ · ·   ← l'accent glisse
```

### 5.4 Ce qu'il faut retenir du niveau 5

- Mélodie : notes de l'accord sur les temps forts, pas plutôt que sauts, question/réponse, répétition + variation.
- Arpège = accord étalé dans le temps ; l'arpégiateur en fait un générateur de mélodies.
- Le rythme suit la même logique de tension/détente que l'harmonie : temps forts stables, contretemps tendus.

---

## NIVEAU 6 — La carte : le cercle des quintes

### 6.1 Ce que c'est vraiment

La chaîne de quintes du niveau 1.5, **refermée en cercle** (12 quintes ≈ retour au départ), donne le cercle des quintes. Chaque position est une tonalité. Deux voisines sur le cercle partagent **6 notes sur 7** : elles ne diffèrent que d'une seule note.

```
                              C  (Am)
                    F  (Dm)            G  (Em)
                                                      ← sens horaire : +1 dièse (#)
           B♭ (Gm)                              D  (Bm)

        E♭ (Cm)        ↺ quarte     quinte ↻        A  (F#m)

           A♭ (Fm)                              E  (C#m)

                    D♭ (B♭m)           B  (G#m)
                              F#/G♭ (D#m/E♭m)

        Lettre externe = tonalité majeure · (entre parenthèses) = son relatif mineur
```

| Tonalité majeure | Altérations | Notes changées par rapport à Do |
|---|---|---|
| C | 0 | — |
| G | 1 # | F# |
| D | 2 # | F#, C# |
| A | 3 # | F#, C#, G# |
| E | 4 # | F#, C#, G#, D# |
| F | 1 ♭ | B♭ |
| B♭ | 2 ♭ | B♭, E♭ |
| E♭ | 3 ♭ | B♭, E♭, A♭ |

### 6.2 À quoi ça sert concrètement

1. **Trouver les accords d'une tonalité d'un coup d'œil** : il suffit de prendre la tonalité et ses deux voisines. En Do : **F – C – G** sont les accords majeurs (IV, I, V), et leurs relatifs **Dm – Am – Em** sont les mineurs (ii, vi, iii). Les 6 accords principaux d'une tonalité sont **une part de 3 cases** du cercle.

```
            F     C     G          ← IV   I   V    (majeurs)
           Dm    Am    Em          ← ii   vi  iii  (mineurs)
```

2. **Comprendre pourquoi les progressions fonctionnent** : en tournant dans le sens **anti-horaire** (vers la gauche), on descend de quinte, comme V → I. La progression jazz **ii – V – I** (Dm → G → C) [▶](#accords=Dm,G,C), c'est juste trois pas anti-horaires : la musique « tombe » vers la tonique comme une bille dans un entonnoir.

3. **Changer de tonalité en douceur** (*modulation*) : passer vers une tonalité voisine ne change qu'une note, l'oreille suit sans effort. Passer à l'opposé du cercle (Do → Fa#) est un choc maximal.

4. **Mixer harmoniquement** (DJ, *harmonic mixing*) : la « roue Camelot » des DJ est exactement le cercle des quintes renuméroté. Deux morceaux voisins sur le cercle se mélangent sans dissonance.

---

## NIVEAU 7 — Vers la complexité : couleurs avancées

### 7.1 Continuer à empiler : 7e, 9e, 11e, 13e

Un accord se construit en prenant une note sur deux. Pourquoi s'arrêter à trois notes ? L'empilement peut continuer :

```
  Empilement de tierces sur Do (en restant dans Do majeur) :

  Do   Mi   Sol   Si   Ré   Fa   La   │  Do
   1    3    5     7    9   11   13   │  15 = 1 (on retombe sur la racine, 2 octaves plus haut)
  └─ triade ─┘
  └──── accord de 7e ───┘
  └────────── accord de 9e ──────┘
  └───────────── 11e ──────────────┘
  └──────────────── 13e ─────────────────┘   = les 7 notes de la gamme, empilées !
```

Une 9e, c'est le 2e degré une octave plus haut (9 = 2 + 7) ; une 11e = le 4e ; une 13e = le 6e. Un accord de 13e contient **toute la gamme**. C'est ce qu'il y a derrière le son « riche » du jazz : on ne fait pas plus que de faire entendre plus de notes de la gamme en même temps, organisées par tierces.

#### 7.1.1 Les 4 accords de septième essentiels

| Accord | Notation | Formule | En Do | Couleur | Où il vit |
|---|---|---|---|---|---|
| Majeur 7 | **Cmaj7** (ou CΔ) [▶](#accords=Cmaj7) | 0 4 7 **11** | Do Mi Sol Si | rêveur, élégant, lounge | I et IV en majeur |
| Mineur 7 | **Cm7** [▶](#accords=Cm7) | 0 3 7 **10** | Do Mi♭ Sol Si♭ | doux, soul, deep house | ii, iii, vi |
| Septième de dominante | **C7** [▶](#accords=C7,F) | 0 4 7 **10** | Do Mi Sol Si♭ | tendu, bluesy, veut résoudre | V |
| Demi-diminué | **Cm7♭5** (ou Cø) [▶](#accords=Cm7♭5) | 0 3 6 10 | Do Mi♭ Sol♭ Si♭ | sombre, interrogatif | vii, ii en mineur |

**En Do majeur, les accords de 7e** : Cmaj7 – Dm7 – Em7 – Fmaj7 – G7 – Am7 – Bm7♭5. [▶](#accords=Cmaj7,Dm7,Em7,Fmaj7,G7,Am7,Bm7♭5@0.9)

> **Pour la musique électronique** : les accords **m7** et **m9** (0 3 7 10 14) sont le son des « *chord stabs* » de la deep house, de la techno de Detroit et de la dub techno. Un seul accord m9 joué court, avec un filtre et un delay, peut porter un morceau entier. [▶ m9](#accords=Am9,Am9,Dm9,Am9@0.5)

#### 7.1.2 Les accords « suspendus » et « add »

| Accord | Formule | Ce qui se passe |
|---|---|---|
| **sus2** [▶](#accords=Csus2,C) | 0 2 7 | On remplace la tierce par le 2 : ni majeur ni mineur, ouvert, moderne |
| **sus4** [▶](#accords=Csus4,C) | 0 5 7 | On remplace la tierce par le 4 (aimantée) : tension qui veut redescendre sur la tierce |
| **add9** [▶](#accords=C,Cadd9) | 0 4 7 14 | Majeur + la 9e sans la 7e : brillant, pop, « cristallin » |

Les accords **sus** retirent la tierce (la note de l'humeur). Ils sont donc émotionnellement **ambigus**, ce qui les rend précieux pour créer de l'attente ou un climat neutre et planant.

#### 7.1.3 Le jazz en une idée : les notes-guides

En jazz, les notes les plus importantes d'un accord de 7e ne sont ni la fondamentale ni la quinte (la basse joue souvent la première, et la quinte ne dit rien), mais la **3** (l'humeur) et la **7** (la tension). Les pianistes jouent souvent seulement ces deux notes (*shell voicings*, *guide tones*), et dans un ii–V–I elles bougent d'un demi-ton ou restent sur place :

```
            Dm7      G7       Cmaj7
   7e  :    Do   →   Si   →   Si        (le Do glisse d'un demi-ton)
   3ce :    Fa   →   Fa   →   Mi        (le Fa reste, puis glisse)
```

[▶ ii–V–I complet](#accords=Dm7,G7,Cmaj7) [▶ basse + notes-guides seules](#accords=Ré3+Do4+Fa4,Sol2+Si3+Fa4,Do3+Si3+Mi4)

Deux notes qui bougent à peine, et toute l'harmonie est là.

### 7.2 L'emprunt modal : voler des accords au mineur

Une tonalité n'est pas une prison. Il est possible, ponctuellement, d'**emprunter un accord à la tonalité parallèle** (même tonique, mode opposé). En Do majeur, on vole des accords à Do mineur : ils apportent une ombre soudaine, une nostalgie.

**Emprunt modal** (*modal interchange*, *borrowed chords*).

| Accord emprunté | En Do majeur | Effet | Usage typique |
|---|---|---|---|
| **iv** (mineur au lieu de IV) | **Fm** | nostalgie, émotion soudaine | C – F – **Fm** – C : le « soupir » des ballades [▶](#accords=C,F,Fm,C) |
| **♭VII** | **B♭** | rock, héroïque, décontracté | C – B♭ – F – C (rock classique) [▶](#accords=C,B♭,F,C) |
| **♭VI** | **A♭** | cinématographique, grandiose | **A♭ – B♭ – C** : la « fanfare de victoire » (jeux vidéo, films) [▶](#accords=A♭,B♭,C@1.3) |
| **♭III** | **E♭** | puissant, inattendu | rock, musique de film [▶](#accords=C,E♭,F,C) |

### 7.3 Les dominantes secondaires : créer une tension vers n'importe quel accord

Le mécanisme V → I est si puissant qu'on peut l'appliquer **à n'importe quel accord de la tonalité**, le temps d'un instant. Pour « annoncer » un accord X, on joue l'accord majeur (ou 7) situé une quinte au-dessus de X.

**Dominante secondaire** (*secondary dominant*), notée **V/X** (« cinq de X »).

```
   En Do majeur, pour mettre en valeur G (V) :
   C  →  D7  →  G  →  C
          ↑
       V/V : le Ré devrait être mineur (Dm) dans Do majeur.
       En le rendant majeur, on crée un Fa# = une sensible temporaire vers Sol.
```

[▶ avec Dm](#accords=C,Dm,G,C) [▶ avec D7](#accords=C,D7,G,C)

| Cible | Dominante secondaire | Note étrangère ajoutée |
|---|---|---|
| Dm (ii) | **A7** | Do# |
| Em (iii) | **B7** | Ré# |
| F (IV) | **C7** | Si♭ |
| G (V) | **D7** | Fa# |
| Am (vi) | **E7** | Sol# |

C'est le secret de beaucoup de progressions qui sonnent « riches » sans qu'on sache pourquoi : C – **E7** – Am – F. L'accord E7 crée un frisson avant le mineur. [▶ avec Em](#accords=C,Em,Am,F) [▶ avec E7](#accords=C,E7,Am,F)

### 7.4 La substitution tritonique (aperçu)

G7 contient le triton Si–Fa. Un autre accord contient exactement le même triton : **D♭7** (Ré♭ Fa La♭ Do♭=Si). Les deux ont donc la même tension et peuvent se remplacer. Résultat : au lieu de Dm7 – G7 – C, on joue Dm7 – **D♭7** – C, et la basse descend par demi-tons (Ré → Ré♭ → Do). [▶ Dm7 G7 C](#accords=Dm7,G7,Cmaj7) [▶ Dm7 D♭7 C](#accords=Dm7,D♭7,Cmaj7) C'est un des sons signature du jazz.

### 7.5 La modulation : changer de maison

Changer de tonalité en cours de morceau = déplacer le centre de gravité. Trois techniques, de la plus douce à la plus brutale :

1. **Accord pivot** : utiliser un accord commun aux deux tonalités (Am est vi en Do et ii en Sol), puis jouer le V de la nouvelle tonalité.
2. **Par dominante** : jouer directement le V7 de la nouvelle tonalité. L'oreille accepte la nouvelle maison.
3. **Modulation directe** : saut brusque, typiquement **un ton plus haut** pour le dernier refrain (le fameux « *truck driver's gear change* » de la pop). Énergie garantie, subtilité nulle.

---

## NIVEAU 8 — Pratique : produire avec tout ça

### 8.1 Recette pour composer un morceau en 30 minutes (DAW + clavier)

```mermaid
flowchart TD
    A["1. Choisir une tonalité et une humeur<br/>ex. La mineur (sombre) ou Do majeur (lumineux)"] --> B["2. Activer le 'scale lock' / mode gamme<br/>du clavier ou du piano roll"]
    B --> C["3. Écrire 4 accords, 1 par mesure<br/>ex. i – VI – III – VII = Am F C G"]
    C --> D["4. Basse : la fondamentale de chaque accord<br/>puis la rythmer (syncopes)"]
    D --> E["5. Mélodie : pentatonique de la tonalité<br/>notes de l'accord sur les temps forts"]
    E --> F["6. Arpégiateur sur les accords<br/>pour un motif automatique"]
    F --> G["7. Varier : changer 1 accord, 1 note,<br/>retirer des éléments puis les réintroduire"]
    classDef step fill:#2c3e50,color:#fff,stroke:#1a252f
    class A,B,C,D,E,F,G step
```

**Le *scale lock*** (ou *scale mode*, *chord mode*) est présent sur la plupart des claviers maîtres récents et des DAW : il « aimante » les touches sur les notes de la gamme choisie. Ce n'est pas de la triche, c'est exactement ce que font les musiciens expérimentés mentalement. À utiliser pour explorer, puis à désactiver pour apprendre où sont les notes.

### 8.2 La théorie appliquée à la techno et à l'électronique

La techno utilise la théorie différemment : peu d'accords, beaucoup de **répétition**, et la tension se crée surtout par le **son** et le **rythme** plutôt que par l'harmonie.

| Principe | Ce qui se passe vraiment | Comment l'appliquer |
|---|---|---|
| **Un seul centre, longtemps** | La tonique est martelée, pas de progression : on vit dans la maison | Basse sur une note (le *root*), éventuellement l'octave et la quinte |
| **Modes sombres** | Mineur, **phrygien** (♭2 = menace), **dorien** (mineur groovy) | Motif de basse 1 → ♭2 → 1 = phrygien instantané [▶](#melodie=Mi2,Mi2,Fa2,Mi2,Mi2,Mi2,Fa2,Mi2@0.25) |
| **Accorder le kick** | Le kick a une hauteur ! S'il n'est pas sur la tonique, il frotte avec la basse | Accorde le kick sur la tonique ou la quinte |
| **Chord stab** | Un seul accord riche (m7, m9, sus) répété, filtré, avec delay | Dub techno / Detroit : un m9 suffit |
| **Tension par le timbre** | Ouvrir un filtre = révéler des harmoniques = augmenter l'énergie | Automation de *cutoff*, *resonance* : c'est la « dominante » |
| **Tension par la soustraction** | Retirer le kick = suspendre la gravité rythmique ; le retour = résolution | Breakdown → drop : c'est un V → I rythmique |
| **Polymétrie** | Motifs de 3, 5 ou 7 pas sur une grille de 16 | Évolution perpétuelle sans changer de notes |
| **Call and response** | Deux motifs qui se répondent | Synthé 1 pose la question, synthé 2 répond |
| **Drone** | Une note tenue sous tout le morceau définit la tonalité et le mode | Bourdon + mélodie sur touches blanches = modes (niveau 4.2) |

> **Le parallèle clé** : en pop, on crée la tension avec les **accords** (aller vers V). En techno, on la crée avec le **filtre**, la **densité** et le **rythme** (le *build-up*), puis on la résout avec le **retour du kick**. La logique est identique : tension → résolution. Seul l'outil change.

### 8.3 Plan d'apprentissage progressif

| Semaine | Objectif | Exercices concrets |
|---|---|---|
| **1** | Le clavier et la gravité | Repérer toutes les notes sur le clavier. Jouer la gamme de Do et s'arrêter sur le Si : ressentir le manque. Improviser sur les touches noires avec un accord tenu. |
| **2** | La gamme majeure partout | Construire la gamme majeure (T T ½ T T T ½) sur Sol, Ré, La, Fa. Dans le piano roll, dessiner 0 2 4 5 7 9 11 depuis plusieurs notes. |
| **3** | Les accords | Jouer les 7 accords de Do majeur (une note sur deux), puis ceux de La majeur. Chanter la tierce : entendre la différence majeur/mineur. |
| **4** | Les 4 accords magiques | I–V–vi–IV dans 3 tonalités. Main gauche = basse, main droite = renversements proches. Reconnaître cette progression dans 5 morceaux appréciés. |
| **5** | Mélodie | Sur une boucle I–V–vi–IV, improviser avec la pentatonique. Écrire un motif question/réponse de 2 mesures. |
| **6** | Le mineur et les modes | Bourdon de Ré + touches blanches (dorien), bourdon de Mi (phrygien). Écrire une boucle techno en La phrygien. |
| **7** | Rythme et arpèges | Programmer kick/clap/hats sur 16 pas. Arpégiateur sur la progression. Essayer un motif de 3 pas sur 16. |
| **8** | Couleur | Remplacer les triades par des 7e (maj7, m7). Ajouter un emprunt (Fm en Do). Essayer un ii–V–I. |
| **Ensuite** | Analyser | Prendre un morceau apprécié : trouver la tonalité (quelle note sonne comme la maison ?), puis les accords. C'est le meilleur professeur. |

> **Méthode d'écoute active** : pour trouver la tonalité d'un morceau, on joue une note grave au clavier et on cherche celle qui « sonne comme la maison » sur la fin des phrases. Ensuite, on essaie les accords I, IV, V, vi de cette tonalité : 80 % de la pop utilise uniquement ceux-là.

---

## 9 — Antisèche (cheat sheet)

### 9.1 Gammes (en demi-tons depuis la tonique = cases du piano roll)

| Gamme | Formule | Intervalles | Couleur |
|---|---|---|---|
| Majeure (ionien) [▶](#melodie=~Do3,Do4,Ré,Mi,Fa,Sol,La,Si,Do) | 0 2 4 5 7 9 11 | T T ½ T T T ½ | lumineux |
| Mineure naturelle (éolien) [▶](#melodie=~Do3,Do4,Ré,Mi♭,Fa,Sol,La♭,Si♭,Do) | 0 2 3 5 7 8 10 | T ½ T T ½ T T | mélancolique |
| Mineure harmonique [▶](#melodie=~Do3,Do4,Ré,Mi♭,Fa,Sol,La♭,Si,Do) | 0 2 3 5 7 8 11 | T ½ T T ½ 1½ ½ | dramatique, « oriental » |
| Pentatonique majeure [▶](#melodie=~Do3,Do4,Ré,Mi,Sol,La,Do) | 0 2 4 7 9 | — | rien ne sonne faux, folk, pop |
| Pentatonique mineure [▶](#melodie=~Do3,Do4,Mi♭,Fa,Sol,Si♭,Do) | 0 3 5 7 10 | — | rock, blues, riffs |
| Blues [▶](#melodie=~Do3,Do4,Mi♭,Fa,Fa#,Sol,Si♭,Do) | 0 3 5 6 7 10 | — | cri, rugosité |
| Dorien [▶](#melodie=~Do3,Do4,Ré,Mi♭,Fa,Sol,La,Si♭,Do) | 0 2 3 5 7 9 10 | — | mineur groovy |
| Phrygien [▶](#melodie=~Do3,Do4,Ré♭,Mi♭,Fa,Sol,La♭,Si♭,Do) | 0 1 3 5 7 8 10 | — | sombre, techno, flamenco |
| Lydien [▶](#melodie=~Do3,Do4,Ré,Mi,Fa#,Sol,La,Si,Do) | 0 2 4 6 7 9 11 | — | rêveur, magique |
| Mixolydien [▶](#melodie=~Do3,Do4,Ré,Mi,Fa,Sol,La,Si♭,Do) | 0 2 4 5 7 9 10 | — | majeur décontracté, rock |
| Locrien [▶](#melodie=~Do3,Do4,Ré♭,Mi♭,Fa,Sol♭,La♭,Si♭,Do) | 0 1 3 5 6 8 10 | — | instable |

### 9.2 Accords

| Accord | Notation | Formule |
|---|---|---|
| Majeur | C [▶](#accords=C@1.6) | 0 4 7 |
| Mineur | Cm [▶](#accords=Cm@1.6) | 0 3 7 |
| Diminué | C° / Cdim [▶](#accords=C°@1.6) | 0 3 6 |
| Augmenté | C+ / Caug [▶](#accords=C+@1.6) | 0 4 8 |
| Sus2 | Csus2 [▶](#accords=Csus2@1.6) | 0 2 7 |
| Sus4 | Csus4 [▶](#accords=Csus4@1.6) | 0 5 7 |
| Power chord | C5 [▶](#accords=C5@1.6) | 0 7 (12) |
| Majeur 7 | Cmaj7 [▶](#accords=Cmaj7@1.6) | 0 4 7 11 |
| Septième de dominante | C7 [▶](#accords=C7@1.6) | 0 4 7 10 |
| Mineur 7 | Cm7 [▶](#accords=Cm7@1.6) | 0 3 7 10 |
| Demi-diminué | Cm7♭5 / Cø [▶](#accords=Cm7♭5@1.6) | 0 3 6 10 |
| Diminué 7 | C°7 [▶](#accords=C°7@1.6) | 0 3 6 9 |
| Add9 | Cadd9 [▶](#accords=Cadd9@1.6) | 0 4 7 14 |
| Mineur 9 | Cm9 [▶](#accords=Cm9@1.6) | 0 3 7 10 14 |
| Majeur 9 | Cmaj9 [▶](#accords=Cmaj9@1.6) | 0 4 7 11 14 |

### 9.3 Accords d'une tonalité

| | I | ii | iii | IV | V | vi | vii° |
|---|---|---|---|---|---|---|---|
| **Majeur (triades)** | Maj | min | min | Maj | Maj | min | dim |
| **Majeur (7e)** | maj7 | m7 | m7 | maj7 | 7 | m7 | m7♭5 |

| | i | ii° | ♭III | iv | v (ou **V**) | ♭VI | ♭VII |
|---|---|---|---|---|---|---|---|
| **Mineur** | min | dim | Maj | min | min (Maj en harmonique) | Maj | Maj |

### 9.4 Progressions à connaître par cœur

- **I – V – vi – IV** (pop universelle) [▶](#accords=C,G,Am,F)
- **vi – IV – I – V** (pop mélancolique / épique) [▶](#accords=Am,F,C,G)
- **I – vi – IV – V** (années 50, ballade) [▶](#accords=C,Am,F,G)
- **ii – V – I** (jazz) [▶](#accords=Dm,G,C)
- **I – IV – V** (blues, rock) [▶](#accords=C,F,G,C)
- **i – ♭VI – ♭III – ♭VII** (mineur épique, EDM) [▶](#accords=Am,F,C,G)
- **i – ♭VII – ♭VI – V** (andalouse, flamenco) [▶](#accords=Am,G,F,E)
- **♭VI – ♭VII – I** (victoire, fanfare) [▶](#accords=A♭,B♭,C@1.3)

---

## 10 — Glossaire français / anglais

| Français | English | En une phrase |
|---|---|---|
| Accord | Chord | Plusieurs notes jouées ensemble, construites en tierces |
| Accord plaqué | Block chord | Toutes les notes en même temps |
| Altération | Accidental | # ou ♭ |
| Arpège | Arpeggio | Notes d'un accord jouées l'une après l'autre |
| Armure | Key signature | Les altérations fixes d'une tonalité |
| Bémol | Flat (♭) | Un demi-ton plus bas |
| Bourdon | Drone | Note tenue en continu |
| Cadence | Cadence | Enchaînement qui ponctue une phrase |
| Cercle des quintes | Circle of fifths | Les 12 tonalités rangées par quintes |
| Consonance / dissonance | Consonance / dissonance | Douceur / rugosité de deux notes ensemble |
| Degré | Scale degree | Position d'une note dans la gamme (1 à 7) |
| Demi-ton | Half step / semitone | Le plus petit pas (deux touches voisines) |
| Dièse | Sharp (#) | Un demi-ton plus haut |
| Dominante | Dominant | Le 5e degré / l'accord de tension (V) |
| Emprunt modal | Modal interchange | Utiliser un accord de la tonalité parallèle |
| Fondamentale | Root | La note qui donne son nom à l'accord |
| Gamme | Scale | Suite de notes définie par une formule d'écarts |
| Harmonique | Harmonic / overtone | Fréquence multiple contenue dans un son |
| Intervalle | Interval | Distance entre deux notes |
| Mesure | Bar / measure | Groupe de temps répété |
| Mode | Mode | Une gamme vue depuis une autre note de départ |
| Modulation | Modulation / key change | Changement de tonalité |
| Octave | Octave | Fréquence × 2, « même note » |
| Progression d'accords | Chord progression | Suite d'accords |
| Quinte | Fifth | 7 demi-tons, rapport 3:2 |
| Relatif mineur | Relative minor | Tonalité mineure avec les mêmes notes (6e degré) |
| Renversement | Inversion | Accord dont la note la plus grave n'est pas la fondamentale |
| Sensible | Leading tone | 7e degré, à un demi-ton de la tonique |
| Sous-dominante | Subdominant | 4e degré / accord de départ (IV) |
| Syncope | Syncopation | Accent placé entre les temps |
| Tempérament égal | Equal temperament | Octave divisée en 12 demi-tons identiques |
| Tierce | Third | 3 ou 4 demi-tons ; définit majeur/mineur |
| Ton | Whole step | 2 demi-tons |
| Tonalité | Key | Système de gravité autour d'une tonique |
| Tonique | Tonic | La note « maison » |
| Triade | Triad | Accord de 3 notes (1-3-5) |
| Triton | Tritone | 6 demi-tons, intervalle le plus instable |

---

## 11 — Pour aller plus loin (sources citées dans les notes)

- *Learn music theory in half an hour* — survol express
- *Jazz Theory Explained in 20 Minutes* — empilement de tierces, ii–V–I
- *Music Theory for Techno* — application électronique
- *7 super common chord progressions and why they work* — les progressions du niveau 3
- *The Physics Of Dissonance* — battements et harmoniques du niveau 1
- *L'origine du nom des notes de musique* — Guido d'Arezzo
- Axis of Awesome, [*4 Chord Song*](https://youtu.be/5pidokakU4I) — la démonstration par l'absurde de I–V–vi–IV
- Ressources du clavier Arturia KeyLab MK3 (modes *chord* et *scale*)

---

> **Le mot de la fin.** Tout ce guide se résume à une idée : **la musique est une alternance de tension et de résolution**, sur trois axes : les **hauteurs** (gravité vers la tonique), le **temps** (gravité vers le temps fort) et le **timbre** (fermé/ouvert). Les noms, les chiffres romains et les modes ne sont que des outils pour décrire cette gravité. Les musiciens qui n'ont jamais pris de cours la ressentent ; la théorie permet en plus de la voir.
