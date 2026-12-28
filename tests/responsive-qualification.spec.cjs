'use strict';

const {test, expect} = require('@playwright/test');
const {readGame, storedGame, installSyntheticFixture, startFixtureGame, waitForSavedGame, waitSettingsSaved} = require('./web45-helpers.cjs');
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8765/';
// Narrow desktop Firefox checks viewport geometry without mobile context or touch emulation.
const viewportOnly = process.env.QA_VIEWPORT_ONLY === '1';
const screens = [
  {name:'phone compact 320x720', width:320, height:720, mobile:true},
  {name:'phone portrait 360x800', width:360, height:800, mobile:true},
  {name:'phone portrait 412x839', width:412, height:839, mobile:true},
  {name:'phone landscape 844x390', width:844, height:390, mobile:true},
  {name:'laptop 1280x800', width:1280, height:800, mobile:false},
  {name:'desktop 1920x1080', width:1920, height:1080, mobile:false}
];

for (const {name, width, height, mobile} of screens) {
  test.describe(name, () => {
    const touch = mobile && !viewportOnly;
    test.use({viewport:{width,height}, isMobile:touch, hasTouch:touch, deviceScaleFactor:1});
    test('essential navigation has no horizontal page overflow', async ({page}) => {
      const errors = [];
      const layout = [];
      page.on('pageerror', e => errors.push(e.message));
      const act = (loc, options = {}) => touch ? loc.tap({timeout:8000,...options}) : loc.click({timeout:8000,...options});
      async function screen(label) {
        const dims = await page.evaluate(() => ({
          content: document.documentElement.scrollWidth,
          viewport: document.documentElement.clientWidth
        }));
        layout.push({label,...dims});
        expect.soft(dims.content, `${label}: no page-level horizontal overflow`).toBeLessThanOrEqual(dims.viewport + 1);
      }
      try {
        await page.goto(base);
        await expect(page.locator('.home-title')).toHaveText('TECHNOLOGIE');
        await screen('home');
        await act(page.locator('.home-menu [data-act="settings"]'));
        await expect(page.getByRole('heading', {name:'Réglages',exact:true})).toBeVisible();
        await act(page.locator('[data-key="theme"][data-value="light"]'));
        await waitSettingsSaved(page);
        await act(page.locator('[data-key="text"][data-value="xlarge"]'));
        await waitSettingsSaved(page);
        await expect(page.locator('html')).toHaveAttribute('data-theme-effective','light');
        await screen('settings-large-text');
        await page.goto(base);
        await act(page.locator('.home-menu [data-act="new"]'));
        await act(page.locator('[data-act="faction"][data-id="nexus"]'));
        await screen('faction-setup');
        const start = page.locator('[data-act="start"]');
        if (mobile) await act(start);
        else { await start.focus(); await start.press('Enter'); }
        await expect(page.locator('#fieldSection')).toBeVisible();
        await expect(page.locator('#handSection [data-act="hand"]').first()).toBeVisible();
        await screen('board');
        await waitForSavedGame(page, g => g.phase === 'main1');
        await act(page.locator('[data-act="combat"]'));
        await waitForSavedGame(page, g => g.phase === 'select_attack');
        await screen('combat');
        await act(page.locator('[data-act="backattack"]'));
        await expect(page.locator('[data-act="combat"]')).toBeVisible();
        await waitForSavedGame(page, g => g.phase === 'main1');
        await act(page.locator('header [data-act="home"]'));
        await expect(page.locator('.home-modal [data-act="resume"]')).toBeVisible();
        await act(page.locator('.home-modal [data-act="resume"]'));
        await expect(page.locator('#fieldSection')).toBeVisible();
        await screen('resumed-board');
        expect(errors).toEqual([]);
      } finally {
        console.log('VIEWPORT ' + JSON.stringify({name,touch,layout,errors}));
      }
    });
  });
}

async function keyboardActivate(page, selector) {
  const button = page.locator(selector);
  await expect(button).toBeVisible({timeout: 8000});
  for (let i = 0; i < 80; i++) {
    if (await button.evaluate(el => el === document.activeElement)) {
      await page.keyboard.press('Enter');
      return;
    }
    await page.keyboard.press('Tab');
  }
  throw Error('Could not reach an essential control using Tab: ' + selector);
}

test('desktop keyboard completes the essential journey without pointer or forced focus', async ({page}) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base);
  await keyboardActivate(page, '.home-menu [data-act="new"]');
  await keyboardActivate(page, '[data-act="faction"][data-id="nexus"]');
  await keyboardActivate(page, '[data-act="start"]');
  await expect(page.locator('#fieldSection')).toBeVisible();
  await keyboardActivate(page, '[data-act="combat"]');
  await keyboardActivate(page, '[data-act="backattack"]');
  await keyboardActivate(page, 'header [data-act="home"]');
  await keyboardActivate(page, '.home-modal [data-act="resume"]');
  await expect(page.locator('[data-act="combat"]')).toBeVisible();
  expect(errors).toEqual([]);
});

const denseProfiles = [
  {label:'compact 320x720 and resized landscape', viewport:{width:320,height:720}, rotate:{width:844,height:390}},
  {label:'laptop 1280x800', viewport:{width:1280,height:800}},
];
for (const {label, viewport, rotate} of denseProfiles) {
  test.describe('viewport-only dense layout ' + label, () => {
    test.use({viewport, isMobile:false, hasTouch:false, deviceScaleFactor:1});
    test('a dense reaction stays usable and preserves its stack', async ({page}) => {
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(base);
      await page.locator('.home-menu [data-act="settings"]').click({timeout:8000});
      await page.locator('[data-key="text"][data-value="xlarge"]').click({timeout:8000});
      await waitSettingsSaved(page);
      await startFixtureGame(page, base);
      await expect(page.locator('body')).toHaveClass(/\bui-text-xlarge\b/);
      await installSyntheticFixture(page, ({key}) => {
        const save = JSON.parse(localStorage.getItem(key));
        const game = save.game;
        const make = i => ({uid:game.uid+i+1, id:'n2', atk:2, hp:3, dmg:0, exhaust:false, entered:0, bonus:0});
        game.p.units = Array.from({length:8}, (_, i) => make(i));
        game.a.units = Array.from({length:8}, (_, i) => make(i+8));
        game.p.hand = ['t1','t2','t3','t4','t5','t6','t7','t8','n2','n2'];
        const stack = game.p.units.slice(0,3).map((u,i) => ({
          kind:'tech', sid:i+1, owner:'p', id:'t4', target:{team:'p',uid:u.uid}, countered:false,
        }));
        Object.assign(game,{uid:game.uid+16,seq:stack.length,phase:'reaction',
          reaction:{after:'player_main',phase:'main1'},stack});
        localStorage.setItem(key,JSON.stringify(save));
      });
      const read = () => storedGame(page);
      const state = await read();
      expect(state.p.hand).toHaveLength(10);
      expect(state.p.units).toHaveLength(8);
      expect(state.a.units).toHaveLength(8);
      expect(state.stack).toHaveLength(3);
      for (const screen of rotate ? [viewport,rotate,viewport] : [viewport]) {
        await page.setViewportSize(screen);
        await expect(page.locator('.reaction-panel')).toBeVisible();
        await expect(page.locator('[data-act="resolveReact"]')).toBeEnabled();
        const dims = await page.evaluate(() => [document.documentElement.scrollWidth,document.documentElement.clientWidth]);
        expect(dims[0]).toBeLessThanOrEqual(dims[1]+1);
        expect((await read()).stack).toEqual(state.stack);
        console.log('DENSE ' + JSON.stringify({label,screen,dims}));
      }
      await page.locator('[data-act="resolveReact"]').click({timeout:8000});
      const after = await waitForSavedGame(page, game => game.phase === 'main1');
      expect(after.phase).toBe('main1');
      expect(after.stack).toEqual([]);
      expect(after.p.units.slice(0,3).map(u=>u.bonus)).toEqual([3,3,3]);
      expect(after.p.hand).toEqual(state.p.hand);
      expect(errors).toEqual([]);
    });
  });
}
