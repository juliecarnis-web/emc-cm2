// Outils communs : aléatoire reproductible, mise en forme, comparaison de réponses écrites.

// ---------- Aléatoire ----------
export function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
export function shuffle(r, arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- Mise en forme ----------
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** « le vieux sage » → guillemets français avec espaces insécables. */
export const q = (s) => `« ${s} »`;

// ---------- Réponses écrites ----------
/** Forme normalisée d'une réponse : minuscules, apostrophe droite, espaces simples. Les accents comptent. */
export const norm = (s) => String(s ?? '').normalize('NFC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').replace(/^[\s.!?,;:]+|[\s.!?,;:]+$/g, '').trim();
/** Sans accents ni cédille : sert à repérer une erreur d'accent. */
export const plain = (s) => norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '');

// ---------- Textes : mots et repérage ----------
const LETTER = /[\p{L}\p{N}]/u;
/**
 * Découpe une phrase en jetons { w, word, sp, a, b } (a, b : position dans la phrase).
 * Les élisions (l', j', qu'…) forment un jeton à part ; les mots composés (petit-fils) restent entiers.
 */
export function tokenize(s) {
  const toks = [];
  const re = /([\p{L}\p{N}]+(?:[-‑][\p{L}\p{N}]+)*['’]?)|([^\s\p{L}\p{N}]+)/gu;
  let m;
  while ((m = re.exec(s))) {
    const a = m.index, w = m[0];
    toks.push({ w, word: !!m[1], sp: a > 0 && /\s/.test(s[a - 1]), a, b: a + w.length });
  }
  return toks;
}
/** Position [a, b) de la n-ième occurrence (n à partir de 0) du groupe de mots t dans la phrase s, mots entiers. */
export function findWords(s, t, n = 0) {
  let from = 0, k = 0;
  for (;;) {
    const a = s.indexOf(t, from);
    if (a < 0) return null;
    const b = a + t.length;
    const before = a === 0 ? '' : s[a - 1], after = s[b] || '';
    // mot entier : pas de lettre juste avant ; pas de lettre juste après (sauf après une élision : « l'emmène »)
    if (!LETTER.test(before) && (!LETTER.test(after) || /['’]$/.test(t))) { if (k === n) return [a, b]; k++; }
    from = a + 1;
  }
}

// ---------- Typographie française ----------
/**
 * Apostrophe courbe, espace insécable avant ? ! ; : et à l'intérieur des guillemets « », hors balises HTML.
 * 1er, 2e, XXe… → 1ᵉʳ, 2ᵉ, XXᵉ. Les adresses (https://) ne sont pas touchées.
 */
export function typo(s) {
  if (typeof s !== 'string') return s;
  const NB = ' ';
  return s.replace(/(>|^)([^<]*)/g, (m, a, t) => a + t
    .replace(/'/g, '’')
    .replace(/[   ]+([?!;:])(?!\/\/)/g, NB + '$1')
    .replace(/([^\s  ?!;:(\[«])([?!;]+)/g, '$1' + NB + '$2')
    .replace(/([^\s  ?!;:(\[«\d])(:)(?!\/\/|\d)(?=[\s…]|$)/g, '$1' + NB + '$2')
    .replace(/«[  ]*/g, '«' + NB).replace(/[  ]*»/g, NB + '»')
    .replace(/\b1er\b/g, '1ᵉʳ').replace(/\b1re\b/g, '1ʳᵉ').replace(/\b(\d+)e\b/g, '$1ᵉ').replace(/\b([IVXL]+)e(?=[  ]siècle)/g, '$1ᵉ'));
}
/** typo() appliquée à toutes les chaînes d'un objet (clés comprises). */
export const typoDeep = (v) => (typeof v === 'string' ? typo(v) : Array.isArray(v) ? v.map(typoDeep) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [typo(k), typoDeep(x)])) : v);

// ---------- Paliers « Supports » (réglage de S'entraîner et d'En classe) ----------
/** Nombre de mots d'un texte (chaîne ou liste de chaînes). */
export const countWords = (t) => (Array.isArray(t) ? t.join(' ') : String(t)).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
/**
 * Trois paliers, indépendants du niveau 1/2/3 :
 *  situation — une situation à lire : dialogue, texte, règlement, message ;
 *  image     — une image à observer (illustrations des mémos) ;
 *  pdv       — plusieurs points de vue à comparer.
 * Les exercices sans support (vocabulaire, classements, « que faire ? », méthode, acteurs) sont proposés à tous les paliers (anyLen).
 */
export const BANDS = [
  { id: 'situation', label: 'Une situation à lire', hint: 'dialogue, texte, message' },
  { id: 'image', label: 'Une image à observer', hint: 'je vois, je suppose, je juge' },
  { id: 'pdv', label: 'Plusieurs points de vue', hint: 'comparer les avis' },
];

/** Adresse d'une image (assets/docs/NOM.jpg) ; l'aperçu « une seule page » fournit les images dans globalThis.__IMG. */
export const imgSrc = (name) => (globalThis.__IMG && globalThis.__IMG[name]) || `assets/docs/${name}.jpg`;
