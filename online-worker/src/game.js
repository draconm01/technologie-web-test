// Contrôleur de partie en ligne (2 joueurs humains) au-dessus du moteur de règles.
// Aucun état brut n'est envoyé aux clients : seules les vues filtrées sont diffusées.

export const SEATS = ['p', 'a'];
export const seatIndex = (seat) => (seat === 'p' ? 0 : 1);
export const seatChar = (index) => (Number(index) === 0 ? 'p' : 'a');
export const otherSeat = (seat) => (seat === 'p' ? 'a' : 'p');

const FACTION_IDS = ['helios', 'nyx', 'synode', 'spectre', 'biosyn', 'nexus'];

export function isKnownFaction(faction) {
  return FACTION_IDS.includes(faction);
}

// PRNG déterministe côté serveur, persistant via un compteur (reprise après hibernation).
function nextRandom(state) {
  state.flow.rngCounter = (state.flow.rngCounter || 0) + 1;
  let x = (state.flow.seed ^ Math.imul(state.flow.rngCounter, 0x9e3779b1)) >>> 0;
  x ^= x << 13; x >>>= 0;
  x ^= x >>> 17;
  x ^= x << 5; x >>>= 0;
  return (x >>> 0) / 4294967296;
}

function syncEngine(engine, state) {
  engine.setGame(state.game);
  engine.setRng(() => nextRandom(state));
}

export async function createMatch(engine, { hostFaction, guestFaction, seed }) {
  if (!isKnownFaction(hostFaction) || !isKnownFaction(guestFaction)) {
    throw new Error('Faction inconnue');
  }
  const state = {
    game: null,
    flow: {
      rngSeed: undefined,
      seed: Number(seed) >>> 0,
      rngCounter: 0,
      turnSeat: 'p',
      attack: null,
    },
  };
  engine.setRng(() => nextRandom(state));
  engine.setChosen(hostFaction);
  engine.setOpponentMode('manual');
  engine.setOpponentChosen(guestFaction);
  engine.openGame();
  state.game = engine.game;
  engine.setGame(state.game);
  state.game.log = [];
  engine.log('Début de la partie en ligne.', 'sys');
  // Le siège 'a' ne doit jamais être piloté par l'IA en mode en ligne.
  state.game.aiStage = null;
  state.game.reaction = null;
  state.flow.turnSeat = 'p';
  state.flow.attack = null;
  return state;
}

function isValidHandIndex(value, hand) {
  return Number.isInteger(value) && value >= 0 && value < hand.length;
}

function mapTarget(seat, raw) {
  if (!raw || typeof raw !== 'object') return null;
  const own = seat;
  const opp = otherSeat(seat);
  if (raw.kind === 'base') {
    return { team: raw.side === 'opp' ? opp : own, base: true };
  }
  if (raw.kind === 'unit') {
    const uid = Number(raw.uid);
    if (!Number.isSafeInteger(uid)) return null;
    return { team: raw.side === 'opp' ? opp : own, uid };
  }
  return null;
}

function cardNeedsTarget(card) {
  return ['strike', 'ping', 'boost', 'heal'].includes(card.effect);
}

function openReaction(engine, state, reaction) {
  state.game.phase = 'reaction';
  state.game.reaction = { passed: [], ...reaction };
}

function resolveReaction(engine, state) {
  const game = state.game;
  const re = game.reaction;
  if (!re) return;
  engine.resolveStack();
  if (game.phase === 'finished') {
    game.reaction = null;
    state.flow.attack = null;
    return;
  }
  if (re.kind === 'main') {
    game.reaction = null;
    game.phase = re.phaseBefore || 'main1';
    return;
  }
  if (re.kind === 'attack') {
    game.reaction = null;
    engine.battle(re.attackerSeat, re.attackers, re.blocks || {});
    engine.removeDead();
    state.flow.attack = null;
    game.pendingAttack = [];
    if (game.phase === 'finished') return;
    engine.endCheck();
    if (game.phase === 'finished') return;
    game.phase = 'main2';
  }
}

function validateBlocks(engine, state, defenderSeat, raw) {
  const game = state.game;
  const attack = state.flow.attack;
  if (!attack) return { error: 'Aucune attaque en cours.' };
  const attackerSeat = attack.attackerSeat;
  if (defenderSeat !== otherSeat(attackerSeat)) return { error: 'Ce n’est pas votre phase de défense.' };
  const atkSide = engine.side(attackerSeat);
  const defSide = engine.side(defenderSeat);
  const allowedAttackers = new Set(attack.attackers);
  const used = new Set();
  const result = {};
  if (raw == null) raw = {};
  if (typeof raw !== 'object' || Array.isArray(raw)) return { error: 'Blocages invalides.' };
  for (const [key, ids] of Object.entries(raw)) {
    const attUid = Number(key);
    if (!Number.isSafeInteger(attUid) || !allowedAttackers.has(attUid)) return { error: 'Attaquant inconnu.' };
    const attacker = atkSide.units.find((u) => u.uid === attUid);
    if (!attacker) return { error: 'Attaquant introuvable.' };
    if (!Array.isArray(ids)) return { error: 'Blocages invalides.' };
    const valid = [];
    for (const rawUid of ids) {
      const uid = Number(rawUid);
      if (!Number.isSafeInteger(uid) || used.has(uid)) return { error: 'Bloqueur invalide ou déjà utilisé.' };
      const blocker = defSide.units.find((u) => u.uid === uid);
      if (!blocker || blocker.exhaust || !engine.canBlock(blocker, attacker)) {
        return { error: 'Ce bloqueur ne peut pas intercepter cet attaquant.' };
      }
      valid.push(uid);
      used.add(uid);
    }
    if (valid.length) result[attUid] = valid;
  }
  return { blocks: result };
}

// Applique une action d'un joueur (seat = 'p' ou 'a').
export function applyAction(engine, state, seat, action) {
  const game = state.game;
  if (!game || !action || typeof action !== 'object') return { ok: false, error: 'Action invalide.' };
  if (game.phase === 'finished') return { ok: false, error: 'La partie est terminée.' };
  if (seat !== 'p' && seat !== 'a') return { ok: false, error: 'Joueur inconnu.' };
  syncEngine(engine, state);

  switch (action.type) {
    case 'mulligan': {
      if (seat !== 'p') return { ok: false, error: 'Le changement de main n’est disponible que pour le premier joueur.' };
      if (state.flow.turnSeat !== 'p' || game.turn !== 1 || game.phase !== 'main1') return { ok: false, error: 'Changement de main indisponible.' };
      if (game.p.units.length || game.p.mods.length || game.p.gold !== 1) return { ok: false, error: 'Changement de main indisponible.' };
      engine.mulligan();
      if (engine.endCheck()) state.game = engine.game;
      return { ok: true };
    }

    case 'playCard': {
      const handIndex = Number(action.handIndex);
      const side = engine.side(seat);
      if (!Number.isInteger(handIndex) || handIndex < 0 || handIndex >= side.hand.length) return { ok: false, error: 'Carte inconnue.' };
      const card = engine.C[side.hand[handIndex]];
      if (!card) return { ok: false, error: 'Carte inconnue.' };
      if (game.phase === 'reaction') {
        const reaction = game.reaction;
        if (!reaction) return { ok: false, error: 'Aucune réaction en cours.' };
        if (reaction.priority !== seat) return { ok: false, error: 'Ce n’est pas votre priorité de réaction.' };
        if (card.kind !== 'tech' || !engine.isInstant(card)) return { ok: false, error: 'Seules les technologies de réaction sont jouables.' };
        let target = mapTarget(seat, action.target);
        if (card.effect === 'counter') {
          const top = engine.stackTopEnemy(seat);
          if (!top) return { ok: false, error: 'Aucune technologie ennemie à contrer.' };
          target = { stackId: top.sid };
        } else if (card.effect === 'shield') {
          target = null;
        } else if (cardNeedsTarget(card)) {
          if (!target) return { ok: false, error: 'Cible requise.' };
        } else {
          target = null;
        }
        if (!engine.legalTech(seat, card, target)) return { ok: false, error: 'Action de réaction impossible.' };
        if (!engine.playTech(seat, handIndex, target)) return { ok: false, error: 'Action impossible.' };
        reaction.passed = [];
        reaction.priority = otherSeat(seat);
        if (engine.endCheck()) state.game = engine.game;
        return { ok: true };
      }
      if (!['main1', 'main2'].includes(game.phase)) return { ok: false, error: 'Ce n’est pas le moment de jouer une carte.' };
      if (state.flow.turnSeat !== seat) return { ok: false, error: 'Ce n’est pas votre tour.' };
      if (card.kind === 'tech') {
        let target = mapTarget(seat, action.target);
        if (card.effect === 'counter' || card.effect === 'shield') return { ok: false, error: 'Cette technologie se joue en réaction.' };
        if (cardNeedsTarget(card) && !target) return { ok: false, error: 'Cible requise.' };
        if (!engine.legalTech(seat, card, target)) return { ok: false, error: 'Cible ou conditions invalides.' };
        const phaseBefore = game.phase;
        if (!engine.playTech(seat, handIndex, target)) return { ok: false, error: 'Action impossible.' };
        openReaction(engine, state, {
          kind: 'main',
          after: 'main',
          phaseBefore,
          priority: otherSeat(seat),
          passed: [],
        });
        return { ok: true };
      }
      if (card.kind === 'unit' || card.kind === 'module') {
        if (!engine.useCard(seat, handIndex, null)) return { ok: false, error: 'Action impossible.' };
        if (engine.endCheck()) state.game = engine.game;
        return { ok: true };
      }
      return { ok: false, error: 'Type de carte non jouable.' };
    }

    case 'passReaction': {
      if (game.phase !== 'reaction' || !game.reaction) return { ok: false, error: 'Aucune réaction en cours.' };
      const re = game.reaction;
      if (re.priority !== seat) return { ok: false, error: 'Ce n’est pas votre priorité de réaction.' };
      if (!Array.isArray(re.passed)) re.passed = [];
      if (!re.passed.includes(seat)) re.passed.push(seat);
      const bothPassed = re.passed.includes('p') && re.passed.includes('a');
      if (bothPassed) {
        resolveReaction(engine, state);
      } else {
        re.priority = otherSeat(seat);
      }
      return { ok: true };
    }

    case 'declareAttack': {
      if (state.flow.turnSeat !== seat) return { ok: false, error: 'Ce n’est pas votre tour.' };
      if (game.phase !== 'main1') return { ok: false, error: 'L’attaque doit être déclarée en phase principale I.' };
      const raw = Array.isArray(action.attackers) ? action.attackers : [];
      if (!raw.length) return { ok: false, error: 'Sélectionnez au moins un attaquant.' };
      const side = engine.side(seat);
      const attackers = [];
      for (const rawUid of raw) {
        const uid = Number(rawUid);
        if (!Number.isSafeInteger(uid) || attackers.includes(uid)) return { ok: false, error: 'Attaquant invalide.' };
        const unit = side.units.find((u) => u.uid === uid);
        if (!unit) return { ok: false, error: 'Unité introuvable.' };
        if (!engine.canAttack(unit, side)) return { ok: false, error: 'Cette unité ne peut pas attaquer.' };
        attackers.push(uid);
      }
      state.flow.attack = { attackerSeat: seat, attackers: [...attackers], blocks: {} };
      game.pendingAttack = [...attackers];
      game.emptyAttackConfirmed = false;
      game.phase = 'block';
      engine.log('Déclaration d’attaque avec ' + attackers.length + ' unité(s).', seat);
      return { ok: true };
    }

    case 'submitBlocks': {
      if (game.phase !== 'block' || !state.flow.attack) return { ok: false, error: 'Aucune attaque à bloquer.' };
      const v = validateBlocks(engine, state, seat, action.blocks);
      if (v.error) return { ok: false, error: v.error };
      const attack = state.flow.attack;
      attack.blocks = v.blocks;
      game.pendingAttack = [...attack.attackers];
      openReaction(engine, state, {
        kind: 'attack',
        after: attack.attackerSeat === 'p' ? 'player_attack' : 'ai_combat',
        attackerSeat: attack.attackerSeat,
        attackers: [...attack.attackers],
        blocks: JSON.parse(JSON.stringify(v.blocks)),
        priority: attack.attackerSeat,
        passed: [],
      });
      engine.log('Blocages validés.', seat);
      return { ok: true };
    }

    case 'passCombat': {
      if (state.flow.turnSeat !== seat) return { ok: false, error: 'Ce n’est pas votre tour.' };
      if (game.phase !== 'main1') return { ok: false, error: 'Action indisponible.' };
      game.phase = 'main2';
      engine.log('Passage en phase principale II sans attaque.', seat);
      return { ok: true };
    }

    case 'endTurn': {
      if (state.flow.turnSeat !== seat) return { ok: false, error: 'Ce n’est pas votre tour.' };
      if (!['main1', 'main2'].includes(game.phase)) return { ok: false, error: 'Impossible de terminer le tour maintenant.' };
      engine.cleanTurn();
      game.turn++;
      const next = otherSeat(seat);
      engine.startTurn(next);
      state.flow.turnSeat = next;
      state.flow.attack = null;
      game.pendingAttack = [];
      game.reaction = null;
      if (game.phase !== 'finished') game.phase = 'main1';
      engine.log('Fin du tour. Au tour de l’adversaire.', seat);
      return { ok: true };
    }

    default:
      return { ok: false, error: 'Action inconnue.' };
  }
}

function cardView(card) {
  return {
    id: card.id,
    name: card.name,
    cost: card.cost,
    kind: card.kind,
    effect: card.effect || '',
    instant: !!card.instant,
    text: card.text || '',
    ability: card.ability || '',
    atk: card.atk ?? null,
    hp: card.hp ?? null,
    branch: card.branch || '',
    faction: card.f || 'neutral',
  };
}

function unitView(engine, unit, owner) {
  const card = engine.C[unit.id] || {};
  return {
    uid: unit.uid,
    id: unit.id,
    name: card.name || unit.id,
    cost: card.cost ?? 0,
    atk: engine.atk(unit, owner),
    hpMax: unit.hp,
    hp: Math.max(0, unit.hp - unit.dmg),
    dmg: unit.dmg,
    exhaust: unit.exhaust,
    canAttack: engine.canAttack(unit, owner),
    ability: card.ability || '',
    text: card.text || '',
    kind: card.kind || 'unit',
  };
}

function sideView(engine, side, seat) {
  const units = side.units.map((u) => unitView(engine, u, side));
  return {
    hp: side.hp,
    gold: side.gold,
    goldMax: side.goldMax,
    turns: side.turns,
    shield: side.shield || 0,
    mods: side.mods.map((id) => ({ id, name: engine.C[id]?.name || id })),
    units,
    deckCount: side.deck.length,
    handCount: side.hand.length,
  };
}

function translateLog(log, seat, viewerPseudo, opponentPseudo) {
  return (log || []).slice(0, 35).map((entry) => {
    let who = entry.who === 'sys' ? 'sys' : entry.who === seat ? 'you' : 'opp';
    let text = String(entry.t || '');
    text = text.replace(/Le Robot/g, opponentPseudo).replace(/Vous/g, viewerPseudo);
    return { who, text };
  });
}

export function buildGameView(engine, state, seat, publicPlayers) {
  const game = state.game;
  const flow = state.flow;
  const idx = seatIndex(seat);
  const oppSeat = otherSeat(seat);
  const oppPseudo = publicPlayers.find((p) => p.seat === seatIndex(oppSeat))?.pseudo || 'Adversaire';
  const youPseudo = publicPlayers.find((p) => p.seat === idx)?.pseudo || 'Vous';
  const attack = flow.attack;
  const reaction = game.reaction;
  const winner = game.phase === 'finished'
    ? (game.winner === 'draw' ? 'draw' : game.winner === seat ? 'you' : 'opp')
    : null;
  return {
    turn: game.turn,
    phase: game.phase,
    activeSeat: seatIndex(flow.turnSeat),
    yourTurn: flow.turnSeat === seat,
    yourSeat: idx,
    you: {
      ...sideView(engine, game[seat], seat),
      hand: game[seat].hand.map((id) => cardView(engine.C[id])),
      faction: game[seat].fid,
    },
    opp: {
      ...sideView(engine, game[oppSeat], oppSeat),
      faction: game[oppSeat].fid,
    },
    opponentHandCount: game[oppSeat].hand.length,
    opponentDeckCount: game[oppSeat].deck.length,
    stack: (game.stack || []).map((e) => ({
      sid: e.sid,
      ownerSeat: seatIndex(e.owner),
      owner: e.owner === seat ? 'you' : 'opp',
      id: e.id,
      name: engine.C[e.id]?.name || e.id,
      effect: engine.C[e.id]?.effect || '',
      countered: !!e.countered,
    })),
    reaction: reaction ? {
      kind: reaction.kind,
      prioritySeat: seatIndex(reaction.priority),
      isPriority: reaction.priority === seat,
      passed: (reaction.passed || []).map(seatIndex),
    } : null,
    attack: attack ? {
      attackerSeat: seatIndex(attack.attackerSeat),
      defenderSeat: seatIndex(otherSeat(attack.attackerSeat)),
      attackers: [...attack.attackers],
      blocks: JSON.parse(JSON.stringify(attack.blocks || {})),
    } : null,
    blocking: game.phase === 'block' && attack ? {
      attackerSeat: seatIndex(attack.attackerSeat),
      defenderSeat: seatIndex(otherSeat(attack.attackerSeat)),
      attackers: [...attack.attackers],
    } : null,
    canAct: ['main1', 'main2'].includes(game.phase) && flow.turnSeat === seat,
    canAttack: flow.turnSeat === seat && game.phase === 'main1',
    canPassCombat: flow.turnSeat === seat && game.phase === 'main1',
    canEndTurn: flow.turnSeat === seat && ['main1', 'main2'].includes(game.phase),
    canSubmitBlocks: game.phase === 'block' && attack && otherSeat(attack.attackerSeat) === seat,
    canMulligan: seat === 'p' && flow.turnSeat === 'p' && game.turn === 1 && game.phase === 'main1'
      && !game.p.units.length && !game.p.mods.length && game.p.gold === 1 && !(game.mulligans > 0),
    winner,
    log: translateLog(game.log, seat, youPseudo, oppPseudo),
  };
}

export function buildRoomView(engine, state, seat, room) {
  const seatIdx = seatIndex(seat);
  const players = [];
  for (const idx of [0, 1]) {
    const p = room.players?.[String(idx)];
    if (!p) continue;
    players.push({
      seat: idx,
      pseudo: p.pseudo,
      faction: p.faction,
      ready: !!p.ready,
      connected: !!p.connected,
      disconnectedAt: p.disconnectedAt || null,
      rematch: !!p.rematch,
    });
  }
  const your = room.players?.[String(seatIdx)];
  const base = {
    type: 'state',
    code: room.code,
    status: room.stage,
    yourSeat: seatIdx,
    hostSeat: room.hostSeat,
    players,
    you: your ? { seat: seatIdx, pseudo: your.pseudo, faction: your.faction } : null,
    canStart: seatIdx === room.hostSeat && room.stage === 'lobby'
      && !!room.players?.['0'] && !!room.players?.['1']
      && !!room.players['0'].ready && !!room.players['1'].ready,
    rematch: room.stage === 'finished' && your ? {
      you: !!your.rematch,
      opp: !!room.players?.[String(1 - seatIdx)]?.rematch,
      winnerSeat: room.winnerSeat ?? null,
      winner: room.winnerSeat == null ? null : room.winnerSeat === seatIdx ? 'you' : 'opp',
    } : null,
    game: null,
  };
  if (room.stage !== 'lobby' && room.match) {
    const matchState = room.match;
    base.game = buildGameView(engine, matchState, seat, players);
    if (base.game.winner === 'draw') base.rematch = base.rematch ? { ...base.rematch, winner: 'draw' } : null;
    base.game.rematchRequested = !!(your && your.rematch);
    base.game.opponentRematchRequested = !!room.players?.[String(1 - seatIdx)]?.rematch;
  }
  return base;
}
