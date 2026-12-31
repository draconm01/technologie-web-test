'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {firefox}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const {openSyntheticSave,storedGame,waitForInputReady}=require('../../tests/web45-helpers.cjs');
const live=path.resolve(__dirname,'../..');
const html=fs.readFileSync(path.join(live,'index.html'));
const fixture=({key})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game,uid=g.uid; g.uid=uid+3; Object.assign(g,{turn:2,phase:'main1',reaction:null,stack:[]});g.p.turns=2;g.a.turns=2; const unit=(u,entered,exhaust=false)=>({uid:u,id:'n2',atk:2,hp:3,dmg:0,entered,bonus:0,exhaust});g.p.units=[unit(uid+1,2),unit(uid+2,1,true)];g.p.hand=['n1','n3','n2'];g.a.units=[unit(uid+3,1)];localStorage.setItem(key,JSON.stringify(s));};
const keys=['arrival','selectedAttack','declaredAttack','assignedBlock','engaged','ready'];
const results=[];
(async()=>{
const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://127.0.0.1').pathname;if(u==='/'||u==='/index.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);return;}if(!u.startsWith('/assets/')&&!u.startsWith('/quality/')){res.writeHead(404).end();return;}const f=path.resolve(live,'.'+u);if(!f.startsWith(path.resolve(live)+path.sep)||!fs.existsSync(f)){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':u.endsWith('.webp')?'image/webp':'application/octet-stream'});fs.createReadStream(f).pipe(res);});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/index.html';
const b=await firefox.launch({headless:true});try{
for(const [w,h,theme,imm] of [[390,844,'light',false],[844,390,'dark',true],[1366,768,'light',false]]){
const c=await b.newContext({viewport:{width:w,height:h},colorScheme:theme,hasTouch:w<1000});const p=await c.newPage();const errors=[];const row={w,h,theme,imm,actual:0,shared:0,errors};results.push(row);p.on('pageerror',e=>errors.push(e.message));await p.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
try{
await openSyntheticSave(p,base,fixture);await waitForInputReady(p);if(imm){await p.locator('#ux1Toggle').click();await p.waitForFunction(()=>document.body.classList.contains('ux1-immersive'));}const before=await storedGame(p);
const check=async()=>{const dialog=p.locator('.unit-status-dialog');await dialog.waitFor({state:'visible'});assert.equal(await dialog.locator('h1').count(),1);assert.equal(await dialog.locator('.unit-status-description').count(),1);assert((await dialog.locator('.unit-status-description').innerText()).length>40);assert.equal(await dialog.locator('p.tiny').count(),0);assert(!(await dialog.innerText()).includes('Consultation uniquement'));await dialog.getByRole('button',{name:'Fermer',exact:true}).click();await dialog.waitFor({state:'hidden'});};
const control=p.locator('#fieldSection .unit-status-control[data-key="arrival"]').first();await control.waitFor({state:'visible'});await control.click();await check();row.actual++;
for(const key of keys){await p.evaluate(k=>window.TECHNOLOGIE_UI.showUnitStatusInfo(k,'NOM-TEST-NE-DOIT-PAS-APPARAITRE'),key);assert(!(await p.locator('.unit-status-dialog').innerText()).includes('NOM-TEST'));await check();row.shared++;}
await waitForInputReady(p);
const cap=p.locator('#handSection .card-ability-control[data-act="abilityinfo"][data-ability="haste"]').first();await cap.waitFor({state:'visible'});await cap.click();const ad=p.locator('.ability-info-dialog:not(.unit-status-dialog)');await ad.waitFor({state:'visible'});const text=await ad.locator('p.help').innerText();assert(text.length>20);assert.equal(await ad.locator('p.tiny').count(),0);assert(!(await ad.innerText()).includes('Consultation uniquement'));await ad.getByRole('button',{name:'Reprendre le combat',exact:true}).click();await ad.waitFor({state:'hidden'});row.abilityActual=1;
const mapText=html.toString('utf8').match(/const CARD_ABILITY_DESCRIPTIONS=(\{[^\n]+\});/)[1];
const canonical=require('node:vm').runInNewContext('('+mapText+')');const abilityKeys=Object.keys(canonical);assert.equal(abilityKeys.length,13);assert.equal(text,canonical.haste);
await waitForInputReady(p);const info=p.locator('#handSection .card-info-control[data-act="inspecthand"][data-i="0"]').first();await info.click();const explain=p.locator('.card-ability-explanation p').first();await explain.waitFor({state:'visible'});assert.equal(await explain.innerText(),canonical.haste);await p.locator('#modal .modal-close-x:visible').first().click();await explain.waitFor({state:'hidden'});row.cardDetail=1;row.sharedAbilities=0;
for(const key of abilityKeys){await waitForInputReady(p);await p.evaluate(k=>{const el=document.createElement('button');el.dataset.act='abilityinfo';el.dataset.ability=k;document.body.appendChild(el);try{el.click()}finally{el.remove()}},key);await ad.waitFor({state:'visible'});assert.equal(await ad.locator('p.help').innerText(),canonical[key]);assert.equal(await ad.locator('p.tiny').count(),0);await ad.getByRole('button',{name:'Reprendre le combat',exact:true}).click();await ad.waitFor({state:'hidden'});row.sharedAbilities++;}
assert.deepEqual(await storedGame(p),before);assert.deepEqual(errors,[]);row.result='PASS';
}catch(e){row.result='FAIL';row.error=String(e.stack||e);}finally{await c.close();}console.log(JSON.stringify(row));
}
}finally{await b.close();server.close();fs.writeFileSync(path.join(process.env.QA_REPORT_DIR||require('node:os').tmpdir(),'v25-badges-capacites-results.json'),JSON.stringify(results,null,2));}if(results.length!==3||results.some(x=>x.result!=='PASS'))process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1});