// Recette UI deux navigateurs : salon privé par code + début de partie en ligne.
const path = require('path');
const os = require('os');
const fs = require('fs');
const { firefox }=require(process.env.PLAYWRIGHT_CORE_PATH||"playwright-core");
const assert = require('node:assert/strict');
const BASE = process.env.QA_BASE_URL || 'http://127.0.0.1:8006/index.html';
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
  const browser = await firefox.launch({headless:true});
  const errors = [];
  const hostCtx = await browser.newContext({ viewport: { width: 1400, height: 1000 }, colorScheme: 'light' });
  const guestCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile:false, hasTouch: true, deviceScaleFactor: 1, colorScheme: 'light' });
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
  await host.waitForFunction(()=>{const bases=[...document.querySelectorAll('.online-terrain .online-stats[data-header-bases] > .base-station img.base-photo')];const hand=[...document.querySelectorAll('.online-terrain .hand .online-card img.photo-game')];return bases.length===2&&bases.every(i=>i.complete&&i.naturalWidth>0)&&hand.length>=7&&hand.every(i=>i.complete&&i.naturalWidth>0)},null,{timeout:10000});
  const terrainUi = await host.evaluate(() => {
    const cards = [...document.querySelectorAll('.online-terrain .hand .online-card')];
    const imgs = [...document.querySelectorAll('.online-terrain .hand .online-card img.photo-game')];
    const bases = [...document.querySelectorAll('.online-terrain .online-stats[data-header-bases] > .base-station')];
    const baseImgs = [...document.querySelectorAll('.online-terrain .online-stats[data-header-bases] > .base-station img.base-photo')];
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
  assert.ok(terrainUi.belts >= 2 && terrainUi.bases === 2, 'deux bases du bandeau et deux zones d’unités du terrain simple');
  assert.ok(terrainUi.baseImgs, 'illustrations des bases chargées dans le bandeau en ligne');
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

  const beforeSort=await gameState(host);
  await host.locator('[data-online-action="handsort"][data-value="name"]').click();
  const sortedNames=await host.locator('.online-card .title-row strong').allTextContents();
  assert.deepEqual(sortedNames,[...sortedNames].sort((a,b)=>a.localeCompare(b,'fr')),'tri visuel commun par nom');
  assert.deepEqual((await gameState(host)).you.hand,beforeSort.you.hand,'tri sans modification de la main serveur');
  await host.locator('[data-online-action="handsort"][data-value="arrival"]').click();
  // Mode plein écran partagé (miroir du solo) : barre, grille, cartes miniatures complètes, tiroir, clavier, redimensionnement.
  const fsInit = await host.locator('.online-fullscreen-btn').evaluate((e) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { w: Math.round(r.width), h: Math.round(r.height), radius: c.borderRadius, text: (e.innerText || '').trim(), pressed: e.getAttribute('aria-pressed'), aria: e.getAttribute('aria-label') || '' }; });
  assert.ok(fsInit.w >= 44 && fsInit.h >= 44 && fsInit.radius === '10px' && fsInit.text === 'Plein écran' && fsInit.pressed === 'false' && /Activer le mode plein écran/i.test(fsInit.aria), 'bouton Plein écran en ligne 44px/10px nommé (' + JSON.stringify(fsInit) + ')');
  await host.locator('.online-fullscreen-btn').click();
  await host.waitForTimeout(450);
  const fsToggle = await host.locator('.online-fullscreen-btn').evaluate((e) => { const r = e.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), text: (e.innerText || '').trim(), pressed: e.getAttribute('aria-pressed'), aria: e.getAttribute('aria-label') || '' }; });
  const fsState = await host.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const rect = (s) => { const e = q(s); if (!e) return null; const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height), display: getComputedStyle(e).display }; };
    const body = q('#onlineBody');
    const meta = q('.online-game-meta');
    const cards = [...document.querySelectorAll('#onlineBody .hand-slot > button.card')];
    const cardReport = cards.slice(0, 5).map((c) => {
      const rr = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) }; };
      const slot = c.closest('.hand-slot');
      const info=slot.querySelector('.online-inspect-btn');const icon=info?getComputedStyle(info,'::after'):null;
      return {
        slot: rr(slot), card: rr(c), art: rr(c.querySelector('.art')), ct: rr(c.querySelector('.ct')),
        title: rr(c.querySelector('.title-row strong')), em: rr(c.querySelector('.ct em')), p: rr(c.querySelector('.ct p')),
        foot: rr(c.querySelector('.foot')), badges: rr(c.querySelector('.ability-badges')), badge: rr(c.querySelector('.ability-badge')),
        cost: rr(c.querySelector('.cost')), inspect: rr(info), icon:icon?{content:icon.content,pointer:icon.pointerEvents}:null, scale:Number(slot.style.getPropertyValue('--ux1-card-scale')),baseW:parseFloat(slot.style.getPropertyValue('--ux1-base-w')),baseH:parseFloat(slot.style.getPropertyValue('--ux1-base-h')),
        pDisplay: getComputedStyle(c.querySelector('.ct p')).display,
        badgesDisplay: c.querySelector('.ability-badges') ? getComputedStyle(c.querySelector('.ability-badges')).display : null,
        cardOverflow: getComputedStyle(c).overflow,
      };
    });
    const state = window.TECHNOLOGIE_ONLINE.getState();
    const overlay = q('#onlineOverlay');
    return {
      immersive: state.immersive, htmlClass: document.documentElement.className, bodyClass: body.className,
      bodyDisplay: getComputedStyle(body).display, bodyCols: getComputedStyle(body).gridTemplateColumns,
      metaRect: rect('.online-game-meta'), metaKids: meta ? [...meta.children].map((e) => e.className || e.tagName) : [],
      headDisplay: getComputedStyle(q('.online-page-head')).display,
      statsDisplay: q('.online-stats').getClientRects().length?'visible':'none',
      cardBoxDisplay: getComputedStyle(q('.online-card-box')).display,
      titleRegion: !!q('.online-fs-title[role="region"]'),
      infoSummary: (q('.online-fs-info > summary') || {}).innerText || '',
      infoRect: rect('.online-fs-info > summary'),
      phaseTitleDisplay: getComputedStyle(q('.online-body .online-phase .phase-title')).display,
      phaseButtons: [...document.querySelectorAll('.online-body .online-phase .online-phase-actions button')].map((e) => Math.round(e.getBoundingClientRect().height)),
      field: rect('.online-battlefield'), fieldStack: rect('.online-body .battlefield-stack'), opponentBacks: rect('.online-body .battlefield-stack > .opponent-hand-backs'), phase: rect('.online-phase'), handWrap: rect('.online-fs-hand'),
      handTitle: rect('.online-fs-hand > .section-title'), handTitleTiny: (() => { const e = q('.online-fs-hand > .section-title .tiny'); return e ? getComputedStyle(e).display : null; })(), hand: rect('.online-fs-hand > .hand'),
      overlay: { overflow: getComputedStyle(overlay).overflowY, scrollTop: Math.round(overlay.scrollTop), scrollH: overlay.scrollHeight, clientH: overlay.clientHeight },
      docOverflow: getComputedStyle(document.documentElement).overflow,
      vw: innerWidth, vh: innerHeight,
      focusAction: document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.onlineAction || '' : '',
      cards: cardReport, cardCount: cards.length,
    };
  });
  assert.ok(fsState.immersive.wanted && fsState.immersive.active && fsState.immersive.mode === 'b' && /online-immersive/.test(fsState.htmlClass) && /online-fs-b/.test(fsState.bodyClass), 'mode plein écran en ligne actif, mode B paysage (' + JSON.stringify(fsState.immersive) + ' / ' + fsState.bodyClass + ')');
  assert.ok(fsState.metaKids.length === 4 && fsState.metaKids[0] === 'online-fs-title' && fsState.metaKids[1] === 'DETAILS' && fsState.metaKids[2] === 'online-fs-info' && /online-fullscreen-btn/.test(fsState.metaKids[3]), 'barre supérieure en ligne identique au solo (titre, Infos et outils, Quitter le plein écran) (' + JSON.stringify(fsState.metaKids) + ')');
  assert.ok(fsState.titleRegion && fsState.infoSummary === 'Infos et outils' && fsState.infoRect.h >= 44 && fsState.metaRect.h === 44, 'titre et bouton Infos et outils 44px dans la barre (' + JSON.stringify({ titleRegion: fsState.titleRegion, info: fsState.infoSummary, infoH: fsState.infoRect && fsState.infoRect.h, metaH: fsState.metaRect && fsState.metaRect.h }) + ')');
  assert.ok(fsState.headDisplay === 'none' && fsState.statsDisplay === 'none' && fsState.cardBoxDisplay === 'none' && fsState.phaseTitleDisplay === 'none', 'plein écran : en-tête, statistiques redondantes, pied et titre de phase redondant masqués');
  assert.ok(fsToggle.text === 'Quitter le plein écran' && fsToggle.pressed === 'true' && /Quitter le mode plein écran/.test(fsToggle.aria) && fsToggle.h >= 44 && fsToggle.w >= 44 && fsState.focusAction === 'toggle-fullscreen', 'bouton plein écran basculé, focus conservé (' + JSON.stringify({ toggle: fsToggle, focus: fsState.focusAction }) + ')');
  assert.ok(fsState.bodyDisplay === 'grid' && fsState.bodyCols.split(' ').length === 2 && fsState.overlay.overflow === 'hidden' && fsState.docOverflow === 'hidden' && fsState.overlay.scrollTop === 0 && fsState.overlay.scrollH <= fsState.overlay.clientH + 1, 'plein écran : grille à deux colonnes, défilement de page verrouillé (' + JSON.stringify({ cols: fsState.bodyCols, overlay: fsState.overlay }) + ')');
  assert.ok(fsState.metaRect.top >= 0 && fsState.fieldStack.top >= fsState.metaRect.bottom - 1 && fsState.phase.left >= fsState.fieldStack.right - 1 && Math.abs(fsState.phase.top - fsState.fieldStack.top) <= 1 && fsState.opponentBacks === null && Math.abs(fsState.field.top - fsState.fieldStack.top) <= 1 && fsState.phase.bottom >= fsState.handWrap.bottom - 2 && fsState.handWrap.left === fsState.field.left && fsState.handWrap.bottom <= fsState.vh + 1 && fsState.handTitle.h === 15 && fsState.handTitleTiny === null && fsState.hand.bottom <= fsState.vh + 1, 'plein écran : grille du solo (champ + main à gauche, phase à droite, titre de main 15px) (' + JSON.stringify({ meta: fsState.metaRect, field: fsState.field, phase: fsState.phase, handWrap: fsState.handWrap, handTitle: fsState.handTitle, hand: fsState.hand, vh: fsState.vh }) + ')');
  assert.ok(fsState.phaseButtons.length >= 1 && fsState.phaseButtons.every((h) => h >= 44), 'actions de phase en plein écran : cibles 44px (' + JSON.stringify(fsState.phaseButtons) + ')');
  assert.ok(fsState.cardCount === 7 && fsState.cards.length === 5, 'main complète en plein écran (' + fsState.cardCount + ' cartes)');
  const cardChecks = fsState.cards.map((c, i) => {
    const inside = (r) => !r || (r.left >= c.card.left - 1 && r.right <= c.card.right + 1 && r.top >= c.card.top - 1 && r.bottom <= c.card.bottom + 1);
    const aspectOK = c.scale>0&&c.scale<=1&&Math.abs(c.slot.w-c.baseW*c.scale)<=2&&Math.abs(c.slot.h-c.baseH*c.scale)<=2;
    const ok = Math.abs(c.card.w-c.slot.w)<=1 && Math.abs(c.card.h-c.slot.h)<=1 && aspectOK && c.cardOverflow === 'hidden' &&
      c.art && c.art.w > 0 && c.art.h > 0 && inside(c.art) && c.ct && c.ct.w > 0 && c.ct.h > 0 &&
      c.title && c.title.w > 0 && c.title.h > 0 && inside(c.title) && c.em && c.em.w > 0 && c.em.h > 0 && inside(c.em) &&
      c.p && c.pDisplay !== 'none' && c.p.w > 0 && c.p.h > 0 && inside(c.p) && c.foot && c.foot.w > 0 && c.foot.h > 0 && inside(c.foot) &&
      c.cost && c.cost.w > 0 && c.cost.h > 0 && inside(c.cost) && c.inspect && c.inspect.w>0 && c.inspect.h>0 && c.icon && c.icon.content!=='none' && c.icon.pointer==='auto';
    return { i, ok, slot: c.slot, card: c.card, art: c.art, title: c.title, p: c.p, pDisplay: c.pDisplay, foot: c.foot, badges: c.badges, badgesDisplay: c.badgesDisplay, badge: c.badge, cost: c.cost, inspect: c.inspect, icon:c.icon, scale:c.scale, aspectOK };
  });
  assert.ok(cardChecks.every((c) => c.ok), 'cartes miniatures : design normal conservé (illustration, coût, titre, type, description, pied, ⓘ) dans la carte (' + JSON.stringify(cardChecks) + ')');
  assert.ok(fsState.cards.some((c) => c.badge && c.badge.w > 0 && c.badge.h > 0 && c.badgesDisplay === 'flex'), 'capacités visibles dans les cartes miniatures (' + JSON.stringify(fsState.cards.map((c) => ({ badge: c.badge, disp: c.badgesDisplay }))) + ')');
  await host.locator('#onlineJournal > summary').click();
  assert.ok(await host.locator('#onlineJournal').evaluate(e=>e.open),'Journal commun déplié');
  const journalRect=await host.evaluate(()=>({journal:document.querySelector('#onlineJournalPanel').getBoundingClientRect().right,commands:document.querySelector('.online-phase').getBoundingClientRect().left}));
  assert.ok(Math.abs(journalRect.journal-journalRect.commands)<=2,'Journal aligné sur les commandes');
  await host.keyboard.press('Escape');
  assert.ok(!(await host.locator('#onlineJournal').evaluate(e=>e.open)),'Journal replié par Échap');
  // Tiroir « Infos et outils » : joueurs, journal, Quitter ; Échap ferme le tiroir avant le plein écran.
  await host.locator('.online-fs-info > summary').click();
  await host.waitForTimeout(250);
  const fsDrawer = await host.evaluate(() => { const d = document.querySelector('.online-fs-drawer'); const info = document.querySelector('.online-fs-info'); const r = d.getBoundingClientRect(); return { open: !!info && info.open, top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), text: (d.innerText || '').trim(), hasPlayers: !!d.querySelector('.online-players-line'), hasLower: !!d.querySelector('.online-game-lower'), hasQuit: !!d.querySelector('[data-online-action="leave-current"]'), under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'), vw: innerWidth, vh: innerHeight }; });
  assert.ok(fsDrawer.open && fsDrawer.hasPlayers && fsDrawer.hasLower && fsDrawer.hasQuit && /Salon/i.test(fsDrawer.text) && /Journal/i.test(fsDrawer.text) && /Trier les cartes de la main/i.test(fsDrawer.text) && fsDrawer.right <= fsDrawer.vw && fsDrawer.bottom <= fsDrawer.vh && fsDrawer.top >= 44 && !fsDrawer.under, 'tiroir Infos et outils : joueurs, journal et Quitter accessibles (' + JSON.stringify({ open: fsDrawer.open, hasPlayers: fsDrawer.hasPlayers, hasLower: fsDrawer.hasLower, hasQuit: fsDrawer.hasQuit, rect: [fsDrawer.left, fsDrawer.top, fsDrawer.right, fsDrawer.bottom], text: fsDrawer.text.slice(0, 90) }) + ')');
  await host.keyboard.press('Escape');
  await host.waitForTimeout(250);
  const fsDrawerClosed = await host.evaluate(() => ({ open: !!document.querySelector('.online-fs-info') && document.querySelector('.online-fs-info').open, hidden: document.getElementById('onlineOverlay').classList.contains('hidden'), active: window.TECHNOLOGIE_ONLINE.getState().immersive.active, focusText: document.activeElement ? (document.activeElement.textContent || '').trim() : '' }));
  assert.ok(!fsDrawerClosed.open && !fsDrawerClosed.hidden && fsDrawerClosed.active && fsDrawerClosed.focusText === 'Infos et outils', 'Échap ferme le tiroir et laisse le plein écran actif (' + JSON.stringify(fsDrawerClosed) + ')');
  // Fiche de carte ouverte par-dessus le plein écran miniature.
  await host.locator('.online-fs-hand .online-inspect-btn').first().click();
  await host.locator('#modal .info-card-modal').waitFor({ state: 'visible', timeout: 5000 });
  const fsInfo = await host.evaluate(() => ({ under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'), inert: document.getElementById('onlineOverlay').hasAttribute('inert'), immersive: document.documentElement.classList.contains('online-immersive'), title: (document.querySelector('#modal .info-card-modal h1') || {}).innerText || '' }));
  assert.ok(fsInfo.under && fsInfo.inert && fsInfo.immersive && fsInfo.title.length >= 2, 'fiche de carte ouverte au-dessus du plein écran (' + JSON.stringify(fsInfo) + ')');
  await host.keyboard.press('Escape');
  await host.waitForTimeout(350);
  const fsAfterInfo = await host.evaluate(() => ({ modal: !!document.querySelector('#modal .info-card-modal'), under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'), inert: document.getElementById('onlineOverlay').hasAttribute('inert'), hidden: document.getElementById('onlineOverlay').classList.contains('hidden'), immersive: window.TECHNOLOGIE_ONLINE.getState().immersive, htmlClass: document.documentElement.className }));
  assert.ok(!fsAfterInfo.modal && !fsAfterInfo.under && !fsAfterInfo.inert && !fsAfterInfo.hidden && fsAfterInfo.immersive.active && fsAfterInfo.immersive.wanted && /online-immersive/.test(fsAfterInfo.htmlClass), 'fermeture de la fiche : plein écran conservé (' + JSON.stringify(fsAfterInfo) + ')');
  // Redimensionnement : repli hors plein écran compact puis rétablissement.
  await host.setViewportSize({ width: 520, height: 900 });
  await host.waitForTimeout(450);
  assert(await host.evaluate(()=>window.TECHNOLOGIE_ONLINE.getState().immersive.active),'520px portrait remains immersive');
  await host.setViewportSize({ width: 300, height: 900 });
  await host.waitForTimeout(450);
  const fsResized = await host.evaluate(() => { const b = document.querySelector('.online-fullscreen-btn'); const m = document.querySelector('.online-game-meta'); return { immersive: window.TECHNOLOGIE_ONLINE.getState().immersive, htmlClass: document.documentElement.className, bodyClass: document.getElementById('onlineBody').className, btnText: b ? b.textContent.trim() : '', head: getComputedStyle(document.querySelector('.online-page-head')).display, metaKids: m ? [...m.children].map((e) => e.className || e.tagName) : [] }; });
  assert.ok(fsResized.immersive.wanted && !fsResized.immersive.active && !/online-immersive/.test(fsResized.htmlClass) && !/online-fs-/.test(fsResized.bodyClass) && fsResized.btnText === 'Quitter le plein écran' && fsResized.head !== 'none' && fsResized.metaKids.some((k) => /online-game-meta-top/.test(k)), 'fenêtre trop étroite : repli hors plein écran compact, intention conservée (' + JSON.stringify(fsResized) + ')');
  await host.setViewportSize({ width: 1400, height: 1000 });
  await host.waitForTimeout(500);
  const fsRestored = await host.evaluate(() => ({ immersive: window.TECHNOLOGIE_ONLINE.getState().immersive, htmlClass: document.documentElement.className, bodyClass: document.getElementById('onlineBody').className, packed: !!document.querySelector('.online-game-meta.online-fs-packed'), metaKids: [...document.querySelector('.online-game-meta').children].map((e) => e.className || e.tagName), head: getComputedStyle(document.querySelector('.online-page-head')).display }));
  assert.ok(fsRestored.immersive.active && fsRestored.immersive.mode === 'b' && /online-immersive/.test(fsRestored.htmlClass) && /online-fs-b/.test(fsRestored.bodyClass) && fsRestored.packed && fsRestored.metaKids.length === 4 && fsRestored.head === 'none', 'plein écran rétabli quand la fenêtre redevient paysage large (' + JSON.stringify(fsRestored) + ')');
  await host.locator('.online-fullscreen-btn').click();
  await host.waitForTimeout(400);
  const fsExited = await host.evaluate(() => { const b = document.querySelector('.online-fullscreen-btn'); const o = document.getElementById('onlineOverlay'); const m = document.querySelector('.online-game-meta'); return { immersive: window.TECHNOLOGIE_ONLINE.getState().immersive, htmlClass: document.documentElement.className, bodyClass: document.getElementById('onlineBody').className, btnText: b ? b.textContent.trim() : '', pressed: b ? b.getAttribute('aria-pressed') : '', head: getComputedStyle(document.querySelector('.online-page-head')).display, hidden: o.classList.contains('hidden'), overflow: getComputedStyle(o).overflowY, metaKids: m ? [...m.children].map((e) => e.className || e.tagName) : [], hasHandBlock: !!document.querySelector('.online-fs-hand') }; });
  assert.ok(!fsExited.immersive.wanted && !fsExited.immersive.active && !/online-immersive/.test(fsExited.htmlClass) && !/online-fs-/.test(fsExited.bodyClass) && fsExited.btnText === 'Plein écran' && fsExited.pressed === 'false' && fsExited.head !== 'none' && !fsExited.hidden && fsExited.overflow === 'auto' && fsExited.metaKids.some((k) => /online-game-meta-top/.test(k)) && !fsExited.hasHandBlock, 'sortie du plein écran : page normale restaurée (' + JSON.stringify(fsExited) + ')');
  // Clavier : Entrée active, Échap quitte le plein écran sans fermer la page.
  await host.locator('.online-fullscreen-btn').focus();
  await host.keyboard.press('Enter');
  await host.waitForTimeout(350);
  const fsKbOn = await host.evaluate(() => ({ active: window.TECHNOLOGIE_ONLINE.getState().immersive.active, focus: document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.onlineAction || '' : '' }));
  assert.ok(fsKbOn.active && fsKbOn.focus === 'toggle-fullscreen', 'plein écran activé au clavier (Entrée), focus conservé (' + JSON.stringify(fsKbOn) + ')');
  await host.keyboard.press('Escape');
  await host.waitForTimeout(350);
  const fsKbOff = await host.evaluate(() => { const m = document.querySelector('.online-game-meta'); return { active: window.TECHNOLOGIE_ONLINE.getState().immersive.active, hidden: document.getElementById('onlineOverlay').classList.contains('hidden'), hash: location.hash, metaKids: m ? [...m.children].map((e) => e.className || e.tagName) : [] }; });
  assert.ok(!fsKbOff.active && !fsKbOff.hidden && fsKbOff.hash === '#multijoueur' && fsKbOff.metaKids.some((k) => /online-game-meta-top/.test(k)), 'Échap quitte le plein écran sans fermer la page (' + JSON.stringify(fsKbOff) + ')');
  // Portrait: shared compact view is now supported; exit explicitly before landscape.
  await guest.locator('.online-fullscreen-btn').click();
  await guest.waitForTimeout(300);
  const fsPortrait = await guest.evaluate(() => ({ immersive: window.TECHNOLOGIE_ONLINE.getState().immersive, htmlClass: document.documentElement.className, flash: ((document.getElementById('onlineFlash') || {}).textContent || '').trim(), hidden: document.getElementById('onlineOverlay').classList.contains('hidden') }));
  assert.ok(fsPortrait.immersive.wanted && fsPortrait.immersive.active && /online-immersive/.test(fsPortrait.htmlClass) && !fsPortrait.hidden, 'portrait immersion remains available (' + JSON.stringify(fsPortrait) + ')');
  await guest.locator('.online-fullscreen-btn').click();
  await guest.waitForFunction(()=>!document.documentElement.classList.contains('online-immersive'));
  // Plein écran mobile paysage : barre d'action à droite, cartes réduites de moitié, ⓘ discret en bas à droite.
  await guest.setViewportSize({ width: 844, height: 390 });
  await guest.waitForTimeout(450);
  await guest.locator('.online-fullscreen-btn').click();
  await guest.waitForTimeout(450);
  const fsMobile = await guest.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const rect = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
    const slot = q('.online-fs-hand .hand-slot'); const card = slot && slot.querySelector('button.card');
    const info = slot && slot.querySelector('.online-inspect-btn'); const icon=info?getComputedStyle(info,'::after'):null;
    const cardRect = rect(card);
    const R = (sel) => card ? rect(card.querySelector(sel)) : null;
    const inside = (r) => !!(r && cardRect && r.left >= cardRect.left - 1 && r.right <= cardRect.right + 1 && r.top >= cardRect.top - 1 && r.bottom <= cardRect.bottom + 1);
    return {
      active: window.TECHNOLOGIE_ONLINE.getState().immersive.active,
      field: rect(q('.online-battlefield')), phase: rect(q('.online-phase')), hand: rect(q('.online-fs-hand')),
      slot: rect(slot), card: cardRect, info: rect(info),scale:slot?Number(slot.style.getPropertyValue('--ux1-card-scale')):0,baseW:slot?parseFloat(slot.style.getPropertyValue('--ux1-base-w')):0,baseH:slot?parseFloat(slot.style.getPropertyValue('--ux1-base-h')):0,
      infoPE: info ? getComputedStyle(info).pointerEvents : '', iconPE:icon?icon.pointerEvents:'',iconContent:icon?icon.content:'',
      parts: { art: R('.art'), title: R('.title-row strong'), em: R('.ct em'), p: R('.ct p'), foot: R('.foot'), cost: R('.cost') },
      partsInside: ['.art', '.title-row strong', '.ct em', '.ct p', '.foot', '.cost'].every((s) => inside(R(s))),
    };
  });
  const fsMobileHtml = await guest.evaluate(() => document.documentElement.className);
  assert.ok(fsMobile.active && /online-immersive/.test(fsMobileHtml), 'mobile paysage : plein écran actif (' + fsMobileHtml + ')');
  assert.ok(fsMobile.phase.left >= fsMobile.field.right - 1 && fsMobile.phase.right <= 845 && fsMobile.phase.top <= fsMobile.field.top + 2 && fsMobile.phase.bottom >= fsMobile.hand.bottom - 4, 'mobile paysage : barre d’action à droite du champ et de la main (' + JSON.stringify({ field: fsMobile.field, phase: fsMobile.phase, hand: fsMobile.hand }) + ')');
  assert.ok(fsMobile.scale>0&&fsMobile.scale<=1&&Math.abs(fsMobile.slot.w-fsMobile.baseW*fsMobile.scale)<=2&&Math.abs(fsMobile.slot.h-fsMobile.baseH*fsMobile.scale)<=2, 'mobile paysage : cartes réduites de moitié, format conservé (' + JSON.stringify(fsMobile.slot) + ')');
  assert.ok(fsMobile.card && fsMobile.card.w === fsMobile.slot.w && fsMobile.card.h === fsMobile.slot.h && fsMobile.partsInside && fsMobile.info.w>0&&fsMobile.info.h>0&&fsMobile.iconContent!=='none'&&fsMobile.infoPE==='none'&&fsMobile.iconPE==='auto', 'mobile paysage : tous les éléments dans la carte, ⓘ discret en bas à droite (' + JSON.stringify({ card: fsMobile.card, info: fsMobile.info, span: fsMobile.span, partsInside: fsMobile.partsInside }) + ')');
  assert.ok(fsMobile.info.left<fsMobile.card.right&&fsMobile.info.right>fsMobile.card.left&&fsMobile.info.top<fsMobile.card.bottom&&fsMobile.info.bottom>fsMobile.card.top,'mobile paysage : bouton info aligne sur la carte');
  await guest.locator('.online-fs-hand .online-inspect-btn').first().click();
  await guest.locator('#modal .info-card-modal').waitFor({ state: 'visible', timeout: 5000 });
  const fsMobileInfo = await guest.evaluate(() => ({ title: (document.querySelector('#modal .info-card-modal h1') || {}).innerText || '', inert: document.getElementById('onlineOverlay').hasAttribute('inert') }));
  assert.ok(fsMobileInfo.title.length >= 2 && fsMobileInfo.inert, 'mobile paysage : fiche ouverte par le bouton ⓘ discret (' + JSON.stringify(fsMobileInfo) + ')');
  await guest.keyboard.press('Escape');
  await guest.waitForTimeout(300);
  await guest.locator('.online-fullscreen-btn').click();
  await guest.waitForTimeout(400);
  const fsMobileExit = await guest.evaluate(() => ({ active: window.TECHNOLOGIE_ONLINE.getState().immersive.active, hidden: document.getElementById('onlineOverlay').classList.contains('hidden'), head: getComputedStyle(document.querySelector('.online-page-head')).display }));
  assert.ok(!fsMobileExit.active && !fsMobileExit.hidden && fsMobileExit.head !== 'none', 'mobile paysage : sortie du plein écran, page normale restaurée (' + JSON.stringify(fsMobileExit) + ')');
  await guest.setViewportSize({ width: 390, height: 844 });
  await guest.waitForTimeout(400);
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
    await guest.locator('[data-online-action="choose-attack"]').click();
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
  try { await guest.locator('.online-side.is-you .online-card').first().waitFor({ state: 'visible', timeout: 12000 }); }
  catch (err) {
    console.error('Reconnexion diagnostic:', JSON.stringify(await guest.evaluate(() => {
      const s=window.TECHNOLOGIE_ONLINE?.getState();
      return {screen:s?.screen,status:s?.view?.status,session:!!s?.session,phase:s?.view?.game?.phase,hand:s?.view?.game?.you?.hand?.length,immersive:s?.immersive,ui:!!window.TECHNOLOGIE_UI?.battleView,body:document.querySelector('#onlineBody')?.innerText?.slice(0,350),cards:document.querySelectorAll('.online-card').length};
    })), errors);
    await guest.screenshot({path:OUT+'/online_e2e_reconnect_failure.png'});
    throw err;
  }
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

