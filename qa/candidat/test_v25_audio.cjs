'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {firefox}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const {startFixtureGame,openSyntheticSave,installSyntheticFixture,storedGame}=require('../../tests/web45-helpers.cjs');
const root=path.resolve(__dirname,'../..'),out=process.env.QA_REPORT_DIR||require('node:os').tmpdir(),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),manifest=JSON.parse(fs.readFileSync(path.join(root,'assets/audio/manifest.json'),'utf8'));
const rows=[],requests=[];
const diag=p=>p.evaluate(()=>window.TechnologieAudio.diagnostics());
const has=(d,k)=>d.events.some(x=>x.kind==='effect'&&x.kindName===k);
const fixture=({key})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game,uid=g.uid+1;g.uid=uid+1;Object.assign(g,{turn:4,seq:4,phase:'reaction',reaction:{after:'player_attack',attackers:[uid],blocks:{[uid]:[uid+1]}},stack:[],pendingAttack:[],aiStage:null,blocks:{}});Object.assign(g.p,{gold:0,goldMax:4,turns:2,hp:20,hand:['t7'],units:[{uid,id:'n2',atk:3,hp:3,dmg:0,entered:0,bonus:0,exhaust:false}]});Object.assign(g.a,{gold:0,goldMax:2,turns:2,hp:20,hand:['t7'],units:[{uid:uid+1,id:'n2',atk:3,hp:3,dmg:0,entered:0,bonus:0,exhaust:false}]});localStorage.setItem(key,JSON.stringify(s));};
async function run(browser,base,name,w,h,body){
 if(process.env.QA_AUDIO_FILTER&&!name.includes(process.env.QA_AUDIO_FILTER))return;
 const row={name,w,h,status:'FAIL',errors:[]};rows.push(row);
 const c=await browser.newContext({viewport:{width:w,height:h},hasTouch:w<1000,colorScheme:w<1000?'dark':'light',reducedMotion:name.includes('reduced')?'reduce':'no-preference'});const p=await c.newPage();
 p.on('pageerror',e=>row.errors.push(e.message));p.on('requestfailed',r=>{if(r.url().includes('/assets/audio/'))row.errors.push(r.url()+' '+r.failure()?.errorText);});
 await p.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
 try{await body(p,row);assert.deepEqual(row.errors,[]);row.status='PASS';}catch(e){row.error=String(e.stack||e);row.diag=await diag(p).catch(()=>null);}finally{await c.close();}
 console.log(JSON.stringify({name,status:row.status,error:row.error,errors:row.errors}));
}
async function waitReady(p){await p.waitForFunction(()=>window.TechnologieAudio?.profile==='tactical-static-v25');}
async function openSettings(p){const bt=p.locator('[data-act="settings"],#settingsBtn').filter({visible:true}).first();await bt.click();await p.locator('#techAudioSettings').waitFor();}
(async()=>{
 const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://127.0.0.1').pathname;if(u==='/'||u==='/index.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html);return;}if(!u.startsWith('/assets/')&&!u.startsWith('/quality/')){res.writeHead(404).end();return;}const f=path.resolve(root,'.'+u);if(!f.startsWith(root+path.sep)||!fs.existsSync(f)){res.writeHead(404).end();return;}if(u.endsWith('.wav'))requests.push(u);res.writeHead(200,{'Content-Type':u.endsWith('.wav')?'audio/wav':u.endsWith('.webp')?'image/webp':'application/octet-stream'});fs.createReadStream(f).pipe(res);});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/index.html';const browser=await firefox.launch({headless:true});
 try {
 await run(browser,base,'decode-catalog',1280,900,async(p,row)=>{
  await p.goto(base);await waitReady(p);const d=await diag(p);assert.equal(d.unlocked,false);assert.equal(d.loops.music,null);
  row.decoded=await p.evaluate(async names=>{const c=new AudioContext(),out=[];try{for(const n of names){const r=await fetch('./assets/audio/'+n+'.wav');if(!r.ok)throw Error(n+' HTTP '+r.status);const b=await c.decodeAudioData(await r.arrayBuffer());let max=0,rms=0;const a=b.getChannelData(0);for(let i=0;i<a.length;i++){max=Math.max(max,Math.abs(a[i]));rms+=a[i]**2;}const rmsRange=(start,end)=>{let sum=0;for(let i=start;i<end;i++)sum+=a[i]**2;return Math.sqrt(sum/(end-start));};const edge=Math.min(Math.round(b.sampleRate*.10),Math.floor(a.length/2));let minSecond=Infinity,maxSecond=0;for(let i=0;i+b.sampleRate<=a.length;i+=b.sampleRate){const v=rmsRange(i,i+b.sampleRate);minSecond=Math.min(minSecond,v);maxSecond=Math.max(maxSecond,v);}out.push({n,seconds:b.duration,max,rms:Math.sqrt(rms/a.length),ends:[a[0],a.at(-1)],edgeRms:[rmsRange(0,edge),rmsRange(a.length-edge,a.length)],minSecond:Number.isFinite(minSecond)?minSecond:null,maxSecond});}}finally{await c.close();}return out;},Object.keys(manifest.assets));
  for(const a of row.decoded){
   const meta=manifest.assets[a.n],bytes=fs.readFileSync(path.join(root,'assets/audio',meta.file));
   assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),meta.sha256,a.n+' SHA');
   assert.equal(bytes.length,meta.bytes,a.n+' size');assert(a.max>.45&&a.max<.8,a.n);assert(a.rms>.012,a.n);
   if(meta.loop){assert(a.seconds>=24,a.n+' long loop');assert(Math.abs(a.ends[0]-a.ends[1])<.02,a.n+' seam');assert(a.edgeRms.every(x=>x>.04),a.n+' no silence at join');assert(a.minSecond>.06&&a.maxSecond/a.minSecond<2.2,a.n+' steady bed');}
   else assert(Math.abs(a.ends[0])<.02&&Math.abs(a.ends[1])<.02,a.n+' one-shot boundary');
   assert(Math.abs(a.seconds-meta.seconds)<.004,a.n);
  }
  assert.equal(row.decoded.filter(a=>manifest.assets[a.n].loop).length,10);
 });
 await run(browser,base,'exclusive-background-transitions',390,844,async(p,row)=>{
  await p.addInitScript(()=>{const Native=window.Audio,media=[];window.__qaAudio=media;window.__qaMaxBackground=0;window.Audio=function(...args){const a=new Native(...args);media.push(a);return a;};window.Audio.prototype=Native.prototype;
   const count=()=>media.filter(a=>a.loop&&!a.paused&&!a.muted&&a.volume>0).length;
   setInterval(()=>{window.__qaMaxBackground=Math.max(window.__qaMaxBackground,count());},10);
   for(const method of ['play','pause']){const fn=HTMLMediaElement.prototype[method];HTMLMediaElement.prototype[method]=function(...args){const result=fn.apply(this,args);window.__qaMaxBackground=Math.max(window.__qaMaxBackground,count());return result;};}
  });
  const active=()=>p.evaluate(()=>window.__qaAudio.filter(a=>a.loop&&!a.paused&&!a.muted&&a.volume>0).map(a=>a.src.split('/').pop()));
  const wait=async name=>{await p.waitForFunction(n=>window.__qaAudio.filter(a=>a.loop&&!a.paused&&!a.muted&&a.volume>0).map(a=>a.src.split('/').pop()).join(',')===n+'.wav',name,{timeout:5000});assert.deepEqual(await active(),[name+'.wav']);};
  await startFixtureGame(p,base);await waitReady(p);await wait('amb_nyx');
  const old=await storedGame(p);
  const scene=(phase,fid='nyx')=>p.evaluate(({phase,fid})=>{const side={fid,hp:20,gold:1,mods:0,turns:1,units:new Map()};TechnologieAudio.update('solo',{phase,stack:[],p:side,a:side},null);},{phase,fid});
  await scene('reaction');await wait('music_combat');
  await scene('main1','biosyn');await wait('amb_biosyn');
  await scene('finished');await wait('music_menu');
  await scene('main1');await wait('amb_nyx');
  for(let i=0;i<8;i++){await scene('reaction');await scene('main1');}await wait('amb_nyx');
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));});assert.deepEqual(await active(),[]);
  await p.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});await wait('amb_nyx');
  row.maxBackground=await p.evaluate(()=>window.__qaMaxBackground);assert.equal(row.maxBackground,1);
  assert.deepEqual(await storedGame(p),old);
 });
 await run(browser,base,'settings-and-mixing-desktop',1366,900,async(p,row)=>{
  await startFixtureGame(p,base);await waitReady(p);await p.waitForFunction(()=>{const d=TechnologieAudio.diagnostics();return d.loops.music===null&&d.loops.ambience?.name==='amb_nyx'&&d.loops.ambience.ready>=2&&!d.loops.ambience.paused;});
  let d=await diag(p);assert.equal(d.loops.music,null);assert(d.loops.ambience.volume>0);row.initial=d;
  await openSettings(p);
  const old=await storedGame(p);
  await p.locator('[data-audio-toggle="music"]').click();d=await diag(p);assert.equal(d.loops.music,null);assert(d.loops.ambience);
  await p.locator('[data-audio-toggle="ambience"]').click();d=await diag(p);assert.equal(d.loops.ambience,null);
  await p.locator('[data-audio-toggle="music"]').click();await p.waitForFunction(()=>TechnologieAudio.diagnostics().loops.music?.ready>=2);assert.equal((await diag(p)).loops.ambience,null);await p.locator('[data-audio-toggle="ambience"]').click();
  await p.locator('#techMusicVolume').fill('85');await p.locator('#techAmbientVolume').fill('15');await p.locator('#techAudioVolume').fill('80');
  await p.waitForTimeout(700);assert.equal(await p.locator('#techMusicValue').innerText(),'85');assert.equal(await p.locator('#techAmbientValue').innerText(),'15');const regular=await diag(p);assert.equal(regular.loops.music,null);assert(regular.loops.ambience.volume>0&&regular.loops.ambience.volume<.04);
  await p.locator('[data-audio-test]').click();await p.waitForTimeout(260);d=await diag(p);assert(has(d,'attack'));assert(d.ducking);assert.equal(d.loops.music,null);assert(d.loops.ambience.volume<regular.loops.ambience.volume*.75);assert(d.events.some(e=>e.kindName==='attack'&&e.team==='p'&&e.pan<0));
  await p.locator('[data-audio-toggle="effects"]').click();assert.equal((await diag(p)).voices.length,0);
  await p.locator('[data-audio-toggle="sound"]').click();d=await diag(p);assert.equal(d.loops.music,null);assert.equal(d.loops.ambience,null);
  const prefs=await p.evaluate(()=>TechnologieAudio.settings());assert.equal(prefs.sound,false);assert.equal(prefs.effects,false);assert.equal(prefs.musicVolume,85);assert.equal(prefs.ambientVolume,15);
  assert.deepEqual(await storedGame(p),old);
  await p.reload();await waitReady(p);assert.deepEqual(await p.evaluate(()=>TechnologieAudio.settings()),prefs);row.final=await diag(p);
 });
 await run(browser,base,'combat-portrait-reduced',390,844,async(p,row)=>{
  await openSyntheticSave(p,base,fixture);await waitReady(p);
  await p.waitForFunction(()=>TechnologieAudio.diagnostics().loops.music?.name==='music_combat');const before=await storedGame(p);
  await p.locator('[data-act="passreact"],[data-act="pass"],[data-act="resolveReact"]').filter({visible:true}).first().click();
  await p.waitForTimeout(1350);const d=await diag(p);row.audio=d;const after=await storedGame(p);assert.notDeepEqual(after,before);
  assert(has(d,'attack'));assert(has(d,'shield'));assert(has(d,'destroy'));assert(d.events.some(e=>e.kindName==='attack'&&e.team==='p'));
 });

 await run(browser,base,'energy-alerts-and-installation',844,390,async(p,row)=>{
  const energy=({key})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game;Object.assign(g,{phase:'main1',reaction:null,stack:[]});Object.assign(g.p,{hand:['t4','m1'],gold:1,goldMax:1,units:[]});localStorage.setItem(key,JSON.stringify(s));};
  await openSyntheticSave(p,base,energy);await waitReady(p);const old=await storedGame(p);
  const target=p.locator('.technology-energy-attempt[data-act="energy-tech-feedback"]').first();await target.click();await p.locator('#technologyEnergyFeedback').waitFor({state:'visible'});assert(has(await diag(p),'warning'));assert.deepEqual(await storedGame(p),old);
  const install=({key})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game;Object.assign(g,{phase:'main1',reaction:null,stack:[]});Object.assign(g.p,{hand:['m1'],gold:4,goldMax:4,units:[]});localStorage.setItem(key,JSON.stringify(s));};
  await installSyntheticFixture(p,install);await waitReady(p);await p.locator('#handSection [data-act="hand"][data-i="0"]').click();await p.locator('[data-act="playselected"]').click();await p.waitForTimeout(1000);assert(has(await diag(p),'install'));row.audio=await diag(p);
 });

 await run(browser,base,'danger-alert',390,844,async(p,row)=>{
  const danger=({key})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game,uid=g.uid+1;g.uid=uid;Object.assign(g,{turn:4,seq:4,phase:'reaction',reaction:{after:'ai_combat',attackers:[uid],blocks:{}},stack:[],pendingAttack:[],aiStage:null,blocks:{}});Object.assign(g.p,{gold:0,goldMax:4,turns:2,hp:8,hand:['t7'],units:[]});Object.assign(g.a,{gold:0,goldMax:2,turns:2,hp:20,hand:['t7'],units:[{uid,id:'n2',atk:3,hp:3,dmg:0,entered:0,bonus:0,exhaust:false}]});localStorage.setItem(key,JSON.stringify(s));};
  await openSyntheticSave(p,base,danger);await waitReady(p);await p.locator('[data-act="resolveReact"]').click();await p.waitForTimeout(1400);assert(has(await diag(p),'danger'));row.danger=await diag(p);assert((await storedGame(p)).p.hp<=5);
 });
 for(const outcome of ['victory','defeat'])await run(browser,base,'result-'+outcome,390,844,async(p,row)=>{
   const ending=({key,outcome})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game,uid=g.uid+1,p=outcome==='victory';g.uid=uid;Object.assign(g,{turn:4,seq:4,phase:'reaction',reaction:{after:p?'player_attack':'ai_combat',attackers:[uid],blocks:{}},stack:[],pendingAttack:[],aiStage:null,blocks:{}});Object.assign(g.p,{gold:0,goldMax:4,turns:2,hp:p?20:3,hand:['t7'],units:p?[{uid,id:'n2',atk:3,hp:3,dmg:0,entered:0,bonus:0,exhaust:false}]:[]});Object.assign(g.a,{gold:0,goldMax:2,turns:2,hp:p?3:20,hand:['t7'],units:p?[]:[{uid,id:'n2',atk:3,hp:3,dmg:0,entered:0,bonus:0,exhaust:false}]});localStorage.setItem(key,JSON.stringify(s));};
   await openSyntheticSave(p,base,ending,{outcome});await waitReady(p);await p.locator('[data-act="resolveReact"]').click();await p.waitForTimeout(1300);assert(has(await diag(p),outcome));row[outcome]=await diag(p);
 });
 await run(browser,base,'factions-and-visibility',390,844,async(p,row)=>{
  await startFixtureGame(p,base);await waitReady(p);const old=await storedGame(p);row.factions=[];
  for(const f of ['helios','nyx','synode','spectre','biosyn','nexus']){
   await p.evaluate(fid=>{const side={fid,hp:20,gold:1,mods:0,turns:1,units:new Map()};TechnologieAudio.update('solo',{phase:'main1',stack:[],p:side,a:side},null);},f);
   await p.waitForFunction(f=>{const d=TechnologieAudio.diagnostics();return d.loops.ambience?.name==='amb_'+f&&d.loops.ambience.ready>=2&&!d.loops.ambience.paused;},f);
   const d=await diag(p);assert(has(d,'sig_'+f));row.factions.push({f,ambience:d.loops.ambience});
  }
  await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));});const hidden=await diag(p);assert.equal(hidden.loops.ambience,null);assert.equal(hidden.loops.music,null);assert.equal(hidden.voices.length,0);
  await p.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));});await p.waitForFunction(()=>TechnologieAudio.diagnostics().loops.ambience?.ready>=2);
  assert.deepEqual(await storedGame(p),old);row.audio=await diag(p);
 });
 }finally{await browser.close();server.close();fs.writeFileSync(path.join(out,process.env.QA_AUDIO_FILTER?'audio-results-'+process.env.QA_AUDIO_FILTER+'.json':'audio-results.json'),JSON.stringify({sha:crypto.createHash('sha256').update(html).digest('hex'),browser:'firefox',rows,requests:[...new Set(requests)]},null,2));}if(rows.some(r=>r.status!=='PASS'))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
