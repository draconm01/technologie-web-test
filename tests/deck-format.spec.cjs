'use strict';

const path = require('node:path');
const {test, expect} = require('@playwright/test');
// Export obtenu via l'interface de v2.10.3, après un tour, sans donnée personnelle.
const oldFile = path.join(__dirname, 'fixtures', 'legacy-deck-game.json');
const old = require(oldFile);
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8765/';
const key = 'technologie_v05_state';
const stored = page => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
const action = (page, name) => page.locator(`#modal [data-act="${name}"]`).filter({visible:true});
const home = (page, name) => page.locator(`.home-menu [data-act="${name}"]`);
const counter = page => page.locator('.builder-count-sticky strong');

async function legacyInStorage(page, snapshot = {decks: old.decks, stats: old.stats, game: old.game}) {
  await page.addInitScript(({key, snapshot}) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(snapshot));
  }, {key, snapshot});
  await page.goto(base);
}

async function start(page, fid) {
  await home(page, 'new').click();
  await page.locator(`[data-act="faction"][data-id="${fid}"]`).click();
  await action(page, 'start').click();
}

const factions = ['helios', 'nyx', 'synode', 'spectre', 'biosyn', 'nexus'];
const tunedCopies = {
  helios:{h2:1,h3:2,h4:1,h5:1,h6:2,h12:3,h13:2},
  nyx:{n4:1,n14:2},
  nexus:{nx8:1,nx10:2},
  biosyn:{b3:1,b4:2,b5:4,b7:1,b8:2,b9:2,b10:1},
  spectre:{sp1:3,sp2:1,sp4:2,sp6:1,sp7:1,sp8:3,sp17:1}
};
for (const fid of factions) {
  test(`nouvelle partie à 45 cartes : ${fid}`, async ({page}) => {
    await page.goto(base);
    await start(page, fid);
    await expect(page.locator('#fieldSection')).toBeVisible();
    const g = (await stored(page)).game;
    expect(g.p.fid).toBe(fid);
    expect([g.p.deck.length,g.p.hand.length,g.a.deck.length,g.a.hand.length]).toEqual([38,7,37,8]);
    const prefix = {helios:'h',nyx:'n',synode:'s',spectre:'sp',biosyn:'b',nexus:'nx'};
    for (const side of [g.p,g.a]) {
      const ids = [...side.deck,...side.hand];
      const unit = new RegExp('^'+prefix[side.fid]+'[0-9]+$');
      const tech = /^t[1-8]$/;
      const module = /^m[1-3]$/;
      expect(ids.filter(id => unit.test(id))).toHaveLength(24);
      expect(ids.filter(id => tech.test(id))).toHaveLength(16);
      expect(ids.filter(id => module.test(id))).toHaveLength(5);
      for (const [id,quantity] of Object.entries(tunedCopies[side.fid]||{})) {
        expect(ids.filter(card=>card===id),id).toHaveLength(quantity);
      }
      for (const id of new Set(ids)) {
        expect(ids.filter(v => v === id).length).toBeLessThanOrEqual(4);
      }
    }
  });
}

test('ancien deck : démarrage refusé sans perte, puis retrait manuel jusqu’à 45', async ({page}) => {
  await legacyInStorage(page,{decks:old.decks,stats:old.stats,game:null});
  await start(page,'helios');
  await expect(counter(page)).toHaveText('60 / 45 cartes');
  await expect(page.getByRole('status').filter({hasText:'Retirez 15 carte(s)'})).toBeVisible();
  await expect(action(page,'deckdone')).toBeDisabled();
  expect((await stored(page)).decks.helios).toEqual(old.decks.helios);
  expect((await stored(page)).game).toBeNull();

  const remaining = old.decks.helios.slice();
  for (const id of remaining.slice(0,15)) {
    await page.locator(`.catalog [data-act="deckminus"][data-id="${id}"]`).click();
    remaining.splice(remaining.indexOf(id),1);
  }
  await expect(counter(page)).toHaveText('45 / 45 cartes');
  await expect(action(page,'deckdone')).toBeEnabled();
  expect(await page.locator('.catalog [data-act="deckplus"]:not(:disabled)').count()).toBe(0);
  expect((await stored(page)).decks.helios).toEqual(remaining);
  await page.reload();
  await start(page,'helios');
  await expect(page.locator('#fieldSection')).toBeVisible();
  const g = (await stored(page)).game;
  expect([...g.p.deck,...g.p.hand].sort()).toEqual(remaining.sort());
});

test('réinitialiser un ancien deck demande confirmation et ne touche pas à la partie', async ({page}) => {
  await legacyInStorage(page);
  await home(page,'builder').click();
  await expect(counter(page)).toHaveText('60 / 45 cartes');
  page.once('dialog',dialog=>dialog.dismiss());
  await action(page,'deckreset').click();
  expect((await stored(page)).decks.helios).toEqual(old.decks.helios);
  page.once('dialog',dialog=>dialog.accept());
  await action(page,'deckreset').click();
  await expect(counter(page)).toHaveText('45 / 45 cartes');
  const now=await stored(page);
  expect(now.decks.helios).toHaveLength(45);
  expect(now.game.p.deck).toEqual(old.game.p.deck);
  expect(now.game.a.deck).toEqual(old.game.a.deck);
});

async function resumeAndPlay(page) {
  const snapshot=(await stored(page)).game;
  expect(snapshot.turn).toBe(old.game.turn);
  for (const seat of ['p','a']) {
    expect(snapshot[seat].deck).toEqual(old.game[seat].deck);
    expect(snapshot[seat].hand).toEqual(old.game[seat].hand);
  }
  await page.locator('.home-modal [data-act="resume"]').click();
  await expect(page.locator('#fieldSection')).toBeVisible();
  expect((await stored(page)).game).toEqual(snapshot);
  await page.locator('#game [data-act="quickend"]').click();
  await action(page,'confirmquickend').click();
  await expect.poll(async () => (await stored(page)).game.turn).toBeGreaterThan(snapshot.turn);
}

test('partie 60 cartes existante : reprise locale et tour suivant', async ({page}) => {
  await legacyInStorage(page);
  await resumeAndPlay(page);
});
test('export 60 cartes : restauration de la partie et du deck dans un profil navigateur neuf', async ({page}) => {
  await page.goto(base);
  await home(page,'backup').click();
  await page.locator('#backupImportFile').setInputFiles(oldFile);
  await action(page,'backup-commit').click();
  expect((await stored(page)).decks.helios).toEqual(old.decks.helios);
  await resumeAndPlay(page);
});

test.describe('interface tactile', () => {
  test.use({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  test('atelier mobile : format lisible, une carte retirée puis remise', async ({page}) => {
    await page.goto(base);
    await home(page,'builder').tap();
    await expect(counter(page)).toHaveText('45 / 45 cartes');
    const plus=page.locator('.catalog [data-act="deckplus"][data-id="t1"]');
    await expect(plus).toBeDisabled();
    await page.locator('.catalog [data-act="deckminus"][data-id="t1"]').tap();
    await expect(counter(page)).toHaveText('44 / 45 cartes');
    await expect(action(page,'deckdone')).toBeDisabled();
    await plus.tap();
    await expect(counter(page)).toHaveText('45 / 45 cartes');
    await expect(action(page,'deckdone')).toBeEnabled();
  });
});

test('stockage v04 : le deck de 60 cartes est affiché sans suppression ni conversion automatique', async ({page}) => {
  await page.addInitScript(({decks,stats}) => {
    localStorage.setItem('technologie_v04_state',JSON.stringify({decks,stats}));
  },old);
  await page.goto(base);
  await home(page,'builder').click();
  await expect(counter(page)).toHaveText('60 / 45 cartes');
  await expect(action(page,'deckdone')).toBeDisabled();
  expect(await stored(page)).toBeNull();
});

test('pioche épuisée : la défaite du camp sans carte est toujours appliquée', async ({page}) => {
  await page.goto(base);
  await start(page,'helios');
  await expect(page.locator('#fieldSection')).toBeVisible();
  const before=await stored(page);
  expect(before.game.a.deck).toHaveLength(37);
  // Scénario de fin de partie contrôlé : plus aucune carte à piocher pour l’IA.
  await page.evaluate(k=>{
    const snapshot=JSON.parse(localStorage.getItem(k));
    snapshot.game.a.deck=[];
    localStorage.setItem(k,JSON.stringify(snapshot));
  },key);
  await page.reload();
  await page.locator('.home-modal [data-act="resume"]').click();
  await page.locator('#game [data-act="quickend"]').click();
  await action(page,'confirmquickend').click();
  await expect.poll(async () => (await stored(page)).game.winner).toBe('p');
  const after=await stored(page);
  expect(after.game.phase).toBe('finished');
  expect(after.stats.win).toBe(before.stats.win+1);
  expect(after.game.log.some(e=>e.t.includes('paquet épuisé'))).toBe(true);
});
