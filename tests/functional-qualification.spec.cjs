'use strict';
const {test,expect}=require('@playwright/test');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const factions=['helios','nyx','synode','spectre','biosyn','nexus'];
const levels=['discovery','strategic','expert'];
test.use({viewport:{width:1280,height:800}});
test.describe('Functional qualification: new game (no game logic modifications)',()=>{
 for(const level of levels){
  for(const faction of factions){
   test(`start: ${faction} against a manually selected opponent, AI ${level}`,async({page})=>{
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base,{waitUntil:'domcontentloaded'});
    await page.locator('.home-menu [data-act="new"]').click();
    await page.locator(`[data-act="faction"][data-id="${faction}"]`).click();
    await page.locator(`[data-act="aidifficulty"][data-id="${level}"]`).click();
    await expect(page.locator(`[data-act="aidifficulty"][data-id="${level}"]`)).toHaveAttribute('aria-pressed','true');
    await page.locator('[data-act="opponentmode"][data-mode="manual"]').click();
    await page.locator('[data-act="opponentpicker"]').click();
    const opponent=faction==='helios'?'nyx':'helios';
    await page.locator(`[data-act="opponentpick"][data-id="${opponent}"]`).click();
    await page.locator('[data-act="start"]').click();
    const state=await page.evaluate(()=>({
     faction:game?.p?.fid,
     opponent:game?.a?.fid,
     level:game?.aiDifficulty,
     turn:game?.turn,
     phase:game?.phase,
     playerHp:game?.p?.hp,
     opponentHp:game?.a?.hp,
     playerHand:game?.p?.hand?.length,
     opponentHand:game?.a?.hand?.length
    }));
    expect(state).toMatchObject({faction,opponent,level,turn:1,phase:'main1',playerHp:20,opponentHp:20,playerHand:7,opponentHand:8});
    expect(errors).toEqual([]);
   });
  }
 }
});
test('portable backup exports a well-formed file',async({page})=>{
 await page.goto(base,{waitUntil:'domcontentloaded'});
 await page.locator('.home-menu [data-act="backup"]').click();
 const downloadPromise=page.waitForEvent('download');
 await page.locator('[data-act="backup-export"]').click();
 const download=await downloadPromise;
 expect(download.suggestedFilename()).toMatch(/^TECHNOLOGIE_sauvegarde_\d{4}-\d{2}-\d{2}\.json$/);
 const stream=require('node:fs').readFileSync(await download.path(),'utf8');
 const data=JSON.parse(stream);
 expect(data).toMatchObject({kind:'TECHNOLOGIE_SAUVEGARDE',format:1});
 expect(data).toHaveProperty('decks');
 expect(data).toHaveProperty('stats');
});
test('malformed backup is rejected without replacing the active game',async({page})=>{
 await page.goto(base,{waitUntil:'domcontentloaded'});
 await page.locator('.home-menu [data-act="new"]').click();
 await page.locator('[data-act="start"]').click();
 const before=await page.evaluate(()=>({faction:game.p.fid,turn:game.turn,phase:game.phase}));
 await page.locator('[data-act="home"]').first().click();
 await page.locator('.home-menu [data-act="backup"]').click();
 await page.locator('#backupImportFile').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"kind":"INVALID","format":1}')});
 await expect(page.locator('[data-act="backup-commit"]')).toHaveCount(0);
 const after=await page.evaluate(()=>({faction:game.p.fid,turn:game.turn,phase:game.phase}));
 expect(after).toEqual(before);
});
