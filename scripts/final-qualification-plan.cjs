'use strict';
// Inventory, not execution. One source of truth for the next authorized final campaign.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {validateRegister}=require('./qualification-820-register.cjs');
const map=require('../tests/historical-820-map.json'),root=path.resolve(__dirname,'..');
const identity=validateRegister(map);
const registerFiles=[...new Set(map.filter(r=>r.suite!=='historical').map(r=>r.file))].sort();
const plan=[
 {id:'qa-policy',kind:'node-unit',files:['scripts/qualification-820-policy.test.cjs','scripts/qualification-820-register.test.cjs','scripts/final-qualification-plan.test.cjs','scripts/final-qualification-gate.test.cjs','scripts/shared-battle-view.test.cjs','scripts/quality-separation.test.cjs'],workers:1},
 {id:'assets-integrity',kind:'node',file:'scripts/verify-media.cjs',workers:1,expected:238,audioExpected:47},
 {id:'register-820-firefox',kind:'register',file:'scripts/run-qualification-820.cjs',modes:['web','smoke','historical'],specs:registerFiles,expected:818,ids:820,workers:'web=2, historical=1, smoke=1; bounded overrides for diagnostics'},
 {id:'interaction',kind:'playwright',file:'v17-interaction.config.cjs',expected:3,workers:1},
 {id:'visual',kind:'playwright',file:'v18-visual.config.cjs',expected:12,workers:1},
 {id:'catalogue',kind:'playwright',file:'qa-catalog.config.cjs',expected:10,workers:1},
 {id:'collection-titles',kind:'node-firefox',file:'scripts/check-codex-heading-firefox.cjs',expected:6,workers:1},
 {id:'theme-scanner',kind:'node-firefox',file:'scripts/theme-scan.test.cjs',workers:1},
 {id:'faction-contrast',kind:'node-firefox',file:'scripts/qa-faction-contrast.cjs',expected:24,workers:1},
 {id:'tutorial-audit',kind:'node-firefox',file:'qa/candidat/audit_tutoriels.cjs',expected:30,workers:1},
 {id:'tutorial-2',kind:'node-firefox',file:'qa/candidat/test_tuto2.cjs',expected:25,workers:1},
 {id:'tutorial-position',kind:'node-firefox',file:'qa/candidat/test-tutoriels-position.cjs',expected:42,workers:1},
 {id:'tutorial-exit',kind:'node-firefox',file:'qa/candidat/test-tutoriels-sortie.cjs',expected:6,workers:1},
 {id:'immersion',kind:'node-firefox',file:'qa/candidat/test_plein_ecran_solo.cjs',expected:18,workers:1},
 {id:'design',kind:'node-firefox',file:'qa/candidat/test_design_immersion.cjs',workers:1},
 {id:'worker-flow',kind:'node',file:'online-worker/test/flow.test.cjs',workers:1},
 {id:'worker-playthrough',kind:'node',file:'online-worker/test/playthrough.test.cjs',workers:1},
 {id:'interface',kind:'node-firefox',file:'qa/candidat/test_interface_contract.cjs',expected:3,localWorker:true,workers:1},
 {id:'pages',kind:'node-firefox',file:'qa/candidat/test_all_pages_controls.cjs',expected:26,localWorker:true,workers:1},
 {id:'worker-ws',kind:'node',file:'online-worker/test/ws.test.cjs',localWorker:true,workers:1},
 {id:'worker-lobby',kind:'node',file:'online-worker/test/lobby.test.cjs',localWorker:true,workers:1},
 {id:'worker-ui',kind:'node-firefox',file:'online-worker/test/ui.e2e.cjs',localWorker:true,workers:1},
 {id:'shared-battle-comparison',kind:'node-firefox',file:'online-worker/test/shared-battle-view.e2e.cjs',localWorker:true,workers:1,expected:60},
 {id:'v25-presentation',kind:'node-firefox',file:'qa/candidat/test_v25_presentation_suite.cjs',localWorker:true,workers:1,expected:7},
 {id:'worker-phase-cd',kind:'node-firefox',file:'online-worker/test/phase_cd.e2e.cjs',localWorker:true,workers:1},
 {id:'theme-matrix',kind:'node-firefox',file:'scripts/run-theme-qualification.cjs',localWorker:true,workers:1,scope:'all',expected:12},
 {id:'same-match-theme',kind:'node-firefox',file:'scripts/matched-online-theme.cjs',localWorker:true,workers:1,expected:6}
];
function validatePlan(stages=plan){
 assert.equal(stages.filter(s=>s.kind==='register').length,1,'Exactly one register stage');
 const ids=new Set(),fileExecutions=new Set(),specs=new Set();
 function addSpec(f){assert(!specs.has(f),'Repeated spec execution: '+f);specs.add(f);}
 for(const stage of stages){assert(!ids.has(stage.id),'Duplicate stage: '+stage.id);ids.add(stage.id);
  for(const f of stage.files||[stage.file]){assert(typeof f==='string'&&fs.existsSync(path.join(root,f)),'Missing stage file: '+f);assert(!fileExecutions.has(f),'Repeated stage file: '+f);fileExecutions.add(f);}
  if(stage.kind==='register'){assert.deepEqual(stage.modes,['web','smoke','historical']);assert.deepEqual(stage.specs,registerFiles);assert.equal(stage.expected,identity.uniqueHistoricalOracles);assert.equal(stage.ids,identity.registerCount);for(const f of registerFiles)addSpec(f);}
  if(stage.kind==='playwright'){assert(!['playwright.functional.config.cjs','playwright.config.cjs'].includes(stage.file),'Registered web/smoke must not be launched again');const conf=require(path.join(root,stage.file));assert(conf.projects.length===1&&conf.projects[0].use.browserName==='firefox');assert.equal(conf.workers,1);for(const f of conf.testMatch)addSpec(f);}
  if(stage.localWorker)assert.equal(stage.workers,1,'Worker tasks must stay sequential');
 }
 assert.deepEqual([...specs].sort(),fs.readdirSync(path.join(root,'tests')).filter(f=>f.endsWith('.spec.cjs')).sort(),'All public specs must occur in exactly one stage');
 const functional=require(path.join(root,'playwright.functional.config.cjs')),smoke=require(path.join(root,'playwright.config.cjs'));
 assert.deepEqual([...functional.testMatch,...smoke.testMatch].sort(),registerFiles,'Registered web/smoke config changed');
 assert(functional.projects.length===1&&functional.projects[0].use.browserName==='firefox');assert(smoke.projects.length===1&&smoke.projects[0].use.browserName==='firefox');
 assert.deepEqual([...ids].sort(),plan.map(s=>s.id).sort(),'Missing or unexpected stage');
 return {stageCount:stages.length,nativeSpecFiles:specs.size,identity};
}
if(require.main===module){if(process.argv.slice(2).some(x=>x!=='--list'))throw Error('Inventory only: final execution needs explicit qualification mandate');console.log(JSON.stringify({kind:'FINAL_CAMPAIGN_PLAN_NOT_EXECUTED',browser:'firefox',...validatePlan(),stages:plan,review:['Visual review of unmeasurable contrast; no automatic GO on exit 2.','Random online identities must be reconciled by same-match and, if required, seed diagnostic on a separate local Worker.','No physical Android or durability certification; no push or Worker deployment.']},null,2));}
module.exports={plan,validatePlan};
