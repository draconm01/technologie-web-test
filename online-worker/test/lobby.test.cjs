// Test d'intégration Lobby + Room : partie rapide, défi ouvert (en ligne et hors ligne), file d'attente.
const assert = require('node:assert/strict');
const BASE = process.env.ONLINE_BASE || 'http://127.0.0.1:8787';

function Token(len = 24) { const b = []; for (let i = 0; i < len; i++) b.push(Math.floor(Math.random() * 256)); return Buffer.from(b).toString('base64url'); }

class LobbyClient {
  constructor(token) { this.token = token; this.messages = []; this.errors = []; this.waiters = []; this.lobby = null; this.queue = null; }
  connect() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(BASE.replace(/^http/, 'ws') + '/api/lobby/ws?token=' + encodeURIComponent(this.token));
      this.ws = ws;
      const timer = setTimeout(() => reject(new Error('timeout lobby connect')), 8000);
      ws.addEventListener('open', () => {});
      ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(String(ev.data));
        this.messages.push(msg);
        if (msg.type === 'lobbyState') this.lobby = msg;
        if (msg.type === 'queueState') this.queue = msg;
        if (msg.type === 'error') this.errors.push(msg.message);
        clearTimeout(timer);
        resolve(this);
        for (const w of [...this.waiters]) { if (w.pred(msg)) { this.waiters = this.waiters.filter((x) => x !== w); clearTimeout(w.timer); w.resolve(msg); } }
      });
      ws.addEventListener('error', () => { clearTimeout(timer); reject(new Error('lobby ws error')); });
    });
  }
  send(obj) { this.ws.send(JSON.stringify(obj)); }
  waitFor(pred, timeoutMs = 8000, fromIndex = this.messages.length) {
    for (let i = fromIndex; i < this.messages.length; i++) if (pred(this.messages[i])) return Promise.resolve(this.messages[i]);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('timeout waiting lobby message')), timeoutMs);
      this.waiters.push({ pred, resolve, timer });
    });
  }
  waitStateVersion(counter, timeoutMs) { return this.waitFor((m) => m.type === 'lobbyState' && this.messages.filter((x) => x.type === 'lobbyState').length >= counter, timeoutMs); }
  close() { try { this.ws.close(); } catch {} }
}

class RoomClient {
  constructor(code, token) { this.messages = []; this.state = null; this.errors = []; this.waiters = []; this.code = code; this.token = token; }
  connect() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(BASE.replace(/^http/, 'ws') + `/api/ws?code=${encodeURIComponent(this.code)}&token=${encodeURIComponent(this.token)}`);
      this.ws = ws;
      const timer = setTimeout(() => reject(new Error('timeout room connect')), 8000);
      ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(String(ev.data));
        this.messages.push(msg);
        if (msg.type === 'state') this.state = msg.view;
        if (msg.type === 'error') this.errors.push(msg.message);
        if (msg.type === 'state' || msg.type === 'error') { clearTimeout(timer); resolve(this); }
        for (const w of [...this.waiters]) { if (w.pred(msg)) { this.waiters = this.waiters.filter((x) => x !== w); clearTimeout(w.timer); w.resolve(msg); } }
      });
      ws.addEventListener('error', () => { clearTimeout(timer); reject(new Error('room ws error')); });
    });
  }
  send(obj) { this.ws.send(JSON.stringify(obj)); }
  waitFor(pred, timeoutMs = 8000, fromIndex = this.messages.length) {
    for (let i = fromIndex; i < this.messages.length; i++) if (pred(this.messages[i])) return Promise.resolve(this.messages[i]);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('timeout waiting room message')), timeoutMs);
      this.waiters.push({ pred, resolve, timer });
    });
  }
  close() { try { this.ws.close(); } catch {} }
}

async function connectMatched(matchMsg, name) {
  const r = matchMsg.room;
  const c = await new RoomClient(r.code, r.token).connect();
  assert.equal(c.state.status, 'playing', name + ' doit entrer directement en partie');
  assert.equal(c.state.yourSeat, r.seat);
  assert.ok(c.state.game);
  return { c, room: r };
}

(async () => {
  const health = await fetch(BASE + '/api/health').then((r) => r.json());
  assert.equal(health.ok, true);

  console.log('STEP 1');
  // 1) File d'attente rapide : A attend, B rejoint -> match immédiat.
  const A = await new LobbyClient(Token()).connect();
  const B = await new LobbyClient(Token()).connect();
  assert.ok(A.lobby.pseudo && B.lobby.pseudo && A.lobby.pseudo !== B.lobby.pseudo, 'pseudos Lobby générés côté serveur');
  A.send({ type: 'queueJoin', faction: 'helios' });
  const qa = await A.waitFor((m) => m.type === 'queueState' && m.queued === true);
  assert.ok(qa.fallbackAt - qa.since === 30000 || qa.fallbackAt - qa.since >= 1000, 'fallbackAt fourni par le serveur');
  const aMark = A.messages.length, bMark = B.messages.length;
  B.send({ type: 'queueJoin', faction: 'nyx' });
  const [mA, mB] = await Promise.all([A.waitFor((m) => m.type === 'matched', 8000, aMark), B.waitFor((m) => m.type === 'matched', 8000, bMark)]);
  assert.equal(mA.room.seat, 0); assert.equal(mB.room.seat, 1);
  assert.equal(mA.room.code, mB.room.code);
  assert.notEqual(mA.room.token, mB.room.token);
  const { c: rA } = await connectMatched(mA, 'A');
  const { c: rB } = await connectMatched(mB, 'B');
  assert.equal(rA.state.game.you.hand.length, 7);
  assert.equal(rB.state.game.you.hand.length, 8);
  assert.equal(rA.state.you.pseudo, A.lobby.pseudo);
  assert.equal(rB.state.you.pseudo, B.lobby.pseudo);
  assert.ok(!('hand' in rA.state.game.opp));

  console.log('STEP 2');
  // 2) Annulation de file : C entre puis annule, D ne doit pas être apparié.
  const C = await new LobbyClient(Token()).connect();
  const D = await new LobbyClient(Token()).connect();
  C.send({ type: 'queueJoin', faction: 'synode' });
  await C.waitFor((m) => m.type === 'queueState' && m.queued === true);
  C.send({ type: 'queueLeave' });
  await C.waitFor((m) => m.type === 'queueState' && m.queued === false);
  D.send({ type: 'queueJoin', faction: 'spectre' });
  const dq = await D.waitFor((m) => m.type === 'queueState' && m.queued === true);
  assert.ok(dq && !D.messages.some((m) => m.type === 'matched'), 'D reste en attente après annulation de C');
  D.send({ type: 'queueLeave' });

  console.log('STEP 3');
  // 3) Défi ouvert : E crée, F le relève (tous deux en ligne).
  const E = await new LobbyClient(Token()).connect();
  const F = await new LobbyClient(Token()).connect();
  const eMark = E.messages.length, fMark = F.messages.length;
  E.send({ type: 'challengeCreate', faction: 'biosyn' });
  const created = await E.waitFor((m) => m.type === 'challengeCreated', 8000, eMark);
  assert.match(created.id, /^[A-Z0-9]{10}$/);
  const fState = await F.waitFor((m) => m.type === 'lobbyState' && m.challenges.some((c) => c.id === created.id), 8000, fMark);
  const listItem = fState.challenges.find((c) => c.id === created.id);
  assert.equal(listItem.faction, 'biosyn'); assert.equal(listItem.mine, false);
  assert.ok(listItem.expiresAt - listItem.createdAt === 7 * 24 * 3600 * 1000, 'expiration 7 jours');
  const eOwnState = await E.waitFor((m) => m.type === 'lobbyState' && m.challenges.some((c) => c.id === created.id && c.mine === true), 8000, eMark);
  assert.ok(eOwnState.challenges.some((c) => c.id === created.id && c.mine === true));
  // Le créateur ne peut pas relever son propre défi.
  E.send({ type: 'challengeAccept', id: created.id, faction: 'nexus' });
  const ownErr = await E.waitFor((m) => m.type === 'error', 8000, eMark);
  assert.match(ownErr.message, /propre défi/i);
  const fMark2 = F.messages.length, eMark2 = E.messages.length;
  F.send({ type: 'challengeAccept', id: created.id, faction: 'nexus' });
  const [mF, mE] = await Promise.all([F.waitFor((m) => m.type === 'matched', 8000, fMark2), E.waitFor((m) => m.type === 'matched', 8000, eMark2)]);
  const { c: rE } = await connectMatched(mE, 'E');
  const { c: rF } = await connectMatched(mF, 'F');
  assert.equal(rE.state.game.you.faction, 'biosyn');
  assert.equal(rF.state.game.you.faction, 'nexus');
  const eState3 = await E.waitFor((m) => m.type === 'lobbyState' && !m.challenges.some((c) => c.id === created.id), 8000, eMark2);
  assert.ok(!eState3.challenges.some((c) => c.id === created.id), 'défi retiré de la liste après acceptation');

  console.log('STEP 4');
  // 4) Défi ouvert avec hôte hors ligne : G crée et ferme, H relève, G revient et récupère la partie.
  const Gtok = Token();
  const G = await new LobbyClient(Gtok).connect();
  const H = await new LobbyClient(Token()).connect();
  const gMark = G.messages.length, hMark = H.messages.length;
  G.send({ type: 'challengeCreate', faction: 'nyx' });
  const gCreated = await G.waitFor((m) => m.type === 'challengeCreated', 8000, gMark);
  G.close();
  await new Promise((r) => setTimeout(r, 250));
  H.send({ type: 'challengeAccept', id: gCreated.id, faction: 'helios' });
  const mH = await H.waitFor((m) => m.type === 'matched', 8000, hMark);
  const { c: rH } = await connectMatched(mH, 'H');
  const G2 = await new LobbyClient(Gtok).connect();
  const mG = await G2.waitFor((m) => m.type === 'matched', 8000, 0);
  assert.equal(mG.room.seat, 0);
  const { c: rG } = await connectMatched(mG, 'G');
  assert.equal(rG.state.game.you.faction, 'nyx');
  const g2Mark = G2.messages.length;
  G2.send({ type: 'pendingClear', code: mG.room.code });
  await new Promise((r) => setTimeout(r, 150));
  G2.send({ type: 'queueJoin', faction: 'helios' });
  G2.send({ type: 'queueLeave' });

  console.log('STEP 5');
  // 5) Partie rapide : jouer un tour pour vérifier l'état autoritaire.
  rA.send({ type: 'action', action: { type: 'endTurn' } });
  await rB.waitFor((m) => m.type === 'state' && m.view.game.turn === 2 && m.view.game.yourTurn === true);
  assert.equal(rB.state.game.you.gold, 2);

  for (const c of [A, B, C, D, E, F, G2, H]) c.close();
  for (const c of [rA, rB, rE, rF, rG, rH]) c.close();
  console.log('LOBBY TEST OK — file rapide, annulation, défi en ligne, défi hors ligne, reprise, tour autoritaire');
  process.exit(0);
})().catch((e) => { console.error('ECHEC LOBBY:', e); process.exit(1); });




