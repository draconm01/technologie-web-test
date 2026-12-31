'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {firefox}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const {openSyntheticSave}=require('../../tests/web45-helpers.cjs');
const BASE=process.env.QA_BASE_URL,OUT=process.env.SHOT_DIR||process.env.QA_REPORT_DIR;assert(BASE&&new URL(BASE).hostname==='127.0.0.1'&&OUT);
const catalog={
 t1:['Frappe orbitale','Inflige 4 dégâts à une unité adverse.'],
 t2:['Nano-réparation','Restaure 4 PV à votre base ou 4 points de résistance à une unité.'],
 t3:['Fabrication accélérée','Pioche 2 cartes.'],
 t4:['Surcadence balistique',"Une unité alliée gagne +3 ATQ jusqu'à la fin du tour."],
 t5:['Purge électromagnétique','Engage toutes les unités adverses.'],
 t6:['Tir perforant','Inflige 2 dégâts à une unité adverse.'],
 t7:['Contre-impulsion','TECHNOLOGIE INSTANTANÉE : neutralise une technologie adverse en attente dans la pile.'],
 t8:['Bouclier de phase','TECHNOLOGIE INSTANTANÉE DE DÉFENSE : prévient jusqu’à 3 dégâts directs à votre base pendant cet assaut.']
};
const rows=[];
const fixture=({key})=>{const s=JSON.parse(localStorage.getItem(key)),g=s.game,uid=g.uid+1;Object.assign(g,{uid,seq:1,phase:'reaction',reaction:{after:'player_main',phase:'main1'},stack:[{kind:'tech',sid:1,owner:'a',id:'t4',target:{team:'a',uid},countered:false}]});Object.assign(g.p,{hand:['t7'],gold:2,units:[]});Object.assign(g.a,{hand:['t1','t2'],gold:0,units:[{uid,id:'n2',atk:2,hp:3,dmg:0,entered:0,bonus:0,exhaust:false}]});localStorage.setItem(key,JSON.stringify(s));};
(async()=>{const browser=await firefox.launch({headless:true});try{
 for(const [w,h,theme,layout] of [[360,800,'light','normal'],[320,568,'dark','compact'],[844,390,'light','comfort'],[844,390,'dark','normal']]){
 const row={width:w,height:h,theme,layout,checks:[],errors:[]};rows.push(row);const c=await browser.newContext({viewport:{width:w,height:h},colorScheme:theme,hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>row.errors.push(e.message));try{
 await openSyntheticSave(p,BASE,fixture);
 await p.evaluate(()=>window.TECHNOLOGIE_UI.openSettings());await p.locator('#modal [data-key="layout"][data-value="'+layout+'"]').click();await p.locator('#modal [data-act="close"]:visible').first().click();await p.waitForTimeout(100);
 for(const immersive of [false,true]){if(immersive){await p.locator('#ux1Toggle').click();await p.waitForFunction(()=>document.body.classList.contains('ux1-immersive'));}
 for(const [id,[name,text]] of Object.entries(catalog)){
 await p.evaluate(({id,immersive})=>{const f=document.querySelector('#fieldSection'),v=window.TECHNOLOGIE_UI.battleView;f.querySelector('.opponent-tech-announcement').outerHTML=v.technologyAnnouncement({id,sid:100+Number(id.slice(1)),owner:'a'});v.revealTechnologyAnnouncement(f,'solo',immersive);},{id,immersive});
 const notice=p.locator('.opponent-tech-announcement'),card=notice.locator('.opponent-tech-card');await p.waitForFunction(()=>getComputedStyle(document.querySelector('.opponent-tech-native-hand')).visibility==='visible');const q=await card.evaluate(e=>{
 const ref=document.querySelector('#handSection button.card[data-card-kind="tech"]'),field=e.closest('.battlefield'),f=field.getBoundingClientRect(),r=e.getBoundingClientRect(),art=e.querySelector('.art').getBoundingClientRect(),foot=e.querySelector('.foot').getBoundingClientRect();
 const props=(x,ref)=>{const a=x.getBoundingClientRect(),cs=getComputedStyle(x),rs=getComputedStyle(ref);return{font:parseFloat(cs.fontSize),ref:parseFloat(rs.fontSize),ratio:parseFloat(cs.fontSize)/parseFloat(rs.fontSize),scrollH:x.scrollHeight,clientH:x.clientHeight,scrollW:x.scrollWidth,clientW:x.clientWidth,box:a.toJSON(),text:x.textContent};};
 const sels=['.ct strong','.ct em','.ct p','.cost','.foot'];return {card:r.toJSON(),field:f.toJSON(),art:art.toJSON(),foot:foot.toJSON(),actual:e.offsetWidth/e.offsetHeight,texts:sels.map(s=>({selector:s,...props(e.querySelector(s),ref.querySelector(s))})),refInline:sels.map(s=>ref.querySelector(s).style.getPropertyValue('font-size'))};});
 const norm=s=>s.replace(/[’']/g,"'");assert.equal(q.texts[0].text,name);assert.equal(norm(q.texts[2].text),norm(text));assert(q.texts.every(t=>t.ratio>=.37&&t.ratio<=.80),'all printed type reduced '+JSON.stringify(q.texts));assert(q.refInline.every(x=>!x),'hand typography unchanged');
 assert(q.texts.slice(0,3).every(t=>t.clientH>0&&t.scrollH<=t.clientH+1&&t.scrollW<=t.clientW+1),'whole title, type and description visible '+JSON.stringify(q.texts));
 assert(q.texts[2].box.bottom<=q.foot.top+1,'full description above footer');assert(q.card.top>=q.field.top-1&&q.card.bottom<=q.field.bottom+1&&q.card.left>=q.field.left-1&&q.card.right<=q.field.right+1&&Math.abs(q.card.width/q.card.height-q.actual)<.02&&Math.abs(q.art.width/q.art.height-4/3)<.12,'unchanged native aspect and stage fit');
 row.checks.push({id,immersive,...q});if(id==='t4'||id==='t8')await p.screenshot({path:path.join(OUT,w+'-'+theme+'-'+layout+'-'+(immersive?'immersive':'classic')+'-'+id+'.png')});
 }
 }
 assert.equal(row.checks.length,16);assert.deepEqual(row.errors,[]);row.result='PASS';
 }catch(e){row.error=String(e.stack||e);row.result='FAIL';}finally{await c.close();}console.log(JSON.stringify({w,h,theme,layout,result:row.result,checks:row.checks.length,error:row.error}));}
 }finally{await browser.close();fs.writeFileSync(path.join(OUT,'v25-opponent-tech-font-results.json'),JSON.stringify({browser:'firefox',candidateSha256:process.env.QA_EXPECTED_SHA256,rows},null,2));}if(rows.length!==4||rows.some(r=>r.result!=='PASS'))process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1});
