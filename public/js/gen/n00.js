// Notion 00 — Conflits et messages clairs.
// Exercices : vocabulaire, « Qui peut aider ? », classements, situations, méthode, supports (gen/emc.js ; données dans content/emc.js et content/docs.js).
import { createRng } from '../lib.js';
import { notionAll, guidedModel } from './emc.js';

export const all = () => notionAll('00', createRng(1000));
/** Exemple guidé (Apprendre, étape 3) : défini dans content/notions.js (champ model). */
export const model = () => guidedModel('00', createRng(9));
