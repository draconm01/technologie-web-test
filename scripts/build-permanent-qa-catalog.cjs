'use strict';
// Embed only the public map and a verified, dated result snapshot. No historical source or raw report is included.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),file=path.join(root,'quality','catalogue-data.js'),map=require('../tests/historical-820-map.json');
const [proofPath,reference,checkedDate]=process.argv.slice(2);
assert(proofPath&&reference&&/^\d{4}-\d{2}-\d{2}$/.test(checkedDate),'Usage: node scripts/build-permanent-qa-catalog.cjs PROOF_JSON REFERENCE DATE');
const proof=JSON.parse(fs.readFileSync(proofPath,'utf8'));
const {validateRegister}=require('./qualification-820-register.cjs');validateRegister(map);validateRegister(proof.register);assert(proof.purpose!=='performance-diagnostic');
assert.equal(proof.campaignType,'execution');assert.equal(proof.registerCount,820);assert.equal(proof.uniqueHistoricalOracles,818);assert.equal(proof.observedOracles,818);assert.match(proof.candidateSha256,/^[a-f0-9]{64}$/);
for(const k of ['missing','unrecognized','additionalTests'])assert.equal(proof[k].length,0);assert.equal(Object.keys(proof.modeErrors).length,0);
const observed=new Map(proof.register.map(r=>[r.id,r]));assert.equal(observed.size,820);
for(const r of map){const p=observed.get(r.id);assert(p);assert.equal(p.title,r.title);assert.equal(p.file,r.file);assert.equal(p.suite,r.suite);assert.equal(p.duplicateOf,r.duplicateOf||null);assert.equal(p.status,'PASS');}
const aliases=new Map();for(const r of map.filter(r=>r.duplicateOf)){const a=aliases.get(r.duplicateOf)||[];a.push(r.id);aliases.set(r.duplicateOf,a);}
assert.equal(aliases.size,2);
const rows=map.filter(r=>!r.duplicateOf).map(r=>({id:r.id,title:r.title,file:r.file,suite:r.suite,adaptation:r.adaptation,aliases:aliases.get(r.id)||[],status:observed.get(r.id).status}));
assert.equal(rows.length,818);assert.equal(rows.filter(r=>r.suite==='historical').length,662);
const json=JSON.stringify({reference,date:checkedDate,sha256:proof.candidateSha256,rows}).replace(/</g,'\\u003c');
const a='/* QA_PERMANENT_DATA_BEGIN */',b='/* QA_PERMANENT_DATA_END */';let html=fs.readFileSync(file,'utf8');const start=html.indexOf(a),end=html.indexOf(b);assert(start>=0&&end>start,'missing explicit catalog markers');html=html.slice(0,start)+a+'\n  const PERMANENT_QA='+json+';\n  '+html.slice(end);fs.writeFileSync(file,html);console.log('Embedded 818 distinct public oracles, 2 aliases, dated proof '+proof.candidateSha256);
