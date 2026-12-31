'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {firefox}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const {openSyntheticSave,storedGame}=require('../../tests/web45-helpers.cjs');
const BASE=process.env.QA_BASE_URL,OUT=process.env.SHOT_DIR||process.env.QA_REPORT_DIR;assert(BASE&&new URL(BASE).hostname==='127.0.0.1'&&OUT);
const rows=[],state=p=>p.evaluate(()=>window.TECHNOLOGIE_ONLINE.getState().view?.game);
const fixture=({key})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game,uid=g.uid;g.uid=uid+4;Object.assign(g,{turn:2,phase:'main1',reaction:null,stack:[]});g.p.turns=2;g.a.turns=2;const unit=(u,entered,exhaust=false)=>({uid:u,id:'n2',atk:2,hp:3,dmg:0,entered,bonus:0,exhaust});g.p.units=[unit(uid+1,1),unit(uid+2,1,true),unit(uid+3,2)];g.a.units=[unit(uid+4,1)];localStorage.setItem(key,JSON.stringify(s));};
async function room(host,guest){for(const p of [host,guest]){await p.goto(BASE);await p.locator('[data-online-open]').first().click();await p.waitForFunction(()=>!!document.querySelector('[data-online-action="queue-join"]')&&!document.querySelector('[data-online-action="queue-join"]').disabled);}
 await host.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="helios"]').click();await host.locator('[data-online-action="create"]').click();await host.locator('.online-code').waitFor();const code=(await host.locator('.online-code').innerText()).trim();
 await guest.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="nexus"]').click();await guest.fill('#onlineCodeInput',code);await guest.locator('[data-online-action="join"]').click();await guest.locator('[data-online-action="copy-code"]').waitFor();await guest.locator('[data-online-action="lobby-ready"]').click();await host.locator('[data-online-action="lobby-ready"]').click();await host.waitForFunction(()=>!document.querySelector('[data-online-action="lobby-start"]')?.disabled);await host.locator('[data-online-action="lobby-start"]').click();await guest.locator('.online-card').first().waitFor();
}

(async()=>{const browser=await firefox.launch({headless:true});try{
 for(const [w,h,theme,immersive] of [[360,800,'light',false],[320,568,'dark',true],[1280,800,'light',false],[844,390,'dark',true]]){
 const row={mode:'solo',w,h,theme,immersive,checks:[],errors:[]};rows.push(row);const c=await browser.newContext({viewport:{width:w,height:h},colorScheme:theme,hasTouch:w<1000}),p=await c.newPage();p.on('pageerror',e=>row.errors.push(e.message));try{
 await openSyntheticSave(p,BASE,fixture);const before=await storedGame(p),[ready,engaged,arrival]=before.p.units.map(u=>u.uid),enemy=before.a.units[0].uid;
 if(immersive){await p.locator('#ux1Toggle').click();await p.waitForFunction(()=>document.body.classList.contains('ux1-immersive'));}
 const unit=(team,uid)=>p.locator('#fieldSection [data-act="unit"][data-team="'+team+'"][data-uid="'+uid+'"]');
 for(const [name,team,uid,carry,toggle] of [['ready','p',ready,true,false],['engaged','p',engaged,false,false],['arrival','p',arrival,false,false],['enemy','a',enemy,false,false],['deselected','p',ready,false,true]]){
 const card=unit(team,uid);await card.click();assert(await card.evaluate(e=>e.classList.contains('marked')),'passive mark before attack');if(toggle){await card.click();assert(!(await card.evaluate(e=>e.classList.contains('marked'))),'second tap clears passive mark');}
 await p.locator('[data-act="combat"]').click();const btn=p.locator('[data-act="attack"]');await btn.waitFor({state:'visible'});const label=await btn.innerText();assert(label.includes(carry?'Valider le(s) attaquant(s)':'Valider sans unité(s)'),name+' label '+label);
 assert.equal(await p.locator('#fieldSection button.terrain-card.marked').count(),carry?1:0,'no stale unit highlight');assert.equal(await p.locator('#selectedUnitBar').count(),0,'passive card action closed');
 if(carry){assert((await card.getAttribute('aria-label')).includes('Attaquant sélectionné'));await btn.click();await p.locator('#attackConfirmTitle').waitFor({state:'visible'});assert.equal(await p.locator('.combat-summary span b').first().innerText(),'1');await p.locator('#modal [data-act="cancelattack"]:visible').last().click();await p.locator('#attackConfirmTitle').waitFor({state:'hidden'});assert((await btn.innerText()).includes('Valider le(s) attaquant(s)'));await card.click();assert((await btn.innerText()).includes('Valider sans unité(s)'));assert.equal(await p.locator('#fieldSection button.terrain-card.marked').count(),0); }
 const saved=await storedGame(p);assert.equal(saved.phase,'select_attack');assert.deepEqual(saved.p.units,before.p.units);assert.deepEqual(saved.a.units,before.a.units);assert.equal(saved.p.hp,before.p.hp);assert.equal(saved.a.hp,before.a.hp);
 row.checks.push({name,carry,label,confirmed:false});await p.locator('[data-act="backattack"]').click();await p.locator('[data-act="combat"]').waitFor({state:'visible'});
 }
 assert.equal(!!(await p.evaluate(()=>document.body.classList.contains('ux1-immersive'))),immersive);assert.deepEqual(row.errors,[]);row.result='PASS';
 }catch(e){row.error=String(e.stack||e);row.result='FAIL';}finally{await c.close();}console.log(JSON.stringify({mode:row.mode,w,h,theme,immersive,result:row.result,error:row.error}));}
 const row={mode:'multi',w:360,h:800,theme:'dark',checks:[],errors:[]};rows.push(row);const cs=[];try{
 const make=async()=>{const c=await browser.newContext({viewport:{width:360,height:800},colorScheme:'dark',hasTouch:true});cs.push(c);const p=await c.newPage();p.on('pageerror',e=>row.errors.push(e.message));return p};
 const h=await make(),g=await make();await room(h,g);const pair=[h,g];let actor,receiver,readyUid,enemyUid,arrivalUid;
 for(let i=0;i<42;i++){
 const ss=await Promise.all(pair.map(state)),ix=ss.findIndex(s=>s?.yourTurn&&s.canAct);assert(ix>=0,'active player');actor=pair[ix];receiver=pair[1-ix];const s=ss[ix];
 const ready=s.you.units.find(u=>u.canAttack),enemy=s.opp.units[0],arrival=s.you.units.find(u=>!u.canAttack&&!u.exhaust);
 if(ready&&enemy&&arrival){readyUid=ready.uid;enemyUid=enemy.uid;arrivalUid=arrival.uid;break;}
 const idx=s.you.hand.findIndex(c=>c.kind==='unit'&&c.cost<=s.you.gold&&!String(c.ability||'').includes('haste'));
 if(idx>=0&&await actor.locator('[data-online-action="play-card"][data-index="'+idx+'"]').isEnabled()){
 const size=s.you.units.length;await actor.locator('[data-online-action="play-card"][data-index="'+idx+'"]').click();await actor.waitForFunction(n=>window.TECHNOLOGIE_ONLINE.getState().view?.game?.you.units.length>n,size);continue;}
 const turn=s.turn;await actor.locator('[data-online-action="end-turn"]').click();await receiver.waitForFunction(t=>window.TECHNOLOGIE_ONLINE.getState().view?.game?.turn>t,turn);
 }
 assert(Number.isSafeInteger(readyUid)&&Number.isSafeInteger(enemyUid)&&Number.isSafeInteger(arrivalUid),'live room has ready, arrival and enemy units');
 const before=await state(actor);
 for(const immersive of [false,true]){if(immersive){await actor.locator('.online-fullscreen-btn').click();await actor.waitForFunction(()=>document.documentElement.classList.contains('online-immersive'));}
 const card=(side,uid)=>actor.locator('.online-terrain-card[data-online-action="preselect-attack"][data-side="'+side+'"][data-uid="'+uid+'"]'),ready=card('self',readyUid),arr=card('self',arrivalUid),enemy=card('opp',enemyUid);const marked=()=>actor.locator('.online-terrain-card.marked').count();
 for(const kind of ['ready','deselected','arrival','enemy']){
 await ready.click();assert.equal(await marked(),1);assert((await ready.getAttribute('aria-label')).includes('présélectionnée'));
 if(kind==='deselected')await ready.click();if(kind==='arrival')await arr.click();if(kind==='enemy')await enemy.click();
 assert.equal(await marked(),kind==='ready'?1:0);
 await actor.locator('[data-online-action="choose-attack"]').click();const carry=kind==='ready',btn=actor.locator('[data-online-action="'+(carry?'declare-attack':'pass-combat')+'"]');assert((await btn.innerText()).includes(carry?'Valider le(s) attaquant(s)':'Valider sans unité(s)'));assert.equal(await marked(),carry?1:0);
 if(carry){const actual=actor.locator('.online-terrain-card[data-online-action="toggle-attack"][data-uid="'+readyUid+'"]');assert((await actual.getAttribute('aria-label')).includes('attaquant sélectionné'));await actual.click();assert((await actor.locator('[data-online-action="pass-combat"]').innerText()).includes('Valider sans unité(s)'));assert.equal(await marked(),0);}
 const now=await state(actor);assert.equal(now.phase,before.phase);assert.equal(now.turn,before.turn);assert.deepEqual(now.you.units,before.you.units);assert.deepEqual(now.opp.units,before.opp.units);
 await actor.locator('[data-online-action="back-attack"]').click();await actor.locator('[data-online-action="choose-attack"]').waitFor({state:'visible'});row.checks.push({kind,immersive,carry});
 }
 }
 assert.deepEqual(row.errors,[]);row.result='PASS';
 }catch(e){row.error=String(e.stack||e);row.result='FAIL';}finally{for(const c of cs)await c.close();}console.log(JSON.stringify({mode:row.mode,result:row.result,error:row.error}));
 }finally{await browser.close();fs.writeFileSync(path.join(OUT,'v25-attack-preselection-results.json'),JSON.stringify({browser:'firefox',candidateSha256:process.env.QA_EXPECTED_SHA256,rows},null,2));}if(rows.length!==5||rows.some(r=>r.result!=='PASS'))process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1});
