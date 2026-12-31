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
(async()=>{const browser=await ({firefox}[engine]).launch({headless:true});const findings=[];const factions=['helios','nyx','synode','spectre','biosyn','nexus'];try{for(const mode of [modes[0],modes[2]]){const device=devices[1],c={device,mode,states:{},errors:[]};report.cases.push(c);for(const f of factions){let s;try{s=await setup(browser,device,mode);const {page,go,click}=s;await go();await click('.home-menu [data-act="codex"]');await click('.codex-faction[data-id="'+f+'"]');await page.locator('.codex-card.library-card-entry .battle-card[data-faction="'+f+'"]').first().waitFor();await capture(page,c,'codex-'+f,'.codex-card.library-card-entry .battle-card[data-faction="'+f+'"]');const count=await page.locator('.codex-card.library-card-entry .battle-card[data-faction="'+f+'"]').count();findings.push({mode:mode.id,faction:f,codexCount:count});
 await go();await click('.home-menu [data-act="new"]');await click('[data-act="faction"][data-id="'+f+'"]');await click('[data-act="opponentmode"][data-mode="manual"]');await click('[data-act="opponentpicker"]');await click('[data-act="opponentpick"][data-id="'+factions[(factions.indexOf(f)+1)%factions.length]+'"]');await click('[data-act="start"]');await capture(page,c,'game-'+f,'#fieldSection');
 }catch(e){c.errors.push({state:'faction-diagnostic-'+f,error:String(e.stack||e)});}finally{await s?.ctx.close()}}flush();console.log(mode.id,Object.keys(c.states).length,c.errors.length,Object.values(c.states).filter(s=>s.fails.length).length);}}finally{await browser.close()};report.scope="faction-contrast";report.findings=findings;flush();const errors=report.cases.flatMap(c=>c.errors);const fails=report.cases.flatMap(c=>Object.entries(c.states).filter(([k,s])=>s.fails.length).map(([k,s])=>[c.mode.id,k,s.fails]));console.log(JSON.stringify({out,errors:errors.length,fails,findings}));if(errors.length||fails.length||findings.length!==12||report.cases.reduce((n,c)=>n+Object.keys(c.states).length,0)!==24)process.exitCode=1;else if(report.cases.some(c=>Object.values(c.states).some(s=>Object.keys(s.unknown).length)))process.exitCode=2;})().catch(e=>{console.error(e);process.exitCode=1});