'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {firefox}=require(process.env.PLAYWRIGHT_CORE_PATH||'playwright-core');
const {storedGame}=require('../../tests/web45-helpers.cjs');
const BASE=process.env.QA_BASE_URL,OUT=process.env.SHOT_DIR||process.env.QA_REPORT_DIR,ONLINE=process.env.ONLINE_BASE;
assert(BASE&&new URL(BASE).hostname==='127.0.0.1'&&OUT&&fs.statSync(OUT).isDirectory());
assert(ONLINE&&new URL(ONLINE).hostname==='127.0.0.1');
const candidate=path.resolve(process.env.QA_HTML||path.join(__dirname,'..','..','index.html'));
const sha=crypto.createHash('sha256').update(fs.readFileSync(candidate)).digest('hex');
assert.equal(sha,process.env.QA_EXPECTED_SHA256,'candidate SHA');
const portraitOnly=process.env.QA_V25_BASE_PORTRAIT_ONLY==='1';const profiles=portraitOnly?[[320,568],[360,800]]:[[320,568],[360,800],[844,390],[1280,800],[1920,1080]],themes=['light','dark'],rows=[];
const state=p=>p.evaluate(()=>window.TECHNOLOGIE_ONLINE.getState().view?.game);
const expectedSolo=g=>({you:[g.p.hand.length,g.p.deck.length],opp:[g.a.hand.length,g.a.deck.length]});
const expectedOnline=g=>({you:[g.you.hand.length,g.you.deckCount],opp:[g.opp.handCount,g.opp.deckCount]});
const header=online=>online?'.online-stats':'#basesSection';
const field=online=>online?'.online-battlefield':'#fieldSection';
async function room(host,guest){
 for(const p of [host,guest]){await p.goto(BASE);await p.locator('[data-online-open]').first().click();await p.waitForFunction(()=>!!document.querySelector('[data-online-action="queue-join"]')&&!document.querySelector('[data-online-action="queue-join"]').disabled);}
 await host.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="helios"]').click();
 await host.locator('[data-online-action="create"]').click();await host.locator('.online-code').waitFor();
 const code=(await host.locator('.online-code').innerText()).trim();
 await guest.locator('[data-online-action="pick-faction"][data-target="home"][data-faction="nexus"]').click();
 await guest.fill('#onlineCodeInput',code);await guest.locator('[data-online-action="join"]').click();
 await guest.locator('[data-online-action="copy-code"]').waitFor();await guest.locator('[data-online-action="lobby-ready"]').click();
 await host.locator('[data-online-action="lobby-ready"]').click();await host.waitForFunction(()=>!document.querySelector('[data-online-action="lobby-start"]')?.disabled);
 await host.locator('[data-online-action="lobby-start"]').click();await guest.locator('.online-card').first().waitFor();
}
async function resize(p,width,height){
 await p.setViewportSize({width,height});
 await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
}
async function normal(p,online,expected,width,height,theme,side){
 const h=header(online),f=field(online);
 await p.waitForFunction(({h,f})=>document.querySelector(h)?.dataset.headerBases==='true'&&
   document.querySelectorAll(h+' > .base-station').length===2&&
   document.querySelectorAll(f+' > .base-station').length===0&&
   [...document.querySelectorAll(h+' > .base-station .base-photo')].length===2&&
   [...document.querySelectorAll(h+' > .base-station .base-photo')].every(i=>i.complete&&i.naturalWidth>0),{h,f},{timeout:10000});
 const data=await p.evaluate(({h,f})=>{
  const head=document.querySelector(h),hr=head.getBoundingClientRect(),cs=getComputedStyle(head),px=x=>parseFloat(x)||0,visible=e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'&&e.getBoundingClientRect().height>0;
  const contentLeft=hr.left+px(cs.borderLeftWidth)+px(cs.paddingLeft),contentRight=hr.right-px(cs.borderRightWidth)-px(cs.paddingRight);
  const rect=e=>e.getBoundingClientRect().toJSON();
  const bases=[...head.querySelectorAll(':scope > .base-station')].map(b=>{const art=b.querySelector('.base-art'),image=art.querySelector('img'),info=b.querySelector('.base-info'),life=b.querySelector('.base-life'),title=info.querySelector('strong'),counts=b.querySelector('.base-card-counts');return{
   friendly:b.classList.contains('friendly'),bounds:rect(b),art:rect(art),artVisible:!!visible(art),image:rect(image),imageLoaded:image.complete&&image.naturalWidth>0,fit:getComputedStyle(image).objectFit,
   counts:b.querySelector('.base-card-counts')?.textContent,countsVisible:!!visible(b.querySelector('.base-card-counts')),
   energy:[...b.querySelectorAll('.ux2b-energy')].filter(visible).map(x=>x.textContent),life:life?.textContent,accent:b.style.getPropertyValue('--base-faction-accent'),info:rect(info),lifeRect:rect(life),lifeBarWidth:px(getComputedStyle(life,'::after').width),lifeFont:px(getComputedStyle(life).fontSize),titleFont:px(getComputedStyle(title).fontSize),countsRect:rect(counts),
   contents:[...b.querySelectorAll('.base-label,.base-info strong,.base-life,.ux2b-compact-metrics .ux2b-energy,.ux2b-compact-metrics .ux2b-shield,.base-card-counts > span')].filter(visible).map(x=>({text:x.textContent,rect:rect(x)})),shadow:getComputedStyle(b).boxShadow
  };});
  return {bases,header:rect(head),contentLeft,contentRight,gap:px(cs.columnGap),fieldCount:document.querySelectorAll(f+' > .base-station').length,theme:document.documentElement.dataset.themeEffective,viewport:[innerWidth,innerHeight],scrollWidth:document.documentElement.scrollWidth};
 },{h,f});
 const [a,b]=data.bases;if(a.bounds.left>b.bounds.left)data.bases.reverse();
 const [left,right]=data.bases,available=data.contentRight-data.contentLeft,track=(available-data.gap)/2;
 assert.equal(data.theme,theme,'theme');assert.equal(data.fieldCount,0);assert.equal(data.bases.length,2);
 assert.equal(new Set(data.bases.map(b=>b.friendly)).size,2,'both bases');
 assert(Math.abs(left.bounds.width-right.bounds.width)<1,'equal frame widths');assert(Math.abs(left.bounds.height-right.bounds.height)<=2,'equal frame heights');
 assert(Math.abs(left.bounds.top-right.bounds.top)<=1,'aligned frames');assert(Math.abs(right.bounds.left-left.bounds.right-8)<=1,'original inter-base gap');
 assert(Math.abs(left.bounds.left-data.contentLeft)<=1&&Math.abs(right.bounds.right-data.contentRight)<=1,'stretched frames fill both edges of available header');
 assert(data.scrollWidth<=data.viewport[0]+2,'no horizontal page overflow');
 for(const b of data.bases){
  assert(Math.abs(b.bounds.width-track)<=1.1,'frame scales to its full available half-width '+JSON.stringify({width,b:b.bounds.width,track}));
  assert(b.artVisible&&b.imageLoaded,'illustration present');assert.equal(b.fit,'cover');
  assert(b.art.width<=240.1&&b.art.height<=180.1,'illustration bounded to 240x180 '+JSON.stringify(b.art));
  assert(Math.abs(b.art.width/b.art.height-4/3)<0.025,'4:3 unaltered');
  const leftGap=b.art.left-b.bounds.left,rightGap=b.bounds.right-b.art.right,topGap=b.art.top-b.bounds.top;assert(topGap>=5&&topGap<=7,'top margin '+topGap);if(width>height){assert(leftGap>=5&&leftGap<=7,'image against left inset');assert(Math.abs(b.art.width-(Math.min(250,.46*(b.bounds.width-2))-10))<=1.5,'proportional left illustration, capped');assert(b.info.left>=b.art.right+4&&b.info.right<=b.bounds.right&&Math.abs(b.info.right-(b.bounds.right-1))<=1.1,'right information column occupies remaining space');}else {assert(leftGap>=5&&rightGap>=5&&Math.abs(leftGap-rightGap)<=1,'capped illustration centered within full-width frame');if(b.art.width<239.9)assert(leftGap<=7&&rightGap<=7,'unchanged side margins on small screens');assert(Math.abs(b.art.width-Math.min(240,b.bounds.width-12))<=1,'art fills small frame or caps independently');}
  assert(Math.abs(b.art.width-b.image.width)<1&&Math.abs(b.art.height-b.image.height)<1,'image fills capped illustration frame');
  assert(b.countsVisible&&b.energy.length===1&&b.life.includes('/ 20 PV'),'counts, PV and energy visible');assert(b.shadow.includes('inset')&&b.accent,'faction styling preserved');if(width<=height)assert(Math.abs(b.info.width-(b.bounds.width-2))<=1,'information spans entire inner frame');else assert(b.info.width>b.art.width,'text region larger than illustration');assert(Math.abs(b.lifeBarWidth-b.lifeRect.width)<=1,'PV bar follows available text width');assert(b.lifeFont>=11&&b.lifeFont<=15.1&&b.titleFont>=12&&b.titleFont<=16.1,'readable bounded font sizes');assert(Math.abs(b.countsRect.width-b.lifeRect.width)<=1,'counts span available text width');
  for(const q of b.contents){if(width>height)assert(q.rect.left>=b.art.right+5,'all base text right of artwork '+q.text);else assert(q.rect.top>=b.art.bottom+5,'all base text below artwork '+q.text);assert(q.rect.left>=b.bounds.left-1&&q.rect.right<=b.bounds.right+1&&q.rect.bottom<=b.bounds.bottom+1,'text in frame '+q.text);}
  const x=b.friendly?expected.you:expected.opp;
  assert(b.counts.includes(x[0]+' en main')&&b.counts.includes(x[1]+' en pioche'),'actual own/opponent hand and deck counts');
 }
 if(width>height&&track>=546)assert(data.bases.every(b=>b.art.width>=239.9&&b.art.height>=179.9),'wide landscape uses exact capped illustration');
 else assert(data.bases.every(b=>b.art.width<240),'small frames use proportional illustration');
 await p.locator(h+'[data-header-bases]').screenshot({path:path.join(OUT,side+'-'+width+'-'+theme+'-normal.png')});
 return data;
}
async function immersion(p,online,width,height){
 const f=field(online),h=header(online),toggle=p.locator(online?'.online-fullscreen-btn':'#ux1Toggle');
 await toggle.click();
 await p.waitForFunction(({online,f,h})=>(online?document.documentElement.classList.contains('online-immersive'):document.body.classList.contains('ux1-immersive'))&&document.querySelectorAll(f+' > .base-station').length===2&&document.querySelectorAll(h+' > .base-station').length===0,{online,f,h});
 const data=await p.evaluate(f=>[...document.querySelectorAll(f+' > .base-station')].map(b=>({art:b.querySelector('.base-art').getBoundingClientRect().toJSON(),bounds:b.getBoundingClientRect().toJSON(),info:b.querySelector('.base-info').getBoundingClientRect().toJSON(),topInset:parseFloat(getComputedStyle(b).borderTopWidth)+parseFloat(getComputedStyle(b).paddingTop),justify:getComputedStyle(b).justifyContent,countsVisible:getComputedStyle(b.querySelector('.base-card-counts')).display!=='none',life:b.querySelector('.base-life').textContent,scrollH:b.scrollHeight,clientH:b.clientHeight,visible:b.getBoundingClientRect().height>0})),f);
 assert.equal(data.length,2);assert(data.every(b=>b.visible&&!b.countsVisible&&b.life.includes('/ 20 PV')),'immersion compact presentation unchanged');if(height>width)assert(data.every(b=>b.art.height>=11&&b.scrollH<=b.clientH+2&&Math.abs(b.art.top-b.bounds.top-b.topInset)<=1.5&&b.justify==='flex-start'&&b.info.top>=b.art.bottom-1&&b.info.bottom<=b.bounds.bottom+1),'portrait artwork at top inset; information below; no overflow '+JSON.stringify(data));else assert(data.every(b=>b.art.height===0),'landscape compact base still hides art');
 await toggle.click();await p.waitForFunction(({online,h})=>(online?!document.documentElement.classList.contains('online-immersive'):!document.body.classList.contains('ux1-immersive'))&&document.querySelector(h)?.dataset.headerBases==='true',{online,h});
 return data;
}
async function startSolo(p){
 await p.goto(BASE);await p.locator('.home-menu [data-act="new"]').click();await p.locator('[data-act="faction"][data-id="helios"]').click();
 await p.locator('[data-act="opponentmode"][data-mode="manual"]').click();await p.locator('[data-act="opponentpicker"]').click();await p.locator('[data-act="opponentpick"][data-id="nexus"]').click();await p.locator('[data-act="start"]').click();
 await p.locator('#fieldSection').waitFor();
}
async function runProfile(p,online,side,theme,width,height,errors){
 const row={mode:online?'multi':'solo',side,width,height,theme,errors:[]};rows.push(row);
 const start=errors.length;
 try{await resize(p,width,height);const g=online?await state(p):await storedGame(p);assert(g,'game ready');const expected=online?expectedOnline(g):expectedSolo(g);row.normal=await normal(p,online,expected,width,height,theme,side);
 if(width<=844){row.immersive=await immersion(p,online,width,height);await p.waitForTimeout(300);const g2=online?await state(p):await storedGame(p);assert.deepEqual(online?expectedOnline(g2):expectedSolo(g2),expected,'unchanged counts after immersion and resize');}
 row.errors=errors.slice(start);assert.deepEqual(row.errors,[]);row.result='PASS';
 }catch(e){row.errors=errors.slice(start);row.result='FAIL';row.error=String(e.stack||e);}
 console.log(JSON.stringify({side,width,height,theme,result:row.result,error:row.error,art:row.normal?.bases.map(x=>[x.art.width,x.art.height])}));
}
(async()=>{const browser=await firefox.launch({headless:true});try{
 for(const theme of themes){const contexts=[];const make=async()=>{const c=await browser.newContext({viewport:{width:360,height:800},colorScheme:theme,hasTouch:true,isMobile:false}),p=await c.newPage(),errors=[];contexts.push(c);p.on('pageerror',e=>errors.push(e.message));const allowed=new Set([new URL(BASE).origin,new URL(ONLINE).origin]);await p.route('**/*',r=>allowed.has(new URL(r.request().url()).origin)?r.continue():r.abort());return {p,errors};};
 try{
  const solo=await make();await startSolo(solo.p);for(const [width,height] of profiles)await runProfile(solo.p,false,'solo',theme,width,height,solo.errors);
  const host=await make(),guest=await make();await room(host.p,guest.p);
  for(const [width,height] of profiles){await runProfile(host.p,true,'host',theme,width,height,host.errors);await runProfile(guest.p,true,'guest',theme,width,height,guest.errors);}
 }finally{for(const c of contexts)await c.close();}
 }
 }finally{await browser.close();fs.writeFileSync(path.join(OUT,'v25-base-cap-results.json'),JSON.stringify({browser:'firefox',candidateSha256:sha,rows},null,2));}
 const total=profiles.length*themes.length*3;assert.equal(rows.length,total,'all selected profiles × themes × perspectives');assert(rows.every(r=>r.result==='PASS'),'all selected base-cap profiles pass');console.log(total+'/'+total+' PASS',sha);
})().catch(e=>{console.error(e);process.exitCode=1;});
