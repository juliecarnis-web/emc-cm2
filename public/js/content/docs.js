// Supports d'étude : images des mémos de la classe, dialogues, textes, messages, points de vue.
// Images : illustrations « Je réfléchis : une situation » des mémos (documents de l'enseignante), dans assets/docs/.
// Dialogues, textes et points de vue : rédigés par Claude d'après les mémos — À VALIDER (README).
// Textes officiels : seule la Déclaration des droits de l'homme et du citoyen (1789) est citée mot pour mot ;
// la Convention internationale des droits de l'enfant est citée d'après les résumés de l'UNICEF France (PDF fourni par l'enseignante, 09/12).
//
// Champs : id, notion, band ('situation' | 'image' | 'pdv'), type ('image' | 'dialogue' | 'texte' | 'message' | 'pdv'),
//   titre (court), legende (sous le support), + selon le type :
//     image    : alt (description pour lecteur d'écran)
//     dialogue : lignes [[nom, réplique]] ; intro (facultatif)
//     texte    : paras [phrases] ; source (facultatif)
//     message  : de, texte, meta
//     pdv      : question, avis [[nom, avis]]
//   q   : questions [niveau, question, bonne réponse, [3 pièges], explication]
//   msi : (images) phrases à classer [phrase, 'vois' | 'suppose' | 'juge']
//   credit : provenance (page « Nos supports »)
import { typoDeep } from '../lib.js';

const MEMO = 'Illustration du mémo de la classe (document de l’enseignante)';
const CLAUDE = 'Situation inventée, rédigée pour l’appli (à valider)';

const RAW = [
  // ───────────────────────────── 00 · Conflits et messages clairs
  { id: 'd00-cour', notion: '00', band: 'image', type: 'image', titre: 'Une dispute dans la cour', credit: MEMO,
    legende: 'Dans la cour, Léo et Inès se disputent à propos d’un ballon (mémo 00).',
    alt: 'Dans une cour d’école, un garçon en sweat bleu pointe le doigt vers une fille en veste en jean. Ils se regardent, l’air fâché. Au fond, d’autres élèves se tiennent dans la cour.',
    q: [
      [1, 'Où se passe la scène ?', 'Dans la cour de l’école', ['Dans la classe', 'À la cantine', 'Dans un parc'], 'On voit la cour, le bâtiment de l’école et d’autres élèves au fond.'],
      [1, 'Que fait le garçon ?', 'Il pointe le doigt vers la fille', ['Il lui tend la main', 'Il lui donne le ballon', 'Il part en courant'], 'Le garçon tend l’index vers la fille : un geste qui accuse.'],
      [2, 'Quelle émotion les deux élèves semblent-ils ressentir ?', 'De la colère', ['De la joie', 'De la fierté', 'De l’ennui'], 'Leurs visages sont fâchés et le garçon pointe le doigt : ils semblent en colère.'],
      [3, 'Quelle première étape pourrait les aider à sortir de ce conflit ?', 'Se calmer, puis annoncer : « Je veux te faire un message clair. »', ['Continuer à se crier dessus', 'Chercher qui a le plus de copains', 'Ne plus jamais jouer ensemble'], 'Pour régler un conflit sans violence, on se calme puis on annonce un message clair.'],
    ],
    msi: [
      ['Le garçon pointe le doigt vers la fille.', 'vois'],
      ['D’autres élèves se tiennent au fond de la cour.', 'vois'],
      ['Ils se disputent parce que Léo a pris le ballon.', 'suppose'],
      ['La fille pense que c’est injuste.', 'suppose'],
      ['Le garçon est méchant.', 'juge'],
      ['La fille est une rapporteuse.', 'juge'],
    ] },
  { id: 'd00-ballon', notion: '00', band: 'situation', type: 'dialogue', titre: 'Le message clair d’Inès', credit: CLAUDE,
    legende: 'Inès parle à Léo, le lendemain de leur dispute.',
    lignes: [
      ['Inès', 'Léo, je veux te faire un message clair. Tu es d’accord pour m’écouter ?'],
      ['Léo', 'D’accord.'],
      ['Inès', 'Hier, quand tu as pris le ballon alors que c’était mon tour, je me suis sentie en colère et triste.'],
      ['Inès', 'J’ai besoin que tu respectes les tours de jeu. As-tu compris ?'],
      ['Léo', 'Oui. Je ne pensais pas que c’était ton tour. Je suis désolé.'],
      ['Léo', 'Demain, tu commences, et on fait un tour chacun ?'],
    ],
    q: [
      [1, 'Quel fait précis Inès raconte-t-elle ?', 'Léo a pris le ballon alors que c’était son tour', ['Léo est égoïste', 'Léo ne joue jamais avec elle', 'Léo a crié dans la classe'], 'Inès décrit ce qui s’est passé, sans juger Léo : c’est un fait.'],
      [1, 'Quelles émotions Inès exprime-t-elle ?', 'La colère et la tristesse', ['La joie et la fierté', 'La peur et la surprise', 'Elle n’en exprime aucune'], 'Elle dit : « je me suis sentie en colère et triste ».'],
      [2, 'Quel besoin formule-t-elle ?', 'Que Léo respecte les tours de jeu', ['Que Léo soit puni', 'Que Léo quitte le jeu', 'Que tout le monde lui donne raison'], '« J’ai besoin que… » : elle demande le respect des tours de jeu.'],
      [2, 'Pourquoi Inès demande-t-elle « As-tu compris ? » ?', 'Pour vérifier que Léo a compris ce qu’elle ressent et ce qu’elle demande', ['Pour obliger Léo à dire qu’il a tort', 'Pour terminer la discussion', 'Pour se moquer de Léo'], 'C’est la 5ᵉ étape du message clair : je vérifie la compréhension.'],
      [3, 'Quelle réparation Léo propose-t-il ?', 'Laisser Inès commencer et faire un tour chacun', ['Offrir un cadeau à Inès', 'Ne plus jamais jouer au ballon', 'Demander à l’enseignante de décider'], 'Léo s’excuse et propose un accord : Inès commence, puis chacun son tour.'],
      [3, 'Pourquoi ce message clair a-t-il des chances de régler le conflit ?', 'Inès parle d’un fait précis, sans insulter, et Léo peut répondre', ['Inès accuse Léo devant tout le monde', 'Inès menace Léo', 'Inès parle de toutes leurs anciennes disputes'], 'Le message clair parle d’un fait précis, pas de la personnalité de l’autre, et laisse l’autre répondre.'],
    ] },
  { id: 'd00-avis', notion: '00', band: 'pdv', type: 'pdv', titre: 'Faut-il parler tout de suite ?', credit: CLAUDE,
    legende: 'Trois élèves donnent leur avis après une dispute.',
    question: 'Après une dispute, faut-il parler tout de suite à l’autre ?',
    avis: [
      ['Lina', 'Il faut parler tout de suite, sinon le problème grossit.'],
      ['Adam', 'Il vaut mieux attendre d’être calme, sinon on risque de dire des choses blessantes.'],
      ['Sacha', 'On peut se calmer d’abord, mais il faut revenir en parler le jour même.'],
    ],
    q: [
      [1, 'Que pense Adam ?', 'Qu’il vaut mieux attendre d’être calme', ['Qu’il faut parler tout de suite', 'Qu’il ne faut jamais en parler', 'Qu’il faut demander à un adulte de parler'], 'Adam dit qu’il vaut mieux attendre d’être calme.'],
      [2, 'Quel argument Lina donne-t-elle ?', 'Si on attend, le problème grossit', ['On risque de dire des choses blessantes', 'Les adultes doivent décider', 'Les disputes sont toujours graves'], 'Lina : « sinon le problème grossit ».'],
      [2, 'Sur quel point Lina et Adam ne sont-ils pas d’accord ?', 'Le moment où il faut parler', ['La nécessité de régler le conflit', 'L’utilité du message clair', 'Le rôle des adultes'], 'Les deux veulent régler le conflit ; ils ne sont pas d’accord sur le moment.'],
      [3, 'Que fait Sacha ?', 'Il garde une idée de chacun : se calmer, puis parler vite', ['Il se moque des deux autres', 'Il refuse de donner son avis', 'Il répète l’avis de Lina'], 'Sacha relie les deux avis : c’est une position nuancée.'],
    ] },

  // ───────────────────────────── 01 · Débats philosophiques
  { id: 'd01-debat', notion: '01', band: 'image', type: 'image', titre: 'Un débat en classe', credit: MEMO,
    legende: 'En classe, des élèves débattent de la question : « Faut-il toujours obéir aux règles ? » (mémo 01).',
    alt: 'Quatre élèves sont assis autour d’une table dans une classe. Une fille en rose, à droite, parle en ouvrant les mains ; les trois autres la regardent. Le garçon à lunettes a la main sous le menton. Un cahier et une feuille sont posés sur la table.',
    q: [
      [1, 'Combien d’élèves participent à ce débat ?', 'Quatre', ['Deux', 'Trois', 'Six'], 'On voit quatre élèves autour de la table.'],
      [1, 'Où se passe la scène ?', 'Dans une classe', ['Dans la cour', 'À la bibliothèque municipale', 'Dans un gymnase'], 'On voit un tableau et une étagère de classe.'],
      [2, 'Que font les élèves qui ne parlent pas ?', 'Ils écoutent celle qui parle', ['Ils lui coupent la parole', 'Ils jouent', 'Ils dorment'], 'Leurs regards sont tournés vers la fille en rose, qui parle : ils écoutent.'],
      [3, 'Quelle règle du débat cette image montre-t-elle ?', 'Écouter les autres sans couper la parole', ['Parler tous en même temps', 'Se moquer des idées', 'Voter pour savoir qui a raison'], 'Une seule élève parle et les autres l’écoutent : on respecte le temps de parole.'],
    ],
    msi: [
      ['Le garçon à lunettes a la main sous le menton.', 'vois'],
      ['Un cahier ouvert est posé sur la table.', 'vois'],
      ['La fille en rose pense qu’il faut toujours obéir aux règles.', 'suppose'],
      ['Le garçon en bleu va bientôt lui répondre.', 'suppose'],
      ['Le garçon à lunettes est le plus intelligent.', 'juge'],
      ['Ce débat est ennuyeux.', 'juge'],
    ] },
  { id: 'd01-verite', notion: '01', band: 'situation', type: 'dialogue', titre: 'Faut-il toujours dire la vérité ?', credit: CLAUDE,
    legende: 'Extrait d’un débat en classe.',
    lignes: [
      ['Yasmine', 'Je pense qu’il faut toujours dire la vérité, parce que le mensonge détruit la confiance.'],
      ['Malo', 'Si j’ai bien compris, tu dis qu’un mensonge fait perdre la confiance des autres ?'],
      ['Yasmine', 'Oui, c’est ça.'],
      ['Malo', 'Je comprends, mais je ne suis pas d’accord : parfois, un petit mensonge évite de blesser quelqu’un.'],
      ['Zoé', 'Par exemple, si ma grand-mère me tricote un pull qui ne me plaît pas, je ne vais pas lui dire qu’il est moche.'],
      ['Yasmine', 'Tu pourrais lui dire merci pour le temps qu’elle y a passé : c’est vrai, et ça ne blesse pas.'],
    ],
    q: [
      [1, 'Quelle est l’opinion de Yasmine ?', 'Il faut toujours dire la vérité', ['On peut mentir quand on veut', 'Il ne faut jamais parler', 'Les grands-mères tricotent mal'], 'Yasmine : « Je pense qu’il faut toujours dire la vérité ».'],
      [1, 'Quel argument Yasmine donne-t-elle ?', 'Le mensonge détruit la confiance', ['Zoé a un pull moche', 'Malo ment souvent', 'La vérité fait toujours plaisir'], '« parce que le mensonge détruit la confiance » : c’est son argument.'],
      [2, 'Que fait Malo dans sa première réplique ?', 'Il reformule l’idée de Yasmine', ['Il se moque de Yasmine', 'Il donne un exemple', 'Il change de sujet'], '« Si j’ai bien compris, tu dis que… » : il reformule pour vérifier qu’il a compris.'],
      [2, 'Que fait Zoé ?', 'Elle donne un exemple', ['Elle donne une objection', 'Elle reformule l’idée de Malo', 'Elle conclut le débat'], '« Par exemple » : elle prend une situation précise.'],
      [3, 'Que fait Malo dans sa deuxième réplique ?', 'Il exprime une objection avec respect', ['Il attaque la personne', 'Il change d’avis', 'Il se tait'], '« Je comprends, mais je ne suis pas d’accord » : il discute l’idée sans attaquer la personne.'],
      [3, 'Comment Yasmine répond-elle à l’exemple de Zoé ?', 'Elle propose une réponse vraie qui ne blesse pas', ['Elle dit que Zoé ment toujours', 'Elle refuse de répondre', 'Elle change d’avis'], 'Yasmine nuance : on peut dire une chose vraie et gentille.'],
    ] },
  { id: 'd01-ecrans', notion: '01', band: 'pdv', type: 'pdv', titre: 'Les écrans et les autres', credit: CLAUDE,
    legende: 'Trois avis pendant le débat 5.',
    question: 'Les écrans nous rapprochent-ils ou nous éloignent-ils des autres ?',
    avis: [
      ['Inaya', 'Ils nous rapprochent : je parle chaque semaine en vidéo avec mon cousin qui habite loin.'],
      ['Maël', 'Ils nous éloignent : à table, chacun regarde son téléphone et plus personne ne parle.'],
      ['Thomas', 'Ça dépend de la façon dont on les utilise et du temps qu’on y passe.'],
    ],
    q: [
      [1, 'Que pense Maël ?', 'Les écrans nous éloignent des autres', ['Les écrans nous rapprochent', 'Ça dépend', 'Il n’a pas d’avis'], 'Maël : « Ils nous éloignent ».'],
      [2, 'Quel exemple Inaya donne-t-elle ?', 'Elle parle en vidéo avec son cousin qui habite loin', ['Personne ne parle à table', 'Elle joue seule', 'Elle n’a pas de téléphone'], 'Inaya illustre son avis par une situation précise.'],
      [2, 'Inaya et Maël sont-ils d’accord ?', 'Non, leurs avis sont opposés', ['Oui, sur tout', 'Oui, ils disent la même chose', 'On ne peut pas savoir'], 'L’une dit que les écrans rapprochent, l’autre qu’ils éloignent.'],
      [3, 'Pourquoi l’avis de Thomas est-il nuancé ?', 'Il dit que la réponse dépend de l’usage des écrans', ['Il donne raison à Maël seulement', 'Il se moque des autres', 'Il refuse de répondre'], 'Thomas montre que la réponse change selon la situation : c’est une opinion nuancée.'],
    ] },

  // ───────────────────────────── 02 · Droits et devoirs de l'enfant
  { id: 'd02-mairie', notion: '02', band: 'image', type: 'image', titre: 'Entre la mairie et l’école', credit: MEMO,
    legende: 'À l’école et dans la vie de tous les jours, nous avons des droits et des devoirs (mémo 02).',
    alt: 'Quatre enfants avec leurs cartables discutent sur une place. Derrière eux, à gauche, un bâtiment marqué « MAIRIE » et un drapeau bleu, blanc, rouge en haut d’un mât ; à droite, un bâtiment marqué « ECOLE ».',
    q: [
      [1, 'Quels bâtiments voit-on derrière les enfants ?', 'La mairie et l’école', ['La gare et la poste', 'L’hôpital et le musée', 'Le stade et la piscine'], 'On lit « MAIRIE » et « ÉCOLE » sur les bâtiments.'],
      [1, 'Quel symbole voit-on près de la mairie ?', 'Le drapeau bleu, blanc, rouge', ['Un ballon', 'Une banderole publicitaire', 'Un drapeau de pirate'], 'Le drapeau tricolore est un symbole de la République.'],
      [2, 'La mairie et l’école sont des…', 'institutions', ['magasins', 'associations sportives', 'maisons privées'], 'Une institution est une organisation qui fait fonctionner la société, comme la mairie.'],
      [3, 'Quel droit de l’enfant l’école rappelle-t-elle ?', 'Le droit d’être instruit', ['Le droit de voter aux élections', 'Le droit de ne pas respecter les règles', 'Le droit de conduire'], 'Tous les enfants ont le droit d’être instruits : l’école en est le lieu.'],
    ],
    msi: [
      ['Un drapeau tricolore flotte en haut d’un mât.', 'vois'],
      ['La fille en vert tient un cahier bleu.', 'vois'],
      ['Les enfants vont entrer à l’école.', 'suppose'],
      ['Ils parlent de l’élection des délégués.', 'suppose'],
      ['Le garçon en orange est le plus gentil.', 'juge'],
      ['C’est la plus belle école du monde.', 'juge'],
    ] },
  { id: 'd02-reglement', notion: '02', band: 'situation', type: 'texte', titre: 'Le règlement de la classe', credit: 'Règlement inventé pour l’appli (à valider)',
    legende: 'Extrait d’un règlement de classe de CM2.',
    paras: [
      'Article 1 : Chaque élève a le droit d’apprendre dans le calme.',
      'Article 2 : Chaque élève a le droit de donner son avis, en levant la main et sans se moquer des autres.',
      'Article 3 : Chacun prend soin du matériel commun et range sa place.',
      'Article 4 : Personne n’a le droit de frapper, d’insulter ou d’humilier un camarade.',
      'Article 5 : Les délégués sont élus par un vote libre et secret.',
    ],
    q: [
      [1, 'Quel article donne le droit d’apprendre dans le calme ?', 'L’article 1', ['L’article 3', 'L’article 4', 'L’article 5'], 'L’article 1 : « Chaque élève a le droit d’apprendre dans le calme. »'],
      [1, 'Comment les délégués sont-ils choisis ?', 'Par un vote libre et secret', ['Par l’enseignante', 'Par tirage au sort', 'Par les meilleurs élèves'], 'Article 5 : les délégués sont élus par un vote libre et secret.'],
      [2, 'L’article 3 décrit…', 'un devoir', ['un droit', 'une sanction', 'une élection'], 'Prendre soin du matériel commun est ce que l’on doit faire pour respecter les autres : un devoir.'],
      [2, 'Dans l’article 2, quel devoir accompagne le droit de donner son avis ?', 'Lever la main et ne pas se moquer des autres', ['Parler le plus fort possible', 'Être d’accord avec tout le monde', 'Ranger sa place'], 'On a le droit de s’exprimer, en respectant les autres.'],
      [3, 'À quoi sert l’article 4 ?', 'À protéger chaque élève contre la violence', ['À organiser l’élection', 'À ranger la classe', 'À choisir les jeux de la cour'], 'Les règles protègent les personnes et organisent la vie collective.'],
      [3, 'Pourquoi ce règlement donne-t-il à la fois des droits et des devoirs ?', 'Parce qu’avoir des droits oblige à respecter les droits des autres', ['Parce que les devoirs sont des punitions', 'Parce que seuls les délégués ont des droits', 'Parce que les droits sont réservés aux élèves sages'], 'Avoir des droits oblige à respecter les droits des autres.'],
    ] },
  { id: 'd02-textes', notion: '02', band: 'situation', type: 'texte', titre: 'Deux textes qui protègent nos droits', credit: 'Déclaration de 1789 (texte officiel, domaine public) ; Convention internationale des droits de l’enfant, résumés des articles par l’UNICEF France (document fourni par l’enseignante)',
    legende: 'Document 1 : Déclaration des droits de l’homme et du citoyen, 1789, article 1er. Document 2 : Convention internationale des droits de l’enfant, adoptée par l’ONU le 20 novembre 1989 ; résumés des articles par l’UNICEF France.',
    paras: [
      '<b>Document 1</b> — « Les hommes naissent et demeurent libres et égaux en droits. »',
      '<b>Document 2</b> — Article 2 : « Tous les droits s’appliquent à tout enfant sans exception. » Article 12 : « L’enfant a le droit, dans toute question ou procédure le concernant, d’exprimer librement son opinion et de voir cette opinion prise en considération. » Article 19 : « L’État doit protéger l’enfant contre toutes formes de mauvais traitements. » Article 28 : « L’enfant a le droit à l’éducation. »',
    ],
    q: [
      [1, 'En quelle année la Convention internationale des droits de l’enfant a-t-elle été adoptée ?', 'En 1989', ['En 1789', 'En 1900', 'En 2020'], 'La légende indique le 20 novembre 1989 pour la Convention ; 1789 est la date de la Déclaration.'],
      [1, 'D’après le document 2, quel article parle du droit de donner son opinion ?', 'L’article 12', ['L’article 2', 'L’article 19', 'L’article 28'], 'Article 12 : l’enfant a le droit d’exprimer librement son opinion et de voir cette opinion prise en considération.'],
      [2, 'Quel mot du document 1 montre que tous ont les mêmes droits ?', '« égaux »', ['« naissent »', '« hommes »', '« demeurent »'], '« égaux en droits » : tous ont les mêmes droits.'],
      [2, 'Quel article oblige l’État à protéger l’enfant contre les mauvais traitements ?', 'L’article 19', ['L’article 12', 'L’article 28', 'L’article 2'], 'Article 19 : « L’État doit protéger l’enfant contre toutes formes de mauvais traitements. »'],
      [3, 'Quelle idée les deux documents ont-ils en commun ?', 'L’égalité des droits', ['Le droit de vote des enfants', 'L’obligation de travailler', 'La liberté de ne pas aller à l’école'], 'Le document 1 dit « égaux en droits » ; le document 2, « tous les droits s’appliquent à tout enfant sans exception ».'],
    ] },
  { id: 'd02-election', notion: '02', band: 'pdv', type: 'pdv', titre: 'Les élèves doivent-ils tout décider ?', credit: CLAUDE,
    legende: 'Au conseil des élèves, trois avis.',
    question: 'Les élèves doivent-ils décider de tout à l’école ?',
    avis: [
      ['Aya', 'Oui : l’école, c’est pour nous, donc c’est à nous de tout décider.'],
      ['Baptiste', 'Non : pour la sécurité ou les programmes, ce sont les adultes qui sont responsables.'],
      ['Lina', 'On peut proposer des idées et donner notre avis, par exemple pour les jeux de la cour, puis décider avec les adultes.'],
    ],
    q: [
      [1, 'Que pense Aya ?', 'Les élèves doivent tout décider', ['Les adultes doivent tout décider', 'Ça dépend des décisions', 'Elle n’a pas d’avis'], 'Aya : « c’est à nous de tout décider ».'],
      [2, 'Quel argument Baptiste donne-t-il ?', 'Les adultes sont responsables de la sécurité et des programmes', ['Les élèves sont trop jeunes pour parler', 'L’école appartient aux élèves', 'Les jeux de la cour sont dangereux'], 'Baptiste explique pourquoi certaines décisions restent aux adultes.'],
      [2, 'Quel exemple Lina donne-t-elle ?', 'Les jeux de la cour', ['Les programmes scolaires', 'Le menu de la cantine', 'Les horaires du bus'], 'Lina : « par exemple pour les jeux de la cour ».'],
      [3, 'Quel droit de l’enfant l’avis de Lina respecte-t-il ?', 'Le droit de donner son avis sur ce qui le concerne', ['Le droit de tout décider seul', 'Le droit de ne jamais obéir', 'Le droit de vote aux élections municipales'], 'L’enfant peut exprimer son opinion sur les décisions qui le concernent ; son avis ne devient pas toujours la décision finale.'],
    ] },

  // ───────────────────────────── 03 · Égalité, respect et discriminations
  { id: 'd03-cour', notion: '03', band: 'image', type: 'image', titre: 'Exclue du jeu', credit: MEMO,
    legende: 'Dans la cour, une élève n’est pas invitée à jouer parce qu’elle porte des lunettes et parle différemment. D’autres se moquent d’elle (mémo 03).',
    alt: 'Dans une cour, deux garçons, à gauche, rient en montrant du doigt une fille en pull violet. Elle baisse les yeux, les bras croisés, son sac sur le dos. Derrière elle, à droite, deux filles regardent la scène en souriant.',
    q: [
      [1, 'Que font les deux garçons à gauche ?', 'Ils rient en montrant la fille du doigt', ['Ils l’invitent à jouer', 'Ils lui prêtent un ballon', 'Ils lisent un livre'], 'On les voit rire et pointer le doigt vers elle.'],
      [1, 'D’après la légende, pourquoi n’est-elle pas invitée à jouer ?', 'Parce qu’elle porte des lunettes et parle différemment', ['Parce qu’elle est en retard', 'Parce qu’elle ne veut pas jouer', 'Parce qu’elle a triché'], 'La légende le dit : elle porte des lunettes et parle différemment.'],
      [2, 'Comment la fille semble-t-elle se sentir ?', 'Triste et seule', ['Joyeuse', 'Fière', 'En colère contre elle-même'], 'Elle baisse les yeux, les bras croisés : elle semble triste.'],
      [2, 'Comment appelle-t-on le fait de l’exclure à cause de ses lunettes ?', 'Une discrimination', ['Une inclusion', 'Un aménagement', 'Une élection'], 'On la traite moins bien à cause de ce qu’elle est : c’est une discrimination.'],
      [3, 'Que pourraient faire les deux filles du fond ?', 'Refuser les moqueries, soutenir la fille et alerter un adulte si ça continue', ['Rire avec les garçons', 'Faire semblant de ne rien voir', 'Lui conseiller d’enlever ses lunettes'], 'Méthode : je refuse de participer, je soutiens la personne, j’alerte un adulte.'],
    ],
    msi: [
      ['Deux garçons montrent la fille du doigt.', 'vois'],
      ['La fille en pull violet a les bras croisés.', 'vois'],
      ['La fille a envie de pleurer.', 'suppose'],
      ['Les deux filles du fond trouvent la scène drôle.', 'suppose'],
      ['Les garçons sont des imbéciles.', 'juge'],
      ['Les filles à lunettes ne savent pas jouer.', 'juge'],
    ] },
  { id: 'd03-atelier', notion: '03', band: 'situation', type: 'dialogue', titre: 'L’atelier cuisine', credit: CLAUDE,
    legende: 'Au centre de loisirs, on forme les équipes de l’atelier cuisine.',
    lignes: [
      ['Kenzo', 'Je veux m’inscrire à l’atelier cuisine !'],
      ['Jules', 'La cuisine, c’est pour les filles.'],
      ['Emma', 'Et puis Kenzo va sûrement tout brûler, il ne sait rien faire.'],
      ['Jules', 'On ne le prend pas dans notre équipe.'],
      ['Mme Diallo', 'Tout le monde peut s’inscrire à l’atelier. Kenzo, tu es le bienvenu.'],
    ],
    q: [
      [1, 'Quelle activité Kenzo veut-il pratiquer ?', 'La cuisine', ['Le football', 'La danse', 'La robotique'], 'Kenzo : « Je veux m’inscrire à l’atelier cuisine ! »'],
      [1, 'Quelle phrase exprime un stéréotype ?', '« La cuisine, c’est pour les filles. »', ['« Je veux m’inscrire à l’atelier cuisine ! »', '« Tout le monde peut s’inscrire à l’atelier. »', '« Kenzo, tu es le bienvenu. »'], 'C’est une idée toute faite sur un groupe (les filles, les garçons).'],
      [2, 'Quelle phrase exprime un préjugé sur Kenzo ?', '« Kenzo va sûrement tout brûler, il ne sait rien faire. »', ['« La cuisine, c’est pour les filles. »', '« Je veux m’inscrire à l’atelier cuisine ! »', '« Kenzo, tu es le bienvenu. »'], 'Emma juge Kenzo sans l’avoir vu cuisiner : c’est un préjugé.'],
      [2, 'Quelle décision est une discrimination ?', 'Refuser Kenzo dans l’équipe', ['Accueillir Kenzo', 'Former les équipes', 'Proposer un atelier cuisine'], 'Refuser Kenzo à cause de ce qu’il est (un garçon) : c’est le traiter moins bien, une discrimination.'],
      [3, 'Quel enchaînement montre la situation ?', 'Stéréotype → préjugé → discrimination', ['Discrimination → préjugé → stéréotype', 'Préjugé → inclusion → égalité', 'Égalité → stéréotype → inclusion'], 'L’idée toute faite (stéréotype) mène à un jugement sur Kenzo (préjugé), puis à un traitement injuste (discrimination).'],
      [3, 'Que fait Mme Diallo ?', 'Elle rappelle l’égalité et inclut Kenzo', ['Elle exclut Jules', 'Elle punit Emma', 'Elle annule l’atelier'], 'Elle rappelle que tout le monde peut s’inscrire : filles et garçons ont les mêmes droits.'],
    ] },
  { id: 'd03-juste', notion: '03', band: 'pdv', type: 'pdv', titre: 'C’est quoi, être juste ?', credit: CLAUDE,
    legende: 'Trois avis sur les aménagements de la classe.',
    question: 'Pour être juste, faut-il donner exactement la même chose à tout le monde ?',
    avis: [
      ['Nora', 'Oui : si un élève reçoit quelque chose de plus, c’est injuste pour les autres.'],
      ['Ilyes', 'Non : Lucas, qui voit mal, a besoin d’un texte agrandi pour lire comme nous.'],
      ['Clara', 'Tout le monde a les mêmes droits, mais on n’a pas tous besoin des mêmes moyens.'],
    ],
    q: [
      [1, 'Que pense Nora ?', 'Il faut donner la même chose à tout le monde', ['Il faut des aménagements', 'Ça dépend des droits', 'Elle n’a pas d’avis'], 'Nora : « si un élève reçoit quelque chose de plus, c’est injuste ».'],
      [2, 'Pourquoi Ilyes parle-t-il de Lucas ?', 'Pour donner l’exemple d’un aménagement utile', ['Pour se moquer de Lucas', 'Pour prouver que Nora a raison', 'Pour changer de sujet'], 'Lucas voit mal : le texte agrandi lui permet de lire comme les autres.'],
      [2, 'Sur quel point Nora et Ilyes ne sont-ils pas d’accord ?', 'Faut-il donner la même chose à tous ?', ['Les élèves ont-ils des droits ?', 'Faut-il lire en classe ?', 'Lucas est-il un élève ?'], 'Nora dit oui, Ilyes dit non.'],
      [3, 'Quelle différence Clara fait-elle ?', 'Entre les droits (les mêmes) et les moyens (selon les besoins)', ['Entre les filles et les garçons', 'Entre les bons et les mauvais élèves', 'Entre l’école et la maison'], 'Clara distingue les droits, égaux pour tous, et les moyens, adaptés aux besoins.'],
    ] },

  // ───────────────────────────── 04 · Respect du corps, protection, consentement
  { id: 'd04-bisou', notion: '04', band: 'image', type: 'image', titre: '« Allez, un bisou… »', credit: MEMO,
    legende: 'Clara ne veut pas donner un bisou à Emma. Emma insiste et se moque d’elle pour la forcer (mémo 04).',
    alt: 'Dans une cour, une fille en pull rayé croise les bras et détourne le regard, l’air mal à l’aise. Une fille blonde en sweat rose pose la main sur son épaule et sourit. Une bulle dit : « Allez, un bisou sinon tu n’es pas ma copine ! »',
    q: [
      [1, 'Que dit Emma dans la bulle ?', '« Allez, un bisou sinon tu n’es pas ma copine ! »', ['« Tu veux jouer avec moi ? »', '« Est-ce que tu es d’accord ? »', '« D’accord, je respecte ton choix. »'], 'On lit la phrase dans la bulle.'],
      [1, 'Que montre la position de Clara ?', 'Elle croise les bras et détourne le regard : elle n’est pas d’accord', ['Elle sourit : elle est d’accord', 'Elle dort', 'Elle court vers Emma'], 'Les bras croisés et le regard détourné montrent un refus.'],
      [2, 'Comment appelle-t-on la phrase d’Emma ?', 'Une pression, un chantage', ['Un accord', 'Une demande polie', 'Un message clair'], '« Sinon tu n’es pas ma copine » : Emma menace pour forcer Clara.'],
      [2, 'Clara a-t-elle le droit de refuser ?', 'Oui : son corps lui appartient', ['Non, car Emma est son amie', 'Seulement si elle donne une raison', 'Seulement si un adulte est là'], 'Chaque personne a droit au respect de son corps : chacun peut refuser.'],
      [3, 'À qui Clara peut-elle en parler si cela recommence ?', 'À un adulte de confiance', ['À personne : c’est un secret', 'Seulement à Emma', 'À tous les élèves de la cour'], 'Si je me sens mal, j’en parle à un adulte de confiance.'],
    ],
    msi: [
      ['Clara croise les bras.', 'vois'],
      ['Emma pose la main sur l’épaule de Clara.', 'vois'],
      ['Clara se sent mal à l’aise.', 'suppose'],
      ['Emma pense que c’est un jeu.', 'suppose'],
      ['Emma est une mauvaise copine.', 'juge'],
      ['Clara est trop timide.', 'juge'],
    ] },
  { id: 'd04-photo', notion: '04', band: 'situation', type: 'dialogue', titre: 'La photo de groupe', credit: CLAUDE,
    legende: 'Pendant une sortie scolaire, Tom veut prendre une photo.',
    lignes: [
      ['Tom', 'Venez, je fais une photo de nous tous !'],
      ['Ali', 'Oui, je suis d’accord !'],
      ['Zoé', '(Elle baisse les yeux et ne répond pas.)'],
      ['Tom', 'Zoé ne dit rien, donc elle est d’accord.'],
      ['Zoé', 'Non… en fait, je préfère ne pas être sur la photo.'],
    ],
    q: [
      [1, 'Qui donne un accord clair ?', 'Ali', ['Zoé', 'Tom', 'Personne'], 'Ali dit clairement : « Oui, je suis d’accord ! »'],
      [1, 'Comment Zoé réagit-elle d’abord ?', 'Elle baisse les yeux et ne répond pas', ['Elle dit oui', 'Elle prend la photo', 'Elle sourit'], 'Zoé ne répond pas : elle reste silencieuse.'],
      [2, 'Quelle erreur Tom fait-il ?', 'Il croit que le silence de Zoé veut dire oui', ['Il demande l’accord du groupe', 'Il écoute Zoé', 'Il range son appareil'], 'Le silence ne signifie pas « oui ».'],
      [2, 'Que devait faire Tom ?', 'Demander à chacun son accord et attendre la réponse', ['Prendre la photo très vite', 'Demander seulement à Ali', 'Prendre la photo de loin'], 'Avant une photo, il faut demander l’accord de chacun.'],
      [3, 'Quelle phrase Tom pourrait-il dire, sans mettre de pression ?', '« Zoé, tu as le droit de dire non. Tu veux être sur la photo ? »', ['« Allez, ne fais pas ta timide ! »', '« Si tu refuses, tu gâches tout. »', '« Tout le monde est d’accord sauf toi. »'], 'On laisse l’autre libre de choisir, sans insister.'],
    ] },
  { id: 'd04-oui', notion: '04', band: 'pdv', type: 'pdv', titre: 'Faut-il toujours demander ?', credit: CLAUDE,
    legende: 'Trois avis sur l’accord avant un geste ou une photo.',
    question: 'Faut-il toujours demander l’accord avant un geste affectueux ou une photo ?',
    avis: [
      ['Nina', 'Entre amis, pas besoin de demander : on se connaît.'],
      ['Léo', 'Il faut toujours demander, même à ses amis.'],
      ['Amel', 'Même si on se connaît bien, chacun peut changer d’avis : il vaut mieux vérifier.'],
    ],
    q: [
      [1, 'Que pense Léo ?', 'Il faut toujours demander l’accord', ['Entre amis, pas besoin de demander', 'Il ne faut jamais faire de photo', 'Il n’a pas d’avis'], 'Léo : « Il faut toujours demander ».'],
      [2, 'Quel argument Nina donne-t-elle ?', 'Entre amis, on se connaît', ['Chacun peut changer d’avis', 'Les photos sont interdites', 'Les adultes décident'], 'Nina : « on se connaît ».'],
      [2, 'De quel avis celui d’Amel se rapproche-t-il ?', 'De celui de Léo', ['De celui de Nina', 'D’aucun des deux', 'Des deux à la fois'], 'Amel pense aussi qu’il faut vérifier l’accord, même entre amis.'],
      [3, 'Quelle idée de la leçon Amel utilise-t-elle ?', 'Chacun peut refuser ou changer d’avis à tout moment', ['Le silence veut dire oui', 'Les amis acceptent tous les mêmes gestes', 'Un secret doit toujours être gardé'], 'Amel rappelle que chacun peut changer d’avis : l’amitié ne remplace pas l’accord.'],
    ] },

  // ───────────────────────────── 05 · Citoyenneté numérique
  { id: 'd05-photo', notion: '05', band: 'image', type: 'image', titre: '« Regarde cette photo ! »', credit: MEMO,
    legende: 'Clara reçoit cette photo d’elle prise lors d’une sortie scolaire. Elle n’a pas donné son accord pour que cette photo soit publiée (mémo 05).',
    alt: 'Une fille en sweat rose regarde son téléphone, l’air inquiet. À côté, la publication affiche une photo d’elle avec des lunettes de soleil, le message « regarde cette photo ! », 124 « j’aime », 15 commentaires et un bouton « Partager ».',
    q: [
      [1, 'Combien de « j’aime » la photo a-t-elle reçus ?', '124', ['15', '24', '1 240'], 'On lit 124 à côté du cœur ; 15 est le nombre de commentaires.'],
      [1, 'D’après la légende, Clara a-t-elle donné son accord pour la publication ?', 'Non', ['Oui', 'La légende ne le dit pas', 'Oui, pour ses amis seulement'], 'La légende le dit : « Elle n’a pas donné son accord ».'],
      [2, 'Quel droit de Clara n’a pas été respecté ?', 'Le droit à l’image', ['Le droit de vote', 'Le droit d’aller à l’école', 'Le droit de jouer'], 'Le droit à l’image permet de décider si notre image peut être publiée.'],
      [2, 'Pourquoi le bouton « Partager » est-il inquiétant ?', 'La photo peut être copiée et diffusée encore plus', ['Il efface la photo', 'Il rend la photo privée', 'Il prévient Clara'], 'Une publication peut être copiée et diffusée, même après sa suppression.'],
      [3, 'Que peut faire Clara ?', 'Demander la suppression, garder une preuve et en parler à un adulte', ['Publier une photo de celui qui l’a publiée', 'Ne rien dire', 'Commenter pour se moquer'], 'J’agis en cas de problème : je ne réponds pas par la moquerie, je garde une preuve, je demande la suppression et j’alerte un adulte.'],
    ],
    msi: [
      ['La photo a reçu 124 « j’aime ».', 'vois'],
      ['Clara tient un téléphone.', 'vois'],
      ['Clara est inquiète de savoir qui a vu la photo.', 'suppose'],
      ['La photo a été envoyée par un camarade de classe.', 'suppose'],
      ['Cette photo est ridicule.', 'juge'],
      ['Celui qui a publié est un menteur.', 'juge'],
    ] },
  { id: 'd05-cadeau', notion: '05', band: 'situation', type: 'message', titre: 'Un cadeau vraiment gratuit ?', credit: CLAUDE,
    legende: 'Message reçu par Lina sur une application de jeux.',
    de: 'SuperCadeaux (inconnu)',
    texte: 'Bravo !!! Tu as gagné une console ! Pour la recevoir, envoie vite ton adresse, ton âge et ton mot de passe. Tu as 10 minutes, sinon le cadeau est perdu !',
    meta: 'Message reçu à 21 h 47',
    q: [
      [1, 'Qui envoie ce message ?', 'Un expéditeur inconnu', ['Un ami de Lina', 'Son école', 'Ses parents'], 'Le message vient de « SuperCadeaux (inconnu) ».'],
      [1, 'Quelle information ne doit-on jamais donner, même à ses amis ?', 'Son mot de passe', ['Le nom de sa ville', 'Son jeu préféré', 'Sa couleur préférée'], 'Un mot de passe est secret.'],
      [2, 'Quel élément doit inquiéter Lina ?', 'On la presse : « Tu as 10 minutes »', ['Le message parle d’une console', 'Le message est en français', 'Il est envoyé le soir'], 'L’urgence sert à empêcher de réfléchir : c’est un signal d’alerte.'],
      [2, 'Quelles données personnelles sont demandées ?', 'L’adresse et l’âge (et le mot de passe, qui est secret)', ['Le nom de la console', 'L’heure du message', 'Aucune'], 'L’adresse et l’âge permettent de retrouver une personne.'],
      [3, 'Quelle suite d’actions est adaptée ?', 'Ne pas répondre, garder une preuve, bloquer, signaler et prévenir un adulte', ['Répondre vite pour ne pas perdre le cadeau', 'Envoyer seulement l’adresse', 'Transférer le message à ses amis'], 'Face à un message inquiétant : je ne réponds pas, je garde une preuve, je bloque, je signale et je préviens un adulte.'],
    ] },
  { id: 'd05-info', notion: '05', band: 'pdv', type: 'pdv', titre: 'Deux informations sur la piscine', credit: CLAUDE,
    legende: 'Deux informations sur la fermeture de la piscine municipale.',
    question: 'Quelle information est la plus fiable ?',
    avis: [
      ['Message A', '« URGENT : la piscine ferme pendant un mois ! Tout le monde le sait. Partagez ! » (anonyme, sans date — partagé 2 600 fois)'],
      ['Information B', '« La piscine municipale sera fermée le mardi 12 mai de 9 h à 12 h pour un nettoyage. » (site officiel de la mairie, publié le 5 mai)'],
    ],
    q: [
      [1, 'Qui est à l’origine de l’information B ?', 'La mairie, sur son site officiel', ['Un inconnu', 'Un élève', 'On ne le sait pas'], 'La source de B est le site officiel de la mairie.'],
      [2, 'Quelle information manque au message A ?', 'L’auteur et la date', ['Le nom de la piscine', 'Le mot « urgent »', 'Le nombre de partages'], 'Le message A est anonyme et sans date : on ne peut pas le vérifier.'],
      [2, 'Que prouve le nombre de partages du message A ?', 'Qu’il a beaucoup circulé, pas qu’il est vrai', ['Qu’il est vrai', 'Qu’il a été vérifié par la mairie', 'Que son auteur est connu'], 'Une information très partagée n’est pas forcément vraie.'],
      [3, 'Quelle information est la plus fiable, et pourquoi ?', 'L’information B : elle est datée et vient d’une source identifiable', ['Le message A : il est très partagé', 'Le message A : il est urgent', 'Les deux : elles parlent de la piscine'], 'Je vérifie la source, l’auteur et la date : l’information B est vérifiable.'],
    ] },
];

export const DOCS = typoDeep(RAW);
export const byDoc = Object.fromEntries(DOCS.map((d) => [d.id, d]));
/** Catégories du classement « je le vois / je le suppose / c'est un jugement » (images). */
export const MSI = typoDeep({ vois: 'Je le vois sur l\'image.', suppose: 'Je le suppose : l\'image ne le montre pas.', juge: 'C\'est un jugement : un avis sur la personne.' });
