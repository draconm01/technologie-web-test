'use strict';

const {test, expect} = require('@playwright/test');
const {storedGame, openSyntheticSave: openWeb45SyntheticSave, waitSettingsSaved, waitForInputReady} = require('./web45-helpers.cjs');
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8765/';

test('the web home presents the expected nine navigation actions', async ({page}) => {
  await page.goto(base);
  await expect(page.locator('.home-title')).toHaveText('TECHNOLOGIE');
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
  await expect(page.getByRole('heading',{name:'Réglages',exact:true})).toBeVisible();
  await light.click();
  await waitSettingsSaved(page);
  await large.click();
  await waitSettingsSaved(page);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme-effective', 'light');
  await expect(page.locator('body')).toHaveClass(/\bui-text-xlarge\b/);
  await settings.click();
  await expect(light).toHaveAttribute('aria-pressed', 'true');
  await expect(large).toHaveAttribute('aria-pressed', 'true');
});

async function openSyntheticSave(page, setup, options) {
  // Set up a fresh, synthetic save through the official WEB45 export/import path.
  return openWeb45SyntheticSave(page, base, setup, options);
}

async function openReactionFixture(page, setup, options) {
  await openSyntheticSave(page, setup, options);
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

test('a technology with a missing target resolves without acting on another unit or refunding energy', async ({page}) => {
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

async function openTurnFixture(page, options) {
  await openSyntheticSave(page, ({key, cleanup, remaining}) => {
    const save = JSON.parse(localStorage.getItem(key));
    const game = save.game;
    // Leave only reactive cards for the AI: no spending can obscure the start-of-turn reserve.
    Object.assign(game.a, {hand: [], deck: ['t7', 't7', 't7', 't7'], units: [], mods: [],
      turns: remaining === null ? 0 : 1, goldMax: remaining === null ? 0 : 1, gold: remaining ?? 0});
    game.p.units = [];
    if (cleanup) {
      const first = game.uid + 1;
      const unit = {id: 'n2', atk: 2, hp: 3, entered: 0};
      Object.assign(game, {uid: first + 1, phase: 'main2'});
      game.p.units.push({...unit, uid: first, dmg: 1, bonus: 3, exhaust: true});
      game.a.units.push({...unit, uid: first + 1, dmg: 0, bonus: 0, exhaust: false});
    }
    localStorage.setItem(key, JSON.stringify(save));
  }, options);
  await expect(page.locator('#fieldSection')).toBeVisible();
}

async function endTurnThroughUi(page, action = 'quickend') {
  const before = await storedGame(page, 0);
  await waitForInputReady(page);
  await page.locator('[data-act="' + action + '"]').click();
  await waitForInputReady(page);
  await page.locator('#modal [data-act="confirmquickend"]').click();
  // Wait for the confirmed opponent turn, not an arbitrary 100ms after the click.
  await waitForSavedGame(page, g => g.a.turns > before.a.turns);
  await waitForInputReady(page);
  return storedGame(page, 0);
}

test('turn cleanup clears temporary attack and damage before the player starts another turn', async ({page}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await openTurnFixture(page, {cleanup: true, remaining: null});
  const before = await storedGame(page);
  const [unit] = before.p.units;
  expect(unit).toMatchObject({bonus: 3, dmg: 1, exhaust: true});
  const after = await endTurnThroughUi(page, 'end');
  expect(after.phase).toBe('block');
  expect(after.p.turns).toBe(before.p.turns);
  expect(after.a.turns).toBe(before.a.turns + 1);
  expect(after.p.units).toEqual([{...unit, bonus: 0, dmg: 0}]);
  expect(after.p.hp).toBe(before.p.hp);
  expect(errors).toEqual([]);
});

test('second-seat energy adds one temporary point without raising the first-turn capacity', async ({page}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await openTurnFixture(page, {cleanup: false, remaining: null});
  const before = await storedGame(page);
  expect(before.secondSeatBonusV2527).toBe(true);
  expect(before.a).toMatchObject({turns: 0, goldMax: 0, gold: 0});
  const after = await endTurnThroughUi(page);
  expect(after.phase).toBe('main1');
  expect(after.a).toMatchObject({turns: 1, goldMax: 1, gold: 2, hand: ['t7']});
  expect(after.log.filter(entry => entry.who === 'a' && /ponctuelle/.test(entry.t))).toHaveLength(1);
  expect(errors).toEqual([]);
});

for (const remaining of [1, 0]) {
  test('second-seat energy ' + (remaining ? 'carries unused energy once' : 'does not carry spent energy'), async ({page}) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await openTurnFixture(page, {cleanup: false, remaining});
    const before = await storedGame(page);
    expect(before.secondSeatBonusV2527).toBe(true);
    expect(before.a).toMatchObject({turns: 1, goldMax: 1, gold: remaining});
    const second = await endTurnThroughUi(page);
    expect(second.phase).toBe('main1');
    expect(second.a).toMatchObject({turns: 2, goldMax: 2, gold: 2 + remaining, hand: ['t7']});
    expect(second.secondSeatCarryActiveV2D).toBe(Boolean(remaining));
    const third = await endTurnThroughUi(page);
    expect(third.phase).toBe('main1');
    expect(third.a).toMatchObject({turns: 3, goldMax: 3, gold: 3, hand: ['t7', 't7']});
    expect(third.secondSeatCarryActiveV2D).toBe(false);
    expect(third.log.filter(entry => entry.who === 'a' && /reportée une seule fois/.test(entry.t))).toHaveLength(remaining);
    expect(errors).toEqual([]);
  });
}

for (const scenario of [
  {name: 'damage probe removes the shared target before the strike', ids: ['t1', 't6'], hp: 2, hits: ['hit', 'missing']},
  {name: 'strike removes the shared target before the damage probe', ids: ['t6', 't1'], hp: 3, hits: ['hit', 'missing']},
  {name: 'both technologies hit when the shared target survives the first effect', ids: ['t1', 't6'], hp: 7, hits: ['hit', 'hit']},
]) {
  test('shared-target resolution: ' + scenario.name, async ({page}) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await openReactionFixture(page, ({key, ids, hp}) => {
      const save = JSON.parse(localStorage.getItem(key));
      const game = save.game;
      const uid = game.uid + 1;
      const unit = {id: 'n2', atk: 2, bonus: 0, exhaust: false, entered: 0};
      const stack = ids.map((id, i) => ({kind: 'tech', sid: i + 1, owner: 'p', id,
        target: {team: 'a', uid}, countered: false}));
      Object.assign(game, {uid: uid + 1, seq: stack.length, phase: 'reaction',
        reaction: {after: 'player_main', phase: 'main1'}, stack});
      // This snapshot represents a pile already paid for; actual resolution is through the UI.
      Object.assign(game.p, {hand: [], gold: 1});
      Object.assign(game.a, {hand: [], gold: 0,
        units: [{...unit, uid, hp, dmg: 0}, {...unit, uid: uid + 1, hp: 5, dmg: 1}]});
      localStorage.setItem(key, JSON.stringify(save));
    }, scenario);
    const before = await storedGame(page);
    const [target, bystander] = before.a.units;
    expect(target).toMatchObject({hp: scenario.hp, dmg: 0});
    expect(before.stack.map(({id, target, countered}) => ({id, target, countered})))
      .toEqual(scenario.ids.map(id => ({id, target: {team: 'a', uid: target.uid}, countered: false})));
    await page.locator('[data-act="resolveReact"]').click();
    await expect(page.locator('.reaction-panel')).toBeHidden();
    const after = await storedGame(page);
    expect(after.phase).toBe('main1');
    expect(after.reaction).toBeNull();
    expect(after.stack).toEqual([]);
    const effects = after.log.filter(entry => entry.who === 'p').map(entry => entry.t)
      .filter(message => /cible disparue, aucun effet|touche/.test(message))
      .reverse().map(message => message.includes('cible disparue') ? 'missing' : 'hit');
    expect(effects).toEqual(scenario.hits);
    const names = {t1: 'Frappe orbitale', t6: 'Tir perforant'};
    const resolutions = after.log.filter(entry => entry.who === 'p' && entry.t.startsWith('↳ Résolution:'))
      .map(entry => entry.t).reverse();
    const resolvedIds = scenario.ids.slice().reverse();
    expect(resolutions).toEqual(resolvedIds.map(id => '↳ Résolution:' + names[id] + '.'));
    expect(after.a.units).toEqual(scenario.hits.includes('missing') ? [bystander] : [{...target, dmg: 6}, bystander]);
    for (const camp of ['p', 'a']) {
      expect(after[camp].gold).toBe(before[camp].gold);
      expect(after[camp].hand).toEqual(before[camp].hand);
      expect(after[camp].hp).toBe(before[camp].hp);
    }
    expect(errors).toEqual([]);
  });
}

function openChainedReaction(page, options) {
  return openReactionFixture(page, ({key, mode, energy, attack, level}) => {
    const save = JSON.parse(localStorage.getItem(key));
    const game = save.game;
    const uid = game.uid + 1;
    const unit = {id: mode === 'no-combat' ? 'tk_astra' : 'n2', hp: 3, dmg: 0, exhaust: false, entered: 0, bonus: 0};
    const humanAttacks = mode === 'ai-shield';
    const combat = mode !== 'no-combat';
    const friendly = {...unit, uid, atk: humanAttacks ? attack : 2};
    const enemy = {...unit, uid: uid + 1, atk: humanAttacks ? 2 : attack};
    const attackers = [humanAttacks ? uid : uid + 1];
    const stack = combat
      ? [{kind: 'tech', sid: 1, owner: 'a', id: 't4', target: {team: 'a', uid: enemy.uid}, countered: false}]
      : [{kind: 'tech', sid: 1, owner: 'p', id: 't4', target: {team: 'p', uid}, countered: false},
         {kind: 'tech', sid: 2, owner: 'a', id: 't7', target: {stackId: 1}, countered: false}];
    const reaction = !combat ? {after: 'player_main', phase: 'main1'} :
      {after: humanAttacks ? 'player_attack' : 'ai_combat', attackers, blocks: {}};
    Object.assign(game, {uid: enemy.uid, seq: stack.length, phase: 'reaction', reaction, stack,
      aiDifficulty: level || 'expert', pendingAttack: combat && !humanAttacks ? attackers : [],
      aiStage: mode === 'defense' ? 'defense' : null});
    Object.assign(game.p, {hand: humanAttacks ? ['t7'] : ['t7', 't8'], gold: humanAttacks ? 2 : energy,
      units: [friendly], mods: [], shield: 0, hp: 20});
    Object.assign(game.a, {hand: humanAttacks ? ['t8'] : [], gold: humanAttacks ? energy : 0,
      units: [enemy], mods: [], shield: 0, hp: 20});
    localStorage.setItem(key, JSON.stringify(save));
  }, options);
}

async function playFrontReaction(page, method = 'click') {
  const before = await storedGame(page, 0);
  await waitForInputReady(page);
  const card = page.locator('#handSection [data-act="hand"][data-i="0"]');
  await card[method]({timeout: 8000});
  await expect(card).toHaveAttribute('aria-pressed', 'true');
  await waitForInputReady(page);
  await page.locator('[data-act="playselected"]')[method]({timeout: 8000});
  await waitForSavedGame(page, g => g.seq > before.seq && g.stack.some(entry => entry.owner === 'p' && entry.sid > before.seq));
  await waitForInputReady(page);
  return storedGame(page, 0);
}

for (const s of [
  {name: 'accepts a paid shield during defense', mode: 'defense', energy: 3, accepted: true},
  {name: 'disables the shield when the counter consumes the last energy', mode: 'defense', energy: 2, accepted: false},
  {name: 'rejects a shield outside combat even when affordable', mode: 'no-combat', energy: 3, accepted: false},
]) {
  test('human shield after counter: ' + s.name, async ({page}) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await openChainedReaction(page, {...s, attack: 4});
    const before = await storedGame(page);
    const counter = await playFrontReaction(page);
    expect(counter.stack.at(-1)).toMatchObject({id: 't7', owner: 'p', target: {stackId: before.stack.at(-1).sid}});
    expect(counter.p.gold).toBe(s.energy - 2);
    expect(counter.p.hand).toEqual(['t8']);
    if (s.accepted) {
      const queued = await playFrontReaction(page);
      expect(queued.stack.slice(0, -1)).toEqual(counter.stack);
      expect(queued.stack.at(-1)).toMatchObject({id: 't8', owner: 'p'});
      expect(queued.p.gold).toBe(counter.p.gold - 1);
      expect(queued.p.hand).toEqual([]);
    } else if (s.energy === 2) {
      await expect(page.locator('#handSection [data-act="hand"][data-i="0"]')).toBeDisabled();
      await expect(page.locator('.reaction-panel [data-act="hand"][data-i="0"]')).toBeDisabled();
      expect(await storedGame(page)).toEqual(counter);
    } else {
      await expect(page.locator('#handSection [data-act="hand"][data-i="0"]')).toBeDisabled();
      await expect(page.locator('.reaction-panel [data-act="hand"][data-i="0"]')).toBeDisabled();
      const rejected = await storedGame(page);
      expect(rejected.stack).toEqual(counter.stack);
      expect(rejected.p.hand).toEqual(counter.p.hand);
      expect(rejected.p.gold).toBe(counter.p.gold);
    }
    await waitForInputReady(page);
    await page.locator('[data-act="resolveReact"]').click({timeout: 8000});
    const after = await waitForSavedGame(page, g => g.phase !== 'reaction');
    expect(after.phase).toBe('main1');
    expect(after.reaction).toBeNull();
    expect(after.stack).toEqual([]);
    expect(after.p.shield).toBe(0);
    expect(after.p.hp).toBe(20 - (s.mode === 'no-combat' ? 0 : s.accepted ? 1 : 4));
    expect(errors).toEqual([]);
  });
}

for (const s of [
  ...['discovery', 'strategic', 'expert'].map(level => ({name: level, level, attack: 4, energy: 1, shield: true})),
  {name: 'expert with zero energy', level: 'expert', attack: 4, energy: 0, shield: false},
  {name: 'expert with only one direct damage', level: 'expert', attack: 1, energy: 1, shield: false},
]) {
  test('AI shield after counter: ' + s.name, async ({page}) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await openChainedReaction(page, {...s, mode: 'ai-shield'});
    const before = await storedGame(page);
    expect(before.aiDifficulty).toBe(s.level);
    const staged = await playFrontReaction(page);
    expect(staged.stack.map(e => e.id)).toEqual(s.shield ? ['t4', 't7', 't8'] : ['t4', 't7']);
    expect(staged.stack[1]).toMatchObject({owner: 'p', target: {stackId: before.stack[0].sid}});
    if (s.shield) expect(staged.stack[2]).toMatchObject({owner: 'a'});
    expect(staged.a.gold).toBe(s.energy - Number(s.shield));
    expect(staged.a.hand).toEqual(s.shield ? [] : ['t8']);
    expect(Boolean(staged.reaction.aiShieldUsed)).toBe(s.shield);
    await waitForInputReady(page);
    await page.locator('[data-act="resolveReact"]').click({timeout: 8000});
    const after = await waitForSavedGame(page, g => g.phase !== 'reaction');
    expect(after.phase).toBe('main2');
    expect(after.stack).toEqual([]);
    expect(after.a.shield).toBe(0);
    expect(after.a.hp).toBe(20 - (s.attack - (s.shield ? 3 : 0)));
    expect(after.a.units[0].bonus).toBe(0);
    expect(errors).toEqual([]);
  });
}

test('portable reaction restores a paid counter in a fresh browser context', async ({page, browser}) => {
  await openChainedReaction(page, {mode: 'no-combat', energy: 3, attack: 4});
  const pending = await playFrontReaction(page);
  expect(pending.stack.map(entry => entry.id)).toEqual(['t4', 't7', 't7']);
  expect(pending.p.gold).toBe(1);
  await page.locator('header [data-act="home"]').click({timeout: 8000});
  await page.locator('.home-menu [data-act="backup"]').click({timeout: 8000});
  const downloadPromise = page.waitForEvent('download', {timeout: 8000});
  await page.locator('[data-act="backup-export"]').click({timeout: 8000});
  const file = await (await downloadPromise).path();
  const bytes = require('node:fs').readFileSync(file);
  expect(JSON.parse(bytes).game.stack).toEqual(pending.stack);
  const target = await browser.newContext({acceptDownloads: true});
  try {
    const other = await target.newPage();
    const errors = [];
    other.on('pageerror', e => errors.push(e.message));
    await other.goto(base);
    expect(await storedGame(other)).toBeUndefined();
    await other.locator('.home-menu [data-act="backup"]').click({timeout: 8000});
    await other.locator('#backupImportFile').setInputFiles({name: 'reaction.json', mimeType: 'application/json', buffer: bytes});
    const approval = other.locator('[data-act="backup-commit"]');
    const toast = other.locator('#toast:not(.hidden)');
    await expect(approval.or(toast).first()).toBeVisible({timeout: 8000});
    expect(await approval.isVisible(), 'Portable import: ' + (await toast.allTextContents()).join(' ')).toBe(true);
    await other.locator('[data-act="backup-commit"]').click({timeout: 8000});
    await other.locator('.home-modal [data-act="resume"]').click({timeout: 8000});
    await expect(other.locator('.reaction-panel')).toBeVisible({timeout: 8000});
    const restored = await storedGame(other);
    expect(restored).toMatchObject({phase: 'reaction', reaction: pending.reaction, seq: pending.seq});
    expect(restored.stack).toEqual(pending.stack);
    expect(restored.p.gold).toBe(pending.p.gold);
    expect(restored.p.hand).toEqual(pending.p.hand);
    await other.locator('[data-act="resolveReact"]').click({timeout: 8000});
    const after = await storedGame(other);
    expect(after.phase).toBe('main1');
    expect(after.stack).toEqual([]);
    expect(after.p.gold).toBe(pending.p.gold);
    expect(after.p.units[0].bonus).toBe(pending.p.units[0].bonus + 3);
    expect(errors).toEqual([]);
  } finally {
    await target.close();
  }
});

test.describe('mobile rotation', () => {
  test.use({viewport: {width: 412, height: 839}, isMobile: true, hasTouch: true, deviceScaleFactor: 1});
  test('mobile rotation retains a live reaction stack and its touch controls', async ({page}) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await openChainedReaction(page, {mode: 'defense', energy: 3, attack: 4});
    const pending = await playFrontReaction(page, 'tap');
    expect(pending.stack.map(e => e.id)).toEqual(['t4', 't7']);
    for (const viewport of [{width: 839, height: 412}, {width: 412, height: 839}]) {
      await page.setViewportSize(viewport);
      await expect(page.locator('.reaction-panel')).toBeVisible({timeout: 8000});
      await expect(page.locator('[data-act="resolveReact"]')).toBeEnabled({timeout: 8000});
      const dims = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      expect(dims[0]).toBeLessThanOrEqual(dims[1] + 1);
      expect(await storedGame(page)).toEqual(pending);
    }
    expect((await playFrontReaction(page, 'tap')).stack.at(-1)).toMatchObject({id: 't8', owner: 'p'});
    await waitForInputReady(page);
    await page.locator('[data-act="resolveReact"]').tap({timeout: 8000});
    const after = await waitForSavedGame(page, g => g.phase !== 'reaction');
    expect(after.stack).toEqual([]);
    expect(after.p.hp).toBe(19);
    expect(errors).toEqual([]);
  });
});

async function observeAiWithHiddenCards(browser, level, decision, variant) {
  const context = await browser.newContext();
  try {
    await context.addInitScript(() => {
      let state = 42;
      Math.random = () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 4294967296;
      };
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await openSyntheticSave(page, ({key, decision, level, variant}) => {
      const save = JSON.parse(localStorage.getItem(key));
      const g = save.game;
      const uid = g.uid + 1;
      const unit = (id, atk, hp) => ({uid:id, id:'n2', atk, hp, dmg:0, entered:0, bonus:0, exhaust:false});
      // Change card identities only, not the public hand/deck sizes, energy or visible board.
      const hidden = variant ? ['t7','t8','t6'] : ['t1','t2','t4'];
      Object.assign(g.p, {hand: decision === 'counter' ? ['t7',...hidden] : hidden,
        deck: variant ? ['t8','t8','t7','t7'] : ['t1','t1','t2','t2'],
        hp:20, gold:2, turns:2, units:[], mods:[], shield:0});
      Object.assign(g.a, {hand: [], deck:['t7','t7','t7','t7'], hp:20, gold:2, goldMax:2,
        turns:2, units:[unit(uid+1,3,2)], mods:[], shield:0});
      Object.assign(g, {uid:uid+1, aiDifficulty:level, seq:0, stack:[], reaction:null,
        pendingAttack:[], aiStage:null, phase:'main2'});
      if (decision === 'turn') g.a.hand = ['n2'];
      if (decision === 'block') {
        g.p.units = [unit(uid,4,3)];
        g.a.units.push(unit(uid+2,2,2));
        g.a.hp = 3;
        Object.assign(g,{uid:uid+2,phase:'select_attack'});
      }
      if (decision === 'counter') {
        g.a.hand = ['t7'];
        Object.assign(g,{phase:'reaction',seq:1,reaction:{after:'player_main',phase:'main1'},
          stack:[{kind:'tech',sid:1,owner:'a',id:'t4',target:{team:'a',uid:uid+1},countered:false}]});
      }
      localStorage.setItem(key,JSON.stringify(save));
    },{decision,level,variant});
    const before = await storedGame(page);
    expect(before.aiDifficulty).toBe(level);
    if (decision === 'turn') {
      const after = await endTurnThroughUi(page,'end');
      expect(after.phase).toBe('block');
      expect(after.a.units).toHaveLength(2);
      expect(after.a.hand).not.toContain('n2');
      expect(after.pendingAttack).toContain(before.a.units[0].uid);
      expect(errors).toEqual([]);
      return {phase:after.phase, gold:after.a.gold, units:after.a.units, hand:after.a.hand, attackers:after.pendingAttack};
    }
    if (decision === 'block') {
      await waitForInputReady(page);
      await page.locator('[data-act="allattack"]').click({timeout:8000});
      await waitForInputReady(page);
      await page.locator('[data-act="attack"]').click({timeout:8000});
      await waitForInputReady(page);
      await page.locator('#modal [data-act="confirmattack"]').click({timeout:8000});
      const after = await waitForSavedGame(page, g => g.phase !== before.phase);
      expect(after.phase).toBe('reaction');
      expect(after.reaction.after).toBe('player_attack');
      expect(after.reaction.attackers).toEqual([before.p.units[0].uid]);
      expect(after.reaction.blocks[before.p.units[0].uid]?.length).toBeGreaterThan(0);
      expect(errors).toEqual([]);
      return {phase:after.phase, reaction:after.reaction, a:after.a};
    }
    await playFrontReaction(page);
    const after = await waitForSavedGame(page, g => g.stack?.length === 3);
    expect(after.stack.map(e=>e.id)).toEqual(['t4','t7','t7']);
    expect(after.stack[2]).toMatchObject({owner:'a', target:{stackId:after.stack[1].sid}});
    expect(after.a.gold).toBe(0);
    expect(errors).toEqual([]);
    return {phase:after.phase, stack:after.stack, a:after.a};
  } finally {
    await context.close();
  }
}

for (const level of ['discovery','strategic','expert']) {
  for (const decision of ['turn','block','counter']) {
    test('AI visible information: ' + level + ' ' + decision, async ({browser}) => {
      const reference = await observeAiWithHiddenCards(browser,level,decision,false);
      const alternate = await observeAiWithHiddenCards(browser,level,decision,true);
      expect(alternate).toEqual(reference);
    });
  }
}

const {installSyntheticFixture,waitForSavedGame}=require('./web45-helpers.cjs');
// Les contres observés autrefois sur deux tirages fixes ne doivent pas dépendre
// du starter, dont l’ordre et la taille évoluent. Continuer à vérifier les vrais clics.
for(const [faction,opponent,level,ally,enemy,testInvalid] of [
  ['nexus','synode','discovery','nx9','s2',true],
  ['spectre','nyx','strategic','sp8','n2',false]
]){
  test(`ciblage et contre réels : ${faction} contre ${opponent}`,async({page})=>{
    await page.goto(base);
    await page.locator('.home-menu [data-act="new"]').click();
    await page.locator(`[data-act="faction"][data-id="${faction}"]`).click();
    await page.locator('[data-act="opponentmode"][data-mode="manual"]').click();
    await page.locator('[data-act="opponentpicker"]').click();
    await page.locator(`[data-act="opponentpick"][data-id="${opponent}"]`).click();
    await page.locator('[data-act="start"]').click();
    await expect(page.locator('#fieldSection')).toBeVisible();
    await installSyntheticFixture(page,({key,level,ally,enemy})=>{
      const save=JSON.parse(localStorage.getItem(key)),g=save.game;
      const unit=(id,uid)=>({uid,id,atk:3,hp:3,dmg:0,exhaust:false,entered:0,bonus:0});
      Object.assign(g,{uid:2,aiDifficulty:level,phase:'main1',stack:[],reaction:null});
      Object.assign(g.p,{gold:2,hand:['t4'],units:[unit(ally,1)]});
      Object.assign(g.a,{gold:2,hand:['t7'],units:[unit(enemy,2)]});
      localStorage.setItem(key,JSON.stringify(save));
    },{level,ally,enemy});
    await page.addStyleTag({content:'.battlefield.targeting-mode .terrain-card.tech-target-valid{animation:none!important}'});
    await page.locator('#handSection [data-act="hand"][data-i="0"]').click();
    await page.locator('[data-act="playselected"]').click();
    const before=await storedGame(page);
    if(testInvalid){
      await page.locator('[data-act="unit"][data-team="a"][data-uid="2"]').click();
      await expect(page.locator('#toast')).toContainText('Cible incompatible');
      expect(await storedGame(page)).toEqual(before);
    }
    await page.locator('[data-act="unit"].tech-target-valid[data-team="p"][data-uid="1"]').click();
    const pending=await waitForSavedGame(page,g=>g.stack?.length===2);
    expect(pending.p.hand).toEqual([]);
    expect(pending.p.gold).toBe(0);
    expect(pending.a.gold).toBe(0);
    expect(pending.reaction).toMatchObject({after:'player_main',phase:'main1'});
    expect(pending.stack).toMatchObject([{id:'t4',owner:'p',target:{team:'p',uid:1}},{id:'t7',owner:'a',target:{stackId:pending.stack[0].sid}}]);
    await page.locator('[data-act="resolveReact"]').click();
    const resolved=await waitForSavedGame(page,g=>g.phase==='main1'&&g.stack.length===0);
    expect(resolved.phase).toBe('main1');
    expect(resolved.reaction).toBeNull();
    expect(resolved.stack).toEqual([]);
    expect(resolved.p.units[0].bonus).toBe(0);
  });
}
