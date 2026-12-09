// Notion 02 — Droits et devoirs de l’enfant.
// Exercices : vocabulaire, « Qui peut aider ? », classements, situations, méthode, supports (gen/emc.js ; données dans content/emc.js et content/docs.js).
import { createRng } from '../lib.js';
import { notionAll, guidedModel } from './emc.js';

export const all = () => notionAll('02', createRng(1002));
/** Exemple guidé (Apprendre, étape 3) : défini dans content/notions.js (champ model). */
export const model = () => guidedModel('02', createRng(11));
