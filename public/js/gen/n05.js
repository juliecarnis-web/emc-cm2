// Notion 05 — Citoyenneté numérique.
// Exercices : vocabulaire, « Qui peut aider ? », classements, situations, méthode, supports (gen/emc.js ; données dans content/emc.js et content/docs.js).
import { createRng } from '../lib.js';
import { notionAll, guidedModel } from './emc.js';

export const all = () => notionAll('05', createRng(1005));
/** Exemple guidé (Apprendre, étape 3) : défini dans content/notions.js (champ model). */
export const model = () => guidedModel('05', createRng(14));
