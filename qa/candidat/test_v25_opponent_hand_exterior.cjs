'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {firefox}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const {openSyntheticSave,storedGame}=require('../../tests/web45-helpers.cjs');
const BASE=process.env.QA_BASE_URL,OUT=process.env.SHOT_DIR||process.env.QA_REPORT_DIR;assert(BASE&&new URL(BASE).hostname==='127.0.0.1'&&OUT);
const rows=[],state=p=>p.evaluate(()=>window.TECHNOLOGIE_ONLINE.getState().view?.game);
async function opponentBacks(p,online,immersive,count){
 const field=p.locator(online?'.online-battlefield':'#fieldSection'),stack=field.locator('..');
 assert.equal(await stack.evaluate(e=>e.classList.contains('battlefield-stack')),true);
 assert.equal(await p.locator('.opponent-hand-backs,.opponent-card-back').count(),0,'no opponent hand cards or reserved row anywhere');
 assert.equal(await stack.locator(':scope > *').count(),1,'only the battlefield in its wrapper');
 const proof=await field.evaluate(e=>{const box=x=>x.getBoundingClientRect().toJSON();return {field:box(e),stack:box(e.parentElement),creatures:box(e.querySelector('.creatures')),marginTop:parseFloat(getComputedStyle(e).marginTop)||0};});
 assert(proof.creatures.height>0&&Math.abs(proof.field.top-proof.stack.top-proof.marginTop)<=2,'no reserved space above the terrain');
 if(immersive)assert(Math.abs(proof.field.top-proof.stack.top)<=1&&proof.field.bottom<=proof.stack.bottom+1,'terrain fills available immersive space');
 const base=p.locator((immersive?(online?'.online-battlefield':'#fieldSection'):(online?'.online-stats':'#basesSection'))+' .base-station:not(.friendly) .base-card-counts');
 assert.equal(await base.count(),1,'opponent numerical counts retained');
 assert((await base.textContent()).includes(count+' en main'),'exact opponent hand count retained');
 if(!immersive)assert(await base.isVisible(),'numerical count remains visible in normal view');
 return {count,backsAbsent:true,...proof};
}
async function room(host,guest){for(const p of [host,guest]){await p.goto(BASE);await p.locator('[data-online-open]').first().click();await p.waitForFunction(()=>!!document.querySelector('[data-online-action="queue-join"]')&&!document.querySelector('[data-online-action="queue-join"]').disabled);}
 await host.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="helios"]').click();await host.locator('[data-online-action="create"]').click();await host.locator('.online-code').waitFor();const code=(await host.locator('.online-code').innerText()).trim();
 await guest.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="nexus"]').click();await guest.fill('#onlineCodeInput',code);await guest.locator('[data-online-action="join"]').click();await guest.locator('[data-online-action="copy-code"]').waitFor();await guest.locator('[data-online-action="lobby-ready"]').click();await host.locator('[data-online-action="lobby-ready"]').click();await host.waitForFunction(()=>!document.querySelector('[data-online-action="lobby-start"]')?.disabled);await host.locator('[data-online-action="lobby-start"]').click();await guest.locator('.online-card').first().waitFor();
}

(async()=>{const browser=await firefox.launch({headless:true});try{
 for(const [w,h,theme,count] of [[320,568,'dark',45],[360,800,'light',1],[844,390,'dark',0],[1280,800,'light',8]]){
 const row={mode:'solo',w,h,theme,count,checks:[],errors:[]};rows.push(row);const c=await browser.newContext({viewport:{width:w,height:h},colorScheme:theme,hasTouch:w<1000}),p=await c.newPage();p.on('pageerror',e=>row.errors.push(e.message));try{
 await openSyntheticSave(p,BASE,({key,count})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game,all=[...g.a.hand,...g.a.deck];g.a.hand=all.slice(0,count);g.a.deck=all.slice(count);Object.assign(g,{phase:'main1',reaction:null,stack:[]});localStorage.setItem(key,JSON.stringify(s));},{count});
 assert.equal((await storedGame(p)).a.hand.length,count);
 for(const immersive of [false,true]){if(immersive){await p.locator('#ux1Toggle').click();await p.waitForFunction(()=>document.body.classList.contains('ux1-immersive'));}
 row.checks.push(await opponentBacks(p,false,immersive,count));
 if(immersive){const g=await p.evaluate(()=>{const root=document.querySelector('#game'),f=document.querySelector('#fieldSection'),stack=f.parentElement,hand=document.querySelector('#handSection'),phase=document.querySelector('#phaseSection'),cmd=phase.querySelector('.ux1-end button');const rect=e=>e.getBoundingClientRect().toJSON();return{root:rect(root),stack:rect(stack),field:rect(f),hand:rect(hand),phase:rect(phase),cmd:rect(cmd),bases:[...f.querySelectorAll('.base-station')].map(rect),creatures:[...f.querySelectorAll('.creatures')].map(rect)};});const inside=(b,r)=>b.width>0&&b.height>0&&b.top>=r.top-2&&b.bottom<=r.bottom+2&&b.left>=r.left-2&&b.right<=r.right+2;assert([g.field,g.stack,g.hand,g.phase,g.cmd].every(b=>inside(b,g.root))&&[...g.bases,...g.creatures].every(b=>inside(b,g.field)),'whole immersion layout visible');row.geometry=g;}
 await p.locator('#fieldSection').locator('..').screenshot({path:path.join(OUT,'solo-'+w+'-'+theme+'-'+(immersive?'immersive':'classic')+'.png')});
 }
 assert.deepEqual(row.errors,[]);row.result='PASS';
 }catch(e){row.error=String(e.stack||e);row.result='FAIL';}finally{await c.close();}console.log(JSON.stringify({mode:row.mode,w,h,theme,count,result:row.result,error:row.error}));}
 const row={mode:'multi',w:360,h:800,theme:'light',checks:[],errors:[]};rows.push(row);const cs=[];try{
 const make=async()=>{const c=await browser.newContext({viewport:{width:360,height:800},colorScheme:'light',hasTouch:true});cs.push(c);const p=await c.newPage();p.on('pageerror',e=>row.errors.push(e.message));return p};
 const h=await make(),g=await make();await room(h,g);
 for(const [p,q] of [[h,g],[g,h]]){const s=await state(p),other=await state(q);assert.equal(s.opp.handCount,other.you.hand.length);row.checks.push(await opponentBacks(p,true,false,s.opp.handCount));await p.locator('.online-fullscreen-btn').click();await p.waitForFunction(()=>document.documentElement.classList.contains('online-immersive'));row.checks.push(await opponentBacks(p,true,true,s.opp.handCount));}
 const hst=await state(h),active=hst.yourTurn?h:g,receiver=hst.yourTurn?g:h;const turn=(await state(active)).turn;await active.locator('[data-online-action="end-turn"]').click();await receiver.waitForFunction(t=>window.TECHNOLOGIE_ONLINE.getState().view?.game?.turn>t,turn);
 for(const p of [h,g])row.checks.push(await opponentBacks(p,true,true,(await state(p)).opp.handCount));
 await h.locator('.online-battlefield').locator('..').screenshot({path:path.join(OUT,'multi-portrait.png')});await h.setViewportSize({width:844,height:390});await h.waitForTimeout(300);await h.waitForFunction(()=>document.documentElement.classList.contains('online-immersive'));row.checks.push(await opponentBacks(h,true,true,(await state(h)).opp.handCount));await h.locator('.online-battlefield').locator('..').screenshot({path:path.join(OUT,'multi-landscape.png')});
 assert.deepEqual(row.errors,[]);row.result='PASS';
 }catch(e){row.error=String(e.stack||e);row.result='FAIL';}finally{for(const c of cs)await c.close();}console.log(JSON.stringify({mode:row.mode,result:row.result,error:row.error}));
 }finally{await browser.close();fs.writeFileSync(path.join(OUT,'v25-opponent-hand-exterior-results.json'),JSON.stringify({browser:'firefox',candidateSha256:process.env.QA_EXPECTED_SHA256,rows},null,2));}if(rows.length!==5||rows.some(r=>r.result!=='PASS'))process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1});
