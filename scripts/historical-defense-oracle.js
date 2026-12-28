// Independent defensive decision of the historical simulator. This function
// is inserted into the private generated duel model; no native AI call.
function defensive(w){
  const r=g.reaction;if(w!=='a'||d[w]==='discovery'||!r||r.after!=='player_attack'||r.robotTacticalUsed||g.stack.length)return false;
  const a=g.a,ids=r.attackers||[],blocks=r.blocks||{},incoming=e.forecastDirect('p',ids,blocks)-(a.shield||0),opts=[];
  const ping=a.hand.indexOf('t6');
  if(ping>=0&&e.avail(a)>=e.C.t6.cost)for(const u of g.p.units.filter(x=>ids.includes(x.uid)&&x.hp-x.dmg<=e.directTechDamage(e.C.t6))){
   const after=e.forecastDirect('p',ids.filter(id=>id!==u.uid),blocks)-(a.shield||0),saved=Math.max(0,incoming-after);
   if(saved>0||d[w]==='expert')opts.push({i:ping,target:{team:'p',uid:u.uid},score:saved*1.6+e.aiUnitValue(u,'p')*.65+(incoming>=a.hp&&after<a.hp?10:0)});
  }
  const heal=a.hand.indexOf('t2');
  if(heal>=0&&e.avail(a)>=e.C.t2.cost&&a.hp<20&&incoming>=a.hp&&incoming<a.hp+Math.min(4,20-a.hp))opts.push({i:heal,target:{team:'a',base:true},score:14});
  const boost=a.hand.indexOf('t4');
  if(boost>=0&&e.avail(a)>=e.C.t4.cost)for(const u of a.units.filter(q=>Object.values(blocks).some(v=>v.includes(q.uid)))){
   const att=g.p.units.find(q=>(blocks[q.uid]||[]).includes(u.uid));if(!att)continue;
   const bs=(blocks[att.uid]||[]).map(id=>a.units.find(q=>q.uid===id)).filter(Boolean);
   const retaliation=bs.reduce((n,b)=>n+Math.max(0,e.atk(b,a)-(e.has(att,'armor')?1:0)),0);
   if(retaliation<att.hp-att.dmg&&retaliation+3>=att.hp-att.dmg)opts.push({i:boost,target:{team:'a',uid:u.uid},score:e.aiUnitValue(att,'p')*.85});
  }
  opts.sort((u,v)=>v.score-u.score);const best=opts[0],threshold=perspective(w,()=>e.aiDifficultyProfile().reactionThreshold);
  if(best&&best.score>=threshold&&e.playTech(w,best.i,best.target)){r.robotTacticalUsed=true;stats.reactions++;return true;}return false;
}
