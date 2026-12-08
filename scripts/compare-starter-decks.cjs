'use strict';
// Diagnostic d’équilibrage, pas un test d’interface ni un estimateur du taux de victoire humain.
const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');

function engine(file){
 const html=fs.readFileSync(file,'utf8');
 const start=html.indexOf("(()=>{'use strict';\nconst $=id=>");
 const end=html.indexOf('</script>',start);
 const marker="loadUiPrefs();applyUiPrefs();$('game').replaceChildren();deferredGameRender=true;openHome();";
 let engine=html.slice(start,end);
 assert.ok(start>=0&&end>start&&engine.includes(marker),'Ancrage du moteur inconnu');
 const bridge=`
 // Adaptateur de simulation uniquement, rendu coupé, règles inchangées.
 show=()=>{};persist=()=>true;
 const factions=Object.keys(FA);
 const makeSeat=(fid,deck)=>({fid,hp:20,deck,hand:[],units:[],mods:[],gold:0,goldMax:0,turns:0,shield:0});
 function rotate(){[game.p,game.a]=[game.a,game.p]}
 function withAI(seat,fn){if(seat==='p')rotate();try{return fn()}finally{if(seat==='p')rotate()}}
 function playMain(seat,level){
  withAI(seat,()=>{
   const limit=AI_DIFFICULTIES[level].maxPlays;
   for(let i=0;i<limit&&game.phase!=='finished';i++){
    game.phase='ai';
    const options=game.a.hand.map((_,j)=>aiCardOption(j)).filter(Boolean).sort((a,b)=>b.score-a.score||a.i-b.i);
    if(!options.length||options[0].score<AI_DIFFICULTIES[level].playThreshold)break;
    if(!options.some(o=>useCard('a',o.i,o.target)))break;
    if(game.phase==='reaction'){
     // Défenseur à la place IA pour sa décision ; réorientation de la pile vers ses sièges réels.
     rotate();
     for(const e of game.stack){e.owner=foe(e.owner);if(e.target?.team)e.target={...e.target,team:foe(e.target.team)}}
     aiMayRespond();
     for(const e of game.stack){e.owner=foe(e.owner);if(e.target?.team)e.target={...e.target,team:foe(e.target.team)}}
     rotate();
     if(game.stack.length>=2)aiMayRespond(); // une réponse de chaque côté (choix du pilote)
     resolveStack();game.reaction=null;
    }
    if(endCheck())break;
   }
  });
 }
 function fight(seat){
  const attackers=withAI(seat,()=>aiChooseAttackers());
  if(!attackers.length)return;
  withAI(foe(seat),()=>{
   const blocks=strategicAiBlocks(attackers,'p');
   game.phase='reaction';game.reaction={after:'player_attack',attackers,blocks};
   aiMayRespond();resolveStack();game.reaction=null;
   if(game.phase!=='finished'){battle('p',attackers,blocks);endCheck()}
  });
 }
 function seeded(seed){let n=seed>>>0;return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
 function prepare(fid,seed,patch){
  const cards=[...defaultDeck(fid)];
  for(const [from,to] of patch?.[fid]||[]){const i=cards.indexOf(from);
   if(i<0)throw new Error('Carte absente : '+from);
   cards[i]=to;
  }
  if(!deckValid(cards,fid))throw new Error('Deck invalide : '+fid);
  const old=Math.random;Math.random=seeded(seed);try{return shuffle(cards)}finally{Math.random=old}
 }
 function match(p,a,ps,as,level,patch){
  saved={decks:{},stats:{win:0,loss:0}};ui={};
  game={p:makeSeat(p,prepare(p,ps,patch)),a:makeSeat(a,prepare(a,as,patch)),
   uid:0,turn:1,phase:'main1',aiDifficulty:level,log:[],stack:[],seq:0,counted:false,secondSeatBonusV2527:true};
  draw(game.p,7);draw(game.a,8);
  for(let round=1;round<=80;round++){
   for(const seat of ['p','a']){
    game.turn=round+(seat==='a'?1:0);
    startTurn(seat);
    if(game.phase!=='finished')playMain(seat,level);
    if(game.phase!=='finished')fight(seat);
    if(game.phase!=='finished')playMain(seat,level);
    if(game.phase==='finished'){
     return {winner:game.p.hp<=0?(game.a.hp<=0?'draw':'a'):'p',turn:game.turn,
      exhausted:game.log.some(e=>e.t.includes('paquet épuisé')),remaining:[game.p.deck.length,game.a.deck.length]};
    }
    cleanTurn();
   }
  }
  return {winner:'draw',turn:80,timeout:true,exhausted:false,remaining:[game.p.deck.length,game.a.deck.length]};
 }
 globalThis.probe={factions,match,describe:()=>Object.fromEntries(factions.map(f=>[f,defaultDeck(f).map(id=>({id,kind:C[id].kind,cost:C[id].cost,ability:C[id].ability,name:C[id].name}))])),
  candidates:f=>Object.values(C).filter(c=>c.kind==='unit'&&c.f===f&&!c.experimental)};
 `;
 engine=engine.replace(marker,bridge);
 const nothing=()=>{};
 const ctx={MutationObserver:class {observe(){}},document:{addEventListener:nothing,querySelector:()=>null,getElementById:()=>null},window:{addEventListener:nothing},
  localStorage:{getItem:()=>null,setItem:nothing},requestAnimationFrame:nothing,history:{pushState:nothing}};
 vm.runInNewContext(engine,ctx,{filename:file});
 return {htmlSha256:crypto.createHash('sha256').update(html).digest('hex'),...ctx.probe};
}

function sample(probe,{levels=['strategic','expert'],first=0,seeds=40,patch=null}={}){
 const byLevel={};
 for(const level of levels){
  const stats=Object.fromEntries(probe.factions.map(f=>[f,{games:0,wins:0,draws:0,firstWins:0,secondWins:0}]));
  const pairs={};let games=0,exhausted=0,timeouts=0,firstWins=0,draws=0;
  const turns=[];
  for(let i=0;i<probe.factions.length;i++)for(let j=i+1;j<probe.factions.length;j++){
   const f=probe.factions[i],g=probe.factions[j],duel=pairs[f+'/'+g]={wins:[0,0],draws:0,games:0};
   for(let s=first;s<first+seeds;s++)for(const reverse of [false,true]){
    const p=reverse?g:f,a=reverse?f:g;
    const seed=id=>Math.imul(s+873643,0x9e3779b1)^Math.imul(probe.factions.indexOf(id)+1,0x85ebca6b)^Math.imul(i*6+j+11,0xc2b2ae35);
    const r=probe.match(p,a,seed(p),seed(a),level,patch);
    if(r.exhausted)exhausted++;if(r.timeout)timeouts++;if(r.winner==='p')firstWins++;
    turns.push(r.turn);games++;duel.games++;stats[p].games++;stats[a].games++;
    if(r.winner==='draw'){duel.draws++;draws++;stats[p].draws++;stats[a].draws++;continue}
    const win=r.winner==='p'?p:a;
    duel.wins[win===f?0:1]++;stats[win].wins++;stats[win][r.winner==='p'?'firstWins':'secondWins']++;
   }
  }
  turns.sort((a,b)=>a-b);
  byLevel[level]={games,exhausted,timeouts,firstWins,draws,medianTurn:turns[Math.floor(turns.length/2)],p95Turn:turns[Math.floor(.95*turns.length)],stats,pairs};
 }
 return {first,seeds,byLevel};
}

if(require.main===module){
 const [file,first='0',seeds='40',patch,levels='strategic,expert']=process.argv.slice(2);
 if(!file)throw Error('Usage : node scripts/compare-starter-decks.cjs <index.html> [première graine] [nombre] [patch.json] [profils]');
 const e=engine(file);
 console.log(JSON.stringify({htmlSha256:e.htmlSha256,...sample(e,{first:+first,seeds:+seeds,patch:patch?JSON.parse(fs.readFileSync(patch)):null,levels:levels.split(',')})},null,2));
}
module.exports={engine,sample};
