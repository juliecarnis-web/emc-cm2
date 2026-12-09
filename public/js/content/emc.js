// Banque d'exercices d'EMC (S'entraîner, Apprendre « À toi de jouer », En classe).
// Sources : mémos de la classe (notions clés, « Qui peut aider ? », méthodes, « Je m'entraîne »).
// Les situations, dialogues et questions sont rédigés par Claude d'après les mémos : À VALIDER (voir README).
// Aucune donnée personnelle n'est demandée aux élèves : prénoms et situations sont inventés.
//
// Pour chaque notion :
//   vocab   : [mot, définition] (notions clés du mémo)
//   acteurs : [acteur, ce qu'il fait] (« Qui peut aider ? » du mémo)
//   classes : classements { titre, cats: [libellés], items: [[niveau, phrase, n° de la bonne catégorie, explication]] }
//   cas     : situations du quotidien [niveau, situation, question, bonne réponse, [3 pièges], explication, {piège: message ciblé}?]
// Les supports (dialogues, textes, images) sont dans content/docs.js.
// Typographie : les chaînes sont écrites simplement ; typo() pose l'apostrophe courbe et les espaces insécables.
import { typoDeep } from '../lib.js';

const RAW = {
  // ───────────────────────────── 00 · Conflits et messages clairs
  '00': {
    vocab: [
      ['un conflit', 'un désaccord entre plusieurs personnes'],
      ['une émotion', "ce que l'on ressent, par exemple la colère, la peur ou la tristesse"],
      ['un comportement', "ce qu'une personne fait ou dit"],
      ['un besoin', 'ce qui est important pour se sentir bien et respecté'],
      ['un message clair', 'des paroles organisées pour expliquer un problème sans agresser'],
      ['un accord', 'une solution acceptée par les personnes concernées'],
    ],
    acteurs: [
      ['Moi-même', "je m'exprime calmement et j'utilise le message clair"],
      ['Les camarades', 'ils peuvent écouter et aider à trouver une solution'],
      ["L'enseignant ou l'enseignante", 'il ou elle aide à régler le conflit et assure la sécurité'],
      ['Les parents', 'ils accompagnent et donnent des conseils'],
      ["D'autres adultes de l'école", "le médiateur, le CPE, l'assistant d'éducation… aident aussi à régler le conflit"],
      ['La justice (si besoin)', 'elle protège les personnes et fait respecter la loi'],
    ],
    classes: [
      { titre: 'Dans un message clair, cette phrase exprime…', cats: ['un fait', 'une émotion', 'un besoin', 'un jugement (à éviter)'], items: [
        [1, "Quand tu as pris le ballon alors que c'était mon tour…", 0, 'La phrase raconte ce qui s’est passé, sans juger : c’est un fait.'],
        [1, "Je me suis senti en colère.", 1, 'La colère est une émotion : elle dit ce que je ressens.'],
        [1, "Tu es vraiment égoïste !", 3, '« Égoïste » juge la personnalité de l’autre : c’est un jugement, il risque d’aggraver le conflit.'],
        [1, "J'ai besoin que tu respectes mon tour.", 2, '« J’ai besoin que… » exprime ce qui est important pour moi : c’est un besoin.'],
        [2, "Quand tu as ri de mon dessin devant la classe…", 0, 'La phrase décrit un comportement précis : c’est un fait.'],
        [2, "Tu fais toujours exprès de m'énerver !", 3, '« Toujours » et « exprès » accusent l’autre : c’est un jugement.'],
        [2, "Je me suis senti triste et un peu honteux.", 1, 'Triste, honteux : ce sont des émotions.'],
        [2, "J'ai besoin que tu me demandes avant de prendre mes affaires.", 2, 'La phrase dit ce dont j’ai besoin pour être respecté.'],
        [3, "Tu ne respectes jamais personne.", 3, '« Jamais personne » généralise et juge : ce n’est pas un fait précis.'],
        [3, "Quand tu as déplacé mon cahier sans me le dire…", 0, 'Un comportement précis, décrit sans juger : c’est un fait.'],
        [3, "J'ai eu peur que mon travail soit abîmé.", 1, 'La peur est une émotion.'],
        [3, "J'ai besoin qu'on décide ensemble des règles du jeu.", 2, 'La phrase exprime un besoin et ouvre vers un accord.'],
      ] },
    ],
    cas: [
      [1, 'Pendant la récréation, Hugo pousse Lila et Yanis se met à crier. La dispute devient violente.', 'Que faut-il faire en priorité ?', "Demander rapidement l'aide d'un adulte", ['Se placer au milieu pour les séparer', 'Crier plus fort pour les arrêter', 'Partir sans prévenir personne'], 'Quand un conflit devient violent, on demande l’aide d’un adulte : il assure la sécurité de tous.', { 'Se placer au milieu pour les séparer': 'Tu risques d’être blessé : c’est le rôle d’un adulte.' }],
      [1, 'Inès veut faire un message clair à Léo.', 'Comment peut-elle commencer ?', '« Je veux te faire un message clair. »', ['« Tu vas m’écouter, j’ai raison ! »', '« Tout le monde sait que c’est ta faute. »', '« Tu es encore en train de tricher ! »'], 'La première étape du message clair : j’annonce calmement que je veux parler.'],
      [1, 'Maya est très en colère contre Tom. Elle sent qu’elle va crier.', 'Que peut-elle faire avant de lui parler ?', 'Attendre de retrouver son calme, puis revenir lui parler', ['Lui parler tout de suite en criant', 'Ne plus jamais lui adresser la parole', 'Raconter la dispute à toute la classe'], 'Se calmer d’abord aide à formuler un message clair ; ensuite, il faut revenir parler.', { 'Ne plus jamais lui adresser la parole': 'Le conflit ne se règle pas tout seul : il faut revenir en parler, une fois calmé.' }],
      [2, 'Après le message clair de Nina, Paul répond : « Je ne savais pas que ça te faisait de la peine. »', 'Que doit faire Nina ?', 'Écouter sa réponse pour comprendre son point de vue', ["L'interrompre pour répéter qu'il a tort", 'Partir sans répondre', "Lui demander de s'excuser devant tout le monde"], 'Écouter la réponse de l’autre permet de comprendre son point de vue et de chercher une solution ensemble.'],
      [2, 'Sami a déchiré par accident l’affiche du groupe de Jade.', 'Quelle réparation est adaptée ?', "Reconnaître l'accident, s'excuser et aider à refaire l'affiche", ['Dire que ce n’est pas grave', 'Accuser un autre élève', 'Déchirer une affiche de Jade à son tour'], 'Une réparation adaptée reconnaît le problème et répare ses conséquences.', { 'Déchirer une affiche de Jade à son tour': 'Se venger ne répare rien : le conflit grossit.' }],
      [2, 'Léo et Inès se disputent chaque jour pour le ballon.', 'Quel accord peut régler le conflit durablement ?', 'Décider ensemble d’un tour de rôle pour le ballon', ['Interdire le ballon à Inès', "Laisser le plus fort décider", 'Ne plus jamais jouer ensemble'], 'Un accord est une solution acceptée par les personnes concernées : chacun y trouve son compte.'],
      [3, 'Clara dit à Nassim : « Quand tu as pris ma gomme sans demander, j’ai été agacée. J’ai besoin que tu me demandes. »', 'Quelle étape manque encore à son message clair ?', 'Vérifier que Nassim a compris', ['Raconter le fait', 'Exprimer son émotion', 'Exprimer son besoin'], 'Clara a raconté le fait, dit son émotion et son besoin. Il lui reste à vérifier la compréhension (« As-tu compris ? »), puis à chercher une réparation.'],
      [3, 'Deux élèves n’arrivent pas à se mettre d’accord, même après un message clair.', 'Que peuvent-ils faire ?', 'Faire appel à un médiateur neutre (adulte ou camarade formé)', ['Laisser le conflit grossir', 'Voter pour savoir qui est coupable', 'Régler le problème par la force'], 'Si besoin, on fait appel à des médiateurs neutres : adultes ou camarades formés.'],
    ],
  },

  // ───────────────────────────── 01 · Débats philosophiques
  '01': {
    vocab: [
      ['une question philosophique', 'une question importante qui peut recevoir plusieurs réponses réfléchies'],
      ['une opinion', 'une idée ou un point de vue personnel'],
      ['un argument', 'une raison donnée pour défendre une opinion'],
      ['un exemple', 'une situation précise qui aide à comprendre ou à soutenir un argument'],
      ['une objection', "un argument qui permet de discuter ou de nuancer une idée"],
      ['un débat', 'un échange organisé dans lequel chacun peut exprimer et confronter ses idées'],
    ],
    acteurs: [
      ['Moi-même', "je prépare mes idées, j'écoute et je participe calmement"],
      ['Les camarades', 'ils écoutent, posent des questions et donnent leur point de vue'],
      ["L'enseignant ou l'enseignante", 'il ou elle anime le débat, fait respecter les règles et aide à approfondir la question'],
      ['Les parents', 'ils accompagnent, encouragent et échangent à la maison'],
      ['Les ressources', 'livres, documents, vidéos : elles apportent des idées et des exemples'],
    ],
    classes: [
      { titre: 'Débat : « Faut-il toujours obéir aux règles ? » Cette phrase est…', cats: ['une opinion', 'un argument', 'un exemple', 'une objection'], items: [
        [1, 'Je pense qu’il faut obéir aux règles.', 0, '« Je pense que… » annonce un avis personnel : c’est une opinion.'],
        [1, 'Parce que les règles protègent tout le monde.', 1, '« Parce que… » donne une raison : c’est un argument.'],
        [1, 'Par exemple, au passage piéton, on attend le feu vert pour ne pas être renversé.', 2, '« Par exemple » annonce une situation précise : c’est un exemple.'],
        [2, 'Oui, mais une règle peut parfois être injuste.', 3, '« Oui, mais… » discute l’idée d’un camarade : c’est une objection.'],
        [2, 'À mon avis, on n’est pas obligé d’obéir à une règle injuste.', 0, '« À mon avis » : c’est une opinion.'],
        [2, 'Car sans règles, chacun ferait ce qu’il veut et les plus forts gagneraient toujours.', 1, 'La phrase explique pourquoi les règles sont utiles : c’est un argument.'],
        [3, 'Pourtant, certaines règles ont été changées parce qu’elles étaient injustes.', 3, '« Pourtant » nuance l’idée précédente : c’est une objection.'],
        [3, 'Dans notre classe, la règle du tour de parole permet à chacun de s’exprimer.', 2, 'C’est une situation précise qui illustre l’idée : un exemple.'],
      ] },
      { titre: 'Pendant le débat, cette phrase…', cats: ["reformule l'idée d'un camarade", "répond avec respect", 'attaque la personne'], items: [
        [1, 'Si j’ai bien compris, tu penses que les règles nous protègent.', 0, '« Si j’ai bien compris, tu penses que… » reformule l’idée pour vérifier qu’on l’a comprise.'],
        [1, 'Ton idée est nulle, comme toi.', 2, 'Cette phrase se moque de la personne au lieu de discuter son idée.'],
        [1, 'Je comprends ton idée, mais je ne suis pas d’accord parce que…', 1, 'On peut ne pas être d’accord tout en respectant la personne.'],
        [2, 'Tu dis qu’il faut toujours dire la vérité, c’est bien ça ?', 0, 'La phrase reformule l’idée et vérifie qu’on l’a bien comprise.'],
        [2, 'De toute façon, tu dis toujours n’importe quoi.', 2, 'La phrase juge la personne : elle n’apporte aucun argument.'],
        [2, 'Je ne pense pas comme toi : à mon avis, un mensonge peut parfois protéger quelqu’un.', 1, 'Le désaccord est exprimé avec un argument, sans attaquer.'],
        [3, 'Tu sembles dire qu’un exemple suffit à prouver une idée : c’est ça ?', 0, 'Reformuler sous forme de question aide à vérifier sa compréhension.'],
        [3, 'Ton exemple m’a fait réfléchir, mais il ne montre pas que c’est toujours vrai.', 1, 'La réponse discute l’exemple avec respect et nuance.'],
      ] },
    ],
    cas: [
      [1, 'Pendant le débat, Malo veut parler alors que Zoé n’a pas fini.', 'Que doit-il faire ?', 'Lever la main et attendre son tour', ['Parler plus fort que Zoé', 'Quitter le débat', 'Se moquer de l’idée de Zoé'], 'Règles du débat : lever la main, parler à tour de rôle, ne pas se moquer, respecter le temps de parole.'],
      [1, 'Lina ne veut pas parler aujourd’hui pendant le débat.', 'A-t-elle le droit de se taire ?', 'Oui, chacun a le droit de parler, de se taire ou de changer d’avis', ['Non, tout le monde doit parler', 'Oui, mais elle doit quitter la classe', 'Non, sauf si elle est malade'], 'Le mémo le dit : chacun a le droit de parler, de se taire ou de changer d’avis.'],
      [2, 'À la fin du débat, Adam dit : « En vous écoutant, j’ai changé d’avis. »', 'Que penser de son attitude ?', 'Il a écouté les arguments et fait évoluer sa pensée', ['Il ne sait pas ce qu’il pense', 'Il a perdu le débat', 'Il n’a pas le droit de changer d’avis'], 'Écouter les autres permet de faire évoluer sa pensée : changer d’avis est permis et montre qu’on a réfléchi.'],
      [2, 'Nora donne son avis : « Les écrans nous éloignent des autres. » Elle s’arrête là.', 'Que lui manque-t-il ?', 'Un argument pour expliquer pourquoi elle pense cela', ['Une moquerie pour convaincre', 'Une question pour changer de sujet', 'Rien, une opinion suffit'], 'Une opinion doit être accompagnée d’un argument : « parce que… ».'],
      [2, 'Théo affirme : « Mon cousin a menti une fois et ça s’est bien passé, donc mentir, ce n’est pas grave. »', 'Que peut-on lui répondre ?', 'Un seul exemple ne suffit pas à prouver une idée', ['Il a raison puisqu’il donne un exemple', 'Son cousin a forcément menti', 'Il ne faut jamais donner d’exemple'], 'Un exemple illustre une idée, mais il ne suffit pas toujours à la prouver.'],
      [3, 'La question du débat est : « Être courageux, est-ce ne jamais avoir peur ? »', 'Par quoi est-il utile de commencer ?', 'Définir ce que veulent dire « courage » et « peur »', ['Voter tout de suite pour ou contre', 'Raconter un film d’action', 'Décider qui a raison'], 'Pour bien comprendre la question, on définit d’abord les mots importants et on distingue les notions proches.'],
      [3, 'À la fin du débat, l’enseignante demande une conclusion personnelle.', 'Quelle phrase est une conclusion nuancée ?', 'Je pensais que… ; maintenant, je pense que…, sauf quand…', ['J’ai raison et les autres ont tort.', 'Je ne sais pas, ça ne m’intéresse pas.', 'Tout le monde a dit la même chose.'], 'Une conclusion nuancée relie plusieurs idées et montre comment sa pensée a évolué.'],
    ],
  },

  // ───────────────────────────── 02 · Droits et devoirs de l'enfant
  '02': {
    vocab: [
      ['un droit', 'ce qui est permis ou garanti pour protéger chacun'],
      ['un devoir', "ce que l'on doit faire pour respecter les autres et les règles"],
      ['une institution', 'une organisation qui fait fonctionner la société, comme la mairie, le Parlement ou la justice'],
      ['une élection', 'le choix de représentants par un vote'],
      ['la laïcité', 'le principe qui permet à chacun de croire ou de ne pas croire'],
      ['le harcèlement', 'des violences répétées contre une personne qui ne peut pas se défendre seule'],
    ],
    acteurs: [
      ['Moi-même', "j'apprends mes droits et mes devoirs et je les applique"],
      ['Les camarades', "ils m'écoutent, me respectent et me soutiennent"],
      ["L'enseignant ou l'enseignante", "il ou elle m'explique, m'écoute et m'aide à résoudre des problèmes"],
      ['Les parents', "ils m'accompagnent et m'aident à comprendre la vie en société"],
      ['Les institutions', 'mairie, école, associations, Parlement, justice : elles protègent et organisent la vie collective'],
    ],
    classes: [
      { titre: 'Est-ce un droit, un devoir, ou les deux ?', cats: ['un droit', 'un devoir', 'un droit et un devoir'], items: [
        [1, 'Aller à l’école et recevoir une éducation.', 2, 'Recevoir une éducation est un droit ; aller à l’école est aussi une obligation : c’est un droit et un devoir.'],
        [1, 'Respecter les autres et ne pas se moquer.', 1, 'C’est ce que l’on doit faire pour respecter les autres : un devoir.'],
        [1, 'Être soigné quand on est malade.', 0, 'Être soigné est un droit garanti à tous les enfants.'],
        [2, 'Participer à l’élection des délégués de la classe.', 0, 'Voter pour choisir un représentant est un droit de participation.'],
        [2, 'Dire ce que l’on pense en respectant les autres.', 2, 'S’exprimer est un droit ; le faire en respectant les autres est un devoir.'],
        [2, 'Respecter les règles de la classe et de l’école.', 1, 'Respecter les règles communes est un devoir.'],
        [3, 'Protéger quelqu’un qui se fait harceler, en alertant un adulte.', 1, 'Face au harcèlement, on soutient la victime et on alerte un adulte : c’est un devoir.'],
        [3, 'Être protégé contre toutes les formes de violence.', 0, 'La protection contre la violence est un droit de tous les enfants.'],
        [3, 'Jouer et avoir des loisirs, en laissant les autres jouer aussi.', 2, 'Jouer est un droit ; laisser les autres en profiter aussi est un devoir.'],
      ] },
    ],
    cas: [
      [1, 'À l’école, Bilal pense que seuls les élèves sages ont des droits.', 'Que lui répondre ?', 'Tous les enfants ont des droits, sans distinction', ['Il a raison', 'Seuls les délégués ont des droits', 'Les droits sont réservés aux adultes'], 'Tous les enfants ont les mêmes droits : être protégés, soignés, instruits et écoutés.'],
      [1, 'Il faut voter une loi pour toute la France.', 'Quelle institution vote les lois ?', 'Le Parlement', ['La mairie', "L'école", 'Le conseil des élèves'], 'En France, les lois sont votées par le Parlement.'],
      [1, 'Pendant l’élection des délégués, Sami montre son bulletin à tout le monde et demande aux autres de faire pareil.', 'Quelle règle n’est pas respectée ?', 'Le vote est secret : chacun choisit sans pression', ['Le vote est obligatoire pour les délégués', 'On peut voter plusieurs fois', "Le maître choisit à la place des élèves"], 'Un vote libre et secret permet à chacun de choisir sans pression.'],
      [2, 'Un candidat promet des bonbons à ceux qui voteront pour lui.', 'Pourquoi est-ce un problème ?', 'Il essaie d’influencer le vote par une récompense', ['Il protège le secret du vote', 'Il respecte les autres candidats', 'Il aide chacun à choisir librement'], 'Pour qu’une élection soit équitable, chacun doit choisir librement, sur les idées des candidats.'],
      [2, 'Dans la cour, Emma dit : « À l’école, tout le monde doit avoir la même religion. »', 'Quelle réponse correspond à la laïcité ?', 'Chacun est libre de croire ou de ne pas croire, dans le respect des autres', ['Elle a raison', 'Seuls les adultes peuvent croire', 'Il faut exclure ceux qui pensent autrement'], 'La laïcité garantit la liberté de conscience : chacun peut croire, ne pas croire ou changer de conviction.', { 'Il faut exclure ceux qui pensent autrement': 'Exclure quelqu’un pour ses convictions est une discrimination.' }],
      [2, 'Depuis plusieurs semaines, un groupe se moque de Noam et lui prend son goûter.', 'Que montre cette situation ?', 'Du harcèlement : des violences répétées contre une personne', ['Une simple dispute entre amis', 'Un jeu accepté par tout le monde', 'Un désaccord ponctuel'], 'Les violences se répètent contre une personne qui ne peut pas se défendre seule : c’est du harcèlement.'],
      [3, 'Élise est témoin du harcèlement de Noam. Noam lui demande de ne rien dire.', 'Que doit faire Élise ?', 'Soutenir Noam et prévenir rapidement un adulte de confiance', ['Promettre de garder le secret', 'Se battre avec les harceleurs', 'Attendre que ça s’arrête tout seul'], 'Face au harcèlement, la victime n’est jamais responsable : on la soutient et on alerte un adulte.', { 'Promettre de garder le secret': 'Un secret qui laisse quelqu’un souffrir ne doit pas être gardé : on en parle à un adulte.' }],
      [3, 'Hugo a abîmé un livre de la bibliothèque. Un camarade propose de lui interdire l’école pour toujours.', 'Que penser de cette proposition ?', "Hugo peut avoir une sanction ou réparer, mais il garde son droit à l'éducation", ['C’est juste : il a perdu tous ses droits', 'Il faut voter pour lui retirer ses droits', 'Il ne doit avoir aucune conséquence'], 'Un enfant peut être sanctionné, mais il n’est jamais privé de ses droits fondamentaux.'],
    ],
  },

  // ───────────────────────────── 03 · Égalité, respect et discriminations
  '03': {
    vocab: [
      ["l'égalité", 'le principe selon lequel toutes les personnes ont les mêmes droits'],
      ['une différence', "une caractéristique qui distingue une personne d'une autre"],
      ['un stéréotype', 'une idée toute faite sur un groupe de personnes'],
      ['un préjugé', 'un jugement porté sur une personne sans vraiment la connaître'],
      ['une discrimination', "le fait de traiter moins bien une personne à cause de ce qu'elle est ou de ce que l'on pense d'elle"],
      ["l'inclusion", 'une action qui permet à chacun de participer, malgré ses différences'],
    ],
    acteurs: [
      ['Moi-même', "j'adopte des attitudes respectueuses et je prends position"],
      ['Les camarades', "ils peuvent me soutenir, m'écouter et agir avec moi"],
      ["L'enseignant ou l'enseignante", 'il ou elle écoute, aide à comprendre et met en place des solutions'],
      ['Les parents', 'ils accompagnent, conseillent et peuvent intervenir'],
      ['Les institutions', 'école, mairie, associations, justice : elles protègent les droits de chacun'],
    ],
    classes: [
      { titre: 'Quel mot correspond à cette situation ?', cats: ['un stéréotype', 'un préjugé', 'une discrimination', "l'inclusion"], items: [
        [1, '« Les filles ne sont pas douées en robotique. »', 0, 'C’est une idée toute faite sur un groupe (les filles) : un stéréotype.'],
        [1, 'Le club de théâtre refuse Malik parce qu’il porte des lunettes.', 2, 'Malik est traité moins bien à cause de ce qu’il est : c’est une discrimination.'],
        [1, 'La classe installe une rampe pour qu’Inès, en fauteuil, puisse aller à la bibliothèque.', 3, 'L’aménagement permet à Inès de participer comme les autres : c’est l’inclusion.'],
        [2, 'Sans l’avoir vue jouer, Tom pense que Léa sera nulle au football.', 1, 'Tom juge Léa sans la connaître : c’est un préjugé.'],
        [2, '« Les garçons ne pleurent pas. »', 0, 'C’est une idée toute faite sur tous les garçons : un stéréotype.'],
        [2, 'On propose un ballon sonore pour que Yanis, malvoyant, joue avec son équipe.', 3, 'L’aménagement permet à Yanis de participer : c’est l’inclusion.'],
        [3, 'En voyant le nouveau, Hugo se dit qu’il ne sera sûrement pas sympa parce qu’il parle avec un accent.', 1, 'Hugo juge le nouveau sans le connaître : c’est un préjugé.'],
        [3, 'Un club refuse un enfant uniquement à cause de son accent.', 2, 'Refuser quelqu’un à cause de sa manière de parler est une discrimination.'],
        [3, 'Le groupe change les règles du jeu pour que Nina, qui marche avec des béquilles, puisse jouer.', 3, 'Adapter le jeu pour que chacun participe, c’est l’inclusion.'],
      ] },
    ],
    cas: [
      [1, 'Un camarade se moque d’un autre à cause de son accent.', 'Que peux-tu faire ?', 'Dire que ce n’est pas drôle et que ce n’est pas juste', ['Rire avec les autres', 'Faire comme si de rien n’était', 'Te moquer aussi pour être accepté'], 'Je refuse de participer aux moqueries et je dis qu’elles sont injustes.'],
      [1, 'Une fille veut jouer au foot, mais on lui dit que ce n’est pas pour les filles.', 'Que peux-tu faire ?', 'Dire que filles et garçons ont les mêmes droits', ['Penser que c’est normal', "N'en parler à personne", 'Lui conseiller un autre sport'], 'Les filles et les garçons ont les mêmes droits et peuvent pratiquer les mêmes activités.'],
      [1, 'Tu vois quelqu’un d’isolé parce qu’il est différent.', 'Que peux-tu faire ?', 'Aller lui parler et l’inviter à jouer', ['T’éloigner pour ne pas être avec lui', 'Te moquer aussi', 'Attendre qu’il vienne tout seul'], 'Je soutiens la personne et je participe à l’inclusion.'],
      [2, 'Dans ton groupe, on veut exclure quelqu’un à cause de ses lunettes.', 'Que peux-tu faire ?', 'Proposer qu’on l’accepte tel qu’il est', ["Participer à l'exclusion", 'Ne rien dire', 'Lui demander d’enlever ses lunettes'], 'Une différence ne rend pas une personne inférieure : on refuse l’exclusion.', { 'Lui demander d’enlever ses lunettes': 'Ce n’est pas à la personne de changer pour ressembler aux autres.' }],
      [2, 'Théo dit : « Le texte agrandi de Lucas, c’est un privilège ! »', 'Que lui répondre ?', 'Le texte agrandi permet à Lucas, malvoyant, de lire les mêmes informations que les autres', ['Théo a raison, c’est injuste', 'Tout le monde devrait avoir un texte agrandi', 'Lucas a moins de travail que les autres'], 'Un aménagement répond à un besoin pour permettre à chacun de participer : il rétablit l’égalité.'],
      [2, 'Les moqueries contre Milan se répètent depuis plusieurs jours.', 'Que faut-il faire ?', 'Prévenir un adulte de confiance en décrivant précisément les faits', ['Menacer les moqueurs', 'Essayer de tout régler seul', 'Attendre que Milan se défende'], 'Quand les actes discriminatoires se répètent, on alerte un adulte de confiance.'],
      [3, 'Pour être juste, Nora veut donner exactement la même chose à chaque élève.', 'Quelle idée complète la sienne ?', 'Avoir les mêmes droits peut demander des aides différentes selon les besoins', ['Il faut donner plus de droits à certains', 'L’égalité oblige à avoir les mêmes goûts', 'Un aménagement est toujours un privilège'], 'Être juste ne signifie pas toujours donner la même chose : un aménagement peut être nécessaire pour une participation égale.'],
      [3, 'Une affiche de l’école rappelle la devise « Liberté, Égalité, Fraternité ».', 'Que nous encourage à faire la fraternité ?', 'Respecter, aider et inclure les autres', ['Rester avec ceux qui nous ressemblent', 'Laisser chacun se débrouiller seul', 'Donner les mêmes goûts à tous'], 'La fraternité et la solidarité nous encouragent à respecter, aider et inclure les autres.'],
    ],
  },

  // ───────────────────────────── 04 · Respect du corps, protection, consentement (EVAR)
  '04': {
    vocab: [
      ["l'intimité", 'la partie de notre corps et de notre vie personnelle que nous avons le droit de protéger'],
      ['une limite personnelle', "ce qu'une personne accepte ou refuse pour elle-même"],
      ['le consentement', 'un accord donné librement et clairement pour une action précise'],
      ['un refus', "une parole ou un geste qui montre qu'une personne n'est pas d'accord"],
      ['une pression', 'une parole ou un comportement utilisé pour forcer une personne à accepter'],
      ['un adulte de confiance', "un adulte capable d'écouter, d'aider et de protéger un enfant"],
    ],
    acteurs: [
      ['Moi-même', "je dis stop, je m'éloigne et je demande de l'aide"],
      ['Les camarades', 'ils me soutiennent, me croient et viennent chercher de l’aide'],
      ["L'enseignant ou l'enseignante", 'il ou elle écoute, conseille et met en place des solutions'],
      ['Les parents', "ils m'écoutent, me protègent et m'aident à trouver de l'aide"],
      ["L'école, les associations, les services de santé ou de protection de l'enfance", 'ils peuvent aider et protéger les enfants'],
      ['La justice', 'elle protège les enfants et punit les personnes qui font mal'],
    ],
    classes: [
      { titre: 'Cette réaction est-elle un accord clair ?', cats: ['oui, un accord clair', "non : c'est un silence ou une hésitation", "non : c'est un oui obtenu par la pression", "non : c'est un refus"], items: [
        [1, '« Oui, je suis d’accord pour être sur la photo. »', 0, 'L’accord est donné librement et clairement, pour une action précise.'],
        [1, 'Zoé baisse les yeux et ne répond pas.', 1, 'Le silence ne signifie pas « oui » : il n’y a pas d’accord.'],
        [1, '« Non, je ne veux pas. »', 3, 'C’est un refus clair : on le respecte sans insister.'],
        [2, '« Euh… je ne sais pas trop… »', 1, 'L’hésitation ne signifie pas « oui ».'],
        [2, '« Bon d’accord… » après que son amie lui a dit : « Sinon, tu n’es plus ma copine ! »', 2, 'Ce « oui » vient d’un chantage : ce n’est pas un accord libre.'],
        [2, 'Sami recule et met ses mains derrière son dos.', 3, 'Un geste peut aussi montrer un refus.'],
        [3, '« Oui, tu peux me prendre en photo, mais je ne veux pas qu’elle soit publiée. »', 0, 'L’accord est clair pour la photo… mais seulement pour la photo, pas pour la publication.'],
        [3, 'Jade dit oui après dix minutes d’insistance de ses camarades.', 2, 'Un « oui » obtenu après une longue insistance peut venir de la pression : ce n’est pas un vrai consentement.'],
        [3, '« Finalement, j’ai changé d’avis : je ne veux plus jouer à ce jeu. »', 3, 'Chacun peut changer d’avis à tout moment : c’est un refus à respecter.'],
      ] },
    ],
    cas: [
      [1, 'Tu veux prendre ton camarade en photo.', 'Que fais-tu ?', 'Je lui demande : « Est-ce que c’est d’accord ? »', ['Je prends la photo sans rien dire', 'Je demande à ses amis', 'Je prends la photo pendant qu’il ne regarde pas'], 'Avant un geste ou une photo, il faut demander l’accord de l’autre.'],
      [1, 'Ton ami hésite quand tu lui proposes un jeu.', 'Que fais-tu ?', 'J’accepte son hésitation ou son refus, sans insister', ['J’insiste pour qu’il accepte', 'Je lui dis qu’il n’est plus mon ami', 'Je demande aux autres de le convaincre'], 'Le silence ou l’hésitation ne signifient pas « oui ». On respecte le choix de l’autre.'],
      [1, 'Tu te sens mal à l’aise après un mauvais secret.', 'Que fais-tu ?', 'J’en parle à un adulte de confiance', ['Je garde le secret pour ne pas avoir d’ennuis', "J'attends que ça passe", 'Je le raconte à toute la classe'], 'Un secret qui fait peur, qui rend honteux ou mal à l’aise doit être dit à un adulte.'],
      [2, 'Ce matin, Nina était d’accord pour une accolade. Cet après-midi, elle n’en veut plus.', 'Que faut-il faire ?', 'Respecter son nouveau choix', ['Lui rappeler qu’elle avait dit oui', 'Lui demander une bonne raison', 'Faire l’accolade quand même'], 'Chacun peut refuser ou changer d’avis à tout moment.'],
      [2, 'Pendant un jeu, Sami ne veut pas donner la main. Il ne dit pas pourquoi.', 'Doit-il expliquer son refus pour qu’on le respecte ?', 'Non, chacun peut fixer ses limites sans devoir se justifier', ['Oui, sinon on ne peut pas le respecter', 'Oui, devant toute la classe', 'Non, mais il doit quitter le jeu'], 'Une limite personnelle se respecte, même sans explication.'],
      [2, 'Léo a parlé d’un problème grave à un adulte, mais cet adulte ne l’a pas écouté.', 'Que peut faire Léo ?', 'Demander de l’aide à un autre adulte jusqu’à être écouté', ['Ne plus jamais en parler', 'Attendre que le problème disparaisse', 'Se dire que ce n’est pas grave'], 'Je continue à demander de l’aide jusqu’à ce que je sois écouté.'],
      [3, 'Une personne a subi une violence et n’a pas réussi à dire non.', 'Quelle affirmation est juste ?', 'Elle n’est pas responsable de la violence qu’elle a subie', ['Elle aurait dû dire non plus fort', 'Elle partage la responsabilité', 'Son silence rend la violence acceptable'], 'Une personne qui subit une violence n’en est jamais responsable.'],
      [3, 'Chloé dit à Maëlle : « Si tu ne me prêtes pas ton feutre, je ne serai plus ton amie. »', 'Comment appelle-t-on ce comportement ?', 'Un chantage, une forme de pression', ['Une demande polie', 'Un accord', 'Un conseil'], 'La pression, la menace ou le chantage empêchent de consentir librement.'],
    ],
  },

  // ───────────────────────────── 05 · Citoyenneté numérique
  '05': {
    vocab: [
      ['une donnée personnelle', 'une information qui permet de reconnaître une personne (nom, photo, adresse…)'],
      ['la vie privée', 'la partie de notre vie que nous ne souhaitons pas rendre publique'],
      ['une trace numérique', 'une information laissée quand nous utilisons un appareil ou Internet'],
      ["le droit à l'image", 'le droit de décider si notre image peut être photographiée ou publiée'],
      ['une source', "la personne, le document ou le site à l'origine d'une information"],
      ['le cyberharcèlement', "des violences répétées à l'aide d'outils numériques"],
    ],
    acteurs: [
      ['Moi-même', 'je fais attention à mes choix et je protège mes données'],
      ['Les camarades', "ils peuvent m'écouter, me soutenir et signaler si nécessaire"],
      ["L'enseignant ou l'enseignante", "il ou elle m'aide à comprendre, à réfléchir et à trouver des solutions"],
      ['Les parents', "ils m'accompagnent, fixent des règles et me protègent"],
      ['Les plateformes et outils', 'ils proposent des réglages de confidentialité, des signalements et des aides'],
      ["Les associations et numéros d'aide", 'le 3018 (numéro gratuit contre le harcèlement et le cyberharcèlement) : pour parler et être aidé'],
    ],
    classes: [
      { titre: 'Cette information est-elle…', cats: ['une donnée personnelle', 'un secret à ne jamais partager', 'une information que tout le monde peut connaître'], items: [
        [1, 'Ton adresse.', 0, 'Une adresse permet de retrouver une personne : c’est une donnée personnelle.'],
        [1, 'Ton mot de passe.', 1, 'Un mot de passe est secret : on ne le donne à personne, même à ses amis.'],
        [1, 'Le nom d’une planète.', 2, 'Le nom d’une planète ne permet de reconnaître personne.'],
        [2, 'Une photo de ton visage.', 0, 'Une photo permet de te reconnaître : c’est une donnée personnelle.'],
        [2, 'Le titre de ton livre préféré.', 2, 'Le titre d’un livre ne permet pas de te reconnaître.'],
        [2, 'Le code pour déverrouiller ta tablette.', 1, 'Un code est secret, comme un mot de passe.'],
        [3, 'Ton nom et le nom de ton école, ensemble.', 0, 'Ensemble, ces informations permettent de te retrouver : ce sont des données personnelles.'],
        [3, 'La date d’une fête nationale.', 2, 'C’est une information publique, qui ne concerne personne en particulier.'],
      ] },
      { titre: 'Pour savoir si une information est fiable, cet élément est…', cats: ['un indice de fiabilité', 'un signal d’alerte', 'un élément qui ne prouve rien'], items: [
        [1, 'L’article est daté et signé.', 0, 'Une date et un auteur permettent de vérifier : c’est un indice de fiabilité.'],
        [1, 'Le message est anonyme, sans date ni preuve.', 1, 'Sans auteur ni date, on ne peut pas vérifier : c’est un signal d’alerte.'],
        [1, 'Le message a été partagé 2 600 fois.', 2, 'Le nombre de partages montre que l’information a circulé, pas qu’elle est vraie.'],
        [2, 'L’information vient du site officiel de la mairie.', 0, 'Une source identifiable et officielle est un indice de fiabilité.'],
        [2, 'Le message dit : « Tout le monde le sait ! »', 1, '« Tout le monde le sait » n’est pas une preuve : c’est un signal d’alerte.'],
        [2, 'Le message a reçu beaucoup de « j’aime ».', 2, 'Les « j’aime » ne prouvent pas qu’une information est vraie.'],
        [3, 'Le message te demande de le transférer vite à tous tes contacts.', 1, 'L’urgence et la demande de partage sont des signaux d’alerte.'],
        [3, 'D’autres sources sérieuses donnent la même information.', 0, 'Comparer plusieurs sources est un bon moyen de vérifier.'],
        [3, 'Le message contient une photo.', 2, 'Une photo peut être sortie de son contexte ou modifiée : elle ne prouve rien à elle seule.'],
      ] },
    ],
    cas: [
      [1, 'Tu reçois un message qui te demande ton adresse pour gagner un cadeau.', 'Que fais-tu ?', 'Je ne réponds pas et j’en parle à un adulte', ['Je donne mon adresse pour gagner le cadeau', 'J’envoie seulement mon prénom', 'Je transfère le message à mes amis'], 'Je ne transmets aucune donnée personnelle et j’alerte un adulte.'],
      [1, 'Un camarade publie une photo de toi sans ton accord.', 'Que fais-tu en premier ?', 'Je lui demande de la supprimer et j’en parle à un adulte si besoin', ['Je commente pour me moquer de lui', 'Je publie une photo de lui', 'Je ne dis rien'], 'J’ai le droit à l’image : je demande la suppression et j’alerte un adulte si besoin.'],
      [1, 'Tu vois en ligne une information très choquante qui dit du mal d’une personne.', 'Que fais-tu ?', 'Je ne la partage pas et je vérifie si c’est vrai avant d’agir', ['Je la partage pour prévenir tout le monde', 'Je la commente', 'Je la crois puisqu’elle est en ligne'], 'Une information très partagée n’est pas forcément vraie : je vérifie la source.'],
      [2, 'Clara a accepté une photo souvenir, mais elle ne veut pas qu’elle soit publiée.', 'Que faut-il faire ?', 'Respecter son refus et ne pas publier la photo', ['La publier sur un compte privé', 'La publier puisqu’elle a posé', 'Demander l’avis des autres'], 'Accepter d’être photographié ne veut pas dire accepter d’être publié.'],
      [2, 'Nora veut publier une vidéo de sa fête. On y voit ses amis et une enveloppe avec une adresse.', 'Quel choix est prudent ?', 'Ne rien publier avant d’avoir caché l’adresse et demandé l’accord de ses amis', ['Publier car son compte est privé', 'Publier puis demander les accords', 'Publier en ajoutant une musique'], 'Un compte privé ne garantit pas qu’une vidéo restera entre amis : on protège la vie privée et on demande les accords.'],
      [2, 'Une photo a été supprimée par celui qui l’avait publiée.', 'Peut-elle encore circuler ?', 'Oui, elle a pu être copiée ou partagée avant', ['Non, elle a disparu partout', 'Non, Internet efface toutes les copies', 'Seulement si elle était drôle'], 'Une publication peut être copiée et diffusée, même après sa suppression.'],
      [3, 'Une photo moqueuse de Sam circule dans un groupe de la classe.', 'Quelle suite d’actions aide vraiment Sam ?', 'Ne pas relayer, garder une preuve, bloquer, signaler et prévenir un adulte', ['Partager pour montrer que c’est méchant', 'Ajouter un commentaire amusant', 'Attendre que Sam règle le problème seul'], 'Partager ou commenter un contenu humiliant participe à sa diffusion. On ne relaie pas, on garde une preuve, on bloque, on signale et on prévient un adulte.', { 'Partager pour montrer que c’est méchant': 'Même avec une bonne intention, partager aide la photo à circuler.' }],
      [3, 'Un élève reçoit chaque jour des messages méchants sur une application.', 'Qui est responsable de ces violences ?', 'Les personnes qui les envoient, jamais la victime', ['La victime, car elle utilise l’application', 'La victime, si elle n’a pas bloqué assez vite', 'Tous ceux qui ont un téléphone'], 'Face à une cyberviolence, la victime n’est jamais responsable. Elle peut appeler le 3018.'],
      [3, 'Ton ami te demande ton mot de passe « pour t’aider ».', 'Que fais-tu ?', 'Je le garde secret, même pour mes amis', ['Je le lui donne puisque c’est mon ami', 'Je lui donne seulement la moitié', 'Je l’écris sur mon cahier pour lui'], 'Un mot de passe est secret et doit être difficile à deviner.'],
    ],
  },
};

export const E = typoDeep(RAW);
