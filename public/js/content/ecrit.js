// « J'écris » : tâches d'écriture. L'élève écrit dans son cahier, puis compare avec la réponse proposée et se donne 1 à 3 étoiles.
// Savoir-faire : les 5 savoir-faire du mémo « EMC CM2 — Mon mémo pour réussir une évaluation », plus « Confronter les points de vue ».
// Questions de débat (notion 01) : celles de la progression de la classe (manuel, « Débats à visée philosophique »).
// Les autres consignes et toutes les réponses sont rédigées par Claude d'après les mémos : À VALIDER.
//
//   sf    : 'identifier' | 'analyser' | 'avis' | 'argumenter' | 'decider' | 'confronter'
//   avis  : true → question d'opinion ou de débat : PAS de bonne réponse unique. La réponse affichée est
//           « un exemple de réponse argumentée » (① mon avis et ma raison, ② un exemple, ③ l'autre point de vue et ma conclusion).
//   docs  : supports affichés ([] : aucun, [a] : un support)
//   q     : la consigne ; aide : « Des mots pour t'aider » ; paras : 3 paragraphes
import { typoDeep } from '../lib.js';

export const SF = typoDeep({
  identifier: { n: 1, titre: 'Identifier', rappel: "Je lis ou j'observe la situation avec attention. Je repère les personnes, les paroles et les actions. Je nomme le droit, le devoir, la règle ou la valeur avec les mots de la leçon." },
  analyser: { n: 2, titre: 'Comprendre et analyser', rappel: "Je relève les faits sans les modifier et je les distingue des jugements. J'identifie le problème et la règle, le droit ou la valeur concernés. J'explique les conséquences pour les personnes et le groupe." },
  avis: { n: 3, titre: 'Exprimer un avis raisonné', rappel: "Je donne clairement mon avis et je le distingue d'un fait. Je donne une raison liée à une règle, une valeur ou un droit. Je respecte les personnes qui pensent autrement : « À mon avis… parce que… »" },
  argumenter: { n: 4, titre: 'Argumenter et justifier', rappel: "Je réponds et je choisis une preuve dans le document ou la situation. Je la relie à une règle, un droit, un devoir ou une valeur. J'explique pourquoi cette preuve justifie ma réponse." },
  decider: { n: 5, titre: 'Décider et proposer une action', rappel: "J'identifie le problème et j'imagine plusieurs solutions. J'écarte les actions dangereuses, injustes ou interdites. Je choisis une action juste et sûre ; si besoin, je demande une aide adaptée. J'explique comment agir, avec qui, et les conséquences possibles." },
  confronter: { n: '★', titre: 'Confronter les points de vue', rappel: "Je lis chaque avis et je le reformule sans le déformer. Je repère les accords et les désaccords : je discute les idées, sans attaquer les personnes. Je cherche une solution commune en respectant les droits de chacun." },
});

const AV = ['À mon avis…', 'parce que…', 'Par exemple…', 'Je comprends que… mais…', 'Donc…'];

export const ECRIT = typoDeep([
  // ───────────────────────────── 00
  { id: '00-a', notion: '00', sf: 'decider', docs: [],
    q: "Ton camarade s'est moqué de ton dessin devant les autres. Tu te sens blessé. Écris le message clair que tu pourrais lui dire, en suivant les 6 étapes.",
    aide: ['Je veux te faire un message clair.', 'Quand tu…', 'Je me suis senti…', "J'ai besoin que…", 'As-tu compris ?', 'Que pourrais-tu faire pour réparer ?'],
    paras: [
      "Je veux te faire un message clair. Quand tu as ri de mon dessin devant les autres, je me suis senti blessé.",
      "J'ai besoin que tu respectes mon travail, même s'il ne te plaît pas. As-tu compris ce que je ressens ?",
      "Pour réparer, tu pourrais t'excuser et, la prochaine fois, me dire gentiment ce que tu penses de mon dessin. Nous pouvons décider ensemble de ne plus nous moquer du travail des autres.",
    ] },
  { id: '00-b', notion: '00', sf: 'analyser', docs: [],
    q: 'Pendant un conflit, Tom crie à Maya : « Tu es nulle et tu casses toujours tout ! » Explique pourquoi cette phrase risque d’aggraver le conflit, puis transforme-la en fait précis.',
    aide: ['Cette phrase juge…', 'Le mot « toujours »…', 'Un fait précis serait…'],
    paras: [
      "Cette phrase risque d'aggraver le conflit parce qu'elle juge Maya (« tu es nulle ») au lieu de parler de ce qui s'est passé.",
      "Le mot « toujours » l'accuse pour toutes les fois, même celles où ce n'était pas vrai : Maya va se défendre et le ton va monter.",
      "Un fait précis serait : « Quand ma règle a été cassée pendant que tu l'utilisais, j'ai été en colère. » Tom pourrait ensuite dire son besoin et chercher une réparation avec Maya.",
    ] },
  { id: '00-c', notion: '00', sf: 'avis', avis: true, docs: ['d00-avis'],
    q: 'Après une dispute, faut-il parler tout de suite à l’autre ? Donne ton avis argumenté.',
    aide: AV,
    paras: [
      "À mon avis, il vaut mieux d'abord se calmer, parce qu'en colère on risque de dire des paroles blessantes et le conflit grossit.",
      "Par exemple, si je crie « tu es nul ! », l'autre se vexe et ne m'écoute plus. Une fois calme, je peux faire un message clair et parler d'un fait précis.",
      "Je comprends Lina : si on attend trop longtemps, le problème grossit. Donc je pense qu'il faut se calmer, puis revenir parler le jour même.",
    ] },
  { id: '00-d', notion: '00', sf: 'confronter', docs: ['d00-avis'],
    q: 'Compare les avis de Lina, Adam et Sacha : reformule chacun, puis dis sur quoi ils sont d’accord et sur quoi ils ne le sont pas.',
    aide: ['Lina pense que… parce que…', 'Adam pense que…', 'Sacha propose…', 'Ils sont tous d’accord sur…'],
    paras: [
      "Lina pense qu'il faut parler tout de suite, parce que sinon le problème grossit. Adam pense qu'il vaut mieux attendre d'être calme, pour ne pas dire de paroles blessantes.",
      "Ils ne sont pas d'accord sur le moment où il faut parler. Mais ils sont tous d'accord sur un point : il faut régler le conflit.",
      "Sacha propose une solution qui garde une idée de chacun : se calmer d'abord, comme Adam, puis parler le jour même, comme le souhaite Lina.",
    ] },

  // ───────────────────────────── 01 · les 7 débats de la progression
  { id: '01-1', notion: '01', sf: 'avis', avis: true, docs: [], q: 'Débat 1 — Faut-il toujours obéir aux règles ?', aide: AV,
    paras: [
      "À mon avis, il faut obéir aux règles la plupart du temps, parce qu'elles protègent les personnes et permettent de vivre ensemble.",
      "Par exemple, la règle du passage piéton évite les accidents, et la règle du tour de parole permet à chacun de s'exprimer en classe.",
      "Je comprends ceux qui pensent qu'une règle peut être injuste. Dans ce cas, on ne la casse pas seul : on en parle et on demande à la changer, par exemple au conseil des élèves. Donc je pense qu'il faut obéir aux règles, et chercher à changer celles qui sont injustes.",
    ] },
  { id: '01-2', notion: '01', sf: 'avis', avis: true, docs: [], q: 'Débat 2 — Peut-on être ami avec quelqu’un qui pense très différemment de nous ?', aide: AV,
    paras: [
      "Je pense qu'on peut être ami avec quelqu'un qui pense très différemment, parce que l'amitié repose sur le respect et la confiance, pas sur le fait d'avoir les mêmes idées.",
      "Par exemple, deux amis peuvent aimer des équipes de football différentes ou ne pas avoir le même avis sur un film, et continuer à jouer ensemble.",
      "Je comprends que ce soit parfois difficile si on se dispute souvent. Mais on peut discuter des idées sans attaquer la personne. Donc, à mon avis, penser différemment peut même enrichir une amitié.",
    ] },
  { id: '01-3', notion: '01', sf: 'avis', avis: true, docs: [], q: 'Débat 3 — Est-ce toujours juste de donner la même chose à tout le monde ?', aide: AV,
    paras: [
      "À mon avis, ce n'est pas toujours juste de donner la même chose à tout le monde, parce que nous n'avons pas tous les mêmes besoins.",
      "Par exemple, un élève qui voit mal a besoin d'un texte agrandi pour lire comme les autres : ce n'est pas un privilège, c'est ce qui lui permet de participer.",
      "Je comprends ceux qui pensent qu'il faut donner pareil pour éviter les jalousies. Mais un exemple ne suffit pas à tout prouver : pour les droits, tout le monde doit avoir la même chose. Donc je pense qu'on doit avoir les mêmes droits, avec des moyens adaptés à chacun.",
    ] },
  { id: '01-4', notion: '01', sf: 'avis', avis: true, docs: ['d01-verite'], q: 'Débat 4 — Faut-il toujours dire la vérité ?', aide: AV,
    paras: [
      "Je pense qu'il faut presque toujours dire la vérité, parce que le mensonge détruit la confiance entre les personnes.",
      "Par exemple, si un ami découvre que je lui ai menti, il risque de ne plus me croire, même quand je dis vrai.",
      "Malo objecte qu'un petit mensonge peut éviter de blesser. Je comprends son idée, mais on peut souvent dire une chose vraie et gentille, comme remercier sa grand-mère pour le temps passé à tricoter. Donc je nuance mon avis : dire la vérité, mais avec délicatesse.",
    ] },
  { id: '01-5', notion: '01', sf: 'avis', avis: true, docs: ['d01-ecrans'], q: 'Débat 5 — Les écrans nous rapprochent-ils ou nous éloignent-ils des autres ?', aide: AV,
    paras: [
      "Au début, je pensais que les écrans nous éloignent des autres, parce qu'on peut passer des heures seul devant un jeu.",
      "Mais l'exemple d'Inaya m'a fait réfléchir : grâce aux appels en vidéo, elle parle chaque semaine à son cousin qui habite loin. Maël, lui, remarque qu'à table, chacun regarde son téléphone.",
      "Maintenant, je pense comme Thomas : ça dépend de l'usage. Les écrans nous rapprochent quand ils servent à échanger avec ceux qui sont loin ; ils nous éloignent quand ils remplacent les moments partagés avec ceux qui sont près de nous.",
    ] },
  { id: '01-6', notion: '01', sf: 'avis', avis: true, docs: [], q: 'Débat 6 — Être courageux, est-ce ne jamais avoir peur ?', aide: ['Être courageux, c’est…', 'Avoir peur, c’est…', 'La différence entre… et…', 'Par exemple…', 'Donc…'],
    paras: [
      "Je ne pense pas qu'être courageux, c'est ne jamais avoir peur, parce qu'avoir peur, c'est ressentir une émotion face à un danger, alors qu'être courageux, c'est agir malgré cette peur.",
      "Par exemple, un élève qui a peur mais qui va quand même prévenir un adulte quand un camarade est harcelé est courageux.",
      "Quelqu'un qui n'a jamais peur risque même d'être imprudent : il ne voit pas le danger. Donc, à mon avis, le courage n'est pas l'absence de peur, c'est la capacité à la dépasser pour faire ce qui est juste.",
    ] },
  { id: '01-7', notion: '01', sf: 'avis', avis: true, docs: [], q: 'Débat 7 — Avons-nous toujours besoin des autres pour être heureux ?', aide: ['D’un côté…', 'D’un autre côté…', 'Par exemple…', 'Pour ma part, je pense que…'],
    paras: [
      "D'un côté, nous avons besoin des autres pour être heureux, parce que les amis et la famille nous aident, nous écoutent et partagent nos joies.",
      "D'un autre côté, on peut aussi être heureux seul par moments, par exemple en lisant un livre, en dessinant ou en se promenant.",
      "Pour ma part, je pense qu'on n'a pas besoin des autres à chaque instant, mais que, sur une vie entière, le bonheur se construit surtout avec eux. Ma réponse est donc nuancée : les deux comptent.",
    ] },
  { id: '01-8', notion: '01', sf: 'confronter', docs: ['d01-ecrans'],
    q: 'Compare les trois avis du débat sur les écrans : reformule-les, puis dis ce qui les oppose et ce qui peut les rapprocher.',
    aide: ['Inaya pense que…', 'Au contraire, Maël considère que…', 'Thomas propose…'],
    paras: [
      "Inaya pense que les écrans nous rapprochent, parce qu'elle parle en vidéo avec son cousin qui habite loin. Au contraire, Maël considère qu'ils nous éloignent, car à table chacun regarde son téléphone.",
      "Leurs avis s'opposent, mais chacun s'appuie sur un exemple vrai : ils ne parlent pas de la même situation.",
      "Thomas rapproche les deux avis : selon lui, tout dépend de l'usage des écrans et du temps qu'on y passe.",
    ] },

  // ───────────────────────────── 02
  { id: '02-a', notion: '02', sf: 'argumenter', docs: [],
    q: 'Pourquoi peut-on avoir des droits seulement si l’on respecte les droits des autres ? Explique avec un exemple.',
    aide: ['Avoir des droits oblige à…', 'Par exemple…', 'Si chacun…'],
    paras: [
      "Avoir des droits oblige à respecter les droits des autres, car tous les enfants ont les mêmes droits.",
      "Par exemple, j'ai le droit de donner mon avis ; mais si je coupe la parole ou si je me moque des autres, j'empêche mes camarades d'exercer ce même droit.",
      "Si chacun ne pensait qu'à ses propres droits, les plus forts écraseraient les autres. Les règles et les lois servent justement à protéger les droits de chacun.",
    ] },
  { id: '02-b', notion: '02', sf: 'decider', docs: [],
    q: 'Depuis plusieurs semaines, un groupe se moque de Noam et lui prend son goûter. Noam demande à Élise de ne rien dire. Que doit faire Élise ? Propose un plan d’action.',
    aide: ['D’abord…', 'Ensuite…', 'Enfin…', 'Elle ne doit pas…'],
    paras: [
      "D'abord, Élise peut rester près de Noam et lui dire qu'il n'est pas responsable de ce qu'il subit : c'est du harcèlement, car les violences se répètent.",
      "Ensuite, elle doit prévenir rapidement un adulte de confiance (l'enseignant, le directeur, un parent), même si Noam lui a demandé de se taire : ce secret le laisse souffrir.",
      "Enfin, elle ne doit pas menacer les harceleurs ni se battre. Avec l'adulte, elle peut vérifier que les violences cessent. Noam ou ses parents peuvent aussi appeler le 3018.",
    ] },
  { id: '02-c', notion: '02', sf: 'avis', avis: true, docs: ['d02-election'],
    q: 'Les élèves doivent-ils décider de tout à l’école ? Donne ton avis argumenté.',
    aide: AV,
    paras: [
      "À mon avis, les élèves ne doivent pas décider de tout, mais ils doivent pouvoir donner leur avis sur ce qui les concerne, parce que c'est un droit de l'enfant.",
      "Par exemple, au conseil des élèves, ils peuvent proposer des jeux pour la cour ou des règles de vie de la classe.",
      "Je comprends Aya : l'école est faite pour les élèves. Mais pour la sécurité ou les programmes, ce sont les adultes qui sont responsables. Donc je pense comme Lina : proposer, donner son avis, puis décider avec les adultes.",
    ] },
  { id: '02-d', notion: '02', sf: 'identifier', docs: ['d02-reglement'],
    q: 'Dans le règlement, relève un droit, un devoir et une règle sur l’élection. Pour chacun, cite l’article.',
    aide: ['Un droit : article…', 'Un devoir : article…', 'L’élection : article…'],
    paras: [
      "Un droit : chaque élève a le droit d'apprendre dans le calme (article 1).",
      "Un devoir : chacun prend soin du matériel commun et range sa place (article 3).",
      "L'élection : les délégués sont élus par un vote libre et secret (article 5). L'article 4 protège aussi chaque élève contre la violence.",
    ] },

  // ───────────────────────────── 03
  { id: '03-a', notion: '03', sf: 'analyser', docs: ['d03-atelier'],
    q: 'Explique comment, dans l’atelier cuisine, un stéréotype conduit à une discrimination.',
    aide: ['Le stéréotype est…', 'Il entraîne un préjugé :…', 'Cela conduit à une discrimination :…'],
    paras: [
      "Le stéréotype est « La cuisine, c'est pour les filles » : c'est une idée toute faite sur un groupe de personnes.",
      "Il entraîne un préjugé sur Kenzo : Emma pense qu'il va tout brûler, sans l'avoir jamais vu cuisiner.",
      "Cela conduit à une discrimination : Jules refuse Kenzo dans l'équipe à cause de ce qu'il est. C'est injuste, car filles et garçons ont les mêmes droits et peuvent pratiquer les mêmes activités.",
    ] },
  { id: '03-b', notion: '03', sf: 'decider', docs: ['d03-cour'],
    q: 'Tu es témoin de cette scène. Que peux-tu faire ? Propose un plan d’action en trois étapes.',
    aide: ['D’abord, je pourrais…', 'Ensuite…', 'Si la situation continue…'],
    paras: [
      "D'abord, je refuse de rire avec ceux qui se moquent et je dis que ce n'est pas juste.",
      "Ensuite, je vais voir la fille exclue, je lui parle et je l'invite à jouer avec moi, pour qu'elle sache qu'elle n'est pas seule.",
      "Si les moqueries continuent, je préviens un adulte de confiance en décrivant précisément les faits. Ensemble, on peut proposer un jeu où chacun peut participer.",
    ] },
  { id: '03-c', notion: '03', sf: 'avis', avis: true, docs: ['d03-juste'],
    q: 'Pour être juste, faut-il donner exactement la même chose à tout le monde ? Donne ton avis argumenté.',
    aide: AV,
    paras: [
      "À mon avis, être juste ne veut pas toujours dire donner la même chose à tout le monde, parce que nous n'avons pas tous les mêmes besoins.",
      "Par exemple, Lucas, qui voit mal, a besoin d'un texte agrandi pour lire les mêmes informations que nous.",
      "Je comprends Nora, qui a peur que ce soit injuste pour les autres. Mais comme le dit Clara, nous avons tous les mêmes droits ; ce sont les moyens qui changent selon les besoins. Donc un aménagement rétablit l'égalité.",
    ] },
  { id: '03-d', notion: '03', sf: 'confronter', docs: ['d03-juste'],
    q: 'Compare les avis de Nora, Ilyes et Clara. Sur quoi Nora et Ilyes ne sont-ils pas d’accord ? Quelle précision Clara apporte-t-elle ?',
    aide: ['Nora pense que…', 'Au contraire, Ilyes…', 'Clara précise que…'],
    paras: [
      "Nora pense qu'il faut donner la même chose à tout le monde, sinon c'est injuste. Au contraire, Ilyes pense que certains élèves ont besoin d'un aménagement, comme Lucas.",
      "Ils ne sont pas d'accord sur ce qui est juste : donner pareil à tous, ou donner selon les besoins.",
      "Clara précise qu'il faut distinguer les droits, qui sont les mêmes pour tous, et les moyens, qui peuvent être différents. Son avis rapproche celui d'Ilyes et l'idée d'égalité de Nora.",
    ] },

  // ───────────────────────────── 04
  { id: '04-a', notion: '04', sf: 'argumenter', docs: ['d04-bisou'],
    q: 'Clara a-t-elle le droit de refuser ? Justifie ta réponse avec un indice de l’image et une idée de la leçon.',
    aide: ['Oui, Clara a le droit…', 'Sur l’image, on voit que…', 'La leçon dit que…'],
    paras: [
      "Oui, Clara a le droit de refuser, car chaque personne a droit au respect de son corps.",
      "Sur l'image, on voit qu'elle croise les bras et détourne le regard : elle n'est pas d'accord. Emma, elle, lui dit « sinon tu n'es pas ma copine » : c'est une pression.",
      "La leçon dit que la pression, la menace ou le chantage empêchent de consentir librement. Emma doit donc respecter le refus de Clara sans insister.",
    ] },
  { id: '04-b', notion: '04', sf: 'decider', docs: [],
    q: 'Léo confie à Maya un secret qui lui fait peur et le rend mal à l’aise. Que doit faire Maya ? Propose un plan d’action.',
    aide: ['D’abord…', 'Ensuite…', 'Si le premier adulte ne les écoute pas…'],
    paras: [
      "D'abord, Maya écoute Léo, le croit et lui dit qu'il a eu raison d'en parler.",
      "Ensuite, elle l'aide à en parler à un adulte de confiance, comme l'enseignant, l'infirmière ou un parent : un secret qui fait peur ne doit pas être gardé.",
      "Si le premier adulte ne les écoute pas, ils continuent à demander de l'aide à un autre adulte jusqu'à être écoutés. On peut aussi appeler le 119, gratuit, jour et nuit.",
    ] },
  { id: '04-c', notion: '04', sf: 'avis', avis: true, docs: ['d04-oui'],
    q: 'Faut-il toujours demander l’accord avant un geste affectueux ou une photo, même entre amis ? Donne ton avis argumenté.',
    aide: AV,
    paras: [
      "À mon avis, il faut toujours demander l'accord, même entre amis, parce que chaque personne a ses propres limites et peut changer d'avis.",
      "Par exemple, une amie peut aimer les câlins un jour et ne pas en avoir envie le lendemain ; ou accepter une photo mais refuser qu'elle soit publiée.",
      "Je comprends Nina : entre amis, on se connaît bien. Mais comme le dit Amel, connaître quelqu'un ne veut pas dire connaître toujours ses limites. Donc demander, c'est respecter l'autre.",
    ] },
  { id: '04-d', notion: '04', sf: 'analyser', docs: ['d04-photo'],
    q: 'Dans la photo de groupe, quelle erreur Tom fait-il ? Explique, puis écris ce qu’il aurait pu dire à Zoé.',
    aide: ['Tom pense que…', 'Pourtant…', 'Il aurait pu dire :…'],
    paras: [
      "Tom pense que Zoé est d'accord parce qu'elle ne dit rien.",
      "Pourtant, le silence ne signifie pas « oui » : Zoé baisse les yeux, puis finit par dire qu'elle préfère ne pas être sur la photo.",
      "Il aurait pu lui dire : « Zoé, tu as le droit de dire non. Tu veux être sur la photo ? » et attendre sa réponse sans insister.",
    ] },

  // ───────────────────────────── 05
  { id: '05-a', notion: '05', sf: 'decider', docs: ['d05-cadeau'],
    q: 'Lina a reçu ce message. Que doit-elle faire ? Écris son plan d’action dans l’ordre.',
    aide: ['D’abord…', 'Ensuite…', 'Enfin…'],
    paras: [
      "D'abord, Lina ne répond pas et n'envoie ni son adresse, ni son âge, ni son mot de passe : ce sont des données personnelles, et le mot de passe est secret.",
      "Ensuite, elle garde une preuve (une capture d'écran), puis elle bloque l'expéditeur et signale le message.",
      "Enfin, elle prévient un adulte de confiance. Le message inquiétant (inconnu, urgence, demande d'informations) ressemble à une arnaque : elle a bien fait de se méfier.",
    ] },
  { id: '05-b', notion: '05', sf: 'avis', avis: true, docs: [],
    q: 'Partager une photo humiliante « pour rire », est-ce participer au cyberharcèlement ? Donne ton avis argumenté.',
    aide: AV,
    paras: [
      "À mon avis, oui : partager une photo humiliante, même pour rire, c'est participer, parce que cela aide la photo à circuler et augmente les moqueries.",
      "Par exemple, si une photo moqueuse de Sam est partagée dix fois, des dizaines de personnes la voient, et Sam est blessé à chaque fois.",
      "Je comprends que certains pensent que ce n'est pas grave s'ils ne l'ont pas publiée eux-mêmes. Mais la victime n'est jamais responsable, et chacun peut agir : ne pas relayer, signaler et prévenir un adulte. Le 3018 peut aussi aider.",
    ] },
  { id: '05-c', notion: '05', sf: 'argumenter', docs: ['d05-info'],
    q: '« Une information très partagée est forcément fiable. » Es-tu d’accord ? Justifie avec les deux informations.',
    aide: ['Je ne suis pas d’accord parce que…', 'Le message A…', 'L’information B indique au contraire…'],
    paras: [
      "Je ne suis pas d'accord : une information très partagée n'est pas forcément fiable.",
      "Le message A a été partagé 2 600 fois, mais il est anonyme et sans date : on ne peut pas le vérifier. « Tout le monde le sait » n'est pas une preuve.",
      "L'information B indique au contraire une fermeture de trois heures seulement ; elle vient du site officiel de la mairie et elle est datée. Ces éléments prouvent que le nombre de partages ne remplace pas la vérification de la source.",
    ] },
  { id: '05-d', notion: '05', sf: 'analyser', docs: ['d05-photo'],
    q: 'Quel droit de Clara n’a pas été respecté ? Explique pourquoi supprimer la photo ne suffit pas toujours.',
    aide: ['Le droit à l’image…', 'Clara n’a pas…', 'Une publication peut…'],
    paras: [
      "Le droit à l'image de Clara n'a pas été respecté : c'est le droit de décider si notre image peut être publiée.",
      "Clara n'a pas donné son accord pour que cette photo soit publiée. Pourtant, elle a déjà reçu 124 « j'aime ».",
      "Supprimer la photo ne suffit pas toujours, car elle a pu être copiée ou partagée avant. Clara peut garder une preuve, demander la suppression, signaler et en parler à un adulte.",
    ] },
]);
