'use strict';
// Publish a compact, separate catalogue of dated targeted evidence. Never alter the permanent register.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),q='qa/candidat/',sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const current=sha(fs.readFileSync(path.join(root,'index.html')));
const titles={
 'decode-catalog':'Décodage des 47 sons et contrôle des boucles',
 'exclusive-background-transitions':'Exclusivité des fonds sonores',
 'settings-and-mixing-desktop':'Réglages, volumes et mixage',
 'combat-portrait-reduced':'Combat en portrait et mouvement réduit',
 'energy-alerts-and-installation':'Alerte énergie et installation',
 'danger-alert':'Alerte danger de la base',
 'result-victory':'Signature de victoire',
 'result-defeat':'Signature de défaite',
 'factions-and-visibility':'Six factions et visibilité',
 blocked:'Combat bloqué',direct:'Combat direct',technology:'Technologie',rhythm:'Rythme et pioche',online:'Multijoueur réel',
 unit:'Déplacement unité',module:'Déplacement installation','tech-immediate':'Technologie immédiate','tech-target':'Technologie ciblée'
};
const labels=r=>[titles[r.name||r.scenario||r.kind]||r.name||r.scenario||r.kind||((r.scope||r.mode)==='multi'?'Multijoueur réel':(r.scope||r.mode)==='solo'?'Solo':'Profil'),
 (r.w||r.width)&&(r.h||r.height)?(r.w||r.width)+' × '+(r.h||r.height):'',r.theme==='light'?'clair':r.theme==='dark'?'sombre':'',
 ['compact','normal','comfort'].includes(r.mode)?({compact:'compact',normal:'normal',comfort:'confort'}[r.mode]):'',
 r.imm||r.immersive?'immersion':'',r.reduce||r.reduced?'mouvement réduit':'',r.off===true?'effets désactivés':'',r.empty?'pioche vide':''].filter(Boolean).join(' · ');
function read(file){const bytes=fs.readFileSync(path.join(root,q+file));return {file:q+file,digest:sha(bytes),data:JSON.parse(bytes)};}
function series(title,date,file,count,select=x=>x.rows,shaOf=x=>x.sha){
 const x=read(file),rows=select(x.data),hash=shaOf(x.data);assert.match(hash,/^[a-f0-9]{64}$/);assert.equal(rows.length,count);
 assert(rows.every(r=>(r.status||r.result)==='PASS'&&(!r.errors||r.errors.length===0)));
 return {title,date,sha256:hash,proof:x.file,proofSha256:x.digest,groups:rows.map((r,i)=>({index:i+1,label:labels(r),status:'PASS'}))};
}
function build(){
 const seriesList=[
  series('Audio final', '2027-01-01','QA_V25_AUDIO_FINAL_20270101.json',9),
  series('Cartes — profils solo', '2027-01-01','QA_V25_CARD_HIGHLIGHT_SOLO.json',5),
  series('Cartes — multijoueur', '2027-01-01','QA_V25_CARD_HIGHLIGHT_ONLINE.json',1),
  series('Animations tactiques', '2026-12-31','QA_V25_ANIMATIONS_PREUVES.json',9),
  series('Déplacements et suivi des cartes', '2026-12-31','QA_V25_ANIMATIONS_REGRESSION.json',11,x=>x.regressions.vol.profils,x=>x.html_sha256),
  series('Pioche et changement de tour', '2026-12-31','QA_V25_ANIMATIONS_REGRESSION.json',7,x=>x.regressions.pioche.profils,x=>x.html_sha256)
 ];
 assert(seriesList.slice(0,3).every(s=>s.sha256===current));
 return {reference:'Complément V25 du 01/01/2027',date:'2027-01-01',productSha256:current,series:seriesList};
}
if(require.main===module){
 const file=path.join(root,'quality','catalogue-data.js'),a='/* QA_RECENT_DATA_BEGIN */',b='/* QA_RECENT_DATA_END */';
 let source=fs.readFileSync(file,'utf8');
 const block='  '+a+'\n  window.TECHNOLOGIE_RECENT_QA='+JSON.stringify(build()).replace(/</g,'\\u003c')+';\n  '+b+'\n';
 if(source.includes(a)){const i=source.indexOf(a),j=source.indexOf(b,i);assert(j>i);source=source.slice(0,i)+block.trimStart()+source.slice(j+b.length);}
 else {const i=source.lastIndexOf('})();');assert(i>=0);source=source.slice(0,i)+block+source.slice(i);}
 fs.writeFileSync(file,source);
 console.log('Targeted catalogue: '+build().series.reduce((n,s)=>n+s.groups.length,0)+' dated groups, permanent register unchanged.');
}
module.exports={build};