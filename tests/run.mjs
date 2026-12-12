// Tests : node tests/run.mjs  (ou npm test)
// 1. Supports : image présente, légende, description ; chaque question a une seule bonne réponse et 3 pièges distincts ;
//    les phrases « je vois / je suppose / c'est un jugement » ont une catégorie valide.
// 2. Banque EMC (vocabulaire, acteurs, classements, situations) : pas de doublon, pas deux réponses défendables évidentes.
// 3. Chaque exercice possible : bonne réponse acceptée, chaque mauvaise refusée, méthode en 4 étapes, ordre des étapes juste.
// 4. QCM de la leçon : chaque ligne du fichier de la classe reprise ou retirée (avec sa raison), 40 questions par notion (voir aussi tests/qcm.mjs) ; bonne réponse recalculée indépendamment
//    (liste des 30 corrections de la colonne « Answer »), 4 options distinctes, explication non vide.
// 5. « J'écris » : questions d'opinion présentées comme « un exemple de réponse argumentée », jamais comme LA bonne réponse.
// 6. Typographie française dans tout ce qui s'affiche ; numéros d'aide ; aucune donnée personnelle demandée.
// 7. Notions, méthodes, séances (S'entraîner, TNI multi-niveaux), paliers « Supports », ressources du manuel.
import { readFileSync, existsSync } from 'node:fs';
import { GENS, check, makeExercise, makeModel, poolOf } from '../public/js/gen/index.js';
import { DOCS, byDoc, MSI } from '../public/js/content/docs.js';
import { E } from '../public/js/content/emc.js';
import { ECRIT, SF } from '../public/js/content/ecrit.js';
import { ecritAll, repTitle, labelsOf } from '../public/js/gen/ecrit.js';
import { BANDS, createRng } from '../public/js/lib.js';
import { QCM, buildConcept, buildConceptSet } from '../public/js/content/qcm.js';
import { NOTIONS, READY, AIDE } from '../public/js/content/notions.js';
import { buildGroups, buildSession } from '../public/js/session.js';
import { RESSOURCES, TYPES } from '../public/js/content/ressources.js';

let failures = 0, total = 0;
const fail = (where, msg) => { failures++; if (failures < 80) console.error(`✗ ${where} — ${msg}`); };
const ok = (cond, where, msg) => { total++; if (!cond) fail(where, msg); };
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
const flat = (s) => strip(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/\s+/g, ' ');
const fileOk = (rel) => existsSync(new URL(`../public/${rel}`, import.meta.url));
const IDS = Object.keys(GENS);

// ───── 1. Supports ─────
const ids = new Set();
for (const d of DOCS) {
  const w = `support ${d.id}`;
  ok(!ids.has(d.id), w, 'identifiant en double'); ids.add(d.id);
  ok(GENS[d.notion], w, 'notion inconnue');
  ok(d.legende && d.titre && d.credit, w, 'légende, titre ou crédit manquant');
  ok(BANDS.some((b) => b.id === d.band), w, `palier inconnu ${d.band}`);
  if (d.type === 'image') { ok(fileOk(`assets/docs/${d.id}.jpg`) && d.alt?.length > 40, w, 'image absente ou description trop courte'); ok(d.band === 'image', w, 'une image doit être au palier « image »'); }
  if (d.type === 'dialogue') ok(d.lignes.length >= 3 && d.lignes.every(([n, t]) => n && t), w, 'dialogue mal formé');
  if (d.type === 'pdv') ok(d.avis.length >= 2 && d.question && d.band === 'pdv', w, 'points de vue mal formés');
  ok(new Set(d.q.map((x) => x[0])).size >= 2, w, 'au moins 2 niveaux de questions (TNI côte à côte)');
  d.q.forEach(([lv, q, good, bad, why], i) => {
    const wq = `${w} q${i + 1}`;
    ok([1, 2, 3].includes(lv) && q && good && strip(why).length > 10, wq, 'niveau, question, réponse ou explication');
    ok(bad.length === 3 && new Set([good, ...bad].map(flat)).size === 4, wq, '3 pièges distincts de la réponse attendus');
    // « d'après la légende » : la réponse doit s'appuyer sur la légende
    if (/légende/.test(q)) ok(/^Non$|^Oui$/.test(good) || flat(d.legende).includes(flat(good).split(' ').slice(-2).join(' ')), wq, 'réponse absente de la légende');
  });
  for (const [p, cat] of d.msi || []) ok(MSI[cat] && p.length > 8, `${w} msi`, `catégorie invalide (${cat})`);
  if (d.msi) for (const c of ['vois', 'suppose', 'juge']) ok(d.msi.filter((x) => x[1] === c).length >= 2, `${w} msi`, `au moins 2 phrases « ${c} »`);
}
// Les citations entre guillemets d'une réponse « dialogue » existent dans le dialogue
for (const d of DOCS.filter((x) => x.type === 'dialogue')) {
  const all = flat(d.lignes.map((l) => l[1]).join(' '));
  for (const [, q, good] of d.q) if (!/pourrait/.test(q)) for (const m of good.matchAll(/« ([^»]+?) »/g)) ok(all.includes(flat(m[1])), `support ${d.id}`, `citation absente du dialogue : « ${m[1]} »`);
}

// ───── 2. Banque EMC ─────
for (const id of IDS) {
  const B = E[id], w = `banque ${id}`;
  ok(B.vocab.length === 6 && new Set(B.vocab.map((x) => x[0])).size === 6 && new Set(B.vocab.map((x) => x[1])).size === 6, w, '6 notions clés distinctes (mémo)');
  ok(B.acteurs.length >= 5 && new Set(B.acteurs.map((x) => x[0])).size === B.acteurs.length, w, 'au moins 5 acteurs distincts (mémo)');
  for (const [k, C] of B.classes.entries()) {
    ok(C.cats.length >= 3 && C.cats.length <= 4, `${w} classement ${k}`, '3 ou 4 catégories');
    ok(C.cats.every((_, c) => C.items.some((it) => it[2] === c)), `${w} classement ${k}`, 'chaque catégorie a au moins une phrase');
    ok(new Set(C.items.map((it) => it[1])).size === C.items.length, `${w} classement ${k}`, 'phrase en double');
  }
  B.cas.forEach(([lv, sit, q, good, bad, why, msgs = {}], i) => {
    ok([1, 2, 3].includes(lv) && sit && q && strip(why).length > 10 && bad.length === 3 && new Set([good, ...bad].map(flat)).size === 4, `${w} situation ${i + 1}`, 'situation invalide');
    for (const k of Object.keys(msgs)) ok(bad.includes(k), `${w} situation ${i + 1}`, `message ciblé sur un piège inconnu : ${k}`);
  });
  ok(B.cas.length >= 7, w, 'au moins 7 situations « Que faire ? »');
}

// ───── 3. Chaque exercice possible ─────
const perNotion = {};
for (const id of IDS) {
  const pool = poolOf(id), keys = new Set();
  perNotion[id] = [1, 2, 3].map((l) => pool.filter((e) => e.level === l).length);
  for (const ex of pool) {
    const w = ex.key;
    ok(!keys.has(ex.key), w, 'exercice en double'); keys.add(ex.key);
    ok([1, 2, 3].includes(ex.level) && ex.notion === id && ex.tkey, w, 'niveau, notion ou tkey invalide');
    ok(ex.anyLen || BANDS.some((b) => b.id === ex.band), w, 'palier « Supports » manquant');
    ok(ex.solution?.length === 4 && ex.solution.every((s) => strip(s).length > 3), w, 'méthode en 4 étapes attendue');
    ok(strip(ex.answerHtml).length > 0 && ex.hint, w, 'réponse ou coup de pouce vide');
    if (ex.kind === 'choice') {
      const n = ex.choices.length;
      ok(n === 4 || (n === 3 && /\|(msi|cls)\|/.test(ex.key)), w, `${n} propositions`);
      ok(new Set(ex.choices.map(flat)).size === n, w, 'propositions identiques');
      ok(ex.correct.length === 1, w, 'une seule bonne réponse attendue');
      ex.choices.forEach((_, k) => ok(check(ex, k).ok === ex.correct.includes(k), w, `proposition ${k + 1} mal évaluée`));
      ok(flat(ex.answerHtml) === flat(ex.choices[ex.correct[0]]), w, 'la réponse affichée ne correspond pas à la bonne proposition');
      if (ex.choiceMsgs) ok(ex.choiceMsgs.length === n && ex.choiceMsgs[ex.correct[0]] === null, w, 'messages ciblés mal alignés');
    } else if (ex.kind === 'order') {
      ok(ex.items.length === ex.order.length && new Set(ex.order).size === ex.order.length, w, 'remise en ordre invalide');
      ok(check(ex, ex.order).ok && !check(ex, [...ex.order].reverse()).ok, w, 'ordre juste refusé ou ordre inversé accepté');
      // ordre recalculé : la position de chaque étape dans la méthode de la leçon
      const steps = NOTIONS.find((n) => n.id === id).procedure.map((s) => flat(s.title));
      const shownTitles = ex.order.map((L) => flat(ex.q.match(new RegExp(`aria-hidden="true">${L}</b><span class="sr-only">${L} : </span><span>(.*?)</span></li>`))[1]));
      const pos = shownTitles.map((t) => steps.indexOf(t));
      ok(pos.every((p, i) => p >= 0 && (!i || p > pos[i - 1])), w, 'ordre attendu différent de celui de la méthode');
    } else ok(false, w, `type d’exercice inconnu ${ex.kind}`);
  }
  const m = makeModel(id);
  ok(m.solution.length === 4 && check(m, m.correct[0]).ok && m.choices.length === 4, `exemple guidé ${id}`, 'exemple invalide');
  const rng = createRng(7);
  for (let i = 0; i < 600; i++) {
    const lv = 1 + (i % 3), ex = makeExercise(id, lv, rng);
    ok(ex.level === lv && ex.notion === id, `tirage ${id}`, `niveau ${lv} attendu, ${ex.level} obtenu`);
    if (ex.kind === 'choice') ok(check(ex, ex.correct[0]).ok, `tirage ${ex.key}`, 'bonne réponse refusée après mélange');
  }
}
// Place de la bonne réponse (propositions mélangées) : A, B, C, D aussi souvent les unes que les autres
{
  const pos = [0, 0, 0, 0];
  for (let i = 0; i < 600; i++) for (const e of buildSession({ ids: IDS, count: 10, level: 'mix', rng: createRng(1000 + i) })) if (e.kind === 'choice' && e.choices.length === 4 && !e.noShuffle) pos[e.correct[0]]++;
  const n = pos.reduce((a, b) => a + b, 0);
  ok(pos.every((v) => Math.abs(v / n - 0.25) < 0.03), 'place de la bonne réponse', `répartition A/B/C/D déséquilibrée : ${pos.join(' / ')}`);
}

// ───── 4. QCM de la leçon ─────
const SRC = JSON.parse(readFileSync(new URL('./qcm-source.json', import.meta.url), 'utf8'));
// Corrections de la colonne « Answer » (lignes du fichier) : recalcul indépendant, question par question (README, cas 1).
const CORR = { 3: 1, 4: 2, 5: 3, 7: 1, 8: 2, 9: 3, 11: 1, 12: 2, 13: 3, 15: 1, 16: 2, 17: 3, 19: 1, 20: 2, 21: 3, 43: 1, 44: 2, 45: 3, 47: 1, 48: 2, 49: 3, 51: 1, 52: 2, 53: 3, 55: 1, 56: 2, 57: 3, 59: 1, 60: 2, 61: 3 };
const chapter = (l) => (l <= 21 ? '00' : l <= 41 ? '02' : l <= 61 ? '03' : l <= 81 ? '04' : '05');
const byChap = {};
for (const r of SRC) (byChap[chapter(r.ligne)] ??= []).push(r);
ok(SRC.length === 100, 'QCM', '100 questions dans le fichier de la classe');
// Décembre 2026 (audit validé le 11/12) : la banque passe à 40 questions par notion ; les questions du fichier sont retouchées
// (longueur des propositions, doublons, typographie) et repérées par leur origine « // L<ligne> » ; le détail des contrôles
// (taille, format, longueurs, doublons, typographie, couverture, documents, rotation) est dans tests/qcm.mjs.
// Ici : chaque ligne du fichier est reprise (ou retirée, avec sa raison dans le README) et chaque question C1–C20 est reprise.
const QSRC = readFileSync(new URL('../public/js/content/qcm.js', import.meta.url), 'utf8');
const RETIREES = [13, 73, 80]; // doublons (README, « QCM — mise à jour », problèmes 1, 18 et 20)
for (const r of SRC) {
  const cited = new RegExp(`// L${r.ligne}\\b`).test(QSRC);
  ok(cited !== RETIREES.includes(r.ligne), `QCM ligne ${r.ligne}`, cited ? 'ligne retirée mais encore présente' : 'ligne du fichier ni reprise ni retirée');
}
for (let c = 1; c <= 20; c++) ok(new RegExp(`// C${c}\\b`).test(QSRC), `QCM 01 C${c}`, 'question de la notion 01 non reprise');
ok(new Set(Object.values(QCM).flat().map((x) => flat(x[0]))).size === Object.values(QCM).flat().length, 'QCM', 'question en double');
for (const [id, list] of Object.entries(QCM)) {
  ok(list.length === 40, `QCM ${id}`, `${list.length} questions au lieu de 40`);
  list.forEach(([q, good, bad, why], i) => {
    const w = `QCM ${id}#${i + 1}`;
    ok(bad.length === 3 && new Set([good, ...bad].map(flat)).size === 4 && strip(why).length > 10, w, 'options ou explication');
    ok(/\u00a0\?$/.test(q) || /\.$/.test(q), w, 'la question finit par « ? » précédé d’une espace insécable');
    const ex = buildConcept(id, i, createRng(i));
    ok(ex.choices.length === 4 && ex.correct.length === 1 && ex.choices[ex.correct[0]] === good, w, 'une seule bonne réponse');
  });
}
ok(Object.keys(CORR).length === 30 && SRC.filter((r) => CORR[r.ligne] && CORR[r.ligne] !== r.answer).length === 30, 'QCM', '30 corrections de la colonne « Answer » attendues');
ok(buildConceptSet({ ids: Object.keys(QCM), count: 20, rng: createRng(3) }).length === 20, 'QCM', 'série de 20');

// ───── 5. « J'écris » ─────
const eids = new Set();
for (const t of ECRIT) {
  const w = `J’écris ${t.id}`;
  ok(!eids.has(t.id), w, 'identifiant en double'); eids.add(t.id);
  ok(GENS[t.notion] && SF[t.sf], w, 'notion ou savoir-faire inconnu');
  ok(t.docs.every((d) => byDoc[d]?.notion === t.notion) && t.docs.length <= 1, w, 'support inconnu ou d’une autre notion');
  ok(t.q.length > 20 && t.aide.length >= 2, w, 'consigne ou aide vide');
  ok(t.paras.length === 3 && t.paras.every((p) => p.length > 40) && new Set(t.paras).size === 3, w, '3 paragraphes distincts');
  if (t.avis || t.sf === 'avis') {
    ok(t.avis === true, w, 'une tâche « avis » doit être marquée avis: true');
    ok(repTitle(t) === 'Un exemple de réponse argumentée' && labelsOf(t)[0] === 'Mon avis et ma raison', w, 'une question d’opinion doit être présentée comme un exemple');
    ok(/parce qu|car /.test(t.paras.join(' ')), w, 'l’exemple doit contenir une raison (« parce que… »)');
  }
}
for (const id of IDS) {
  const ts = ECRIT.filter((t) => t.notion === id);
  ok(ts.length >= 4 && ts.some((t) => t.avis), `J’écris ${id}`, 'au moins 4 tâches, dont une question d’opinion');
  ok(new Set(ts.map((t) => t.sf)).size >= (id === '01' ? 2 : 3), `J’écris ${id}`, 'savoir-faire variés');
  for (const ex of ecritAll(id)) {
    ok(check(ex, 3).ok && check(ex, 2).ok && !check(ex, 1).ok && !check(ex, 0).valid, ex.key, 'étoiles mal évaluées');
    ok(ex.solution.length === 4, ex.key, 'méthode + 3 paragraphes attendus');
  }
  const s = buildSession({ ids: [id], count: 10, ecrit: 'avec', rng: createRng(5) });
  ok(s.filter((e) => e.kind === 'ecrit').length === 2, `S’entraîner ${id}`, '« avec » : 2 tâches d’écriture sur 10');
  ok(buildSession({ ids: [id], count: 5, ecrit: 'seul', rng: createRng(6) }).every((e) => e.kind === 'ecrit'), `S’entraîner ${id}`, '« seulement » : que des tâches d’écriture');
}
// Les 7 questions de débat de la progression (manuel, pages 12-13) sont reprises mot pour mot.
const DEBATS = ['Faut-il toujours obéir aux règles ?', 'Peut-on être ami avec quelqu’un qui pense très différemment de nous ?', 'Est-ce toujours juste de donner la même chose à tout le monde ?', 'Faut-il toujours dire la vérité ?', 'Les écrans nous rapprochent-ils ou nous éloignent-ils des autres ?', 'Être courageux, est-ce ne jamais avoir peur ?', 'Avons-nous toujours besoin des autres pour être heureux ?'];
DEBATS.forEach((q, k) => ok(flat(ECRIT.find((t) => t.id === `01-${k + 1}`)?.q || '').endsWith(flat(q)), `débat ${k + 1}`, 'question différente du manuel'));

// ───── 6. Typographie, numéros d'aide, données personnelles ─────
const shown = [];
const collect = (v) => { if (typeof v === 'string') shown.push(v); else if (Array.isArray(v)) v.forEach(collect); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (!['id', 'notion', 'band', 'type', 'sf', 'docs', 'doc', 'url', 'source'].includes(k)) collect(x); }); };
collect(E); collect(DOCS); collect(ECRIT); collect(SF); collect(QCM); collect(NOTIONS.map((n) => ({ title: n.title, short: n.short, retiens: n.retiens, procedure: n.procedure, model: n.model }))); collect(RESSOURCES.map((r) => [r.titre, r.note]));
const textOf = (s) => s.replace(/<[^>]*>/g, ' ');
for (const s of shown) {
  const t = textOf(s);
  ok(!/'/.test(t), 'typographie', `apostrophe droite : ${t.slice(0, 70)}`);
  ok(!/ [?!;:]/.test(t) && !/\S[?!;]/.test(t.replace(/[?!;]+(?=[?!;])/g, '')), 'typographie', `espace insécable manquante avant ? ! ; : — ${t.slice(0, 70)}`);
  ok(!/« |«\S| »|\S»/.test(t), 'typographie', `espaces insécables dans « » — ${t.slice(0, 70)}`);
  ok(!/\b1er\b|\b\d+e\b|\b[IVX]+e siècle/.test(t), 'typographie', `ordinal sans exposant — ${t.slice(0, 70)}`);
  ok(!/(ton|votre) (adresse|prénom|nom) ?:|écris ton nom|donne ton adresse/i.test(t) || /ne |jamais|pas/.test(t), 'données personnelles', `l’élève ne doit donner aucune donnée personnelle : ${t.slice(0, 70)}`);
}
ok(AIDE['3018'].num === '3018' && AIDE['119'].num === '119', 'numéros d’aide', '3018 et 119');
for (const id of ['02', '03', '04', '05']) ok(NOTIONS.find((n) => n.id === id).retiens.viz.some((v) => /class="eaide"/.test(v.html)), `notion ${id}`, 'encadré « Besoin d’aide ? » attendu (thème sensible)');
ok(!/Net Écoute/.test(JSON.stringify(E)), 'numéros d’aide', '« Net Écoute » est devenu le 3018 (2021)');

// ───── 7. Notions, séances, ressources ─────
for (const n of READY) {
  ok(n.retiens.points.length >= 5 && n.retiens.idea && n.retiens.traps.length >= 3 && n.retiens.top?.length, `notion ${n.id}`, 'leçon incomplète');
  ok(n.procedure.length >= 6 && n.procedure.every((s) => s.title && s.text), `notion ${n.id}`, 'méthode du mémo (6 ou 7 étapes) attendue');
  for (const v of [...n.retiens.top, ...n.retiens.viz]) for (const src of v.html.matchAll(/src="([^"]+)"/g)) ok(fileOk(src[1]), `notion ${n.id}`, `image absente ${src[1]}`);
  ok(GENS[n.id], `notion ${n.id}`, 'générateur manquant');
}
ok(NOTIONS.length === 6 && READY.length === 6, 'progression', '6 notions attendues (00 à 05)');
for (let i = 0; i < 40; i++) {
  for (const len of ['toutes', ...BANDS.map((b) => b.id)]) {
    const g = buildGroups({ ids: IDS, count: 6, levels: [1, 2, 3], len, rng: createRng(i) });
    for (const grp of g) {
      ok(grp.cards.length >= 2, `séance TNI (${len})`, `au moins 2 niveaux côte à côte attendus (${grp.cards.map((c) => c.key)})`);
      ok(new Set(grp.cards.map((c) => c.tkey)).size === 1, `séance TNI (${len})`, 'même support attendu pour tous les niveaux');
    }
  }
  ok(buildSession({ ids: IDS, count: 15, level: 'mix', rng: createRng(i) }).length === 15, 'séance', '15 exercices');
}
for (const id of IDS) for (const b of BANDS) {
  ok(poolOf(id).some((e) => e.band === b.id), `palier ${id}/${b.id}`, 'aucun support de ce palier');
  for (let i = 0; i < 30; i++) { const e = makeExercise(id, 1 + (i % 3), createRng(i), { len: b.id }); ok(e && (e.anyLen || e.band === b.id), `palier ${id}/${b.id}`, 'exercice hors palier'); }
}
// Ressources complémentaires (liens du manuel : 36 liens, 32 adresses différentes)
ok(RESSOURCES.length === 33 && new Set(RESSOURCES.map((r) => r.url)).size === 33, 'ressources', '33 adresses distinctes attendues (32 du manuel + la Convention)');
for (const r of RESSOURCES) {
  const w = `ressource ${r.url}`;
  ok(NOTIONS.some((n) => n.id === r.notion) && /^https:\/\/[^\s"<>]+$/.test(r.url) && TYPES[r.type] && r.titre && r.manuel, w, 'notion, adresse, type, titre ou page du manuel');
  if (r.doc) ok(r.doc.startsWith('ecrit:') ? ECRIT.some((t) => `ecrit:${t.id}` === r.doc && t.notion === r.notion) : byDoc[r.doc]?.notion === r.notion, w, `rattachement ${r.doc} inconnu ou d’une autre notion`);
}
for (const n of NOTIONS) ok(RESSOURCES.some((r) => r.notion === n.id), `ressources ${n.id}`, 'aucune ressource pour cette notion');
// Sécurité : dossier privé ignoré par git, fichiers publiés chiffrés
ok(/^prive\/$/m.test(readFileSync(new URL('../.gitignore', import.meta.url), 'utf8')), '.gitignore', 'le dossier prive/ doit être ignoré par git');
for (const f of ['exos.bin', 'manuel.bin']) {
  const u = new URL(`../public/prof/${f}`, import.meta.url);
  if (!existsSync(u)) continue;
  const head = readFileSync(u).subarray(0, 4000).toString('latin1');
  ok(!/%PDF|Consigne|consigne/.test(head), `public/prof/${f}`, 'fichier publié en clair : il doit être chiffré');
}
const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
for (const f of ['Andika-Regular.ttf', 'Andika-Bold.ttf', 'Andika-Italic.ttf', 'Andika-BoldItalic.ttf', 'PlaywriteFRModerne-VariableFont_wght.ttf', 'OFL.txt', 'OFL-Andika.txt']) ok(fileOk(`fonts/${f}`), 'polices', `${f} absent de public/fonts/`);
ok(html.includes('<title>EMC CM2</title>') && !/googleapis|gstatic/.test(html + readFileSync(new URL('../public/css/style.css', import.meta.url), 'utf8')), 'index.html', 'titre, ou appel à Google Fonts (polices en local)');
ok(readFileSync(new URL('../public/js/store.js', import.meta.url), 'utf8').includes("'cm2-emc-v1'"), 'store.js', 'clé localStorage propre à l’appli');

console.log('\nExercices différents par notion (niveaux 1 / 2 / 3) :');
for (const id of IDS) console.log(`  ${id}  ${perNotion[id].join(' / ')} (${perNotion[id].reduce((a, b) => a + b, 0)}) · supports ${DOCS.filter((d) => d.notion === id).length} · QCM ${QCM[id]?.length || 0} · J’écris ${ECRIT.filter((t) => t.notion === id).length}`);
console.log(`\n${failures ? '✗' : '✓'} ${total} contrôles, ${failures} échec(s).`);
process.exit(failures ? 1 : 0);
