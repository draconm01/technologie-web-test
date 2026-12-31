'use strict';
// A nonzero raw execution may never be relabelled exit 0. Only these narrow,
// independently evidenced V22 recoveries/adjudications may reach technical review.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
function ref(r){assert(r&&typeof r.file==='string'&&/^[a-f0-9]{64}$/.test(r.sha256),'Missing hashed evidence');assert.equal(hash(r.file),r.sha256,'Evidence hash mismatch');return r.file;}
const json=r=>JSON.parse(fs.readFileSync(ref(r),'utf8'));
const distinct=a=>new Set(a).size===a.length;
const profileKey=r=>r.profile+'|'+(r.module??r.test);
function tutorialOK(r,exit=false){return r.completed&&r.blocked.length===0&&r.errors.length===0&&r.steps.every(s=>s.flags.length===0)&&(!exit||[r.finishRestoration,r.quitRestoration].every(x=>x?.sameGame===true&&x.training===null&&x.panel===false&&x.cue===0&&x.hub===true));}
function recoveryRows(oldRows,newRows,expected,pass){
 assert.equal(oldRows.length,expected);assert(distinct(oldRows.map(profileKey)));assert(distinct(newRows.map(profileKey)));
 const failed=oldRows.filter(r=>!pass(r));assert(failed.length>0);
 assert.deepEqual(newRows.map(profileKey).sort(),failed.map(profileKey).sort(),'Recovery must cover exactly failed paths');
 assert(newRows.every(pass),'Recovery contains a failure');return oldRows.length;
}
function recover(r,stage,sha){
 const a=r.adjudication;assert(a&&r.exitCode===1&&r.status==='PASS_AFTER_RECOVERY','Invalid recovered stage');
 const original=json(a.originalProgress);assert.equal(original.candidateSha256,sha);
 const raw=original.stages.find(s=>s.id===stage.id);assert.equal(raw.status,'FAIL');assert.equal(raw.exitCode,r.exitCode);
 const progress=json(a.recoveryProgress);assert.equal(progress.candidateSha256,sha);assert.equal(progress.state,'complete');
 const s=progress.stages.find(s=>s.id===a.recoveryId);assert(s&&s.status==='PASS'&&s.exitCode===0);assert.equal(s.candidateSha256,sha);assert.equal(path.resolve(s.report),path.resolve(ref(a.recoveryReport)));
 const now=json(a.recoveryReport);
 if(stage.id==='tutorial-position'){
  assert.equal(now.runs.length,42);assert(distinct(now.runs.map(profileKey)));assert(now.runs.every(x=>tutorialOK(x)));assert.equal(s.passed,42);return;
 }
 const old=json(a.originalReport);
 if(stage.id==='tutorial-exit'){
  const prior=json(a.partialProgress);assert.equal(prior.candidateSha256,sha);assert.equal(prior.stages.find(x=>x.id==='tutorial-exit').report,ref(a.originalReport));assert.equal(prior.stages.find(x=>x.id==='tutorial-exit').passed,5);
  recoveryRows(old.runs,now.runs,stage.expected,x=>tutorialOK(x,true));
 }else if(stage.id==='tutorial-audit'){
  recoveryRows(old.runs,now.runs,stage.expected,x=>tutorialOK(x));
  assert(now.runs.every(x=>x.focusDiagnostics?.some(d=>d.recovered&&d.samples.some(v=>v.focus&&v.cue))),'Missing focus timing evidence');
 }else if(stage.id==='pages'){
  assert(now.results.every(x=>x.checks>=10&&!x.errors.length));
  recoveryRows(old.results,now.results,stage.expected,x=>x.status==='OK'&&!x.errors.length);
 }else throw Error('Unsupported recovery stage');
 assert.equal(s.passed, (now.runs??now.results).length);
}
function report(r,sha,scope){
 const d=json(r);assert.equal(d.htmlSha256,sha);assert.equal(d.engine,'firefox');assert.equal(d.scope,scope);assert.deepEqual(d.staticRisks,[]);
 assert(d.cases.length>0&&d.cases.every(c=>c.errors.length===0&&Object.keys(c.states).length>0));
 const states=d.cases.flatMap(c=>Object.values(c.states));
 assert(states.every(s=>s.fails.length===0&&s.bad.length===0),'Contrast or state failure');
 const grad=states.flatMap(s=>s.gradientSamples);assert(grad.length>0&&grad.every(g=>g.min>=g.limit),'Gradient minimum failure');
 assert(d.adaptation.every(a=>a.unchanged.length===0),'Theme adaptation failure');return {d,states};
}
const mismatch=d=>d.comparisons.filter(c=>c.missing||c.changed.length||!c.shared);
function profiles(d){const keys=d.cases.filter(c=>!c.switch).map(c=>c.device.id+'|'+c.mode.id);assert.deepEqual(keys.sort(),['mobile','desktop','landscape'].flatMap(x=>['system-dark','system-light','explicit-dark','explicit-light'].map(m=>x+'|'+m)).sort(),'Incomplete theme profiles');}
function verifyVisual(a,sha){
 const note=fs.readFileSync(ref(a.reviewNote),'utf8');assert(note.includes(sha)&&note.includes('80 captures')&&note.includes('24 captures'),'Missing targeted visual review');
 const m=json(a.visualManifest);assert.equal(m.length,80);assert(distinct(m.map(x=>x.file)));assert(m.every(x=>hash(path.join(path.dirname(a.matrix.file),x.file))===x.sha256),'Visual sample hash mismatch');
 assert(a.visualScope==='TARGETED_NOT_EXHAUSTIVE','Missing review limitation');assert.equal(a.factionCaptures.length,24);assert(distinct(a.factionCaptures.map(x=>x.file)));a.factionCaptures.forEach(ref);
}
function verifyMissingOnlineCardPair(x,coverage){
 // Missing comparisons from independently shuffled games are eligible only when
 // the exact device, player side and comparison type is covered by identical
 // card identities in the deterministic, separately qualified local fixture.
 const m=/^online-card-info-(host|guest)$/.exec(x.state);
 assert(m&&x.missing===true,'Not a missing online card comparison');
 let comparison;
 if(['dark','light'].includes(x.effective)){
  assert.equal(x.reason,'No identical card drawn across system and explicit choice');
  comparison=x.effective+'-system-explicit';
 }else{
  assert(['system-dark-light','explicit-dark-light'].includes(x.effective),'Unknown comparison type');
  assert.equal(x.reason,'No identical card drawn across light and dark for adaptation comparison');
  comparison=x.effective;
 }
 const matches=coverage.filter(c=>c.device===x.device&&c.side===m[1]&&c.comparison===comparison);
 assert.equal(matches.length,1,'Missing or ambiguous exact seeded comparison');
 const c=matches[0];
 assert(c.shared.length>0&&distinct(c.shared)&&c.first.length===c.shared.length&&c.second.length===c.shared.length&&distinct(c.first)&&distinct(c.second)&&c.first.every(v=>c.shared.includes(v))&&c.second.every(v=>c.shared.includes(v)),'Seeded card identities not identical');
}

// The shared battle-card renderer adds one class to the three known online-card
// signatures. The exact same seeded device/theme/state must still compare equal.
function verifyChangedOnlineCardPair(x,comparisons){
 assert(x.state.startsWith('online-')&&!x.missing&&x.changed.length&&x.changed.every(c=>['DIV||art||||','DIV||cost||||','EM||||||','BUTTON||art-muted.card.card-energy-unavailable.online-card||||','BUTTON||art-muted.card.online-card||||','BUTTON||card.online-card||||','BUTTON||art-muted.battle-card.card.card-energy-unavailable.online-card||||','BUTTON||art-muted.battle-card.card.online-card||||','BUTTON||battle-card.card.online-card||||'].includes(c.key)),'Unexplained palette difference');
 assert(comparisons.some(c=>c.device===x.device&&c.effective===x.effective&&c.state===x.state&&c.shared&&!c.missing&&!c.changed.length),'Exact seeded comparison still differs');
}
function verifyThemes(a,sha){
 verifyVisual(a,sha);
 const faction=report(a.faction,sha,'faction-contrast');assert.equal(faction.states.length,24);assert.equal(faction.d.findings.length,12);assert.equal(mismatch(faction.d).length,0);
 const matrix=report(a.matrix,sha,'all');profiles(matrix.d);assert.equal(matrix.d.cases.filter(c=>c.switch).length,3);
 const seeded=report(a.seeded,sha,'online');profiles(seeded.d);assert.equal(seeded.states.length,336);assert.equal(mismatch(seeded.d).length,0);
 assert.equal(seeded.d.randomOnlineCardCoverage.length,24);assert(seeded.d.randomOnlineCardCoverage.every(c=>c.shared.length>0&&c.first.length===c.shared.length&&c.second.length===c.shared.length&&c.first.every(v=>c.shared.includes(v))&&c.second.every(v=>c.shared.includes(v))),'Seeded identities not identical');
 const seed=json(a.seedProgress);assert.equal(seed.sha,sha);assert.equal(seed.state,'complete');assert.equal(seed.tasks.length,1);assert.equal(seed.tasks[0].code,2);assert.equal(seed.manifest.length,5);
 const names=seed.manifest.map(x=>x.file).sort();assert.deepEqual(names,['engine.generated.js','game.js','index.js','lobby.js','room.js']);
 assert(seed.manifest.every(x=>x.file==='room.js'?x.sourceSha!==x.seededSha:x.sourceSha===x.seededSha));
 for(const item of seed.manifest){const orig=ref(a.workerFiles[item.file].original),copy=ref(a.workerFiles[item.file].seeded);assert.equal(hash(orig),item.sourceSha);assert.equal(hash(copy),item.seededSha);if(item.file==='room.js')assert.equal(fs.readFileSync(copy,'utf8'),fs.readFileSync(orig,'utf8').replace('const seed = seedBytes[0];','const seed = 0x51ab24f7; // QA-only deterministic match seed; never deploy this fixture.'));}
 const same=report(a.sameMatch,sha,'all');assert.equal(same.d.summary.groups,6);assert.equal(same.d.summary.expected,6);assert.equal(same.d.summary.errors,0);assert.equal(same.d.summary.failed,0);assert.equal(same.d.summary.contrastFailures,0);assert.equal(same.states.length,same.d.summary.states);
 const groups=same.d.matchedOnline.flatMap(m=>{assert.equal(m.errors.length,0);return m.groups;});
 assert.deepEqual(groups.map(g=>g.device+'|'+g.side).sort(),['mobile','desktop','landscape'].flatMap(d=>['host','guest'].map(s=>d+'|'+s)).sort());
 assert(groups.every(g=>g.identities.length>0&&new Set(g.modes).size===4&&g.comparisons.length===2*(g.identities.length+1)&&g.adaptation.length===g.comparisons.length&&g.comparisons.every(c=>c.pass===true)&&g.adaptation.every(c=>c.pass===true)));
 const bad=mismatch(matrix.d);assert(bad.length>0);
 for(const x of bad){
  assert(x.state.startsWith('online-'),'Non-online mismatch is not adjudicable');
  if(x.missing){verifyMissingOnlineCardPair(x,seeded.d.randomOnlineCardCoverage);}
  else verifyChangedOnlineCardPair(x,seeded.d.comparisons);
 }
 return {faction:24,matrix:matrix.states.length,seeded:seeded.states.length,same:same.states.length,rawMismatches:bad.length};
}
function adjudicate(r,stage,evidence,sha){
 if(r.status==='PASS_AFTER_RECOVERY'&&['tutorial-audit','tutorial-position','tutorial-exit','pages'].includes(stage.id))return recover(r,stage,sha);
 assert.equal(r.status,'ADJUDICATED_REVIEW','Nonpassing stage: '+stage.id);assert(['faction-contrast','theme-matrix','same-match-theme'].includes(stage.id),'Unsupported adjudication');
 assert.equal(r.exitCode,stage.id==='theme-matrix'?1:2);
 const a=evidence.themeAdjudication;assert(a,'Missing themed adjudication evidence');const raw=json(a.originalProgress);assert.equal(raw.candidateSha256,sha);const s=raw.stages.find(x=>x.id===stage.id);assert.equal(s.exitCode,r.exitCode);assert.equal(path.resolve(s.proof),path.resolve(ref(a[{'faction-contrast':'faction','theme-matrix':'matrix','same-match-theme':'sameMatch'}[stage.id]])));
 verifyThemes(a,sha);
}
module.exports={adjudicate,recoveryRows,verifyThemes,verifyMissingOnlineCardPair,verifyChangedOnlineCardPair,ref};
