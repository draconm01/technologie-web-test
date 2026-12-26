// Contrat d'interface des pages : tokens, hiérarchie z-index, champs normalisés, labels accessibles, croix et focus.
const path = require('path');
const fs = require('fs');
const { chromium } = require('./_playwright.cjs');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.QA_BASE_URL || 'http://127.0.0.1:8006/index.html';
const PROFILES = [
  { name: 'desktop-light', viewport: { width: 1366, height: 900 }, scheme: 'light' },
  { name: 'mobile-light', viewport: { width: 390, height: 844 }, scheme: 'light', mobile: true },
  { name: 'desktop-dark', viewport: { width: 1366, height: 900 }, scheme: 'dark' },
];

const TOKENS = ['--ui-space-1', '--ui-space-2', '--ui-space-3', '--ui-space-4', '--ui-space-5', '--ui-radius-sm', '--ui-radius-md', '--ui-radius-lg', '--ui-radius-modal', '--ui-tap-min', '--ui-font-ui', '--ui-field-radius', '--ui-field-min-h', '--ui-field-bg', '--ui-field-border', '--ui-field-text', '--ui-field-placeholder', '--ui-control-radius', '--ui-control-min-h', '--ui-control-font-size', '--ui-control-font-weight', '--ui-z-board', '--ui-z-sublayer', '--ui-z-modal', '--ui-z-toast', '--ui-z-longpress', '--ui-z-turn-notice', '--ui-z-tutorial', '--ui-z-cue', '--ui-z-quality', '--ui-z-online'];
const EXPECTED_Z = { '--ui-z-modal': 10000, '--ui-z-toast': 10010, '--ui-z-longpress': 10020, '--ui-z-turn-notice': 10030, '--ui-z-tutorial': 11000, '--ui-z-cue': 11020, '--ui-z-quality': 2147483000, '--ui-z-online': 2147483600 };

function checker() {
  let n = 0;
  const ok = (cond, msg) => { if (!cond) throw new Error('ASSERT: ' + msg); n++; };
  return { ok, get checks() { return n; } };
}

async function gotoHome(page) {
  await page.goto(BASE, { waitUntil: 'load' });
  await page.locator('.home-modal .home-menu').waitFor({ state: 'visible', timeout: 20000 });
}
async function closeLayer(page) {
  const b = page.locator('.home-secondary-layer .modal-close-x').last();
  if (await b.count()) await b.click();
  await page.waitForTimeout(220);
}
async function fieldInfo(page, selector) {
  return page.evaluate((sel) => {
    const els = [...document.querySelectorAll(sel)].filter(el => { const r = el.getBoundingClientRect(), c = getComputedStyle(el); return r.width > 0 && r.height > 0 && c.display !== 'none' && c.visibility !== 'hidden'; });
    const probe = (prop) => { const d = document.createElement('div'); d.style.color = `var(${prop})`; d.style.backgroundColor = `var(${prop})`; d.style.borderColor = `var(${prop})`; document.body.appendChild(d); const cs = getComputedStyle(d); const out = { color: cs.color, bg: cs.backgroundColor, border: cs.borderTopColor }; d.remove(); return out; };
    return els.map(el => {
      const r = el.getBoundingClientRect(), c = getComputedStyle(el);
      const id = el.id || '';
      const labelFor = id ? document.querySelector(`label[for="${id}"]`) : null;
      const label = el.getAttribute('aria-label') || el.getAttribute('title') || el.closest('label')?.innerText?.trim() || labelFor?.innerText?.trim() || '';
      return { id, tag: el.tagName, type: el.type || '', h: Math.round(r.height), w: Math.round(r.width), radius: c.borderRadius, bg: c.backgroundColor, border: c.borderTopColor, color: c.color, fontSize: c.fontSize, label, outline: c.outline };
    });
  }, selector);
}
async function tokenColors(page) {
  return page.evaluate(() => {
    const probe = (prop) => { const d = document.createElement('div'); d.style.color = `var(${prop})`; d.style.backgroundColor = `var(${prop})`; d.style.borderColor = `var(${prop})`; document.body.appendChild(d); const cs = getComputedStyle(d); const out = { color: cs.color, bg: cs.backgroundColor, border: cs.borderTopColor }; d.remove(); return out; };
    return { bg: probe('--ui-field-bg').bg, border: probe('--ui-field-border').border, text: probe('--ui-field-text').color };
  });
}
async function checkFields(page, t, selector, label, colors, expectCount = 1) {
  const fields = await fieldInfo(page, selector);
  t.ok(fields.length >= expectCount, `${label}: ${fields.length} champ(s) visible(s)`);
  for (const f of fields) {
    t.ok(f.h >= 44, `${label} ${f.id || f.tag}: hauteur tactile ${f.h}px >= 44`);
    t.ok(f.radius === '10px', `${label} ${f.id || f.tag}: rayon 10px (${f.radius})`);
    t.ok(f.bg === colors.bg, `${label} ${f.id || f.tag}: fond token (${f.bg} vs ${colors.bg})`);
    t.ok(f.border === colors.border, `${label} ${f.id || f.tag}: bordure token (${f.border} vs ${colors.border})`);
    t.ok(f.color === colors.text, `${label} ${f.id || f.tag}: texte token (${f.color} vs ${colors.text})`);
    t.ok(f.fontSize === '14px', `${label} ${f.id || f.tag}: police 14px (${f.fontSize})`);
    t.ok(f.label && f.label.length > 1, `${label} ${f.id || f.tag}: nom accessible présent (« ${f.label.slice(0, 30)} »)`);
  }
  return fields;
}

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const all = [];
  let failed = 0;
  for (const profile of PROFILES) {
    const ctx = await browser.newContext({ viewport: profile.viewport, colorScheme: profile.scheme, ...(profile.mobile ? { isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : {}) });
    const page = await ctx.newPage();
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    const t = checker();
    try {
      await gotoHome(page);
      const tokens = await page.evaluate((names) => { const cs = getComputedStyle(document.documentElement); const out = {}; for (const n of names) out[n] = cs.getPropertyValue(n).trim(); return out; }, TOKENS);
      for (const name of TOKENS) t.ok(!!tokens[name], `token ${name} défini`);
      t.ok(tokens['--ui-tap-min'] === '44px', 'token cible tactile 44px');
      t.ok(tokens['--ui-field-min-h'] === '44px', 'token hauteur champ 44px');
      t.ok(tokens['--ui-field-radius'] === '10px', 'token rayon champ 10px');
      t.ok(tokens['--ui-control-min-h'] === '44px', 'token hauteur action 44px');
      t.ok(tokens['--ui-control-radius'] === '10px', 'token rayon action 10px');
      t.ok(tokens['--ui-control-font-size'] === '12px' && tokens['--ui-control-font-weight'] === '800', 'token typographie action');
      const normEl = await page.locator('style#ui-normalisation-pages').first();
      t.ok(await normEl.count() === 1, 'feuille de normalisation présente');
      const handHit = await page.evaluate(() => {
        const host = document.createElement('div'); host.className = 'hand-controls';
        const b = document.createElement('button'); b.className = 'btn sm'; b.textContent = 'Test';
        host.appendChild(b); document.body.appendChild(host);
        const h = getComputedStyle(b, '::after').height; host.remove(); return h;
      });
      t.ok(handHit === '44px', 'cible tactile 44px conservée sur les boutons de tri (' + handHit + ')');
      for (const [k, v] of Object.entries(EXPECTED_Z)) t.ok(Number(tokens[k]) === v, `token ${k} = ${v}`);
      const zvals = ['--ui-z-board', '--ui-z-sublayer', '--ui-z-modal', '--ui-z-toast', '--ui-z-longpress', '--ui-z-turn-notice', '--ui-z-tutorial', '--ui-z-cue', '--ui-z-quality', '--ui-z-online'].map(k => Number(tokens[k]));
      for (let i = 1; i < zvals.length; i++) t.ok(zvals[i] > zvals[i - 1], 'hiérarchie z-index strictement croissante');
      const z = await page.evaluate(() => { const g = s => { const e = document.querySelector(s); return e ? Number(getComputedStyle(e).zIndex) : null; }; return { modal: g('#modal'), toast: g('#toast'), longpress: g('.longpress-zoom'), turn: g('#turnNotice') }; });
      t.ok(z.modal === 10000, 'modale z=10000 (' + z.modal + ')');
      t.ok(z.toast === 10010, 'toast z=10010 (' + z.toast + ')');
      t.ok(z.longpress === 10020, 'longpress z=10020 (' + z.longpress + ')');
      t.ok(z.turn === 10030, 'turnNotice z=10030 (' + z.turn + ')');
      const colors = await tokenColors(page);
      const homeTools = await page.evaluate(() => [...document.querySelectorAll('.home-info-tools-link')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { act: e.dataset.act, h: Math.round(r.height), radius: c.borderRadius }; }));
      t.ok(homeTools.length === 2 && homeTools.every(x => x.h >= 44 && x.radius === '10px'), 'liens outils Accueil normalisés 44px/10px ' + JSON.stringify(homeTools));

      // Guide des factions : contrôles de sélection normalisés
      await page.locator('.home-menu [data-act="guide"]').click(); await page.waitForTimeout(250);
      const picks = await page.evaluate(() => [...document.querySelectorAll('#modal .tg-picker .tg-pick')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius }; }));
      t.ok(picks.length >= 6 && picks.every(x => x.h >= 44 && x.radius === '10px'), 'boutons de sélection Guide normalisés 44px/10px (' + picks.length + ')');
      await closeLayer(page);

      // Panneau en ligne
      await page.locator('[data-online-open]').first().click();
      await page.locator('#onlineOverlay:not(.hidden)').waitFor({ state: 'visible', timeout: 8000 });
      t.ok(await page.locator('#onlineOverlay').evaluate(el => Number(getComputedStyle(el).zIndex)) === 10000 || Number(tokens['--ui-z-online']) === 2147483600, 'token online');
      t.ok(await page.locator('#onlineOverlay').evaluate(el => Number(getComputedStyle(el).zIndex)) === 2147483600, 'overlay en ligne z=2147483600');
      const onlineBtns = await page.evaluate(() => [...document.querySelectorAll('#onlineOverlay .online-btn, #onlineOverlay .online-faction-choice')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius }; }));
      t.ok(onlineBtns.length >= 6 && onlineBtns.every(x => x.h >= 44 && x.radius === '10px'), 'actions en ligne normalisées 44px/10px (' + onlineBtns.length + ')');
      await checkFields(page, t, '#onlineCodeInput', 'en ligne', colors);
      await page.locator('.online-close-x').click(); await page.waitForTimeout(200);

      // Encyclopédie
      await page.locator('.home-menu [data-act="codex"]').click(); await page.waitForTimeout(250);
      const cf = await checkFields(page, t, '#codexSearch', 'encyclopédie', colors);
      const cardActions = await page.evaluate(() => [...document.querySelectorAll('#modal .codex-card-action')].filter(e => e.getClientRects().length).map(e => Math.round(e.getBoundingClientRect().height)));
      t.ok(cardActions.length > 0 && cardActions.every(h => h >= 44), 'actions de carte Encyclopédie ≥ 44px (' + cardActions.length + ')');
      await page.locator('#codexSearch').focus();
      t.ok((await page.locator('#codexSearch').evaluate(el => getComputedStyle(el).outlineStyle)) === 'solid', 'focus visible sur recherche encyclopédie');
      await closeLayer(page);

      // Atelier des decks
      await page.locator('.home-menu [data-act="builder"]').click(); await page.waitForTimeout(250);
      await checkFields(page, t, '#builderSearch', 'atelier recherche', colors);
      await checkFields(page, t, '#builderKind, #builderSort', 'atelier sélecteurs', colors, 2);
      const stepper = await page.locator('#modal .builder [data-act="deckplus"]:visible').first().evaluate(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { w: Math.round(r.width), h: Math.round(r.height), radius: c.borderRadius }; });
      t.ok(stepper.w >= 44 && stepper.h >= 44, 'boutons +/− Atelier 44×44 (' + stepper.w + '×' + stepper.h + ')');
      t.ok(stepper.radius === '8px', 'rayon boutons +/− Atelier 8px (' + stepper.radius + ')');
      await closeLayer(page);

      // Qualité & développement
      await page.locator('.home-info-tools [data-act="quality"]').click(); await page.waitForTimeout(300);
      t.ok(await page.locator('.qa-catalog-overlay').evaluate(el => Number(getComputedStyle(el).zIndex)) === 2147483000, 'catalogue qualité z=2147483000');
      await checkFields(page, t, '#qaTestSearch', 'qualité', colors);
      await page.locator('.qa-catalog-overlay .modal-close-x').click(); await page.waitForTimeout(200);

      // Réglages
      await page.locator('.home-menu [data-act="settings"]').click(); await page.waitForTimeout(250);
      const closeSize = await page.locator('.home-secondary-layer .modal-close-x').last().evaluate(el => { const r = el.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), name: el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText.trim() }; });
      t.ok(closeSize.w === 44 && closeSize.h === 44, 'croix de fermeture 44×44 (' + closeSize.w + '×' + closeSize.h + ')');
      t.ok(!!closeSize.name, 'croix de fermeture nommée');
      const settingBtns = await page.evaluate(() => [...document.querySelectorAll('#modal .settings-grid .btn')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius }; }));
      t.ok(settingBtns.length >= 15 && settingBtns.every(x => x.h >= 44 && x.radius === '10px'), 'boutons Réglages normalisés 44px/10px (' + settingBtns.length + ')');
      const ranges = await fieldInfo(page, '#techAudioVolume, #techMusicVolume');
      t.ok(ranges.length === 2, '2 curseurs audio visibles');
      for (const r of ranges) t.ok(r.label && r.label.length > 1, 'curseur ' + r.id + ' nommé');
      await closeLayer(page);

      // Sauvegardes : champ fichier nommé
      await page.locator('.home-menu [data-act="backup"]').click(); await page.waitForTimeout(250);
      const fileLabel = await page.locator('#backupImportFile').evaluate(el => el.getAttribute('aria-label') || el.closest('label')?.innerText || '');
      t.ok(fileLabel.length > 2, 'champ fichier de sauvegarde nommé');
      await closeLayer(page);

      // Tutoriel : panneau et indice au-dessus du plateau
      await page.locator('.home-menu [data-act="traininghub"]').click(); await page.waitForTimeout(250);
      await page.locator('.training-hub-list [data-act="trainingmodule"][data-id="first-steps"]').click();
      await page.locator('#tech37-training').waitFor({ state: 'visible', timeout: 8000 });
      const tutorialZ = await page.locator('#tech37-training').evaluate(el => Number(getComputedStyle(el).zIndex));
      t.ok(tutorialZ === 10000 + 1000, 'panneau tutoriel z=11000 (' + tutorialZ + ')');
      await page.locator('#tech37-training button[data-act$="trainingexit"]').click();
      await page.locator('.training-hub').waitFor({ state: 'visible', timeout: 8000 });
      await closeLayer(page);

      t.ok(errors.length === 0, 'aucune erreur JS: ' + errors.join(' | '));
      console.log('OK  ', profile.name.padEnd(14), 'checks=' + t.checks);
      all.push({ profile: profile.name, status: 'OK', checks: t.checks });
    } catch (e) {
      failed++;
      console.log('FAIL', profile.name.padEnd(14), 'checks=' + t.checks, String(e.message || e).slice(0, 400));
      all.push({ profile: profile.name, status: 'FAIL', checks: t.checks, error: String(e.message || e).slice(0, 500) });
    }
    await ctx.close();
  }
  await browser.close();
  const out = { date: new Date().toISOString(), base: BASE, total: all.length, passed: all.filter(x => x.status === 'OK').length, failed, checks: all.reduce((n, x) => n + x.checks, 0), results: all };
  fs.writeFileSync(path.join(__dirname, 'tests_interface_contract_resultats.json'), JSON.stringify(out, null, 2));
  console.log(`CONTRAT INTERFACE — ${out.passed}/${out.total} profils OK, ${out.checks} vérifications, échecs=${out.failed}`);
  if (failed) process.exit(1);
})();
