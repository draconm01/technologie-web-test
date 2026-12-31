'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const manifest=JSON.parse(fs.readFileSync('assets/art-manifest.json','utf8'));
const base='https://draconm01.github.io/technologie-web-test/';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const expectedIndex=sha(fs.readFileSync('index.html'));
const {QUALITY_FILES}=require('./public-quality-files.cjs');
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function get(url){const response=await fetch(url,{headers:{'cache-control':'no-cache'}});if(!response.ok)throw Error('HTTP '+response.status+' for '+url);return Buffer.from(await response.arrayBuffer())}
async function main(){
 let actualIndex=null;
 for(let attempt=0;attempt<15;attempt++){
   try{actualIndex=sha(await get(base+'?qa='+process.env.GITHUB_SHA+'-'+attempt));if(actualIndex===expectedIndex)break;}catch(e){if(attempt===14)throw e}
   if(attempt<14)await pause(10000);
 }
 assert.equal(actualIndex,expectedIndex,'Published HTML does not match the repository commit');
 console.log('PASS published index SHA-256:',actualIndex);
 const failures=[];let cursor=0;
 async function worker(){while(cursor<manifest.files.length){const file=manifest.files[cursor++];try{
   const data=await get(base+file.path+'?qa='+process.env.GITHUB_SHA);
   if(data.length!==file.bytes||sha(data)!==file.sha256)throw Error('size or SHA-256 mismatch');
 }catch(e){failures.push(file.id+' '+e.message)}}}
 await Promise.all(Array.from({length:8},worker));
 assert.deepEqual(failures,[],'Published assets do not match manifest');
 console.log('PASS: all 238 published WebP files match size and SHA-256');
 for(const p of QUALITY_FILES){const f=p.slice(1);assert.equal(sha(await get(base+f+'?qa='+process.env.GITHUB_SHA)),sha(fs.readFileSync(f)),'Published quality asset differs: '+f);}
 console.log('PASS: all '+QUALITY_FILES.size+' published quality resources match');
}
main().catch(e=>{console.error(e);process.exitCode=1});
