
'use strict';
// Sequential complements of the presentation lot, with the same candidate and local Worker.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const out=process.env.QA_REPORT_DIR||process.env.SHOT_DIR,sha=process.env.QA_EXPECTED_SHA256;
assert(out&&sha&&process.env.QA_BASE_URL&&new URL(process.env.QA_BASE_URL).hostname==='127.0.0.1');
const jobs=[
 ['presentation','test_v25_presentation.cjs','v25-presentation-results.json',7],
 ['defense-energy','test_v25_defense_energy.cjs','defense-energy-results.json',3],
 ['module-inspection','test_v25_module_inspect.cjs','v25-module-inspect-results.json',4],
 ['base-cap','test_v25_base_cap.cjs','v25-base-cap-results.json',30],
 ['opponent-tech-font','test_v25_opponent_tech_font.cjs','v25-opponent-tech-font-results.json',4],
 ['opponent-hand-exterior','test_v25_opponent_hand_exterior.cjs','v25-opponent-hand-exterior-results.json',5],
 ['selection-scroll','test_v25_selection_scroll.cjs','v25-selection-scroll-results.json',4],
 ['attack-preselection','test_v25_attack_preselection.cjs','v25-attack-preselection-results.json',5],
 ['technology-energy-feedback','test_v25_technology_energy_feedback.cjs','v25-technology-energy-feedback-results.json',5],
 ['turn-notice','test_v25_turn_notice.cjs','v25-turn-notice-results.json',5],
 ['shared-library-card','test_v25_library_cards.cjs','v25-library-card-results.json',7],
 ['tactical-effects','test_v25_tactical_fx.cjs','tfx-results-all.json',9,'self-contained'],
 ['audio','test_v25_audio.cjs','audio-results.json',9,'audio'],
 ['compact-highlight','test_v25_card_highlight.cjs','card-highlight-results-all.json',6,'self-contained']
],results=[];
for(const [id,file,leaf,count,contract] of jobs){
 const dir=id==='presentation'?out:path.join(out,id);fs.mkdirSync(dir,{recursive:true});
 const env={...process.env,QA_REPORT_DIR:dir,SHOT_DIR:dir};delete env.QA_V25_PROFILE;delete env.QA_SELECTION_SCOPE;delete env.QA_TURN_SCOPE;delete env.QA_V25_ENERGY_SOLO_ONLY;delete env.QA_V25_SKIP_SOLO_DEFENSE;if(id==='defense-energy')env.QA_V25_SKIP_SOLO_DEFENSE='1';if(contract){env.QA_SCOPE='all';delete env.QA_AUDIO_FILTER;if(contract==='self-contained')assert(env.ONLINE_BASE&&new URL(env.ONLINE_BASE).hostname==='127.0.0.1');}
 const run=cp.spawnSync(process.execPath,[path.join(__dirname,file)],{env,stdio:'inherit',windowsHide:true});
 const result={id,expected:count,exitCode:run.status,proof:path.relative(out,path.join(dir,leaf)),result:'FAIL'};results.push(result);
 try{const b=fs.readFileSync(path.join(dir,leaf)),j=JSON.parse(b);assert.equal(contract?j.sha:j.candidateSha256,sha);assert.equal(j.browser,'firefox');assert.equal(j.rows.length,count);assert(j.rows.every(r=>(contract==='audio'?r.status:r.result)==='PASS'&&(!r.errors||r.errors.length===0)));assert.equal(run.status,0);result.observed=j.rows.length;result.sha256=crypto.createHash('sha256').update(b).digest('hex');result.result='PASS';}catch(e){result.error=String(e);}
}
fs.writeFileSync(path.join(out,'v25-presentation-complements.json'),JSON.stringify({browser:'firefox',candidateSha256:sha,results},null,2));
assert(results.every(r=>r.result==='PASS'),'one or more presentation complements failed');

