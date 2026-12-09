// Fabriques d'exercices communes aux notions d'EMC. Chaque notion (gen/nXX.js) les appelle avec ses propres données.
// Types : questions sur un support (situation, image, points de vue), « je le vois / je le suppose / c'est un jugement »,
// vocabulaire (notions clés), « Qui peut aider ? », classements (fait ou jugement, droit ou devoir…),
// situations « Que faire ? », étapes de la méthode (remise en ordre).
import { DOCS, MSI, byDoc } from '../content/docs.js';
import { E } from '../content/emc.js';
import { byId } from '../content/notions.js';
import { esc, shuffle, imgSrc, cap } from '../lib.js';
import { mix } from './common.js';

const LET = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

// ───────────────────────── Affichage des supports ─────────────────────────
/** Un support, avec sa légende. Le texte est déjà en typographie française (content/docs.js) ; seuls les noms et phrases sont insérés. */
export function supHtml(d) {
  const cap1 = `<p class="sup-leg">${d.legende}</p>`;
  if (d.type === 'image') return `<div class="texte image docs one"><figure class="doc"><img src="${imgSrc(d.id)}" alt="${esc(d.alt)}"><figcaption>${esc(d.legende)}</figcaption></figure></div>`;
  if (d.type === 'dialogue') return `<div class="texte sup dial"><p class="ttitle">${d.titre}</p><ul class="bulles">${d.lignes.map(([n, t], k) => `<li class="${d.lignes.findIndex((x) => x[0] === n) % 2 ? 'r' : 'l'}${/^\(/.test(t) ? ' didas' : ''}"><b>${n}</b><span>${t}</span></li>`).join('')}</ul>${cap1}</div>`;
  if (d.type === 'texte') return `<div class="texte sup txt"><p class="ttitle">${d.titre}</p>${d.paras.map((p) => `<p>${p}</p>`).join('')}${cap1}</div>`;
  if (d.type === 'message') return `<div class="texte sup msg"><p class="ttitle">${d.titre}</p><div class="phone"><p class="from">✉ ${d.de}</p><p class="bubble">${d.texte}</p><p class="meta">${d.meta}</p></div>${cap1}</div>`;
  if (d.type === 'pdv') return `<div class="texte sup pdv"><p class="ttitle">${d.question}</p><ul class="avis">${d.avis.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join('')}</ul>${cap1}</div>`;
  return '';
}

const HINT = {
  situation: 'Relis le texte ou le dialogue : la réponse s’y trouve. Repère qui parle et ce qu’il dit.',
  image: 'Observe l’image : les personnes, leurs gestes, leurs visages, les détails. Lis aussi la légende.',
  pdv: 'Relis chaque avis : qui pense quoi ? avec quel argument ? Cherche ce qui les rapproche et ce qui les oppose.',
};
const LOOK = {
  situation: 'Je lis le support : qui parle ? que se passe-t-il ?',
  image: 'J’observe l’image et je lis la légende.',
  pdv: 'Je lis chaque point de vue et je repère l’argument de chacun.',
};

const base = (notion, level, tkey, band) => ({ notion, level, tkey, viz: [], src: '', ...(band ? { band } : { anyLen: true }) });

// ───────────────────────── Questions sur un support ─────────────────────────
export function supQuestion(d, [level, q, ok, bad, why], i, rng) {
  return {
    ...base(d.notion, level, d.id, d.band), kind: 'choice', key: `${d.notion}|sup|${d.id}|${i}`,
    instr: d.band === 'image' ? 'Observe l’image, puis réponds.' : d.band === 'pdv' ? 'Lis les points de vue, puis réponds.' : 'Lis la situation, puis réponds.',
    texte: supHtml(d), q: esc(q), qPlain: `${d.titre} : ${q}`,
    ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok),
    hint: HINT[d.band],
    solution: [`Je lis la question : ${esc(q)}`, LOOK[d.band], `Je repère l’indice : ${why}`, `Je réponds : <b>${esc(ok)}</b>`],
  };
}

// ───────────────────────── Je le vois / je le suppose / c'est un jugement ─────────────────────────
const MSI_ORDER = ['vois', 'suppose', 'juge'];
const MSI_WHY = {
  vois: 'je peux le montrer du doigt sur l’image : c’est un fait',
  suppose: 'l’image ne le montre pas : ce sont des pensées, des sentiments ou une cause que j’imagine',
  juge: 'la phrase donne un avis sur la personne (gentille, méchante, nulle…) : c’est un jugement, pas un fait',
};
export function msiClassify(d, [phrase, cat], i) {
  return {
    ...base(d.notion, 2, d.id, 'image'), kind: 'choice', key: `${d.notion}|msi|${d.id}|${i}`,
    instr: 'Observe l’image. Cette phrase est-elle un fait, une supposition ou un jugement ?',
    texte: supHtml(d), q: `« ${esc(phrase)} »`, qPlain: `${d.titre} : « ${phrase} » — je vois, je suppose ou je juge ?`,
    choices: MSI_ORDER.map((k) => MSI[k]), correct: [MSI_ORDER.indexOf(cat)], stack: true, noShuffle: true, choiceMsgs: null, answerHtml: esc(MSI[cat]),
    hint: 'Est-ce que je le vois sur l’image ? Est-ce que je l’imagine ? Ou est-ce que je donne un avis sur la personne ?',
    solution: [`Je lis la phrase : « ${esc(phrase)} »`, 'Je cherche sur l’image : est-ce que je le vois ?', `Je réfléchis : ${MSI_WHY[cat]}.`, `Je réponds : <b>${esc(MSI[cat])}</b>`],
  };
}
export function msiPick(d, target, phrase, others, i, rng) {
  const Q = { vois: 'Quelle phrase décrit seulement ce que l’on voit (un fait) ?', juge: 'Quelle phrase est un jugement sur une personne ?' }[target];
  return {
    ...base(d.notion, 3, d.id, 'image'), kind: 'choice', key: `${d.notion}|msi3|${d.id}|${target}|${i}`,
    instr: 'Observe l’image, puis choisis.',
    texte: supHtml(d), q: esc(Q), qPlain: `${d.titre} : ${Q}`,
    ...mix(rng, phrase, others), stack: true, choiceMsgs: null, answerHtml: esc(phrase),
    hint: target === 'vois' ? 'Un fait, je peux le montrer du doigt sur l’image.' : 'Un jugement donne un avis sur la personne : gentille, méchante, nulle, timide…',
    solution: ['Je relis chaque phrase.', 'Pour chacune, je me demande : est-ce que je le vois ? est-ce que je le suppose ? est-ce un avis sur la personne ?',
      target === 'vois' ? 'J’écarte les suppositions et les jugements.' : 'J’écarte les faits et les suppositions.', `Je réponds : <b>${esc(phrase)}</b>`],
  };
}
export function msiAll(d, rng) {
  const out = (d.msi || []).map((x, i) => msiClassify(d, x, i));
  for (const target of ['vois', 'juge']) {
    const yes = d.msi.filter((x) => x[1] === target).map((x) => x[0]), no = d.msi.filter((x) => x[1] !== target).map((x) => x[0]);
    if (no.length >= 3) yes.forEach((p, i) => out.push(msiPick(d, target, p, shuffle(rng, no).slice(0, 3), i, rng)));
  }
  return out;
}

// ───────────────────────── Vocabulaire (notions clés) ─────────────────────────
export function vocabAll(id, rng) {
  const V = E[id].vocab, out = [];
  V.forEach(([mot, def], i) => {
    const others = shuffle(rng, V.filter((x) => x[0] !== mot)).slice(0, 3);
    out.push({
      ...base(id, 1, `vocab-${id}`), kind: 'choice', key: `${id}|voc-def|${i}`,
      instr: 'Les mots de la leçon.', q: `Que veut dire <b>${esc(mot)}</b> ?`, qPlain: `Que veut dire « ${mot} » ?`,
      ...mix(rng, cap(def), others.map((x) => cap(x[1]))), stack: true, choiceMsgs: null, answerHtml: esc(cap(def)),
      hint: 'Relis « Les notions clés » de la leçon.',
      solution: [`Je lis le mot : <b>${esc(mot)}</b>.`, 'Je cherche sa définition dans « Les notions clés ».', `${esc(cap(mot))} : ${esc(def)}.`, `Je réponds : <b>${esc(cap(def))}</b>`],
    });
    const others2 = shuffle(rng, V.filter((x) => x[0] !== mot)).slice(0, 3);
    out.push({
      ...base(id, 2, `vocab-${id}`), kind: 'choice', key: `${id}|voc-mot|${i}`,
      instr: 'Les mots de la leçon.', q: `Quel mot correspond à cette définition ? <i>${esc(cap(def))}.</i>`, qPlain: `Quel mot : ${def} ?`,
      ...mix(rng, cap(mot), others2.map((x) => cap(x[0]))), stack: true, choiceMsgs: null, answerHtml: esc(cap(mot)),
      hint: 'Relis « Les mots à connaître et employer ».',
      solution: ['Je lis la définition.', 'Je cherche le mot qui lui correspond dans la leçon.', `${esc(cap(def))} : c’est ${esc(mot)}.`, `Je réponds : <b>${esc(cap(mot))}</b>`],
    });
  });
  return out;
}

// ───────────────────────── Qui peut aider ? ─────────────────────────
export function acteursAll(id, rng) {
  const A = E[id].acteurs, out = [];
  A.forEach(([qui, role], i) => {
    const bad = shuffle(rng, A.filter((x) => x[0] !== qui)).slice(0, 3);
    out.push({
      ...base(id, 1, `act-${id}`), kind: 'choice', key: `${id}|act|${i}`,
      instr: 'Qui peut aider ?', q: `Qui peut aider ainsi ? <i>« ${esc(cap(role))}. »</i>`, qPlain: `Qui : ${role} ?`,
      ...mix(rng, qui, bad.map((x) => x[0])), stack: true, choiceMsgs: null, answerHtml: esc(qui),
      hint: 'Relis « Qui peut aider ? » dans la leçon.',
      solution: ['Je lis ce que fait la personne.', 'Je relis « Qui peut aider ? » dans la leçon.', `${esc(qui)} : ${esc(role)}.`, `Je réponds : <b>${esc(qui)}</b>`],
    });
    const bad2 = shuffle(rng, A.filter((x) => x[0] !== qui)).slice(0, 3);
    out.push({
      ...base(id, 2, `act-${id}`), kind: 'choice', key: `${id}|act-role|${i}`,
      instr: 'Qui peut aider ?', q: `Comment peut aider : <b>${esc(qui)}</b> ?`, qPlain: `${qui} : comment aide-t-il ?`,
      ...mix(rng, cap(role), bad2.map((x) => cap(x[1]))), stack: true, choiceMsgs: null, answerHtml: esc(cap(role)),
      hint: 'Relis « Qui peut aider ? » dans la leçon.',
      solution: ['Je lis le nom de l’acteur.', 'Je relis « Qui peut aider ? » dans la leçon.', `${esc(qui)} : ${esc(role)}.`, `Je réponds : <b>${esc(cap(role))}</b>`],
    });
  });
  return out;
}

// ───────────────────────── Classements ─────────────────────────
export function classesAll(id) {
  const out = [];
  E[id].classes.forEach((C, k) => C.items.forEach(([level, phrase, cat, why], i) => out.push({
    ...base(id, level, `cls-${id}-${k}`), kind: 'choice', key: `${id}|cls|${k}|${i}`,
    instr: C.titre, q: `<span class="cls-phrase">${esc(phrase)}</span>`, qPlain: `${phrase} — ${C.cats[cat]}`,
    choices: C.cats.map(cap), correct: [cat], noShuffle: true, stack: true, choiceMsgs: null, answerHtml: esc(cap(C.cats[cat])),
    hint: 'Relis la phrase mot à mot. Quels mots t’aident à choisir ?',
    solution: [`Je lis la phrase : ${esc(phrase)}`, `Je me demande : ${esc(C.titre.replace(/…$/, ' ?'))}`, esc(why), `Je réponds : <b>${esc(cap(C.cats[cat]))}</b>`],
  })));
  return out;
}

// ───────────────────────── Situations « Que faire ? » ─────────────────────────
export function casAll(id, rng) {
  return E[id].cas.map(([level, sit, q, ok, bad, why, msgs = {}], i) => {
    const m = mix(rng, ok, bad);
    return {
      ...base(id, level, `cas-${id}`), kind: 'choice', key: `${id}|cas|${i}`,
      instr: 'Lis la situation, puis réponds.', q: `<span class="cas-sit">${esc(sit)}</span> <b>${esc(q)}</b>`, qPlain: `${sit} ${q}`,
      ...m, stack: true, choiceMsgs: m.choices.map((c) => msgs[c] || null), answerHtml: esc(ok),
      hint: 'Pense à la méthode de la leçon : quelle action est juste, sûre et respectueuse ?',
      solution: [`Je lis la situation : ${esc(sit)}`, 'J’écarte les réponses dangereuses, injustes ou qui laissent le problème grossir.', esc(why), `Je réponds : <b>${esc(ok)}</b>`],
    };
  });
}

// ───────────────────────── Étapes de la méthode ─────────────────────────
export function methodeAll(id, rng) {
  const steps = byId[id].procedure.map((s) => s.title), n = steps.length, out = [];
  // niveau 1 : quelle est l'étape n° k ?
  steps.forEach((t, k) => {
    const bad = shuffle(rng, steps.filter((x) => x !== t)).slice(0, 3);
    out.push({
      ...base(id, 1, `meth-${id}`), kind: 'choice', key: `${id}|meth-n|${k}`,
      instr: `La méthode en ${n} étapes.`, q: `Quelle est l’étape n° ${k + 1} de la méthode ?`, qPlain: `Étape ${k + 1} de la méthode ?`,
      ...mix(rng, t, bad), stack: true, choiceMsgs: null, answerHtml: esc(t),
      hint: 'Relis « Ma méthode » : les étapes sont numérotées.',
      solution: ['Je relis la méthode de la leçon.', `Elle a ${n} étapes.`, `L’étape n° ${k + 1} est : ${esc(t)}.`, `Je réponds : <b>${esc(t)}</b>`],
    });
  });
  // niveaux 2 et 3 : remettre les étapes dans l'ordre (4 étapes qui se suivent, puis toutes)
  const order = (lv, list, scope) => {
    const shown = shuffle(rng, list), lab = new Map(shown.map((e, j) => [e, LET[j]]));
    return {
      ...base(id, lv, `meth-${id}`), kind: 'order', key: `${id}|meth-ord|${scope}`, noun: 'étapes',
      instr: `Remets ces ${list.length} étapes de la méthode dans l’ordre.`,
      q: `<ol class="events">${shown.map((e) => `<li><b class="pl" aria-hidden="true">${lab.get(e)}</b><span class="sr-only">${lab.get(e)} : </span><span>${esc(e)}</span></li>`).join('')}</ol><span class="qsub">Clique sur les lettres dans l’ordre de la méthode.</span>`,
      qPlain: `Méthode dans l’ordre : ${list.join(', ')}`,
      items: shown.map((e) => lab.get(e)), order: list.map((e) => lab.get(e)),
      answerHtml: list.map((e) => `${lab.get(e)} (${esc(e)})`).join(' → '),
      hint: 'Commence par la première chose à faire. Relis « Ma méthode ».',
      solution: ['Je lis toutes les étapes.', 'Je cherche la première chose à faire, puis la suivante.', `L’ordre de la méthode : ${list.map(esc).join(' → ')}.`, `Je réponds : <b>${list.map((e) => lab.get(e)).join(' → ')}</b>`],
    };
  };
  for (let a = 0; a + 4 <= n; a++) out.push(order(2, steps.slice(a, a + 4), `${a}`));
  out.push(order(3, steps, 'tout'));
  return out;
}

// ───────────────────────── Toute une notion ─────────────────────────
export function notionAll(id, rng) {
  const out = [...vocabAll(id, rng), ...acteursAll(id, rng), ...classesAll(id), ...casAll(id, rng), ...methodeAll(id, rng)];
  for (const d of DOCS.filter((x) => x.notion === id)) {
    d.q.forEach((x, i) => out.push(supQuestion(d, x, i, rng)));
    if (d.msi?.length) out.push(...msiAll(d, rng));
  }
  return out;
}

/** Exemple guidé (Apprendre, étape 3) : une question sur un support, raisonnée en 4 étapes. */
export function guidedModel(id, rng) {
  const M = byId[id].model, d = M.doc ? byDoc[M.doc] : null;
  return {
    notion: id, level: 2, kind: 'choice', key: `${id}|model`, viz: [],
    instr: M.instr, texte: d ? supHtml(d) : '', q: M.q,
    ...mix(rng, M.ok, M.bad), stack: true, answerHtml: M.ok, solution: M.steps,
  };
}
