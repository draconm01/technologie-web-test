# TECHNOLOGIE — multijoueur en ligne (phase B : salon privé par code)

Backend **Cloudflare Workers + Durable Objects** pour le mode deux joueurs humains.
Le front statique reste `index.html` sur GitHub Pages ; il appelle le Worker déployé sur :

**https://technologie-online.draconm01.workers.dev**

## Fonctionnement

- Un joueur crée un salon : le Worker génère un code lisible de 6 caractères.
- L'autre joueur rejoint avec ce code, choisit sa faction, les deux se déclarent prêts, l'hôte lance.
- Un Durable Object `Room` par salon conserve l'état autoritaire de la partie (SQLite), les sièges,
  les jetons de reprise hachés (SHA-256), la présence et les WebSockets hibernables.
- Le moteur de règles est celui de `../index.html` : `build-engine.cjs` l'encapsule sans DOM dans
  `src/engine.generated.js`. Aucune règle n'est dupliquée ni modifiée.
- Les vues envoyées à chaque joueur sont filtrées : jamais de main adverse, de pioche, de graine,
  de jeton ni de hash. Les actions sont validées côté serveur.
- Repli IA, file d'attente « Partie rapide » et défis ouverts asynchrones : phases C/D ultérieures
  (non incluses dans cette phase B).

## Fichiers

- `src/index.js` — Worker : `/api/health`, `POST /api/rooms`, `POST /api/rooms/:code/join`,
  `GET /api/ws`, CORS/origines (GitHub Pages + `localhost`/`127.0.0.1`), limitation de débit simple.
- `src/room.js` — Durable Object `Room` (un par code de salon).
- `src/game.js` — contrôleur de partie à deux humains au-dessus du moteur (tours, cartes, ciblage,
  réactions, attaque/blocage, fin de partie, vues filtrées).
- `src/engine.generated.js` — moteur encapsulé généré depuis `../index.html`.
- `build-engine.cjs`, `package.json`, `package-lock.json`, `wrangler.jsonc`.

## Commandes

```powershell
cd online-worker
npm install
npm run build:engine   # régénère src/engine.generated.js depuis ../index.html
npm run dev            # http://127.0.0.1:8787 (wrangler dev --local)
npm run deploy         # nécessaire après modification du Worker/Durable Object
```

L'URL du backend est configurée dans `index.html` :

```js
window.TECHNOLOGIE_ONLINE_CONFIG={apiBase:"https://technologie-online.draconm01.workers.dev"};
```

Origines autorisées par défaut : `https://draconm01.github.io`, `http://localhost:*`, `http://127.0.0.1:*`.
Pour en ajouter : variable d'environnement `ALLOWED_ORIGINS` (liste séparée par des virgules).

## Limites du prototype

- Un seul salon actif par onglet/contexte ; pas de liste publique de salons.
- Decks de départ uniquement ; aucun compte, aucun chat, aucun classement.
- Abandon par déconnexion : le bouton « Réclamer la victoire » n'est accepté qu'après 60 s.
- Aucune notification hors ligne.
