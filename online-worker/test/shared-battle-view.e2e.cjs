// Recette UI deux navigateurs : salon privé par code + début de partie en ligne.
const path = require('path');
const os = require('os');
const fs = require('fs');
const { firefox }=require(process.env.PLAYWRIGHT_CORE_PATH||"playwright-core");
const assert = require('node:assert/strict');
const BASE = process.env.QA_BASE_URL; assert(BASE && new URL(BASE).hostname==='127.0.0.1','Local Worker fixture required');
const OUT = process.env.SHOT_DIR || path.join(os.tmpdir(), 'technologie-e2e');
fs.mkdirSync(OUT, { recursive: true });

async function waitHome(page) {
  await page.goto(BASE, { waitUntil: 'load' });
  await page.locator('.home-modal .home-menu').waitFor({ state: 'visible', timeout: 15000 });
  await page.locator('[data-online-open]').first().waitFor({ state: 'visible', timeout: 5000 });
}
async function openOnline(page) {
  await page.locator('[data-online-open]').first().click();
  await page.locator('#onlineOverlay:not(.hidden)').waitFor({ state: 'visible', timeout: 5000 });
}
async function waitLobbyReady(page) {
  await page.waitForFunction(() => {
    const b = document.querySelector('[data-online-action="queue-join"]');
    return !!b && !b.disabled && document.querySelector('.online-pseudo')?.innerText && !/Connexion/.test(document.querySelector('.online-pseudo').innerText);
  }, null, { timeout: 10000 });
}
async function pickFaction(page, target, faction) {
  await page.locator('[data-online-action="pick-faction"][data-target="' + target + '"][data-faction="' + faction + '"]').click();
}
async function createRoom(page, faction) {
  await openOnline(page);
  await waitLobbyReady(page);
  if (faction) await pickFaction(page, 'home', faction);
  await page.locator('[data-online-action="create"]').click();
  await page.locator('.online-code').waitFor({ state: 'visible', timeout: 10000 });
  return (await page.locator('.online-code').innerText()).trim();
}
async function joinRoom(page, code, faction) {
  await openOnline(page);
  await waitLobbyReady(page);
  if (faction) await pickFaction(page, 'home', faction);
  await page.fill('#onlineCodeInput', code);
  await page.locator('[data-online-action="join"]').click();
  await page.locator('[data-online-action="copy-code"]').waitFor({ state: 'visible', timeout: 10000 });
}
async function gameState(page) {
  return page.evaluate(() => window.TECHNOLOGIE_ONLINE.getState().view?.game || null);
}
async function resolveReactions(hostPage, guestPage) {
  for (let i = 0; i < 10; i++) {
    const h = await gameState(hostPage);
    if (!h || h.phase !== 'reaction') return;
    const g = await gameState(guestPage);
    if (h.reaction && h.reaction.isPriority) await hostPage.locator('[data-online-action="pass-reaction"]').click();
    else if (g && g.reaction && g.reaction.isPriority) await guestPage.locator('[data-online-action="pass-reaction"]').click();
    else throw new Error('Aucun joueur prioritaire en réaction');
    await hostPage.waitForTimeout(280);
  }
  throw new Error('Réaction non résolue');
}

const rows=[];let profiles=[];
const flight=async (page,layout,text)=>{
 await waitHome(page); await page.locator('.home-menu [data-act="settings"]').click();
 await page.locator('[data-key="layout"][data-value="'+layout+'"]').click();
 await page.locator('[data-key="text"][data-value="'+text+'"]').click();
 await waitHome(page);
 const prefs=await page.evaluate(()=>({classes:document.body.className,theme:document.documentElement.dataset.themeEffective}));
 assert(prefs.classes.includes('ui-'+layout));
 assert.equal(prefs.classes.includes('ui-text-large'),text==='large');assert.equal(prefs.classes.includes('ui-text-xlarge'),text==='xlarge');
};
const observe=async(page,online)=>page.evaluate(online=>{
 const field=document.querySelector(online?'.online-battlefield':'#fieldSection');const hand=document.querySelector(online?'.online-terrain .hand':'#handSection');const phase=document.querySelector(online?'.online-phase':'#phaseSection');
 if(!field||!hand||!phase)throw Error('Missing battle view');
 const rect=e=>e.getBoundingClientRect().toJSON();const css=e=>getComputedStyle(e);const cards=[...hand.querySelectorAll('.hand-slot > button.card')];
 const info=cards.map(card=>{const slot=card.parentElement;const title=card.querySelector('.title-row strong,.ct strong');const art=card.querySelector('.art');const type=card.querySelector('.ct em');const desc=card.querySelector('.ct p');const cost=card.querySelector('.cost');const foot=card.querySelector('.foot');const visible=e=>!!e&&css(e).display!=='none'&&css(e).visibility!=='hidden'&&rect(e).width>0&&rect(e).height>0;const badges=card.querySelector('.ability-badges');const parts=[art,title,type,desc,cost,foot,badges];const inside=e=>{if(!visible(e))return null;const a=rect(e),b=rect(card);return a.width>0&&a.height>0&&a.left>=b.left-2&&a.right<=b.right+2&&a.top>=b.top-2&&a.bottom<=b.bottom+2};return {natural:[card.offsetWidth,card.offsetHeight],visual:rect(card),art:[art?.offsetWidth,art?.offsetHeight],font:[title,type,desc].map(e=>e?css(e).fontSize:null),scale:parseFloat(slot.style.getPropertyValue('--ux1-card-scale'))||1,base:[parseFloat(slot.style.getPropertyValue('--ux1-base-w'))||card.offsetWidth,parseFloat(slot.style.getPropertyValue('--ux1-base-h'))||card.offsetHeight],inside:parts.map(inside),visibility:parts.map(visible),content:parts.map(e=>e?.textContent??null),title:title?.textContent};});
 const baseNodes=[...document.querySelectorAll(online?'#onlineOverlay .base-station':'#game .base-station')].filter(e=>e.getClientRects().length).sort((a,b)=>Number(a.classList.contains('friendly'))-Number(b.classList.contains('friendly')));const baseFacts=baseNodes.map(base=>{const box=rect(base),live=e=>!!e&&e.getClientRects().length>0&&rect(e).width>0&&rect(e).height>0&&css(e).visibility!=='hidden';const within=e=>{if(!live(e))return false;const b=rect(e);return b.left>=box.left-2&&b.right<=box.right+2&&b.top>=box.top-2&&b.bottom<=box.bottom+2};const one=sel=>[...base.querySelectorAll(sel)].filter(live);const energy=one('.ux2b-energy'),life=one('.base-life'),pips=one('.base-energy-pips .energy-segment'),shield=one('.ux2b-shield');return {energy:energy.map(e=>e.textContent),life:life.map(e=>e.textContent),pips:pips.map(e=>e.className),shield:shield.map(e=>e.textContent),fits:[...energy,...life,...pips,...shield].every(within)};});return {baseFacts,theme:document.documentElement.dataset.themeEffective,html:document.documentElement.className,body:document.body.className,immersive:online?window.TECHNOLOGIE_ONLINE.getState().immersive.active:document.body.classList.contains('ux1-immersive'),field:rect(field),hand:rect(hand),phase:rect(phase),auxiliary:[...field.children].filter(e=>e.id==='combatFx').map(e=>({id:e.id,ariaHidden:e.getAttribute('aria-hidden'),position:css(e).position})),structure:[...field.children].filter(e=>e.id!=='combatFx').map(e=>e.matches('.base-station')?'base':e.matches('.belt')?'belt':e.matches('.central')?'center':e.tagName),bases:baseNodes.length,rows:field.querySelectorAll('.creatures').length,cards:info,viewport:[innerWidth,innerHeight]};
},online);
function assertMode(n,m,label){assert(n.cards.length>=7&&m.cards.length===n.cards.length,label+' hand size');assert(m.immersive,label+' immersion active');assert.equal(n.bases,2);assert.equal(n.rows,2);assert.equal(n.baseFacts.length,2);assert.equal(m.baseFacts.length,2);for(let i=0;i<2;i++){const a=n.baseFacts[i],b=m.baseFacts[i];assert.equal(a.energy.length,1,label+' normal energy visible '+i);assert.equal(b.energy.length,1,label+' immersed energy visible '+i);assert.equal(a.life.length,1);assert.equal(b.life.length,1);assert.deepEqual(b.energy,a.energy,label+' same energy '+i);assert.deepEqual(b.life,a.life,label+' same life '+i);assert.deepEqual(b.pips,a.pips,label+' same energy pips '+i);assert.deepEqual(b.shield,a.shield,label+' same shield '+i);assert(b.fits,label+' base metrics fit '+i);}assert.deepEqual(n.structure,['belt','center','belt'],label+' normal header bases moved');assert.deepEqual(m.structure,['base','belt','center','belt','base'],label+' immersive board architecture');for(let i=0;i<n.cards.length;i++){const a=n.cards[i],b=m.cards[i];assert.deepEqual(b.natural,a.natural,label+' native dimensions '+i);assert.deepEqual(b.font,a.font,label+' native fonts '+i);assert.deepEqual(b.art,a.art,label+' native art '+i);assert.equal(b.title,a.title,label+' identity '+i);assert(b.scale>0&&b.scale<=1,label+' scale '+i);assert(Math.abs(b.visual.width/b.base[0]-b.scale)<.03&&Math.abs(b.visual.height/b.base[1]-b.scale)<.03,label+' proportional scale '+i);assert(b.visual.top>=m.hand.top-3&&b.visual.bottom<=m.hand.bottom+3,label+' vertical fit '+i);assert.deepEqual(b.visibility,a.visibility,label+' same visible information '+i);assert.deepEqual(b.content,a.content,label+' same information '+i);assert(b.inside.every(x=>x===true||x===null),label+' visible card content fits '+i+' '+JSON.stringify(b.inside));}if(m.viewport[0]<=m.viewport[1]){assert(m.phase.top>=m.hand.bottom-3,label+' portrait commands below hand');assert(m.field.bottom<=m.hand.top+2,label+' portrait board above hand');assert(m.phase.bottom<=m.viewport[1]+2,label+' portrait controls in viewport');}else assert(m.phase.left>=m.field.right-3,label+' terrain and controls side by side');assert(m.hand.bottom<=m.viewport[1]+2,label+' bottom in viewport');}
(async()=>{const browser=await firefox.launch({headless:true});try{
 const landscape=[390,320].flatMap(height=>['light','dark'].flatMap(theme=>['compact','normal','comfort'].flatMap(layout=>['normal','large','xlarge'].map(text=>({width:844,height,theme,layout,text,portrait:false})))));
const portrait=[...['light','dark'].flatMap(theme=>['compact','normal','comfort'].flatMap(layout=>['normal','large','xlarge'].map(text=>({width:360,height:800,theme,layout,text,portrait:true})))),...['light','dark'].flatMap(theme=>['compact','normal','comfort'].map(layout=>({width:320,height:568,theme,layout,text:'xlarge',portrait:true})))];
const scope=process.env.QA_SHARED_BATTLE_SCOPE||'all';assert(['all','portrait','landscape-smoke','probe','targeted'].includes(scope));profiles=scope==='all'?[...landscape,...portrait]:scope==='portrait'?portrait:scope==='targeted'?[...portrait,landscape[0],landscape.at(-1)]:scope==='landscape-smoke'?[landscape[0],landscape.at(-1)]:[portrait[0],portrait.at(-1)];
for(const {width,height,theme,layout,text,portrait:isPortrait} of profiles){
 const row={width,height,theme,layout,text,portrait:isPortrait,errors:[]};rows.push(row);const contexts=[];const make=async()=>{const c=await browser.newContext({viewport:{width,height},hasTouch:true,deviceScaleFactor:1,colorScheme:theme,...(isPortrait?{userAgent:'Mozilla/5.0 (Android 13; Mobile; rv:140.0) Gecko/140.0 Firefox/140.0'}:{})});contexts.push(c);const p=await c.newPage();p.on('pageerror',e=>row.errors.push(e.message));if(isPortrait)await p.addInitScript(()=>{window.__orientationLocks=[];if(screen.orientation)Object.defineProperty(screen.orientation,'lock',{configurable:true,value:mode=>{window.__orientationLocks.push(mode);return Promise.resolve()}});Object.defineProperty(Element.prototype,'requestFullscreen',{configurable:true,value:()=>Promise.reject(new Error('QA native fullscreen unsupported'))});});return p;};
 try{const solo=await make(),host=await make(),guest=await make();await flight(solo,layout,text);await flight(host,layout,text);await waitHome(guest);
 await solo.locator('.home-menu [data-act="new"]').click();await solo.locator('.secondary-page-modal [data-act="faction"][data-id="helios"]').click();await solo.locator('.secondary-page-modal [data-act="start"]').click();await solo.locator('#fieldSection').waitFor();
 const code=await createRoom(host,'helios');await joinRoom(guest,code,'nexus');await guest.locator('[data-online-action="lobby-ready"]').click();await host.locator('[data-online-action="lobby-ready"]').click();await host.waitForFunction(()=>!document.querySelector('[data-online-action="lobby-start"]')?.disabled);await host.locator('[data-online-action="lobby-start"]').click();await host.locator('.online-card').first().waitFor();
 row.normalSolo=await observe(solo,false);row.normalMulti=await observe(host,true);assert.equal(row.normalSolo.theme,theme);assert.equal(row.normalMulti.theme,theme);assert.deepEqual(row.normalSolo.structure,row.normalMulti.structure,'same board structure');assert.deepEqual(row.normalSolo.structure,['belt','center','belt']);assert(row.normalSolo.auxiliary.every(a=>a.id==='combatFx'&&a.ariaHidden==='true'&&['absolute','fixed'].includes(a.position)),'non-layout visual effects only');assert.equal(row.normalMulti.auxiliary.length,0);
 await solo.locator('#ux1Toggle').click();await host.locator('.online-fullscreen-btn').click();await solo.waitForFunction(()=>document.body.classList.contains('ux1-immersive'));await host.waitForFunction(()=>window.TECHNOLOGIE_ONLINE.getState().immersive.active);await solo.waitForFunction(()=>document.body.classList.contains('ux1-scale-cards'));await host.waitForFunction(()=>document.documentElement.classList.contains('online-native-card-scale'));await solo.waitForTimeout(300);await host.waitForTimeout(300);row.immersiveSolo=await observe(solo,false);row.immersiveMulti=await observe(host,true);
 await solo.screenshot({path:OUT+'/'+width+'x'+height+'-'+theme+'-'+layout+'-'+text+'-solo.png'});await host.screenshot({path:OUT+'/'+width+'x'+height+'-'+theme+'-'+layout+'-'+text+'-multi.png'});assertMode(row.normalSolo,row.immersiveSolo,'solo');assertMode(row.normalMulti,row.immersiveMulti,'multi');assert.deepEqual(row.immersiveSolo.structure,row.immersiveMulti.structure,'same immersive board architecture');
 const comparable=r=>({natural:r.cards[0].natural,font:r.cards[0].font,art:r.cards[0].art});assert.deepEqual(comparable(row.normalSolo),comparable(row.normalMulti),'same base card dimensions and fonts');
 if(isPortrait){for(const [p,online] of [[solo,false],[host,true]]){if(layout==='compact'&&text==='normal'&&theme==='light'){await p.setViewportSize({width:800,height:360});await p.waitForFunction(o=>o?document.documentElement.classList.contains('online-immersive'):document.body.classList.contains('ux1-immersive'),online);await p.waitForTimeout(300);await p.setViewportSize({width,height});await p.waitForTimeout(300);assert(await p.evaluate(o=>o?document.documentElement.classList.contains('online-immersive'):document.body.classList.contains('ux1-immersive'),online),'rotation retains immersion');}assert.deepEqual(await p.evaluate(()=>window.__orientationLocks),[],'no orientation lock');const toggle=p.locator(online?'.online-fullscreen-btn':'#ux1Toggle');await toggle.click();await p.waitForFunction(o=>o?!document.documentElement.classList.contains('online-immersive'):!document.body.classList.contains('ux1-immersive'),online);assert.equal(await toggle.getAttribute('aria-pressed'),'false');}}assert.deepEqual(row.errors,[]);row.result='PASS';
 }catch(e){row.result='FAIL';row.error=String(e.stack||e);}finally{for(const c of contexts)await c.close();}
 console.log(JSON.stringify({height,theme,layout,text,result:row.result,error:row.error}));fs.writeFileSync(path.join(OUT,'comparison-results.json'),JSON.stringify({browser:'firefox',candidateSha256:process.env.QA_EXPECTED_SHA256,rows},null,2));
 }
}finally{await browser.close()};if(rows.length!==profiles.length||rows.some(r=>r.result!=='PASS'))process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1});