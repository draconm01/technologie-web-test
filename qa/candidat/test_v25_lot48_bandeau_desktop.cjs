'use strict';
// V25 lot 48 - bandeau des bases hors immersion en paysage large (desktop >= 1100 px) uniquement.
// Les modifications du lot 48 sur le bouton d'information, la lisibilite portrait et les cibles de capacites
// ont ete annulees : ce test verifie le bandeau desktop et la non-regression du comportement V25 lot 47 R2
// (bouton i et controles de capacite transformes avec la carte, pas de plancher d'echelle portrait).
// Firefox uniquement, sans Worker.
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), assert = require('node:assert/strict'), crypto = require('node:crypto');
const { firefox } = require(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const root = path.resolve(__dirname, '../..');
const localHtml = fs.readFileSync(path.join(root, 'index.html'));
if (process.env.QA_EXPECTED_SHA256) assert.equal(crypto.createHash('sha256').update(localHtml).digest('hex'), process.env.QA_EXPECTED_SHA256.toLowerCase(), 'candidate SHA-256');
const TYPES = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const profiles = [
  { id: 'portrait-320x568', w: 320, h: 568, theme: 'dark', touch: true, headerRange: [150, 235], maxScale: 0.31 },
  { id: 'portrait-360x640', w: 360, h: 640, theme: 'light', touch: true, headerRange: [150, 235], maxScale: 0.40 },
  { id: 'portrait-390x844', w: 390, h: 844, theme: 'dark', touch: true, headerRange: [150, 235], maxScale: 0.60 },
  { id: 'landscape-800x360', w: 800, h: 360, theme: 'light', touch: true, headerMax: 160, maxScale: 0.40 },
  { id: 'landscape-914x411', w: 914, h: 411, theme: 'dark', touch: true, headerMax: 160, maxScale: 0.45 },
  { id: 'desktop-1366x768', w: 1366, h: 768, theme: 'dark', touch: false, headerRange: [100, 148], desktop: true, maxScale: 0.85 },
];
const results = [];
async function startServer() {
  const srv = http.createServer((req, res) => {
    try {
      let uri = new URL(req.url, 'http://127.0.0.1').pathname; if (uri === '/') uri = '/index.html';
      if (uri !== '/index.html' && !uri.startsWith('/assets/')) return res.writeHead(404).end();
      const f = path.resolve(root, '.' + decodeURIComponent(uri));
      if (!f.startsWith(root + path.sep)) return res.writeHead(403).end();
      const st = fs.statSync(f); if (!st.isFile()) return res.writeHead(404).end();
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Content-Length': st.size });
      if (uri === '/index.html') return res.end(localHtml);
      fs.createReadStream(f).pipe(res);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise((ok, no) => { srv.once('error', no); srv.listen(0, '127.0.0.1', ok); });
  return { srv, base: 'http://127.0.0.1:' + srv.address().port + '/index.html' };
}
const inside = (r, box, tol = 2) => !!r && r.left >= box.left - tol && r.right <= box.right + tol && r.top >= box.top - tol && r.bottom <= box.bottom + tol;
(async () => {
  const own = process.env.QA_BASE_URL ? null : await startServer();
  const BASE = process.env.QA_BASE_URL || own.base;
  assert(new URL(BASE).hostname === '127.0.0.1', 'loopback required');
  const browser = await firefox.launch({ headless: true });
  try {
    for (const prof of profiles) {
      const row = { profile: prof.id, errors: [] };
      const ctx = await browser.newContext({ viewport: { width: prof.w, height: prof.h }, deviceScaleFactor: 1, isMobile: false, hasTouch: prof.touch, colorScheme: prof.theme });
      const page = await ctx.newPage();
      page.on('pageerror', e => row.errors.push(String(e.message)));
      try {
        await page.goto(BASE, { waitUntil: 'load' });
        await page.locator('.home-menu [data-act="new"], .home-modal [data-act="new"]').first().click();
        await page.locator('.secondary-page-modal [data-act="faction"]').first().click();
        await page.locator('.secondary-page-modal [data-act="start"]').click();
        await page.locator('#fieldSection').waitFor({ state: 'visible' });
        await page.waitForTimeout(350);
        // 1) Bandeau des bases hors immersion
        row.normal = await page.evaluate(() => {
          const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, w: r.width, h: r.height }; };
          const header = document.querySelector('#basesSection');
          return {
            header: R(header), stations: [...document.querySelectorAll('#basesSection > .base-station')].map(b => ({ box: R(b), art: R(b.querySelector('.base-art')), info: R(b.querySelector('.base-info')), counts: R(b.querySelector('.base-card-counts')) })),
            field: R(document.getElementById('fieldSection')), hand: R(document.getElementById('handSection')), innerH: innerHeight, innerW: innerWidth, scrollW: document.documentElement.scrollWidth,
          };
        });
        const hdrH = row.normal.header ? row.normal.header.h : 0;
        assert.equal(row.normal.stations.length, 2, 'deux bases visibles');
        assert(row.normal.scrollW <= row.normal.innerW + 1, 'pas de debordement horizontal');
        for (const st of row.normal.stations) { assert(st.art && st.art.w >= 60 && st.art.h >= 40, 'illustration de base visible'); assert(inside(st.info, st.box, 1) && inside(st.counts, st.box, 1), 'informations de base dans le cadre'); }
        if (prof.desktop) {
          assert(hdrH >= prof.headerRange[0] && hdrH <= prof.headerRange[1], 'bandeau desktop plafonne : ' + Math.round(hdrH) + ' px');
          for (const st of row.normal.stations) assert(st.art.h <= 130 && st.art.w <= 170, 'illustration desktop plafonnee : ' + JSON.stringify({ w: Math.round(st.art.w), h: Math.round(st.art.h) }));
          assert(row.normal.field.top < prof.h && row.normal.hand.top <= 700, 'terrain et haut de main visibles en desktop (main y=' + Math.round(row.normal.hand.top) + ')');
        } else if (prof.headerRange) {
          assert(hdrH >= prof.headerRange[0] && hdrH <= prof.headerRange[1], 'bandeau portrait inchange : ' + Math.round(hdrH) + ' px');
        } else {
          assert(hdrH <= prof.headerMax, 'bandeau paysage mobile inchange : ' + Math.round(hdrH) + ' px');
        }
        // 2) Immersion : comportement V25 lot 47 R2 restaure (pas de plancher portrait, controles transformes avec la carte)
        await page.locator('#ux1Toggle').click();
        await page.waitForFunction(() => document.body.classList.contains('ux1-scale-cards'));
        await page.waitForTimeout(450);
        row.immersion = await page.evaluate(() => {
          const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, w: r.width, h: r.height }; };
          const game = document.getElementById('game'); const slot = document.querySelector('#handSection .hand-slot'); const info = slot && slot.querySelector(':scope > .card-info-control');
          const abil = slot && slot.querySelector(':scope > .card-ability-control');
          const scale = parseFloat(slot && slot.style.getPropertyValue('--ux1-card-scale')) || 1;
          return {
            body: document.body.className, game: R(game), field: R(document.getElementById('fieldSection')), hand: R(document.getElementById('handSection')), phase: R(document.getElementById('phaseSection')),
            slot: R(slot), info: R(info), scale: +scale.toFixed(3), infoTransform: info ? getComputedStyle(info).transform : null, infoPointer: info ? getComputedStyle(info).pointerEvents : null,
            abilityTransform: abil ? getComputedStyle(abil).transform : null, scrollW: document.documentElement.scrollWidth, innerW: innerWidth, scrollH: document.documentElement.scrollHeight, innerH: innerHeight,
          };
        });
        const im = row.immersion;
        assert(/ux1-immersive/.test(im.body) && /ux1-scale-cards/.test(im.body), 'immersion active');
        for (const k of ['field', 'hand', 'phase']) assert(inside(im[k], im.game, 3), k + ' dans #game');
        assert(im.scrollW <= im.innerW + 1 && im.scrollH <= im.innerH + 2, 'immersion sans debordement');
        assert(im.scale <= prof.maxScale, 'pas de plancher d\'echelle portrait (echelle ' + im.scale + ' <= ' + prof.maxScale + ')');
        assert(im.info && Math.abs(im.info.w - 44 * im.scale) <= 2.5 && Math.abs(im.info.h - 44 * im.scale) <= 2.5, 'bouton information proportionnel au lot 47 R2 (' + JSON.stringify(im.info) + ', echelle ' + im.scale + ')');
        assert(im.infoPointer === 'none' && im.infoTransform && im.infoTransform !== 'none', 'bouton information transforme avec la carte comme au lot 47 R2');
        if (im.abilityTransform !== null) assert(im.abilityTransform !== 'none', 'controle de capacite transforme avec la carte comme au lot 47 R2');
        await page.locator('#handSection .hand-slot .card-info-control').first().click();
        await page.locator('#modal .info-card-modal').waitFor({ state: 'visible', timeout: 5000 });
        const heading = (await page.locator('#modal .info-card-modal h1').innerText()).trim();
        assert(heading.length >= 2, 'fiche ouverte par le bouton information d\'origine');
        await page.keyboard.press('Escape'); await page.waitForTimeout(300);
        await page.locator('#ux1Toggle').click();
        await page.waitForFunction(() => !document.body.classList.contains('ux1-immersive'));
        assert.deepEqual(row.errors, [], 'aucune erreur JavaScript');
        row.result = 'PASS';
      } catch (e) { row.result = 'FAIL'; row.error = String(e && e.message || e).slice(0, 500); row.pageErrors = row.errors; }
      finally { await ctx.close(); }
      results.push(row);
      console.log(prof.id, row.result, row.error || '');
    }
  } finally { await browser.close(); if (own) own.srv.close(); }
  const stats = { PASS: results.filter(r => r.result === 'PASS').length, FAIL: results.filter(r => r.result === 'FAIL').length };
  const report = { browser: 'firefox', candidateSha256: crypto.createHash('sha256').update(localHtml).digest('hex'), stats, rows: results };
  if (process.env.QA_REPORT_DIR) fs.writeFileSync(path.join(process.env.QA_REPORT_DIR, 'v25-lot48-bandeau-results.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(stats));
  if (stats.FAIL) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });
