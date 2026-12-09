// Tests des BEX de l'espace enseignant (nécessitent prive/ : absent du dépôt public). Lancés par « npm test ».
//  1. chaque exercice a un verso : aucune ligne vide, aucune question « dans ta tête », toutes les autres présentes ;
//  2. fidélité au manuel : consignes et questions retrouvées dans le texte du PDF (pdftotext → prive/manuel.txt),
//     sauf les écarts listés ci-dessous, chacun justifié (et la liste ne doit pas contenir d'écart devenu inutile) ;
//  3. dates et durées RECALCULÉES par un code indépendant (calendrier JavaScript) ; frises du cahier dans l'ordre ;
//  4. typographie française (espaces insécables, apostrophe courbe, siècles avec ᵉ) ;
//  5. fichiers publiés chiffrés (s'ils existent).
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
if (!existsSync(join(ROOT, 'prive/exercices.mjs'))) { console.log('(tests des BEX ignorés : dossier prive/ absent)'); process.exit(0); }
const { EXERCICES } = await import(join(ROOT, 'prive/exercices.mjs') + '?t=' + Date.now());
const { typo, cahierLines, parseSelection } = await import(join(ROOT, 'public/js/prof.js'));
let ok = 0, ko = 0;
const t = (c, m) => { if (c) ok++; else { ko++; console.error('✗ ' + m); } };
const strip = (h) => String(h).replace(/<[^>]+>/g, '');

// ── 1. Versos ─────────────────────────────────────────────────────────────
for (const ex of EXERCICES) {
  const lines = cahierLines(ex);
  const expected = ex.blocs.filter((b) => !b.mental).reduce((s, b) => s + b.items.reduce((k, it) => k + (Array.isArray(it.cahier) ? it.cahier.length : 1), 0), 0);
  t(lines.length > 0, `ex ${ex.n} : verso vide`);
  t(lines.length === expected, `ex ${ex.n} : ${lines.length} lignes au verso, ${expected} attendues`);
  lines.forEach((l, k) => t(strip(l.html).trim().length > 1, `ex ${ex.n} : ligne ${k + 1} du verso vide`));
  const mentalQ = ex.blocs.filter((b) => b.mental).flatMap((b) => b.items.map((it) => strip(typo(it.cahier ?? it.c))));
  const verso = lines.map((l) => strip(l.html));
  mentalQ.forEach((m) => t(!verso.includes(m), `ex ${ex.n} : une question « dans ta tête » est au verso`));
  ex.blocs.forEach((b) => b.items.forEach((it, i) => t(strip(it.c).trim().length > 1, `ex ${ex.n} : correction ${i + 1} vide`)));
}

// ── 2. Fidélité au manuel ───────────────────────────────────────────────────
// Écarts voulus (texte du manuel corrigé, ou reformulé pour la fiche), chacun avec sa raison.
const ECARTS = {
  '00|0.1': 'faute du manuel corrigée : « porte une jugement » → « porte un jugement »',
  '20|consigne': 'ponctuation de la consigne normalisée (« d’un droit ; d’un devoir ; ou… » → virgules)',
  '20|0.0': 'question créée pour chaque situation : le titre de la carte A du support (image)',
  '20|0.3': 'question créée pour chaque situation : le titre de la carte D du support (image)',
  '20|0.4': 'question créée pour chaque situation : le titre de la carte E du support (image)',
  '20|0.5': 'question créée pour chaque situation : le titre de la carte F du support (image)',
  '21|consigne': 'coupure du PDF (« l’ » en fin de ligne, « élection » à la ligne suivante)',
  '24|0.6': 'faute du manuel corrigée : « la phrase que Élise » → « qu’Élise »',
  '25|consigne': 'consigne ajoutée : le manuel n’en a pas (bandeau « Confronter les points de vue » et question du titre)',
  '25|0.1': 'faute du manuel corrigée : « sont-ils être d’accord » → « sont-ils d’accord »',
  '25|0.5': 'faute du manuel corrigée : « Classe les proposition » → « les propositions »',
  '33|consigne': 'coupure du PDF (« l’ » en fin de ligne, « égalité » à la ligne suivante)',
  '41|consigne': 'faute du manuel corrigée : « Dan ton cahier » → « Dans ton cahier »',
  '44|consigne': 'consigne ajoutée : le manuel n’en a pas (seulement « Réponds aux questions : »)',
  '55|0.1': 'faute du manuel corrigée : « pourquoi réagir peut-elle aggraver » → « peut-il »',
};
const norm = (s) => strip(s).replace(/ᵉʳ/g, 'er').replace(/ᵉ/g, 'e').replace(/[  ]/g, ' ').replace(/[’‘`]/g, "'").replace(/[«»“”"]/g, ' ')
  .replace(/[–—‑]/g, '-').replace(/_+/g, '_').replace(/\s+/g, ' ').trim().toLowerCase();
const MANUEL = join(ROOT, 'prive/manuel.txt');
if (existsSync(MANUEL)) {
  const man = norm(readFileSync(MANUEL, 'utf8')).replace(/\s+([?!:;.,)])/g, '$1');
  const segs = (s) => norm(s).split(/[.?!:;()«»…]|\s-\s/).map((x) => x.replace(/\s+,/g, ',').trim()).filter((x) => x.split(' ').length >= 3);
  const used = new Set();
  const chk = (key, txt) => {
    const miss = segs(txt).filter((sg) => !man.includes(sg));
    if (ECARTS[key]) { used.add(key); t(miss.length > 0, `fidélité ${key} : écart listé mais le texte est maintenant identique au manuel (retirer de la liste)`); return; }
    t(!miss.length, `fidélité ${key} : texte absent du manuel : « ${miss.join(' ‖ ')} »`);
  };
  for (const ex of EXERCICES) { chk(`${ex.n}|consigne`, ex.consigne); ex.blocs.forEach((b, bi) => b.items.forEach((it, ii) => chk(`${ex.n}|${bi}.${ii}`, it.q))); }
  Object.keys(ECARTS).forEach((k) => t(used.has(k), `fidélité : écart ${k} inconnu`));
} else console.log('(fidélité au manuel ignorée : prive/manuel.txt absent — pdftotext prive/manuel.pdf prive/manuel.txt)');

// ── 3. Dates et durées, recalculées indépendamment ───────────────────────────────
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const NB = { deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, douze: 12 };
const num = (w) => (/^\d+$/.test(w) ? Number(w) : NB[w.toLowerCase()]);
const jour = (d, m, y) => Date.UTC(y, MOIS.indexOf(m), d) / 864e5;
let nDates = 0, nDurees = 0;
for (const ex of EXERCICES) {
  ex.blocs.forEach((b) => b.items.forEach((it, i) => {
    for (const raw of [it.c, ...[].concat(it.cahier ?? []).filter((x) => typeof x === 'string')]) {
      const s = strip(raw).replace(/[  ]/g, ' ');
      const w = `ex ${ex.n} q${i + 1}`;
      // Toute date « 1er/12 mois 1789 » doit exister dans le calendrier.
      for (const m of s.matchAll(/\b(\d{1,2})(?:er)? (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (\d{4})\b/g)) {
        const [d, mo, y] = [Number(m[1]), m[2], Number(m[3])];
        t(new Date(Date.UTC(y, MOIS.indexOf(mo), d)).getUTCDate() === d, `${w} : date impossible « ${m[0]} »`); nDates++;
      }
      // « N jours … (du) D1 (mois) … (au) D2 mois AAAA »
      for (const m of s.matchAll(/(\d+) jours?\b[^.]*?\b(\d{1,2})(?:er)?(?: (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre))?\)?[^.\d]*?\b(\d{1,2}) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (\d{4})/g)) {
        const y = Number(m[6]), m2 = m[5], m1 = m[3] || m2;
        t(jour(Number(m[4]), m2, y) - jour(Number(m[2]), m1, y) === Number(m[1]), `${w} : « ${m[0]} » — durée recalculée : ${jour(Number(m[4]), m2, y) - jour(Number(m[2]), m1, y)} jours`); nDurees++;
      }
      // « environ N ans (de A à B) » et « N ans plus tard / après » avec les deux années dans la question
      for (const m of s.matchAll(/(environ )?(\d+|deux|trois|quatre|cinq|six|douze) ans \((?:de|entre) (\d{4}) (?:à|et) (\d{4})\)/gi)) {
        const d = Number(m[4]) - Number(m[3]); t(m[1] ? Math.abs(d - num(m[2])) <= 2 : d === num(m[2]), `${w} : « ${m[0]} » — durée recalculée : ${d} ans`); nDurees++;
      }
      const yrs = [...strip(it.q + ' ' + s).matchAll(/\b(1[5-9]\d\d)\b/g)].map((m) => Number(m[1]));
      for (const m of s.matchAll(/\b(deux|trois|douze|\d+) ans (plus tard|après)/gi)) {
        const n = num(m[1]); t(yrs.some((a) => yrs.some((b) => b - a === n)), `${w} : « ${m[0]} » sans deux années séparées de ${n} ans`); nDurees++;
      }
    }
    // Frise écrite dans le cahier (liste de lignes « date : événement ») : dans l'ordre chronologique.
    if (Array.isArray(it.cahier)) {
      const key = (l) => { const s = strip(l); const y = (s.match(/\b(1[4-9]\d\d)\b/) || [])[1]; const c = s.match(/^([XVI]+)ᵉ(?:-([XVI]+)ᵉ)? siècle/); const R = { I: 1, V: 5, X: 10 };
        const rom = (r) => [...r].reduce((a, ch, k, arr) => a + (R[ch] < (R[arr[k + 1]] || 0) ? -R[ch] : R[ch]), 0);
        if (c) return (rom(c[1]) - 1) * 100 + 50; if (!y) return null; const mo = MOIS.findIndex((x) => s.includes(` ${x} `)); const d = (s.match(/^(\d{1,2}) /) || [])[1]; return Number(y) + (mo >= 0 ? mo / 12 : /^fin /i.test(s) ? 0.95 : 0) + (d ? Number(d) / 400 : 0); };
      const ks = it.cahier.filter((x) => typeof x === 'string').map(key).filter((k) => k !== null);
      t(ks.every((k, j) => !j || k >= ks[j - 1]), `ex ${ex.n} q${i + 1} : frise du cahier pas dans l’ordre chronologique`);
    }
  }));
}
// Durées en heures (« de 9 h à 12 h … trois heures ») : recalculées.
for (const ex of EXERCICES) ex.blocs.forEach((b) => b.items.forEach((it, i) => {
  for (const raw of [it.c, ...[].concat(it.cahier ?? []).filter((x) => typeof x === 'string')]) {
    for (const m of strip(raw).replace(/[  ]/g, ' ').matchAll(/de (\d{1,2}) h à (\d{1,2}) h[^.]*?\b(\d+|deux|trois|quatre|cinq|six) heures/g)) {
      t(Number(m[2]) - Number(m[1]) === num(m[3]), `ex ${ex.n} q${i + 1} : « ${m[0]} » — durée recalculée : ${Number(m[2]) - Number(m[1])} heures`); nDurees++;
    }
  }
}));
console.log(`(dates vérifiées : ${nDates} ; durées recalculées : ${nDurees})`);

// Coloriage : la période coloriée au verso est celle de la question (années, couleur demandée).
for (const ex of EXERCICES) ex.blocs.forEach((b) => b.items.forEach((it, i) => [].concat(it.cahier ?? []).filter((x) => typeof x === 'object').forEach((o) => {
  const ys = [...strip(it.q + ' ' + [].concat(it.cahier ?? []).filter((x) => typeof x === 'string').join(' ')).matchAll(/\b(1[4-9]\d\d)\b/g)].map((m) => Number(m[1]));
  t(Array.isArray(o.colorie) && o.colorie[0] < o.colorie[1] && ys.includes(o.colorie[0]) && ys.includes(o.colorie[1]), `ex ${ex.n} q${i + 1} : coloriage ${JSON.stringify(o.colorie)} différent de la question`);
  const coul = (strip(it.q).match(/en (bleu|rouge|vert|jaune|orange)\b/) || [])[1];
  if (coul) t(o.couleur === coul, `ex ${ex.n} q${i + 1} : la question demande de colorier en ${coul}`);
})));

// ── 3 bis. Spécifique à l'EMC : 30 études, supports, questions d'avis présentées comme des exemples ─────────
const NUMS = ['00', '01', '02', '03', '04', '05', '20', '21', '22', '23', '24', '25', '30', '31', '32', '33', '34', '35', '40', '41', '42', '43', '44', '45', '50', '51', '52', '53', '54', '55'];
t(JSON.stringify(EXERCICES.map((e) => e.n)) === JSON.stringify(NUMS), `les 30 études du manuel attendues, dans l’ordre (${EXERCICES.map((e) => e.n).join(' ')})`);
for (const ex of EXERCICES) {
  t(ex.docs.length === 1 && existsSync(join(ROOT, 'prive/img', ex.docs[0].img)) && ex.docs[0].legende, `ex ${ex.n} : support du manuel absent`);
  t(!/QCM|A\. .*B\. .*C\. /.test(JSON.stringify(ex)), `ex ${ex.n} : le QCM ne doit pas être repris`);
  ex.blocs.forEach((b) => b.items.forEach((it, i) => {
    if (it.avis) t(/^Exemple de réponse \(d’autres avis sont possibles\)/.test(it.c), `ex ${ex.n} q${i + 1} : une question d’avis doit avoir une correction présentée comme un exemple`);
  }));
}
// Sélection : numéros, plages, chapitres ; numéros inconnus signalés (le chapitre 1, débats, n'a pas d'étude)
{
  const sel = parseSelection('00, 23 25 ; 30-32 ch4 99 x ch1', EXERCICES);
  t(JSON.stringify(sel.list) === JSON.stringify(['00', '23', '25', '30', '31', '32', '40', '41', '42', '43', '44', '45']) && sel.unknown.join() === '99,x,chapitre 01', `lecture de « 00, 23 25 ; 30-32 ch4 99 x ch1 » : ${JSON.stringify(sel)}`);
  t(parseSelection('20-25', EXERCICES).list.join() === '20,21,22,23,24,25', 'lecture de « 20-25 »');
}
// Les situations « je choisis les actions » : les lettres citées existent sur le support (A à F)
for (const [n, max] of [['04', 'D'], ['24', 'E'], ['34', 'F'], ['44', 'F'], ['54', 'F']]) {
  const ex = EXERCICES.find((e) => e.n === n);
  const lets = [...JSON.stringify(ex.blocs).matchAll(/\b([A-F])\b(?= ?[(:,.et]| et)/g)].map((m) => m[1]);
  t(lets.every((l) => l <= max), `ex ${n} : action ${lets.find((l) => l > max)} absente du support (A à ${max})`);
}

// ── 4. Typographie française ─────────────────────────────────────────────────
const SRC = readFileSync(join(ROOT, 'prive/exercices.mjs'), 'utf8');
for (const m of SRC.matchAll(/cahier: (\[[^\]]*\]|"[^"]*")/g)) t(!/(\w)'(\w)/.test(m[1]), `typographie : apostrophe droite dans un texte du cahier : ${m[1].slice(0, 60)}`);
for (const ex of EXERCICES) {
  const all = [ex.consigne, ...ex.blocs.flatMap((b) => [b.titre || '', ...b.items.flatMap((it) => [it.q, it.c, ...[].concat(it.cahier ?? []).filter((x) => typeof x === 'string')])])];
  for (const s of all) {
    const out = strip(typo(s));
    t(!/[ \t][?!;:»]/.test(out) && !/«[ \t]/.test(out), `ex ${ex.n} : espace normale avant ? ! ; : ou dans les guillemets : « ${out.slice(0, 80)} »`);
    t(!/[^\s  («][?!;]/.test(out.replace(/\?\)/g, '')), `ex ${ex.n} : ponctuation double collée : « ${out.slice(0, 80)} »`);
    t(!/\b[XVI]{2,}e\b|\b[XVI]+eme\b|\b1ere\b/.test(strip(s)) && !/\b1er\b/.test(typo(s)), `ex ${ex.n} : siècle ou « premier » mal écrit : « ${strip(s).slice(0, 80)} »`);
    t(!/'/.test(out), `ex ${ex.n} : apostrophe droite : « ${out.slice(0, 80)} »`);
  }
  cahierLines(ex).forEach((l) => t(!/ᵉ/.test(l.html), `ex ${ex.n} : « ᵉ » au verso (la cursive n'a pas ce signe : <sup>e</sup> attendu)`));
}

// ── 5. Fichiers publiés chiffrés ─────────────────────────────────────────────
for (const f of ['exos.bin', 'manuel.bin']) {
  const p = join(ROOT, 'public/prof', f);
  if (!existsSync(p)) continue;
  const head = readFileSync(p).subarray(0, 4000).toString('latin1');
  t(!/%PDF|consigne|Observe|cahier/.test(head), `public/prof/${f} : publié en clair`);
}
console.log(`${ko ? '✗' : '✓'} BEX : ${ok} contrôles, ${ko} échec(s).`);
process.exit(ko ? 1 : 0);
