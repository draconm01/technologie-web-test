// Recette ciblée tutoriel interactif 2 « Attaquer » (bureau + mobile, clair + sombre).
// Vérifie le guidage de chaque étape, la visibilité de la cible et le clic réel jusqu'à la fin.
const path = require('path');
const os = require('os');
const fs = require('node:fs');
const { firefox }=require(process.env.PLAYWRIGHT_CORE_PATH||"playwright-core");
const BASE = process.env.QA_BASE_URL || 'http://127.0.0.1:8006/index.html';
const OUT = process.env.SHOT_DIR || path.join(os.tmpdir(), 'technologie-tuto2');
fs.mkdirSync(OUT, { recursive: true });
const assert = require('node:assert/strict');

const CASES = [
  { name: 'desktop', viewport: { width: 1366, height: 768 }, opts: {}, scheme: 'light' },
  { name: 'desktopDark', viewport: { width: 1366, height: 768 }, opts: {}, scheme: 'dark' },
  { name: 'mobile390', viewport: { width: 390, height: 844 }, opts: { isMobile:false, hasTouch: true, deviceScaleFactor: 1 }, scheme: 'light' },
  { name: 'mobile390Dark', viewport: { width: 390, height: 844 }, opts: { isMobile:false, hasTouch: true, deviceScaleFactor: 1 }, scheme: 'dark' },
  { name: 'mobile360', viewport: { width: 360, height: 640 }, opts: { isMobile:false, hasTouch: true, deviceScaleFactor: 1 }, scheme: 'light' },
];

async function snapshot(page, name, step) {
  return page.evaluate(({ name, step }) => {
    const rect = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), right: Math.round(r.right), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
    const overlap = (a, b) => a && b ? Math.max(0, Math.min(a.right, b.right) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y)) : 0;
    const panel = document.getElementById('tech37-training');
    const focus = document.querySelector('.tech37c-focus,.tech37c-focus-card');
    const cue = document.getElementById('tech37-attack-cue');
    const pr = rect(panel), fr = rect(focus), cr = rect(cue);
    const center = fr ? document.elementFromPoint((fr.x + fr.right) / 2, (fr.y + fr.bottom) / 2) : null;
    const after = focus ? getComputedStyle(focus, '::after') : null;
    const ring = focus?.querySelector('.tech37-attack-focus-ring');
    let afterBox = null;
    if (focus && after && after.content.includes('Touchez ici')) {
      const t=focus.getBoundingClientRect(),tc=getComputedStyle(focus),px=x=>parseFloat(x)||0;
      const w=px(after.width)+(after.boxSizing==='border-box'?0:px(after.paddingLeft)+px(after.paddingRight)+px(after.borderLeftWidth)+px(after.borderRightWidth));
      const h=px(after.height)+(after.boxSizing==='border-box'?0:px(after.paddingTop)+px(after.paddingBottom)+px(after.borderTopWidth)+px(after.borderBottomWidth));
      let x=after.left!=='auto'?t.left+px(tc.borderLeftWidth)+px(after.left):t.right-px(tc.borderRightWidth)-px(after.right)-w;
      let y=t.top+px(tc.borderTopWidth)+px(after.top);
      if(after.transform!=='none'){const m=new DOMMatrix(after.transform);x+=m.m41;y+=m.m42;}
      afterBox={x,y,right:x+w,bottom:y+h,w,h};
    }
    return {
      name, step,
      trainingStep: document.body.dataset.trainingStep,
      panel: pr, focus: fr, focusClass: focus?.className || null,
      overlapPanel: overlap(pr, fr),
      centerInFocus: !!(center && focus && (center === focus || focus.contains(center))),
      centerTag: center ? center.tagName + '.' + String(center.className).slice(0, 40) : null,
      outline: focus ? getComputedStyle(focus).outline : null, outlineWidth: focus ? getComputedStyle(focus).outlineWidth : null, outlineStyle: focus ? getComputedStyle(focus).outlineStyle : null,
      ring: ring ? getComputedStyle(ring).border : null, ringSides: ring ? ["Top","Right","Bottom","Left"].map(side=>[getComputedStyle(ring)["border"+side+"Width"],getComputedStyle(ring)["border"+side+"Style"]]) : null,
      ringRect: rect(ring),
      cue: cr, cueText: cue?.textContent || null, cueInsideViewport: cr ? cr.x >= 0 && cr.y >= 0 && cr.right <= innerWidth && cr.bottom <= innerHeight : null,
      cueOverlapPanel: overlap(pr, cr), cueOverlapFocus: overlap(cr, fr),
      afterContent: after?.content || null, afterTop: after?.top || null, afterRight: after?.right || null,
      afterBox, afterOverlapPanel: overlap(pr,afterBox), innerW: innerWidth, innerH: innerHeight
    };
  }, { name, step });
}

(async () => {
  const browser = await firefox.launch({headless:true});
  const results = [];
  for (const c of CASES) {
    const ctx = await browser.newContext({ viewport: c.viewport, colorScheme: c.scheme, ...c.opts });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) errors.push(m.text()); });
    await page.route('**/*',r=>new URL(r.request().url()).origin===new URL(BASE).origin?r.continue():r.abort());await page.goto(BASE, { waitUntil: 'load' });
    await page.locator('.home-modal .home-menu').waitFor({ state: 'visible', timeout: 20000 });
    await page.locator('[data-act="traininghub"]').click();
    await page.locator('.training-hub-list [data-act="trainingmodule"][data-id="attack"]').click();
    await page.waitForFunction(() => document.body.dataset.trainingStep === 'attack-0' && document.getElementById('tech37-training'), null, { timeout: 8000 });
    await page.waitForTimeout(450);

    const check = async (expected, tag) => {
      await page.waitForTimeout(450);
      const s = await snapshot(page, c.name, tag);
      results.push(s);
      assert.equal(s.trainingStep, expected, c.name + ' ' + tag + ' étape');
      assert.ok(s.panel && s.focus, c.name + ' ' + tag + ' panneau/cible présents');
      assert.equal(s.overlapPanel, 0, c.name + ' ' + tag + ' cible masquée par le panneau');
      assert.ok(s.centerInFocus, c.name + ' ' + tag + ' centre cliquable (' + s.centerTag + ')');
      assert.ok(s.focus.y >= 0 && s.focus.bottom <= s.innerH, c.name + ' ' + tag + ' cible dans la fenêtre');
      if (tag === 'attack-1') {
        assert.match(s.focusClass, /tech37c-focus-card/, c.name + ' carte attaquante avec anneau dédié');
        assert.ok(s.ring && s.ringSides?.every(([width, style])=>width==="3px"&&style==="solid"), c.name + ' anneau visible');
        assert.ok(s.cue && s.cueText === 'Touchez ici ↓', c.name + ' bulle flottante');
        assert.ok(s.cueInsideViewport && s.cueOverlapPanel === 0 && s.cueOverlapFocus === 0 && s.cue.bottom <= s.focus.y-3, c.name + ' bulle au-dessus de la carte, hors panneau');
      } else {
        assert.match(s.focusClass, /tech37c-focus/, c.name + ' ' + tag + ' focus générique');
        assert.ok(s.outlineWidth==="3px"&&s.outlineStyle==="solid", c.name + ' ' + tag + ' contour visible');
        assert.equal(s.afterContent, '"Touchez ici ↓"', c.name + ' ' + tag + ' bulle pseudo');
        assert.ok(s.afterBox && s.afterBox.w > 0 && s.afterBox.h > 0, c.name + ' ' + tag + ' géométrie de la bulle');
        assert.ok(s.afterBox.bottom <= s.focus.y-3 && s.afterBox.x >= 0 && s.afterBox.y >= 0 && s.afterBox.right <= s.innerW && s.afterOverlapPanel === 0, c.name + ' ' + tag + ' bulle au-dessus du cadre, dans la fenêtre et hors panneau');
      }
      await page.screenshot({ path: path.join(OUT, 'test_tuto2_' + c.name + '_' + tag + '.png') });
    };
    const clickCenter = async (selector) => {
      const box = await page.locator(selector).first().boundingBox();
      assert.ok(box, c.name + ' boîte ' + selector);
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    };

    await check('attack-0', 'attack-0');
    await clickCenter('[data-act="combat"]');
    await page.waitForFunction(() => document.body.dataset.trainingStep === 'attack-1', null, { timeout: 8000 });
    await check('attack-1', 'attack-1');
    await clickCenter('[data-act="unit"][data-team="p"]');
    await page.waitForFunction(() => document.body.dataset.trainingStep === 'attack-2', null, { timeout: 8000 });
    await check('attack-2', 'attack-2');
    await clickCenter('[data-act="attack"]');
    await page.waitForFunction(() => document.body.dataset.trainingStep === 'attack-3', null, { timeout: 8000 });
    await check('attack-3', 'attack-3');
    await clickCenter('#modal [data-act="confirmattack"]');
    await page.waitForFunction(() => document.body.dataset.trainingStep === 'attack-4', null, { timeout: 8000 });
    await check('attack-4', 'attack-4');
    await clickCenter('[data-act="resolveReact"]');
    await page.waitForFunction(() => document.body.dataset.trainingStep === 'attack-done', null, { timeout: 8000 });
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(OUT, 'test_tuto2_' + c.name + '_attack-done.png') });
    const done = await page.evaluate(() => ({
      step: document.body.dataset.trainingStep,
      text: document.getElementById('tech37-training')?.innerText || '',
      hp: document.querySelector('.base-summary')?.innerText || ''
    }));
    assert.equal(done.step, 'attack-done', c.name + ' terminé');
    assert.match(done.text, /Bravo ! Vous avez déclaré un attaquant, confirmé l’assaut et infligé 2 dégâts à la base adverse\./, c.name + ' bilan');
    const finishBox = await page.locator('[data-act="attacktrainingfinish"]').boundingBox();
    assert.ok(finishBox, c.name + ' bouton Terminer');
    await page.mouse.click(finishBox.x + finishBox.width / 2, finishBox.y + finishBox.height / 2);
    await page.locator('.training-hub').waitFor({ state: 'visible', timeout: 8000 });
    const hub = await page.evaluate(() => {
      const card = [...document.querySelectorAll('.training-hub-card')].find((el) => /Attaquer/.test(el.innerText || ''));
      return { text: card?.innerText || '', status: card?.querySelector('.training-hub-status')?.dataset.status || null };
    });
    assert.equal(hub.status, 'completed', c.name + ' progression enregistrée dans le hub');
    assert.match(hub.text, /✓ Terminé/, c.name + ' statut Terminé');
    assert.match(hub.text, /Rejouer/, c.name + ' bouton Rejouer');
    assert.deepEqual(errors, [], c.name + ' erreurs console');
    console.log('TUTO 2 OK', c.name, '5/5 étapes, clics réels, bulle et anneau visibles, progression Terminé');
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(__dirname, 'tuto2_resultats.json'), JSON.stringify({ date: new Date().toISOString(), base: BASE, cases: CASES.length, steps: results.length, results }, null, 2));
  console.log('TUTO 2 E2E OK —', results.length, 'étapes vérifiées sur', CASES.length, 'profils');
})().catch((e) => { console.error('TUTO 2 E2E FAIL', e); process.exit(1); });
