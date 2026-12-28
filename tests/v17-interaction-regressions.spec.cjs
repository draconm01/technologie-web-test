'use strict';
const {test,expect}=require('@playwright/test');
const {readGame,waitForSavedGame,startFixtureGame}=require('./web45-helpers.cjs');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const viewportOnly=process.env.QA_VIEWPORT_ONLY==='1';
// WEB45: a deliberately immediate second command is not replayed after save,
// but the player receives a visible and accessible explanation. Normal tap works after confirmation.
test.describe('pending game save feedback',()=>{
 const touch=!viewportOnly;
 test.use({viewport:{width:320,height:720},isMobile:touch,hasTouch:touch,deviceScaleFactor:1});
 test('blocked return home reports the pending save, then a later real action works',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await startFixtureGame(page,base);
  await page.locator('[data-act="combat"]').click();
  await waitForSavedGame(page,g=>g.phase==='select_attack');
  const before=await readGame(page);
  const immediate=await page.evaluate(()=>{
   document.querySelector('[data-act="backattack"]').click();
   document.querySelector('header [data-act="home"]').click();
   const n=document.querySelector('#web45-game-status');
   return {msg:n?.textContent,role:n?.getAttribute('role'),live:n?.getAttribute('aria-live'),home:!!document.querySelector('.home-modal:not(.hidden) [data-act="resume"]')};
  });
  expect(immediate).toEqual({msg:'Enregistrement en cours. Veuillez patienter.',role:'status',live:'polite',home:false});
  const after=await waitForSavedGame(page,g=>g.phase==='main1');
  expect(after.turn).toBe(before.turn);
  expect(after.p).toEqual(before.p);expect(after.a).toEqual(before.a);
  await expect(page.locator('.home-modal [data-act="resume"]')).toHaveCount(0);
  const home=page.locator('header [data-act="home"]');
  if(touch)await home.tap();else await home.click();
  const resume=page.locator('.home-modal [data-act="resume"]');
  await expect(resume).toBeVisible();
  if(touch)await resume.tap();else await resume.click();
  await expect(page.locator('#fieldSection')).toBeVisible();
  expect(await waitForSavedGame(page,g=>g.phase==='main1')).toEqual(after);
  expect(errors).toEqual([]);
 });
});


// A real touch tap on the guided treasury must progress even in mobile WebKit,
// which can omit a compatibility click for non-button elements.
test.describe('guided energy reserve input',()=>{
 const touch=!viewportOnly;
 test.use({viewport:{width:360,height:800},isMobile:touch,hasTouch:touch,deviceScaleFactor:1});
 for(const module of ['first-steps','technology']){
  test(module+': guided reserve advances exactly one step',async({page})=>{
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const act=el=>touch?el.tap({timeout:8000}):el.click({timeout:8000});
   await page.goto(base);
   await act(page.locator('.home-menu [data-act="traininghub"]'));
   await act(page.locator('.training-hub-list [data-act="trainingmodule"][data-id="'+module+'"]'));
   if(module==='first-steps'){
    await expect(page.locator('body')).toHaveAttribute('data-training-step','0');
    await act(page.locator('#basesSection >.base-summary[data-act="base"].tech37c-focus'));
    await expect(page.locator('body')).toHaveAttribute('data-training-step','1');
   }else await expect(page.locator('body')).toHaveAttribute('data-training-step','technology-0');
   const energy=page.locator('#energySection >.treasury:first-child').filter({visible:true});
   await expect(energy).toHaveClass(/tech37c-focus|tech37-technology-focus/);
   await act(energy);
   const next=module==='first-steps'?'2':'technology-1';
   await expect(page.locator('body')).toHaveAttribute('data-training-step',next);
   await expect(page.locator('#handSection [data-act="hand"][data-i="0"]')).toBeVisible();
   await page.waitForTimeout(300);
   await expect(page.locator('body')).toHaveAttribute('data-training-step',next);
   expect(errors).toEqual([]);
  });
 }
});
