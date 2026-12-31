'use strict';
// Aggregate verdict guard: register coverage alone is never a final qualification.
const assert=require('node:assert/strict'),fs=require('node:fs');
const {plan,validatePlan}=require('./final-qualification-plan.cjs');
const {validateRegister,oracleKey}=require('./qualification-820-register.cjs');
const map=require('../tests/historical-820-map.json');
const {adjudicate,ref}=require('./final-qualification-adjudication.cjs');
const {qualityManifest}=require('./public-quality-files.cjs');
function validateFinalEvidence(evidence,expectedSha){
 validatePlan();assert.match(expectedSha||'',/^[a-f0-9]{64}$/);assert.equal(evidence.candidateSha256,expectedSha,'Wrong candidate');assert.equal(evidence.browser,'firefox');assert.equal(evidence.kind,'FINAL_EXECUTION');assert.deepEqual(evidence.qualityFiles,qualityManifest(),'Separated quality resource manifest mismatch');
 const result=new Map();assert(Array.isArray(evidence.stages));
 for(const row of evidence.stages){assert(!result.has(row.id),'Duplicate stage evidence: '+row.id);result.set(row.id,row);}
 assert.equal(result.size,plan.length,'Missing or unexpected stage evidence');
 // Reconciled campaigns must retain the exact raw stage history, including failures.
 if(evidence.stages.some(r=>['PASS_AFTER_RECOVERY','ADJUDICATED_REVIEW'].includes(r.status))){const a=evidence.themeAdjudication?.originalProgress??evidence.stages.find(r=>r.adjudication)?.adjudication.originalProgress;const raw=JSON.parse(fs.readFileSync(ref(a),'utf8'));assert.equal(raw.candidateSha256,expectedSha);assert.equal(raw.browser,'firefox');assert.deepEqual(raw.qualityFiles,evidence.qualityFiles,'Raw quality manifest mismatch');assert.equal(raw.stages.length,plan.length);for(const r of evidence.stages){const orig=raw.stages.find(x=>x.id===r.id);assert(orig,'Missing raw stage');assert.equal(r.exitCode,orig.exitCode,'Raw exit changed');assert.equal(r.proof,orig.proof);assert.equal(ref(r.rawProof),orig.proof);if(r.status==='PASS')assert.equal(orig.status,'PASS','Raw failure relabelled');}}

 for(const stage of plan){const r=result.get(stage.id);assert(r,'Missing stage '+stage.id);assert.equal(r.candidateSha256,expectedSha,'Stage candidate mismatch: '+stage.id);if(r.status==='PASS'){assert.equal(r.exitCode,0,'Nonzero stage: '+stage.id);}else if(['PASS_AFTER_RECOVERY','ADJUDICATED_REVIEW'].includes(r.status)){adjudicate(r,stage,evidence,expectedSha);}else assert.equal(r.status,'PASS','Nonpassing stage: '+stage.id);assert(typeof r.proof==='string'&&r.proof.length,'Missing proof reference: '+stage.id);if(stage.expected!==undefined)assert.equal(r.observedCount,stage.expected,'Stage count mismatch: '+stage.id);}
 const proof=evidence.register;assert(proof,'Missing register report');assert.equal(proof.candidateSha256,expectedSha);assert.equal(proof.campaignType,'execution');assert.equal(proof.purpose,'qualification');assert.deepEqual(proof.selectedModes,['web','smoke','historical']);assert.equal(proof.observedOracles,818);assert.equal(proof.registerCount,820);assert.equal(proof.uniqueHistoricalOracles,818);assert.deepEqual(proof.counts,{PASS:820});assert.deepEqual(proof.modeErrors,{});for(const field of ['missing','unrecognized','additionalTests'])assert.deepEqual(proof[field],[],'Register anomalies: '+field);
 validateRegister(proof.register);const original=new Map(map.map(r=>[r.id,r]));for(const row of proof.register){assert.equal(oracleKey(row),oracleKey(original.get(row.id)));assert.equal(row.status,'PASS');}
 // Visual and online identity reconciliation require a real review, never a guess from code 0.
 assert.equal(evidence.review?.themeVisual,'PASS','Unresolved contrast review');assert.equal(evidence.review?.onlineIdentities,'PASS','Unresolved online identity review');assert(typeof evidence.review?.proof==='string'&&evidence.review.proof.length,'Missing review evidence');
 return {verdict:'ELIGIBLE_FOR_TECHNICAL_REVIEW_NOT_PUBLICATION_APPROVAL',candidateSha256:expectedSha,stageCount:plan.length,ids:820,oracles:818};
}
if(require.main===module){try{const [file,sha]=process.argv.slice(2);assert(file&&sha,'Usage: node scripts/final-qualification-gate.cjs FINAL_EVIDENCE_JSON EXPECTED_SHA');console.log(JSON.stringify(validateFinalEvidence(JSON.parse(fs.readFileSync(file,'utf8')),sha),null,2));}catch(e){console.error('NO GO:',e.message);process.exitCode=1;}}
module.exports={validateFinalEvidence};
