'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {firefox}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const {scanTheme}=require('./theme-scan.cjs');
const html=path.resolve(process.env.QA_THEME_HTML||path.join(__dirname,'..','index.html'));
const assets=path.resolve(process.env.QA_THEME_ASSETS||path.dirname(html));
const workerOrigin=process.env.ONLINE_BASE||'http://127.0.0.1:8787';
if(!/^http:\/\/127\.0\.0\.1:[1-9]\d{0,4}$/.test(workerOrigin)||Number(workerOrigin.split(':').at(-1))>65535)throw Error('QA Worker must be an explicit IPv4 loopback origin');
let base='http://127.0.0.1:8006/index.html';const engine=process.env.QA_THEME_BROWSER||'firefox';if(engine!=='firefox')throw Error('Firefox only');
const modes=[
 {id:'system-dark',choice:'system',os:'dark',effective:'dark'},
 {id:'explicit-dark',choice:'dark',os:'light',effective:'dark'},
 {id:'system-light',choice:'system',os:'light',effective:'light'},
 {id:'explicit-light',choice:'light',os:'dark',effective:'light'}];
const devices=[{id:'mobile',viewport:{width:360,height:800},hasTouch:true},{id:'desktop',viewport:{width:1280,height:800},hasTouch:false},{id:'landscape',viewport:{width:844,height:390},hasTouch:true}];
const modules=[['first-steps','trainingfinish','done'],['attack','attacktrainingfinish','attack-done'],['defense','defensetrainingfinish','defense-done'],['abilities','abilitiestrainingfinish','abilities-done'],['technology','technologytrainingfinish','technology-done'],['full-game','fullgametrainingfinish','fullgame-done']];
const menu=['new','guide','codex','builder','backup','discovery','traininghub','rules','settings'],legal=['legal','privacy','terms','credits','sales'];
const targets='.tech37c-focus,.tech37c-focus-card,.tech37-defense-focus-card,.tech37-fullgame-focus-card,.tech37-ability-control-focus,.tech37-technology-focus,.tech37-right-focus';
const selected=(items,key,env)=>process.env[env]?items.filter(x=>process.env[env].split(',').includes(x[key])):items;
const only=process.env.QA_THEME_SCOPE||'all';
if(process.argv.includes('--list')) {console.log(JSON.stringify({modes,devices,menu,legal,modules,other:['all discovery steps','expanded guide','codex detail','backup refusal','quality','opponent selector','regular/immersive game, journal, details and combat','theme changes and reload','contrast and system/explicit equivalence']},null,2));process.exit(0);}
if(!['all','pages','tutorials','switch','online'].includes(only))throw Error('Unknown QA_THEME_SCOPE');
if(!fs.existsSync(html))throw Error('Missing HTML '+html);
const out=fs.mkdtempSync(path.join(path.resolve(process.env.QA_THEME_REPORT||'.'),'theme-'));
const report={version:1,htmlSha256:crypto.createHash('sha256').update(fs.readFileSync(html)).digest('hex'),engine,scope:only,filters:{devices:process.env.QA_THEME_DEVICES||null,modes:process.env.QA_THEME_MODES||null,modules:process.env.QA_THEME_MODULES||null,onlineExtended:process.env.QA_THEME_ONLINE_EXTENDED!=='0'},backendOverride:'Memory-only: production endpoint replaced by loopback '+workerOrigin+'; no product file change',cases:[],comparisons:[],adaptation:[],staticRisks:[]};
const flush=()=>fs.writeFileSync(path.join(out,'result.json'),JSON.stringify(report,null,2));
const css=[...fs.readFileSync(html,'utf8').matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>m[1]).join('\n');
report.staticRisks=[...new Set([...css.matchAll(/([^{};\n]*html:not\(\[data-theme-choice=["']dark["']\]\)[^{}\n]*)\{/g)].map(m=>m[1].trim()))].sort();
// CSS risks are advisory: later effective-theme overrides may repair older rules.
async function capture(page,c,label,required){
 if(required)await page.locator(required).first().waitFor({state:'visible',timeout:6500});
 await page.addStyleTag({content:'*, *::before, *::after { animation:none !important; transition:none !important; }'}); await page.waitForTimeout(150);const data=await page.evaluate(scanTheme);let fails=[];
 if(data.effective!==c.mode.effective)fails.push('WRONG_EFFECTIVE_THEME');
 if(data.choice!==c.mode.choice)fails.push('WRONG_THEME_CHOICE');
 if(!data.visibleCount||(!data.textChecked&&!Object.keys(data.unknown).length))fails.push('NO_INSPECTABLE_CONTENT');
 if(data.bad.length)fails.push('TEXT_CONTRAST:'+data.bad.length);
 if(data.gradientSamples.some(g=>g.max<g.limit))fails.push('GRADIENT_CONTRAST:'+data.gradientSamples.filter(g=>g.max<g.limit).length);
 if(data.tutorial){if(c.mode.effective==='dark'&&data.tutorial.luminance>.4)fails.push('TUTORIAL_LIGHT_SURFACE_IN_DARK');if(c.mode.effective==='light'&&data.tutorial.luminance<.6)fails.push('TUTORIAL_DARK_SURFACE_IN_LIGHT');}
 c.states[label]={...data,fails};
 if(process.env.QA_THEME_SHOTS==='all'||(fails.length&&(!label.startsWith('tutorial/')||!c.screenshotTutorial))){const f=(c.device.id+'-'+c.mode.id+'-'+label).replace(/[^a-z0-9_-]/gi,'_');await page.screenshot({path:path.join(out,f+'.png')}).catch(()=>{});if(label.startsWith('tutorial/'))c.screenshotTutorial=true;}
}
async function setup(browser,device,mode){
 const ctx=await browser.newContext({viewport:device.viewport,colorScheme:mode.os,hasTouch:device.hasTouch,isMobile:engine!=='firefox'&&device.hasTouch,acceptDownloads:true});
 await ctx.addInitScript(()=>{let seed=41237;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}); const page=await ctx.newPage();
 await page.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin===workerOrigin&&process.env.QA_THEME_ONLINE_LOCAL==='1')return r.continue();if(u.origin!==new URL(base).origin)return r.abort();if(process.env.QA_THEME_ONLINE_LOCAL==='1')return r.continue();let rel=decodeURIComponent(u.pathname).replace(/^\/+/,'');let f=rel===''||rel==='index.html'?html:path.resolve(assets,rel);if(f!==html&&!f.startsWith(assets+path.sep))return r.abort();if(!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404});if(f===html){const original=fs.readFileSync(f,'utf8');const fixture=original.replace('apiBase:"https://technologie-online.draconm01.workers.dev"','apiBase:"'+workerOrigin+'"');return r.fulfill({contentType:'text/html; charset=utf-8',body:fixture});}return r.fulfill({path:f});});
 if(page.routeWebSocket)await page.routeWebSocket('wss://**',ws=>ws.close()); if(page.routeWebSocket&&process.env.QA_THEME_ONLINE_LOCAL!=='1')await page.routeWebSocket('ws://**',ws=>ws.close()); const go=async()=>{await page.goto(base,{waitUntil:'domcontentloaded'});await page.locator('.home-menu').waitFor({state:'visible',timeout:15000});};
 const click=async selector=>{const el=page.locator(selector+':visible').first();if(device.hasTouch)await el.tap({timeout:6500});else await el.click({timeout:6500});};
 try{await go();await click('.home-menu [data-act="settings"]');await click('[data-key="theme"][data-value="'+mode.choice+'"]');
 await page.waitForFunction(mode=>document.documentElement.dataset.themeEffective===mode.effective&&document.documentElement.dataset.themeChoice===mode.choice,mode);
 await page.waitForTimeout(500);await go();return {ctx,page,go,click};}catch(e){await ctx.close();throw e;}
}
async function pages(browser,c){
 const {ctx,page,go,click}=await setup(browser,c.device,c.mode);const cap=(label,sel)=>capture(page,c,label,sel);
 const tryState=async(label,fn)=>{try{await fn();}catch(e){c.errors.push({state:label,error:String(e.message||e).slice(0,350)});}};
 page.on('pageerror',e=>c.errors.push({error:e.message}));
 try{
 await cap('home','.home-menu'); const actions=await page.locator('.home-menu [data-act]').evaluateAll(x=>[...new Set(x.map(e=>e.dataset.act))]);for(const a of actions.filter(a=>!menu.includes(a)))c.errors.push({state:'inventory',error:'Unmapped home action '+a}); await tryState('home-tools',async()=>{await click('.home-info-tools [data-act="unitcolors"]');await cap('unit-colors','#modal:not(.hidden) .modal');await go();await click('.home-info-tools [data-act="quality"]');await cap('quality-home','#modal:not(.hidden) .modal');}); await tryState('online-entry',async()=>{await go();if(!c.device.hasTouch){await page.locator('[data-online-open]').hover();await cap('online-entry-hover','[data-online-open]');}await click('[data-online-open]');if(!c.device.hasTouch)await page.mouse.move(0,0);await cap('online-entry','#onlineOverlay:not(.hidden)');});
 for(const act of menu)await tryState(act,async()=>{
  await go();await click('.home-menu [data-act="'+act+'"]');await cap(act,'#modal:not(.hidden) .modal');
  if(act==='guide'){const n=await page.locator('details.tg-faction').count();for(let i=0;i<n;i++){const d=page.locator('details.tg-faction').nth(i);if(!(await d.evaluate(e=>e.open)))await d.locator('summary').click();}await cap('guide-expanded','details.tg-faction[open]');}
  if(act==='new'){await click('[data-act="opponentmode"][data-mode="manual"]');await click('[data-act="opponentpicker"]');await cap('opponent-picker','.opponent-option');}
  if(act==='codex'){await click('[data-act="codexdetail"]');await cap('codex-detail','.codex-detail');}
  if(act==='discovery'){const ids=await page.locator('[data-act="discoverystep"][data-i]').evaluateAll(x=>[...new Set(x.map(e=>e.dataset.i))]);if(!ids.length)throw Error('No discovery steps');for(const i of ids){await click('[data-act="discoverystep"][data-i="'+i+'"]');await cap('discovery-'+i,'.tech31-discovery');}}
  if(act==='settings'){await click('#modal .secondary-page-modal [data-act="quality"]');await cap('quality','#modal:not(.hidden) .modal');}
  if(act==='backup'){await page.locator('#backupImportFile').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"kind":"INVALID"}')});await cap('backup-invalid','#toast');}
 });

 await tryState('game',async()=>{
  await go();await click('.home-menu [data-act="new"]');await click('[data-act="faction"][data-id="helios"]');await click('[data-act="opponentmode"][data-mode="manual"]');await click('[data-act="opponentpicker"]');await click('[data-act="opponentpick"][data-id="nyx"]');await click('[data-act="start"]');await cap('game-normal','#fieldSection'); for(const act of legal)await tryState('legal-'+act,async()=>{await click('.legal-links [data-act="'+act+'"]');await cap('legal-'+act,'#modal:not(.hidden) .modal');if(act==='legal'){await click('#modal [data-act="legalnotice"]');await cap('legal-legalnotice','#modal:not(.hidden) .modal');}await click('#modal [data-act="close"]');});
  await tryState('inspect',async()=>{await click('[data-act="inspecthand"]');await cap('card-inspection','#modal:not(.hidden) .modal');await click('#modal [data-act="close"]');});
  await tryState('attack',async()=>{await click('[data-act="combat"]');await cap('game-attack','#fieldSection');await click('[data-act="backattack"]');});
  await tryState('quick-end',async()=>{await click('[data-act="quickend"]');await cap('end-confirm','#modal:not(.hidden) .modal');await click('[data-act="cancelquickend"]');});
  await tryState('immersion',async()=>{if(c.device.hasTouch&&c.device.viewport.width<c.device.viewport.height)await page.setViewportSize({width:844,height:390});await click('#ux1Toggle');await page.waitForFunction(()=>document.body.classList.contains('ux1-immersive'),null,{timeout:9000});await cap('game-immersive','#fieldSection');await click('#ux1Journal > summary');await cap('journal-immersive','#ux1Journal');await click('#ux1Info > summary');await cap('tools-immersive','#ux1Info');});
 });
 }finally{await ctx.close();}
}

async function tutorial(browser,c,id,finish,done){
 let session;
 try{session=await setup(browser,c.device,c.mode);const {page,click}=session;
  await click('.home-menu [data-act="traininghub"]');await click('.training-hub-list [data-act="trainingmodule"][data-id="'+id+'"]');
  await page.waitForFunction(()=>!!document.body.dataset.trainingStep,null,{timeout:8000});await page.waitForTimeout(850);
  let progress=false;
  for(let i=0;i<30;i++){
   const step=await page.evaluate(()=>document.body.dataset.trainingStep||'');
   const label='tutorial/'+id+'/'+String(i).padStart(2,'0')+'-'+step;
   await capture(page,c,label);
   if(step===done){await click('[data-act="'+finish+'"]');progress=true;break;}
   let target=page.locator(targets).first();
   if(!(await target.isVisible()))target=page.locator('#modal:not(.hidden) [data-act="close"]:visible').first();
   const before=await page.evaluate(()=>[document.body.dataset.trainingStep,document.querySelector('#modal')?.className,document.querySelector('#modal')?.dataset.kind,document.querySelector('#tech37-training')?.innerText].join('|'));
   if(c.device.hasTouch)await target.tap({timeout:7500});else await target.click({timeout:7500});
   await page.waitForTimeout(850);
   const after=await page.evaluate(()=>[document.body.dataset.trainingStep,document.querySelector('#modal')?.className,document.querySelector('#modal')?.dataset.kind,document.querySelector('#tech37-training')?.innerText].join('|'));
   if(before===after)throw Error('No tutorial progress at '+step);
  }
  if(!progress)throw Error('Tutorial did not complete');
 }catch(e){c.errors.push({state:'tutorial/'+id,error:String(e.message||e).slice(0,350)});}finally{if(session)await session.ctx.close();}
}
async function switchTheme(browser,device){
 let c={device,mode:modes[0],states:{},errors:[],switch:true};report.cases.push(c);let session;
 try{session=await setup(browser,device,c.mode);const {page,go,click}=session;
 await capture(page,c,'switch-initial','.home-menu');await page.emulateMedia({colorScheme:'light'});c.mode=modes[2];await page.waitForFunction(()=>document.documentElement.dataset.themeEffective==='light');await capture(page,c,'switch-system-light','.home-menu');
 await click('.home-menu [data-act="settings"]');await click('[data-key="theme"][data-value="dark"]');c.mode=modes[1];await page.waitForFunction(()=>document.documentElement.dataset.themeEffective==='dark');await page.waitForTimeout(500);await go();await capture(page,c,'switch-explicit-persisted','.home-menu');
 await page.emulateMedia({colorScheme:'dark'});await page.reload();await capture(page,c,'switch-explicit-after-os-change','.home-menu');
 await click('.home-menu [data-act="settings"]');await click('[data-key="theme"][data-value="light"]');c.mode=modes[3];await page.waitForFunction(()=>document.documentElement.dataset.themeEffective==='light');await page.waitForTimeout(500);await go();await capture(page,c,'switch-explicit-light-persisted','.home-menu');
 }catch(e){c.errors.push({state:'switch',error:e.message});}finally{if(session)await session.ctx.close();}
}
const isRandomOnlineCard=name=>/^online-card-info-(host|guest)-[0-9a-f]{16}$/.test(name);
function onlineOverlap(a,b,side){
 const prefix='online-card-info-'+side+'-';
 const first=Object.keys(a.states).filter(k=>k.startsWith(prefix)),second=Object.keys(b.states).filter(k=>k.startsWith(prefix));
 const shared=first.filter(k=>second.includes(k)&&a.states[k].cardIdentity===b.states[k].cardIdentity);
 return {side,first:first.map(k=>a.states[k].cardIdentity),second:second.map(k=>b.states[k].cardIdentity),shared:shared.map(k=>a.states[k].cardIdentity)};
}
function compare(){report.randomOnlineCardCoverage=[];for(const device of devices)for(const mode of ['system','explicit']){const dark=report.cases.find(c=>!c.switch&&c.device.id===device.id&&c.mode.id===mode+'-dark'),light=report.cases.find(c=>!c.switch&&c.device.id===device.id&&c.mode.id===mode+'-light');if(!dark||!light)continue;
 if(only==='online'||only==='all')for(const side of ['host','guest']){
  const coverage=onlineOverlap(dark,light,side);report.randomOnlineCardCoverage.push({device:device.id,comparison:mode+'-dark-light',...coverage});
  if(!coverage.shared.length)report.comparisons.push({device:device.id,effective:mode+'-dark-light',state:'online-card-info-'+side,missing:true,reason:'No identical card drawn across light and dark for adaptation comparison'});
 }
 for(const label of Object.keys(dark.states)){const d=dark.states[label],l=light.states[label];if(!l)continue;const keys=Object.keys(d.surfaces).filter(k=>k in l.surfaces);const unchanged=keys.filter(k=>JSON.stringify(d.surfaces[k])===JSON.stringify(l.surfaces[k]));report.adaptation.push({device:device.id,mode,label,checked:keys.length,unchanged});}}
 for(const device of devices)for(const eff of ['dark','light']){
  const sys=report.cases.find(c=>!c.switch&&c.device.id===device.id&&c.mode.id==='system-'+eff), exp=report.cases.find(c=>!c.switch&&c.device.id===device.id&&c.mode.id==='explicit-'+eff);if(!sys||!exp)continue;
  if(only==='online'||only==='all')for(const side of ['host','guest']){
   const coverage=onlineOverlap(sys,exp,side);report.randomOnlineCardCoverage.push({device:device.id,comparison:eff+'-system-explicit',...coverage});
   if(!coverage.shared.length)report.comparisons.push({device:device.id,effective:eff,state:'online-card-info-'+side,missing:true,reason:'No identical card drawn across system and explicit choice'});
  }
  for(const name of new Set([...Object.keys(sys.states),...Object.keys(exp.states)])){
   const a=sys.states[name],b=exp.states[name];if(!a||!b){
    if(isRandomOnlineCard(name))continue; // Exact random card coverage retained above, absence of any common card fails.
    report.comparisons.push({device:device.id,effective:eff,state:name,missing:true});continue;
   }
   if(isRandomOnlineCard(name)&&a.cardIdentity!==b.cardIdentity){report.comparisons.push({device:device.id,effective:eff,state:name,missing:true,reason:'Unexpected identity mismatch'});continue;}
   const shared=Object.keys(a.palette).filter(k=>k in b.palette&&!k.includes('|setpref|theme|')),diff=shared.filter(k=>JSON.stringify(a.palette[k])!==JSON.stringify(b.palette[k]));
   report.comparisons.push({device:device.id,effective:eff,state:name,shared:shared.length,changed:diff.map(k=>({key:k,system:a.palette[k],explicit:b.palette[k]})),unmatchedSystem:Object.keys(a.palette).filter(k=>!(k in b.palette)),unmatchedExplicit:Object.keys(b.palette).filter(k=>!(k in a.palette))});
  }
 }
}
async function online(browser,c){
 let host,guest;
 try{
  // Only authenticated local fixture Worker; never connect to the production service.
  if(process.env.QA_THEME_ONLINE_LOCAL!=='1')throw Error('Local Worker required: set QA_THEME_ONLINE_LOCAL=1 after starting isolated '+workerOrigin);
  host=await setup(browser,c.device,c.mode);guest=await setup(browser,c.device,c.mode);
  for(const s of [host,guest]){s.page.on('requestfailed',r=>c.errors.push({state:'online-network',error:r.url().split('?')[0]+' '+r.failure()?.errorText}));await s.click('[data-online-open]');await s.page.waitForFunction(()=>{const b=document.querySelector('[data-online-action="queue-join"]');return b&&!b.disabled;},null,{timeout:10000});}
  await capture(host.page,c,'online-home','#onlineOverlay:not(.hidden)');
  await host.click('[data-online-action="pick-faction"][data-target="home"][data-faction="helios"]');
  await guest.click('[data-online-action="pick-faction"][data-target="home"][data-faction="nexus"]');
  await host.click('[data-online-action="create"]');await host.page.locator('.online-code').waitFor({timeout:10000});
  const code=(await host.page.locator('.online-code').innerText()).trim();
  await guest.page.locator('#onlineCodeInput').fill(code);await guest.click('[data-online-action="join"]');
  await host.page.waitForFunction(()=>document.querySelectorAll('.online-players .online-player').length===2,null,{timeout:10000});
  await capture(host.page,c,'online-lobby-host','.online-lobby-head');await capture(guest.page,c,'online-lobby-guest','.online-lobby-head');
  await guest.click('[data-online-action="lobby-ready"]');await host.click('[data-online-action="lobby-ready"]');await host.page.waitForFunction(()=>!document.querySelector('[data-online-action="lobby-start"]')?.disabled,null,{timeout:8000});await host.click('[data-online-action="lobby-start"]');
  for(const [name,s] of [['host',host],['guest',guest]]){
   await capture(s.page,c,'online-game-'+name,'.online-side.is-you .online-card');
   // The live Worker shuffles each real match. Inspect every unique card, record exact
   // identity, and compare only the same card across theme choices. No fixture deck override.
   const cards=await s.page.locator('.online-inspect-btn[data-online-action="inspect-hand"]:visible').evaluateAll(nodes=>[...new Map(nodes.map(el=>[el.getAttribute('aria-label'),{identity:el.getAttribute('aria-label'),index:el.dataset.index}])).values()]);
   if(!cards.length||cards.some(card=>!card.identity||card.index===undefined))throw Error('Missing inspectable online hand identity: '+name);
   for(const card of cards){
    const state='online-card-info-'+name+'-'+crypto.createHash('sha256').update(card.identity).digest('hex').slice(0,16);
    await s.click('.online-inspect-btn[data-online-action="inspect-hand"][data-index="'+card.index+'"]');
    await capture(s.page,c,state,'#modal .info-card-modal');c.states[state].cardIdentity=card.identity;
    await s.page.keyboard.press('Escape');await s.page.locator('#modal .info-card-modal').waitFor({state:'hidden',timeout:6500});
   }
  }
  await host.click('[data-online-action="end-turn"]');await guest.page.waitForFunction(()=>window.TECHNOLOGIE_ONLINE.getState().view?.game?.turn===2,null,{timeout:10000});
  await capture(guest.page,c,'online-turn-two','.online-terrain');
 }catch(e){c.errors.push({state:'online-live',error:String(e.message||e).slice(0,350)});for(const s of [host,guest])if(s){const status=await s.page.evaluate(()=>({body:document.querySelector('#onlineBody')?.innerText?.slice(0,300),config:window.TECHNOLOGIE_ONLINE_CONFIG?.apiBase})).catch(()=>null);c.errors.push({state:'online-diagnostic',status});}}finally{for(const s of [guest,host])if(s)await s.ctx.close();}
}

async function onlineExtended(browser,c){
 let a,b;
 const make=async()=>{const s=await setup(browser,c.device,c.mode);await s.click('[data-online-open]');await s.page.waitForFunction(()=>{const el=document.querySelector('[data-online-action="queue-join"]');return el&&!el.disabled;},null,{timeout:10000});return s;};
 try{
  a=await make();await a.click('[data-online-action="queue-join"]');
  await capture(a.page,c,'online-queue','.online-queue');
  await a.page.locator('.online-queue-prompt').waitFor({timeout:45000});
  await capture(a.page,c,'online-queue-fallback','.online-queue-prompt');
  await a.click('[data-online-action="queue-continue"]');await a.click('[data-online-action="queue-cancel"]');await capture(a.page,c,'online-queue-cancelled','.online-pseudo');
 }catch(e){c.errors.push({state:'online-queue',error:String(e.message||e).slice(0,350)});}finally{if(a)await a.ctx.close();a=null;}
 try{
  a=await make();b=await make();
  await a.click('[data-online-action="pick-faction"][data-target="home"][data-faction="biosyn"]');
  await a.click('[data-online-action="challenge-create"]');await a.page.waitForFunction(()=>window.TECHNOLOGIE_ONLINE.getState().lobby?.challenges?.some(c=>c.mine),null,{timeout:10000});
  const id=await a.page.evaluate(()=>window.TECHNOLOGIE_ONLINE.getState().lobby.challenges.find(c=>c.mine).id);
  await capture(a.page,c,'online-challenge-own','.online-challenge-list');
  await a.click('.online-close-x');await b.click('[data-online-action="pick-faction"][data-target="home"][data-faction="helios"]');
  await b.page.waitForFunction(id=>window.TECHNOLOGIE_ONLINE.getState().lobby?.challenges?.some(c=>c.id===id),id,{timeout:10000});
  await capture(b.page,c,'online-challenge-list','.online-challenge-list');
  await b.click('[data-online-action="challenge-accept"][data-id="'+id+'"]');await capture(b.page,c,'online-challenge-game','.online-side.is-you .online-card');
  await a.click('[data-online-open]');await capture(a.page,c,'online-challenge-resumed','.online-side.is-you .online-card');
  b.page.on('dialog',d=>d.accept());await b.click('[data-online-action="leave-current"]');await capture(a.page,c,'online-result','.online-result');
 }catch(e){c.errors.push({state:'online-challenge',error:String(e.message||e).slice(0,350)});}finally{for(const s of [b,a])if(s)await s.ctx.close();}
}

async function serveLocal(){
 if(process.env.QA_THEME_ONLINE_LOCAL!=='1')return null;
 const http=require('node:http');
 const server=http.createServer((req,res)=>{try{
 const u=new URL(req.url,'http://127.0.0.1'),rel=decodeURIComponent(u.pathname).replace(/^\/+/,'');
 const f=rel===''||rel==='index.html'?html:path.resolve(assets,rel);
 if(f!==html&&!f.startsWith(assets+path.sep)){res.writeHead(403).end();return;}
 if(!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404).end();return;}
 if(f===html){const original=fs.readFileSync(f,'utf8'),fixture=original.replace('apiBase:"https://technologie-online.draconm01.workers.dev"','apiBase:"'+workerOrigin+'"');if(fixture===original&&!original.includes('apiBase:"'+workerOrigin+'"'))throw Error('Unexpected online config');res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}).end(fixture);return;}
 const mime={'.webp':'image/webp','.png':'image/png','.json':'application/json; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8'}[path.extname(f)]||'application/octet-stream';res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store'});fs.createReadStream(f).pipe(res);
 }catch(e){res.writeHead(500).end('Test fixture unavailable');}});
 await new Promise((ok,no)=>{server.once('error',no);server.listen(0,'127.0.0.1',ok)});
 base='http://127.0.0.1:'+server.address().port+'/index.html';return server;
}
async function matchedOnline(browser,device){
 let host,guest;const groups=[],errors=[];
 try{
  host=await setup(browser,device,modes[2]);guest=await setup(browser,device,modes[2]);
  for(const s of [host,guest]){await s.click('[data-online-open]');await s.page.waitForFunction(()=>{const e=document.querySelector('[data-online-action="queue-join"]');return e&&!e.disabled;},null,{timeout:10000});}
  await host.click('[data-online-action="pick-faction"][data-target="home"][data-faction="helios"]');
  await guest.click('[data-online-action="pick-faction"][data-target="home"][data-faction="nexus"]');
  await host.click('[data-online-action="create"]');await host.page.locator('.online-code').waitFor({timeout:10000});
  const code=(await host.page.locator('.online-code').innerText()).trim();
  await guest.page.locator('#onlineCodeInput').fill(code);await guest.click('[data-online-action="join"]');
  await host.page.waitForFunction(()=>document.querySelectorAll('.online-players .online-player').length===2,null,{timeout:10000});
  await guest.click('[data-online-action="lobby-ready"]');await host.click('[data-online-action="lobby-ready"]');
  await host.page.waitForFunction(()=>!document.querySelector('[data-online-action="lobby-start"]')?.disabled,null,{timeout:8000});await host.click('[data-online-action="lobby-start"]');
  for(const [side,s] of [['host',host],['guest',guest]]){
   await s.page.locator('.online-side.is-you .online-card').first().waitFor();
   const identities=async()=>s.page.locator('.online-inspect-btn[data-online-action="inspect-hand"]:visible').evaluateAll(nodes=>[...new Map(nodes.map(el=>[el.getAttribute('aria-label'),{identity:el.getAttribute('aria-label'),index:el.dataset.index}])).values()]);
   const initial=await identities();if(!initial.length||initial.some(e=>!e.identity||e.index===undefined))throw Error('Missing hand '+side);
   const getTurn=()=>s.page.evaluate(()=>window.TECHNOLOGIE_ONLINE.getState().view?.game?.turn);
   const turn=await getTurn();const group={device:device.id,side,turn,identities:initial.map(e=>e.identity),modes:[],comparisons:[],adaptation:[]};groups.push(group);
   for(const [i,mode] of [modes[2],modes[3],modes[0],modes[1]].entries()){
    if(i){
     // OS changes occur while the match is open, not while the settings layer
     // is being synchronously rebuilt by a matchMedia handler.
     await s.page.emulateMedia({colorScheme:mode.os});
     await s.click('[data-online-action="open-settings"]');
     await s.page.locator('#onlineOverlay.online-under-settings').waitFor({state:'visible',timeout:10000});
     await s.click('[data-key="theme"][data-value="'+mode.choice+'"]');
     await s.page.waitForFunction(mode=>document.documentElement.dataset.themeEffective===mode.effective&&document.documentElement.dataset.themeChoice===mode.choice,mode);
     // Wait for the actual preference commit before pressing the visible close control.
     await s.page.waitForFunction(()=>{const e=document.querySelector('#web45-settings-status');return !e||/enregistr/i.test(e.textContent)&&!/cours|veuillez/i.test(e.textContent)},null,{timeout:10000});
     const close=s.page.locator('#modal .secondary-page-modal .modal-close-x:visible').last();
     if(device.hasTouch)await close.tap({timeout:8000});else await close.click({timeout:8000});
     try{await s.page.waitForFunction(()=>!document.querySelector('#onlineOverlay').classList.contains('online-under-settings'),null,{timeout:10000});}
     catch(e){const details=await s.page.evaluate(()=>({kind:document.querySelector('#modal').dataset.kind,modalClass:document.querySelector('#modal').className,onlineClass:document.querySelector('#onlineOverlay').className,status:document.querySelector('#web45-settings-status')?.textContent,layer:document.querySelector('#modal > .home-secondary-layer')?.innerText?.slice(0,200)}));throw Error('Settings did not return to same match '+JSON.stringify(details)+' '+e.message);}
     await s.page.locator('.online-side.is-you .online-card').first().waitFor({timeout:10000});
    }
    const now=await identities();
    if(JSON.stringify(now)!==JSON.stringify(initial)||await getTurn()!==turn)throw Error('Hand or turn changed across theme switch '+side+' '+mode.id);
    const c={device,mode,states:{},errors:[]};report.cases.push(c);group.modes.push(c.mode.id);
    const board='same-board-'+side;if(!device.hasTouch)await s.page.mouse.move(0,0);
    await capture(s.page,c,board,'.online-terrain');c.states[board].cardIdentity='same-board-'+side;
    if(c.states[board].activeRoot!=='online')throw Error('Incorrect online board root');
    for(const card of initial){
     const key='same-card-'+side+'-'+crypto.createHash('sha256').update(card.identity).digest('hex').slice(0,16);
     await s.click('.online-inspect-btn[data-online-action="inspect-hand"][data-index="'+card.index+'"]');
     if(!device.hasTouch)await s.page.mouse.move(0,0);
     await capture(s.page,c,key,'#modal .info-card-modal');c.states[key].cardIdentity=card.identity;if(c.states[key].activeRoot!=='modal')throw Error('Incorrect card modal root');
     await s.page.keyboard.press('Escape');await s.page.locator('#modal .info-card-modal').waitFor({state:'hidden',timeout:6500});
    }
   }
   const samples=Object.fromEntries(report.cases.filter(c=>c.device.id===device.id&&Object.keys(c.states).some(k=>k.startsWith('same-card-'+side+'-'))).map(c=>[c.mode.id,c]));
   for(const kind of ['light','dark']){
    const a=samples['system-'+kind],b=samples['explicit-'+kind];
    for(const key of Object.keys(a.states)){const x=a.states[key],y=b.states[key];if(!y||x.cardIdentity!==y.cardIdentity)throw Error('Identity mismatch');
     const all=new Set([...Object.keys(x.palette),...Object.keys(y.palette)]),diff=[...all].filter(k=>JSON.stringify(x.palette[k])!==JSON.stringify(y.palette[k]));
     group.comparisons.push({kind,identity:x.cardIdentity,keys:all.size,diff,pass:all.size>0&&!diff.length});
    }
   }
   for(const kind of ['system','explicit']){
    const a=samples[kind+'-light'],b=samples[kind+'-dark'];
    for(const key of Object.keys(a.states)){const x=a.states[key],y=b.states[key];
     const common=Object.keys(x.palette).filter(k=>k in y.palette);const diffs=common.filter(k=>JSON.stringify(x.palette[k])!==JSON.stringify(y.palette[k]));
     group.adaptation.push({kind,identity:x.cardIdentity,shared:common.length,changed:diffs.length,pass:diffs.length>0&&x.effective!==y.effective&&!x.fails.length&&!y.fails.length});
    }
   }
  }
 }catch(e){errors.push({device:device.id,error:String(e.stack||e)});}
 finally{for(const s of [guest,host])if(s)await s.ctx.close();}
 return {device:device.id,groups,errors};
}
(async()=>{
 if(!process.env.QA_EXPECTED_SHA256||report.htmlSha256!==process.env.QA_EXPECTED_SHA256.toLowerCase())throw Error('Wrong/unpinned candidate');
 if(process.env.QA_THEME_ONLINE_LOCAL!=='1')throw Error('Local Worker required');
 const server=await serveLocal();const browser=await ({firefox}[engine]).launch({headless:true});report.matchedOnline=[];
 try{for(const device of selected(devices,'id','QA_THEME_DEVICES')){const group=await matchedOnline(browser,device);report.matchedOnline.push(group);console.log(JSON.stringify({device:device.id,groups:group.groups.map(g=>({side:g.side,identities:g.identities.length,modes:g.modes.length,comparisons:g.comparisons.length,adaptation:g.adaptation.length,failures:g.comparisons.filter(x=>!x.pass).length+g.adaptation.filter(x=>!x.pass).length})),errors:group.errors}));flush();}}
 finally{await browser.close();server.close();}
 const groups=report.matchedOnline.flatMap(d=>d.groups),states=report.cases.flatMap(c=>Object.values(c.states));
 const errors=report.matchedOnline.flatMap(d=>d.errors),failed=groups.flatMap(g=>[...g.comparisons,...g.adaptation]).filter(x=>!x.pass),expected=selected(devices,'id','QA_THEME_DEVICES').length*2;
 const summary={out,sha:report.htmlSha256,engine,groups:groups.length,expected,errors:errors.length,failed:failed.length,states:states.length,contrastFailures:states.filter(s=>s.fails.length).length,unmeasurable:states.reduce((n,s)=>n+Object.values(s.unknown).reduce((a,b)=>a+b,0),0)};
 report.summary=summary;flush();console.log(JSON.stringify(summary));if(errors.length||failed.length||groups.length!==expected||groups.some(g=>g.modes.length!==4||g.comparisons.length!==(g.identities.length+1)*2||g.adaptation.length!==(g.identities.length+1)*2)||summary.contrastFailures)process.exitCode=1;else if(summary.unmeasurable)process.exitCode=2;
})().catch(e=>{console.error(e);flush();process.exitCode=1;});