'use strict';

// Adaptateurs de test pour le stockage WEB45 (IndexedDB + autorité asynchrone).
// Les tests n'écrivent plus directement dans l'ancienne clé localStorage : ils
// lisent l'état confirmé via WEB45.adapter et installent leurs fixtures par
// l'export/import officiel de sauvegarde.

const fs = require('node:fs');
const { expect } = require('@playwright/test');

const STATE_KEY = 'technologie_web45_state_v1';
const UI_PREF_KEY = 'technologie_ui_preferences_v274';

async function readState(page) {
  return page.evaluate(key => {
    try {
      if (typeof WEB45 === 'undefined' || !WEB45.adapter) return null;
      const raw = WEB45.adapter.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, STATE_KEY);
}

async function readGame(page) {
  const state = await readState(page);
  return state?.game ?? undefined;
}

// Laisse la transaction IndexedDB stricte se confirmer avant de lire l'état.
async function storedGame(page, settleMs = 100) {
  if (settleMs > 0) await page.waitForTimeout(settleMs);
  return readGame(page);
}

async function waitForSavedGame(page, predicate = game => !!game?.p?.fid, timeout = 8000) {
  const deadline = Date.now() + timeout;
  let game;
  while (Date.now() < deadline) {
    game = await readGame(page);
    if (game && predicate(game)) return game;
    await page.waitForTimeout(15);
  }
  throw new Error('État WEB45 non confirmé dans le délai imparti');
}

// Non-mutating readiness probe: WEB45 capture gate suppresses clicks while writes are pending.
// Do not click a real action again: a lost/duplicated action must still fail its oracle.
async function waitForInputReady(page, timeout = 8000) {
  await expect.poll(() => page.evaluate(() => {
    let accepted = false;
    const probe = document.createElement('span');
    probe.style.cssText = 'position:fixed;left:-9999px;top:0';
    probe.addEventListener('click', () => { accepted = true; }, {once:true});
    document.body.appendChild(probe);
    try { probe.click(); } finally { probe.remove(); }
    return accepted;
  }), {timeout, message:'WEB45 input gate must accept an inert probe'}).toBe(true);
}

async function waitForHome(page) {
  await expect(page.locator('.home-modal .home-menu')).toBeVisible({ timeout: 8000 });
}

async function goHome(page) {
  const home = page.locator('.home-modal .home-menu');
  if (!(await home.isVisible().catch(() => false))) {
    await page.locator('header [data-act="home"]').first().click();
    await expect(home).toBeVisible({ timeout: 8000 });
  }
}

async function exportBackupPayload(page) {
  await goHome(page);
  await page.locator('.home-menu [data-act="backup"]').click();
  await expect(page.locator('[data-act="backup-export"]')).toBeVisible({ timeout: 8000 });
  const pending = page.waitForEvent('download', { timeout: 8000 });
  await page.locator('[data-act="backup-export"]').click();
  const download = await pending;
  const payload = JSON.parse(fs.readFileSync(await download.path(), 'utf8'));
  const close = page.locator('#modal [data-act="close"]:visible').first();
  if (await close.count()) await close.click();
  await waitForHome(page);
  return payload;
}

async function importBackupPayload(page, payload) {
  await waitForHome(page);
  await page.locator('.home-menu [data-act="backup"]').click();
  await expect(page.locator('[data-act="backup-export"]')).toBeVisible({ timeout: 8000 });
  await page.locator('#backupImportFile').setInputFiles({
    name: 'fixture-web45.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(payload))
  });
  const approval = page.locator('[data-act="backup-commit"]');
  await expect.poll(async () => {
    if (await approval.isVisible().catch(() => false)) return 'approval';
    const message = await page.locator('#toast').innerText().catch(() => '');
    return /Import refusé/i.test(message) ? 'refused' : '';
  }, { timeout: 8000 }).not.toBe('');
  if (!(await approval.isVisible().catch(() => false))) {
    const message = await page.locator('#toast').innerText().catch(() => '');
    throw new Error('Import de fixture refusé : ' + message);
  }
  await approval.click();
  const resume = page.locator('.home-modal [data-act="resume"]');
  await expect(resume).toBeVisible({ timeout: 8000 });
  await resume.click();
  await expect(page.locator('#fieldSection')).toBeVisible({ timeout: 8000 });
  await page.waitForTimeout(120);
}

// Exécute le callback de fixture sur une copie du payload exporté en simulant
// l'ancienne API localStorage pour ne pas réécrire chaque scénario de test.
async function mutateExportedPayload(page, setup, options, payload) {
  return page.evaluate(({ setupSource, options, payload }) => {
    const originalGet = Storage.prototype.getItem;
    const originalSet = Storage.prototype.setItem;
    let store = JSON.stringify(payload);
    Storage.prototype.getItem = function (k) {
      return k === options.key ? store : originalGet.call(this, k);
    };
    Storage.prototype.setItem = function (k, v) {
      if (k === options.key) { store = String(v); return; }
      return originalSet.call(this, k, v);
    };
    try {
      const setup = (0, eval)('(' + setupSource + ')');
      setup(options);
      return JSON.parse(store);
    } finally {
      Storage.prototype.getItem = originalGet;
      Storage.prototype.setItem = originalSet;
    }
  }, { setupSource: setup.toString(), options: { key: STATE_KEY, ...options }, payload });
}

// Sur une partie neuve déjà confirmée : exporte, applique la fixture, réimporte
// par le parcours officiel puis reprend la partie.
async function installSyntheticFixture(page, setup, options = {}) {
  const payload = await exportBackupPayload(page);
  if (!payload?.game) throw new Error('Partie neuve absente de l’export de sauvegarde');
  const mutated = await mutateExportedPayload(page, setup, options, payload);
  await importBackupPayload(page, mutated);
  await waitForSavedGame(page, game => !!game?.p?.fid);
}

// Démarre une partie Nyx contre Nyx (match miroir autorisé) : les fixtures
// historiques utilisent l'unité n2 des deux côtés, valide pour cette faction.
async function startFixtureGame(page, base) {
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.locator('.home-menu [data-act="new"]').click();
  await page.locator('[data-act="faction"][data-id="nyx"]').click();
  await page.locator('[data-act="opponentmode"][data-mode="manual"]').click();
  await page.locator('[data-act="opponentpicker"]').click();
  await page.locator('[data-act="opponentpick"][data-id="nyx"]').click();
  await page.locator('[data-act="start"]').click();
  await expect(page.locator('#fieldSection')).toBeVisible({ timeout: 8000 });
  await waitForSavedGame(page);
}

async function openSyntheticSave(page, base, setup, options = {}) {
  await startFixtureGame(page, base);
  await installSyntheticFixture(page, setup, options);
}

async function waitSettingsSaved(page) {
  const status = page.locator('#web45-settings-status');
  await expect(status).toContainText('enregistrés', { timeout: 5000 });
}

module.exports = {
  STATE_KEY,
  UI_PREF_KEY,
  readState,
  readGame,
  storedGame,
  waitForSavedGame,
  waitForInputReady,
  exportBackupPayload,
  importBackupPayload,
  installSyntheticFixture,
  startFixtureGame,
  openSyntheticSave,
  waitSettingsSaved
};
