'use strict';

const {test, expect} = require('@playwright/test');
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8765/';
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
    test.use({viewport:{width,height}, isMobile:mobile, hasTouch:mobile, deviceScaleFactor:1});
    test('essential navigation has no horizontal page overflow', async ({page}) => {
      const errors = [];
      const layout = [];
      page.on('pageerror', e => errors.push(e.message));
      const act = (loc, options = {}) => mobile ? loc.tap({timeout:8000,...options}) : loc.click({timeout:8000,...options});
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
        await act(page.locator('[data-key="text"][data-value="xlarge"]'));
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
        await act(page.locator('[data-act="combat"]'));
        await screen('combat');
        await act(page.locator('[data-act="backattack"]'));
        await expect(page.locator('[data-act="combat"]')).toBeVisible();
        await act(page.locator('header [data-act="home"]'));
        await act(page.locator('.home-modal [data-act="resume"]'));
        await expect(page.locator('#fieldSection')).toBeVisible();
        await screen('resumed-board');
        expect(errors).toEqual([]);
      } finally {
        console.log('VIEWPORT ' + JSON.stringify({name,layout,errors}));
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
