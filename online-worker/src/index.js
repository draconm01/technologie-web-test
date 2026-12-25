import { Room, randomRoomCode } from './room.js';
import { Lobby } from './lobby.js';
import { isKnownFaction } from './game.js';

export { Room, Lobby };

const DEFAULT_ALLOWED_ORIGINS = ['https://draconm01.github.io'];
const LOCAL_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const RATE_WINDOW_MS = 60000;
const RATE_MAX_POST = 40;
const rateBuckets = new Map();

function allowedOrigin(request, env) {
  const origin = request.headers.get('Origin') || '';
  if (!origin) return null; // clients hors navigateur (tests, curl)
  const extra = String(env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  const allowed = new Set([...DEFAULT_ALLOWED_ORIGINS, ...extra]);
  if (allowed.has(origin)) return origin;
  if (LOCAL_ORIGIN.test(origin)) return origin;
  return false;
}

function withCors(response, origin) {
  const headers = new Headers(response.headers);
  if (origin) headers.set('Access-Control-Allow-Origin', origin);
  else headers.set('Access-Control-Allow-Origin', '*');
  headers.set('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'content-type');
  headers.set('Vary', 'Origin');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

function preflight(request, origin) {
  return withCors(new Response(null, { status: 204 }), origin);
}

function rateLimited(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || 'anon';
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now - bucket.start > RATE_WINDOW_MS) {
    rateBuckets.set(ip, { start: now, count: 1 });
    return false;
  }
  bucket.count++;
  if (rateBuckets.size > 5000) {
    for (const [key, value] of rateBuckets) {
      if (now - value.start > RATE_WINDOW_MS) rateBuckets.delete(key);
    }
  }
  return bucket.count > RATE_MAX_POST;
}

function roomStub(env, code) {
  return env.ROOMS.get(env.ROOMS.idFromName('room:' + code));
}

async function createRoom(request, env) {
  if (rateLimited(request, env)) return json({ error: 'Trop de demandes. Réessayez dans une minute.' }, 429);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Requête invalide.' }, 400); }
  const faction = String(body.faction || '');
  if (!isKnownFaction(faction)) return json({ error: 'Faction inconnue.' }, 400);
  for (let attempt = 0; attempt < 8; attempt++) {
    const code = randomRoomCode();
    const stub = roomStub(env, code);
    const res = await stub.fetch('https://room/create', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code, faction }),
    });
    if (res.status === 409) continue;
    if (!res.ok) return json({ error: 'Création du salon impossible.' }, 502);
    const data = await res.json();
    return json(data, 200);
  }
  return json({ error: 'Impossible de générer un code de salon.' }, 503);
}

async function joinRoom(request, env, code) {
  if (rateLimited(request, env)) return json({ error: 'Trop de demandes. Réessayez dans une minute.' }, 429);
  let body;
  try { body = await request.json(); } catch { body = {}; }
  const faction = String(body.faction || '');
  if (!isKnownFaction(faction)) return json({ error: 'Faction inconnue.' }, 400);
  const stub = roomStub(env, code);
  const res = await stub.fetch('https://room/join', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ faction }),
  });
  const text = await res.text();
  return new Response(text, { status: res.status, headers: res.headers });
}

export default {
  async fetch(request, env) {
    const origin = allowedOrigin(request, env);
    if (origin === false) return json({ error: 'Origine non autorisée.' }, 403);
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return preflight(request, origin);

    if (url.pathname === '/api/health' && request.method === 'GET') {
      return withCors(json({ ok: true, service: 'technologie-online', version: '0.1.0' }), origin);
    }

    if (url.pathname === '/api/rooms' && request.method === 'POST') {
      return withCors(await createRoom(request, env), origin);
    }

    const joinMatch = url.pathname.match(/^\/api\/rooms\/([A-Za-z0-9]{6})\/join$/);
    if (joinMatch && request.method === 'POST') {
      return withCors(await joinRoom(request, env, joinMatch[1].toUpperCase()), origin);
    }

    if (url.pathname === '/api/ws' && request.method === 'GET') {
      const code = String(url.searchParams.get('code') || '').toUpperCase();
      const token = url.searchParams.get('token') || '';
      if (!/^[A-Z0-9]{6}$/.test(code) || !token) return withCors(json({ error: 'Paramètres WebSocket invalides.' }, 400), origin);
      if (request.headers.get('Upgrade') !== 'websocket') return withCors(json({ error: 'Upgrade WebSocket requis.' }, 426), origin);
      const stub = roomStub(env, code);
      const internal = new Request('https://room/ws?token=' + encodeURIComponent(token), request);
      return await stub.fetch(internal);
    }

    if (url.pathname === '/api/lobby/ws' && request.method === 'GET') {
      const token = url.searchParams.get('token') || '';
      if (token.length < 16 || token.length > 256) return withCors(json({ error: 'Jeton invité invalide.' }, 400), origin);
      if (request.headers.get('Upgrade') !== 'websocket') return withCors(json({ error: 'Upgrade WebSocket requis.' }, 426), origin);
      const stub = env.LOBBY.get(env.LOBBY.idFromName('global'));
      const internal = new Request('https://lobby/ws?token=' + encodeURIComponent(token), request);
      return await stub.fetch(internal);
    }

    return withCors(json({ error: 'Route inconnue.' }, 404), origin);
  },
};
