'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'assets/art-manifest.json'),'utf8'));
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const actual=fs.readdirSync(path.join(root,'assets/art')).filter(x=>x.endsWith('.webp')).sort();
const expected=manifest.files;
assert.equal(expected.length,238,'Manifest entry count');
assert.equal(manifest.total_blocks,238);
assert.equal(manifest.externalized_count,238);
assert.equal(actual.length,238,'WebP count');
assert.equal(new Set(expected.map(e=>e.id)).size,238,'Duplicate IDs');
assert.equal(new Set(expected.map(e=>e.path)).size,238,'Duplicate paths');
const byId=new Map();
for(const e of expected){
 assert.match(e.id,/^[a-z0-9_-]+$/);
 assert.equal(e.path,'assets/art/'+e.id+'.webp','Unexpected asset path');
 const data=fs.readFileSync(path.join(root,e.path));
 assert.equal(data.length,e.bytes,'Wrong byte length: '+e.id);
 assert.equal(data.toString('ascii',0,4),'RIFF','Bad RIFF: '+e.id);
 assert.equal(data.toString('ascii',8,12),'WEBP','Bad WEBP: '+e.id);
 assert.equal(data.readUInt32LE(4)+8,data.length,'Bad RIFF size: '+e.id);
 assert.equal(crypto.createHash('sha256').update(data).digest('hex'),e.sha256,'Wrong SHA-256: '+e.id);
 byId.set(e.id,e.path);
}
assert.deepEqual(actual,expected.map(e=>path.basename(e.path)).sort());
const tags=[...html.matchAll(/<script\b([^>]*\btype="application\/x-technologie-image"[^>]*)><\/script>/gi)];
assert.equal(tags.length,238,'Expected 238 external image tags');
const seen=new Set();
for(const match of tags){
 const id=match[1].match(/\bid="([^"]+)"/)?.[1];
 const src=match[1].match(/\bdata-src="([^"]+)"/)?.[1];
 assert.ok(id&&src,'Missing id or src');
 assert.ok(!seen.has(id),'Duplicate HTML image ID: '+id);
 seen.add(id);
 assert.equal(byId.get(id),src,'HTML and manifest differ: '+id);
}
console.log('PASS: 238 WebP files, hashes, sizes and HTML references.');

const sound=require('./audio-assets.cjs').validateAudio();
console.log('PASS: '+sound.length+' original WAV files, formats, durations, sizes and SHA-256.');
