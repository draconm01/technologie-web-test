const { createServerEngine } = require('../src/engine.generated.js');
const gameMod = require('../src/game.js');

function assert(cond,msg){if(!cond)throw new Error('ASSERT: '+msg);}
function ok(engine,state,seat,action){const r=gameMod.applyAction(engine,state,seat,action);if(!r.ok)throw new Error('Action refusee '+seat+' '+JSON.stringify(action)+' : '+r.error);return r;}
(async()=>{
 const engine=await createServerEngine();
 const state=await gameMod.createMatch(engine,{hostFaction:'helios',guestFaction:'nyx',seed:12345});
 assert(state.game.p.hand.length===7,'p hand 7');
 assert(state.game.a.hand.length===8,'a hand 8');
 const publicPlayers=[{seat:0,pseudo:'Host',faction:'helios'},{seat:1,pseudo:'Guest',faction:'nyx'}];
 for(const seat of ['p','a']){
  const v=gameMod.buildGameView(engine,state,seat,publicPlayers);
  const raw=JSON.stringify(v);
  const oppHand=state.game[seat==='p'?'a':'p'].hand;
  // opponent hand ids must not appear as distinct hand cards: check view.you doesn't contain opp hand
  assert(!('hand' in v.opp),'opp hand hidden');
  assert(v.you.hand.length===(seat==='p'?7:8),'own hand count');
  assert(v.opp.deckCount>=30,'opp deck count');
  console.log(seat,'view phase',v.phase,'canAct',v.canAct,'you hand',v.you.hand.map(c=>c.name).join(', '));
 }
 // p plays affordable cards
 let played=0;
 for(let guard=0;guard<10;guard++){
  const v=gameMod.buildGameView(engine,state,'p',publicPlayers);
  if(!v.canAct)break;
  const idx=v.you.hand.findIndex(c=>c.cost<=v.you.gold);
  if(idx<0)break;
  const c=v.you.hand[idx];
  let target=null;
  if(c.effect==='heal')target={kind:'base',side:'self'};
  if(c.effect==='boost'){const u=v.you.units[0];if(!u)continue;target={kind:'unit',side:'self',uid:u.uid};}
  if(c.effect==='strike'||c.effect==='ping'){const u=v.opp.units[0];if(!u)continue;target={kind:'unit',side:'opp',uid:u.uid};}
  if(c.effect==='counter'||c.effect==='shield')continue;
  ok(engine,state,'p',{type:'playCard',handIndex:idx,target});
  console.log('P played',c.name);
  // if reaction opened, opponent passes -> priority returns? test passReaction both
  let v2=gameMod.buildGameView(engine,state,'p',publicPlayers);
  if(v2.phase==='reaction'){
   // opponent passes, then p passes -> resolves
   ok(engine,state,'a',{type:'passReaction'});
   ok(engine,state,'p',{type:'passReaction'});
  }
  played++;
 }
 ok(engine,state,'p',{type:'endTurn'});
 console.log('after p end: turn',state.game.turn,'phase',state.game.phase,'turnSeat',state.flow.turnSeat,'a gold',state.game.a.gold,'a hand',state.game.a.hand.length);
 // guest turn: play something and attack if possible after deploy maybe no haste; end
 ok(engine,state,'a',{type:'endTurn'});
 console.log('after a end: turn',state.game.turn,'phase',state.game.phase,'turnSeat',state.flow.turnSeat,'p turns',state.game.p.turns,'a turns',state.game.a.turns);
 // p now has units from first turn, can attack
 const v3=gameMod.buildGameView(engine,state,'p',publicPlayers);
 const attackers=v3.you.units.filter(u=>u.canAttack).map(u=>u.uid);
 console.log('p units',v3.you.units.map(u=>u.name+' atk='+u.atk+' can='+u.canAttack),'attackers',attackers);
 if(attackers.length){
  ok(engine,state,'p',{type:'declareAttack',attackers:[attackers[0]]});
  // a submits no blocks
  ok(engine,state,'a',{type:'submitBlocks',blocks:{}});
  let vr=gameMod.buildGameView(engine,state,'p',publicPlayers);
  console.log('reaction?',vr.phase,vr.reaction);
  ok(engine,state,'p',{type:'passReaction'});
  ok(engine,state,'a',{type:'passReaction'});
  let vf=gameMod.buildGameView(engine,state,'p',publicPlayers);
  console.log('after attack: p hp',vf.opp.hp,'phase',vf.phase,'turnSeat?',vf.activeSeat);
  ok(engine,state,'p',{type:'endTurn'});
 }
 console.log('OK flow basic; final turn',state.game.turn,'phase',state.game.phase);
})().catch(e=>{console.error(e);process.exit(1);});
