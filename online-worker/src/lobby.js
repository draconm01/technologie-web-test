import { randomRoomCode } from './room.js';
import { isKnownFaction } from './game.js';

const ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CHALLENGE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_MESSAGE_BYTES = 8192;
const MAX_OPEN_PER_GUEST = 3;
const PSEUDO_ADJECTIVES = ['Solaire', 'Polaire', 'Rapide', 'Nocturne', 'Stellaire', 'Furtif', 'Rouge', 'Bleu', 'Céleste', 'Farouche'];
const PSEUDO_NAMES = ['Aigle', 'Loup', 'Renard', 'Tigre', 'Faucon', 'Ours', 'Corbeau', 'Lynx', 'Orque', 'Phénix'];

function encodeBase64Url(bytes) {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function hashToken(token) {
  const data = new TextEncoder().encode(String(token));
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function randomId(len = 10) {
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < len; i++) out += ID_ALPHABET[bytes[i] % ID_ALPHABET.length];
  return out;
}

function randomPseudo(existing = []) {
  for (let attempt = 0; attempt < 16; attempt++) {
    const bytes = new Uint8Array(3);
    crypto.getRandomValues(bytes);
    const pseudo = `${PSEUDO_NAMES[bytes[0] % PSEUDO_NAMES.length]} ${PSEUDO_ADJECTIVES[bytes[1] % PSEUDO_ADJECTIVES.length]} ${100 + (bytes[2] % 900)}`;
    if (!existing.includes(pseudo)) return pseudo;
  }
  return 'Joueur ' + randomId(4);
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

export class Lobby {
  constructor(state, env) {
    this.ctx = state;
    this.env = env;
    this.lobby = { queue: [], challenges: {}, pending: {}, guests: {} };
    this.ready = this.ctx.blockConcurrencyWhile(async () => {
      const raw = await this.ctx.storage.get('lobby');
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          this.lobby = {
            queue: Array.isArray(parsed.queue) ? parsed.queue : [],
            challenges: parsed.challenges && typeof parsed.challenges === 'object' ? parsed.challenges : {},
            pending: parsed.pending && typeof parsed.pending === 'object' ? parsed.pending : {},
            guests: parsed.guests && typeof parsed.guests === 'object' ? parsed.guests : {},
          };
        } catch {}
      }
    });
    if (typeof this.ctx.setWebSocketAutoResponse !== 'function') { /* pas de ping auto requis */ }
  }

  fallbackMs() {
    const n = Number(this.env.QUEUE_FALLBACK_MS);
    return Number.isFinite(n) && n >= 1000 ? Math.min(n, 120000) : 30000;
  }

  pruneExpired() {
    const now = Date.now();
    for (const [id, c] of Object.entries(this.lobby.challenges)) {
      if (!c || c.expiresAt <= now) delete this.lobby.challenges[id];
    }
    // Pending delivery entries expire after 7 jours s'ils n'ont jamais été récupérés.
    for (const [hash, p] of Object.entries(this.lobby.pending)) {
      if (!p || (p.createdAt && now - p.createdAt > CHALLENGE_TTL_MS)) delete this.lobby.pending[hash];
    }
    if (Object.keys(this.lobby.guests).length > 2000) {
      const cutoff = now - CHALLENGE_TTL_MS;
      for (const [hash, g] of Object.entries(this.lobby.guests)) {
        if (!g || (g.lastSeen || 0) < cutoff) delete this.lobby.guests[hash];
      }
    }
  }

  async persist() {
    this.lobby.updatedAt = Date.now();
    await this.ctx.storage.put('lobby', JSON.stringify(this.lobby));
  }

  async scheduleAlarm() {
    const expiries = Object.values(this.lobby.challenges).map((c) => c.expiresAt).filter((v) => Number.isFinite(v));
    try {
      if (expiries.length) await this.ctx.storage.setAlarm(Math.min(...expiries));
      else await this.ctx.storage.deleteAlarm();
    } catch {}
  }

  teamByGuest() {
    const map = new Map();
    for (const ws of this.ctx.getWebSockets()) {
      const att = this.seatOfSocket(ws);
      if (att) map.set(att.guestHash, ws);
    }
    return map;
  }

  socketForGuest(guestHash) {
    for (const ws of this.ctx.getWebSockets()) {
      const att = this.seatOfSocket(ws);
      if (att && att.guestHash === guestHash) return ws;
    }
    return null;
  }

  send(ws, payload) {
    try { ws.send(JSON.stringify(payload)); } catch {}
  }

  sendError(ws, message) {
    this.send(ws, { type: 'error', message: String(message || 'Erreur') });
  }

  seatOfSocket(ws) {
    try {
      const att = ws.deserializeAttachment();
      return att && typeof att.guestHash === 'string' ? att : null;
    } catch { return null; }
  }

  pruneQueueWithoutSockets() {
    const active = this.teamByGuest();
    this.lobby.queue = this.lobby.queue.filter((entry) => entry && active.has(entry.guestHash));
  }

  challengesFor(guestHash) {
    this.pruneExpired();
    return Object.values(this.lobby.challenges)
      .filter((c) => c && c.expiresAt > Date.now())
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 40)
      .map((c) => ({
        id: c.id,
        pseudo: c.hostPseudo,
        faction: c.hostFaction,
        createdAt: c.createdAt,
        expiresAt: c.expiresAt,
        mine: c.hostHash === guestHash,
      }));
  }

  lobbyStateFor(guestHash) {
    this.pruneQueueWithoutSockets();
    return {
      type: 'lobbyState',
      pseudo: this.lobby.guests[guestHash]?.pseudo || null,
      challenges: this.challengesFor(guestHash),
      fallbackMs: this.fallbackMs(),
      queued: this.lobby.queue.some((e) => e.guestHash === guestHash),
    };
  }

  broadcastState() {
    for (const ws of this.ctx.getWebSockets()) {
      const att = this.seatOfSocket(ws);
      if (att) this.send(ws, this.lobbyStateFor(att.guestHash));
    }
  }

  async fetch(request) {
    await this.ready;
    const url = new URL(request.url);
    if (url.pathname === '/ws') return this.handleWebSocket(request);
    if (url.pathname === '/health') return jsonResponse({ ok: true, lobby: true });
    return jsonResponse({ error: 'Route inconnue' }, 404);
  }

  getOrCreateGuest(guestHash) {
    let guest = this.lobby.guests[guestHash];
    if (!guest) {
      guest = { pseudo: randomPseudo(), createdAt: Date.now(), lastSeen: Date.now(), connId: null };
      this.lobby.guests[guestHash] = guest;
    } else {
      guest.pseudo = guest.pseudo || randomPseudo();
      guest.lastSeen = Date.now();
    }
    return guest;
  }

  async handleWebSocket(request) {
    if (request.headers.get('Upgrade') !== 'websocket') return jsonResponse({ error: 'Upgrade WebSocket requis.' }, 426);
    const url = new URL(request.url);
    const token = url.searchParams.get('token') || '';
    if (token.length < 16 || token.length > 256) return jsonResponse({ error: 'Jeton invité invalide.' }, 401);
    const guestHash = await hashToken(token);
    const guest = this.getOrCreateGuest(guestHash);
    const connId = randomId(12);

    const previous = this.socketForGuest(guestHash);
    if (previous) {
      try { previous.close(4000, 'Session remplacée'); } catch {}
    }
    guest.connId = connId;
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.ctx.acceptWebSocket(server, [guestHash]);
    server.serializeAttachment({ guestHash, connId });
    await this.persist();
    this.send(server, this.lobbyStateFor(guestHash));
    const pending = this.lobby.pending[guestHash];
    if (pending) this.send(server, { type: 'matched', room: pending, challenge: true });
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, message) {
    await this.ready;
    const att = this.seatOfSocket(ws);
    if (!att) return;
    const size = typeof message === 'string' ? new TextEncoder().encode(message).length : message?.byteLength || 0;
    if (size > MAX_MESSAGE_BYTES) return this.sendError(ws, 'Message trop volumineux.');
    let msg;
    try { msg = JSON.parse(typeof message === 'string' ? message : new TextDecoder().decode(message)); }
    catch { return this.sendError(ws, 'Message invalide.'); }
    if (!msg || typeof msg !== 'object') return this.sendError(ws, 'Message invalide.');
    const guestHash = att.guestHash;
    const guest = this.lobby.guests[guestHash];
    if (!guest) return this.sendError(ws, 'Invité inconnu.');
    if (guest.connId && guest.connId !== att.connId) return this.sendError(ws, 'Session remplacée.');
    guest.lastSeen = Date.now();
    const type = String(msg.type || '');
    try {
      if (type === 'queueJoin') return await this.handleQueueJoin(ws, att, guest, msg);
      if (type === 'queueLeave') {
        this.lobby.queue = this.lobby.queue.filter((e) => e.guestHash !== guestHash);
        await this.persist();
        this.send(ws, { type: 'queueState', queued: false });
        return;
      }
      if (type === 'challengeCreate') return await this.handleChallengeCreate(ws, att, guest, msg);
      if (type === 'challengeAccept') return await this.handleChallengeAccept(ws, att, guest, msg);
      if (type === 'pendingClear') {
        const p = this.lobby.pending[guestHash];
        if (p && (!msg.code || p.code === msg.code)) {
          delete this.lobby.pending[guestHash];
          await this.persist();
        }
        return;
      }
      if (type === 'ping') return;
      return this.sendError(ws, 'Message inconnu.');
    } catch (e) {
      this.sendError(ws, 'Erreur du serveur de salon.');
    }
  }

  async handleQueueJoin(ws, att, guest, msg) {
    const faction = isKnownFaction(msg.faction) ? msg.faction : null;
    if (!faction) return this.sendError(ws, 'Faction inconnue.');
    const guestHash = att.guestHash;
    // Retire une entrée précédente du même invité (relance ou autre onglet déjà fermé).
    this.lobby.queue = this.lobby.queue.filter((e) => e.guestHash !== guestHash);
    this.pruneQueueWithoutSockets();
    const partnerIndex = this.lobby.queue.findIndex((e) => e && e.guestHash !== guestHash);
    if (partnerIndex >= 0) {
      const partner = this.lobby.queue[partnerIndex];
      const partnerWs = this.socketForGuest(partner.guestHash);
      if (partnerWs) {
        this.lobby.queue.splice(partnerIndex, 1);
        try {
          const pair = await this.createPair(
            { guestHash: partner.guestHash, pseudo: partner.pseudo, faction: partner.faction },
            { guestHash, pseudo: guest.pseudo, faction },
            'quick'
          );
          await this.persist();
          this.send(partnerWs, { type: 'matched', room: pair.host });
          this.send(ws, { type: 'matched', room: pair.guest });
          this.broadcastState();
          return;
        } catch (e) {
          this.lobby.queue.push(partner);
          this.sendError(ws, 'Impossible de créer la partie rapide.');
          return;
        }
      } else {
        this.lobby.queue.splice(partnerIndex, 1);
      }
    }
    const now = Date.now();
    this.lobby.queue.push({ guestHash, pseudo: guest.pseudo, faction, joinedAt: now });
    await this.persist();
    this.send(ws, {
      type: 'queueState',
      queued: true,
      since: now,
      fallbackAt: now + this.fallbackMs(),
      faction,
    });
  }

  async handleChallengeCreate(ws, att, guest, msg) {
    const faction = isKnownFaction(msg.faction) ? msg.faction : null;
    if (!faction) return this.sendError(ws, 'Faction inconnue.');
    this.pruneExpired();
    const mine = Object.values(this.lobby.challenges).filter((c) => c.hostHash === att.guestHash).length;
    if (mine >= MAX_OPEN_PER_GUEST) return this.sendError(ws, 'Vous avez déjà 3 défis ouverts. Relevez ou attendez leur expiration.');
    const now = Date.now();
    const id = randomId(10);
    this.lobby.challenges[id] = {
      id,
      hostHash: att.guestHash,
      hostPseudo: guest.pseudo,
      hostFaction: faction,
      createdAt: now,
      expiresAt: now + CHALLENGE_TTL_MS,
    };
    await this.persist();
    await this.scheduleAlarm();
    this.send(ws, { type: 'challengeCreated', id });
    this.broadcastState();
  }

  async handleChallengeAccept(ws, att, guest, msg) {
    const id = String(msg.id || '');
    const faction = isKnownFaction(msg.faction) ? msg.faction : null;
    if (!faction) return this.sendError(ws, 'Faction inconnue.');
    this.pruneExpired();
    const challenge = this.lobby.challenges[id];
    if (!challenge) return this.sendError(ws, 'Ce défi n’est plus disponible.');
    if (challenge.hostHash === att.guestHash) return this.sendError(ws, 'Vous ne pouvez pas relever votre propre défi.');
    try {
      const pair = await this.createPair(
        { guestHash: challenge.hostHash, pseudo: challenge.hostPseudo, faction: challenge.hostFaction },
        { guestHash: att.guestHash, pseudo: guest.pseudo, faction },
        'challenge'
      );
      delete this.lobby.challenges[id];
      const hostPending = {
        ...pair.host,
        challengeId: id,
        opponentPseudo: guest.pseudo,
        createdAt: Date.now(),
      };
      this.lobby.pending[challenge.hostHash] = hostPending;
      await this.persist();
      await this.scheduleAlarm();
      const hostWs = this.socketForGuest(challenge.hostHash);
      if (hostWs) this.send(hostWs, { type: 'matched', room: hostPending, challenge: true });
      this.send(ws, { type: 'matched', room: { ...pair.guest, challengeId: id, opponentPseudo: challenge.hostPseudo }, challenge: true });
      this.broadcastState();
    } catch (e) {
      this.sendError(ws, 'Impossible de démarrer le défi.');
    }
  }

  async createPair(host, guest, mode) {
    for (let attempt = 0; attempt < 8; attempt++) {
      const code = randomRoomCode();
      const stub = this.env.ROOMS.get(this.env.ROOMS.idFromName('room:' + code));
      const res = await stub.fetch('https://room/create', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ code, faction: host.faction, pseudo: host.pseudo, mode }),
      });
      if (res.status === 409) continue;
      if (!res.ok) throw new Error('create failed ' + res.status);
      const hostData = await res.json();
      const res2 = await stub.fetch('https://room/join', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ faction: guest.faction, pseudo: guest.pseudo }),
      });
      if (!res2.ok) throw new Error('join failed ' + res2.status);
      const guestData = await res2.json();
      const started = await stub.fetch('https://room/auto-start', { method: 'POST' });
      if (!started.ok) throw new Error('auto-start failed ' + started.status);
      return {
        code,
        host: { code, token: hostData.token, seat: 0, pseudo: hostData.pseudo, faction: hostData.faction },
        guest: { code, token: guestData.token, seat: 1, pseudo: guestData.pseudo, faction: guestData.faction },
      };
    }
    throw new Error('code generation exhausted');
  }

  async webSocketClose(ws) {
    await this.ready;
    const att = this.seatOfSocket(ws);
    if (!att) return;
    const guest = this.lobby.guests[att.guestHash];
    if (guest && guest.connId && guest.connId !== att.connId) return;
    this.lobby.queue = this.lobby.queue.filter((e) => e.guestHash !== att.guestHash);
    if (guest) guest.connId = null;
    await this.persist();
  }

  async webSocketError(ws) {
    try { ws.close(1011, 'Erreur'); } catch {}
  }

  async alarm() {
    await this.ready;
    this.pruneExpired();
    await this.persist();
    await this.scheduleAlarm();
    this.broadcastState();
  }
}
