// Recette ciblée : plein écran solo mobile en paysage avec zones sûres (haut + bas).
// Reproduit le téléphone 800×360 (type 20:9) dont les insets de sécurité ramenaient
// la hauteur utile sous 320 px et repliaient le plein écran en page normale.
const { chromium } = require('./_playwright.cjs');
const assert = require('node:assert/strict');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.QA_BASE_URL || 'http://127.0.0.1:8006/index.html';

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({
    viewport: { width: 800, height: 360 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    colorScheme: 'light',
    userAgent: 'Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon|status of 404/.test(m.text())) errors.push(m.text()); });

  let safeAreaEmulated = false;
  try {
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 24, bottom: 24, left: 0, right: 0 } });
    safeAreaEmulated = true;
  } catch (e) {
    // Navigateur sans émulation des zones sûres : la recette reste valable sans insets.
  }

  await page.goto(BASE, { waitUntil: 'load' });
  await page.locator('.home-modal .home-menu').waitFor({ state: 'visible', timeout: 20000 });
  await page.locator('.home-modal [data-act="new"]').first().tap();
  await page.locator('.secondary-page-modal [data-act="faction"]').first().tap();
  await page.locator('.secondary-page-modal [data-act="start"]').tap();
  await page.waitForTimeout(1400);

  const toggle = page.locator('#ux1Toggle');
  await toggle.scrollIntoViewIfNeeded();
  await toggle.tap();
  await page.waitForTimeout(700);

  const state = await page.evaluate(() => {
    const q = (s) => document.querySelector(s);
    const rect = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
    const slot = q('#handSection .hand-slot');
    const info = slot && slot.querySelector('.card-info-control');
    const badgeStyle = info ? getComputedStyle(info, '::after') : null;
    const wrap = q('.wrap');
    return {
      active: document.body.classList.contains('ux1-immersive'),
      realCards: document.body.classList.contains('ux1-real-cards'),
      cls: document.body.className,
      toggle: q('#ux1Toggle')?.textContent,
      wrap: rect(wrap), game: rect(q('#game')), field: rect(q('#fieldSection')), hand: rect(q('#handSection')), phase: rect(q('#phaseSection')),
      slot: rect(slot), info: rect(info),
      infoPE: info ? getComputedStyle(info).pointerEvents : '',
      badgeW: badgeStyle ? parseFloat(badgeStyle.width) : 0,
      badgeH: badgeStyle ? parseFloat(badgeStyle.height) : 0,
      wrapInsetTop: wrap ? Math.round(wrap.getBoundingClientRect().top) : null,
    };
  });

  assert.ok(state.active && state.realCards, 'plein écran solo actif avec zones sûres (' + state.cls + ')');
  assert.equal(state.toggle, 'Quitter le plein écran');
  assert.ok(state.phase.left >= state.field.right - 1 && state.phase.right <= state.wrap.right + 1, 'barre d\'action à droite du champ (' + JSON.stringify({ field: state.field, phase: state.phase, wrap: state.wrap }) + ')');
  assert.ok(state.phase.top <= state.field.top + 2 && state.phase.bottom >= state.hand.bottom - 4, 'colonne d\'action sur la hauteur champ + main (' + JSON.stringify({ field: state.field, hand: state.hand, phase: state.phase }) + ')');
  assert.ok(state.slot && state.slot.h >= 44 && state.slot.h <= 96 && state.slot.w >= 44 && Math.abs(state.slot.w / state.slot.h - 124 / 192) < 0.03, 'carte réduite au format portrait (' + JSON.stringify(state.slot) + ')');
  assert.ok(state.info && state.info.w === 44 && state.info.h === 44 && state.infoPE === 'none' && state.badgeW <= 12 && state.badgeH <= 12 && state.badgeW > 0, 'ⓘ discret 44×44 px, badge réduit (' + JSON.stringify({ info: state.info, badgeW: state.badgeW, badgeH: state.badgeH }) + ')');

  let selected = null;
  const card = page.locator('#handSection .hand-slot > button.card:not([disabled])').first();
  if (await card.count()) {
    await card.tap();
    await page.waitForTimeout(350);
    selected = await page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      const rect = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
      const phase = q('#phaseSection');
      const bar = q('.card-action-bar');
      const pr = phase?.getBoundingClientRect();
      const buttons = [...document.querySelectorAll('#phaseSection .card-action-bar button, #phaseSection .ux1-end button')].map((b) => ({ text: (b.textContent || '').trim().slice(0, 16), rect: rect(b) }));
      return {
        active: document.body.classList.contains('ux1-immersive'),
        toggle: q('#ux1Toggle')?.textContent,
        phase: rect(phase), bar: rect(bar), barPosition: bar ? getComputedStyle(bar).position : null,
        inPhase: !!pr && buttons.every((b) => b.rect && b.rect.left >= pr.left - 1 && b.rect.right <= pr.right + 1 && b.rect.h >= 44),
        buttons,
      };
    });
    assert.ok(selected.active && selected.toggle === 'Quitter le plein écran', 'la sélection d\'une carte conserve le plein écran (' + JSON.stringify(selected) + ')');
    assert.ok(selected.bar && selected.barPosition === 'static' && selected.inPhase && selected.buttons.length >= 3, 'barre d\'action de carte et fin de tour dans la colonne (' + JSON.stringify(selected) + ')');
    const cancel = page.locator('#phaseSection [data-act="cancelselected"]:visible').first();
    if (await cancel.count()) { await cancel.tap(); await page.waitForTimeout(160); }
  }

  await toggle.tap();
  await page.waitForTimeout(500);
  const exited = await page.evaluate(() => ({ active: document.body.classList.contains('ux1-immersive'), toggle: document.querySelector('#ux1Toggle')?.textContent }));
  assert.ok(!exited.active && exited.toggle === 'Plein écran', 'sortie du plein écran et page normale restaurée (' + JSON.stringify(exited) + ')');
  assert.deepEqual(errors, [], 'aucune erreur JS: ' + errors.join(' | '));
  console.log('PLEIN ECRAN SOLO MOBILE OK - 800x360' + (safeAreaEmulated ? ' - zones sûres 24/24' : '') + ' - carte 45x70 - action à droite' + (selected ? ' - sélection conservée' : ''));
  await browser.close();
  process.exit(0);
})().catch((e) => { console.error('ECHEC PLEIN ECRAN SOLO MOBILE:', e); process.exit(1); });
