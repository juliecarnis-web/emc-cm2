#!/usr/bin/env node
// (Plus nécessaire : les fichiers Andika fournis par l'enseignante sont déjà dans public/fonts/.)
// Télécharge UNE FOIS la police de texte Andika (SIL, licence OFL) dans public/fonts/, pour l'héberger sur le site
// (aucun appel à Google Fonts pendant l'utilisation : RGPD). À lancer sur l'ordinateur de l'enseignante, avant le déploiement :
//   npm run polices
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'fonts');
const BASE = 'https://raw.githubusercontent.com/google/fonts/main/ofl/andika/';
const FILES = { 'Andika-Regular.ttf': 'Andika-Regular.ttf', 'Andika-Bold.ttf': 'Andika-Bold.ttf', 'OFL-Andika.txt': 'OFL.txt' };
mkdirSync(DIR, { recursive: true });
for (const [local, remote] of Object.entries(FILES)) {
  const dest = join(DIR, local);
  if (existsSync(dest)) { console.log(`✓ ${local} (déjà présent)`); continue; }
  const r = await fetch(BASE + remote);
  if (!r.ok) { console.error(`✗ ${remote} : erreur ${r.status}`); process.exit(1); }
  writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
  console.log(`✓ ${local} téléchargé`);
}
console.log('Polices prêtes dans public/fonts/.');
