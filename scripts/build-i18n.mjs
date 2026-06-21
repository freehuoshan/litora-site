#!/usr/bin/env node
// Stub i18n generator for litora-site.
//
// English (index.html) and Simplified Chinese (zh/index.html) are hand-maintained
// and intentionally NOT generated here. When you want more locales, fill in the
// STRINGS table below (one block per locale) and run:  node scripts/build-i18n.mjs
//
// This mirrors vaultmesh-site/scripts/build-i18n.mjs but ships empty so the en+zh
// launch isn't blocked on translations. Generating a locale writes <locale>/index.html
// from the same section structure as the hand-maintained pages.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// [pathSegment, htmlLang, nativeName] — add locales here when ready.
const LOCALES = [
  // ['zh-Hant', 'zh-Hant', '繁體中文'],
  // ['ja', 'ja', '日本語'],
  // ['es', 'es', 'Español'],
];

if (LOCALES.length === 0) {
  console.log('No secondary locales configured yet. Edit LOCALES in scripts/build-i18n.mjs to add some.');
  process.exit(0);
}

// Translators: copy zh/index.html as the structural template and translate the
// visible strings, then wire generation here. Left as a deliberate stub for now.
console.log(`Would generate: ${LOCALES.map((l) => l[0]).join(', ')} (generation not yet wired — fill in template).`);
void readFileSync; void writeFileSync; void mkdirSync; void ROOT;
