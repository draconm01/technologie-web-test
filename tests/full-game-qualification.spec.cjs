'use strict';
const {test,expect}=require('@playwright/test');
const {waitForSavedGame}=require('./web45-helpers.cjs');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const factions=['helios','nyx','synode','spectre','biosyn','nexus'];
const levels=['discovery','strategic','expert'];
const STORE='technologie_web45_state_v1';
test.use({viewport:{width:1280,height:800}});
const profiles=[{name:'baseline',offset:0,seedOffset:0},{name:'economical',offset:1,seedOffset:1000},{name:'technology',offset:2,seedOffset:2000}];
const matrix=[];
for(const profile of profiles) for(const [li,level] of levels.entries()) for(const [fi,faction] of factions.entries()){
 const opponent=factions[(fi+(li+profile.offset)%5+1)%factions.length],seed=20261207+profile.seedOffset+li*100+fi;
 const suffix=profile.name==='baseline'?'':` / ${profile.name}`;
 matrix.push({profile,level,faction,opponent,seed,title:`full game: ${faction} vs ${opponent} / ${level} / seed ${seed}${suffix}`});
}
for(const [faction,opponent] of [['nexus','spectre'],['spectre','nexus']]){
 for(let i=1;i<=6;i++){
  const profile=profiles[i<=3?1:2],level='discovery',seed=451200+i;
  matrix.push({profile,level,faction,opponent,seed,focused:true,title:`duel Nexus–Spectre: ${faction} vs ${opponent} / ${level} / seed ${seed} / ${profile.name}`});
 }
}
for(const {profile,level,faction,opponent,seed,title,focused=false} of matrix){
 test(title,async({page},info)=>{
  test.setTimeout(90000);
  const errors=[],trace=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(seed=>{
   let n=seed>>>0;
   Math.random=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};
  },seed);
  // 20263310 ne déclenche plus de contre avec l'IA RC01 actuelle : le contre ciblé
  // reste couvert par 20263212 (et par la suite web-regressions).
  const verifyTargetedCounter=profile.name==='technology'&&seed===20263212;
  if(focused)await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(base,{waitUntil:'domcontentloaded'});
  if(verifyTargetedCounter||focused&&profile.name==='technology'){
   // Remove only the continuous movement; keep the real pointer hit test.
   await page.addStyleTag({content:'.battlefield.targeting-mode .terrain-card.tech-target-valid{animation:none!important}'});
  }
  await page.locator('.home-menu [data-act="new"]').click();
  await page.locator(`[data-act="faction"][data-id="${faction}"]`).click();
  await page.locator(`[data-act="aidifficulty"][data-id="${level}"]`).click();
  await page.locator('[data-act="opponentmode"][data-mode="manual"]').click();
  await page.locator('[data-act="opponentpicker"]').click();
  await page.locator(`[data-act="opponentpick"][data-id="${opponent}"]`).click();
  await page.locator('[data-act="start"]').click();
  await expect(page.locator('#fieldSection')).toBeVisible();
  await waitForSavedGame(page);
  let verifiedTargetedCounter=false, verifiedInvalidTarget=false;
  let final,previousTurn=0,stalled=0,previousSignature='';
  try{
   for(let step=0;step<650;step++){
    const result=await page.evaluate(async ({key,policy,verifyTargetedCounter,focused})=>{
     const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
     const readRaw=()=>{try{return WEB45.adapter.getItem(key)||''}catch{return ''}};
     const parseGame=raw=>{try{return raw?JSON.parse(raw).game:null}catch{return null}};
     const read=()=>parseGame(readRaw());
     const waitGame=async (predicate,label,timeout=3000)=>{
      const end=Date.now()+timeout;
      while(Date.now()<end){
       const game=read();
       if(game&&predicate(game))return game;
       await sleep(8);
      }
      throw Error('Persisted game timeout: '+label);
     };
     const waitChange=async (beforeRaw,label,timeout=3000)=>{
      const end=Date.now()+timeout;
      while(Date.now()<end){
       const raw=readRaw();
       if(raw&&raw!==beforeRaw){
        const game=parseGame(raw);
        if(game)return game;
       }
       await sleep(8);
      }
      throw Error('Persisted state did not change: '+label);
     };
     // La porte WEB45 bloque les clics tant qu'une écriture IndexedDB ou un réglage est en attente.
     // Une sonde inerte permet d'attendre que la porte accepte de nouveau les clics.
     const waitInputIdle=async (timeout=4000)=>{
      const end=Date.now()+timeout;
      while(Date.now()<end){
       let seen=false;
       const probe=document.createElement('span');
       probe.style.cssText='position:fixed;left:-9999px;top:0';
       probe.addEventListener('click',()=>{seen=true;},{once:true});
       document.body.appendChild(probe);
       probe.click();
       probe.remove();
       if(seen)return true;
       await sleep(15);
      }
      throw Error('Input gate still busy (WEB45)');
     };
     window.__waitWeb45Idle=waitInputIdle;
     const beforeRaw=readRaw();
     const g=parseGame(beforeRaw);
     if(!g)throw Error('Missing persisted game');
     const summary={turn:g.turn,phase:g.phase,winner:g.winner||null,ai:g.aiDifficulty,fids:[g.p.fid,g.a.fid],hp:[g.p.hp,g.a.hp],gold:[g.p.gold,g.a.gold],hands:[g.p.hand.length,g.a.hand.length],decks:[g.p.deck.length,g.a.deck.length],units:[g.p.units.length,g.a.units.length],turns:[g.p.turns,g.a.turns],counted:!!g.counted};
     if(g.phase==='finished')return {summary,action:'finished'};
     const findControl=selector=>{const all=[...document.querySelectorAll(selector)];return all.find(el=>!el.disabled&&(el.offsetWidth||el.offsetHeight))||all.find(el=>!el.disabled)||all[0]};
     const findEnabled=selector=>[...document.querySelectorAll(selector)].find(el=>!el.disabled&&(el.offsetWidth||el.offsetHeight));
     const click=(selector,optional=false)=>{
      const el=findControl(selector);
      if(!el||el.disabled){if(optional)return false;throw Error('Missing or disabled control: '+selector+' / '+g.phase+' / UI '+[...document.querySelectorAll('[data-act]')].filter(x=>x.offsetWidth||x.offsetHeight).map(x=>x.dataset.act).join(','))}
      el.click();return true;
     };
     const act=id=>click('[data-act="'+id+'"]');
     const waitDom=async (predicate,label,timeout=2500)=>{
      const end=Date.now()+timeout;
      while(Date.now()<end){
       if(predicate())return true;
       await sleep(12);
      }
      throw Error('DOM timeout: '+label+' / ui '+[...document.querySelectorAll('[data-act]')].filter(x=>x.offsetWidth||x.offsetHeight).map(x=>x.dataset.act).join(','));
     };
     const clickUntil=async (selector,condition,label,timeout=3000)=>{
      const end=Date.now()+timeout;
      while(Date.now()<end){
       if(condition())return true;
       const el=findEnabled(selector);
       if(el)el.click();
       await waitInputIdle();
       await sleep(8);
       if(condition())return true;
      }
      throw Error('Click timeout: '+label+' / ui '+[...document.querySelectorAll('[data-act]')].filter(x=>x.offsetWidth||x.offsetHeight).map(x=>x.dataset.act).join(','));
     };
     const selectHandCard=async index=>{
      const sel=()=>document.querySelector('#handSection [data-act="hand"][data-i="'+index+'"][aria-pressed="true"]');
      const card=()=>document.querySelector('#handSection [data-act="hand"][data-i="'+index+'"]');
      const end=Date.now()+2500;
      while(Date.now()<end){
       if(sel())return true;
       const c=card();
       if(!c)return false;
       if(!c.disabled)c.click();
       await waitInputIdle();
       await sleep(8);
      }
      throw Error('Card selection timeout: '+index);
     };
     let action;
     if(['main1','main2'].includes(g.phase)){
      if(policy==='technology'){
       // Use the rendered controls, not engine internals or edited save data.
       const techIndices=[...document.querySelectorAll('#handSection [data-act="hand"][data-card-kind="tech"]:not([disabled])')].map(el=>el.dataset.i);
       for(const index of techIndices){
        const card=document.querySelector('#handSection [data-act="hand"][data-i="'+index+'"]');
        if(!card||card.disabled)continue;
        const seq=read()?.seq||0;
        if(await selectHandCard(index)){
         const cardSelected=()=>document.querySelector('#handSection [data-act="hand"][data-i="'+index+'"][aria-pressed="true"]');
         const playEnd=Date.now()+2500;
         while(Date.now()<playEnd){
          if(findEnabled('[data-act="unit"].tech-target-valid')||!cardSelected()||!findEnabled('[data-act="playselected"]'))break;
          const btn=findEnabled('[data-act="playselected"]');
          btn.click();
          await waitInputIdle();
          await sleep(8);
         }
         const target=findControl('[data-act="unit"].tech-target-valid');
         if(target){
          if(verifyTargetedCounter||focused){
           return {summary,action:'technology targeted',target:{team:target.dataset.team,uid:Number(target.dataset.uid)},beforeSeq:seq};
          }
          const clickEnd=Date.now()+2500;
          while(Date.now()<clickEnd){
           const t=findEnabled('[data-act="unit"].tech-target-valid');
           if(!t)break;
           t.click();
           await waitInputIdle();
           await sleep(8);
          }
          await waitGame(game=>(game.seq||0)>seq,'valid technology target');
          await waitInputIdle();
          return {summary,action:'technology targeted'};
         }
         if(!cardSelected()){
          await waitGame(game=>(game.seq||0)>seq,'technology immediate');
          await waitInputIdle();
          return {summary,action:'technology'};
         }
        }
        clickUntil('[data-act="cancelselected"]',()=>!document.querySelector('#handSection [data-act="hand"][data-i="'+index+'"][aria-pressed="true"]'),'cancel technology selection');
       }
      }
      const candidates=[...document.querySelectorAll('#handSection [data-act="hand"]:not([disabled])')].filter(el=>['unit','module'].includes(el.dataset.cardKind));
      const cost=el=>Number(el.querySelector('.cost')?.textContent.match(/\d+/)?.[0]||0);
      candidates.sort((a,b)=>policy==='economical'?cost(a)-cost(b):cost(b)-cost(a));
      if(candidates.length){
       const beforeHand=read()?.p?.hand?.length??-1;
       const index=candidates[0].dataset.i;
       await selectHandCard(index);
       await waitDom(()=>!!findEnabled('[data-act="playselected"]'),'playselected after card selection');
       const cardSelected=()=>document.querySelector('#handSection [data-act="hand"][data-i="'+index+'"][aria-pressed="true"]');
       const clickEnd=Date.now()+3000;
       while(Date.now()<clickEnd){
        if(!cardSelected())break;
        const btn=findEnabled('[data-act="playselected"]');
        if(btn)btn.click();
        await waitInputIdle();
        await sleep(8);
       }
       await waitGame(game=>beforeHand>0&&game.p.hand.length===beforeHand-1,'affordable unit/module left hand');
       await waitInputIdle();
       action='deploy';
      }else if(g.phase==='main1'){
       await clickUntil('[data-act="combat"]',()=>!findEnabled('[data-act="combat"]')&&!!findEnabled('[data-act="allattack"]'),'enter combat');
       await waitChange(beforeRaw,'combat');await waitInputIdle();action='combat';
      }else{
       await clickUntil('[data-act="end"]',()=>!!findEnabled('#modal [data-act="confirmquickend"]'),'open end turn');
       await clickUntil('#modal [data-act="confirmquickend"]',()=>!findEnabled('#modal [data-act="confirmquickend"]'),'confirm end turn');
       await waitChange(beforeRaw,'end turn');await waitInputIdle();action='end';
      }
     }else if(g.phase==='select_attack'){
      await waitInputIdle();act('allattack');await waitInputIdle();
      await clickUntil('[data-act="attack"]',()=>!!findEnabled('#modal [data-act="confirmattack"]'),'open attack confirmation');
      await clickUntil('#modal [data-act="confirmattack"]',()=>!findEnabled('#modal [data-act="confirmattack"]'),'confirm attack');
      await waitChange(beforeRaw,'attack');await waitInputIdle();action='attack';
     }else if(g.phase==='block'){
      await waitInputIdle();act('autoblock');await waitInputIdle();
      await clickUntil('[data-act="resolve"]',()=>!!findEnabled('#modal [data-act="confirmdefense"]'),'open defense confirmation');
      await clickUntil('#modal [data-act="confirmdefense"]',()=>!findEnabled('#modal [data-act="confirmdefense"]'),'confirm defense');
      await waitChange(beforeRaw,'block');await waitInputIdle();action='block';
     }else if(g.phase==='reaction'){await waitInputIdle();if(focused)return {summary,action:'resolve reaction',pointer:'resolveReact',beforeRaw};act('resolveReact');await waitChange(beforeRaw,'resolve reaction');await waitInputIdle();action='resolve reaction'}
     else throw Error('Unexpected phase: '+g.phase);
     return {summary,action};
    },{key:STORE,policy:profile.name,verifyTargetedCounter,focused});
    if(result.pointer){
     await page.locator(`[data-act="${result.pointer}"]`).click({timeout:8000});
     await expect.poll(()=>page.evaluate(k=>WEB45.adapter.getItem(k),STORE)).not.toBe(result.beforeRaw);
     await page.evaluate(()=>window.__waitWeb45Idle());
    }
    if(result.target){
     const {team,uid}=result.target;
     const target=page.locator(`[data-act="unit"].tech-target-valid[data-team="${team}"][data-uid="${uid}"]`);
     const saved=()=>page.evaluate(key=>{try{const state=JSON.parse(WEB45.adapter.getItem(key));return state?.game||null}catch{return null}},STORE);
     if(seed===20263212&&team==='p'&&!verifiedInvalidTarget){
      const invalid=page.locator('[data-act="unit"][data-team="a"]:not(.tech-target-valid):not([disabled])').first();
      if(await invalid.isVisible()){
       const before=await saved();
       await invalid.click({timeout:8000});
       await expect(page.locator('#toast')).toContainText('Cible incompatible');
       const after=await saved();
       expect(after.phase).toBe(before.phase);
       expect(after.seq).toBe(before.seq);
       expect(after.p.gold).toBe(before.p.gold);
       expect(after.p.hand).toEqual(before.p.hand);
       expect(after.stack).toEqual(before.stack);
       verifiedInvalidTarget=true;
      }
     }
     await target.click({timeout:8000});
     await expect.poll(async()=>{const game=await saved();return game?.seq||0},{timeout:5000}).toBeGreaterThan(result.beforeSeq);
     await page.evaluate(()=>window.__waitWeb45Idle());
     const pending=await saved();
     expect(pending.seq,'Valid technology target must be saved after a real click').toBeGreaterThan(result.beforeSeq);
     expect(pending.p.hand).toHaveLength(result.summary.hands[0]-1);
     if(verifyTargetedCounter&&pending.phase==='reaction'){
      expect(pending.reaction).toMatchObject({after:'player_main',phase:result.summary.phase});
      const [technology,counter]=pending.stack;
      expect(pending.stack).toHaveLength(2);
      expect(technology).toMatchObject({kind:'tech',owner:'p',target:{team,uid}});
      expect(counter).toMatchObject({kind:'tech',owner:'a',target:{stackId:technology.sid}});
      const resolve=page.locator('[data-act="resolveReact"]');
      await expect(resolve).toBeVisible();
      await resolve.click({timeout:8000});
      await expect.poll(async()=>{const game=await saved();return game&&game.reaction===null&&game.stack.length===0?game.phase:null},{timeout:5000}).toBe(result.summary.phase);
      await page.evaluate(()=>window.__waitWeb45Idle());
      const resolved=await saved();
      expect(resolved.phase).toBe(result.summary.phase);
      expect(resolved.reaction).toBeNull();
      expect(resolved.stack).toHaveLength(0);
      verifiedTargetedCounter=true;
     }
    }
    const s=result.summary;final=s;trace.push(result);
    expect(s.fids).toEqual([faction,opponent]);expect(s.ai).toBe(level);
    expect(s.turn).toBeGreaterThanOrEqual(previousTurn);previousTurn=s.turn;
    for(const n of [...s.hp,...s.gold,...s.hands,...s.decks,...s.units])expect(Number.isFinite(n)).toBe(true);
    for(const n of [...s.gold,...s.hands,...s.decks,...s.units])expect(n).toBeGreaterThanOrEqual(0);
    expect(Math.max(...s.hp)).toBeLessThanOrEqual(20);
    const signature=JSON.stringify(s);
    stalled=signature===previousSignature?stalled+1:0;previousSignature=signature;
    expect(stalled,'Repeated identical state').toBeLessThan(8);
    if(s.phase==='finished')break;
    expect(Math.min(...s.hp)).toBeGreaterThan(0);
    expect(s.turn,'Turn limit without a natural result').toBeLessThanOrEqual(120);
   }
   expect(final?.phase,'No natural result within action budget').toBe('finished');
   expect(final.winner).toBe(final.hp[0]<=0?(final.hp[1]<=0?'draw':'a'):'p');
   expect(Math.min(...final.hp)).toBeLessThanOrEqual(0);
   expect(final.counted).toBe(true);
   expect(errors).toEqual([]);
   if(focused){
    expect(trace[0].summary.decks.slice().sort((a,b)=>a-b)).toEqual([37,38]);
    expect(trace.filter(x=>x.action==='attack').length).toBeGreaterThan(0);
    expect(trace.filter(x=>x.action==='deploy').length).toBeGreaterThan(0);
   }
   if(seed===20263212)expect(verifiedInvalidTarget,'Nexus must exercise a rejected target through the UI').toBe(true);
   if(verifyTargetedCounter)expect(verifiedTargetedCounter,'Deterministic game must exercise and resolve a targeted counter').toBe(true);
  }finally{
   await info.attach('match-trace',{body:JSON.stringify({seed,faction,opponent,level,policy:profile.name,final,errors,trace},null,2),contentType:'application/json'});
   console.log(JSON.stringify({seed,faction,opponent,level,policy:profile.name,final,errors,technologyActions:trace.filter(x=>x.action.startsWith('technology')).length,actions:trace.length}));
  }
 });
}
