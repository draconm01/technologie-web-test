'use strict';
// Résout playwright-core sans imposer d'arborescence : variable PLAYWRIGHT_CORE_PATH,
// module installé localement/globalement, ou @playwright/test.
const path = require('path');
function loadChromium() {
  const candidates = [];
  if (process.env.PLAYWRIGHT_CORE_PATH) candidates.push(process.env.PLAYWRIGHT_CORE_PATH);
  candidates.push('playwright-core', '@playwright/test', path.join(__dirname, 'node_modules', 'playwright-core'));
  let lastError = null;
  for (const spec of candidates) {
    try {
      const mod = require(spec);
      if (mod && mod.chromium) return mod.chromium;
      if (mod && mod.default && mod.default.chromium) return mod.default.chromium;
    } catch (e) { lastError = e; }
  }
  throw new Error('playwright-core introuvable. Installez-le (npm i playwright-core) ou définissez PLAYWRIGHT_CORE_PATH vers le dossier du module. ' + (lastError ? lastError.message : ''));
}
module.exports = { chromium: loadChromium() };
