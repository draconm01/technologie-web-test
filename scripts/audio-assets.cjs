'use strict';
// Static integrity contract for the original audio pack, shared by local/published checks.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'assets','audio');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function audioManifest(){
 const manifest=JSON.parse(fs.readFileSync(path.join(dir,'manifest.json'),'utf8'));
 const items=Object.entries(manifest.assets).map(([id,e])=>({id,...e,path:'assets/audio/'+e.file}));
 assert.equal(items.length,47,'Expected 47 audio resources');
 assert.equal(new Set(items.map(x=>x.path)).size,47,'Duplicate audio paths');
 assert.equal(items.filter(x=>x.id.startsWith('amb_')).length,7);
 assert.equal(items.filter(x=>x.id.startsWith('music_')).length,3);
 assert.equal(items.filter(x=>x.loop).length,10);
 for(const x of items){assert.match(x.id,/^[a-z0-9_]+$/);assert.equal(x.file,x.id+'.wav');assert.match(x.sha256,/^[a-f0-9]{64}$/);assert(x.bytes>44&&x.seconds>0);}
 assert.deepEqual(fs.readdirSync(dir).filter(x=>x.endsWith('.wav')).sort(),items.map(x=>x.file).sort());
 return items;
}
function validateAudio(){
 const items=audioManifest();
 for(const x of items){
  const b=fs.readFileSync(path.join(root,x.path));
  assert.equal(b.length,x.bytes,x.id+' length');assert.equal(sha(b),x.sha256,x.id+' SHA-256');
  assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WAVE');assert.equal(b.readUInt32LE(4)+8,b.length);
  assert.equal(b.toString('ascii',12,16),'fmt ');assert.equal(b.readUInt16LE(20),1,'PCM');assert.equal(b.readUInt16LE(22),1,'mono');assert.equal(b.readUInt32LE(24),22050);assert.equal(b.readUInt16LE(34),16);
  assert.equal(b.toString('ascii',36,40),'data');assert.equal(b.readUInt32LE(40),b.length-44);
  assert(Math.abs((b.length-44)/44100-x.seconds)<1/22050,x.id+' duration');
  if(x.id.startsWith('amb_')){assert(x.instruments.includes('violin')&&!x.instruments.includes('organ'));assert(x.bpm>=104&&x.bpm<=128);}
 }
 return items;
}
if(require.main===module)console.log('PASS: '+validateAudio().length+' original WAV files, formats, durations, sizes and SHA-256.');
module.exports={audioManifest,validateAudio};