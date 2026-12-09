// Ressources complémentaires du manuel de l'enseignante (liens du PDF « C3-CM2-DMC-EMC », 36 liens, 32 adresses différentes, + la Convention de l'UNICEF ajoutée par l'enseignante).
// Affichées seulement dans le mode « En classe » : l'enseignante choisit quand les montrer.
// Champs : notion, doc (support de l'appli, ou « ecrit:ID » pour une question de débat, ou null), type, titre, source, url,
//          manuel (page ou exercice du manuel où le lien apparaît), note (facultatif).
// Les titres des liens Lumni sont tirés de leur adresse : Lumni n'a pas pu être consulté pour les vérifier (voir README, « À valider »).

export const TYPES = {
  video: { ico: '🎬', label: 'Vidéo' },
  dossier: { ico: '🗂', label: 'Dossier' },
  serie: { ico: '📺', label: 'Série' },
};

import { typo } from '../lib.js';

const L = (notion, doc, type, titre, url, manuel, note) => ({ notion, doc, type, titre: typo(titre), source: /youtu/.test(url) ? 'YouTube' : 'Lumni', url: url.replace(/^http:/, 'https:'), manuel, note: note && typo(note) });
const YT = 'Vidéo d’ouverture du chapitre';

export const RESSOURCES = [
  // 00 · Conflits et messages clairs
  L('00', null, 'video', YT, 'https://youtu.be/5RekY_F-RMY', 'chapitre 0, exercice 00'),
  L('00', 'd00-ballon', 'video', 'Comment résoudre notre dispute ?', 'https://www.lumni.fr/video/comment-resoudre-notre-dispute', 'exercice 00'),
  // 01 · Débats
  L('01', null, 'video', YT, 'https://youtu.be/cGdZHgsAbp8', 'ouverture du chapitre 1'),
  L('01', 'd01-debat', 'video', 'À quoi ça sert de débattre ?', 'https://www.lumni.fr/video/a-quoi-ca-sert-de-debattre', 'ouverture du chapitre 1'),
  L('01', 'ecrit:01-1', 'dossier', 'Le droit et la règle', 'https://www.lumni.fr/dossier/le-droit-et-la-regle', 'débat 1 (aussi : exercice 20)'),
  L('01', 'ecrit:01-2', 'video', 'C’est quoi un ami ?', 'https://www.lumni.fr/video/c-est-quoi-un-ami', 'débat 2'),
  L('01', 'ecrit:01-3', 'video', 'Pourquoi, parfois, c’est pas juste ?', 'https://www.lumni.fr/video/pourquoi-parfois-c-est-pas-juste', 'débat 3 (aussi : exercice 35)'),
  L('01', 'ecrit:01-4', 'video', 'Pourquoi, parfois, on ment ?', 'https://www.lumni.fr/video/pourquoi-parfois-on-ment', 'débat 4'),
  L('01', 'ecrit:01-6', 'video', 'Pourquoi, parfois, on a peur ?', 'https://www.lumni.fr/video/pourquoi-parfois-on-a-peur', 'débat 6'),
  // 02 · Droits et devoirs
  L('02', null, 'video', YT, 'https://youtu.be/tAz_u94okHE', 'ouverture du chapitre 2, exercice 20'),
  L('02', 'd02-election', 'video', 'À quoi ça sert de voter ?', 'https://www.lumni.fr/video/a-quoi-ca-sert-de-voter', 'exercice 21'),
  L('02', 'd02-election', 'video', 'L’engagement citoyen', 'https://www.lumni.fr/video/l-engagement-citoyen', 'exercice 22'),
  L('02', null, 'video', 'C’est quoi la laïcité à l’école ?', 'https://www.lumni.fr/video/c-est-quoi-la-laicite-a-l-ecole', 'exercice 23'),
  L('02', null, 'video', 'Lutter contre le harcèlement scolaire', 'https://www.lumni.fr/video/lutter-contre-le-harcelement-scolaire', 'exercice 24', 'Sujet sensible : à regarder avant de le projeter.'),
  L('02', 'd02-textes', 'dossier', 'Convention internationale des droits de l’enfant (texte intégral et résumés, UNICEF France)', 'https://www.unicef.fr/wp-content/uploads/2022/07/convention-des-droits-de-lenfant.pdf', 'ajouté par l’enseignante (09/12)'),
  L('02', 'd02-textes', 'video', 'Est-ce que les droits s’appliquent tout le temps ?', 'https://www.lumni.fr/video/est-ce-que-les-droits-s-appliquent-tout-le-temps', 'exercice 25'),
  // 03 · Égalité
  L('03', null, 'video', YT, 'https://youtu.be/7K0m3umGDHM', 'ouverture du chapitre 3, exercice 30'),
  L('03', 'd03-juste', 'video', 'Tous égaux devant la loi', 'https://www.lumni.fr/video/tous-egaux-devant-la-loi', 'exercice 30'),
  L('03', 'd03-atelier', 'serie', 'L’égalité filles-garçons, on en parle', 'https://www.lumni.fr/programme/l-egalite-filles-garcons-on-en-parle', 'exercices 31 et 32'),
  L('03', 'd03-juste', 'video', 'Comment les enfants handicapés sont-ils accompagnés dans leur scolarité ?', 'https://www.lumni.fr/video/comment-les-enfants-handicapes-sont-ils-accompagnes-dans-leur-scolarite', 'exercice 33'),
  L('03', 'd03-cour', 'dossier', 'Comment parler du racisme et de la discrimination aux enfants ?', 'https://www.lumni.fr/dossier/comment-parler-du-racisme-et-de-la-discrimination-aux-enfants', 'exercice 34', 'D’après son titre, ce dossier s’adresse plutôt aux adultes : à consulter avant la classe.'),
  // 04 · Respect du corps
  L('04', null, 'video', YT, 'https://youtu.be/fB3Vl6QfquE', 'ouverture du chapitre 4, exercice 40', 'Sujet sensible : à regarder avant de le projeter.'),
  L('04', 'd04-bisou', 'video', 'L’intimité', 'https://www.lumni.fr/video/l-intimite-2', 'exercice 40'),
  L('04', 'd04-photo', 'video', 'C’est quoi le consentement ?', 'https://www.lumni.fr/video/c-est-quoi-le-consentement', 'exercices 41, 43 et 45'),
  L('04', 'd04-oui', 'video', 'Le consentement', 'https://www.lumni.fr/video/le-consentement-1', 'exercice 42'),
  L('04', null, 'video', 'Comment reconnaître et signaler les violences dans le périscolaire ?', 'https://www.lumni.fr/video/comment-reconnaitre-et-signaler-les-violences-dans-le-periscolaire', 'exercice 44', 'Sujet sensible ; d’après son titre, plutôt destiné aux adultes : à regarder avant la classe.'),
  // 05 · Numérique
  L('05', null, 'video', YT, 'https://youtu.be/JfcZwT3U0Ik', 'ouverture du chapitre 5, exercice 50'),
  L('05', null, 'video', 'Je dois protéger ma vie privée', 'https://www.lumni.fr/video/je-dois-proteger-ma-vie-privee', 'exercice 50'),
  L('05', 'd05-photo', 'video', 'C’est quoi le droit à l’image ?', 'https://www.lumni.fr/video/c-est-quoi-le-droit-a-l-image', 'exercice 51'),
  L('05', null, 'video', 'Je peux tout dire et tout faire sur les réseaux ?', 'https://www.lumni.fr/video/je-peux-tout-dire-et-tout-faire-sur-les-reseaux', 'exercice 52'),
  L('05', 'd05-info', 'video', 'Comment vérifier une information ?', 'https://www.lumni.fr/video/comment-verifier-une-information', 'exercice 53'),
  L('05', 'd05-cadeau', 'video', 'Arnaques', 'https://www.lumni.fr/video/arnaques', 'exercice 54'),
  L('05', null, 'video', 'Le cyberharcèlement, c’est quoi ?', 'https://www.lumni.fr/video/le-cyberharcelement-c-est-quoi', 'exercice 55', 'Sujet sensible : à regarder avant de le projeter.'),
];

/** Ressources d'une notion, celles du support affiché en premier. */
export function ressourcesOf(notion, docIds = []) {
  const list = RESSOURCES.filter((r) => r.notion === notion);
  const here = list.filter((r) => r.doc && docIds.includes(r.doc));
  return { here, other: list.filter((r) => !here.includes(r)) };
}
