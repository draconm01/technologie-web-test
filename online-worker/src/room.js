import { createServerEngine } from './engine.generated.js';
import {
  applyAction,
  buildRoomView,
  createMatch,
  isKnownFaction,
  seatChar,
  seatIndex,
} from './game.js';

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const TOKEN_BYTES = 24;
const MAX_MESSAGE_BYTES = 8192;
const CHALLENGE_IDLE_MS = 7 * 24 * 60 * 60 * 1000;
const PSEUDO_ADJECTIVES = ['Solaire', 'Polaire', 'Rapide', 'Nocturne', 'Stellaire', 'Furtif', 'Rouge', 'Bleu', 'Céleste', 'Farouche'];
const PSEUDO_NAMES = ['Aigle', 'Loup', 'Renard', 'Tigre', 'Faucon', 'Ours', 'Corbeau', 'Lynx', 'Orque', 'Phénix'];

function encodeBase64Url(bytes) {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function randomToken() {
  const bytes = new Uint8Array(TOKEN_BYTES);
  crypto.getRandomValues(bytes);
  return encodeBase64Url(bytes);
}

export function randomRoomCode() {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let code = '';
  for (let i = 0; i < 6; i++) code += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  return code;
}

async function hashToken(token) {
  const data = new TextEncoder().encode(String(token));
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function sanitizePseudo(value, fallback) {
  const cleaned = String(value == null ? '' : value).replace(/[<>&"'\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 32);
  return cleaned || fallback;
}

function randomPseudo(existing = []) {
  for (let attempt = 0; attempt < 12; attempt++) {
    const bytes = new Uint8Array(3);
    crypto.getRandomValues(bytes);
    const pseudo = `${PSEUDO_NAMES[bytes[0] % PSEUDO_NAMES.length]} ${PSEUDO_ADJECTIVES[bytes[1] % PSEUDO_ADJECTIVES.length]} ${100 + (bytes[2] % 900)}`;
    if (!existing.includes(pseudo)) return pseudo;
  }
  return 'Joueur ' + Math.floor(Math.random() * 9000 + 1000);
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

export class Room {
  constructor(state, env) {
    this.ctx = state;
    this.env = env;
    this.room = null;
    this.engine = null;
    this.ready = this.ctx.blockConcurrencyWhile(async () => {
      const raw = await this.ctx.storage.get('room');
      if (raw) {
        try { this.room = JSON.parse(raw); } catch { this.room = null; }
      }
    });
  }

  async getEngine() {
    if (!this.engine) {
      this.engine = await createServerEngine();
      this.engine.setSaved({ decks: {}, stats: { win: 0, loss: 0 } });
    }
    return this.engine;
  }

  async persist() {
    if (this.room) {
      this.room.updatedAt = Date.now();
      await this.ctx.storage.put('room', JSON.stringify(this.room));
      if (this.room.mode === 'challenge' && (this.room.stage === 'playing' || this.room.stage === 'lobby')) {
        try { await this.ctx.storage.setAlarm(Date.now() + CHALLENGE_IDLE_MS); } catch {}
      }
    }
  }

  async alarm() {
    await this.ready;
    if (!this.room || this.room.mode !== 'challenge') return;
    if (this.room.stage === 'playing') {
      const idle = Date.now() - (this.room.updatedAt || 0);
      if (idle >= CHALLENGE_IDLE_MS - 2000) {
        const turnSeat = this.room.match?.flow?.turnSeat || 'p';
        const winnerSeat = 1 - seatIndex(turnSeat);
        try {
          await this.finishGame(winnerSeat, 'expiration');
          await this.broadcastState();
        } catch {}
      } else {
        try { await this.ctx.storage.setAlarm(Date.now() + Math.max(1000, CHALLENGE_IDLE_MS - idle)); } catch {}
      }
    } else if (this.room.stage === 'lobby') {
      await this.ctx.storage.delete('room');
      this.room = null;
    }
  }

  async fetch(request) {
    await this.ready;
    const url = new URL(request.url);
    if (url.pathname === '/create' && request.method === 'POST') return this.handleCreate(request);
    if (url.pathname === '/join' && request.method === 'POST') return this.handleJoin(request);
    if (url.pathname === '/auto-start' && request.method === 'POST') return this.handleAutoStart();
    if (url.pathname === '/ws') return this.handleWebSocket(request);
    return jsonResponse({ error: 'Route inconnue' }, 404);
  }

  async handleAutoStart() {
    if (!this.room) return jsonResponse({ error: 'Salon introuvable.' }, 404);
    if (this.room.stage !== 'lobby') return jsonResponse({ error: 'Partie déjà démarrée.' }, 409);
    if (!this.room.players?.['0'] || !this.room.players?.['1']) return jsonResponse({ error: 'Deux joueurs sont nécessaires.' }, 409);
    const res = await this.startMatch();
    if (res && res.error) return jsonResponse({ error: res.error }, 409);
    return jsonResponse({ ok: true, code: this.room.code });
  }

  async handleCreate(request) {
    if (this.room) return jsonResponse({ error: 'Un salon existe déjà avec ce code.' }, 409);
    let body;
    try { body = await request.json(); } catch { return jsonResponse({ error: 'Requête invalide.' }, 400); }
    const faction = isKnownFaction(body.faction) ? body.faction : 'helios';
    const code = String(body.code || '').toUpperCase();
    const token = randomToken();
    const tokenHash = await hashToken(token);
    const generated = randomPseudo();
    const pseudo = sanitizePseudo(body.pseudo, generated);
    const mode = body.mode === 'challenge' ? 'challenge' : 'private';
    this.room = {
      code,
      mode,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      stage: 'lobby',
      hostSeat: 0,
      players: {
        '0': {
          pseudo,
          tokenHash,
          faction,
          ready: false,
          connected: false,
          disconnectedAt: null,
          rematch: false,
          socketId: null,
        },
      },
      match: null,
      winnerSeat: null,
    };
    await this.persist();
    return jsonResponse({ code, token, seat: 0, pseudo, faction });
  }

  async handleJoin(request) {
    if (!this.room) return jsonResponse({ error: 'Salon introuvable.' }, 404);
    if (this.room.stage !== 'lobby') return jsonResponse({ error: 'La partie a déjà commencé.' }, 409);
    if (this.room.players['1']) return jsonResponse({ error: 'Salon complet.' }, 409);
    let body;
    try { body = await request.json(); } catch { body = {}; }
    const faction = isKnownFaction(body.faction) ? body.faction : 'nyx';
    const token = randomToken();
    const tokenHash = await hashToken(token);
    const generated = randomPseudo([this.room.players['0']?.pseudo]);
    const pseudo = sanitizePseudo(body.pseudo, generated);
    this.room.players['1'] = {
      pseudo,
      tokenHash,
      faction,
      ready: false,
      connected: false,
      disconnectedAt: null,
      rematch: false,
      socketId: null,
    };
    await this.persist();
    await this.broadcastState();
    return jsonResponse({ code: this.room.code, token, seat: 1, pseudo, faction });
  }

  async handleWebSocket(request) {
    if (!this.room) return jsonResponse({ error: 'Salon introuvable.' }, 404);
    if (request.headers.get('Upgrade') !== 'websocket') return jsonResponse({ error: 'Upgrade WebSocket requis.' }, 426);
    const url = new URL(request.url);
    const token = url.searchParams.get('token') || '';
    const tokenHash = await hashToken(token);
    let seatIdx = -1;
    for (const idx of [0, 1]) {
      const p = this.room.players[String(idx)];
      if (p && p.tokenHash === tokenHash) { seatIdx = idx; break; }
    }
    if (seatIdx < 0) return jsonResponse({ error: 'Jeton invalide.' }, 401);

    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    const socketId = randomToken().slice(0, 16);
    const previousSockets = this.ctx.getWebSockets();
    this.room.players[String(seatIdx)].connected = true;
    this.room.players[String(seatIdx)].disconnectedAt = null;
    this.room.players[String(seatIdx)].socketId = socketId;
    this.ctx.acceptWebSocket(server, [String(seatIdx)]);
    server.serializeAttachment({ seat: seatIdx, socketId });
    await this.persist();
    // Remplace une éventuelle connexion précédente du même siège.
    for (const old of previousSockets) {
      try {
        const att = old.deserializeAttachment();
        if (att && att.seat === seatIdx && att.socketId !== socketId) old.close(4000, 'Reconnexion');
      } catch {}
    }
    await this.broadcastState();
    return new Response(null, { status: 101, webSocket: client });
  }

  seatOfSocket(ws) {
    try {
      const att = ws.deserializeAttachment();
      return att && Number.isInteger(att.seat) ? att : null;
    } catch { return null; }
  }

  sendToSocket(ws, payload) {
    try { ws.send(JSON.stringify(payload)); } catch {}
  }

  sendError(ws, message) {
    this.sendToSocket(ws, { type: 'error', message: String(message || 'Erreur') });
  }

  async broadcastState() {
    if (!this.room) return;
    let engine = null;
    if (this.room.stage !== 'lobby' && this.room.match) {
      try { engine = await this.getEngine(); } catch { engine = null; }
    }
    for (const ws of this.ctx.getWebSockets()) {
      const att = this.seatOfSocket(ws);
      if (!att) continue;
      try {
        const view = buildRoomView(engine, this.room.match, seatChar(att.seat), this.room);
        ws.send(JSON.stringify({ type: 'state', view }));
      } catch (e) {
        this.sendError(ws, 'État indisponible.');
      }
    }
  }

  async webSocketMessage(ws, message) {
    await this.ready;
    const att = this.seatOfSocket(ws);
    if (!att || !this.room) return;
    const size = typeof message === 'string' ? new TextEncoder().encode(message).length : message?.byteLength || 0;
    if (size > MAX_MESSAGE_BYTES) return this.sendError(ws, 'Message trop volumineux.');
    let msg;
    try { msg = JSON.parse(typeof message === 'string' ? message : new TextDecoder().decode(message)); }
    catch { return this.sendError(ws, 'Message invalide.'); }
    if (!msg || typeof msg !== 'object') return this.sendError(ws, 'Message invalide.');
    try {
      const result = await this.handleMessage(att.seat, att.socketId, msg);
      if (result && result.error) this.sendError(ws, result.error);
      if (!result || !result.silent) await this.broadcastState();
    } catch (e) {
      this.sendError(ws, 'Erreur serveur.');
    }
  }

  async webSocketClose(ws) {
    await this.ready;
    const att = this.seatOfSocket(ws);
    if (!att || !this.room) return;
    const player = this.room.players[String(att.seat)];
    if (!player) return;
    // Ignore la fermeture d'une ancienne socket remplacée par une reconnexion.
    if (player.socketId && player.socketId !== att.socketId) return;
    player.connected = false;
    player.disconnectedAt = Date.now();
    player.socketId = null;
    await this.persist();
    await this.broadcastState();
  }

  async webSocketError(ws) {
    try { ws.close(1011, 'Erreur'); } catch {}
  }

  async finishGame(winnerSeat, reason) {
    if (!this.room || this.room.stage === 'finished') return;
    this.room.stage = 'finished';
    this.room.winnerSeat = winnerSeat == null ? null : winnerSeat;
    this.room.endReason = reason || 'victoire';
    if (this.room.match?.game) {
      this.room.match.game.phase = 'finished';
      if (winnerSeat != null) this.room.match.game.winner = seatChar(winnerSeat);
      else if (!this.room.match.game.winner) this.room.match.game.winner = 'draw';
    }
    await this.persist();
  }

  async startMatch() {
    const engine = await this.getEngine();
    const host = this.room.players['0'];
    const guest = this.room.players['1'];
    if (!host || !guest) return { error: 'Deux joueurs sont nécessaires.' };
    const seedBytes = new Uint32Array(1);
    crypto.getRandomValues(seedBytes);
    const seed = seedBytes[0];
    const match = await createMatch(engine, {
      hostFaction: host.faction,
      guestFaction: guest.faction,
      seed,
    });
    this.room.match = match;
    this.room.stage = 'playing';
    this.room.winnerSeat = null;
    this.room.endReason = null;
    host.rematch = false;
    guest.rematch = false;
    await this.persist();
    return { ok: true };
  }

  async handleMessage(seatIdx, socketId, msg) {
    if (!this.room) return { error: 'Salon introuvable.' };
    const player = this.room.players[String(seatIdx)];
    if (!player) return { error: 'Joueur inconnu.' };
    if (player.socketId && player.socketId !== socketId) return { error: 'Session remplacée.' };
    const type = String(msg.type || '');
    if (type === 'ping') return { silent: true };

    if (type === 'setFaction') {
      if (this.room.stage !== 'lobby') return { error: 'La partie a déjà commencé.' };
      if (player.ready) return { error: 'Annulez prêt avant de changer de faction.' };
      if (!isKnownFaction(msg.faction)) return { error: 'Faction inconnue.' };
      player.faction = msg.faction;
      await this.persist();
      return { ok: true };
    }
    if (type === 'ready') {
      if (this.room.stage !== 'lobby') return { error: 'La partie a déjà commencé.' };
      player.ready = !!msg.ready;
      await this.persist();
      return { ok: true };
    }
    if (type === 'start') {
      if (this.room.stage !== 'lobby') return { error: 'Partie déjà démarrée.' };
      if (seatIdx !== this.room.hostSeat) return { error: 'Seul l’hôte peut lancer la partie.' };
      const other = this.room.players['1'];
      if (!other) return { error: 'En attente du deuxième joueur.' };
      if (!player.ready || !other.ready) return { error: 'Les deux joueurs doivent être prêts.' };
      return await this.startMatch();
    }
    if (type === 'action') {
      if (this.room.stage !== 'playing') return { error: 'Aucune partie en cours.' };
      const engine = await this.getEngine();
      const res = applyAction(engine, this.room.match, seatChar(seatIdx), msg.action);
      if (!res.ok) return { error: res.error || 'Action impossible.' };
      const game = this.room.match.game;
      if (game.phase === 'finished') {
        const winner = game.winner === 'draw' ? null : seatIndex(game.winner);
        await this.finishGame(winner, 'victoire');
        return { ok: true };
      }
      await this.persist();
      return { ok: true };
    }
    if (type === 'rematch') {
      if (this.room.stage !== 'finished') return { error: 'La partie n’est pas terminée.' };
      if (!this.room.players['0'] || !this.room.players['1']) return { error: 'Adversaire absent.' };
      player.rematch = true;
      const both = this.room.players['0'].rematch && this.room.players['1'].rematch;
      if (both) return await this.startMatch();
      await this.persist();
      return { ok: true };
    }
    if (type === 'leave') {
      if (this.room.stage === 'playing') {
        await this.finishGame(1 - seatIdx, 'abandon');
        return { ok: true };
      }
      if (this.room.stage === 'finished') {
        player.rematch = false;
        await this.persist();
        return { ok: true };
      }
      if (this.room.stage === 'lobby' && seatIdx === 1) {
        delete this.room.players['1'];
        await this.persist();
        return { ok: true };
      }
      return { error: 'Quitter le salon est impossible côté hôte.' };
    }
    if (type === 'claimForfeit') {
      if (this.room.stage !== 'playing') return { error: 'Aucune partie en cours.' };
      const opp = this.room.players[String(1 - seatIdx)];
      if (!opp) return { error: 'Adversaire absent.' };
      if (opp.connected || !opp.disconnectedAt) return { error: 'L’adversaire est toujours connecté.' };
      if (Date.now() - opp.disconnectedAt < 60000) return { error: 'Délai de reconnexion en cours.' };
      await this.finishGame(seatIdx, 'deconnexion');
      return { ok: true };
    }
    if (type === 'closeRoom') {
      if (seatIdx !== this.room.hostSeat) return { error: 'Action réservée à l’hôte.' };
      if (this.room.stage === 'playing') return { error: 'Impossible de fermer une partie en cours.' };
      for (const ws of this.ctx.getWebSockets()) {
        try { ws.close(4001, 'Salon fermé'); } catch {}
      }
      await this.ctx.storage.delete('room');
      this.room = null;
      return { ok: true, silent: true };
    }
    return { error: 'Message inconnu.' };
  }
}
