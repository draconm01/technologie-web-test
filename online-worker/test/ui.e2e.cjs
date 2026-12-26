// Recette UI deux navigateurs : salon privé par code + début de partie en ligne.
const path = require('path');
const os = require('os');
const fs = require('fs');
const { chromium } = require('./_playwright.cjs');
const assert = require('node:assert/strict');
const BASE = process.env.QA_BASE_URL || 'http://127.0.0.1:8006/index.html';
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
  await page.locator('#onlineOverlay:not(.hidden)').waitFor({ state: 'visible', timeout: 5000 });
}
async function waitLobbyReady(page) {
  await page.waitForFunction(() => {
    const b = document.querySelector('[data-online-action="queue-join"]');
    return !!b && !b.disabled && document.querySelector('.online-pseudo')?.innerText && !/Connexion/.test(document.querySelector('.online-pseudo').innerText);
  }, null, { timeout: 10000 });
}
async function pickFaction(page, target, faction) {
  await page.locator('[data-online-action="pick-faction"][data-target="' + target + '"][data-faction="' + faction + '"]').click();
}
async function createRoom(page, faction) {
  await openOnline(page);
  await waitLobbyReady(page);
  if (faction) await pickFaction(page, 'home', faction);
  await page.locator('[data-online-action="create"]').click();
  await page.locator('.online-code').waitFor({ state: 'visible', timeout: 10000 });
  return (await page.locator('.online-code').innerText()).trim();
}
async function joinRoom(page, code, faction) {
  await openOnline(page);
  await waitLobbyReady(page);
  if (faction) await pickFaction(page, 'home', faction);
  await page.fill('#onlineCodeInput', code);
  await page.locator('[data-online-action="join"]').click();
  await page.locator('[data-online-action="copy-code"]').waitFor({ state: 'visible', timeout: 10000 });
}
async function gameState(page) {
  return page.evaluate(() => window.TECHNOLOGIE_ONLINE.getState().view?.game || null);
}
async function resolveReactions(hostPage, guestPage) {
  for (let i = 0; i < 10; i++) {
    const h = await gameState(hostPage);
    if (!h || h.phase !== 'reaction') return;
    const g = await gameState(guestPage);
    if (h.reaction && h.reaction.isPriority) await hostPage.locator('[data-online-action="pass-reaction"]').click();
    else if (g && g.reaction && g.reaction.isPriority) await guestPage.locator('[data-online-action="pass-reaction"]').click();
    else throw new Error('Aucun joueur prioritaire en réaction');
    await hostPage.waitForTimeout(280);
  }
  throw new Error('Réaction non résolue');
}

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const errors = [];
  const hostCtx = await browser.newContext({ viewport: { width: 1400, height: 1000 }, colorScheme: 'light' });
  const guestCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1, colorScheme: 'light' });
  const host = await hostCtx.newPage();
  const guest = await guestCtx.newPage();
  for (const [name, page] of [['host', host], ['guest', guest]]) {
    page.on('pageerror', (e) => errors.push(name + ' PAGEERR ' + e.message));
    page.on('console', (m) => {
      if (m.type() === 'error' && !/favicon|Failed to load resource: the server responded with a status of 404/.test(m.text())) errors.push(name + ' CONSOLE ' + m.text());
    });
  }
  await waitHome(host);
  await waitHome(guest);
  await openOnline(host);
  await waitLobbyReady(host);
  const iconCheck = await host.evaluate(() => {
    const imgs = [...document.querySelectorAll('.online-faction-choice .online-faction-icon')];
    const expected = Object.keys(TECHNO_FACTION_ICON_V2);
    return {
      count: imgs.length,
      allPng: imgs.every((img) => img.src.startsWith('data:image/png;base64,') && img.complete && img.naturalWidth > 0),
      matchesGame: expected.every((fid) => imgs.some((img) => img.src === TECHNO_FACTION_ICON_V2[fid])),
    };
  });
  assert.equal(iconCheck.count, 6, '6 factions dans le sélecteur de faction');
  assert.equal(iconCheck.allPng, true, 'icônes PNG officielles chargées');
  assert.equal(iconCheck.matchesGame, true, 'mêmes sources que TECHNO_FACTION_ICON_V2 du jeu');
  await host.locator('.online-close-x').click();
  const code = await createRoom(host, 'helios');
  assert.match(code, /^[A-Z0-9]{6}$/);
  await joinRoom(guest, code, 'nexus');
  await host.waitForFunction(() => document.querySelectorAll('.online-players .online-player').length === 2, null, { timeout: 8000 });
  assert.match(await host.locator('.online-players').innerText(), /NEXUS/i);
  const lobbyIcons = await host.evaluate(() => ({
    choices: document.querySelectorAll('.online-lobby-head .online-faction-icon, #onlineBody .online-faction-choice .online-faction-icon').length,
    players: document.querySelectorAll('.online-players .online-faction-icon').length,
    emojis: /[☀🐾✦◉🌿⬡]/.test(document.querySelector('#onlineBody').innerText),
  }));
  assert.ok(lobbyIcons.players >= 2, 'icônes de faction dans les cartes joueurs');
  assert.equal(lobbyIcons.emojis, false, 'aucun émoji de faction de substitution');
  await guest.waitForFunction(() => document.querySelectorAll('.online-players .online-player').length === 2 && document.querySelector('.online-players')?.innerText.includes('(vous)'), null, { timeout: 8000 });
  const guestCards = await guest.locator('.online-players').innerText();
  const hostCards = await host.locator('.online-players').innerText();
  assert.match(guestCards, /\(vous\)/i);
  assert.match(guestCards, /NEXUS/i);
  assert.notEqual(guestCards, hostCards, 'l’invité voit sa propre carte et non deux fois l’hôte');
  await host.screenshot({ path: OUT + '/online_e2e_lobby_host.png' });
  await guest.screenshot({ path: OUT + '/online_e2e_lobby_guest_mobile.png' });

  // Les deux joueurs sont prêts ; l'hôte lance.
  await guest.locator('[data-online-action="lobby-ready"]').click();
  await host.waitForTimeout(250);
  await host.locator('[data-online-action="lobby-ready"]').click();
  await host.waitForFunction(() => !document.querySelector('[data-online-action="lobby-start"]')?.disabled, null, { timeout: 8000 });
  await host.locator('[data-online-action="lobby-start"]').click();
  await host.locator('.online-side.is-you .online-card').first().waitFor({ state: 'visible', timeout: 10000 });
  await guest.locator('.online-side.is-you .online-card').first().waitFor({ state: 'visible', timeout: 10000 });
  await host.waitForTimeout(350);
  await host.screenshot({ path: OUT + '/online_e2e_game_host.png' });
  await guest.screenshot({ path: OUT + '/online_e2e_game_guest_mobile.png' });

  const gameIcons = await host.evaluate(() => ({
    sideIcons: document.querySelectorAll('.online-side .online-faction-icon').length,
    loaded: [...document.querySelectorAll('.online-side .online-faction-icon')].every((img) => img.complete && img.naturalWidth > 0),
  }));
  assert.ok(gameIcons.sideIcons >= 2 && gameIcons.loaded, 'icônes de faction dans la partie en ligne');
  await host.locator('.online-terrain .hand').scrollIntoViewIfNeeded();
  await host.waitForTimeout(350);
  const terrainUi = await host.evaluate(() => {
    const cards = [...document.querySelectorAll('.online-terrain .hand .online-card')];
    const imgs = [...document.querySelectorAll('.online-terrain .hand .online-card img.photo-game')];
    const bases = [...document.querySelectorAll('.online-terrain .battlefield .base-station')];
    const baseImgs = [...document.querySelectorAll('.online-terrain .battlefield .base-station img.base-photo')];
    const cardStyle = cards[0] ? getComputedStyle(cards[0]) : null;
    return {
      battlefield: !!document.querySelector('.online-terrain .battlefield'),
      belts: document.querySelectorAll('.online-terrain .battlefield .belt').length,
      bases: bases.length,
      baseImgs: baseImgs.length === 2 && baseImgs.every((i) => i.complete && i.naturalWidth > 0),
      handCards: cards.length,
      cardDisplay: cardStyle ? cardStyle.display : '',
      cardHeight: cardStyle ? Math.round(parseFloat(cardStyle.height)) : 0,
      handImgs: imgs.length === cards.length && imgs.every((i) => i.complete && i.naturalWidth > 0),
      beltTitlesHidden: [...document.querySelectorAll('.online-terrain .battlefield .belt-title')].length >= 2 && [...document.querySelectorAll('.online-terrain .battlefield .belt-title')].every((e) => getComputedStyle(e).display === 'none'),
    };
  });
  assert.equal(terrainUi.battlefield, true, 'terrain du jeu simple présent (battlefield)');
  assert.ok(terrainUi.beltTitlesHidden, 'titres de zones d’unités masqués sur le terrain en ligne');
  assert.ok(terrainUi.belts >= 2 && terrainUi.bases === 2, 'deux bases et deux zones d’unités du terrain simple');
  assert.ok(terrainUi.baseImgs, 'illustrations de base chargées sur le terrain en ligne');
  assert.ok(terrainUi.handCards >= 7 && terrainUi.cardDisplay === 'flex' && terrainUi.cardHeight >= 200, 'main en cartes illustrées du jeu simple');
  assert.ok(terrainUi.handImgs, 'illustrations de main chargées');
  const statusA11y = await host.evaluate(() => { const s = document.querySelector('.online-terrain') ? document.querySelector('.online-game-meta .online-status') : null; return s ? { role: s.getAttribute('role'), live: s.getAttribute('aria-live') } : null; });
  assert.deepEqual(statusA11y, { role: 'status', live: 'polite' }, 'statut de tour annoncé aux technologies d’assistance');
  await host.locator('.online-inspect-btn').first().focus();
  await host.keyboard.press('Enter');
  await host.locator('#modal .info-card-modal').waitFor({ state: 'visible', timeout: 5000 });
  await host.waitForTimeout(200);
  const cardInfo = await host.evaluate(() => ({
    title: (document.querySelector('#modal .info-card-modal h1') || {}).innerText || '',
    overlayInert: document.getElementById('onlineOverlay').hasAttribute('inert'),
    under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'),
  }));
  assert.ok(cardInfo.title.length >= 2 && cardInfo.overlayInert && cardInfo.under, 'fiche de carte ouverte au clavier au-dessus de la partie en ligne');
  await host.keyboard.press('Escape');
  await host.waitForTimeout(300);
  const cardInfoClosed = await host.evaluate(() => ({
    modal: !!document.querySelector('#modal .info-card-modal'),
    hidden: document.getElementById('onlineOverlay').classList.contains('hidden'),
    inert: document.getElementById('onlineOverlay').hasAttribute('inert'),
  }));
  assert.deepEqual(cardInfoClosed, { modal: false, hidden: false, inert: false }, 'fermeture de la fiche : partie en ligne restaurée');
  const longPressCard = await host.evaluate(() => {
    const g = window.TECHNOLOGIE_ONLINE.getState().view.game;
    const playable = g.you.hand.map((c, i) => ({ c, i })).filter((x) => x.c.cost <= g.you.gold)[0];
    const index = playable ? playable.i : 0;
    return { index, hand: g.you.hand.length, units: g.you.units.length, log: g.log && g.log[0] ? g.log[0].text : '', name: (g.you.hand[index] || {}).name || '' };
  });
  const lpTarget = host.locator('.online-terrain .hand .online-card[data-index="' + longPressCard.index + '"]');
  await lpTarget.scrollIntoViewIfNeeded();
  await host.waitForTimeout(300);
  const lpBox = await lpTarget.boundingBox();
  await host.mouse.move(lpBox.x + lpBox.width * 0.4, lpBox.y + lpBox.height * 0.55);
  await host.mouse.down();
  await host.waitForTimeout(750);
  await host.mouse.up();
  await host.locator('#modal .info-card-modal').waitFor({ state: 'visible', timeout: 5000 });
  const longPressOpen = await host.evaluate(() => ({
    title: (document.querySelector('#modal .info-card-modal h1') || {}).innerText || '',
    under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'),
    inert: document.getElementById('onlineOverlay').hasAttribute('inert'),
  }));
  assert.ok(longPressOpen.title.length >= 2 && longPressOpen.under && longPressOpen.inert, 'clic long sur une carte : fiche ouverte au-dessus de la partie');
  await host.locator('#modal .info-card-modal .modal-close-x').click();
  await host.waitForTimeout(400);
  const longPressAfter = await host.evaluate(() => {
    const g = window.TECHNOLOGIE_ONLINE.getState().view.game;
    return { modal: !!document.querySelector('#modal .info-card-modal'), under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'), targetBar: !!document.querySelector('.online-target-bar'), hand: g.you.hand.length, units: g.you.units.length, log: g.log && g.log[0] ? g.log[0].text : '' };
  });
  assert.deepEqual({ modal: longPressAfter.modal, under: longPressAfter.under, targetBar: longPressAfter.targetBar, hand: longPressAfter.hand, units: longPressAfter.units, log: longPressAfter.log },
    { modal: false, under: false, targetBar: false, hand: longPressCard.hand, units: longPressCard.units, log: longPressCard.log }, 'clic long : aucun effet de jeu, carte ' + longPressCard.name + ' non jouée');

  // Mode plein écran / immersif en ligne (bureau paysage) : bouton, disposition compacte, couches, redimensionnement, clavier.
  const fsInit = await host.locator('.online-fullscreen-btn').evaluate((e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { w: Math.round(r.width), h: Math.round(r.height), radius: c.borderRadius, text: (e.innerText || '').trim(), pressed: e.getAttribute('aria-pressed'), aria: e.getAttribute('aria-label') || '' }; });
  assert.ok(fsInit.w >= 44 && fsInit.h >= 44 && fsInit.radius === '10px' && fsInit.text === 'Plein écran' && fsInit.pressed === 'false' && /Activer le mode plein écran/i.test(fsInit.aria), 'bouton Plein écran en ligne 44px/10px nommé (' + JSON.stringify(fsInit) + ')');
  await host.locator('.online-fullscreen-btn').click();
  await host.waitForTimeout(400);
  const fsState = await host.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const rect = (s) => { const e = q(s); if (!e) return null; const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height), w: Math.round(r.width), display: getComputedStyle(e).display }; };
    const overlay = q('#onlineOverlay');
    const state = window.TECHNOLOGIE_ONLINE.getState();
    const btn = q('.online-fullscreen-btn');
    return {
      immersive: state.immersive,
      htmlClass: document.documentElement.className,
      btnText: btn ? btn.textContent.trim() : '', btnPressed: btn ? btn.getAttribute('aria-pressed') : '', btnAria: btn ? btn.getAttribute('aria-label') : '',
      headDisplay: getComputedStyle(q('.online-page-head')).display,
      statsDisplay: getComputedStyle(q('.online-stats')).display,
      cardBoxDisplay: getComputedStyle(q('.online-card-box')).display,
      lowerDisplay: getComputedStyle(q('.online-game-lower')).display,
      meta: rect('.online-game-meta'), phase: rect('.online-phase'), field: rect('.online-battlefield'), hand: rect('.online-terrain > .hand'),
      slot: rect('.online-terrain > .hand .hand-slot'), card: rect('.online-terrain > .hand .online-card'),
      inspect: rect('.online-terrain > .hand .online-inspect-btn'),
      overlay: { overflow: getComputedStyle(overlay).overflowY, scrollTop: Math.round(overlay.scrollTop), scrollH: overlay.scrollHeight, clientH: overlay.clientHeight },
      docOverflow: getComputedStyle(document.documentElement).overflow,
      vw: innerWidth, vh: innerHeight,
      focusAction: document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.onlineAction || '' : '',
    };
  });
  assert.ok(fsState.immersive.wanted && fsState.immersive.active && /online-immersive/.test(fsState.htmlClass), 'mode plein écran en ligne actif (' + JSON.stringify(fsState.immersive) + ')');
  assert.ok(fsState.headDisplay === 'none' && fsState.statsDisplay === 'none' && fsState.cardBoxDisplay === 'none' && fsState.lowerDisplay === 'none', 'mode plein écran : en-tête, statistiques redondantes, journal et pied masqués');
  assert.ok(fsState.btnText === 'Quitter le plein écran' && fsState.btnPressed === 'true' && /Quitter le mode plein écran/.test(fsState.btnAria) && fsState.focusAction === 'toggle-fullscreen', 'bouton plein écran basculé, focus conservé (' + JSON.stringify({ text: fsState.btnText, pressed: fsState.btnPressed, aria: fsState.btnAria, focus: fsState.focusAction }) + ')');
  assert.ok(fsState.overlay.overflow === 'hidden' && fsState.docOverflow === 'hidden' && fsState.overlay.scrollTop === 0 && fsState.overlay.scrollH <= fsState.overlay.clientH + 1, 'plein écran : défilement de page verrouillé, terrain contenu dans la hauteur (' + JSON.stringify(fsState.overlay) + ')');
  assert.ok(fsState.meta.top >= 0 && fsState.phase.bottom <= fsState.field.top + 1 && fsState.field.bottom <= fsState.hand.top + 1 && fsState.hand.bottom <= fsState.vh + 1 && fsState.slot.w === 206 && fsState.slot.h >= 44 && fsState.slot.h <= 112 && fsState.card.h <= 112 && fsState.inspect.w === 44 && fsState.inspect.h === 44, 'plein écran : méta, phase, champ, titre et main compacte ajustés à la fenêtre (' + JSON.stringify({ meta: fsState.meta, phase: fsState.phase, field: fsState.field, hand: fsState.hand, slot: fsState.slot, card: fsState.card, inspect: fsState.inspect, vw: fsState.vw, vh: fsState.vh }) + ')');
  await host.locator('.online-terrain > .hand .online-inspect-btn').first().click();
  await host.locator('#modal .info-card-modal').waitFor({ state: 'visible', timeout: 5000 });
  const fsInfo = await host.evaluate(() => ({ under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'), inert: document.getElementById('onlineOverlay').hasAttribute('inert'), immersive: document.documentElement.classList.contains('online-immersive'), title: (document.querySelector('#modal .info-card-modal h1') || {}).innerText || '' }));
  assert.ok(fsInfo.under && fsInfo.inert && fsInfo.immersive && fsInfo.title.length >= 2, 'fiche de carte ouverte au-dessus du plein écran (' + JSON.stringify(fsInfo) + ')');
  await host.keyboard.press('Escape');
  await host.waitForTimeout(350);
  const fsAfterInfo = await host.evaluate(() => ({ modal: !!document.querySelector('#modal .info-card-modal'), under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'), inert: document.getElementById('onlineOverlay').hasAttribute('inert'), hidden: document.getElementById('onlineOverlay').classList.contains('hidden'), immersive: window.TECHNOLOGIE_ONLINE.getState().immersive, htmlClass: document.documentElement.className }));
  assert.ok(!fsAfterInfo.modal && !fsAfterInfo.under && !fsAfterInfo.inert && !fsAfterInfo.hidden && fsAfterInfo.immersive.active && fsAfterInfo.immersive.wanted && /online-immersive/.test(fsAfterInfo.htmlClass), 'fermeture de la fiche : plein écran conservé (' + JSON.stringify(fsAfterInfo) + ')');
  await host.setViewportSize({ width: 520, height: 900 });
  await host.waitForTimeout(400);
  const fsResized = await host.evaluate(() => ({ immersive: window.TECHNOLOGIE_ONLINE.getState().immersive, htmlClass: document.documentElement.className, btnText: ((document.querySelector('.online-fullscreen-btn') || {}).textContent || '').trim() }));
  assert.ok(fsResized.immersive.wanted && !fsResized.immersive.active && !/online-immersive/.test(fsResized.htmlClass) && fsResized.btnText === 'Quitter le plein écran', 'fenêtre trop étroite : repli hors plein écran compact, intention conservée (' + JSON.stringify(fsResized) + ')');
  await host.setViewportSize({ width: 1400, height: 1000 });
  await host.waitForTimeout(450);
  const fsRestored = await host.evaluate(() => ({ immersive: window.TECHNOLOGIE_ONLINE.getState().immersive, htmlClass: document.documentElement.className }));
  assert.ok(fsRestored.immersive.active && /online-immersive/.test(fsRestored.htmlClass), 'plein écran rétabli quand la fenêtre redevient paysage large (' + JSON.stringify(fsRestored) + ')');
  await host.locator('.online-fullscreen-btn').click();
  await host.waitForTimeout(350);
  const fsExited = await host.evaluate(() => { const b = document.querySelector('.online-fullscreen-btn'); const o = document.getElementById('onlineOverlay'); return { immersive: window.TECHNOLOGIE_ONLINE.getState().immersive, htmlClass: document.documentElement.className, btnText: b ? b.textContent.trim() : '', pressed: b ? b.getAttribute('aria-pressed') : '', head: getComputedStyle(document.querySelector('.online-page-head')).display, hidden: o.classList.contains('hidden'), overflow: getComputedStyle(o).overflowY }; });
  assert.ok(!fsExited.immersive.wanted && !fsExited.immersive.active && !/online-immersive/.test(fsExited.htmlClass) && fsExited.btnText === 'Plein écran' && fsExited.pressed === 'false' && fsExited.head !== 'none' && !fsExited.hidden && fsExited.overflow === 'auto', 'sortie du plein écran : page normale restaurée (' + JSON.stringify(fsExited) + ')');
  await host.locator('.online-fullscreen-btn').focus();
  await host.keyboard.press('Enter');
  await host.waitForTimeout(300);
  const fsKbOn = await host.evaluate(() => ({ active: window.TECHNOLOGIE_ONLINE.getState().immersive.active, focus: document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.onlineAction || '' : '' }));
  assert.ok(fsKbOn.active && fsKbOn.focus === 'toggle-fullscreen', 'plein écran activé au clavier (Entrée), focus conservé (' + JSON.stringify(fsKbOn) + ')');
  await host.keyboard.press('Escape');
  await host.waitForTimeout(300);
  const fsKbOff = await host.evaluate(() => ({ active: window.TECHNOLOGIE_ONLINE.getState().immersive.active, hidden: document.getElementById('onlineOverlay').classList.contains('hidden'), hash: location.hash }));
  assert.ok(!fsKbOff.active && !fsKbOff.hidden && fsKbOff.hash === '#multijoueur', 'Échap quitte le plein écran sans fermer la page (' + JSON.stringify(fsKbOff) + ')');
  // Portrait / petit écran : le mode compact n'est pas activé, un message explique pourquoi.
  await guest.locator('.online-fullscreen-btn').click();
  await guest.waitForTimeout(300);
  const fsPortrait = await guest.evaluate(() => ({ immersive: window.TECHNOLOGIE_ONLINE.getState().immersive, htmlClass: document.documentElement.className, flash: ((document.getElementById('onlineFlash') || {}).textContent || '').trim(), hidden: document.getElementById('onlineOverlay').classList.contains('hidden') }));
  assert.ok(!fsPortrait.immersive.wanted && !fsPortrait.immersive.active && !/online-immersive/.test(fsPortrait.htmlClass) && /Espace insuffisant|paysage/i.test(fsPortrait.flash) && !fsPortrait.hidden, 'portrait / petit écran : plein écran compact refusé avec message (' + JSON.stringify(fsPortrait) + ')');
  const hostState = await host.evaluate(() => window.TECHNOLOGIE_ONLINE.getState());
  const guestState = await guest.evaluate(() => window.TECHNOLOGIE_ONLINE.getState());
  assert.equal(hostState.view.status, 'playing');
  assert.equal(guestState.view.status, 'playing');
  assert.equal(hostState.view.game.you.hand.length, 7);
  assert.equal(guestState.view.game.you.hand.length, 8);
  assert.equal(hostState.view.game.you.faction, 'helios');
  assert.equal(guestState.view.game.you.faction, 'nexus');
  assert.equal(hostState.view.game.opp.faction, 'nexus');
  assert.ok(!('hand' in hostState.view.game.opp), 'main adverse absente de la vue');
  assert.ok(!('hand' in guestState.view.game.opp), 'main adverse absente de la vue');
  const hostJson = JSON.stringify(hostState.view);
  assert.ok(!hostJson.includes('tokenHash') && !hostJson.includes('rngSeed') && !hostJson.includes('rngCounter'));

  // L'hôte termine son tour (main1) -> au tour de l'invité (tour 2, 2 énergies).
  await host.locator('[data-online-action="end-turn"]').click();
  await guest.waitForFunction(() => {
    const v = window.TECHNOLOGIE_ONLINE.getState().view;
    return v && v.game && v.game.turn === 2 && v.game.yourTurn === true;
  }, null, { timeout: 8000 });
  await guest.waitForTimeout(250);
  await guest.screenshot({ path: OUT + '/online_e2e_guest_turn2_mobile.png' });

  // L'invité joue une unité/installation sans cible si possible.
  let playedName = null;
  let playedUnit = false;
  const choice = await guest.evaluate(() => {
    const g = window.TECHNOLOGIE_ONLINE.getState().view.game;
    const hand = g.you.hand.map((c, i) => ({ c, i }));
    const unit = hand.filter((x) => x.c.cost <= g.you.gold && (x.c.kind === 'unit' || x.c.kind === 'module')).sort((a, b) => a.c.cost - b.c.cost)[0];
    if (unit) return { index: unit.i, name: unit.c.name, kind: unit.c.kind };
    const tech = hand.filter((x) => x.c.cost <= g.you.gold && x.c.kind === 'tech' && ['draw', 'jam'].includes(x.c.effect))[0];
    if (tech) return { index: tech.i, name: tech.c.name, kind: 'tech' };
    return null;
  });
  if (choice) {
    const before = await gameState(guest);
    await guest.locator('.online-card[data-index="' + choice.index + '"]').click();
    await guest.waitForTimeout(350);
    await resolveReactions(host, guest);
    await guest.waitForTimeout(250);
    const after = await gameState(guest);
    playedName = choice.name;
    playedUnit = choice.kind === 'unit';
    const handChanged = after.you.hand.length !== before.you.hand.length;
    const boardChanged = after.you.units.length > before.you.units.length || after.you.mods.length > before.you.mods.length;
    const logChanged = after.log[0] && before.log[0] && after.log[0].text !== before.log[0].text;
    assert.ok(handChanged || boardChanged || logChanged, 'la carte jouée doit modifier l’état (main/plateau/journal)');
    console.log('Carte invitée jouée:', playedName, '(' + choice.kind + ')', 'phase=', after.phase, 'main=', before.you.hand.length, '->', after.you.hand.length, 'unités=', after.you.units.length);
  }
  let gNow = await gameState(guest);
  if (gNow.phase === 'reaction') await resolveReactions(host, guest);
  gNow = await gameState(guest);
  if (playedUnit && await guest.locator('.online-unit .online-inspect-btn').count()) {
    await guest.locator('.online-unit .online-inspect-btn').first().click();
    await guest.locator('#modal .info-card-modal').waitFor({ state: 'visible', timeout: 5000 });
    const unitInfo = await guest.evaluate(() => {
      const u = window.TECHNOLOGIE_ONLINE.getState().view.game.you.units[0];
      return {
        title: (document.querySelector('#modal .info-card-modal h1') || {}).innerText || '',
        stats: (document.querySelector('#modal .info-card-modal .info-card-stats') || {}).innerText || '',
        unit: u ? { hp: u.hp, hpMax: u.hpMax, name: u.name } : null,
        under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'),
        inert: document.getElementById('onlineOverlay').hasAttribute('inert'),
      };
    });
    assert.ok(unitInfo.title.length >= 2 && unitInfo.under && unitInfo.inert, 'fiche d’une unité déployée ouverte au-dessus de la partie en ligne');
    assert.ok(unitInfo.unit && unitInfo.title === unitInfo.unit.name && unitInfo.stats.includes('/' + unitInfo.unit.hpMax) && unitInfo.stats.includes(String(unitInfo.unit.hp)), 'fiche d’unité : identité et PV courants/max (' + JSON.stringify(unitInfo) + ')');
    await guest.locator('#modal .info-card-modal .modal-close-x').click();
    await guest.waitForTimeout(250);
    const unitInfoClosed = await guest.evaluate(() => ({
      modal: !!document.querySelector('#modal .info-card-modal'),
      under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'),
      hidden: document.getElementById('onlineOverlay').classList.contains('hidden'),
    }));
    assert.deepEqual(unitInfoClosed, { modal: false, under: false, hidden: false }, 'fermeture de la fiche d’unité : partie en ligne restaurée');
  }
  if (gNow.phase === 'main1' || gNow.phase === 'main2') {
    await guest.locator('[data-online-action="end-turn"]').focus();
    await guest.keyboard.press('Enter');
    await host.waitForFunction(() => {
      const v = window.TECHNOLOGIE_ONLINE.getState().view;
      return v && v.game && v.game.turn >= 3 && v.game.yourTurn === true;
    }, null, { timeout: 8000 });
    await guest.waitForTimeout(300);
    const focusAfterTurn = await guest.evaluate(() => {
      const a = document.activeElement;
      return { cls: String((a && a.className) || ''), inBody: !!(a && a.closest && a.closest('.online-body')), tabindex: a ? a.getAttribute('tabindex') : null };
    });
    assert.ok(focusAfterTurn.inBody && /online-status/.test(focusAfterTurn.cls), 'focus clavier conservé après le rendu (statut de tour) : ' + JSON.stringify(focusAfterTurn));
  }

  // Si l'invité a déployé une unité, aller à son tour suivant pour tester une attaque UI.
  let attacked = false;
  if (playedUnit) {
    await host.locator('[data-online-action="end-turn"]').click();
    await guest.waitForFunction(() => {
      const v = window.TECHNOLOGIE_ONLINE.getState().view;
      return v && v.game && v.game.turn >= 4 && v.game.yourTurn === true;
    }, null, { timeout: 8000 });
    await guest.waitForTimeout(250);
    const attackerBtn = guest.locator('.online-unit [data-online-action="toggle-attack"]').first();
    if (await attackerBtn.count()) {
      const before = await gameState(guest);
      const hostHpBefore = before.opp.hp;
      await attackerBtn.click();
      await guest.waitForTimeout(150);
      await guest.locator('[data-online-action="declare-attack"]').click();
      await host.waitForTimeout(350);
      const hostBlock = host.locator('[data-online-action="submit-no-blocks"]');
      if (await hostBlock.count()) {
        await hostBlock.click();
        await host.waitForTimeout(300);
        await resolveReactions(host, guest);
        await host.waitForTimeout(300);
        const after = await gameState(guest);
        assert.ok(after.opp.hp < hostHpBefore, 'attaque non bloquée : base adverse blessée (' + hostHpBefore + ' -> ' + after.opp.hp + ')');
        attacked = true;
        await guest.screenshot({ path: OUT + '/online_e2e_after_attack_guest_mobile.png' });
        console.log('Attaque UI OK: base adverse', hostHpBefore, '->', after.opp.hp);
      }
      const gg = await gameState(guest);
      if (gg.phase === 'main2') {
        await guest.locator('[data-online-action="end-turn"]').click();
        await host.waitForFunction(() => {
          const v = window.TECHNOLOGIE_ONLINE.getState().view;
          return v && v.game && v.game.turn >= 5 && v.game.yourTurn === true;
        }, null, { timeout: 8000 });
      }
    }
  }

  // Reconnexion invité : rechargement de la page #multijoueur, la page dédiée reprend la session.
  await guest.reload({ waitUntil: 'load' });
  await guest.locator('#onlineOverlay:not(.hidden)').waitFor({ state: 'visible', timeout: 8000 });
  assert.equal(await guest.evaluate(() => location.hash), '#multijoueur', 'URL dédiée conservée au rechargement');
  await guest.locator('.online-side.is-you .online-card').first().waitFor({ state: 'visible', timeout: 12000 });
  const resumed = await guest.evaluate(() => window.TECHNOLOGIE_ONLINE.getState());
  assert.equal(resumed.view.status, 'playing');
  assert.ok(resumed.view.game.turn >= 3);
  await host.waitForFunction(() => {
    const v = window.TECHNOLOGIE_ONLINE.getState().view;
    return v && v.players.find((p) => p.seat === 1)?.connected === true;
  }, null, { timeout: 8000 });

  // L'hôte quitte : l'invité gagne par abandon.
  host.on('dialog', (d) => d.accept());
  await host.locator('[data-online-action="leave-current"]').click();
  await guest.locator('.online-result').waitFor({ state: 'visible', timeout: 8000 });
  const resultText = await guest.locator('.online-result').innerText();
  assert.match(resultText, /Victoire|Égalité/i);
  assert.match(resultText, /tours/i);
  assert.match(resultText, /dégâts infligés/i);
  assert.match(resultText, /cartes jouées/i);
  const resultStats = await guest.evaluate(() => Object.fromEntries([...document.querySelectorAll('.online-result-stats span')].map((s) => [(s.querySelector('small') || {}).innerText || '', Number(((s.querySelector('strong') || {}).innerText || '0').replace(/[^0-9]/g, ''))])));
  assert.ok(resultStats.tours >= 3, 'résumé de fin : tours de la partie (' + JSON.stringify(resultStats) + ')');
  assert.ok(resultStats['cartes jouées'] >= (playedName ? 1 : 0) && resultStats['unités déployées'] >= (playedUnit ? 1 : 0), 'résumé de fin : cartes jouées et unités déployées conservées après reconnexion (' + JSON.stringify(resultStats) + ')');
  if (attacked) assert.ok(resultStats['attaques déclarées'] >= 1 && resultStats['dégâts infligés'] >= 1, 'résumé de fin : attaques et dégâts infligés (' + JSON.stringify(resultStats) + ')');
  await guest.screenshot({ path: OUT + '/online_e2e_result_guest_mobile.png' });

  assert.deepEqual(errors, [], 'Erreurs JS/console: ' + errors.join(' ; '));
  console.log('UI E2E OK — salon', code, '— carte jouée:', playedName || 'aucune', '— attaque:', attacked, '— résultat:', resultText.replace(/\s+/g, ' ').slice(0, 80));
  await browser.close();
  process.exit(0);
})().catch((e) => {
  console.error('ECHEC E2E:', e);
  process.exit(1);
});

