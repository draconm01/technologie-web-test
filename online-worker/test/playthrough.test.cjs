// Partie en ligne simulée de bout en bout (contrôleur de flux + moteur).
const { createServerEngine } = require('../src/engine.generated.js');
const gameMod = require('../src/game.js');

function view(state, engine, seat, players) { return gameMod.buildGameView(engine, state, seat, players); }
function targetFor(engine, state, seat, card) {
  const g = state.game; const own = g[seat], opp = g[seat === 'p' ? 'a' : 'p'];
  if (card.effect === 'strike' || card.effect === 'ping') {
    const u = opp.units[0]; return u ? { kind: 'unit', side: 'opp', uid: u.uid } : null;
  }
  if (card.effect === 'boost') {
    const u = own.units[0]; return u ? { kind: 'unit', side: 'self', uid: u.uid } : null;
  }
  if (card.effect === 'heal') {
    const u = own.units.find((x) => x.dmg > 0);
    if (u) return { kind: 'unit', side: 'self', uid: u.uid };
    if (own.hp < 20) return { kind: 'base', side: 'self' };
    return null;
  }
  return null;
}
function choosePlay(engine, state, seat) {
  const g = state.game, me = g[seat];
  if (g.reaction) {
    if (g.reaction.priority !== seat) return { pass: true };
    for (let i = 0; i < me.hand.length; i++) {
      const c = engine.C[me.hand[i]];
      if (!c || c.kind !== 'tech' || !engine.isInstant(c) || c.cost > engine.avail(me)) continue;
      let target = null;
      if (c.effect === 'counter') {
        const top = engine.stackTopEnemy(seat); if (!top) continue; target = { stackId: top.sid };
      } else if (c.effect === 'shield') target = null;
      else if (['strike','ping','boost','heal'].includes(c.effect)) {
        target = targetFor(engine, state, seat, c); if (!target) continue;
        if (c.effect === 'heal') {
          const own = engine.side(seat);
          const ok = target.kind === 'base' ? own.hp < 20 : own.units.some(u => u.uid === target.uid && u.dmg > 0);
          if (!ok) continue;
        }
      }
      if (engine.legalTech(seat, c, target)) return { index: i, target };
    }
    return { pass: true };
  }
  if (!['main1','main2'].includes(g.phase) || state.flow.turnSeat !== seat) return null;
  // Jouer les unités / installations d'abord, puis les technologies utiles.
  let best = null;
  for (let i = 0; i < me.hand.length; i++) {
    const c = engine.C[me.hand[i]];
    if (!c || c.cost > engine.avail(me)) continue;
    if (c.kind === 'unit' || c.kind === 'module') { best = { index: i, target: null }; break; }
    if (c.kind === 'tech') {
      if (c.effect === 'counter' || c.effect === 'shield') continue;
      let target = null;
      if (['strike','ping','boost','heal'].includes(c.effect)) {
        target = targetFor(engine, state, seat, c);
        if (!target) continue;
        if (c.effect === 'heal') {
          const own = engine.side(seat);
          const ok = target.kind === 'base' ? own.hp < 20 : own.units.some(u => u.uid === target.uid && u.dmg > 0);
          if (!ok) continue;
        }
      }
      if (engine.legalTech(seat, c, target)) { best = { index: i, target }; break; }
    }
  }
  return best;
}
function blockFor(engine, state, seat) {
  const atk = state.flow.attack; if (!atk) return {};
  const attackerSeat = atk.attackerSeat, defenderSeat = seat;
  if (defenderSeat === attackerSeat) return {};
  const attackers = engine.side(attackerSeat).units.filter(u => atk.attackers.includes(u.uid));
  const defenders = engine.side(defenderSeat).units.filter(u => !u.exhaust);
  const blocks = {}; const used = new Set();
  for (const a of attackers) {
    const options = defenders.filter(d => !used.has(d.uid) && engine.canBlock(d, a));
    // Un bloqueur par attaquant max dans cette simulation, pour ne pas trop compliquer.
    if (options.length) { const d = options[0]; blocks[a.uid] = [d.uid]; used.add(d.uid); }
  }
  return blocks;
}
async function simulate(seed, hostFaction, guestFaction) {
  const engine = await createServerEngine();
  engine.setSaved({ decks: {}, stats: { win: 0, loss: 0 } });
  const state = await gameMod.createMatch(engine, { hostFaction, guestFaction, seed });
  const players = [{ seat: 0, pseudo: 'Host', faction: hostFaction }, { seat: 1, pseudo: 'Guest', faction: guestFaction }];
  let steps = 0;
  while (state.game.phase !== 'finished' && steps < 900) {
    steps++;
    const g = state.game;
    const seat = state.flow.turnSeat;
    if (g.phase === 'block') {
      const atk = state.flow.attack;
      const defender = atk.attackerSeat === 'p' ? 'a' : 'p';
      const blocks = blockFor(engine, state, defender);
      const r = gameMod.applyAction(engine, state, defender, { type: 'submitBlocks', blocks });
      if (!r.ok) throw new Error('step ' + steps + ' submitBlocks ' + JSON.stringify(blocks) + ' : ' + r.error);
      continue;
    }
    if (g.phase === 'reaction') {
      const priority = g.reaction.priority;
      const choice = choosePlay(engine, state, priority);
      const r = gameMod.applyAction(engine, state, priority, choice.pass ? { type: 'passReaction' } : { type: 'playCard', handIndex: choice.index, target: choice.target });
      if (!r.ok) throw new Error('step ' + steps + ' reaction ' + priority + ' ' + JSON.stringify(choice) + ' : ' + r.error);
      continue;
    }
    const choice = choosePlay(engine, state, seat);
    if (choice) {
      const r = gameMod.applyAction(engine, state, seat, { type: 'playCard', handIndex: choice.index, target: choice.target });
      if (!r.ok) throw new Error('step ' + steps + ' play ' + seat + ' ' + JSON.stringify(choice) + ' : ' + r.error);
      continue;
    }
    if (g.phase === 'main1') {
      const own = engine.side(seat);
      const attackers = own.units.filter(u => engine.canAttack(u, own)).map(u => u.uid);
      if (attackers.length) {
        const r = gameMod.applyAction(engine, state, seat, { type: 'declareAttack', attackers });
        if (!r.ok) throw new Error('step ' + steps + ' declareAttack ' + seat + ' : ' + r.error);
        continue;
      }
      const r = gameMod.applyAction(engine, state, seat, { type: 'passCombat' });
      if (!r.ok) throw new Error('step ' + steps + ' passCombat ' + r.error);
      continue;
    }
    if (g.phase === 'main2') {
      const r = gameMod.applyAction(engine, state, seat, { type: 'endTurn' });
      if (!r.ok) throw new Error('step ' + steps + ' endTurn ' + seat + ' : ' + r.error);
      continue;
    }
    throw new Error('phase inattendue ' + g.phase);
  }
  // Vérifier que les vues restent propres.
  for (const seat of ['p','a']) {
    const v = view(state, engine, seat, players);
    const raw = JSON.stringify(v);
    if ('hand' in v.opp) throw new Error('vue: main adverse exposee');
    if (raw.includes(state.match?.flow?.seed) && seat) {}
    // Vérifier le vainqueur cohérent
    if (state.game.phase === 'finished' && !['you','opp','draw'].includes(v.winner)) throw new Error('winner manquant');
  }
  console.log(JSON.stringify({ seed, hostFaction, guestFaction, steps, turn: state.game.turn, phase: state.game.phase, winner: state.game.winner, p: state.game.p.hp, a: state.game.a.hp, pDeck: state.game.p.deck.length, aDeck: state.game.a.deck.length, log: state.game.log.length }));
  return { steps, phase: state.game.phase };
}

(async () => {
  let played = 0;
  for (const [seed, hf, gf] of [[1,'helios','nyx'],[2,'synode','spectre'],[3,'biosyn','nexus'],[4,'nexus','helios'],[5,'spectre','synode'],[6,'nyx','biosyn'],[7,'helios','biosyn'],[8,'spectre','nexus']]) {
    const r = await simulate(seed, hf, gf);
    if (r.phase !== 'finished') throw new Error('partie non terminee seed ' + seed);
    played++;
  }
  console.log('PLAYTHROUGH OK', played, 'parties');
})().catch(e => { console.error('ECHEC PLAYTHROUGH:', e.stack || e); process.exit(1); });
