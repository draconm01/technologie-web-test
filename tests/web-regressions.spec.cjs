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

async function openReactionFixture(page, setup, options) {
  await page.goto(base);
  await page.locator('.home-menu [data-act="new"]').click();
  await page.locator('[data-act="start"]').click();
  await expect(page.locator('#fieldSection')).toBeVisible();
  // Set up a fresh, synthetic reaction save. The game retains control of all subsequent actions.
  await page.evaluate(setup, {key: saveKey, ...options});
  await page.reload();
  await page.locator('.home-modal [data-act="resume"]').click();
  await expect(page.locator('.reaction-panel')).toBeVisible();
}

function openShieldFixture(page, gold, attack = 4) {
  return openReactionFixture(page, ({key, gold, attack}) => {
    const save = JSON.parse(localStorage.getItem(key));
    const game = save.game;
    const uid = game.uid + 1;
    Object.assign(game, {uid, phase: 'reaction', reaction: {after: 'ai_combat', attackers: [uid], blocks: {}}, pendingAttack: [uid], stack: []});
    Object.assign(game.p, {hand: ['t8'], gold, shield: 0, mods: []});
    Object.assign(game.a, {gold: 0, mods: [], units: [{uid, id: 'n2', atk: attack, hp: 3, dmg: 0, exhaust: false, entered: 0, bonus: 0}]});
    localStorage.setItem(key, JSON.stringify(save));
  }, {gold, attack});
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

function openCounterFixture(page, missingTarget = false) {
  return openReactionFixture(page, ({key, missingTarget}) => {
    const save = JSON.parse(localStorage.getItem(key));
    const game = save.game;
    const uid = game.uid + 1;
    const targetUid = missingTarget ? uid + 1 : uid;
    const stack = [{kind: 'tech', sid: 1, owner: 'p', id: 't4', target: {team: 'p', uid: targetUid}, countered: false}];
    if (!missingTarget) {
      stack.push({kind: 'tech', sid: 2, owner: 'a', id: 't7', target: {stackId: 1}, countered: false});
    }
    Object.assign(game, {uid: targetUid, seq: stack.length, phase: 'reaction', reaction: {after: 'player_main', phase: 'main1'}, stack});
    Object.assign(game.p, {hand: missingTarget ? [] : ['t7'], gold: missingTarget ? 0 : 2,
      units: [{uid, id: 'n2', atk: 2, hp: 3, dmg: 0, exhaust: false, entered: 0, bonus: 0}]});
    game.a.gold = 0;
    localStorage.setItem(key, JSON.stringify(save));
  }, {missingTarget});
}

test('countering an opposing counter lets the original effect resolve exactly once', async ({page}) => {
  await openCounterFixture(page);
  const before = await storedGame(page);
  expect(before.stack.map(entry => entry.id)).toEqual(['t4', 't7']);
  await page.locator('#handSection [data-act="hand"][data-i="0"]').click();
  await page.locator('[data-act="playselected"]').click();
  const staged = await storedGame(page);
  expect(staged.stack).toHaveLength(3);
  expect(staged.stack[2]).toMatchObject({owner: 'p', id: 't7', target: {stackId: before.stack[1].sid}});
  expect(staged.p.gold).toBe(before.p.gold - 2);
  expect(staged.p.hand).toEqual([]);
  expect(staged.p.units[0].bonus).toBe(before.p.units[0].bonus);
  await page.locator('[data-act="resolveReact"]').click();
  const after = await storedGame(page);
  expect(after.phase).toBe('main1');
  expect(after.reaction).toBeNull();
  expect(after.stack).toEqual([]);
  expect(after.p.units[0].bonus).toBe(before.p.units[0].bonus + 3);
  expect(after.p.gold).toBe(staged.p.gold);
});

test('a spell with a missing target resolves without acting on another unit or refunding energy', async ({page}) => {
  await openCounterFixture(page, true);
  const before = await storedGame(page);
  expect(before.stack).toHaveLength(1);
  expect(before.p.units.map(unit => unit.uid)).not.toContain(before.stack[0].target.uid);
  await page.locator('[data-act="resolveReact"]').click();
  const after = await storedGame(page);
  expect(after.phase).toBe('main1');
  expect(after.reaction).toBeNull();
  expect(after.stack).toEqual([]);
  expect(after.p.units).toEqual(before.p.units);
  expect(after.p.gold).toBe(before.p.gold);
  expect(after.log.some(entry => /cible disparue, aucun effet/.test(entry.t))).toBe(true);
});

test('a phase shield fully absorbs a direct attack worth three damage', async ({page}) => {
  await openShieldFixture(page, 1, 3);
  const before = await storedGame(page);
  await page.locator('#handSection [data-act="hand"][data-i="0"]').click();
  await page.locator('[data-act="playselected"]').click();
  const staged = await storedGame(page);
  expect(staged.stack).toMatchObject([{owner: 'p', id: 't8'}]);
  expect(staged.p.gold).toBe(0);
  await page.locator('[data-act="resolveReact"]').click();
  const after = await storedGame(page);
  expect(after.phase).not.toBe('reaction');
  expect(after.stack).toEqual([]);
  expect(after.p.hp).toBe(before.p.hp);
  expect(after.p.shield).toBe(0);
  expect(after.log.some(entry => /3\s*dégât\(s\) direct\(s\) absorbé/.test(entry.t))).toBe(true);
});

 
// Ported coverage from historical advanced shield-residual/total scenarios.
// These use the actual Web UI; no historical engine bridge or production change.
for (const attack of [1, 2, 5]) {
  test(`phase shield absorbs at most three damage from an attack of ${attack}`, async ({page}) => {
    await openShieldFixture(page, 1, attack);
    const before = await storedGame(page);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.locator('#handSection [data-act="hand"][data-i="0"]').click();
    await page.locator('[data-act="playselected"]').click();
    const staged = await storedGame(page);
    expect(staged.p.gold).toBe(before.p.gold - 1);
    expect(staged.p.hand).toEqual([]);
    expect(staged.stack).toMatchObject([{owner: 'p', id: 't8'}]);
    await page.locator('[data-act="resolveReact"]').click();
    const after = await storedGame(page);
    expect(after.phase).not.toBe('reaction');
    expect(after.stack).toEqual([]);
    expect(after.p.hp).toBe(before.p.hp - Math.max(0, attack - 3));
    expect(after.p.shield).toBe(0);
    // Resolving the last reaction in the AI's combat also starts the player's next turn.
    expect(staged.p.turns).toBe(before.p.turns);
    expect(staged.p.goldMax).toBe(before.p.goldMax);
    expect(after.phase).toBe('main1');
    expect(after.p.turns).toBe(staged.p.turns + 1);
    expect(after.p.goldMax).toBe(staged.p.goldMax + 1);
    expect(after.p.gold).toBe(after.p.goldMax);
    const countPayments = g => g.log.filter(entry => entry.who === 'p' && /^⚡ Coût:/.test(entry.t)).length;
    expect(countPayments(staged)).toBe(countPayments(before) + 1);
    expect(countPayments(after)).toBe(countPayments(staged));
    expect(after.log[0]).toMatchObject({who: 'p', t: /Réserve rechargée/});
    expect(errors).toEqual([]);
  });
}

for (const opposed of [true, false]) {
  test(`a lethal technology ${opposed ? 'leaves its target intact when countered' : 'destroys its target without a counter'}`, async ({page}) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await openReactionFixture(page, ({key, opposed}) => {
      const save = JSON.parse(localStorage.getItem(key));
      const game = save.game;
      const uid = game.uid + 1;
      const stack = [{kind: 'tech', sid: 1, owner: 'p', id: 't1', target: {team: 'a', uid}, countered: false}];
      if (opposed) {
        stack.push({kind: 'tech', sid: 2, owner: 'a', id: 't7', target: {stackId: 1}, countered: false});
      }
      Object.assign(game, {uid, seq: stack.length, phase: 'reaction',
        reaction: {after: 'player_main', phase: 'main1'}, stack});
      Object.assign(game.p, {hand: [], gold: 2});
      Object.assign(game.a, {hand: [], gold: 0,
        units: [{uid, id: 'n2', atk: 2, hp: 3, dmg: 0, exhaust: false, entered: 0, bonus: 0}]});
      localStorage.setItem(key, JSON.stringify(save));
    }, {opposed});
    const before = await storedGame(page);
    const [strike, counter] = before.stack;
    expect(strike).toMatchObject({owner: 'p', target: {team: 'a', uid: before.a.units[0].uid}});
    if (opposed) expect(counter).toMatchObject({owner: 'a', target: {stackId: strike.sid}});
    else expect(counter).toBeUndefined();
    await page.locator('[data-act="resolveReact"]').click();
    const after = await storedGame(page);
    expect(after.phase).toBe('main1');
    expect(after.reaction).toBeNull();
    expect(after.stack).toEqual([]);
    expect(after.a.units).toEqual(opposed ? before.a.units : []);
    expect(after.p.gold).toBe(before.p.gold);
    expect(after.a.gold).toBe(before.a.gold);
    expect(after.log.some(entry => /a été contrée:\s*aucun effet/.test(entry.t))).toBe(opposed);
    expect(errors).toEqual([]);
  });
}
