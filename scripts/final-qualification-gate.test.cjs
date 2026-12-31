'use strict';const {test}=require('node:test'),assert=require('node:assert/strict');const {plan}=require('./final-qualification-plan.cjs'),{validateFinalEvidence}=require('./final-qualification-gate.cjs');const rows=require('../tests/historical-820-map.json'),sha='a'.repeat(64);
function fixture(){return {kind:'FINAL_EXECUTION',qualityFiles:require('./public-quality-files.cjs').qualityManifest(),browser:'firefox',candidateSha256:sha,stages:plan.map(p=>({id:p.id,candidateSha256:sha,status:'PASS',exitCode:0,proof:'synthetic only',observedCount:p.expected})),register:{candidateSha256:sha,campaignType:'execution',purpose:'qualification',selectedModes:['web','smoke','historical'],observedOracles:818,registerCount:820,uniqueHistoricalOracles:818,counts:{PASS:820},modeErrors:{},missing:[],unrecognized:[],additionalTests:[],register:rows.map(r=>({...r,status:'PASS'}))},review:{themeVisual:'PASS',onlineIdentities:'PASS',proof:'synthetic only'}};}
test('all required evidence on one candidate only permits technical review, not publication',()=>assert.match(validateFinalEvidence(fixture(),sha).verdict,/NOT_PUBLICATION_APPROVAL/));
test('complement failure blocks even with 820 PASS',()=>{let x=fixture();x.stages.find(r=>r.id==='collection-titles').status='FAIL';assert.throws(()=>validateFinalEvidence(x,sha),/Nonpassing stage/);x=fixture();x.stages.find(r=>r.id==='theme-matrix').exitCode=2;assert.throws(()=>validateFinalEvidence(x,sha),/Nonzero stage/);});
test('missing or duplicate stage blocks',()=>{let x=fixture();x.stages.pop();assert.throws(()=>validateFinalEvidence(x,sha),/Missing or unexpected/);x=fixture();x.stages.push(x.stages[0]);assert.throws(()=>validateFinalEvidence(x,sha),/Duplicate stage/);});
test('wrong candidate, runner error, extra oracle or partial diagnostic blocks',()=>{let x=fixture();x.stages[2].candidateSha256='b'.repeat(64);assert.throws(()=>validateFinalEvidence(x,sha),/Stage candidate mismatch/);x=fixture();x.register.modeErrors.web='RUNNER_EXIT_1';assert.throws(()=>validateFinalEvidence(x,sha));x=fixture();x.register.additionalTests=[{status:'FAIL'}];assert.throws(()=>validateFinalEvidence(x,sha),/Register anomalies/);x=fixture();x.register.purpose='performance-diagnostic';assert.throws(()=>validateFinalEvidence(x,sha));});
test('unresolved visual/online review or incomplete count blocks',()=>{let x=fixture();x.review.themeVisual='PENDING';assert.throws(()=>validateFinalEvidence(x,sha),/Unresolved contrast/);x=fixture();x.stages.find(r=>r.id==='catalogue').observedCount=6;assert.throws(()=>validateFinalEvidence(x,sha),/Stage count mismatch/);});

const {recoveryRows}=require('./final-qualification-adjudication.cjs');
test('recovery requires exactly the distinct formerly failed paths and successful checks',()=>{const old=[{profile:'mobile',module:'x',ok:true},{profile:'desktop',module:'x',ok:false}];const fixed=[{profile:'desktop',module:'x',ok:true}];const pass=r=>r.ok;assert.equal(recoveryRows(old,fixed,2,pass),2);assert.throws(()=>recoveryRows(old,[],2,pass));assert.throws(()=>recoveryRows(old,[{profile:'mobile',module:'x',ok:true}],2,pass));assert.throws(()=>recoveryRows(old,[{...fixed[0],ok:false}],2,pass));assert.throws(()=>recoveryRows(old,[...fixed,...fixed],2,pass));});
test('recovered or adjudicated status without hashed raw evidence blocks',()=>{for(const [id,status] of [['tutorial-audit','PASS_AFTER_RECOVERY'],['theme-matrix','ADJUDICATED_REVIEW'],['worker-ui','ADJUDICATED_REVIEW']]){const x=fixture();x.stages.find(r=>r.id===id).status=status;assert.throws(()=>validateFinalEvidence(x,sha),/Missing hashed evidence/);}});

test('missing or altered separated quality resources block qualification',()=>{for(const modify of [x=>delete x.qualityFiles,x=>x.qualityFiles[0].sha256='b'.repeat(64)]){const x=fixture();modify(x);assert.throws(()=>validateFinalEvidence(x,sha),/Separated quality resource manifest mismatch/);}});

test('missing random online card comparisons require identical seeded identities for exact device, side and comparison',()=>{
 const {verifyMissingOnlineCardPair}=require('./final-qualification-adjudication.cjs');
 const coverage=['system-dark-light','explicit-dark-light','dark-system-explicit','light-system-explicit'].map(comparison=>({device:'desktop',side:'host',comparison,first:['a','b'],second:['b','a'],shared:['a','b']}));
 const pair=(effective,reason)=>({device:'desktop',state:'online-card-info-host',effective,reason,missing:true});
 const sys='No identical card drawn across system and explicit choice',theme='No identical card drawn across light and dark for adaptation comparison';
 for(const x of [pair('dark',sys),pair('light',sys),pair('system-dark-light',theme),pair('explicit-dark-light',theme)])verifyMissingOnlineCardPair(x,coverage);
 const target=pair('system-dark-light',theme);
 for(const x of [{...target,device:'mobile'},{...target,state:'online-card-info-guest'},{...target,state:'online-game-host'},{...target,reason:sys},{...target,effective:'unknown'},{...target,missing:false}])assert.throws(()=>verifyMissingOnlineCardPair(x,coverage));
 assert.throws(()=>verifyMissingOnlineCardPair(target,coverage.slice(1)));
 assert.throws(()=>verifyMissingOnlineCardPair(target,[...coverage,coverage[0]]));
 for(const invalid of [{...coverage[0],shared:[]},{...coverage[0],first:['a','c']},{...coverage[0],second:['a','a']}])assert.throws(()=>verifyMissingOnlineCardPair(target,[invalid,...coverage.slice(1)]));
});

test('shared battle-card signatures require an exact clean seeded online comparison',()=>{
 const {verifyChangedOnlineCardPair}=require('./final-qualification-adjudication.cjs');
 const clean={device:'mobile',effective:'dark',state:'online-game-host',shared:true,changed:[]};
 const keys=['BUTTON||battle-card.card.online-card||||','BUTTON||art-muted.battle-card.card.online-card||||','BUTTON||art-muted.battle-card.card.card-energy-unavailable.online-card||||'];
 for(const key of keys)verifyChangedOnlineCardPair({...clean,changed:[{key}]},[clean]);
 const row={...clean,changed:[{key:keys[0]}]};
 for(const bad of [{...clean,device:'desktop'},{...clean,effective:'light'},{...clean,state:'online-game-guest'},{...clean,shared:false},{...clean,missing:true},{...clean,changed:row.changed}])assert.throws(()=>verifyChangedOnlineCardPair(row,[bad]));
 assert.throws(()=>verifyChangedOnlineCardPair({...row,changed:[{key:'BUTTON||battle-card.unknown||||'}]},[clean]));
 assert.throws(()=>verifyChangedOnlineCardPair({...row,state:'offline-game'},[{...clean,state:'offline-game'}]));
});