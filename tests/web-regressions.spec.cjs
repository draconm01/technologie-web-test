'use strict';

const {test, expect} = require('@playwright/test');
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8765/';
const saveKey = 'technologie_v05_state';
const storedGame = page => page.evaluate(key => JSON.parse(localStorage.getItem(key))?.game, saveKey);

test('the web home presents the expected nine navigation actions', async ({page}) => {
  await page.goto(base);
  const menu = page.locator('.home-menu');
  await expect(menu.locator('button')).toHaveCount(9);
  for (const act of ['new', 'guide', 'codex', 'builder', 'backup', 'discovery', 'traininghub', 'rules', 'settings']) {
    await expect(menu.locator(`[data-act="${act}"]`)).toBeVisible();
  }
});

test('theme and readable text size remain selected after reload', async ({page}) => {
  await page.goto(base);
  const settings = page.locator('.home-menu [data-act="settings"]');
  const light = page.locator('[data-key="theme"][data-value="light"]');
  const large = page.locator('[data-key="text"][data-value="xlarge"]');
  await settings.click();
  await light.click();
  await large.click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme-effective', 'light');
  await expect(page.locator('body')).toHaveClass(/\bui-text-xlarge\b/);
  await settings.click();
  await expect(light).toHaveAttribute('aria-pressed', 'true');
  await expect(large).toHaveAttribute('aria-pressed', 'true');
});

async function openShieldFixture(page, gold) {
  await page.goto(base);
  await page.locator('.home-menu [data-act="new"]').click();
  await page.locator('[data-act="start"]').click();
  await expect(page.locator('#fieldSection')).toBeVisible();
  // Set up a fresh, synthetic reaction save. The game retains control of all subsequent actions.
  await page.evaluate(({key, gold}) => {
    const save = JSON.parse(localStorage.getItem(key));
    const game = save.game;
    const uid = game.uid + 1;
    Object.assign(game, {uid, phase: 'reaction', reaction: {after: 'ai_combat', attackers: [uid], blocks: {}}, pendingAttack: [uid], stack: []});
    Object.assign(game.p, {hand: ['t8'], gold, shield: 0, mods: []});
    Object.assign(game.a, {gold: 0, mods: [], units: [{uid, id: 'n2', atk: 4, hp: 3, dmg: 0, exhaust: false, entered: 0, bonus: 0}]});
    localStorage.setItem(key, JSON.stringify(save));
  }, {key: saveKey, gold});
  await page.reload();
  await page.locator('.home-modal [data-act="resume"]').click();
  await expect(page.locator('.reaction-panel')).toBeVisible();
}

test('an affordable phase shield spends energy once and grants protection on resolution', async ({page}) => {
  await openShieldFixture(page, 1);
  const before = await storedGame(page);
  await page.locator('#handSection [data-act="hand"][data-i="0"]').click();
  await page.locator('[data-act="playselected"]').click();
  const staged = await storedGame(page);
  expect(staged.p.gold).toBe(0);
  expect(staged.p.hand).toEqual([]);
  expect(staged.p.shield).toBe(before.p.shield);
  expect(staged.stack).toMatchObject([{owner: 'p', id: 't8'}]);
  await page.locator('[data-act="resolveReact"]').click();
  const resolved = await storedGame(page);
  expect(resolved.phase).not.toBe('reaction');
  expect(resolved.stack).toEqual([]);
  expect(resolved.p.hp).toBe(before.p.hp - 1);
  expect(resolved.p.shield).toBe(0);
});

test('a phase shield with no energy cannot be selected in the hand or reaction panel', async ({page}) => {
  await openShieldFixture(page, 0);
  const before = await storedGame(page);
  const hand = page.locator('#handSection [data-act="hand"][data-i="0"]');
  const option = page.locator('.reaction-panel [data-act="hand"][data-i="0"]');
  await expect(hand).toBeDisabled();
  await expect(option).toBeDisabled();
  await expect(page.locator('[data-act="playselected"]')).toHaveCount(0);
  expect(await storedGame(page)).toEqual(before);
  await page.locator('[data-act="resolveReact"]').click();
  const resolved = await storedGame(page);
  expect(resolved.p.hand).toContain('t8');
  expect(resolved.p.hp).toBe(before.p.hp - 4);
  expect(resolved.p.shield).toBe(0);
});
