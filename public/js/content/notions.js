// Contenus pédagogiques : leçon (« Je retiens »), méthode (« Ma méthode »), exemple guidé.
// Sources : mémos de la classe (EMC CM2). « Je réfléchis », « En bref », notions clés, « Qui peut aider ? », méthode,
// « À retenir » et « Ce que je retiens » sont repris des mémos ; « Attention au piège » et les exemples guidés sont rédigés
// par Claude d'après les mémos — À VALIDER (README).
import { DOCS, byDoc } from './docs.js';
import { E } from './emc.js';
import { imgSrc, typoDeep, esc } from '../lib.js';

// Progression de la classe (00 à 05).
const PROG = [
  ['00', 'Conflits et messages clairs', 'Messages clairs'],
  ['01', 'Débats à visée philosophique', 'Débats philosophiques'],
  ['02', 'Droits et devoirs de l’enfant', 'Droits et devoirs'],
  ['03', 'Égalité, respect et discriminations', 'Égalité et discriminations'],
  ['04', 'Respect du corps, protection, consentement (EVAR)', 'Respect du corps, consentement'],
  ['05', 'Citoyenneté numérique', 'Citoyenneté numérique'],
];

// Numéros d'aide officiels (vérifiés le 9 décembre 2026 sur solidarites.gouv.fr et info.gouv.fr).
export const AIDE = {
  '3018': { num: '3018', txt: 'Harcèlement et cyberharcèlement : numéro national gratuit, anonyme et confidentiel, 7 jours sur 7, de 9 h à 23 h (aussi par tchat et appli 3018).' },
  '119': { num: '119', txt: 'Enfance en danger : numéro gratuit et confidentiel, 24 h sur 24 et 7 jours sur 7. Il n’apparaît pas sur la facture.' },
  '17': { num: '17 ou 112', txt: 'En cas de danger immédiat : police, gendarmerie, urgences.' },
};

// ───────────────────────── Blocs de la leçon ─────────────────────────
/** 1. Je réfléchis : une situation (image + texte du mémo). */
const situation = (id, docId, html) => ({ t: 'html', html: `<div class="ereflechis"><p class="hf-title">Je réfléchis : une situation</p><div class="er-in">${docId ? `<img src="${imgSrc(docId)}" alt="${esc(byDoc[docId].alt)}" loading="lazy">` : ''}<div class="er-txt">${html}</div></div></div>` });
/** 3. Les notions clés (mots à connaître et employer). */
const cles = (id) => ({ t: 'html', html: `<div class="ecles"><p class="hf-title">Les notions clés</p><dl>${E[id].vocab.map(([m, d]) => `<div><dt>${m.replace(/^(un |une |le |la |l’)/, '')}</dt><dd>${d.charAt(0).toUpperCase() + d.slice(1)}.</dd></div>`).join('')}</dl></div>` });
/** 4. Qui peut aider ? Les acteurs. */
const acteurs = (id) => ({ t: 'html', html: `<div class="eacteurs"><p class="hf-title">Qui peut aider ? Les acteurs</p><ul>${E[id].acteurs.map(([a, r]) => `<li><b>${a}</b><span>${r.charAt(0).toUpperCase() + r.slice(1)}.</span></li>`).join('')}</ul></div>` });
/** 6. À retenir (mémo). */
const retenir = (txt) => ({ t: 'html', html: `<div class="eretenir"><p class="hf-title">À retenir</p><p>${txt}</p></div>` });
/** Numéros d'aide (thèmes sensibles). */
const aide = (...nums) => ({ t: 'html', html: `<div class="eaide" role="note"><p class="hf-title">Besoin d’aide ? Tu n’es pas seul.</p><p>Parle à un adulte de confiance : un parent, ton enseignant, l’infirmière, le directeur… Tu peux aussi appeler :</p><ul>${nums.map((n) => `<li><b class="num">${AIDE[n].num}</b><span>${AIDE[n].txt}</span></li>`).join('')}</ul></div>` });
/** Les supports d'étude de la notion, en vignettes (non utilisé : l'image du mémo est déjà dans « Je réfléchis »). */
export const docsThumbs = (id) => ({ t: 'html', html: `<div class="hdocs"><p class="hf-title">Les supports de la leçon</p><ul>${DOCS.filter((d) => d.notion === id && d.type === 'image').map((d) => `<li><img src="${imgSrc(d.id)}" alt="${esc(d.alt)}" loading="lazy"><span>${d.titre}</span></li>`).join('')}</ul></div>` });

const RAW = {
  // ───────────────────────── 00
  '00': {
    retiens: {
      top: [situation('00', 'd00-cour', '<p>Dans la cour, Léo et Inès se disputent à propos d’un ballon. Chacun est énervé et parle fort. La situation dégénère.</p><p class="q">Comment peuvent-ils se parler pour se comprendre et trouver une solution sans se blesser ?</p>')],
      points: [
        'Un conflit est normal, mais il doit être réglé sans violence.',
        'Le message clair parle d’un fait précis, pas de la personnalité de l’autre.',
        'Il permet d’exprimer son émotion et son besoin.',
        'Il faut parler calmement et écouter la réponse de l’autre.',
        'Un message clair ne sert pas à accuser, insulter ou menacer.',
        'Si le conflit continue ou devient violent, il faut demander l’aide d’un adulte.',
      ],
      idea: 'Un conflit peut être résolu sans violence grâce au message clair. Je respecte l’autre, j’exprime ce que je ressens et ce dont j’ai besoin, et je cherche une solution juste.',
      viz: [cles('00'), acteurs('00'), retenir('Ces mots m’aident à mieux comprendre les situations et à communiquer sans violence.')],
      traps: [
        '« Tu es méchant ! » n’est pas un fait : c’est un jugement. Je raconte ce que l’autre a fait (« Quand tu as pris… »), pas ce qu’il est.',
        'Les mots « toujours » et « jamais » accusent l’autre et aggravent le conflit.',
        'Se calmer, ce n’est pas fuir : une fois calme, je reviens parler.',
        'Si la dispute devient violente, je ne m’interpose pas : je vais chercher un adulte.',
      ],
    },
    procedure: [
      { title: 'J’annonce', text: 'Je dis clairement : « Je veux te faire un message clair. »' },
      { title: 'Je raconte les faits', text: 'Je décris ce qui s’est passé, sans juger. « Quand tu… »' },
      { title: 'J’exprime mon ressenti', text: 'Je dis ce que j’ai ressenti, mon émotion. « Je me suis senti… »' },
      { title: 'J’exprime mon besoin', text: 'J’explique ce dont j’ai besoin. « J’ai besoin que… »' },
      { title: 'Je vérifie la compréhension', text: 'Je m’assure que l’autre a compris ce que je veux dire. « As-tu compris ? »' },
      { title: 'Je demande réparation', text: 'Je demande à l’autre de réparer et nous cherchons ensemble une solution. <i>Si besoin : faire appel à des médiateurs neutres (adultes, camarades formés…).</i>' },
    ],
    model: { doc: null, instr: 'Ton camarade s’est moqué de ton dessin devant les autres. Tu te sens blessé.', q: 'Pour l’étape 2 du message clair, quelle phrase raconte le fait sans juger ?',
      ok: '« Quand tu as ri de mon dessin devant les autres… »', bad: ['« Tu es vraiment méchant ! »', '« Tu te moques toujours de tout le monde ! »', '« Tout le monde pense que tu es nul. »'],
      steps: [
        'Je relis la méthode : l’étape 2, c’est <b>je raconte les faits</b>, sans juger. La phrase commence souvent par « Quand tu… ».',
        'J’écarte « Tu es vraiment méchant ! » et « Tout le monde pense que tu es nul » : ce sont des <b>jugements</b> sur la personne, pas des faits.',
        'J’écarte « Tu te moques toujours de tout le monde ! » : le mot <b>« toujours »</b> accuse et aggrave le conflit.',
        'Il reste une phrase qui décrit ce qui s’est passé, précisément : <b>« Quand tu as ri de mon dessin devant les autres… »</b>. Ensuite, je dirai mon émotion (« je me suis senti blessé ») et mon besoin.',
      ] },
  },
  // ───────────────────────── 01
  '01': {
    retiens: {
      top: [situation('01', 'd01-debat', '<p>En classe, les élèves débattent de cette question : <b>« Faut-il toujours obéir aux règles ? »</b></p><p>Chacun donne son avis, écoute les autres, cherche des arguments.</p><p class="q">Comment bien participer à un débat pour réfléchir ensemble ?</p>')],
      points: [
        'Une question philosophique ne possède pas toujours une seule réponse.',
        'Une opinion doit être accompagnée d’un argument.',
        'Un exemple permet d’illustrer une idée, mais ne suffit pas toujours à la prouver.',
        'On peut ne pas être d’accord avec une idée sans attaquer la personne qui l’exprime.',
        'Écouter les autres permet de mieux comprendre la question et de faire évoluer sa pensée.',
        'Chacun a le droit de parler, de se taire ou de changer d’avis.',
      ],
      idea: 'Un débat philosophique aide à comprendre une question importante. J’exprime mon opinion avec des arguments, j’écoute les autres et je respecte chacun.',
      viz: [cles('01'), acteurs('01'), retenir('Un bon débat permet de mieux comprendre une question, de respecter les autres et de construire sa propre pensée.'),
        { t: 'html', html: '<div class="eregles"><p class="hf-title">Règles du débat</p><ul><li>Lever la main</li><li>Parler à tour de rôle</li><li>Ne pas se moquer</li><li>Respecter le temps de parole</li></ul></div>' }],
      traps: [
        'Dans un débat philosophique, il n’y a pas une seule bonne réponse : ce qui compte, ce sont les arguments.',
        '« Je pense que… » sans « parce que… » : il manque l’argument.',
        'Un seul exemple ne prouve pas qu’une idée est toujours vraie.',
        'Changer d’avis n’est pas « perdre » : c’est montrer qu’on a réfléchi.',
      ],
    },
    procedure: [
      { title: 'Je comprends la question', text: 'J’écoute bien pour comprendre ce qui est demandé.' },
      { title: 'J’exprime mon opinion clairement', text: 'Je dis ce que je pense avec mes propres mots.' },
      { title: 'Je donne un argument', text: 'Je montre pourquoi je pense cela.' },
      { title: 'Je donne un exemple', text: 'Je prends une situation concrète qui illustre mon argument.' },
      { title: 'J’écoute les autres', text: 'Je ne coupe pas la parole, je reformule pour être sûr d’avoir bien compris.' },
      { title: 'Je réponds avec respect', text: 'Je peux être d’accord ou pas d’accord, mais je respecte la personne.' },
      { title: 'Je peux changer d’avis', text: 'Les idées des autres peuvent m’aider à réfléchir autrement.' },
    ],
    model: { doc: 'd01-verite', instr: 'Lis cet extrait de débat.', q: 'Quelle réplique est une objection exprimée avec respect ?',
      ok: 'Malo : « Je comprends, mais je ne suis pas d’accord : parfois, un petit mensonge évite de blesser quelqu’un. »',
      bad: ['Yasmine : « Je pense qu’il faut toujours dire la vérité… »', 'Zoé : « Par exemple, si ma grand-mère me tricote un pull… »', 'Malo : « Si j’ai bien compris, tu dis qu’un mensonge fait perdre la confiance des autres ? »'],
      steps: [
        'Je rappelle le sens du mot : une <b>objection</b> est un argument qui discute ou nuance l’idée d’un autre.',
        'Yasmine donne son <b>opinion</b> et son argument ; Zoé donne un <b>exemple</b> (« Par exemple… ») : ce ne sont pas des objections.',
        'Dans sa première réplique, Malo <b>reformule</b> l’idée de Yasmine pour vérifier qu’il a compris : ce n’est pas encore une objection.',
        'Dans sa deuxième réplique, Malo discute l’idée (« je ne suis pas d’accord : parfois… ») sans attaquer Yasmine (« Je comprends ») : c’est <b>une objection exprimée avec respect</b>.',
      ] },
  },
  // ───────────────────────── 02
  '02': {
    retiens: {
      top: [situation('02', 'd02-mairie', '<p>À l’école et dans la vie de tous les jours, nous avons des droits qui nous protègent. Mais nous avons aussi des devoirs pour respecter les autres et faire vivre la communauté.</p><p class="q">Quels sont nos droits et nos devoirs ?</p>')],
      points: [
        'Tous les enfants ont les mêmes droits : être protégés, soignés, instruits et écoutés.',
        'Avoir des droits oblige à respecter les droits des autres.',
        'Les règles et les lois protègent les personnes et organisent la vie collective.',
        'La laïcité garantit la liberté de conscience : chacun peut croire, ne pas croire ou changer de conviction.',
        'Une élection permet de choisir un représentant par un vote libre et secret.',
        'Face au harcèlement, la victime n’est jamais responsable. Il faut la soutenir et alerter un adulte.',
      ],
      idea: 'J’ai des droits qui me protègent et des devoirs pour respecter les autres. Les règles et les lois permettent de bien vivre ensemble. Je participe à la vie collective et je réagis en cas d’injustice.',
      viz: [cles('02'), acteurs('02'), retenir('Connaître mes droits et mes devoirs, c’est participer à une société juste et respectueuse de chacun.'), aide('3018', '119')],
      traps: [
        'Les droits ne sont pas une récompense pour les enfants sages : tous les enfants ont des droits, sans distinction.',
        'Un enfant peut être sanctionné, mais il ne perd jamais ses droits fondamentaux.',
        'Donner son avis ne veut pas dire décider seul : l’avis de l’enfant est écouté et pris en compte.',
        'La laïcité n’interdit pas de croire : elle protège la liberté de chacun de croire ou de ne pas croire.',
      ],
    },
    procedure: [
      { title: 'J’identifie', text: 'Je repère un droit, un devoir, une règle ou une institution.' },
      { title: 'Je comprends', text: 'Je lis ou j’écoute pour comprendre ce que cela veut dire.' },
      { title: 'J’explique', text: 'Je dis pourquoi c’est important pour moi et pour les autres.' },
      { title: 'Je respecte', text: 'Je respecte les droits des autres et j’agis selon les règles.' },
      { title: 'Je participe', text: 'Je m’exprime et je participe à la vie collective (élection, conseil, débats…).' },
      { title: 'Je réagis en cas de problème', text: 'Face au harcèlement ou à une injustice, je cherche de l’aide et je soutiens la personne.' },
    ],
    model: { doc: 'd02-reglement', instr: 'Lis le règlement de la classe.', q: 'L’article 2 décrit-il un droit, un devoir, ou les deux ?',
      ok: 'Un droit et un devoir', bad: ['Un droit seulement', 'Un devoir seulement', 'Une sanction'],
      steps: [
        'J’<b>identifie</b> : je relis l’article 2 — « Chaque élève a le droit de donner son avis, en levant la main et sans se moquer des autres. »',
        'Je repère le <b>droit</b> : « a le droit de donner son avis ». C’est ce qui est permis et garanti à chacun.',
        'Je repère le <b>devoir</b> : « en levant la main et sans se moquer des autres ». C’est ce que je dois faire pour respecter les autres.',
        'J’explique : avoir un droit oblige à respecter les droits des autres. L’article 2 décrit donc <b>un droit et un devoir</b>.',
      ] },
  },
  // ───────────────────────── 03
  '03': {
    retiens: {
      top: [situation('03', 'd03-cour', '<p>Dans la cour, une élève n’est pas invitée à jouer parce qu’elle porte des lunettes et parle différemment. D’autres se moquent d’elle.</p><p class="q">Comment réagir pour que chacun soit respecté et puisse participer ?</p><p class="er-note">Nous sommes tous différents, mais nous avons les mêmes droits. Le respect de chacun permet de bien vivre ensemble.</p>')],
      points: [
        'Toutes les personnes sont différentes, mais elles ont les mêmes droits.',
        'Une différence ne rend pas une personne inférieure à une autre.',
        'Les filles et les garçons ont les mêmes droits et peuvent pratiquer les mêmes activités.',
        'Les stéréotypes peuvent produire des préjugés et conduire à des discriminations.',
        'Un aménagement peut être nécessaire pour permettre à chacun de participer.',
        'La fraternité et la solidarité nous encouragent à respecter, aider et inclure les autres.',
      ],
      idea: 'Nous avons tous les mêmes droits. Respecter les différences, refuser les discriminations et inclure les autres, c’est faire vivre l’égalité et la fraternité.',
      viz: [cles('03'), acteurs('03'), retenir('J’utilise ces mots pour expliquer une situation injuste. Je choisis des mots respectueux qui ne blessent pas les autres. Chacun a le droit d’être lui-même.'), aide('3018')],
      traps: [
        'Ne confonds pas : une <b>différence</b> est une caractéristique ; une <b>discrimination</b> est un traitement injuste.',
        'Un <b>stéréotype</b> vise un groupe (« les filles… ») ; un <b>préjugé</b> vise une personne qu’on ne connaît pas.',
        'Un aménagement n’est pas un privilège : il permet de participer comme les autres.',
        'Rire avec ceux qui se moquent, c’est participer à la moquerie.',
      ],
    },
    procedure: [
      { title: 'Je repère', text: 'Je vois ou j’entends une situation injuste ou des moqueries.' },
      { title: 'Je me questionne', text: 'Je me demande si c’est juste et pourquoi cela blesse.' },
      { title: 'Je refuse de participer', text: 'Je ne me moque pas, je ne partage pas ces idées.' },
      { title: 'Je soutiens la personne', text: 'Je parle à la personne concernée, je lui montre que je suis là.' },
      { title: 'J’alerte un adulte', text: 'Je préviens un adulte de confiance (enseignant, surveillant, parent…).' },
      { title: 'Je participe à l’inclusion', text: 'Je propose des solutions pour que chacun puisse participer. <i>Respecter, c’est reconnaître la valeur de chaque personne.</i>' },
    ],
    model: { doc: 'd03-cour', instr: 'Observe l’image et lis la légende.', q: 'Tu es témoin de cette scène. Que fais-tu d’abord ?',
      ok: 'Je refuse de rire et je vais voir la fille pour lui montrer que je suis là', bad: ['Je ris avec les garçons pour ne pas être visé', 'Je ne fais rien : ce n’est pas mon problème', 'Je lui conseille d’enlever ses lunettes'],
      steps: [
        'Je <b>repère</b> : deux garçons montrent la fille du doigt en riant ; la légende dit qu’elle est exclue à cause de ses lunettes et de sa façon de parler.',
        'Je me <b>questionne</b> : est-ce juste ? Non. Elle est traitée moins bien à cause de ce qu’elle est : c’est une <b>discrimination</b>, et cela la blesse.',
        'J’écarte les réponses qui participent ou laissent faire : rire, ne rien faire, ou lui demander de changer (ce n’est pas à elle de changer).',
        'Je <b>refuse de participer</b> et je <b>soutiens la personne</b>. Si les moqueries continuent, j’<b>alerte un adulte</b>.',
      ] },
  },
  // ───────────────────────── 04
  '04': {
    retiens: {
      top: [situation('04', 'd04-bisou', '<p>Clara ne veut pas donner un bisou à Emma. Emma insiste et se moque d’elle pour la forcer.</p><p class="q">Que ressent Clara ? Est-ce que Clara a le droit de refuser ? Que doit faire Emma ? À qui Clara peut-elle en parler ?</p><p class="er-note">Mon corps m’appartient. Personne n’a le droit de me forcer à faire quelque chose que je ne veux pas.</p>')],
      points: [
        'Chaque personne a droit au respect de son corps et de son intimité.',
        'Avant un geste ou une photo, il faut demander l’accord de l’autre.',
        'Le silence, l’hésitation ou l’absence de réponse ne signifient pas « oui ».',
        'Chacun peut refuser ou changer d’avis à tout moment.',
        'La pression, la menace ou le chantage empêchent de consentir librement.',
        'Un secret qui fait peur, qui rend honteux ou mal à l’aise doit être dit à un adulte.',
        'Une personne qui subit une violence n’en est jamais responsable.',
      ],
      idea: 'Je respecte mon corps et celui des autres. Je demande l’accord, j’écoute le refus et je me protège.',
      viz: [cles('04'), acteurs('04'), retenir('Mon corps m’appartient. J’ai le droit de dire oui, non ou peut-être. Mon choix doit être respecté, tout le temps.'), aide('119', '17')],
      traps: [
        'Celui qui ne dit rien n’a pas dit oui.',
        'Un « oui » obtenu par une menace (« sinon tu n’es plus ma copine ») n’est pas un vrai accord.',
        'Entre amis aussi, on demande l’accord : chacun garde ses propres limites.',
        'On n’a pas besoin d’expliquer un refus pour qu’il soit respecté.',
        'Un secret qui fait peur ne se garde pas : on en parle à un adulte de confiance.',
      ],
    },
    procedure: [
      { title: 'J’observe la situation', text: 'Je repère ce qui se passe et ce que je ressens.' },
      { title: 'Je vérifie mon accord', text: 'Je me demande : « Est-ce que je suis d’accord ou pas ? »' },
      { title: 'J’exprime ma décision', text: 'Je dis « oui » ou « non » clairement, ou je m’éloigne.' },
      { title: 'Je respecte l’autre', text: 'J’accepte son choix et je n’insiste pas. Mon refus est respecté aussi.' },
      { title: 'J’alerte un adulte', text: 'Si je me sens mal ou en danger, j’en parle à un adulte de confiance.' },
      { title: 'Je continue à demander de l’aide', text: 'Je ne garde pas le secret et je cherche de l’aide jusqu’à ce que je sois écouté. <i>« Personne n’a le droit de te faire peur, de te forcer ou de te toucher sans ton accord. »</i>' },
    ],
    model: { doc: 'd04-bisou', instr: 'Observe l’image et lis la légende.', q: 'Si Clara finit par dire « bon, d’accord… », est-ce un vrai accord ?',
      ok: 'Non : ce « oui » serait obtenu par la pression', bad: ['Oui, puisqu’elle a dit oui', 'Oui, car Emma est son amie', 'Oui, si elle sourit après'],
      steps: [
        'J’<b>observe</b> : Clara croise les bras et détourne le regard. Emma lui dit : « Allez, un bisou sinon tu n’es pas ma copine ! »',
        'Je rappelle le mot <b>consentement</b> : un accord donné <b>librement</b> et clairement, pour une action précise.',
        '« Sinon tu n’es pas ma copine » est une <b>menace</b>, un chantage : c’est une <b>pression</b>. Si Clara cède, elle ne choisit pas librement.',
        'Donc ce « oui » ne serait <b>pas un vrai accord</b>. Clara a le droit de refuser ; Emma doit respecter son choix sans insister.',
      ] },
  },
  // ───────────────────────── 05
  '05': {
    retiens: {
      top: [situation('05', 'd05-photo', '<p>Clara reçoit cette photo d’elle prise lors d’une sortie scolaire. Elle n’a pas donné son accord pour que cette photo soit publiée.</p><p class="q">Que doit faire Clara ? Quels sont ses droits et ses devoirs en ligne ?</p><p class="er-note">En ligne aussi, nous avons des droits et des responsabilités. Nos choix ont des conséquences pour nous et pour les autres.</p>')],
      points: [
        'Les règles et les droits doivent être respectés sur Internet.',
        'Un mot de passe est secret et doit être difficile à deviner.',
        'Il faut demander l’accord avant de publier l’image de quelqu’un.',
        'Une publication peut être copiée et diffusée, même après sa suppression.',
        'Une information très partagée n’est pas forcément vraie.',
        'Partager ou commenter un contenu humiliant participe à sa diffusion.',
        'Face à une cyberviolence, la victime n’est jamais responsable.',
      ],
      idea: 'J’utilise Internet avec prudence, je vérifie l’information, je respecte la vie privée et les droits de chacun, et j’alerte un adulte en cas de problème.',
      viz: [cles('05'), acteurs('05'), retenir('Sur Internet, je respecte les autres comme je veux être respecté. Je protège ma vie privée et je vérifie avant de partager.'), aide('3018')],
      traps: [
        'Accepter une photo ne veut pas dire accepter qu’elle soit publiée.',
        'Un compte privé ne garantit pas qu’une publication restera entre amis : elle peut être copiée.',
        'Beaucoup de partages ou de « j’aime » ne prouvent pas qu’une information est vraie.',
        'Partager une photo humiliante « pour rire » ou « pour dénoncer », c’est l’aider à circuler.',
      ],
    },
    procedure: [
      { title: 'J’observe et je réfléchis', text: 'Je prends le temps de comprendre la situation avant d’agir.' },
      { title: 'Je vérifie l’information', text: 'Je cherche la source, l’auteur et la date. Est-ce fiable ?' },
      { title: 'Je protège ma vie privée', text: 'Je limite les informations que je partage et je règle mes paramètres.' },
      { title: 'Je respecte les autres', text: 'Je demande l’accord avant de publier, je ne blesse pas, je respecte les droits de chacun.' },
      { title: 'J’agis en cas de problème', text: 'Je ne réponds pas, je conserve les preuves, je bloque et je signale.' },
      { title: 'J’alerte un adulte de confiance', text: 'Je parle à un adulte si je suis inquiet ou victime. <i>En cas de doute, je fais le choix de la prudence et du respect !</i>' },
    ],
    model: { doc: 'd05-info', instr: 'Lis les deux informations.', q: 'Quelle information est la plus fiable ?',
      ok: 'L’information B', bad: ['Le message A', 'Les deux sont aussi fiables', 'Aucune des deux'],
      steps: [
        'J’<b>observe et je réfléchis</b> : les deux informations parlent de la piscine, mais elles ne disent pas la même chose (un mois ou trois heures).',
        'Je <b>vérifie la source</b> : le message A est anonyme ; l’information B vient du site officiel de la mairie.',
        'Je cherche <b>l’auteur et la date</b> : A n’a ni auteur ni date ; B est daté du 5 mai. Les 2 600 partages de A ne prouvent rien.',
        'L’information <b>B</b> est la plus fiable : elle est datée et vient d’une source identifiable. Je ne partage pas le message A.',
      ] },
  },
};

const CONTENT = typoDeep(RAW);

export const NOTIONS = PROG.map(([id, title, short]) => ({ id, n: id, title, short, ready: !!CONTENT[id], ...CONTENT[id] }));
export const READY = NOTIONS.filter((n) => n.ready);
export const byId = Object.fromEntries(NOTIONS.map((n) => [n.id, n]));
