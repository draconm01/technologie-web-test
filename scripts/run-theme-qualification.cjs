'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {firefox}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const {scanTheme}=require('./theme-scan.cjs');
const html=path.resolve(process.env.QA_THEME_HTML||path.join(__dirname,'..','index.html'));
const assets=path.resolve(process.env.QA_THEME_ASSETS||path.dirname(html));
const workerOrigin=process.env.ONLINE_BASE||'http://127.0.0.1:8787';
if(!/^http:\/\/127\.0\.0\.1:[1-9]\d{0,4}$/.test(workerOrigin)||Number(workerOrigin.split(':').at(-1))>65535)throw Error('QA Worker must be an explicit IPv4 loopback origin');
if(process.env.QA_EXPECTED_SHA256&&crypto.createHash('sha256').update(fs.readFileSync(html)).digest('hex')!==process.env.QA_EXPECTED_SHA256.toLowerCase())throw Error('Wrong candidate');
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
 if(required)await page.locator(required).first().waitFor({state:'visible',timeout:6500});if(!c.device.hasTouch&&!label.endsWith('-hover'))await page.mouse.move(0,0);
 await page.addStyleTag({content:'*, *::before, *::after { animation:none !important; transition:none !important; }'}); await page.waitForTimeout(150);const data=await page.evaluate(scanTheme);let fails=[];
 const expectedRoot=label.startsWith('online-card-info-')?'modal':label==='online-entry-hover'?'modal':label.startsWith('online-')?'online':label.startsWith('quality')?'quality':null;
 if(expectedRoot&&data.activeRoot!==expectedRoot)fails.push('WRONG_ACTIVE_ROOT:'+data.activeRoot+' expected '+expectedRoot);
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
 await cap('home','.home-menu'); const actions=await page.locator('.home-menu [data-act]').evaluateAll(x=>[...new Set(x.map(e=>e.dataset.act))]);for(const a of actions.filter(a=>!menu.includes(a)))c.errors.push({state:'inventory',error:'Unmapped home action '+a}); await tryState('home-tools',async()=>{await click('.home-info-tools [data-act="unitcolors"]');await cap('unit-colors','#modal:not(.hidden) .modal');await go();await click('.home-info-tools [data-act="quality"]');await cap('quality-home','.qa-catalog-overlay .qa-catalog-modal');await click('.qa-file > summary');await click('.qa-file[open] .qa-test > summary');await page.locator('.qa-file[open] .qa-test[open] pre code').first().waitFor({state:'visible'});await page.locator('.qa-catalog-overlay details').evaluateAll(ds=>ds.forEach(d=>d.open=true));await cap('quality-home-expanded','.qa-test[open] pre code');}); await tryState('online-entry',async()=>{await go();if(!c.device.hasTouch){await page.locator('[data-online-open]').hover();await cap('online-entry-hover','[data-online-open]');}await click('[data-online-open]');if(!c.device.hasTouch)await page.mouse.move(0,0);await cap('online-entry','#onlineOverlay:not(.hidden)');});
 for(const act of menu)await tryState(act,async()=>{
  await go();await click('.home-menu [data-act="'+act+'"]');await cap(act,'#modal:not(.hidden) .modal');
  if(act==='guide'){const n=await page.locator('details.tg-faction').count();for(let i=0;i<n;i++){const d=page.locator('details.tg-faction').nth(i);if(!(await d.evaluate(e=>e.open)))await d.locator('summary').click();}await cap('guide-expanded','details.tg-faction[open]');}
  if(act==='new'){await click('[data-act="opponentmode"][data-mode="manual"]');await click('[data-act="opponentpicker"]');await cap('opponent-picker','.opponent-option');}
  if(act==='codex'){await click('[data-act="codexdetail"]');await cap('codex-detail','.codex-detail');}
  if(act==='discovery'){const ids=await page.locator('[data-act="discoverystep"][data-i]').evaluateAll(x=>[...new Set(x.map(e=>e.dataset.i))]);if(!ids.length)throw Error('No discovery steps');for(const i of ids){await click('[data-act="discoverystep"][data-i="'+i+'"]');await cap('discovery-'+i,'.tech31-discovery');}}
  if(act==='settings'){await click('#modal .secondary-page-modal [data-act="quality"]');await cap('quality','.qa-catalog-overlay .qa-catalog-modal');await click('.qa-file > summary');await click('.qa-file[open] .qa-test > summary');await page.locator('.qa-file[open] .qa-test[open] pre code').first().waitFor({state:'visible'});await page.locator('.qa-catalog-overlay details').evaluateAll(ds=>ds.forEach(d=>d.open=true));await cap('quality-expanded','.qa-test[open] pre code');}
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
(async()=>{
 const server=await serveLocal(); const browser=await ({firefox}[engine]).launch(process.env.QA_THEME_EXECUTABLE?{executablePath:process.env.QA_THEME_EXECUTABLE,headless:true}:{headless:true});
 try{for(const device of selected(devices,'id','QA_THEME_DEVICES')){
  if(only==='switch'||only==='all'){await switchTheme(browser,device);flush();}
  if(only==='switch')continue;
  for(const mode of selected(modes,'id','QA_THEME_MODES')){
   const c={device,mode,states:{},errors:[]};report.cases.push(c);
   if(only==='pages'||only==='all')try{await pages(browser,c);}catch(e){c.errors.push({state:'pages',error:e.message});}
   if(only==='tutorials'||only==='all')for(const [id,finish,done] of modules.filter(x=>!process.env.QA_THEME_MODULES||process.env.QA_THEME_MODULES.split(',').includes(x[0])))await tutorial(browser,c,id,finish,done);
   if(only==='online'||only==='all'){await online(browser,c);if(process.env.QA_THEME_ONLINE_LOCAL==='1'&&process.env.QA_THEME_ONLINE_EXTENDED!=='0')await onlineExtended(browser,c);} console.log(device.id,mode.id,'states',Object.keys(c.states).length,'errors',c.errors.length,'failures',Object.values(c.states).filter(s=>s.fails.length).length);flush();
  }
 }}finally{await browser.close();if(server)server.close();}
 compare();flush();
 const states=report.cases.flatMap(c=>Object.values(c.states));const errors=report.cases.reduce((n,c)=>n+c.errors.length,0);const failures=states.filter(s=>s.fails.length).length;const mismatch=report.comparisons.filter(c=>c.missing||c.changed.length||!c.shared).length;
 console.log(JSON.stringify({out,cases:report.cases.length,states:states.length,contrastMeasured:states.reduce((n,s)=>n+s.textChecked,0),unmeasurable:states.reduce((n,s)=>n+Object.values(s.unknown).reduce((a,b)=>a+b,0),0),errors,failures,mismatch,staticRisks:report.staticRisks.length}));
 if(!states.length||errors||failures||mismatch||report.adaptation.some(a=>a.unchanged.length))process.exitCode=1;else if(states.some(s=>Object.keys(s.unknown).length))process.exitCode=2;
})().catch(e=>{console.error(e);flush();process.exitCode=1;});
