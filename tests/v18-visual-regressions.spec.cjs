'use strict';
const {test,expect}=require('@playwright/test');
const {scanTheme}=require('../scripts/theme-scan.cjs');
const {waitForSavedGame,startFixtureGame}=require('./web45-helpers.cjs');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const touch=process.env.QA_VIEWPORT_ONLY!=='1';
test.use({viewport:{width:844,height:390},colorScheme:'light',isMobile:touch,hasTouch:touch});
const act=el=>touch?el.tap({timeout:8000}):el.click({timeout:8000});
const assertSamples=(data,selector,n)=>{const a=data.gradientSamples.filter(x=>selector.test(x.key));expect(a.length).toBeGreaterThanOrEqual(n);for(const s of a)expect(s.min,s.key+' '+s.text+' / '+s.fg).toBeGreaterThanOrEqual(s.limit);};
test('six faction guide labels have readable text at both gradient stops',async({page})=>{
 await page.goto(base);await act(page.locator('.home-menu [data-act="guide"]'));await expect(page.locator('details.tg-faction')).toHaveCount(6);
 for(const d of await page.locator('details.tg-faction').all())if(!await d.evaluate(e=>e.open))await act(d.locator('summary'));
 const data=await page.evaluate(scanTheme);expect(data.activeRoot).toBe('modal');
 assertSamples(data,/tg-close-label/,6);assertSamples(data,/^SMALL\|/,6);
});
for(const [player,opponent] of [['helios','nyx'],['synode','spectre'],['biosyn','nexus']]){
 test('base labels retain faction hue and readable gradients: '+player+' / '+opponent,async({page})=>{
  await page.goto(base);
  await act(page.locator('.home-menu [data-act="new"]')); await act(page.locator('[data-act="faction"][data-id="'+player+'"]'));await act(page.locator('[data-act="opponentmode"][data-mode="manual"]'));await act(page.locator('[data-act="opponentpicker"]'));await act(page.locator('[data-act="opponentpick"][data-id="'+opponent+'"]'));await act(page.locator('[data-act="start"]'));
  await waitForSavedGame(page);const labels=page.locator('#basesSection[data-header-bases] > .base-station .base-label');await expect(labels).toHaveCount(2);await expect(page.locator('#fieldSection .base-label')).toHaveCount(0);for(const label of await labels.all())await expect(label).toBeVisible();
  const a=await page.evaluate(scanTheme);assertSamples(a,/base-label/,2);
  expect(new Set(await labels.evaluateAll(es=>es.map(e=>getComputedStyle(e).color))).size).toBe(2);
  await act(page.locator('#ux1Toggle'));await expect(page.locator('body')).toHaveClass(/ux1-immersive/);
  const immersed=page.locator('#fieldSection > .base-station .base-label');await expect(immersed).toHaveCount(2);await expect(page.locator('#basesSection .base-label')).toHaveCount(0);for(const label of await immersed.all())await expect(label).toBeVisible();expect(new Set(await immersed.evaluateAll(es=>es.map(e=>getComputedStyle(e).color))).size).toBe(2);const b=await page.evaluate(scanTheme);assertSamples(b,/base-label/,2);
 });
}
test('turn notice cannot obscure a modal, while it remains available on the game',async({page})=>{
 await startFixtureGame(page,base);
 // Starting a real game displays the turn notice. Open the legal modal in the
 // same browser task before its natural timeout, without calling private functions.
 await expect(page.locator('#turnNotice')).toBeVisible({timeout:1500});
 const observed=await page.evaluate(()=>{
  const n=document.querySelector('#turnNotice'),legal=document.querySelector('.legal-links [data-act="legal"]');
  const before=getComputedStyle(n).visibility;legal.click();
  const after=getComputedStyle(n).visibility;
  return {before,after,timedOut:n.classList.contains('hidden'),modal:!document.querySelector('#modal').classList.contains('hidden')};
 });
 expect(observed).toEqual({before:'visible',after:'hidden',timedOut:false,modal:true});
 await expect(page.locator('#turnNotice')).toBeHidden();
 await expect(page.locator('#modal .modal')).toBeVisible();
});
test('quality catalogue distinguishes the current permanent register from prior results',async({page})=>{
 await page.goto(base);await act(page.locator('.home-info-tools [data-act="quality"]'));const overlay=page.locator('.qa-catalog-overlay');await expect(overlay).toBeVisible();
 await expect(overlay).toContainText('820 identifiants');await expect(overlay).toContainText('818 contrôles distincts');await expect(overlay).toContainText('156 Web');await expect(overlay).toContainText('662 moteur instrumenté');await expect(overlay).toContainText('jamais au candidat courant');
 expect((await page.evaluate(scanTheme)).activeRoot).toBe('quality');
});
test('expanded quality catalogue source is readable in light and dark',async({page})=>{
 await page.goto(base);await act(page.locator('.home-info-tools [data-act="quality"]'));await act(page.locator('.qa-file > summary').first());await act(page.locator('.qa-file[open] .qa-test > summary').first());
 const code=page.locator('.qa-file[open] .qa-test[open] pre code').first();await expect(code).toBeVisible();
 const data=await page.evaluate(scanTheme);expect(data.activeRoot).toBe('quality');expect(data.bad.filter(x=>x.key.startsWith('CODE|'))).toEqual([]);
 await page.emulateMedia({colorScheme:'dark'});await page.waitForFunction(()=>document.documentElement.dataset.themeEffective==='dark');
 const dark=await page.evaluate(scanTheme);expect(dark.bad.filter(x=>x.key.startsWith('CODE|'))).toEqual([]);
});
function assertTextGradients(data,patterns){
 for(const pattern of patterns){const matches=[...data.gradientSamples,...(data.solidSamples||[])].filter(x=>pattern.test(x.text));expect(matches.length,pattern.toString()).toBeGreaterThan(0);for(const x of matches)expect(x.min,x.text+' '+x.fg).toBeGreaterThanOrEqual(x.limit);}
}
test('closed light and expanded dark faction guide small labels meet contrast on tinted surfaces',async({page})=>{
 await page.goto(base);await act(page.locator('.home-menu [data-act="guide"]'));
 assertTextGradients(await page.evaluate(scanTheme,true),[/Polyvalent/,/Offensif.*pression/,/Tactique/,/Défensif.*endurance/,/Défensif.*contre-attaque/]);
 await page.emulateMedia({colorScheme:'dark'});await page.waitForFunction(()=>document.documentElement.dataset.themeEffective==='dark');
 for(const d of await page.locator('details.tg-faction').all())if(!await d.evaluate(e=>e.open))await act(d.locator('summary'));
 assertTextGradients(await page.evaluate(scanTheme,true),[/Offensif.*pression/,/Offensif.*furtif/,/Réduire/]);
});
test('light home, opponent picker, codex and field hints use readable gradient labels',async({page})=>{
 await page.setViewportSize({width:360,height:800});await page.goto(base);await expect(page.locator('.home-menu')).toBeVisible();await page.addStyleTag({content:'*,*::before,*::after{animation:none!important;transition:none!important}'});await expect.poll(async()=>{const d=await page.evaluate(scanTheme,true);return [...d.gradientSamples,...d.solidSamples].some(x=>/victoires/.test(x.text));}).toBe(true);assertTextGradients(await page.evaluate(scanTheme,true),[/victoires/,/Charte artistique/]);
 await act(page.locator('.home-menu [data-act="new"]'));await act(page.locator('[data-act="opponentmode"][data-mode="manual"]'));await act(page.locator('[data-act="opponentpicker"]'));
 assertTextGradients(await page.evaluate(scanTheme,true),[/Match miroir/]);
 await page.goto(base);await act(page.locator('.home-menu [data-act="codex"]'));await act(page.locator('[data-act="codexdetail"]').first());
 assertTextGradients(await page.evaluate(scanTheme,true),[/FICHE COMPLÈTE/]);
 await startFixtureGame(page,base);
 // V25 moves the bases above the terrain and replaces the obsolete instruction with the common phase guidance.
 const bases=page.locator('#basesSection[data-header-bases] > .base-station');await expect(bases).toHaveCount(2);
 for(const b of await bases.all()){await expect(b.locator('.base-label')).toBeVisible();await expect(b.locator('.base-life')).toBeVisible();await expect(b.locator('.base-card-counts')).toBeVisible();await expect(b.locator('.base-instruction')).toBeHidden();}
 const guidance=page.locator('#game .game-info-message.hand-turn-guidance:visible');await expect(guidance).toHaveCount(1);await expect(guidance).toContainText('Posez une unit\u00e9 ou une installation');
 assertTextGradients(await page.evaluate(scanTheme,true),[/Posez une unit/,/en main/,/en pioche/]);
});
test('light online header is readable without contacting production',async({page})=>{
 await page.route('**/*',r=>new URL(r.request().url()).hostname.endsWith('.workers.dev')?r.abort():r.continue());
 await page.goto(base);await act(page.locator('[data-online-open]'));await expect(page.locator('#onlineOverlay')).toBeVisible();const data=await page.evaluate(scanTheme,true);expect(data.activeRoot).toBe('online');assertTextGradients(data,[/TECHNOLOGIE · MULTIJOUEUR/]);
});
for(const moduleId of ['defense','technology']){
 test('dark Nyx card type keeps faction border and readable text in '+moduleId+' tutorial',async({page})=>{
  await page.emulateMedia({colorScheme:'dark'});await page.goto(base);await act(page.locator('.home-menu [data-act="traininghub"]'));await act(page.locator('.training-hub-list [data-act="trainingmodule"][data-id="'+moduleId+'"]'));
  await page.waitForFunction(()=>!!document.body.dataset.trainingStep);await page.addStyleTag({content:'*,*::before,*::after{animation:none!important;transition:none!important}'});
  const card=page.locator('[data-card-kind="unit"][data-faction="nyx"] .ct em:visible').first();await expect(card).toBeVisible();
  const colors=await card.evaluate(e=>{const s=getComputedStyle(e),c=getComputedStyle(e.closest('[data-card-kind]'));return {color:s.color,hue:c.getPropertyValue('--card-hue').trim().toLowerCase(),text:c.getPropertyValue('--card-hue-text').trim().toLowerCase()}});
  expect(colors.hue).toBe('#9a6bd1');expect(colors.text).toBe('#c6a5f2');expect(colors.color).toBe('rgb(198, 165, 242)');
  const data=await page.evaluate(scanTheme,true);const matches=[...data.gradientSamples,...data.solidSamples].filter(x=>x.key.startsWith('EM|')&&x.fg==='rgb(198, 165, 242)');expect(matches.length).toBeGreaterThan(0);for(const x of matches)expect(x.min,x.text).toBeGreaterThanOrEqual(x.limit);
 });
}