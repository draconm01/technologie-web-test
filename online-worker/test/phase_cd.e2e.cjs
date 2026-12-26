// Recette phases C/D : partie rapide, repli IA 30 s, défi ouvert asynchrone et reprise.
const path = require('path');
const os = require('os');
const fs = require('fs');
const { chromium } = require('./_playwright.cjs');
const assert = require('node:assert/strict');
const BASE = process.env.QA_BASE_URL || 'http://127.0.0.1:8006/index.html';
const ONLINE_DELAY = Number(process.env.FALLBACK_WAIT_MS || 30000);
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const OUT = process.env.SHOT_DIR || path.join(os.tmpdir(), 'technologie-e2e');
fs.mkdirSync(OUT, { recursive: true });

async function waitHome(page) {
  await page.goto(BASE, { waitUntil: 'load' });
  await page.locator('.home-modal .home-menu').waitFor({ state: 'visible', timeout: 15000 });
  await page.locator('[data-online-open]').first().waitFor({ state: 'visible', timeout: 5000 });
}
async function openOnline(page) {
  await page.locator('[data-online-open]').first().click();
  await page.locator('#onlineOverlay:not(.hidden)').waitFor({ state: 'visible', timeout: 6000 });
}
async function waitLobbyReady(page) {
  await page.waitForFunction(() => {
    const b = document.querySelector('[data-online-action="queue-join"]');
    const pseudo = document.querySelector('.online-pseudo');
    return !!b && !b.disabled && pseudo && pseudo.innerText && !/Connexion/.test(pseudo.innerText);
  }, null, { timeout: 10000 });
}
async function pickHomeFaction(page, fid) {
  await page.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="' + fid + '"]').click();
}
async function state(page) {
  return page.evaluate(() => window.TECHNOLOGIE_ONLINE.getState());
}
async function openReady(page) {
  await openOnline(page);
  await waitLobbyReady(page);
}

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const errors = [];
  const makePage = async (name, opts) => {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(name + ' PAGEERR ' + e.message));
    page.on('console', (m) => {
      if (m.type() === 'error' && !/favicon|Failed to load resource: the server responded with a status of 404/.test(m.text())) errors.push(name + ' CONSOLE ' + m.text());
    });
    return { ctx, page };
  };

  // 1) Partie rapide : deux joueurs se trouvent sans code.
  {
    const a = await makePage('quickA', { viewport: { width: 1400, height: 1000 }, colorScheme: 'light' });
    const b = await makePage('quickB', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, colorScheme: 'light' });
    await waitHome(a.page); await waitHome(b.page);
    await openReady(a.page); await openReady(b.page);
    await pickHomeFaction(a.page, 'helios');
    await pickHomeFaction(b.page, 'nexus');
    await a.page.locator('[data-online-action="queue-join"]').click();
    await a.page.locator('.online-queue').waitFor({ state: 'visible', timeout: 5000 });
    await b.page.locator('[data-online-action="queue-join"]').click();
    await a.page.locator('.online-side.is-you .online-card').first().waitFor({ state: 'visible', timeout: 10000 });
    await b.page.locator('.online-side.is-you .online-card').first().waitFor({ state: 'visible', timeout: 10000 });
    const sa = await state(a.page), sb = await state(b.page);
    assert.equal(sa.view.status, 'playing'); assert.equal(sb.view.status, 'playing');
    assert.equal(sa.view.game.you.faction, 'helios'); assert.equal(sb.view.game.you.faction, 'nexus');
    assert.equal(sa.view.game.you.hand.length, 7); assert.equal(sb.view.game.you.hand.length, 8);
    assert.ok(!('hand' in sa.view.game.opp));
    await a.page.locator('[data-online-action="end-turn"]').click();
    await b.page.waitForFunction(() => window.TECHNOLOGIE_ONLINE.getState().view?.game?.turn === 2, null, { timeout: 8000 });
    await b.page.screenshot({ path: OUT + '/phase_cd_quick_turn2_mobile.png' });
    await a.ctx.close(); await b.ctx.close();
    console.log('PARTIE RAPIDE OK — appariement direct, tour 2 chez l’invité');
  }

  // 2) Repli IA : 30 s sans adversaire -> prompt transparent, continuer à attendre, puis IA local.
  {
    const c = await makePage('fallback', { viewport: { width: 1400, height: 1000 }, colorScheme: 'light' });
    await waitHome(c.page); await openReady(c.page);
    await pickHomeFaction(c.page, 'synode');
    assert.equal(await c.page.locator('#onlineAllowAi').isChecked(), true);
    const t0 = Date.now();
    await c.page.locator('[data-online-action="queue-join"]').click();
    await c.page.locator('.online-queue').waitFor({ state: 'visible', timeout: 5000 });
    await c.page.locator('.online-queue-prompt').waitFor({ state: 'visible', timeout: ONLINE_DELAY + 12000 });
    const elapsed = Date.now() - t0;
    assert.ok(elapsed >= ONLINE_DELAY - 500, 'le repli ne doit pas être proposé avant ~30 s (' + elapsed + ' ms)');
    const promptText = await c.page.locator('.online-queue-prompt').innerText();
    assert.match(promptText, /Aucun joueur trouvé/i);
    assert.match(promptText, /IA/);
    const q1 = (await state(c.page)).queue;
    assert.equal(q1.phase, 'fallbackPrompt');
    await c.page.screenshot({ path: OUT + '/phase_cd_fallback_prompt.png' });
    await c.page.locator('[data-online-action="queue-continue"]').click();
    await c.page.waitForFunction(() => window.TECHNOLOGIE_ONLINE.getState().queue?.phase === 'waiting', null, { timeout: 4000 });
    assert.equal(await c.page.locator('.online-queue-prompt').count(), 0);
    await c.page.locator('[data-online-action="play-ai-now"]').click();
    await c.page.waitForFunction(() => window.__technologieSoloStatus?.().active === true, null, { timeout: 8000 });
    assert.equal(await c.page.locator('#onlineOverlay').evaluate((el) => el.classList.contains('hidden')), true);
    assert.equal(await c.page.locator('#handSection .hand-slot').count(), 7);
    const solo = await c.page.evaluate(() => window.__technologieSoloStatus());
    assert.equal(solo.phase, 'main1'); assert.equal(solo.turn, 1);
    await c.page.screenshot({ path: OUT + '/phase_cd_fallback_ai_game.png' });
    await c.ctx.close();
    console.log('REPLI IA OK — prompt à', Math.round(elapsed / 1000) + 's, continuer à attendre, partie IA locale');
  }

  // 2b) Option IA décochée : pas de repli automatique après 30 s, la recherche continue.
  {
    const d = await makePage('noAi', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, colorScheme: 'light' });
    await waitHome(d.page); await openReady(d.page);
    await pickHomeFaction(d.page, 'spectre');
    await d.page.locator('#onlineAllowAi').uncheck();
    await d.page.locator('[data-online-action="queue-join"]').click();
    await d.page.locator('.online-queue').waitFor({ state: 'visible', timeout: 5000 });
    await d.page.waitForTimeout(ONLINE_DELAY + 1500);
    assert.equal(await d.page.locator('.online-queue-prompt').count(), 0, 'aucun repli IA si l’option est décochée');
    const qd = (await state(d.page)).queue;
    assert.equal(qd?.phase, 'searching');
    assert.match(await d.page.locator('.online-queue').innerText(), /Recherche prolongée/);
    await d.page.locator('[data-online-action="queue-cancel"]').click();
    await d.page.locator('.online-pseudocode, .online-pseudo').first().waitFor({ state: 'visible', timeout: 5000 });
    assert.equal((await state(d.page)).queue, null);
    await d.ctx.close();
    console.log('OPTION IA DÉCOCHÉE OK — recherche maintenue au-delà de 30 s');
  }

  // 3) Défi ouvert asynchrone : hôte crée et ferme, invité relève, hôte revient, reprise après rechargement.
  {
    const e = await makePage('challengeHost', { viewport: { width: 1400, height: 1000 }, colorScheme: 'light' });
    const f = await makePage('challengeGuest', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, colorScheme: 'light' });
    await waitHome(e.page); await waitHome(f.page);
    await openReady(e.page);
    await pickHomeFaction(e.page, 'biosyn');
    await e.page.locator('[data-online-action="challenge-create"]').click();
    let challengeId = null;
    await e.page.waitForFunction(() => window.TECHNOLOGIE_ONLINE.getState().lobby?.challenges?.some((c) => c.mine));
    const challenges = (await state(e.page)).lobby.challenges;
    challengeId = challenges.find((c) => c.mine).id;
    assert.ok(challengeId);
    assert.match(await e.page.locator('.online-challenge-list').innerText(), /Votre défi/);
    // L'hôte ferme le panneau sans abandonner (le défi reste ouvert et asynchrone).
    await e.page.locator('.online-close-x').click();
    await e.page.locator('#onlineOverlay.hidden').waitFor({ state: 'attached', timeout: 3000 });
    await e.page.waitForFunction(() => location.hash === '');
    // L'invité voit le défi et le relève.
    await openReady(f.page);
    await pickHomeFaction(f.page, 'helios');
    await f.page.waitForFunction((id) => window.TECHNOLOGIE_ONLINE.getState().lobby?.challenges?.some((c) => c.id === id), challengeId, { timeout: 8000 });
    await f.page.screenshot({ path: OUT + '/phase_cd_challenge_list_mobile.png' });
    await f.page.locator('[data-online-action="challenge-accept"][data-id="' + challengeId + '"]').click();
    await f.page.locator('.online-side.is-you .online-card').first().waitFor({ state: 'visible', timeout: 10000 });
    const sf = await state(f.page);
    assert.equal(sf.view.status, 'playing');
    assert.equal(sf.view.game.you.faction, 'helios');
    assert.equal(sf.view.game.opp.faction, 'biosyn');
    // L'hôte revient : le lobby délivre la partie en attente et l'écran de jeu s'ouvre automatiquement.
    await openOnline(e.page);
    await e.page.locator('.online-side.is-you .online-card').first().waitFor({ state: 'visible', timeout: 12000 });
    const se = await state(e.page);
    assert.equal(se.view.status, 'playing');
    assert.equal(se.view.game.you.faction, 'biosyn');
    assert.equal(se.view.game.opp.faction, 'helios');
    assert.equal(se.view.game.yourTurn, true);
    // Tour 1 de l'hôte : fin de tour -> l'invité joue.
    await e.page.locator('[data-online-action="end-turn"]').click();
    await f.page.waitForFunction(() => window.TECHNOLOGIE_ONLINE.getState().view?.game?.turn === 2 && window.TECHNOLOGIE_ONLINE.getState().view?.game?.yourTurn === true, null, { timeout: 8000 });
    // L'invité ferme le panneau, recharge son navigateur et reprend la partie asynchrone.
    await f.page.locator('.online-close-x').click();
    await f.page.waitForFunction(() => location.hash === '' && document.getElementById('onlineOverlay').classList.contains('hidden'));
    await f.page.reload({ waitUntil: 'load' });
    await f.page.locator('.home-modal .home-menu').waitFor({ state: 'visible', timeout: 15000 });
    await f.page.locator('[data-online-open]').first().click();
    await f.page.locator('.online-side.is-you .online-card').first().waitFor({ state: 'visible', timeout: 12000 });
    const sf2 = await state(f.page);
    assert.equal(sf2.view.status, 'playing');
    assert.equal(sf2.view.game.turn, 2);
    assert.equal(sf2.view.game.yourTurn, true);
    // Abandon explicite de l'invité : l'hôte voit la victoire.
    f.page.on('dialog', (d) => d.accept());
    await f.page.locator('[data-online-action="leave-current"]').click();
    await e.page.locator('.online-result').waitFor({ state: 'visible', timeout: 8000 });
    assert.match(await e.page.locator('.online-result').innerText(), /Victoire/i);
    await e.page.screenshot({ path: OUT + '/phase_cd_challenge_result_host.png' });
    // Quitter le salon terminé : aucun ancien match en attente ne doit rappeler l’hôte.
    await e.page.locator('[data-online-action="leave-finished"]').click();
    await e.page.waitForFunction(() => { const s = window.TECHNOLOGIE_ONLINE.getState(); return !s.view && s.screen === 'home' && s.lobby?.connected && !!document.querySelector('.online-profile-box'); }, null, { timeout: 9000 });
    assert.equal((await state(e.page)).queue, null);
    await e.ctx.close(); await f.ctx.close();
    console.log('DÉFI OUVERT OK — création hors ligne, acceptation, reprise hôte, rechargement invité, abandon');
  }

  assert.deepEqual(errors, [], 'Erreurs JS/console : ' + errors.join(' ; '));
  console.log('PHASES C/D E2E OK');
  await browser.close();
  process.exit(0);
})().catch((e) => { console.error('ECHEC PHASES C/D:', e); process.exit(1); });
