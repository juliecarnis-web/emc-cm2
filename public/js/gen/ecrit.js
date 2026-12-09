// « J'écris » : une tâche d'écriture = un support (ou aucun), une consigne ciblée sur un savoir-faire,
// l'élève écrit dans son cahier, puis il compare avec la réponse proposée et se note de 1 à 3 étoiles.
// Questions d'opinion ou de débat (task.avis) : il n'y a PAS de bonne réponse unique. La réponse affichée est présentée
// comme « un exemple de réponse argumentée », et les étoiles portent sur la qualité de l'argumentation, pas sur l'avis.
import { ECRIT, SF } from '../content/ecrit.js';
import { byDoc } from '../content/docs.js';
import { esc, pick } from '../lib.js';
import { supHtml } from './emc.js';

const LAB = ['Réponse minimum', 'Réponse enrichie', 'Réponse experte'];
const LAB_AVIS = ['Mon avis et ma raison', 'Un exemple', 'L’autre point de vue et ma conclusion'];
export const labelsOf = (t) => (t.avis ? LAB_AVIS : LAB);
/** Titre de la réponse affichée. */
export const repTitle = (t) => (t.avis ? 'Un exemple de réponse argumentée' : 'Une réponse possible');
export const repNote = (t) => (t.avis ? 'Il n’y a pas une seule bonne réponse : d’autres avis sont possibles. Ce qui compte, c’est d’expliquer ton avis avec une raison et un exemple, en respectant les autres.' : '');
export const GOALS = {
  1: 'Objectif niveau 1 : le paragraphe ①.',
  2: 'Objectif niveau 2 : les paragraphes ① et ②.',
  3: 'Objectif niveau 3 : les paragraphes ①, ② et ③.',
};
/** Ce que veulent dire les étoiles que l'élève se donne. */
export const STARS = [
  [1, 'Ma réponse ressemble un peu à la réponse proposée : il me manque des éléments importants.'],
  [2, 'Ma réponse contient l’essentiel de la réponse proposée.'],
  [3, 'Ma réponse contient presque tout, avec des éléments précis.'],
];
/** Pour une question d'opinion : on évalue l'argumentation, jamais l'avis. */
export const STARS_AVIS = [
  [1, 'J’ai donné mon avis, mais sans vraie raison.'],
  [2, 'J’ai donné mon avis et une raison liée à une règle, un droit ou une valeur.'],
  [3, 'Avis + raison + exemple, et j’ai tenu compte d’un autre point de vue avec respect.'],
];
export const starsOf = (t) => (t.avis ? STARS_AVIS : STARS);

/** Réponse proposée, paragraphes ① à n (HTML). */
export const parasHtml = (t, n = 3, target = 3) => `<ol class="ec-paras">${t.paras.slice(0, n).map((p, k) => `<li class="${k < target ? 'target' : 'extra'}"><b class="ec-n" aria-hidden="true">${'①②③'[k]}</b><span class="ec-lab">${labelsOf(t)[k]}</span><span class="ec-p">${esc(p)}</span></li>`).join('')}</ol>`;

export function ecritExercise(t, level) {
  const sf = SF[t.sf];
  const docs = t.docs.map((d) => byDoc[d]);
  return {
    notion: t.notion, level, kind: 'ecrit', ecrit: true, anyLen: true, key: `${t.notion}|ecrit|${t.id}|${level}`, tkey: `ecrit-${t.id}`,
    instr: `✍️ J’écris dans mon cahier — ${sf.n}. ${sf.titre}`,
    texte: docs.map(supHtml).join(''),
    q: esc(t.q), qPlain: t.q, task: t, sf, goal: GOALS[level],
    aideHtml: `<p class="ec-rappel"><b>Méthode :</b> ${esc(sf.rappel)}</p><p class="ec-mots"><b>Des mots pour t’aider :</b> ${t.aide.map((a) => `<span>${esc(a)}</span>`).join(' ')}</p>`,
    answerHtml: esc(t.paras.slice(0, level).join(' ')),
    hint: sf.rappel, viz: [], src: '',
    solTitle: repTitle(t),
    solution: [`<b>${sf.titre}</b> : ${esc(sf.rappel)}`, ...t.paras.map((p, k) => `<b>${'①②③'[k]} ${labelsOf(t)[k]}</b> — ${esc(p)}`)],
  };
}

export const ecritTasks = (id) => ECRIT.filter((t) => t.notion === id);
export const ecritAll = (id) => ecritTasks(id).flatMap((t) => [1, 2, 3].map((lv) => ecritExercise(t, lv)));
/** Une tâche d'écriture de la notion, au niveau demandé (en évitant les clés déjà vues). */
export function ecritPick(id, level, rng = Math.random, seen = new Set()) {
  const ts = ecritTasks(id);
  if (!ts.length) return null;
  const fresh = ts.filter((t) => ![...seen].some((k) => k.startsWith(`${id}|ecrit|${t.id}|`)));
  return ecritExercise(pick(rng, fresh.length ? fresh : ts), level);
}
