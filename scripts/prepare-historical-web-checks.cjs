const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
// Generates a private working copy. Never add generated sources to the Web repository.
const alignStarters=process.argv[4]==='--align-45-starters';
if(process.argv.length!==(alignStarters?5:4)) throw Error('Usage: node scripts/prepare-historical-web-checks.cjs HISTORICAL_TESTS_DIR NEW_OUTPUT_DIR [--align-45-starters]');
const sourceDir=path.resolve(process.argv[2]);
const webFile=path.resolve(__dirname,'..','index.html');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
assert.match(base,/^http:\/\/(?:127\.0\.0\.1|localhost)(?::\d{1,5})?\/$/,'Use a loopback HTTP root for this local comparison');
const output=path.resolve(process.argv[3]);
const fixture=fs.readFileSync(webFile,'utf8');
const digest=crypto.createHash('sha256').update(fixture).digest('hex');
const marker="loadUiPrefs();applyUiPrefs();$('game').replaceChildren();deferredGameRender=true;openHome();";
const scripts=[...fixture.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m=>m[1]).filter(x=>x.includes(marker));
assert.equal(scripts.length,1);assert.equal(scripts[0].split(marker).length,2);
assert.notEqual(output,sourceDir);
const relative=path.relative(path.dirname(webFile),output);
assert(relative.startsWith('..'+path.sep)||path.isAbsolute(relative),'Use an output directory outside the Web checkout');
const suites=['user-journey','advanced','tactical','hidden','audit','full','differential','action'];
const helpers=['advanced','tactical','audit','full','action','scenarios','duel','duel_adapter','reaction-check'];
function put(dir,file,text){fs.writeFileSync(path.join(dir,file),text);}
function once(s,from,to){assert.equal(s.split(from).length,2,'Unexpected structure: '+from);return s.replace(from,to);}
// Git blob hashes pin the historical inputs; no private source is embedded here.
const sourceBlobs={
  "action.cjs": "639c6163848d2102e63b0de6fd996f339d1f0266",
  "action.spec.cjs": "532982989d37302858e35348cf9a37d124c4e013",
  "advanced.cjs": "5727050bd6eacbce5872eb910aa7325f1e88d7f5",
  "advanced.spec.cjs": "b2f9d399d235eabaa196902697f2fa2ac2623d79",
  "audit.cjs": "9d3fa3ca02e42e885c131ba291d7b8bf8ea98e4f",
  "audit.spec.cjs": "29a1f42463c7ae8a2f80f260a3e7da749b954d90",
  "differential.spec.cjs": "8dd03d928c8f12defb4d8d2a44fd0a68758220a6",
  "duel.cjs": "814b05b8a8e27c15268a7a72c6d66acb856fc3ef",
  "duel_adapter.cjs": "afaea189d79b25273bba30a1fee02778fb77f546",
  "engine_source.js": "de9ceff1046b5baf6407b47a5b78d0699bb25e2a",
  "full.cjs": "5fab3dd33510fd896579f8bed418190ba48dea1b",
  "full.spec.cjs": "f3d7df0ea31064b5a22f0f8e36879d0e97c0f167",
  "hidden.spec.cjs": "89c0725397e2ae287507df0a291a14d20243d49a",
  "reaction-check.cjs": "a0cc70013fb3739edc3828af48a2093956c899fb",
  "scenarios.cjs": "faabc895f07082a19fc5545aa904d150e52964ac",
  "tactical.cjs": "0fcf61d64965b4fc90f4ab3380dd2ac9dccebe79",
  "tactical.spec.cjs": "e883e6232ed712060b2cf9841c8f4a94ebab8b59",
  "user-journey.spec.cjs": "52408c0ecae345cb6aa6658c451940680f3b1689"
};
function load(file){
 const bytes=fs.readFileSync(path.join(sourceDir,file));
 const sha=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 assert.equal(sha,sourceBlobs[file],'Unexpected historical source: '+file);
 return bytes;
}
const legacyEngine=load('engine_source.js');
const legacyBlob=crypto.createHash('sha1').update('blob '+legacyEngine.length+'\0').update(legacyEngine).digest('hex');
assert.equal(legacyBlob,'de9ceff1046b5baf6407b47a5b78d0699bb25e2a');
fs.mkdirSync(output,{mode:0o700});
const target=path.join(output,'web-vm');fs.mkdirSync(target,{mode:0o700});
for(const k of helpers){const f=k+'.cjs';const s=load(f);put(output,f,s);put(target,f,s);}
put(output,'journal-projection.cjs',`'use strict';
function text(s) {
 return s.normalize('NFC').replace(/\\s/gu,'')
   .replace(/^(⚡Coût:)-(?=\\d)/u,'$1')
   .replace(/^(Tour\\d+)—(?=joueur:|ordinateur:)/u,'$1')
   .replace(/NEXUS—LACONSCIENCEMÉCANIQUE/gu,'NEXUSLACONSCIENCEMÉCANIQUE');
}
function project(s) {
 if (Array.isArray(s)) return s.map(project);
 if (!s || typeof s !== 'object') return s;
 return Object.fromEntries(Object.entries(s).map(([k,v])=>[
   k,k==='log'&&Array.isArray(v)?v.map(i=>({...i,t:typeof i.t==='string'?text(i.t):i.t})):project(v)
 ]));
}
module.exports={project};
`);
let oracle=String(legacyEngine);
if(alignStarters){
 // Identical 45-card input in both engines, not identical expected outputs.
 // Only the pinned oracle's starter list and its old construction size are projected.
 const starters=require('./compare-starter-decks.cjs').engine(webFile).describe();
 const ids=Object.fromEntries(Object.entries(starters).map(([fid,cards])=>{
  assert.equal(cards.length,45,'Expected a 45-card candidate');
  return [fid,cards.map(c=>c.id)];
 }));
 assert.equal(Object.keys(ids).length,6);
 oracle=once(oracle,'d.length<=60&&(!complete||d.length===60)','d.length<=45&&(!complete||d.length===45)');
 oracle=once(oracle,marker,`const qaStarterInput=${JSON.stringify(ids)};defaultDeck=fid=>qaStarterInput[fid].slice();`+marker);
}
put(output,'engine_source.js',oracle);
put(target,'engine_source.js',scripts[0]);
for(const k of suites){
 const f=k+'.spec.cjs';let s=String(load(f));
 if(k==='user-journey'){
  // Keep the real HTTP entrypoint and asset requests, without installing an engine probe.
  s=s.replace(/^.*(?:readFileSync\(__dirname|page\.route\().*\r?\n/gm,'');
 }else{
  s=s.replaceAll("__dirname+'/reference/TECHNOLOGIE.html'",JSON.stringify(webFile));
  s=s.replaceAll('787c8df477aec7bf3d8d811709b8250e2b2bdc68375766cc4e20b6896b360f79',digest);
 }
 s=s.replaceAll('http://qa.local/game',base);
 if(k==='advanced'||k==='differential'){
  s="const {project}=require('./journal-projection.cjs');\n"+s;
  s=once(s,'expect(actual).toEqual(expected)','expect(project(actual)).toEqual(project(expected))');
 }
 if(k==='hidden')s=once(s,"require('./duel_adapter.cjs')","require('./web-vm/duel_adapter.cjs')");
 if(k==='advanced'){
  s=once(s,"require('./duel.cjs')","require('./web-vm/duel.cjs')");
  s=once(s,"require('./reaction-check.cjs')","require('./web-vm/reaction-check.cjs')");
 }
 put(output,f,s);
}
console.log(JSON.stringify({webHtmlSha256:digest,historicalEngineBlob:legacyBlob,alignedStarterSize:alignStarters?45:null,suites:suites.length}));
