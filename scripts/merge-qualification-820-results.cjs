'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const map=require('../tests/historical-820-map.json');
const files=process.argv.slice(2);
if(!files.length)throw Error('Usage: node scripts/merge-qualification-820-results.cjs report.json [report.json...]');
const runs=files.map(f=>JSON.parse(fs.readFileSync(f,'utf8')));
const sha=runs[0].candidateSha256;
assert(sha&&runs.every(r=>r.candidateSha256===sha),'All runs must be on the identical candidate');
const history=new Map(map.map(r=>[r.id,[]]));
for(const run of runs){
 assert.equal(run.register.length,820);
 assert.equal(new Set(run.register.map(r=>r.id)).size,820);
 for(const r of run.register){
  assert(history.has(r.id),'Unknown identifier: '+r.id);
  if(r.status!=='NOT_RUN')history.get(r.id).push(r.status);
 }
}
const register=map.map(r=>{const statuses=history.get(r.id),distinct=[...new Set(statuses)],status=distinct.includes('FAIL')&&distinct.includes('PASS')?'CONFLICT':distinct.includes('FAIL')?'FAIL':distinct.includes('PASS')?'PASS':distinct[0]||'NOT_RUN';return {id:r.id,suite:r.suite,title:r.title,status,statuses,duplicateOf:r.duplicateOf||null}});
const counts=Object.fromEntries([...new Set(register.map(r=>r.status))].map(s=>[s,register.filter(r=>r.status===s).length]));
console.log(JSON.stringify({candidateSha256:sha,counts,register},null,2));
if(register.some(r=>r.status!=='PASS'))process.exitCode=1;
