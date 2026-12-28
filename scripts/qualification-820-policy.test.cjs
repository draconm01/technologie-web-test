'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {freshReportDirectory,campaignType,campaignFailed}=require('./qualification-820-policy.cjs');
test('each run has new proof directory, never reads prior same-mode report',()=>{
 const parent=fs.mkdtempSync(path.join(os.tmpdir(),'qa-820-policy-test-'));
 const stale=path.join(parent,'web.json');fs.writeFileSync(stale,'STALE');
 const first=freshReportDirectory(parent),second=freshReportDirectory(parent);
 assert.notEqual(first,second);
 assert.equal(fs.existsSync(path.join(first,'web.json')),false);
 fs.writeFileSync(path.join(first,'web.json'),'FIRST');
 assert.equal(fs.existsSync(path.join(second,'web.json')),false);
 assert.equal(fs.readFileSync(stale,'utf8'),'STALE');
 fs.unlinkSync(path.join(first,'web.json'));fs.unlinkSync(stale);
 fs.rmdirSync(first);fs.rmdirSync(second);fs.rmdirSync(parent);
});
const state=(statuses,flags=[],extra={})=>campaignFailed({register:statuses.map(([suite,status])=>({suite,status})),modes:['web'],missing:[],unrecognized:[],modeErrors:{},type:campaignType(flags),...extra});
test('unfiltered execution rejects incomplete or ambiguous evidence',()=>{
 assert.equal(state([['web','PASS'],['historical','NOT_RUN']]),false);
 for(const status of ['NOT_RUN','SKIPPED','FAIL','BLOCKED_SOURCE'])assert.equal(state([['web',status]]),true);
 assert.equal(state([['web','PASS']],[],{missing:['missing']}),true);
 assert.equal(state([['web','PASS']],[],{unrecognized:['unknown']}),true);
 assert.equal(state([['web','PASS']],[],{modeErrors:{web:'REPORT_MISSING'}}),true);
});
test('inventory and explicit grep selections never imply a full pass',()=>{
 assert.equal(campaignType(['--list']).kind,'inventory');
 assert.equal(state([['web','NOT_RUN']],['--list']),false);
 assert.equal(state([['web','NOT_RUN']],['--list'],{missing:['missing']}),true);
 assert.equal(state([['web','NOT_RUN']],['--list'],{unrecognized:['unknown']}),true);
 for(const flags of [['--grep','case'],['-g','case'],['--grep=case'],['--grep-invert','case'],['-gv','case']]){
  assert.equal(campaignType(flags).kind,'partial-execution');
  assert.equal(state([['web','PASS'],['web','NOT_RUN']],flags,{missing:['other']}),false);
  assert.equal(state([['web','FAIL']],flags),true);
 }
 assert.equal(campaignType(['--list','-g','case']).kind,'partial-inventory');
});
