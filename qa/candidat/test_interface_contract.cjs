// Contrat d'interface des pages : tokens, hiérarchie z-index, champs normalisés, labels accessibles, croix et focus.
const path = require('path');
const fs = require('fs');
const { firefox }=require(process.env.PLAYWRIGHT_CORE_PATH||"playwright-core");
const BASE = process.env.QA_BASE_URL || 'http://127.0.0.1:8006/index.html';
const PROFILES = [
  { name: 'desktop-light', viewport: { width: 1366, height: 900 }, scheme: 'light' },
  { name: 'mobile-light', viewport: { width: 390, height: 844 }, scheme: 'light', mobile: true },
  { name: 'desktop-dark', viewport: { width: 1366, height: 900 }, scheme: 'dark' },
];

const TOKENS = ['--ui-space-1', '--ui-space-2', '--ui-space-3', '--ui-space-4', '--ui-space-5', '--ui-radius-sm', '--ui-radius-md', '--ui-radius-lg', '--ui-radius-modal', '--ui-tap-min', '--ui-font-ui', '--ui-field-radius', '--ui-field-min-h', '--ui-field-bg', '--ui-field-border', '--ui-field-text', '--ui-field-placeholder', '--ui-control-radius', '--ui-control-min-h', '--ui-control-font-size', '--ui-control-font-weight', '--ui-surface-radius', '--ui-details-radius', '--ui-z-board', '--ui-z-sublayer', '--ui-z-modal', '--ui-z-toast', '--ui-z-longpress', '--ui-z-turn-notice', '--ui-z-tutorial', '--ui-z-cue', '--ui-z-quality', '--ui-z-online'];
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
  const browser = await firefox.launch({headless:true});
  const all = [];
  let failed = 0;
  for (const profile of PROFILES) {
    const ctx = await browser.newContext({ viewport: profile.viewport, colorScheme: profile.scheme, ...(profile.mobile ? { isMobile:false, hasTouch: true, deviceScaleFactor: 1 } : {}) });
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
      t.ok(tokens['--ui-surface-radius'] === '12px' && tokens['--ui-details-radius'] === '12px', 'tokens surface et details 12px');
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
      const guideJumps = await page.evaluate(() => [...document.querySelectorAll('#modal .tg-jumps a')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius }; }));
      t.ok(guideJumps.length === 4 && guideJumps.every(x => x.h >= 44 && x.radius === '10px'), 'sommaire du Guide 44px/10px (' + guideJumps.length + ')');
      await page.locator('#modal .tg-jumps a[href="#tg-profiles"]').click(); await page.waitForTimeout(700);
      const jumpState = await page.evaluate(() => { const bar = document.querySelector('#modal .tg-jumps')?.getBoundingClientRect(); const target = document.getElementById('tg-profiles')?.getBoundingClientRect(); return { open: !!bar, top: target ? Math.round(target.top) : 0, barBottom: bar ? Math.round(bar.bottom) : 0, hash: location.hash }; });
      t.ok(jumpState.open && jumpState.top >= jumpState.barBottom - 1 && jumpState.hash === '', 'sommaire du Guide : saut interne sans fermeture ni hash (' + JSON.stringify(jumpState) + ')');
      const guideToolsBtn = await page.evaluate(() => { const e = document.querySelector('#modal .tg-tools-row .btn'); if (!e || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return Math.round(r.height); });
      t.ok(guideToolsBtn >= 44, 'bouton Charte depuis le Guide ≥ 44px (' + guideToolsBtn + ')');
      const guideTerms = await page.evaluate(() => [...document.querySelectorAll('#modal .tg-term > summary')].filter(e => e.getClientRects().length).slice(0, 4).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius, cursor: c.cursor }; }));
      t.ok(guideTerms.length > 0 && guideTerms.every(x => x.h >= 44 && x.radius === '10px' && x.cursor === 'pointer'), 'rubriques de dictionnaire Guide 44px/10px (' + guideTerms.length + ')');
      const guideTermTiles = await page.evaluate(() => [...document.querySelectorAll('#modal .tg-term')].filter(e => e.getClientRects().length).map(e => getComputedStyle(e).borderRadius));
      t.ok(guideTermTiles.length > 0 && guideTermTiles.every(r => r === '12px'), 'listes dépliables Guide rayon 12px (' + guideTermTiles.length + ')');
      const guideTiles = await page.evaluate(() => [...document.querySelectorAll('#modal .tg-faction')].filter(e => e.getClientRects().length).map(e => getComputedStyle(e).borderRadius));
      t.ok(guideTiles.length === 6 && guideTiles.every(r => r === '12px'), 'tuiles de faction Guide rayon 12px (' + guideTiles.length + ')');
      await closeLayer(page);

      // Règles complètes et Découvrir le jeu : listes dépliables et étapes normalisées
      await page.locator('.home-menu [data-act="rules"]').click(); await page.waitForTimeout(250);
      const ruleSummaries = await page.evaluate(() => [...document.querySelectorAll('#modal .tech31-manual details > summary')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), cursor: c.cursor }; }));
      t.ok(ruleSummaries.length >= 5 && ruleSummaries.every(x => x.h >= 44 && x.cursor === 'pointer'), 'rubriques Règles 44px cliquables (' + ruleSummaries.length + ')');
      const ruleGroups = await page.evaluate(() => [...document.querySelectorAll('#modal .tech31-manual-group')].filter(e => e.getClientRects().length).map(e => getComputedStyle(e).borderRadius));
      t.ok(ruleGroups.length >= 5 && ruleGroups.every(r => r === '12px'), 'groupes dépliables Règles rayon 12px (' + ruleGroups.length + ')');
      await closeLayer(page);
      await page.locator('.home-menu [data-act="discovery"]').click(); await page.waitForTimeout(250);
      const steps = await page.evaluate(() => [...document.querySelectorAll('#modal .tech31-step')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { w: Math.round(r.width), h: Math.round(r.height), radius: c.borderRadius }; }));
      t.ok(steps.length === 6 && steps.every(x => x.w >= 44 && x.h >= 44 && x.radius === '50%'), 'étapes Découvrir 44×44 (' + steps.length + ')');
      await closeLayer(page);

      // Nouvelle partie : adversaire manuel et options 44px/10px
      await page.locator('.home-menu [data-act="new"]').click(); await page.waitForTimeout(250);
      const startCtrls = await page.evaluate(() => [...document.querySelectorAll('.home-secondary-layer .secondary-page-modal button,.home-secondary-layer .secondary-page-modal [role="button"]')].filter(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.display !== 'none' && c.visibility !== 'hidden'; }).map(e => { const r = e.getBoundingClientRect(); return { h: Math.round(r.height), name: (e.innerText || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 30) }; }));
      t.ok(startCtrls.length >= 8 && startCtrls.every(x => x.h >= 44 && x.name), 'Nouvelle partie : boutons ≥ 44px nommés (' + startCtrls.length + ')');
      await page.locator('.home-secondary-layer [data-act="opponentmode"][data-mode="manual"]').click(); await page.waitForTimeout(120);
      await page.locator('.home-secondary-layer [data-act="opponentpicker"]:visible').click(); await page.waitForTimeout(180);
      const oppOpts = await page.evaluate(() => [...document.querySelectorAll('#modal .opponent-select-menu .opponent-option')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius, name: (e.innerText || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 30) }; }));
      t.ok(oppOpts.length === 6 && oppOpts.every(x => x.h >= 44 && x.radius === '10px' && x.name), 'Nouvelle partie : choix adversaire 44px/10px (' + oppOpts.length + ')');
      await page.locator('.home-secondary-layer [data-act="opponentpicker"]:visible').click(); await page.waitForTimeout(100);
      await closeLayer(page);

      // Page dédiée multijoueur (plein écran, URL #multijoueur)
      await page.locator('[data-online-open]').first().click();
      await page.locator('#onlineOverlay:not(.hidden)').waitFor({ state: 'visible', timeout: 8000 });
      t.ok(await page.locator('#onlineOverlay').evaluate(el => Number(getComputedStyle(el).zIndex)) === 10000 || Number(tokens['--ui-z-online']) === 2147483600, 'token online');
      t.ok(await page.locator('#onlineOverlay').evaluate(el => Number(getComputedStyle(el).zIndex)) === 2147483600, 'page en ligne z=2147483600');
      const onlinePage = await page.evaluate(() => {
        const o = document.getElementById('onlineOverlay'), p = o.querySelector('.online-panel'), back = o.querySelector('.online-close-x'), wrap = document.querySelector('.wrap'), title = document.getElementById('onlineTitle');
        const or = o.getBoundingClientRect(), pr = p.getBoundingClientRect(), br = back.getBoundingClientRect(), sc = getComputedStyle(o), pc = getComputedStyle(p), bc = getComputedStyle(back);
        return { hash: location.hash, vw: innerWidth, vh: innerHeight, overlay: { x: Math.round(or.x), y: Math.round(or.y), w: Math.round(or.width), h: Math.round(or.height), overflow: sc.overflowY }, panel: { w: Math.round(pr.width), radius: pc.borderRadius, border: pc.borderTopWidth, shadow: pc.boxShadow }, back: { w: Math.round(br.width), h: Math.round(br.height), radius: bc.borderRadius, name: back.getAttribute('aria-label') || '', text: (back.innerText || '').replace(/\s+/g, ' ').trim() }, title: title ? title.innerText : '', head: !!o.querySelector('.online-page-head .online-kicker'), wrapInert: !!wrap && wrap.hasAttribute('inert'), htmlClass: document.documentElement.className, bodyOverflow: getComputedStyle(document.body).overflow, role: o.getAttribute('role'), ariaModal: o.getAttribute('aria-modal') };
      });
      t.ok(onlinePage.hash === '#multijoueur' && onlinePage.overlay.x === 0 && onlinePage.overlay.y === 0 && onlinePage.overlay.w === onlinePage.vw && onlinePage.overlay.h === onlinePage.vh && /auto|scroll/.test(onlinePage.overlay.overflow), 'page multijoueur plein écran et URL #multijoueur (' + JSON.stringify(onlinePage.overlay) + ')');
      t.ok(onlinePage.panel.radius === '0px' && onlinePage.panel.border === '0px' && onlinePage.panel.shadow === 'none' && onlinePage.panel.w === (onlinePage.vw <= 700 ? onlinePage.vw : Math.min(1160, onlinePage.vw)), 'page multijoueur sans cadre flottant (' + JSON.stringify(onlinePage.panel) + ')');
      t.ok(onlinePage.back.w >= 44 && onlinePage.back.h >= 44 && onlinePage.back.radius === '10px' && /Retour/.test(onlinePage.back.text) && /Retour/.test(onlinePage.back.name), 'retour page multijoueur 44px/10px (' + JSON.stringify(onlinePage.back) + ')');
      t.ok(onlinePage.title === 'Jouer en ligne' && onlinePage.head && onlinePage.wrapInert && /online-page-open/.test(onlinePage.htmlClass) && onlinePage.bodyOverflow === 'hidden' && onlinePage.role === 'region' && onlinePage.ariaModal === null, 'page multijoueur dédiée : en-tête, arrière-plan inerte, rôle région (' + JSON.stringify({ title: onlinePage.title, wrapInert: onlinePage.wrapInert, role: onlinePage.role }) + ')');
      const facStyles = await page.evaluate(() => {
        const root = document.getElementById('onlineOverlay');
        const a = root.querySelector('.online-faction-choice.active'), o = root.querySelector('.online-faction-choice:not(.active)');
        if (!a || !o) return null;
        const get = (e) => { const c = getComputedStyle(e); return { bg: c.backgroundColor, border: c.borderTopColor, shadow: c.boxShadow }; };
        return { active: get(a), other: get(o), pressed: a.getAttribute('aria-pressed') };
      });
      t.ok(!!facStyles && facStyles.pressed === 'true' && facStyles.active.bg !== facStyles.other.bg && facStyles.active.border !== facStyles.other.border && facStyles.active.shadow !== 'none' && facStyles.other.shadow === 'none', 'faction choisie en surbrillance (fond, bordure et halo distincts) ' + JSON.stringify(facStyles));
      const onlineTheme = await page.evaluate(() => {
        const gold = document.querySelector('#onlineOverlay .online-btn-gold'), normal = document.querySelector('#onlineOverlay .online-btn:not(.online-btn-gold):not(.online-btn-danger)');
        if (!gold || !normal) return null;
        const g = getComputedStyle(gold), n = getComputedStyle(normal);
        return { goldBg: g.backgroundImage, goldColor: g.color, goldBorder: g.borderTopColor, normalColor: n.color, normalBorder: n.borderTopColor };
      });
      t.ok(!!onlineTheme && /gradient\(/.test(onlineTheme.goldBg) && onlineTheme.goldColor !== onlineTheme.normalColor && onlineTheme.goldBorder !== onlineTheme.normalBorder, 'boutons or en ligne non aplatis par le thème ' + JSON.stringify(onlineTheme));
      const onlineBtns = await page.evaluate(() => [...document.querySelectorAll('#onlineOverlay .online-btn, #onlineOverlay .online-faction-choice')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius }; }));
      t.ok(onlineBtns.length >= 6 && onlineBtns.every(x => x.h >= 44 && x.radius === '10px'), 'actions en ligne normalisées 44px/10px (' + onlineBtns.length + ')');
      await checkFields(page, t, '#onlineCodeInput', 'en ligne', colors);
      const ocheck = await page.evaluate(() => [...document.querySelectorAll('#onlineOverlay .online-check')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), inp = e.querySelector('input[type="checkbox"]'); const ir = inp ? inp.getBoundingClientRect() : null; return { h: Math.round(r.height), name: (e.innerText || '').trim().slice(0, 30), cbW: ir ? Math.round(ir.width) : 0, cbH: ir ? Math.round(ir.height) : 0 }; }));
      t.ok(ocheck.length >= 1 && ocheck.every(x => x.h >= 44 && x.cbW === 20 && x.cbH === 20 && x.name), 'case à cocher en ligne : ligne 44px, case 20px (' + JSON.stringify(ocheck) + ')');
      const onlineFuture = await page.evaluate(() => {
        const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-9999px;top:0';
        host.innerHTML = '<div class="online-unit"><button type="button" class="online-unit-act">Attaquer</button></div><div class="online-block-options"><button type="button" class="online-block-opt">Bloquer</button></div><button type="button" class="online-btn online-btn-sm">Relever</button>';
        document.body.appendChild(host);
        const get = (s) => { const e = host.querySelector(s); const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), minH: c.minHeight, radius: c.borderRadius }; };
        const out = { unitAct: get('.online-unit-act'), blockOpt: get('.online-block-opt'), btnSm: get('.online-btn-sm'), panelRadius: getComputedStyle(document.querySelector('#onlineOverlay .online-panel')).borderRadius };
        host.remove(); return out;
      });
      t.ok(onlineFuture.unitAct.h >= 44 && onlineFuture.unitAct.radius === '10px' && onlineFuture.blockOpt.h >= 44 && onlineFuture.blockOpt.radius === '10px' && onlineFuture.btnSm.h >= 44 && onlineFuture.btnSm.radius === '10px' && onlineFuture.panelRadius === '0px', 'finitions en ligne : actions unité/blocage/défi 44px/10px, page sans rayon (' + JSON.stringify(onlineFuture) + ')');
      const uiApi = await page.evaluate(() => ({ keys: Object.keys(window.TECHNOLOGIE_UI || {}).sort(), ok: ['openSettings', 'rules', 'codexOpen', 'openCardInfo'].every((k) => typeof (window.TECHNOLOGIE_UI || {})[k] === 'function') }));
      t.ok(uiApi.ok, 'API d’interface exposée hors moteur : openSettings, rules, codexOpen, openCardInfo (' + JSON.stringify(uiApi) + ')');
      const onlineSettingsBtn = await page.locator('.online-settings-btn').evaluate(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { w: Math.round(r.width), h: Math.round(r.height), radius: c.borderRadius, text: (e.innerText || '').trim(), aria: e.getAttribute('aria-label') || '' }; });
      t.ok(onlineSettingsBtn.h >= 44 && onlineSettingsBtn.w >= 44 && onlineSettingsBtn.radius === '10px' && /Réglages/.test(onlineSettingsBtn.text) && /réglages/i.test(onlineSettingsBtn.aria), 'bouton Réglages page multijoueur 44px/10px (' + JSON.stringify(onlineSettingsBtn) + ')');
      await page.locator('.online-settings-btn').click();
      await page.locator('#modal .home-secondary-layer .modal').waitFor({ state: 'visible', timeout: 5000 });
      await page.waitForTimeout(200);
      const onlineSettingsOpen = await page.evaluate(() => { const o = document.getElementById('onlineOverlay'), m = document.getElementById('modal'), layer = m.querySelector('.home-secondary-layer .modal'); return { under: o.classList.contains('online-under-settings'), overlayInert: o.hasAttribute('inert'), overlayZ: Number(getComputedStyle(o).zIndex), modalZ: Number(getComputedStyle(m).zIndex), title: layer ? (layer.querySelector('h1') || {}).innerText || '' : '', layer: !!layer }; });
      t.ok(onlineSettingsOpen.under && onlineSettingsOpen.overlayInert && onlineSettingsOpen.overlayZ < onlineSettingsOpen.modalZ && onlineSettingsOpen.layer && onlineSettingsOpen.title === 'Réglages', 'Réglages ouverts au-dessus de la page multijoueur (' + JSON.stringify(onlineSettingsOpen) + ')');
      await page.locator('#modal .home-secondary-layer .modal-close-x').click(); await page.waitForTimeout(350);
      const onlineSettingsClosed = await page.evaluate(() => { const o = document.getElementById('onlineOverlay'); return { under: o.classList.contains('online-under-settings'), overlayInert: o.hasAttribute('inert'), overlayZ: Number(getComputedStyle(o).zIndex), hidden: o.classList.contains('hidden'), layer: !!document.querySelector('#modal .home-secondary-layer'), hash: location.hash }; });
      t.ok(!onlineSettingsClosed.under && !onlineSettingsClosed.overlayInert && onlineSettingsClosed.overlayZ === 2147483600 && !onlineSettingsClosed.hidden && !onlineSettingsClosed.layer && onlineSettingsClosed.hash === '#multijoueur', 'fermeture des Réglages : page multijoueur restaurée (' + JSON.stringify(onlineSettingsClosed) + ')');
      const onlineHelpBtns = await page.evaluate(() => [...document.querySelectorAll('.online-page-actions button')].map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { act: e.dataset.onlineAction || '', h: Math.round(r.height), w: Math.round(r.width), radius: c.borderRadius, label: e.getAttribute('aria-label') || '' }; }));
      t.ok(onlineHelpBtns.length === 4 && onlineHelpBtns.every(x => x.h >= 44 && x.w >= 44 && x.radius === '10px' && x.label), 'en-tête multijoueur : Règles, Cartes, Réglages et Retour 44px/10px (' + JSON.stringify(onlineHelpBtns) + ')');
      await page.locator('.online-help-btn[data-online-action="open-rules"]').click();
      await page.locator('#modal .home-secondary-layer .modal').waitFor({ state: 'visible', timeout: 5000 });
      await page.waitForTimeout(200);
      const rulesOpen = await page.evaluate(() => { const o = document.getElementById('onlineOverlay'), layer = document.querySelector('#modal .home-secondary-layer .modal'); return { under: o.classList.contains('online-under-settings'), inert: o.hasAttribute('inert'), z: Number(getComputedStyle(o).zIndex), title: layer ? (layer.querySelector('h1') || {}).innerText || '' : '' }; });
      await page.locator('#modal .home-secondary-layer .modal-close-x').click(); await page.waitForTimeout(350);
      const rulesClosed = await page.evaluate(() => ({ under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'), layer: !!document.querySelector('#modal .home-secondary-layer'), hidden: document.getElementById('onlineOverlay').classList.contains('hidden') }));
      t.ok(rulesOpen.under && rulesOpen.inert && rulesOpen.z === 9000 && /Règles complètes/.test(rulesOpen.title) && !rulesClosed.under && !rulesClosed.layer && !rulesClosed.hidden, 'Règles ouvertes au-dessus de la page multijoueur puis refermées (' + JSON.stringify({ rulesOpen, rulesClosed }) + ')');
      await page.locator('.online-help-btn[data-online-action="open-codex"]').click();
      await page.locator('#modal .home-secondary-layer .modal').waitFor({ state: 'visible', timeout: 5000 });
      await page.waitForTimeout(250);
      const codexOpenState = await page.evaluate(() => { const o = document.getElementById('onlineOverlay'), layer = document.querySelector('#modal .home-secondary-layer .modal'); return { under: o.classList.contains('online-under-settings'), inert: o.hasAttribute('inert'), title: layer ? (layer.querySelector('h1') || {}).innerText || '' : '' }; });
      await page.locator('#modal .home-secondary-layer .modal-close-x').click(); await page.waitForTimeout(350);
      const codexClosed = await page.evaluate(() => ({ under: document.getElementById('onlineOverlay').classList.contains('online-under-settings'), layer: !!document.querySelector('#modal .home-secondary-layer'), hidden: document.getElementById('onlineOverlay').classList.contains('hidden') }));
      t.ok(codexOpenState.under && codexOpenState.inert && /Collection des cartes/.test(codexOpenState.title) && !codexClosed.under && !codexClosed.layer && !codexClosed.hidden, 'Encyclopédie ouverte au-dessus de la page multijoueur puis refermée (' + JSON.stringify({ codexOpenState, codexClosed }) + ')');
      await page.locator('.online-close-x').click(); await page.waitForTimeout(350);
      const onlineClosed = await page.evaluate(() => ({ hash: location.hash, hidden: document.getElementById('onlineOverlay').classList.contains('hidden'), wrapInert: !!document.querySelector('.wrap')?.hasAttribute('inert'), home: !!document.querySelector('.home-modal .home-menu'), htmlClass: document.documentElement.className }));
      t.ok(onlineClosed.hash === '' && onlineClosed.hidden && !onlineClosed.wrapInert && onlineClosed.home && !/online-page-open/.test(onlineClosed.htmlClass), 'retour page multijoueur : hash effacé, accueil réactivé (' + JSON.stringify(onlineClosed) + ')');

      // Encyclopédie
      await page.locator('.home-menu [data-act="codex"]').click(); await page.waitForTimeout(250);
      const cf = await checkFields(page, t, '#codexSearch', 'encyclopédie', colors);
      const cardActions = await page.evaluate(() => [...document.querySelectorAll('#modal .codex-card-action')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius }; }));
      t.ok(cardActions.length > 0 && cardActions.every(x => x.h >= 44 && /12px/.test(x.radius)), 'actions de carte Encyclopédie ≥ 44px et coins bas 12px (' + cardActions.length + ')');
      const codexTabs = await page.evaluate(() => [...document.querySelectorAll('#modal .codex-faction, #modal .codex-filter')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius, font: c.fontSize }; }));
      t.ok(codexTabs.length >= 10 && codexTabs.every(x => x.h >= 44 && x.radius === '10px' && x.font === '12px'), 'filtres/onglets Encyclopédie 44px/10px/12px (' + codexTabs.length + ')');
      const codexTiles = await page.evaluate(() => [...document.querySelectorAll('#modal .codex-card')].filter(e => e.getClientRects().length).map(e => getComputedStyle(e).borderRadius));
      t.ok(codexTiles.length > 0 && codexTiles.every(r => r === '12px'), 'tuiles Encyclopédie rayon 12px (' + codexTiles.length + ')');
      const codexToolsBtn = await page.evaluate(() => { const e = document.querySelector('#modal .codex-heading > .btn'); if (!e || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return Math.round(r.height); });
      t.ok(codexToolsBtn >= 44, 'bouton Charte depuis l’Encyclopédie ≥ 44px (' + codexToolsBtn + ')');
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
      await page.locator('.qa-catalog-overlay .qa-file > summary').first().click(); await page.waitForTimeout(140);
      const qaSummaries = await page.evaluate(() => [...document.querySelectorAll('.qa-catalog-overlay .qa-file > summary, .qa-catalog-overlay .qa-test > summary')].filter(e => e.getClientRects().length).slice(0, 6).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), cursor: c.cursor }; }));
      t.ok(qaSummaries.length >= 2 && qaSummaries.every(x => x.h >= 44 && x.cursor === 'pointer'), 'listes dépliables Qualité 44px cliquables (' + qaSummaries.length + ')');
      const qaTiles = await page.evaluate(() => [...document.querySelectorAll('.qa-catalog-overlay .qa-file, .qa-catalog-overlay .qa-test')].filter(e => e.getClientRects().length).map(e => getComputedStyle(e).borderRadius));
      t.ok(qaTiles.length >= 2 && qaTiles.every(r => r === '12px'), 'listes Qualité rayon 12px (' + qaTiles.length + ')');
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
      const sliders = await page.evaluate(() => [...document.querySelectorAll('#techAudioVolume,#techMusicVolume')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return { id: e.id, h: Math.round(r.height), name: e.getAttribute('aria-label') || '' }; }));
      t.ok(sliders.length === 2 && sliders.every(x => x.h >= 44 && x.name), 'curseurs audio 44px nommés (' + JSON.stringify(sliders) + ')');
      await closeLayer(page);

      // Sauvegardes : champ fichier nommé et normalisé
      await page.locator('.home-menu [data-act="backup"]').click(); await page.waitForTimeout(250);
      const fileLabel = await page.locator('#backupImportFile').evaluate(el => el.getAttribute('aria-label') || el.closest('label')?.innerText || '');
      t.ok(fileLabel.length > 2, 'champ fichier de sauvegarde nommé');
      const fileIn = await page.locator('#backupImportFile').evaluate(el => { const r = el.getBoundingClientRect(), c = getComputedStyle(el), fb = getComputedStyle(el, '::file-selector-button'); return { h: Math.round(r.height), radius: c.borderRadius, btnRadius: fb.borderRadius }; });
      t.ok(fileIn.h >= 44 && fileIn.radius === '10px' && fileIn.btnRadius === '10px', 'champ fichier sauvegarde 44px/10px (' + JSON.stringify(fileIn) + ')');
      await closeLayer(page);

      // Tutoriel : panneau et indice au-dessus du plateau
      await page.locator('.home-menu [data-act="traininghub"]').click(); await page.waitForTimeout(250);
      const hubTiles = await page.evaluate(() => [...document.querySelectorAll('.training-hub-card')].filter(e => e.getClientRects().length).map(e => getComputedStyle(e).borderRadius));
      t.ok(hubTiles.length === 6 && hubTiles.every(r => r === '12px'), 'tuiles Centre de tutoriels rayon 12px');
      await page.locator('.training-hub-list [data-act="trainingmodule"][data-id="first-steps"]').click();
      await page.locator('#tech37-training').waitFor({ state: 'visible', timeout: 8000 });
      const tutorialZ = await page.locator('#tech37-training').evaluate(el => Number(getComputedStyle(el).zIndex));
      t.ok(tutorialZ === 10000 + 1000, 'panneau tutoriel z=11000 (' + tutorialZ + ')');
      await page.locator('#tech37-training button[data-act$="trainingexit"]').click();
      await page.locator('.training-hub').waitFor({ state: 'visible', timeout: 8000 });
      await closeLayer(page);

      // Charte des couleurs : ancres normalisées
      await page.locator('.home-info-tools [data-act="unitcolors"]').click(); await page.waitForTimeout(250);
      const anchors = await page.evaluate(() => [...document.querySelectorAll('.unit-color-charter .tuc-anchor')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius }; }));
      t.ok(anchors.length === 6 && anchors.every(x => x.h >= 44 && x.radius === '10px'), 'ancres Charte des couleurs 44px/10px (' + anchors.length + ')');
      const tucTiles = await page.evaluate(() => [...document.querySelectorAll('.unit-color-charter .tuc-faction')].filter(e => e.getClientRects().length).map(e => getComputedStyle(e).borderRadius));
      t.ok(tucTiles.length === 6 && tucTiles.every(r => r === '12px'), 'tuiles Charte des couleurs rayon 12px');
      await closeLayer(page);

      // Vague 4 : plateau, main, barre d'action et modales de partie.
      await page.locator('.home-menu [data-act="new"]').click(); await page.waitForTimeout(200);
      await page.locator('.home-secondary-layer [data-act="start"]').click();
      await page.locator('#fieldSection').waitFor({ state: 'visible', timeout: 10000 });
      await page.locator('#handSection .card').first().waitFor({ state: 'visible', timeout: 10000 });
      await page.waitForTimeout(550);

      // Toutes les cibles de jeu visibles (boutons du plateau, de la main, en-tête, navigation).
      const gameTargets = await page.evaluate(() => [...document.querySelectorAll('#game button, .mast button, .quicknav button')].filter(e => {
        const r = e.getBoundingClientRect(), c = getComputedStyle(e);
        return r.width > 0 && r.height > 0 && c.display !== 'none' && c.visibility !== 'hidden' && !e.closest('.hidden,[hidden]') && !e.closest('#modal');
      }).map(e => {
        const r = e.getBoundingClientRect(), a = getComputedStyle(e, '::after');
        const w = Math.max(r.width, parseFloat(a.width) || 0), h = Math.max(r.height, parseFloat(a.height) || 0);
        return { act: e.dataset.act || '', cls: String(e.className).slice(0, 40), name: (e.getAttribute('aria-label') || e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 28), w: Math.round(r.width), h: Math.round(r.height), effW: Math.round(w), effH: Math.round(h) };
      }));
      const smallTargets = gameTargets.filter(x => x.effW < 43.5 || x.effH < 43.5);
      t.ok(gameTargets.length >= 12 && smallTargets.length === 0, 'toutes les cibles de jeu visibles ≥ 44px (' + gameTargets.length + ' contrôles)' + (smallTargets.length ? ' ' + JSON.stringify(smallTargets.slice(0, 4)) : ''));

      const toggles = await page.evaluate(() => ['phaseCollapseToggle'].map(id => {
        const e = document.getElementById(id); if (!e || !e.getClientRects().length) return { id, missing: true };
        const r = e.getBoundingClientRect(), c = getComputedStyle(e), b = getComputedStyle(e, '::before');
        return { id, w: Math.round(r.width), h: Math.round(r.height), radius: c.borderRadius, beforeRadius: b.borderRadius, beforeW: b.width, beforeH: b.height, name: e.getAttribute('aria-label') || '' };
      }));
      t.ok(toggles.every(x => !x.missing && x.w >= 44 && x.h >= 44 && x.radius === '10px' && x.beforeRadius === '10px' && x.name), 'flèche repli tour 44×44 cible et boîte 28px rayon 10px');

      t.ok(await page.locator('#handHintToggle').count() === 0, 'aucune flèche inutile du titre de la main');
      const beltTitles = await page.evaluate(() => [...document.querySelectorAll('.battlefield .belt-title')].map(e => getComputedStyle(e).display));
      t.ok(beltTitles.length >= 2 && beltTitles.every(d => d === 'none'), 'titres de zones d’unités masqués sur le terrain (' + beltTitles.length + ')');

      const sorts = await page.evaluate(() => [...document.querySelectorAll('.hand-controls .btn')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), a = getComputedStyle(e, '::after'); return { h: Math.round(r.height), hit: parseFloat(a.height) || 0, name: (e.innerText || '').trim() }; }));
      t.ok(sorts.length === 4 && sorts.every(x => x.h >= 30 && x.hit >= 44 && x.name), 'tri de main : visuel 34px, cible tactile 44px (' + sorts.length + ')');

      const handInfos = await page.evaluate(() => [...document.querySelectorAll('#handSection .card-info-control')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), name: e.getAttribute('aria-label') || '' }; }));
      t.ok(handInfos.length >= 4 && handInfos.every(x => x.w >= 44 && x.h >= 44 && x.name), 'fiches de carte en main 44×44 nommées (' + handInfos.length + ')');

      const abHit = await page.evaluate(() => {
        let e = [...document.querySelectorAll('#handSection .card-ability-control')].find(x => x.getClientRects().length);
        let temp = null;
        if (!e) {
          const slot = document.createElement('div'); slot.className = 'hand-slot';
          e = document.createElement('button'); e.type = 'button'; e.className = 'card-ability-control'; e.dataset.act = 'abilityinfo'; e.dataset.ability = 'flying';
          e.setAttribute('aria-label', 'Voir la capacité Vol'); e.style.cssText = 'display:block;position:absolute;left:10px;top:10px;width:70px;height:28px';
          slot.appendChild(e); (document.querySelector('#handSection') || document.body).appendChild(slot); temp = slot;
        }
        const a = getComputedStyle(e, '::after'), r = e.getBoundingClientRect();
        const out = { w: parseFloat(a.width) || 0, h: parseFloat(a.height) || 0, pos: a.position, visualH: Math.round(r.height), name: e.getAttribute('aria-label') || '' };
        if (temp) temp.remove();
        return out;
      });
      t.ok(!!abHit && abHit.pos === 'absolute' && abHit.w >= 44 && abHit.h >= 44 && abHit.visualH >= 20 && /^Voir la capacité /.test(abHit.name), 'capacité en main : cible tactile 44px autour du badge (' + JSON.stringify(abHit) + ')');

      // Modale de fiche de carte (croix et bouton 44px, panneau 18px)
      const infoBtn = page.locator('#handSection .card-info-control:visible').first();
      t.ok(await infoBtn.count() === 1, 'bouton fiche de carte présent dans la main');
      await infoBtn.click(); await page.waitForTimeout(250);
      const infoModal = await page.evaluate(() => { const m = document.querySelector('#modal .info-card-modal'); if (!m) return null; const btns = [...m.querySelectorAll('button')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return { h: Math.round(r.height), radius: c.borderRadius, name: e.getAttribute('aria-label') || (e.innerText || '').trim() }; }); return { radius: getComputedStyle(m).borderRadius, btns }; });
      t.ok(!!infoModal && infoModal.radius === '18px' && infoModal.btns.length >= 2 && infoModal.btns.every(x => x.h >= 44 && x.name), 'modale fiche de carte : boutons 44px nommés (' + JSON.stringify(infoModal) + ')');
      await page.locator('#modal .info-card-modal .modal-close-x').click(); await page.waitForTimeout(200);

      // Synthèses repliables de la main : cible 44px et surfaces 10px
      await page.evaluate(() => document.querySelector('#handSection')?.scrollIntoView({ block: 'start' })); await page.waitForTimeout(200);
      const colorSummary = page.locator('#game .card-color-guide > summary').first();
      const colorSt = await colorSummary.evaluate(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e), d = e.parentElement, dc = getComputedStyle(d); return { h: Math.round(r.height), radius: c.borderRadius, cursor: c.cursor, boxRadius: dc.borderRadius }; });
      t.ok(colorSt.h >= 44 && colorSt.radius === '10px' && colorSt.boxRadius === '10px' && colorSt.cursor === 'pointer', 'code couleur des cartes : résumé 44px/10px (' + JSON.stringify(colorSt) + ')');
      await colorSummary.click(); await page.waitForTimeout(150);
      t.ok(await colorSummary.evaluate(e => e.parentElement.open), 'code couleur des cartes dépliable');
      await colorSummary.click(); await page.waitForTimeout(120);

      const energyToggle = page.locator('#ux2bEnergyToggle:visible').first();
      if (await energyToggle.count()) {
        const etH = await energyToggle.evaluate(e => Math.round(e.getBoundingClientRect().height));
        t.ok(etH >= 44, 'bouton Détails de l’énergie ≥ 44px (' + etH + ')');
        if (!(await page.locator('#game .energy-help > summary:visible').count())) { await energyToggle.click(); await page.waitForTimeout(200); }
        const energySt = await page.locator('#game .energy-help > summary:visible').first().evaluate(e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e), d = e.parentElement, dc = getComputedStyle(d); return { h: Math.round(r.height), radius: c.borderRadius, boxRadius: dc.borderRadius, cursor: c.cursor }; });
        t.ok(energySt.h >= 44 && energySt.radius === '10px' && energySt.boxRadius === '10px' && energySt.cursor === 'pointer', 'comprendre l’énergie : résumé 44px/10px (' + JSON.stringify(energySt) + ')');
      }

      // Barre d'action : styles normalisés (panneau 12px, boutons 44px/10px) sur un échantillon réel du DOM.
      const barCss = await page.evaluate(() => {
        const game = document.getElementById('game'); if (!game) return null;
        const bar = document.createElement('div'); bar.className = 'card-action-bar'; bar.style.cssText = 'position:fixed;left:-9999px;top:0;display:flex';
        for (const cls of ['btn gold', 'btn card-action-mini', 'btn']) { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = 'Action'; bar.appendChild(b); }
        game.appendChild(bar);
        const bc = getComputedStyle(bar);
        const btns = [...bar.querySelectorAll('button')].map(e => { const c = getComputedStyle(e); return { minH: c.minHeight, radius: c.borderRadius }; });
        const out = { radius: bc.borderRadius, btns }; bar.remove(); return out;
      });
      t.ok(!!barCss && barCss.radius === '12px' && barCss.btns.length === 3 && barCss.btns.every(x => x.minH === '44px' && x.radius === '10px'), 'barre d’action : panneau 12px et boutons 44px/10px (' + JSON.stringify(barCss) + ')');

      // Modale de fin de tour
      const quick = page.locator('[data-act="quickend"]:visible').first();
      t.ok(await quick.count() === 1 && await quick.isEnabled(), 'action Terminer mon tour disponible');
      await quick.click(); await page.locator('#modal [data-act="confirmquickend"]').waitFor({ state: 'visible', timeout: 5000 });
      const qe = await page.evaluate(() => { const m = document.querySelector('#modal .attack-dialog'); if (!m) return null; const btns = [...m.querySelectorAll('button')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return { h: Math.round(r.height), name: e.getAttribute('aria-label') || (e.innerText || '').trim() }; }); return { btns }; });
      t.ok(!!qe && qe.btns.length >= 3 && qe.btns.every(x => x.h >= 44 && x.name), 'modale de fin de tour : boutons ≥ 44px (' + JSON.stringify(qe) + ')');
      await page.locator('#modal [data-act="cancelquickend"]').click(); await page.waitForTimeout(200);

      // Phase de combat et confirmation d'attaque (même dialecte de modale)
      const combat = page.locator('[data-act="combat"]:visible').first();
      t.ok(await combat.count() === 1 && await combat.isEnabled(), 'action Passer au combat disponible');
      await combat.click(); await page.waitForTimeout(350);
      const atk = page.locator('[data-act="attack"]:visible').first();
      t.ok(await atk.count() === 1 && await atk.isEnabled(), 'action d’attaque disponible en phase de combat');
      if (await atk.count() && await atk.isEnabled()) {
        await atk.click(); await page.locator('#modal [data-act="confirmattack"]').waitFor({ state: 'visible', timeout: 5000 });
        const am = await page.evaluate(() => { const m = document.querySelector('#modal .attack-dialog'); if (!m) return null; const btns = [...m.querySelectorAll('button')].filter(e => e.getClientRects().length).map(e => { const r = e.getBoundingClientRect(); return { h: Math.round(r.height), name: e.getAttribute('aria-label') || (e.innerText || '').trim() }; }); return { btns }; });
        t.ok(!!am && am.btns.length >= 3 && am.btns.every(x => x.h >= 44 && x.name), 'modale de confirmation d’attaque : boutons ≥ 44px (' + JSON.stringify(am) + ')');
        await page.locator('#modal [data-act="cancelattack"]').click(); await page.waitForTimeout(200);
      }

      // Route directe #multijoueur et retour navigateur (chargement neuf de la page)
      await page.goto('about:blank');
      await page.goto(BASE + '#multijoueur', { waitUntil: 'load' });
      await page.locator('#onlineOverlay:not(.hidden)').waitFor({ state: 'visible', timeout: 8000 });
      await page.locator('.home-modal .home-menu').waitFor({ state: 'visible', timeout: 15000 });
      await page.waitForTimeout(250);
      const directPage = await page.evaluate(() => { const o = document.getElementById('onlineOverlay'), r = o.getBoundingClientRect(); return { hash: location.hash, open: !o.classList.contains('hidden'), inert: !!document.querySelector('.wrap')?.hasAttribute('inert'), overlay: Math.round(r.width) === innerWidth && Math.round(r.height) === innerHeight }; });
      t.ok(directPage.hash === '#multijoueur' && directPage.open && directPage.inert && directPage.overlay, 'accès direct #multijoueur : page ouverte plein écran (' + JSON.stringify(directPage) + ')');
      await page.locator('.online-close-x').click(); await page.waitForTimeout(350);
      const directClosed = await page.evaluate(() => ({ hash: location.hash, hidden: document.getElementById('onlineOverlay').classList.contains('hidden'), inert: !!document.querySelector('.wrap')?.hasAttribute('inert'), home: !!document.querySelector('.home-modal .home-menu') }));
      t.ok(directClosed.hash === '' && directClosed.hidden && !directClosed.inert && directClosed.home, 'fermeture accès direct : URL nettoyée et accueil réactivé (' + JSON.stringify(directClosed) + ')');
      await page.locator('[data-online-open]').first().click();
      await page.waitForFunction(() => location.hash === '#multijoueur');
      await page.goBack(); await page.waitForTimeout(350);
      const backState = await page.evaluate(() => ({ hash: location.hash, hidden: document.getElementById('onlineOverlay').classList.contains('hidden'), inert: !!document.querySelector('.wrap')?.hasAttribute('inert'), home: !!document.querySelector('.home-modal .home-menu') }));
      t.ok(backState.hash === '' && backState.hidden && !backState.inert && backState.home, 'retour navigateur depuis #multijoueur : page fermée et accueil réactivé (' + JSON.stringify(backState) + ')');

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
  fs.writeFileSync(path.join(process.env.QA_REPORT_DIR || require('node:os').tmpdir(), 'tests_interface_contract_resultats.json'), JSON.stringify(out, null, 2));
  console.log(`CONTRAT INTERFACE — ${out.passed}/${out.total} profils OK, ${out.checks} vérifications, échecs=${out.failed}`);
  if (failed) process.exit(1);
})();
