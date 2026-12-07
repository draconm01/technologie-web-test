'use strict';
const {test,expect}=require('@playwright/test');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const factions=['helios','nyx','synode','spectre','biosyn','nexus'];
const levels=['discovery','strategic','expert'];
const STORE='technologie_v05_state';
test.use({viewport:{width:1280,height:800}});
const profiles=[{name:'baseline',offset:0,seedOffset:0},{name:'economical',offset:1,seedOffset:1000},{name:'technology',offset:2,seedOffset:2000}];
for(const profile of profiles) for(const [li,level] of levels.entries()) for(const [fi,faction] of factions.entries()){
 const opponent=factions[(fi+(li+profile.offset)%5+1)%factions.length],seed=20261207+profile.seedOffset+li*100+fi;
 const suffix=profile.name==='baseline'?'':` / ${profile.name}`;
 test(`full game: ${faction} vs ${opponent} / ${level} / seed ${seed}${suffix}`,async({page},info)=>{
  test.setTimeout(90000);
  const errors=[],trace=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(seed=>{
   let n=seed>>>0;
   Math.random=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296};
  },seed);
  await page.goto(base,{waitUntil:'domcontentloaded'});
  await page.locator('.home-menu [data-act="new"]').click();
  await page.locator(`[data-act="faction"][data-id="${faction}"]`).click();
  await page.locator(`[data-act="aidifficulty"][data-id="${level}"]`).click();
  await page.locator('[data-act="opponentmode"][data-mode="manual"]').click();
  await page.locator('[data-act="opponentpicker"]').click();
  await page.locator(`[data-act="opponentpick"][data-id="${opponent}"]`).click();
  await page.locator('[data-act="start"]').click();
  await expect(page.locator('#fieldSection')).toBeVisible();
  let final,previousTurn=0,stalled=0,previousSignature='';
  try{
   for(let step=0;step<650;step++){
    const result=await page.evaluate(({key,policy})=>{
     const read=()=>JSON.parse(localStorage.getItem(key))?.game;
     const g=read();
     if(!g)throw Error('Missing persisted game');
     const summary={turn:g.turn,phase:g.phase,winner:g.winner||null,ai:g.aiDifficulty,fids:[g.p.fid,g.a.fid],hp:[g.p.hp,g.a.hp],gold:[g.p.gold,g.a.gold],hands:[g.p.hand.length,g.a.hand.length],decks:[g.p.deck.length,g.a.deck.length],units:[g.p.units.length,g.a.units.length],turns:[g.p.turns,g.a.turns],counted:!!g.counted};
     if(g.phase==='finished')return {summary,action:'finished'};
     const click=(selector,optional=false)=>{
      const el=document.querySelector(selector);
      if(!el||el.disabled){if(optional)return false;throw Error('Missing or disabled control: '+selector+' / '+g.phase)}
      el.click();return true;
     };
     const act=id=>click('[data-act="'+id+'"]');
     let action;
     if(['main1','main2'].includes(g.phase)){
      if(policy==='technology'){
       // Use the rendered controls, not engine internals or edited save data.
       const techIndices=[...document.querySelectorAll('#handSection [data-act="hand"][data-card-kind="tech"]:not([disabled])')].map(el=>el.dataset.i);
       for(const index of techIndices){
        const card=document.querySelector('#handSection [data-act="hand"][data-i="'+index+'"]');
        if(!card||card.disabled)continue;
        const seq=read().seq||0;
        card.click();
        if(click('[data-act="playselected"]',true)){
         if((read().seq||0)>seq)return {summary,action:'technology'};
         const target=document.querySelector('[data-act="unit"].tech-target-valid:not([disabled])');
         if(target){
          target.click();
          if((read().seq||0)<=seq)throw Error('Valid technology target did not commit');
          return {summary,action:'technology targeted'};
         }
        }
        click('[data-act="cancelselected"]',true);
       }
      }
      const candidates=[...document.querySelectorAll('#handSection [data-act="hand"]:not([disabled])')].filter(el=>['unit','module'].includes(el.dataset.cardKind));
      const cost=el=>Number(el.querySelector('.cost')?.textContent.match(/\d+/)?.[0]||0);
      candidates.sort((a,b)=>policy==='economical'?cost(a)-cost(b):cost(b)-cost(a));
      if(candidates.length){
       const before=g.p.hand.length;
       candidates[0].click();act('playselected');
       if(read().p.hand.length!==before-1)throw Error('Affordable unit/module did not leave hand');
       action='deploy';
      }else if(g.phase==='main1'){act('combat');action='combat'}
      else{act('end');click('#modal [data-act="confirmquickend"]');action='end'}
     }else if(g.phase==='select_attack'){
      act('allattack');act('attack');click('#modal [data-act="confirmattack"]',true);action='attack';
     }else if(g.phase==='block'){
      act('autoblock');act('resolve');click('#modal [data-act="confirmdefense"]',true);action='block';
     }else if(g.phase==='reaction'){act('resolveReact');action='resolve reaction'}
     else throw Error('Unexpected phase: '+g.phase);
     return {summary,action};
    },{key:STORE,policy:profile.name});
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
  }finally{
   await info.attach('match-trace',{body:JSON.stringify({seed,faction,opponent,level,policy:profile.name,final,errors,trace},null,2),contentType:'application/json'});
   console.log(JSON.stringify({seed,faction,opponent,level,policy:profile.name,final,errors,technologyActions:trace.filter(x=>x.action.startsWith('technology')).length,actions:trace.length}));
  }
 });
}
