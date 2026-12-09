// Notion 01 — Débats à visée philosophique.
// Exercices : vocabulaire, « Qui peut aider ? », classements, situations, méthode, supports (gen/emc.js ; données dans content/emc.js et content/docs.js).
import { createRng } from '../lib.js';
import { notionAll, guidedModel } from './emc.js';

export const all = () => notionAll('01', createRng(1001));
/** Exemple guidé (Apprendre, étape 3) : défini dans content/notions.js (champ model). */
export const model = () => guidedModel('01', createRng(10));
