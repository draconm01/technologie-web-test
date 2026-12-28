'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {validateRegister,oracleKey}=require('./qualification-820-register.cjs');
const rows=require('../tests/historical-820-map.json');
const mutate=fn=>{const copy=structuredClone(rows);fn(copy);return copy;};
const row=(map,id)=>map.find(r=>r.id===id);
const expected={registerCount:820,uniqueHistoricalOracles:818,canonicalByMode:{historical:662,web:154,smoke:2},aliases:{'V310-UI-001':'V6-WEB-117','V310-UI-002':'V6-WEB-118'}};
test('authenticates exact permanent identity inventory and canonical mode counts',()=>{
 assert.deepEqual(validateRegister(rows),expected);
 assert.deepEqual(validateRegister([...rows].reverse()),expected);
 assert.equal(oracleKey(row(rows,'V310-UI-001')),oracleKey(row(rows,'V6-WEB-117')));
 assert.equal(oracleKey(row(rows,'V310-UI-002')),oracleKey(row(rows,'V6-WEB-118')));
 assert.equal(new Set(rows.map(oracleKey)).size,818);
});
test('accepts a report projection of the map (status/metadata do not alter identity)',()=>{
 assert.deepEqual(validateRegister(rows.map(({id,suite,file,title,duplicateOf})=>({id,suite,file,title,duplicateOf:duplicateOf??null,status:'NOT_RUN'}))),expected);
});
test('rejects missing row, duplicate ID and fabricated historical ID',()=>{
 assert.throws(()=>validateRegister(rows.slice(1)),/820 historical IDs/);
 assert.throws(()=>validateRegister(mutate(a=>{a[0].id=a[1].id;})),/Duplicate ID/);
 assert.throws(()=>validateRegister(mutate(a=>{a[0].id='QA-ACTION-271';})),/Unknown historical ID/);
});
test('rejects accidental additional canonical collision (same suite/file/title)',()=>{
 assert.throws(()=>validateRegister(mutate(a=>{a[0].title=a[1].title;})),/Duplicate canonical oracle/);
});
test('rejects unauthorized alias, missing alias and redirect to another canonical target',()=>{
 assert.throws(()=>validateRegister(mutate(a=>{a[0].duplicateOf=a[1].id;})),/Unapproved or missing alias/);
 assert.throws(()=>validateRegister(mutate(a=>{delete row(a,'V310-UI-001').duplicateOf;})),/Unapproved or missing alias/);
 assert.throws(()=>validateRegister(mutate(a=>{row(a,'V310-UI-001').duplicateOf='MISSING';})),/Unapproved or missing alias/);
 assert.throws(()=>validateRegister(mutate(a=>{row(a,'V310-UI-002').duplicateOf='V6-WEB-117';})),/Unapproved or missing alias/);
});
test('rejects alias chaining, self references, and a divergent target oracle',()=>{
 assert.throws(()=>validateRegister(mutate(a=>{row(a,'V310-UI-001').duplicateOf='V310-UI-002';})),/Unapproved or missing alias/);
 assert.throws(()=>validateRegister(mutate(a=>{row(a,'V310-UI-001').duplicateOf='V310-UI-001';})),/Unapproved or missing alias/);
 assert.throws(()=>validateRegister(mutate(a=>{row(a,'V310-UI-001').title+=' changed';})),/exact same oracle/);
});
test('rejects corrupted mode assignment or reassignment across known source files',()=>{
 assert.throws(()=>validateRegister(mutate(a=>{row(a,'V6-WEB-115').suite='web';})),/Wrong suite/);
 assert.throws(()=>validateRegister(mutate(a=>{row(a,'QA-ACTION-001').file='audit.spec.cjs';})),/Wrong file/);
 assert.throws(()=>validateRegister(mutate(a=>{row(a,'V310-UI-001').suite='smoke';})),/Wrong suite/);
});
test('rejects malformed or ambiguous key fields',()=>{
 assert.throws(()=>validateRegister(mutate(a=>{a[0].title='';})),/Invalid title/);
 assert.throws(()=>validateRegister(mutate(a=>{a[0].title+='\0foo';})),/Invalid title/);
 assert.throws(()=>validateRegister(mutate(a=>{a[0].file=null;})),/Invalid file/);
 assert.throws(()=>validateRegister(mutate(a=>{a[0]=null;})),/Invalid register row/);
});
