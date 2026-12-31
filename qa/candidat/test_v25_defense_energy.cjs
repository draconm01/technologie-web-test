
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {firefox}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const {openSyntheticSave,storedGame}=require('../../tests/web45-helpers.cjs');
const {robotFooterAndDefense,defensePresentation}=require('./test_v25_robot_footer_defense.cjs');
const getState=p=>p.evaluate(()=>window.TECHNOLOGIE_ONLINE.getState().view?.game);
async function energyPresentation(p,online,balance,cap){
 const scope=online?'#onlineOverlay ':'#game ';
 assert.equal(await p.locator(scope+'.section-title .energy-summary,'+scope+'.section-title .hand-energy-monitor').count(),0,'no energy summary in hand title');assert.equal(await p.locator('#handHintToggle').count(),0,'no redundant hand disclosure');
 const base=p.locator(scope+'.base-station.friendly:visible');await base.waitFor({state:'visible',timeout:5000});
 const r=await base.evaluate(e=>{const box=x=>x.getBoundingClientRect().toJSON(),b=box(e),shown=x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden'&&box(x).width>0&&box(x).height>0,value=[...e.querySelectorAll('.ux2b-energy')].find(shown),pips=[...e.querySelectorAll('.base-energy-pips .energy-segment')].filter(shown);return {value:value.textContent,caption:value.getAttribute('aria-label'),box:b,pips:pips.map(x=>({rect:box(x),on:x.classList.contains('on'),temp:x.classList.contains('temp')})),vp:[innerWidth,innerHeight],oldText:[...document.querySelectorAll('.section-title')].some(x=>x.textContent.includes('Touchez plusieurs cartes pour les sélectionner'))};});
 assert.equal(r.value,'⚡ '+balance+'/'+cap);assert.equal(r.caption,'Énergie du joueur : '+balance+' disponibles, capacité permanente '+cap);assert.equal(r.pips.length,cap+(balance>cap?1:0));assert.equal(r.pips.filter(x=>x.on).length,Math.min(balance,cap));assert.equal(r.pips.filter(x=>x.temp).length,balance>cap?1:0);assert(!r.oldText);
 assert(r.box.width>0&&r.box.height>0&&r.box.left>=-1&&r.box.right<=r.vp[0]+1,'base fits width '+JSON.stringify(r));assert(r.pips.every(x=>x.rect.width>0&&x.rect.height>0&&x.rect.left>=r.box.left-1&&x.rect.right<=r.box.right+1&&x.rect.top>=r.box.top-1&&x.rect.bottom<=r.box.bottom+1),'base pips fit '+JSON.stringify(r));return r;
}
async function energyDisclosure(p,balance,cap){
 const banner=p.locator('#ux2bEnergyToggle'),meter=banner.locator('.energy-summary'),panel=p.locator('#energySection');
 if(await banner.getAttribute('aria-expanded')==='true')await banner.click();
 assert.equal(await banner.getAttribute('aria-expanded'),'false');assert(await meter.isVisible());assert(!(await panel.isVisible()));
 const closed=await meter.evaluate(e=>{const box=x=>x.getBoundingClientRect().toJSON();return {text:e.querySelector('.energy-summary-value').textContent,pips:[...e.querySelectorAll('.energy-segment')].map(x=>({on:x.classList.contains('on'),temp:x.classList.contains('temp'),rect:box(x)})),rect:box(e),banner:box(e.closest('button'))};});
 assert.equal(closed.text,'⚡ '+balance+'/'+cap);assert.equal(closed.pips.length,cap+(balance>cap?1:0));assert.equal(closed.pips.filter(x=>x.on).length,Math.min(balance,cap));assert(closed.pips.every(x=>x.rect.width>0&&x.rect.height>0&&x.rect.left>=closed.banner.left-1&&x.rect.right<=closed.banner.right+1&&x.rect.top>=closed.banner.top-1&&x.rect.bottom<=closed.banner.bottom+1));
 await banner.click();assert.equal(await banner.getAttribute('aria-expanded'),'true');assert.equal(await meter.count(),0);assert(await panel.isVisible());assert.equal(await panel.locator('.treasury').count(),2);
 await banner.click();assert.equal(await banner.getAttribute('aria-expanded'),'false');assert(await meter.isVisible());assert(!(await panel.isVisible()));return closed;
}
async function soloEnergy(browser,base,out){
 const rows=[];
 for(const [width,height,theme] of [[320,568,'light'],[844,390,'dark']]){
  const c=await browser.newContext({viewport:{width,height},colorScheme:theme,hasTouch:true}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  try{
   await openSyntheticSave(p,base,({key})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game;Object.assign(g,{phase:'main1',reaction:null,stack:[],turn:4});const uid=++g.uid;Object.assign(g.p,{hand:['n2','m1','t3'],gold:5,goldMax:5,units:[{uid,id:'n2',atk:2,hp:3,dmg:0,entered:0,bonus:0,exhaust:false}]});g.a.gold=0;localStorage.setItem(key,JSON.stringify(s));});
   const before=await storedGame(p),normal=await energyPresentation(p,false,before.p.gold,before.p.goldMax),bannerBefore=await energyDisclosure(p,before.p.gold,before.p.goldMax);
   assert.equal(await p.locator('#handHintToggle').count(),0);
   await p.locator('#ux1Toggle').click();await p.waitForFunction(()=>document.body.classList.contains('ux1-immersive'));const immersive=await energyPresentation(p,false,before.p.gold,before.p.goldMax);
   assert(immersive.box.top>=-1&&immersive.box.bottom<=height+1,'base meter visible in immersion');
   await p.locator('#handSection [data-act="hand"][data-i="0"]').click();await p.locator('[data-act="playselected"]').click();await p.waitForTimeout(1000);const after=await storedGame(p);assert(after.p.gold<before.p.gold);const spent=await energyPresentation(p,false,after.p.gold,after.p.goldMax);
   await p.screenshot({path:path.join(out,'hand-energy-'+width+'-'+theme+'.png')});await p.locator('#ux1Toggle').click();await p.waitForFunction(()=>!document.body.classList.contains('ux1-immersive'));const bannerAfter=await energyDisclosure(p,after.p.gold,after.p.goldMax);await p.locator('#ux2bEnergyToggle').screenshot({path:path.join(out,'energy-banner-'+width+'-'+theme+'.png')});await p.locator('[data-act="combat"]').click();const all=p.locator('[data-act="allattack"]');assert.equal(await all.innerText(),'Sélectionner tous les attaquants');await all.click();assert.match(await p.locator('[data-act="attack"]').innerText(),/Valider le\(s\) attaquant\(s\)/);await p.locator('[data-act="clearattack"]').click();assert.match(await p.locator('[data-act="attack"]').innerText(),/Valider sans unité\(s\)/);assert.deepEqual(errors,[]);rows.push({mode:'solo-energy',width,height,theme,normal,immersive,spent,bannerBefore,bannerAfter,result:'PASS',errors});
  }finally{await c.close()}
 }
 return rows;
}
async function room(h,g,base){
 for(const p of [h,g]){await p.goto(base);await p.locator('[data-online-open]').first().click();await p.waitForFunction(()=>!!document.querySelector('[data-online-action="queue-join"]')&&!document.querySelector('[data-online-action="queue-join"]').disabled);}
 await h.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="helios"]').click();await h.locator('[data-online-action="create"]').click();await h.locator('.online-code').waitFor();const code=(await h.locator('.online-code').innerText()).trim();
 await g.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="nexus"]').click();await g.fill('#onlineCodeInput',code);await g.locator('[data-online-action="join"]').click();await g.locator('[data-online-action="copy-code"]').waitFor();await g.locator('[data-online-action="lobby-ready"]').click();await h.locator('[data-online-action="lobby-ready"]').click();await h.waitForFunction(()=>!document.querySelector('[data-online-action="lobby-start"]')?.disabled);await h.locator('[data-online-action="lobby-start"]').click();await g.locator('.online-card').first().waitFor();
}
async function onlineDefenseEnergy(browser,base,out){
 const contexts=[],errors=[],energy=[],rows=[];
 try{
  for(const [width,height,theme] of [[844,390,'light'],[360,800,'dark']]){
   const c=await browser.newContext({viewport:{width,height},colorScheme:theme,hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));contexts.push(c);rows.push(p);
  }
  await room(...rows,base);
  let defending=null,attacking=null;
  for(let turn=0;turn<36;turn++){
   const states=await Promise.all(rows.map(getState));const ix=states.findIndex(g=>g?.yourTurn&&g.canAct);assert(ix>=0,'active player');const a=rows[ix],b=rows[1-ix],g=states[ix],opp=states[1-ix];
   energy.push(await energyPresentation(a,true,g.you.gold,g.you.goldMax));
   const ready=g.you.units.find(u=>u.canAttack&&!String(u.ability||'').includes('fly')),block=opp.you.units.find(u=>!u.exhaust);
   if(ready&&block&&g.canAttack){
    await a.locator('[data-online-action="choose-attack"]').click();assert.equal(await a.locator('[data-online-action="all-attack"]').innerText(),'Sélectionner tous les attaquants');await a.locator('[data-online-action="toggle-attack"][data-uid="'+ready.uid+'"]').click();await a.locator('[data-online-action="declare-attack"]').click();
    for(let n=0;n<12;n++){
     const bs=await Promise.all(rows.map(getState));if(bs[1-ix]?.phase==='block'){defending=b;attacking=a;break;}
     const j=bs.findIndex(s=>s?.phase==='reaction'&&s.reaction?.isPriority);if(j>=0)await rows[j].locator('[data-online-action="pass-reaction"]').click();await a.waitForTimeout(300);
    }
    if(defending)break;throw Error('declared attack did not reach defense');
   }
   const index=g.you.hand.findIndex(c=>c.kind==='unit'&&c.cost<=g.you.gold&&!String(c.ability||'').includes('fly'));if(index>=0){
    const l=a.locator('[data-online-action="play-card"][data-index="'+index+'"]');if(await l.isEnabled()){await l.click();await a.waitForFunction(old=>window.TECHNOLOGIE_ONLINE.getState().view?.game?.you.units.length>old,g.you.units.length);await a.waitForTimeout(900);const now=await getState(a);energy.push(await energyPresentation(a,true,now.you.gold,now.you.goldMax));assert(now.you.gold<g.you.gold);}
   }
   const t=g.turn;await a.locator('[data-online-action="end-turn"]').click();await b.waitForFunction(t=>window.TECHNOLOGIE_ONLINE.getState().view?.game?.turn>t,t);
  }
  assert(defending,'reachable defense phase with available units');const normal=await defensePresentation(defending,true,false,'Valider sans bloqueur(s)');
  assert.equal(await attacking.locator('[data-online-action="submit-blocks"]').count(),0);assert.equal(await attacking.locator('.game-info-message:visible').count(),0);
  const option=defending.locator('[data-online-action="assign-block"]').first();await option.click();await defensePresentation(defending,true,false,'Valider votre défense');
  await defending.locator('.online-fullscreen-btn').click();await defending.waitForFunction(()=>document.documentElement.classList.contains('online-immersive'),null,{timeout:5000});
  const drawer=defending.locator('.online-fs-info');await defending.waitForFunction(()=>document.querySelector('.online-fs-info')?.open&&document.querySelector('.online-fs-info [data-online-action="submit-blocks"]'));assert.equal((await drawer.locator('[data-online-action="submit-blocks"]').innerText()).replace(/^🛡\s*/,''),'Valider votre défense');await drawer.locator('summary').click();const assigned=await defensePresentation(defending,true,true,'Valider votre défense'),st=await getState(defending);const meter=await energyPresentation(defending,true,st.you.gold,st.you.goldMax);
  await defending.screenshot({path:path.join(out,'online-defense-energy.png')});
  await defending.locator('[data-online-action="submit-blocks"]').click();await defending.waitForFunction(()=>window.TECHNOLOGIE_ONLINE.getState().view?.game?.phase!=='block',null,{timeout:8000});assert.deepEqual(errors,[]);
  return {mode:'multiplayer',normal,assigned,meter,energyChecks:energy.length,result:'PASS',errors};
 }finally{for(const c of contexts)await c.close()}
}
module.exports={soloEnergy,onlineDefenseEnergy};
if(require.main===module)(async()=>{const base=process.env.QA_BASE_URL,out=process.env.QA_REPORT_DIR;assert(base&&new URL(base).hostname==='127.0.0.1'&&out);const b=await firefox.launch({headless:true}),rows=[];try{for(const [name,fn] of [['defense-solo',robotFooterAndDefense],['energy-solo',soloEnergy],['defense-energy-online',onlineDefenseEnergy]].filter(([name])=>(name!=='defense-solo'||process.env.QA_V25_SKIP_SOLO_DEFENSE!=='1')&&(process.env.QA_V25_ENERGY_SOLO_ONLY!=='1'||name==='energy-solo'))){try{const result=await fn(b,base,out);rows.push(...(Array.isArray(result)?result:[result]));console.log(name,'PASS');}catch(e){rows.push({mode:name,result:'FAIL',error:String(e.stack||e)});console.error(name,String(e.stack||e));}}}finally{await b.close();fs.writeFileSync(path.join(out,'defense-energy-results.json'),JSON.stringify({browser:'firefox',candidateSha256:process.env.QA_EXPECTED_SHA256,rows},null,2));}if(rows.some(r=>r.result!=='PASS'))process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1;});

