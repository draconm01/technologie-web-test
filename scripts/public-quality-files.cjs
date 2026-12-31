'use strict';
const QUALITY_FILES=new Set(["/quality/qualite.html","/quality/catalogue.css","/quality/catalogue-data.js","/quality/catalogue.js","/quality/standalone.css","/quality/standalone.js"]);
const qualityMime=p=>QUALITY_FILES.has(p)?({'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8'}[require('node:path').extname(p)]):null;
function qualityManifest(root=require('node:path').resolve(__dirname,'..')){const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');return [...QUALITY_FILES].sort().map(p=>{const b=fs.readFileSync(path.join(root,p.slice(1)));return {file:p.slice(1),bytes:b.length,sha256:crypto.createHash('sha256').update(b).digest('hex')};});}
module.exports={QUALITY_FILES,qualityMime,qualityManifest};
