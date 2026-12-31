'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {firefox}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const {openSyntheticSave,storedGame}=require('../../tests/web45-helpers.cjs');
const BASE=process.env.QA_BASE_URL,OUT=process.env.SHOT_DIR||process.env.QA_REPORT_DIR;
assert(BASE&&new URL(BASE).hostname==='127.0.0.1'&&OUT);
const rows=[],state=p=>p.evaluate(()=>window.TECHNOLOGIE_ONLINE.getState().view?.game);
const expected={m1:['Centre de commandement','+1 ATQ'],m2:['Station nanomédicale','1 PV'],m3:['Bunker orbital','réduit de 1']};
async function inspect(p,button,id,online,row){
 const details=await button.evaluate(e=>{
  const cs=getComputedStyle(e),b=e.getBoundingClientRect(),ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});function rgba(v){ctx.clearRect(0,0,1,1);ctx.fillStyle=v;ctx.fillRect(0,0,1,1);return Array.from(ctx.getImageData(0,0,1,1).data).slice(0,3);}
  const lum=v=>rgba(v).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0),l=[lum(cs.color),lum(cs.backgroundColor)].sort((a,b)=>a-b);
  const accent=rgba(cs.getPropertyValue("--module-accent").trim()),panel=rgba(cs.getPropertyValue("--panel").trim()),bg=rgba(cs.backgroundColor),paintTint=[.24,.35].some(a=>bg.every((v,i)=>Math.abs(v-Math.round(accent[i]*a+panel[i]*(1-a)))<=3));return{paintTint,accent:cs.getPropertyValue('--module-accent').trim(),border:cs.borderTopColor,background:cs.backgroundColor,foreground:cs.color,ratio:(l[1]+.05)/(l[0]+.05),w:b.width,h:b.height,tag:e.tagName,text:e.textContent.trim(),aria:e.getAttribute('aria-label')};
 });
 assert.equal(await button.locator('.installed-module-icon').innerText(),'\u2b21');assert.equal(details.tag,'BUTTON');assert(details.w>0&&details.h>=19&&details.accent.startsWith('#')&&details.paintTint&&details.background!==details.foreground&&details.ratio>=4.5,JSON.stringify(details));
 assert(details.text.includes(expected[id][0])&&details.aria.includes(expected[id][0]));await button.click();
 const modal=p.locator('#modal .info-card-modal:visible');await modal.waitFor({timeout:8000});assert.equal(await modal.locator('h1').innerText(),expected[id][0]);assert((await modal.locator('.card-specific-detail p').innerText()).includes(expected[id][1]));assert.equal(await modal.locator('.info-card-art').count(),1);assert.equal(await modal.locator('.info-card-stats').count(),1);
 await modal.locator('.info-card-footer button').click();await modal.waitFor({state:'hidden',timeout:8000});row.inspections.push({id,online,...details});
}
const fixture=({key})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game;for(const [x,ids] of [[g.p,['m1','m1','m2']],[g.a,['m3']]]){const all=[...x.hand,...x.deck];for(const id of ids){const i=all.indexOf(id);if(i<0)throw Error('Fixture module absent '+id);all.splice(i,1);}const mi=all.findIndex(id=>/^m[1-5]$/.test(id));if(mi>=0)[all[0],all[mi]]=[all[mi],all[0]];x.hand=all.slice(0,4);x.deck=all.slice(4);x.mods=ids;}Object.assign(g,{phase:'main1',reaction:null,stack:[]});localStorage.setItem(key,JSON.stringify(s));};
async function room(host,guest){for(const p of [host,guest]){await p.goto(BASE);await p.locator('[data-online-open]').first().click();await p.waitForFunction(()=>!!document.querySelector('[data-online-action="queue-join"]')&&!document.querySelector('[data-online-action="queue-join"]').disabled);}
 await host.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="helios"]').click();await host.locator('[data-online-action="create"]').click();await host.locator('.online-code').waitFor();const code=(await host.locator('.online-code').innerText()).trim();
 await guest.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="nexus"]').click();await guest.fill('#onlineCodeInput',code);await guest.locator('[data-online-action="join"]').click();await guest.locator('[data-online-action="copy-code"]').waitFor();await guest.locator('[data-online-action="lobby-ready"]').click();await host.locator('[data-online-action="lobby-ready"]').click();await host.waitForFunction(()=>!document.querySelector('[data-online-action="lobby-start"]')?.disabled);await host.locator('[data-online-action="lobby-start"]').click();await guest.locator('.online-card').first().waitFor();
}
(async()=>{const browser=await firefox.launch({headless:true});try{
 for(const [w,h,theme] of [[360,800,'light'],[844,390,'dark'],[1280,800,'light']]){
 const row={mode:'solo',w,h,theme,inspections:[],errors:[]};rows.push(row);const c=await browser.newContext({viewport:{width:w,height:h},colorScheme:theme,hasTouch:w<1000}),p=await c.newPage();p.on('pageerror',e=>row.errors.push(e.message));try{
 await openSyntheticSave(p,BASE,fixture);const before=await storedGame(p);
 for(const immersive of [false,true]){if(immersive){await p.locator('#ux1Toggle').click();await p.waitForFunction(()=>document.body.classList.contains('ux1-immersive'));}
 const btn=p.locator('#fieldSection .installed-module-pill');assert.equal(await btn.count(),3);const handIcon=await p.locator('#handSection [data-card-kind="module"] .foot > span:last-child').first().textContent();assert.equal(handIcon,'\u2b21');assert.equal(await btn.first().locator('.installed-module-icon').innerText(),handIcon);
 assert((await btn.filter({hasText:'Centre de commandement'}).innerText()).includes('×2'));
 for(const [team,id] of [['p','m1'],['p','m2'],['a','m3']]){await inspect(p,p.locator('#fieldSection .installed-module-pill[data-team="'+team+'"][data-card-id="'+id+'"]'),id,false,row);}
 await p.locator('#fieldSection').screenshot({path:path.join(OUT,'solo-'+w+'-'+theme+'-'+(immersive?'immersive':'classic')+'.png')});
 assert.equal(!!(await p.evaluate(()=>document.body.classList.contains('ux1-immersive'))),immersive);
 }
 assert.deepEqual(await storedGame(p),before);assert.deepEqual(row.errors,[]);row.result='PASS';
 }catch(e){row.error=String(e.stack||e);row.result='FAIL';}finally{await c.close();}console.log(JSON.stringify({mode:row.mode,w,h,theme,result:row.result,error:row.error}));}
 const row={mode:'multi',w:360,h:800,theme:'dark',inspections:[],errors:[]};rows.push(row);const cs=[];try{
 const make=async()=>{const c=await browser.newContext({viewport:{width:360,height:800},colorScheme:'dark',hasTouch:true});cs.push(c);const p=await c.newPage();p.on('pageerror',e=>row.errors.push(e.message));return p};
 const h=await make(),g=await make();await room(h,g);const pair=[h,g];for(let i=0;i<42;i++){
 const states=await Promise.all(pair.map(state));if(states.every(s=>s.you.mods.length>0&&s.opp.mods.length>0))break;
 const react=states.findIndex(s=>s?.reaction?.isPriority);if(react>=0){await pair[react].locator('[data-online-action="pass-reaction"]').click();await pair[react].waitForFunction(()=>!window.TECHNOLOGIE_ONLINE.getState().view?.game?.reaction?.isPriority);continue;}
 const active=states.findIndex(s=>s?.yourTurn&&s.canAct);assert(active>=0,'active player');const a=pair[active],b=pair[1-active],s=states[active];
 const idx=s.you.mods.length?-1:s.you.hand.findIndex(c=>c.kind==='module'&&c.cost<=s.you.gold);
 if(idx>=0&&await a.locator('[data-online-action="play-card"][data-index="'+idx+'"]').isEnabled()){
 const card=s.you.hand[idx],handCard=a.locator('[data-online-action="play-card"][data-index="'+idx+'"]');assert.equal(await handCard.locator('.foot > span:last-child').textContent(),'\u2b21');await handCard.click();await b.waitForFunction(id=>window.TECHNOLOGIE_ONLINE.getState().view?.game?.opp.mods.some(c=>c.id===id),card.id);continue;}
 const turn=s.turn;await a.locator('[data-online-action="end-turn"]').click();await b.waitForFunction(t=>window.TECHNOLOGIE_ONLINE.getState().view?.game?.turn>t,turn);
 }
 const before=await state(h);assert(before.you.mods.length&&before.opp.mods.length,'installed modules on both sides in live room');
 for(const immersive of [false,true]){if(immersive){await h.locator('.online-fullscreen-btn').click();await h.waitForFunction(()=>document.documentElement.classList.contains('online-immersive'));}
 const ids=[['self',before.you.mods[0].id],['opp',before.opp.mods[0].id]];const from=row.inspections.length;
 for(const [side,id] of ids)await inspect(h,h.locator('.online-battlefield .installed-module-pill[data-side="'+side+'"][data-card-id="'+id+'"]'),id,true,row);
 assert.notEqual(row.inspections[from].accent,row.inspections[from+1].accent,'two distinct owner faction colours');assert.notEqual(row.inspections[from].background,row.inspections[from+1].background,'two distinct painted faction colours');
 await h.locator('.online-battlefield').screenshot({path:path.join(OUT,'multi-'+(immersive?'immersive':'classic')+'.png')});assert.equal(!!(await h.evaluate(()=>document.documentElement.classList.contains('online-immersive'))),immersive);
 }
 assert.deepEqual((await state(h)).you.mods,before.you.mods);assert.deepEqual((await state(h)).opp.mods,before.opp.mods);assert.deepEqual(row.errors,[]);row.result='PASS';
 }catch(e){row.error=String(e.stack||e);row.result='FAIL';}finally{for(const c of cs)await c.close();}console.log(JSON.stringify({mode:row.mode,result:row.result,error:row.error}));
 }finally{await browser.close();fs.writeFileSync(path.join(OUT,'v25-module-inspect-results.json'),JSON.stringify({browser:'firefox',candidateSha256:process.env.QA_EXPECTED_SHA256,rows},null,2));}if(rows.length!==4||rows.some(r=>r.result!=='PASS'))process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1});
