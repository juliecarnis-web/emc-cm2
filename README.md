# EMC CM2

Application web d’entraînement en **enseignement moral et civique** pour le CM2. C’est la jumelle de « Histoire CM2 » : même architecture, mêmes modes, même charte. Seuls le logo, la couleur et le contenu changent. La couleur de l’EMC dans la classe est le **gris clair** (#d9dbde) : bandeau, ombres des cartes, cadres. Les boutons et les textes colorés sont en **gris anthracite** (#50565d), parce qu’un texte blanc sur gris clair ne serait pas lisible (contraste 7,4:1 avec l’anthracite).

**État : étapes 1 à 3 faites (appli des élèves, espace enseignant, BEX) ; reste le déploiement avec ton mot de passe.** Les 6 notions sont prêtes : **00** Conflits et messages clairs · **01** Débats à visée philosophique · **02** Droits et devoirs de l’enfant · **03** Égalité, respect et discriminations · **04** Respect du corps, protection, consentement (EVAR) · **05** Citoyenneté numérique.



## Les 4 modes

- **Apprendre** : choix d’une ou plusieurs notions → *Je retiens* (« Je réfléchis : une situation » avec l’image du mémo, « En bref », « Ce que je retiens », les notions clés, « Qui peut aider ? », « À retenir », « Besoin d’aide ? » pour les thèmes sensibles, « Attention au piège ! ») → *Ma méthode* (les 6 ou 7 étapes du mémo) → *Exemple guidé* (raisonnement en 4 étapes) → *À toi de jouer* (5 exercices, coup de pouce, 2 essais, correction, puis 1 tâche « J’écris »).
- **Réviser** : 40 QCM par notion (240 en tout), « À retenir » après chaque réponse, bilan. Les questions jamais vues ou vues il y a le plus longtemps passent d’abord (voir « QCM — mise à jour »). Quand une question s’appuie sur l’image de la leçon, sa miniature s’affiche au-dessus ; on la touche pour l’agrandir.
- **S’entraîner** : séries adaptatives (≥ 80 % → niveau suivant, < 50 % → niveau précédent), réglage **Supports**, réglage **J’écris** (sans / avec 1 tâche sur 5 / seulement), chrono facultatif (jamais sur une tâche d’écriture), bilan, « Refaire mes erreurs ».
- **En classe (TNI)** : plein écran. Le support s’affiche une seule fois, en grand ; les questions des niveaux 1, 2 et 3 sont côte à côte, sur le même support. Modes « Situations, images et leçon », « QCM de la leçon », « Débat et J’écris ». Minuteur, auto-réponse, son, lien de séance, ressources du manuel (🎬, touche R), récapitulatif imprimable.

Application 100 % statique : pas de serveur, pas de compte. **Aucune information personnelle n’est demandée aux élèves** : ils ne tapent jamais leur nom. La progression reste dans le navigateur (`localStorage`, clé `cm2-emc-v1`, différente de celle des autres applications). Les prénoms des situations sont inventés.

## Ce qui est propre à l’EMC

- **Supports** : les 6 illustrations « Je réfléchis » des mémos ; des dialogues, un règlement de classe, des textes officiels (Déclaration de 1789, Convention de 1989 d’après les résumés de l’UNICEF), un message reçu sur une application, des points de vue d’élèves. Trois paliers, indépendants du niveau 1/2/3 : **Une situation à lire**, **Une image à observer**, **Plusieurs points de vue**.
- **Je vois / je suppose / c’est un jugement** : sur chaque image, l’élève classe des phrases. Ce sont les savoir-faire du mémo « Identifier » et « Comprendre et analyser » : relever les faits, les distinguer des jugements.
- **Classements** : fait, émotion, besoin ou jugement (00) ; opinion, argument, exemple ou objection (01) ; droit, devoir ou les deux (02) ; stéréotype, préjugé, discrimination ou inclusion (03) ; accord clair ou pas (04) ; donnée personnelle, indice de fiabilité (05).
- **Situations « Que faire ? »**, avec un message ciblé pour les pièges dangereux (« Tu risques d’être blessé : c’est le rôle d’un adulte »).
- **Questions d’opinion ou de débat : jamais de « bonne réponse » unique.** La réponse affichée s’appelle « **Un exemple de réponse argumentée** », avec l’avertissement « Il n’y a pas une seule bonne réponse : d’autres avis sont possibles ». Les paragraphes sont ① Mon avis et ma raison, ② Un exemple, ③ L’autre point de vue et ma conclusion. Les étoiles que l’élève se donne portent sur **l’argumentation**, jamais sur l’avis : ★ un avis ; ★★ un avis et une raison liée à une règle, un droit ou une valeur ; ★★★ avis, raison, exemple et autre point de vue.
- **Thèmes sensibles** (harcèlement, discriminations, consentement, Internet) : ton bienveillant (« la victime n’est jamais responsable », « tu n’es pas seul »). Un encadré « Besoin d’aide ? » figure dans les notions 02, 03, 04 et 05, avec les numéros officiels, **vérifiés le 9 décembre 2026** :
  - **3018** : harcèlement et cyberharcèlement, gratuit, anonyme et confidentiel, 7 jours sur 7 de 9 h à 23 h, aussi par tchat et appli (info.gouv.fr, 25/09/2026) ;
  - **119** : enfance en danger, gratuit et confidentiel, 24 h sur 24 et 7 jours sur 7, n’apparaît pas sur la facture (solidarites.gouv.fr, 07/11/2025) ;
  - **17 ou 112** : danger immédiat.

## Le programme officiel (vérifié le 9 décembre 2026)

Le programme d’EMC en vigueur au CM2 est celui du **BO n° 24 du 13 juin 2024**, appliqué au CM2 depuis la rentrée 2025. Aucun autre changement n’est annoncé pour le CM2. Le programme d’**EVAR** (BO du 6 février 2025) est en vigueur depuis la rentrée 2025.

**Écarts avec la progression de la classe, signalés seulement (rien n’a été modifié)**, d’après le livret Éduscol CM2 2026 :
- les **symboles de la République** (drapeau, hymne, devise, Marianne, 14 juillet, Union européenne) : **traités dans le projet décroché « Journée de la laïcité » et en histoire** (réponse de l’enseignante, 09/12). Des liens vers ces projets pourront être ajoutés plus tard ;
- l’**éco-citoyenneté** et le droit à un environnement équilibré (Charte de l’environnement) ;
- les atteintes à **nommer** : racisme, antisémitisme, sexisme, xénophobie, homophobie et LGBTphobies (la notion 03 parle des discriminations sans toutes les nommer) ;
- en laïcité : **distinguer croyance, opinion et savoir** ;
- les **devoirs** au sens de la DDHC (respecter les lois, contribuer aux dépenses publiques).

Ce qui est déjà couvert : désinformation (05), harcèlement (02, 05), laïcité et liberté de conscience (02).

## Polices (RGPD)

Aucun appel à Google Fonts : les polices sont dans `public/fonts/` (licence OFL).
- **Playwrite FR Moderne** (titres, consignes, cursive du cahier) : déjà incluse.
- **Andika** (texte, SIL) : regular, gras, italique, gras italique, fournis par l’enseignante le 09/12, avec leur licence (`OFL-Andika.txt`). Rien à télécharger : `npm run polices` ne sert plus que si un fichier venait à manquer.

## Espace enseignant (🔒, mot de passe)

Lien discret « 🔒 Espace enseignant » en bas de chaque page (adresse : `#prof`). Écran de connexion : 👁 pour voir le mot de passe tapé, alerte si la touche Verr. Maj est activée, case « Rester connectée sur cet ordinateur » (à éviter sur un ordinateur partagé ; « 🔒 Verrouiller » l’oublie). Après le mot de passe :
- **Le manuel d’exercices complet** (PDF) : l’ouvrir dans un nouvel onglet, ou le télécharger.
- **Les 30 études documentaires du manuel, sans le QCM** : 00 à 05, 20 à 25, 30 à 35, 40 à 45, 50 à 55 (le chapitre 1, débats, n’en a pas). Tapez « 00, 23, 25 », une plage « 20-25 » ou un chapitre « ch3 », ou cliquez dans la liste. Un numéro inconnu est signalé. L’ordre suit votre sélection ou les numéros.
- **Projeter au TNI** : le support du manuel en grand (🔍 / Z), la consigne, puis les questions une par une (Espace) ou toutes (A). **C** affiche la correction. ← → pour changer d’exercice, F plein écran, Échap pour revenir. Pour une question d’avis, la correction commence par « Exemple de réponse (d’autres avis sont possibles) ». Au TNI, tout tient sans défilement, correction comprise (vérifié pour les 30 exercices en 1920 × 1080) ; le texte ne descend jamais sous 16 px. Une 2ᵉ projection de suite garde le plein écran.
- **Préparer le PDF** (fiches à imprimer à partir de la sélection) : voir ci-dessous.

### Protection : comment ça marche

Le dépôt GitHub est public : tout ce qui est dans `public/` peut être lu par n’importe qui. Le contenu de l’espace enseignant est donc **chiffré** (AES-256-GCM, clé tirée de votre mot de passe par PBKDF2-SHA256, 310 000 itérations) :
- `prive/` contient les originaux : `manuel.pdf`, `manuel.txt` (texte du PDF, pour les tests), `exercices.mjs` (études et corrections), `img/` (les 30 supports du manuel). **Ce dossier n’est jamais envoyé sur GitHub** : il est dans `.gitignore`, et `git ls-files prive` ne doit rien afficher.
- `npm run chiffrer` fabrique `public/prof/` (cle.json, exos.bin, manuel.bin) : publiés, mais illisibles sans le mot de passe. Le mot de passe **s’affiche en clair pendant la frappe**, avec son nombre de caractères ; répondez `o` s’il est exact ; le script vérifie ensuite lui-même qu’il ouvre l’espace (« ✓ Contrôle réussi »). Tapez `clear` après l’avoir noté.
- `npm run verifier` : dit si un mot de passe ouvre la version chiffrée de ce dossier, et si cette version est bien celle envoyée sur GitHub.
- Le mot de passe n’est écrit nulle part : ni dans le code, ni sur GitHub, ni sur Vercel. Si vous l’oubliez, rien n’est perdu : relancez `npm run chiffrer` avec un nouveau mot de passe (les originaux sont dans `prive/`). **Gardez une copie du zip** : supprimer `prive/` ferait perdre les originaux.

L’aperçu publié sur claude.ai utilise un **mot de passe de test** (donné dans la conversation, à ne pas réutiliser) ; le manuel complet n’y est pas inclus (fichier trop lourd). Le zip ne contient pas `public/prof/` : c’est votre commande `npm run chiffrer` qui le crée, avec votre mot de passe.

## Fiches PDF et banque d’exercices (BEX)

« 🖨 Préparer le PDF » propose trois mises en page, à partir des exercices sélectionnés :
- **Fiche A4 portrait, à la suite** (aucun exercice coupé entre deux pages), avec logo et ligne « Prénom / Date », sans correction ;
- **Fiche A4 portrait, un exercice par page**, avec si vous le cochez la correction sur la page qui suit ;
- **Banque d’exercices (BEX)** : une feuille A4 paysage par exercice. **Recto** : l’exercice (étude documentaire seule). **Verso** : ce que l’élève écrit dans son cahier, en cursive bleue (Playwrite FR Moderne, fichier local) sur papier Seyès, titre rouge souligné « EMC : titre de la leçon (n°) » sur la première ligne. Quand l’exercice a des questions d’avis, l’en-tête du verso précise « Questions d’avis : exemples de réponse, d’autres avis sont possibles ». Imprimez en **recto verso, retournement sur le bord court**, échelle 100 %.

**Recto** : support à gauche ou en haut (questions alors sur deux colonnes), choisi automatiquement pour que le support soit le plus grand possible ; texte jamais sous 14 pt ; image jamais sous 150 points par pouce ; aucun débordement ; lignes pour répondre dans la place qui reste (option). **Verso** : une ligne par question, numéro dans la marge ; zoom de ×4 à ×1, jamais en dessous ; lignes posées sur le Seyès ; rien n’est tronqué (un verso qui ne tiendrait pas est signalé). Toutes les questions s’écrivent au verso : le manuel dit « Réponds dans ton cahier » (voir cas 22).

Le format A4 paysage sans marge est imposé par l’app (`@page { size: A4 landscape; margin: 0 }`) et le zoom d’écran de l’aperçu est annulé à l’impression. Dans l’aperçu de claude.ai, l’impression est bloquée : un message l’explique (sur le site, le bouton ouvre la fenêtre d’impression ; choisissez « Enregistrer au format PDF »).

**Champ `cahier`** (dans `prive/exercices.mjs`) : ce que l’élève recopie, en phrases de CM2, quand ce n’est pas la correction `c` (rédigée pour vous). Liste de lignes pour un plan ou un classement.

Tests : `tests/bex.mjs` (lancé par `npm test`) vérifie les 30 versos, la fidélité au texte du manuel (`prive/manuel.txt`, écarts listés et justifiés), les questions d’avis présentées comme des exemples, les lettres d’actions citées (A à F) présentes sur le support, la lecture des sélections, les durées recalculées, la typographie et les fichiers chiffrés. `npm run test:bex` (Playwright) contrôle les 30 rectos et versos dans l’aperçu et sur le site servi normalement (1024, 1280, 1440, 1920 px) et **imprime réellement** avec le moteur de Chrome : 60 pages exactement, toutes en A4 paysage, aucune page blanche, chaque verso juste après son exercice, rien à moins de 5 mm du bord ; plus les fiches A4 portrait avec correction et le téléphone.

## Ressources complémentaires (liens du manuel)

Le manuel contient 36 liens, soit **32 adresses différentes** (25 vidéos ou dossiers Lumni, 7 vidéos YouTube d’ouverture de chapitre). S’y ajoute le texte de la Convention internationale des droits de l’enfant (PDF de l’UNICEF France, notion 02), fourni le 09/12 : **33 liens** en tout. Ils sont rangés par notion dans **En classe** (réglages, et bouton 🎬 ou touche R pendant la séance), avec la page ou l’exercice du manuel. Les élèves ne les voient pas dans les autres modes. Rien n’est intégré dans l’appli : ce sont des liens qui s’ouvrent dans un nouvel onglet. Les questions de débat 1, 2, 3, 4 et 6 ont chacune leur vidéo, qui apparaît en premier pendant le débat.

## Déployer (GitHub + Vercel), dans l’ordre

À faire dans le terminal de VS Code, **dans le dossier du projet** (un nouveau dépôt `emc-cm2`, à côté de `histoire-cm2`).

1. `ls -la` → vous voyez `README.md`, `package.json`, `vercel.json`, `.gitignore`, `public`, `prive`, `tests`, `tools`.
2. `cat .gitignore` → la liste contient `prive/`. Sinon : `grep -qx 'prive/' .gitignore || echo 'prive/' >> .gitignore`.
3. `node -v` → v18 ou plus.
4. `npm test` → deux lignes « ✓ … 0 échec(s) ».
5. `npm run chiffrer` → tapez **votre** mot de passe (10 caractères au moins), vérifiez-le à l’écran, répondez `o` → « ✓ Contrôle réussi ». Notez-le, puis `clear`.
6. `npm run verifier` → retapez-le → « ✓ C’est le bon mot de passe… ».
7. `git init` puis `git add .`
8. `git ls-files prive` → **n’affiche rien**. (Sinon : `git rm -r --cached prive`.)
9. `git status` → `public/prof/` est dans la liste ; `prive/` n’y est pas.
10. `git commit -m "EMC CM2 : appli, espace enseignant, BEX"`
11. Sur github.com : créez le dépôt `emc-cm2` (vide, sans README), puis :
    `git branch -M main` ; `git remote add origin https://github.com/VOTRE-COMPTE/emc-cm2.git` ; `git push -u origin main` → « main -> main ».
12. Sur vercel.com : **Add New… → Project**, importez `emc-cm2`, **Deploy** (`vercel.json` indique déjà `public`, sans build). Ouvrez l’adresse : l’accueil s’affiche ; `#prof` demande votre mot de passe.

Ensuite, chaque `git push` redéploie le site. Après une modification des exercices : `npm run chiffrer`, puis `git add .`, `git commit`, `git push`.

## Utilisation en classe (TNI)

| Touche | Action |
|---|---|
| Espace / Entrée | Montrer la réponse (en « Débat et J’écris » : paragraphe ①, puis ②, puis ③), puis écran suivant |
| ← / → | Écran précédent / suivant |
| P | Pause du chronomètre |
| + / − (ou ↑ / ↓) | Ajouter / retirer 5 s |
| M | Voir / masquer la méthode (après la réponse) |
| F | Plein écran |
| Z | Agrandir l’image ; Échap pour revenir |
| R | Ressources complémentaires ; Échap pour revenir |
| Échap | Quitter |

La taille s’ajuste pour que tout tienne sans défilement sur le TNI (1920 × 1080). **Le texte ne descend jamais sous 16 px** : sur un petit écran d’ordinateur, si tout ne tient pas, le texte reste à 16 px et la zone centrale défile ; les boutons restent en bas, toujours atteignables. En « Débat et J’écris », la réponse prend la place du support quand on l’affiche. « Rejouer », puis une 2ᵉ séance, gardent le plein écran. Le récapitulatif de fin défile et ses boutons restent atteignables.

## Structure du code

```
public/
  index.html, css/theme.css (couleur + logo), css/style.css (charte commune + blocs EMC)
  fonts/                 Playwrite FR Moderne (+ Andika après « npm run polices »)
  assets/logo.png, favicon.png, assets/docs/*.jpg (illustrations des mémos)
  js/app.js              routeur (#accueil, #apprendre, #reviser, #entrainer, #classe, #prof) + écrans + typographie française
  js/classroom.js        mode En classe
  js/exercise.js         un exercice : choix, remise en ordre, « J’écris »
  js/content/notions.js  leçons (mémos), méthodes, exemples guidés, numéros d’aide
  js/content/emc.js      banque : notions clés, acteurs, classements, situations « Que faire ? »
  js/content/docs.js     supports (images, dialogues, textes, messages, points de vue) et leurs questions
  js/content/qcm.js      QCM : 40 par notion (origine L<ligne> du fichier, C1–C20, N1… ajoutées), rotation, miniatures
  js/content/ecrit.js    « J’écris » : savoir-faire du mémo, débats, avis, plans d’action
  js/content/ressources.js liens du manuel
  js/gen/emc.js          fabriques d’exercices ; gen/n00.js … n05.js (un par notion) ; gen/index.js (registre, niveaux, paliers)
  js/gen/ecrit.js        une tâche « J’écris » aux 3 niveaux, étoiles
  js/session.js, store.js, ui.js, lib.js (dont typo()), zoom.js, prof.js, coffre.js (espace enseignant : étape 2)
tools/  bundle.mjs (aperçu en un seul fichier), polices.mjs, chiffrer.mjs, verifier.mjs
tests/  run.mjs (Node), qcm.mjs (banque de QCM), e2e.py (navigateur), e2e_qcm.py (QCM au TNI), qcm-source.json (extraction du fichier QCM.xlsx)
```

**Ajouter une notion** : ses données dans `content/emc.js`, ses supports dans `content/docs.js` (et `assets/docs/`), sa leçon, sa méthode et son exemple guidé dans `content/notions.js`, ses QCM dans `content/qcm.js`, ses tâches dans `content/ecrit.js` ; créer `gen/nXX.js` (sur le modèle de `n00.js`) et l’inscrire dans `gen/index.js`. Puis `npm test` et `npm run test:navigateur`.

## Tests

`npm test` (Node) contrôle :
- **les supports** : image présente, description, légende ; 3 pièges distincts par question ; au moins 2 niveaux par support (pour le TNI) ; une réponse « d’après la légende » est bien dans la légende ; une citation donnée en réponse existe bien dans le dialogue ; au moins 2 phrases « je vois », « je suppose » et « c’est un jugement » par image ;
- **tous les exercices possibles** (470) : bonne réponse acceptée, chaque mauvaise refusée, une seule bonne proposition, propositions distinctes, messages ciblés bien alignés, raisonnement en 4 étapes. L’ordre des étapes est **recalculé** à partir de la méthode de la leçon ;
- **les QCM** : chaque ligne du fichier de la classe reprise (« // L<ligne> ») ou retirée (L13, L73, L80) ; liste des 30 corrections de la colonne « Answer » ; `tests/qcm.mjs` contrôle la taille, le tiers de vocabulaire, le format, les longueurs, les doublons, la typographie, les « Indice », les documents affichés, la couverture des mots-clés, les noms propres et la rotation ; `npm run test:qcm` affiche les 240 questions au TNI ;
- **« J’écris »** : les 7 questions de débat recopiées mot pour mot du manuel ; une question d’opinion est toujours présentée comme « Un exemple de réponse argumentée » et contient une raison (« parce que ») ; 3 paragraphes distincts ; étoiles bien évaluées ;
- **la typographie** de tout ce qui s’affiche : apostrophe courbe, espace insécable avant ? ! ; : et dans « », ordinaux en exposant (1ᵉʳ, 5ᵉ, XXᵉ) ;
- les numéros d’aide, l’encadré « Besoin d’aide ? » des thèmes sensibles, l’absence de « Net Écoute » (devenu le 3018) ;
- les séances (TNI : même support pour tous les niveaux), les paliers, la place de la bonne réponse (A, B, C, D chacune 25 % ± 3), les 33 liens, `prive/` ignoré par git, `public/prof/` jamais en clair, aucun appel à Google Fonts.

`npm run test:navigateur` (Python + Playwright) parcourt les 4 modes sur **téléphone** (390 × 844), **portable** (1280 × 800), **fenêtre** (1200 × 650) et **TNI** (1920 × 1080). Il vérifie : aucune erreur JavaScript, aucun fichier manquant, aucun débordement, un bouton pour continuer ou quitter toujours atteignable, aucun défilement et aucune image coupée au TNI, aucun texte sous 16 px en En classe sur ordinateur, texte lisible sur téléphone, focus visible, contrastes. Il vérifie aussi deux séances de suite, le zoom (clic, +, Échap, loupe, touche Z) et les ressources (🎬, touche R).

**Dernier passage (QCM, 11/12)** : voir « Résultats des tests » en fin de fichier.

## À valider par l’enseignante

**Étapes 2 et 3** : toutes les corrections des 30 études (`c`) et le texte du cahier (`cahier`), dans `prive/exercices.mjs`, sont rédigés par Claude d’après les supports du manuel et les mémos : **à valider**. Les cas 13 à 24 ci-dessous en détaillent les choix.


**Repris des sources** (mémos, manuel, fichier QCM) : textes « Je réfléchis », « En bref », notions clés, « Qui peut aider ? », méthodes, « À retenir », « Ce que je retiens », les 100 QCM (sauf la colonne « Answer », voir cas 1), les 7 questions de débat, les liens.

**Rédigé par Claude, absent de tes sources : à valider.**
1. « Attention au piège ! » des 6 notions (`content/notions.js`).
2. Les 6 exemples guidés (`content/notions.js`, champ `model`).
3. Les questions sur les 6 images des mémos, les descriptions des images (lecteur d’écran) et les phrases « je vois / je suppose / c’est un jugement » (`content/docs.js`).
4. Les 13 supports écrits (`content/docs.js`) : dialogues (message clair d’Inès, débat sur la vérité, atelier cuisine, photo de groupe), règlement de la classe, « Deux textes qui protègent nos droits », message « SuperCadeaux », points de vue (6), et leurs questions.
5. La banque `content/emc.js` : 8 classements (72 phrases) et 48 situations « Que faire ? », avec leurs explications et messages ciblés.
6. Les 20 QCM de la notion 01, numérotés C1 à C20 (`content/qcm.js`).
7. Les 28 tâches « J’écris » (`content/ecrit.js`) : consignes (sauf les 7 débats), mots pour t’aider, réponses en 3 paragraphes. Les réponses aux débats sont **des exemples**, présentés comme tels.
8. Le choix des articles de la Convention cités (2, 12, 19, 28, résumés de l’UNICEF) et les questions posées dessus.
9. Les formulations de l’encadré « Besoin d’aide ? » et de la page d’accueil.

## Cas litigieux — étape 1

Pour chaque cas : le choix appliqué, et l’autre possibilité. Réponds par exemple « 1 ok, 4 autre ».

1. **QCM.xlsx, colonne « Answer » fausse pour 30 questions** (notions 00 et 03). Pour les lignes 3 à 21 et 43 à 61, la colonne indique 1-2-3-4 en boucle au lieu du numéro de la bonne option. Exemple : « Quelle phrase décrit une émotion ? » (ligne 3) → colonne 2 (« Je dois ranger mon sac. ») au lieu de 1 (« Je me sens triste après cette dispute. »). Lignes concernées : 3, 4, 5, 7, 8, 9, 11, 12, 13, 15, 16, 17, 19, 20, 21, 43, 44, 45, 47, 48, 49, 51, 52, 53, 55, 56, 57, 59, 60, 61. **Appliqué** : la bonne réponse est recalculée d’après le sens et l’explication de chaque question ; les notions 02, 04 et 05 étaient justes. *Autre* : corriger aussi ton fichier, si tu l’utilises ailleurs (Wooflah…).
2. **Titres des notions**. Progression : « Soi et les autres — Les massages clairs », « Débats philos » ; sommaire du manuel : « Les Message clairs », « Débats à visée philosophiques ». **Appliqué** : « Conflits et messages clairs » (titre du mémo et de la page 5 du manuel) et « Débats à visée philosophique » (au singulier, forme habituelle). *Autre* : reprendre tes titres tels quels.
3. **Mémo 03 : le texte et l’image ne disent pas la même chose.** Le texte dit que l’élève « porte des lunettes » ; sur l’illustration, elle n’en porte pas. **Appliqué** : les questions sur les lunettes s’appuient sur la légende (le texte du mémo), jamais sur l’image. *Autre* : retirer la mention des lunettes, ou changer d’image.
4. **Mémo 04, « Qui peut aider ? »** : la case « Les parents » contient le texte « École, associations, services de santé ou de protection de l’enfance peuvent m’aider », avec une icône de bâtiment. **Appliqué** : deux acteurs, « Les parents » (« ils m’écoutent, me protègent et m’aident à trouver de l’aide », rédigé par Claude) et « L’école, les associations, les services de santé ou de protection de l’enfance ». *Autre* : garder la case du mémo telle quelle.
5. **Mémo 05 : « Net Écoute, 3018… »**. Net Écoute est devenu le 3018 en avril 2021. **Appliqué** : seul le 3018 est cité. *Autre* : écrire « 3018 (anciennement Net Écoute) ».
6. **Numéros d’aide ajoutés** dans les notions 02, 03, 04, 05 (3018, 119, 17 ou 112), alors que les mémos ne citent que « Net Écoute, 3018 » (05). **Appliqué** : 3018 pour 02, 03 et 05 ; 119 et « 17 ou 112 » pour 04 ; 119 aussi pour 02. *Autre* : n’afficher que le 3018, comme le mémo 05.
7. ~~Pas de QCM pour la notion 01~~ → **tranché (09/12)** : 20 QCM ajoutés (C1 à C20, à valider).
8. ~~Convention internationale des droits de l’enfant~~ → **tranché (09/12)** : PDF de l’UNICEF fourni ; les articles 2, 12, 19 et 28 sont cités d’après les résumés de l’UNICEF, mot pour mot, avec la source dans la légende.
9. **Méthode : 6 ou 7 étapes**, celles des mémos, et non 4 comme les cartes « savoir-faire » de l’appli Histoire. **Appliqué** : les étapes du mémo ; les remises en ordre portent sur 4 étapes qui se suivent (niveau 2) ou sur toutes (niveau 3). *Autre* : les regrouper en 4.
10. **Ressources du manuel, pertinence**. Deux liens semblent destinés aux adultes d’après leur adresse : « Comment parler du racisme et de la discrimination aux enfants ? » (exercice 34) et « Comment reconnaître et signaler les violences dans le périscolaire ? » (exercice 44). **Appliqué** : gardés dans En classe avec la note « plutôt destiné aux adultes : à consulter avant la classe ». *Autre* : les retirer.
11. **Ressources, titres et droits**. Lumni n’a pas pu être consulté : les titres viennent des adresses. Les 7 vidéos YouTube sont affichées « Vidéo d’ouverture du chapitre » (titre et chaîne inconnus). **Appliqué** : des liens seulement, rien n’est intégré ni copié dans l’appli, donc pas de question de droits. *Autre* : tu me donnes les titres exacts des vidéos YouTube.
12. **Couleur** : texte blanc illisible sur gris clair. **Appliqué** : le gris clair pour le décor, l’anthracite pour les boutons et les puces. *Autre* : boutons gris clair avec texte noir.

## Cas litigieux — étapes 2 et 3 (espace enseignant, BEX)

13. **Exercice 20, situations A et D** : « Aller à l’école » et « Participer à une élection ». **Appliqué** : A = un droit accompagné d’un devoir (l’instruction est obligatoire) ; D = un droit. *Autre* : A = un droit ; D = un droit accompagné d’un devoir.
14. **Exercices 20, 30, 40, 50** : le manuel donne une consigne pour six situations, sans questions numérotées. **Appliqué** : une question par situation (« A – Aller à l’école », « Situation A »…), pour projeter et corriger une à une. *Autre* : une seule question.
15. **Exercice 25** : le manuel n’a pas de consigne, seulement la question du titre et les questions d’aide. **Appliqué** : consigne ajoutée (« Lis les trois points de vue. Compare-les, puis réponds à la question… »), d’après le bandeau « Confronter les points de vue ». *Autre* : pas de consigne. Le support dit qu’Hugo a abîmé le livre « volontairement » et « refuse de reconnaître son geste » : la conclusion proposée répond donc « oui, il doit reconnaître son geste ».
16. **Exercice 44** : pas de consigne non plus (seulement « Réponds aux questions : »). **Appliqué** : « Lis la situation et les actions possibles. Réponds dans ton cahier. »
17. **Exercice 34** : la numérotation saute la question 2 (1, 3, 4, 5). **Appliqué** : questions numérotées 1 à 4.
18. **Fautes du manuel corrigées** : 00 « porte une jugement » ; 01 « pour tom » ; 24 « la phrase que Élise » ; 25 « sont-ils être d’accord », « les proposition », « Des question » ; 34 « Pourquoi sont-elles utiles. » (point → point d’interrogation) ; 41 « Dan ton cahier » ; 55 « pourquoi réagir peut-elle ». *Autre* : recopier le manuel tel quel.
19. **Exercice 24** : Élise est nommée dans les questions, pas sur le support. **Appliqué** : gardé tel quel.
20. **Questions d’avis** (02 q. 4 à 7, 22, 25 q. 9, 32, 35 q. 5, 42 q. 5, 45 q. 6, 52 q. 5, 55 q. 6) : la correction est « Exemple de réponse (d’autres avis sont possibles) », et l’en-tête du verso le rappelle.
21. **Exercices 22, 42, 52** : la consigne « Rédige… » est ajoutée comme dernière question, pour que la réponse rédigée ait sa place au verso. Exercice 32 : la question du titre est l’unique question ; sa consigne ne la répète pas.
22. **Questions « pour t’aider »** : traitées comme des questions écrites, toutes au verso (le manuel dit « Réponds dans ton cahier »). *Autre* : les faire à l’oral (« dans ta tête ») et ne garder au verso que la rédaction finale.
23. **Titres ajoutés** quand l’étude n’en a pas : 20 « Droit ou devoir ? », 23 « La laïcité à l’école », 25 « Hugo et le livre abîmé », 30, 40, 50 « Le mot qui convient ». *Autre* : pas de titre.
24. **Netteté des supports** : les images du manuel sont réduites à 1 150 px de large (au plus 195 mm imprimés à 150 ppp), pour que l’aperçu tienne sous la limite de 16 Mo. Les supports très chargés en texte (24, 41…) restent lisibles, mais un peu petits sur le BEX. *Autre* : garder la pleine résolution (jusqu’à 2 048 px) sur ton site ; l’aperçu de claude.ai n’aurait alors plus que quelques exercices.

## QCM — mise à jour (11 décembre 2026)

Audit validé par l’enseignante le 11/12 (« ok pour tout » : problèmes 1 à 24, P1 à P9 ; documents : option P6-a, les 6 images des leçons). Modèle : appli Géographie CM2 (`content/qcm.js`, `store.js`, `tests/qcm.mjs`, `tests/e2e_qcm.py`).

| Notion | Questions | Vocabulaire (v) | Exemples (e) | dont avec image | Connaissance | Reprises du fichier / C | Nouvelles (N) |
|---|---|---|---|---|---|---|---|
| 00 Conflits et messages clairs | 40 | 15 | 12 | 3 (d00-cour) | 13 | 18 | 22 |
| 01 Débats à visée philosophique | 40 | 16 | 10 | 3 (d01-debat) | 14 | 20 C + L20 | 19 |
| 02 Droits et devoirs de l’enfant | 40 | 15 | 12 | 3 (d02-mairie) | 13 | 20 | 20 |
| 03 Égalité, respect et discriminations | 40 | 16 | 14 | 3 (d03-cour) | 10 | 20 | 20 |
| 04 Respect du corps, consentement | 40 | 14 | 15 | 3 (d04-bisou) | 11 | 18 | 22 |
| 05 Citoyenneté numérique | 40 | 15 | 13 | 3 (d05-photo) | 12 | 20 | 20 |
| **Total** | **240** | **91 (38 %)** | **76** | **18** | **73** | **117** | **123** |

**Ce qui a changé**
- **Format** : chaque question a un 5ᵉ champ « type » (`'v'` vocabulaire, `'e'` exemple, `''` connaissance) et, si besoin, un 6ᵉ champ « document » (image de la leçon). Les exemples donnent leur preuve : l’explication commence par « Indice : … ».
- **Bonne réponse jamais trahie par sa longueur** : au plus 10 % plus longue que la plus longue des mauvaises ; elle n’est la plus longue que dans 23 questions sur 240 (10 %), contre 83 % avant. Presque toutes les questions reprises ont donc été retouchées (marquées « retouchée »).
- **Vocabulaire** : au moins un tiers par notion, posé dans les deux sens (le mot → sa définition, la définition → le mot) et étendu aux mots des « En bref », des pièges et de la méthode (médiateur, s’interposer, ressenti, nuancer, reformuler, sanction, privilège, solidarité, chantage, hésiter, signaler, bloquer…).
- **Images** : 3 questions par notion sur l’image de la leçon. Réviser : miniature au-dessus de la question, touchée elle s’ouvre en grand ; TNI : miniature à gauche des propositions, touche Z pour l’agrandir, Échap pour la refermer. Les supports écrits (dialogues, règlement, messages) sont décrits en mots dans l’énoncé.
- **Rotation** (`store.js`) : chaque question proposée est notée dans le navigateur avec un simple compteur de séries (aucune donnée personnelle) ; les questions jamais vues ou vues il y a le plus longtemps passent d’abord, l’ordre est tiré au hasard. 4 séries de 10 passent les 40 questions d’une notion.
- **Corrections de l’audit appliquées** : 1 L13 retirée (doublon de L17) · 2 L18 « Présenter des excuses sans rien réparer » · 3 L20 déplacée en 01 · 4 L21 « Quelle est la deuxième étape du message clair ? » · 5 à 10 C1, C13, C15, C17, C18, C20 réécrites · 11 L26 définition de la leçon · 12 L35 « décider seuls du règlement de l’école » · 13 L40 « l’avis est écouté et pris en compte » · 14 L41 « Le vote est secret » · 15 L56 préjugé sur un nouvel élève · 16 L60 moqueries sur les lunettes de Rose · 17 L68 accord avant un geste · 18 L73 retirée · 19 L78 situation complète · 20 L80 retirée · 21 L82, L84, L86, L87 mauvaises réponses voisines du vocabulaire · 22 L90 reformulée · 23 L99 question sur le droit à l’image · 24 L100 « 2 600 » avec espace insécable. Typographie du fichier (apostrophes courbes de la notion 01) corrigée.
- **Numéros d’aide** (3018 : gratuit, anonyme, confidentiel, 7 jours sur 7 de 9 h à 23 h ; 119 : gratuit, confidentiel, 24 h sur 24, absent de la facture ; 17 ou 112) : vérifiés le 11/12 sur info.gouv.fr et solidarites.gouv.fr, conformes aux encadrés des leçons.

**Fichiers modifiés** : `public/js/content/qcm.js` (banque), `public/js/store.js` (rotation : `conceptSeen`, `markConceptSeen`), `public/js/classroom.js` (une ligne : miniature à gauche des propositions au TNI), `public/css/style.css` (miniatures ; image agrandie à la taille de l’écran quand elle est ouverte depuis un QCM), `tests/qcm.mjs` et `tests/e2e_qcm.py` (nouveaux), `tests/run.mjs` (section QCM adaptée), `package.json` (`npm test` lance aussi `tests/qcm.mjs` ; `npm run test:qcm`), `README.md`.

**À signaler (appli des élèves)** : les 6 images des leçons sont petites (environ 300 px de large, recadrées dans les mémos, sans meilleure source). Pour qu’elles s’ouvrent « en grand » depuis un QCM, une règle CSS les étire à la taille de l’écran du zoom, seulement quand une question à image est affichée (`body:has(.qdoc)`) : le zoom des leçons et des exercices n’est pas changé. L’image agrandie est un peu floue de près ; une version plus grande des illustrations (si tu les as) la rendrait nette.

**À valider (QCM)** : les 123 nouvelles questions (N1… dans `content/qcm.js`), les retouches des 117 questions reprises (mauvaises réponses rallongées ou remplacées, bonnes réponses raccourcies, « Indice » ajoutés), les 18 questions sur les images, et les prénoms inventés des situations.

## Décisions validées

- Code couleur de l’EMC : gris clair (09/12).
- Polices : Andika et Playwrite FR Moderne fournies par l’enseignante, hébergées sur le site (09/12).
- Notion 01 : ajouter 20 QCM (09/12).
- Convention internationale des droits de l’enfant : citer le document de l’UNICEF fourni par l’enseignante (09/12).
- Symboles de la République : traités dans le projet « Journée de la laïcité » et en histoire, pas dans cette appli ; liens éventuels plus tard (09/12).
- QCM (11/12) : audit validé (« ok pour tout ») : 40 questions par notion, un tiers de vocabulaire au moins, rotation, 3 questions par notion sur l’image de la leçon (option P6-a), corrections 1 à 24 appliquées.
- Sources et supports (manuel, mémos, images, fichier QCM, progression) : tous créés par l’enseignante, qui en est l’autrice ; ils respectent le cadre légal et peuvent être repris dans l’appli et dans l’espace enseignant (09/12). Les liens externes (Lumni, YouTube, UNICEF…) restent de simples liens, rien n’est copié.
- Cas litigieux de l’étape 1 (09/12) : 1 recalcul validé (« je te fais confiance ») ; 2, 3, 4 ok ; 5 : le 3018 seul (numéro officiel) ; 6, 9, 10, 11, 12 ok. Tous tranchés.

## Résultats des tests

- **Étape 1 (09/12, avec les polices, les QCM de la notion 01 et la Convention)** : `npm test` → **30 531 contrôles, 0 échec** · `npm run test:navigateur` → **3 835 contrôles, 0 problème** (téléphone, portable, fenêtre 1200 × 650, TNI).
- **Étapes 2 et 3 (09/12, espace enseignant + BEX)** : `npm test` → **30 533 contrôles + 3 443 contrôles BEX, 0 échec** · `npm run test:navigateur` → **4 081 contrôles, 0 problème** (dont les 30 études projetées au TNI avec toutes les corrections : aucun défilement, texte ≥ 16 px) · `python3 tests/e2e_bex.py` → **1 817 contrôles, 0 erreur** (60 pages A4 paysage, versos juste après leur exercice, texte du recto ≥ 14 pt, images ≥ 150 ppp, aucun verso tronqué ; zoom des versos : ×2 → 1, ×1,5 → 18, ×1,25 → 9, ×1 → 2).
- **QCM (11/12)** : `npm test` → **35 623 + 93 798 (QCM) + 3 443 (BEX) contrôles, 0 échec** · `npm run test:qcm` → **1 526 contrôles, 0 erreur** (240 questions au TNI, question puis réponse, sans défilement, texte ≥ 16 px ; 18 miniatures chargées, Z et Échap ; Réviser sur ordinateur et téléphone) · `npm run test:navigateur` → **4 081 contrôles, 0 problème** · `python3 tests/e2e_bex.py` → **1 817 contrôles, 0 erreur**.
- Exercices différents (niveaux 1 / 2 / 3) : 00 → 30 / 33 / 15 · 01 → 31 / 35 / 15 · 02 → 30 / 33 / 15 · 03 → 28 / 32 / 14 · 04 → 29 / 33 / 13 · 05 → 32 / 36 / 16 (470 en tout), plus 28 tâches « J’écris » × 3 niveaux et 240 QCM (40 par notion).
