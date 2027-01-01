'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process');
const manifest=JSON.parse(fs.readFileSync('assets/art-manifest.json','utf8'));
const {validateAudio}=require('./audio-assets.cjs'),audio=validateAudio();
const base='https://draconm01.github.io/technologie-web-test/';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const {QUALITY_FILES}=require('./public-quality-files.cjs');
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const commit=process.env.GITHUB_SHA||cp.execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const blob=f=>cp.execFileSync('git',['show',commit+':'+f],{maxBuffer:20*1024*1024});
const expectedIndex=sha(blob('index.html'));
async function get(rel,attempt=0){const url=base+rel+'?qa='+commit+'-'+attempt;const response=await fetch(url,{headers:{'cache-control':'no-cache'},signal:AbortSignal.timeout(25000)});if(!response.ok)throw Error('HTTP '+response.status+' for '+rel);return Buffer.from(await response.arrayBuffer());}
async function main(){
 let actualIndex=null;
 for(let attempt=0;attempt<15;attempt++){
   try{actualIndex=sha(await get('index.html',attempt));if(actualIndex===expectedIndex)break;}catch(e){if(attempt===14)throw e}
   if(attempt<14)await pause(10000);
 }
 assert.equal(actualIndex,expectedIndex,'Published HTML does not match the repository commit');
 const expected=[...manifest.files,...audio];
 const texts=['assets/art-manifest.json','assets/audio/manifest.json',...Array.from(QUALITY_FILES,p=>p.slice(1))];
 for(const p of texts){const b=blob(p);expected.push({id:p,path:p,bytes:b.length,sha256:sha(b)});}
 assert.equal(expected.length,293);assert.equal(new Set(expected.map(e=>e.path)).size,293);
 const failures=[];let cursor=0;
 async function worker(){while(cursor<expected.length){const file=expected[cursor++];let error;
   for(let i=0;i<3;i++){try{const data=await get(file.path,i);if(data.length!==file.bytes||sha(data)!==file.sha256)throw Error('size or SHA-256 mismatch');error=null;break;}catch(e){error=e;await pause(800);}}
   if(error)failures.push(file.path+' '+error.message);
 }}
 await Promise.all(Array.from({length:8},worker));
 assert.deepEqual(failures,[],'Published assets do not match commit');
 console.log('PASS: 294/294 published resources match Git '+commit+' (HTML, 238 WebP, 47 WAV, 2 manifests, 6 quality files).');
}
main().catch(e=>{console.error(e);process.exitCode=1;});