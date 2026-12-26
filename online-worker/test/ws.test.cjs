// Test d'intégration HTTP + WebSocket contre `wrangler dev` local.
const assert = require('node:assert/strict');
const BASE = process.env.ONLINE_BASE || 'http://127.0.0.1:8787';

async function post(path, body) {
  const res = await fetch(BASE + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json', Origin: 'http://127.0.0.1:8006' },
    body: JSON.stringify(body || {}),
  });
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = text; }
  return { status: res.status, data };
}

class Client {
  constructor(code, token) {
    this.code = code;
    this.token = token;
    this.messages = [];
    this.state = null;
    this.errors = [];
    this.waiters = [];
  }
  connect() {
    return new Promise((resolve, reject) => {
      const url = BASE.replace(/^http/, 'ws') + `/api/ws?code=${encodeURIComponent(this.code)}&token=${encodeURIComponent(this.token)}`;
      this.ws = new WebSocket(url);
      const timer = setTimeout(() => reject(new Error('Timeout connexion WS')), 8000);
      this.ws.addEventListener('open', () => {});
      this.ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(String(ev.data));
        this.messages.push(msg);
        if (msg.type === 'state') {
          this.state = msg;
          clearTimeout(timer);
          resolve(this);
        } else if (msg.type === 'error') {
          this.errors.push(msg.message);
        }
        for (const w of [...this.waiters]) {
          if (w.pred(msg)) {
            this.waiters = this.waiters.filter((x) => x !== w);
            clearTimeout(w.timer);
            w.resolve(msg);
          }
        }
      });
      this.ws.addEventListener('error', () => { clearTimeout(timer); reject(new Error('Erreur WS')); });
    });
  }
  waitFor(pred, timeoutMs = 5000) {
    if (this.state && pred(this.state)) return Promise.resolve(this.state);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Timeout attente message')), timeoutMs);
      this.waiters.push({ pred, resolve, timer });
    });
  }
  send(obj) { this.ws.send(JSON.stringify(obj)); }
  close() { try { this.ws.close(); } catch {} }
}

(async () => {
  const health = await fetch(BASE + '/api/health').then((r) => r.json());
  assert.equal(health.ok, true);

  // Création + validation du code
  const created = await post('/api/rooms', { faction: 'helios' });
  assert.equal(created.status, 200, JSON.stringify(created));
  const { code, token: hostToken, pseudo: hostPseudo } = created.data;
  assert.match(code, /^[A-Z0-9]{6}$/);
  assert.ok(hostToken && hostToken.length > 20);
  assert.ok(hostPseudo);

  const host = await new Client(code, hostToken).connect();
  assert.equal(host.state.view.code, code);
  assert.equal(host.state.view.status, 'lobby');
  assert.equal(host.state.view.yourSeat, 0);

  const joined = await post(`/api/rooms/${code}/join`, { faction: 'nyx' });
  assert.equal(joined.status, 200, JSON.stringify(joined));
  const guest = await new Client(code, joined.data.token).connect();
  await host.waitFor((m) => m.type === 'state' && m.view.players.length === 2);
  assert.equal(guest.state.view.yourSeat, 1);

  // Un troisième joueur est refusé
  const full = await post(`/api/rooms/${code}/join`, { faction: 'nexus' });
  assert.equal(full.status, 409);
  const bad = await post('/api/rooms/ZZZZZZ/join', { faction: 'nyx' });
  assert.equal(bad.status, 404);
  const tw = new WebSocket(BASE.replace(/^http/, 'ws') + `/api/ws?code=${code}&token=mauvais`);
  await new Promise((resolve) => { tw.addEventListener('close', resolve); tw.addEventListener('error', resolve); });
  assert.equal(tw.readyState, WebSocket.CLOSED);

  // Factions + prêt + lancement par l'hôte
  guest.send({ type: 'setFaction', faction: 'nexus' });
  await host.waitFor((m) => m.type === 'state' && m.view.players.find((p) => p.seat === 1)?.faction === 'nexus');
  guest.send({ type: 'ready', ready: true });
  host.send({ type: 'ready', ready: true });
  await host.waitFor((m) => m.type === 'state' && m.view.canStart === true);
  guest.send({ type: 'start' });
  await guest.waitFor((m) => m.type === 'error' && /hôte/i.test(m.message));
  host.send({ type: 'start' });
  const startedHost = await host.waitFor((m) => m.type === 'state' && m.view.status === 'playing' && m.view.game);
  await guest.waitFor((m) => m.type === 'state' && m.view.status === 'playing' && m.view.game);
  assert.equal(startedHost.view.game.yourSeat, 0);
  assert.equal(startedHost.view.game.phase, 'main1');
  assert.equal(startedHost.view.game.you.hand.length, 7);
  assert.equal(guest.state.view.game.you.hand.length, 8);
  assert.equal(startedHost.view.game.opp.faction, 'nexus');
  assert.equal(guest.state.view.game.opp.faction, 'helios');

  // Aucune fuite : pas de main adverse, pas de seed, pas de token dans la vue
  const rawHost = JSON.stringify(startedHost.view);
  assert.ok(!('hand' in startedHost.view.game.opp), 'main adverse absente de la vue');
  assert.ok(!rawHost.includes('token'), 'token absent');
  assert.ok(!rawHost.includes('seed'), 'graine absente');
  assert.ok(!rawHost.includes('rng'), 'rng absent');
  const guestHandIds = guest.state.view.game.you.hand.map((c) => c.id);
  assert.ok(!JSON.stringify(startedHost.view.game.opp).includes('"hand"'));
  assert.ok(!('hand' in startedHost.view.game.opp));

  // Action hors tour refusée
  guest.send({ type: 'action', action: { type: 'endTurn' } });
  await guest.waitFor((m) => m.type === 'error' && /tour/i.test(m.message));

  // L'hôte termine son tour
  host.send({ type: 'action', action: { type: 'endTurn' } });
  const turn2 = await guest.waitFor((m) => m.type === 'state' && m.view.game && m.view.game.turn === 2);
  assert.equal(turn2.view.game.phase, 'main1');
  assert.equal(turn2.view.game.yourTurn, true);
  assert.equal(turn2.view.game.you.gold, 2);
  assert.equal(turn2.view.game.you.hand.length, 9);

  // L'invité termine son tour
  guest.send({ type: 'action', action: { type: 'endTurn' } });
  await host.waitFor((m) => m.type === 'state' && m.view.game && m.view.game.turn === 3);
  assert.equal(host.state.view.game.yourTurn, true);
  assert.equal(host.state.view.game.you.turns, 2);

  // Reconnexion de l'hôte (même jeton) : présence et état restaurés
  host.close();
  await guest.waitFor((m) => m.type === 'state' && m.view.players.find((p) => p.seat === 0)?.connected === false);
  const host2 = await new Client(code, hostToken).connect();
  await guest.waitFor((m) => m.type === 'state' && m.view.players.find((p) => p.seat === 0)?.connected === true);
  assert.equal(host2.state.view.game.turn, 3);
  assert.equal(host2.state.view.game.you.hand.length, host2.state.view.game.you.hand.length);

  // Abandon : l'invité quitte, l'hôte gagne
  guest.send({ type: 'leave' });
  const ended = await host2.waitFor((m) => m.type === 'state' && m.view.status === 'finished');
  assert.equal(ended.view.game.winner, 'you');

  host2.close();
  console.log('WS integration OK:', code, 'tours:', 3, 'pseudo hôte:', hostPseudo);
  process.exit(0);
})().catch((e) => { console.error('ECHEC WS:', e); process.exit(1); });


