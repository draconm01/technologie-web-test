'use strict';
const assert=require('node:assert/strict');

// Registry invariant: the historical identities and their canonical execution
// slots are permanent, even when test implementations/titles evolve together.
const historicalGroups=[
 ['QA-ACTION-',270,'action.spec.cjs'],
 ['QA-ADVANCED-',50,'advanced.spec.cjs'],
 ['QA-AUDIT-',90,'audit.spec.cjs'],
 ['QA-DIFFERENTIAL-',108,'differential.spec.cjs'],
 ['QA-FULL-',90,'full.spec.cjs'],
 ['QA-HIDDEN-',36,'hidden.spec.cjs'],
 ['QA-TACTICAL-',18,'tactical.spec.cjs']
];
const webGroups=[
 [1,13,'web','deck-format.spec.cjs'],
 [14,17,'web','faction-theme-qualification.spec.cjs'],
 [18,83,'web','full-game-qualification.spec.cjs'],
 [84,105,'web','functional-qualification.spec.cjs'],
 [106,114,'web','responsive-qualification.spec.cjs'],
 [115,116,'smoke','site-smoke.spec.cjs'],
 [117,156,'web','web-regressions.spec.cjs']
];
const approvedAliases=Object.freeze({
 'V310-UI-001':'V6-WEB-117',
 'V310-UI-002':'V6-WEB-118'
});
const expectedModes=Object.freeze({historical:662,web:154,smoke:2});
const expected=new Map();
const ident=(prefix,n)=>prefix+String(n).padStart(3,'0');
for(const [prefix,count,file] of historicalGroups)
 for(let n=1;n<=count;n++)expected.set(ident(prefix,n),{suite:'historical',file});
for(const [first,last,suite,file] of webGroups)
 for(let n=first;n<=last;n++)expected.set(ident('V6-WEB-',n),{suite,file});
for(const [alias,target] of Object.entries(approvedAliases))
 expected.set(alias,expected.get(target));

function oracleKey(row){
 return [row.suite,row.file,row.title].join('\0');
}
function validateRegister(rows){
 assert(Array.isArray(rows),'Register must be an array');
 assert.equal(rows.length,820,'Expected exactly 820 historical IDs');
 const byId=new Map(),canonicalByKey=new Map(),counts={historical:0,web:0,smoke:0};
 for(const row of rows){
  assert(row&&typeof row==='object'&&!Array.isArray(row),'Invalid register row');
  for(const field of ['id','suite','file','title']){
   assert(typeof row[field]==='string'&&row[field].trim()===row[field]&&row[field].length&&!row[field].includes('\0'),'Invalid '+field+' in register row');
  }
  assert(!byId.has(row.id),'Duplicate ID: '+row.id);
  const identity=expected.get(row.id);
  assert(identity,'Unknown historical ID: '+row.id);
  assert.equal(row.suite,identity.suite,'Wrong suite for '+row.id);
  assert.equal(row.file,identity.file,'Wrong file for '+row.id);
  const approved=Object.hasOwn(approvedAliases,row.id)?approvedAliases[row.id]:null;
  assert.equal(row.duplicateOf??null,approved,'Unapproved or missing alias: '+row.id);
  byId.set(row.id,row);
  if(!approved){
   const key=oracleKey(row);
   assert(!canonicalByKey.has(key),'Duplicate canonical oracle: '+key.replace(/\0/g,' / '));
   canonicalByKey.set(key,row.id);
   counts[row.suite]++;
  }
 }
 for(const [alias,target] of Object.entries(approvedAliases)){
  const a=byId.get(alias),t=byId.get(target);
  assert(a&&t,'Missing approved alias or canonical target: '+alias);
  assert.equal(t.duplicateOf??null,null,'Alias must point to a canonical row: '+alias);
  assert.equal(oracleKey(a),oracleKey(t),'Alias must identify the exact same oracle: '+alias);
  assert.equal(canonicalByKey.get(oracleKey(a)),target,'Alias lacks its canonical execution: '+alias);
 }
 assert.equal(byId.size,820,'Expected 820 distinct IDs');
 assert.equal(canonicalByKey.size,818,'Expected 818 distinct canonical oracles');
 assert.deepEqual(counts,expectedModes,'Incorrect canonical mode counts');
 return {registerCount:byId.size,uniqueHistoricalOracles:canonicalByKey.size,canonicalByMode:counts,aliases:{...approvedAliases}};
}
module.exports={validateRegister,oracleKey};
