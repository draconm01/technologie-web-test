# État du multijoueur — 01/01/2027

Les animations, le son partagé et la surbrillance des cartes sont intégrés au front public, sans changement du Worker ni de son protocole. Un vrai salon local à deux clients Firefox a validé le dernier correctif de cartes ; aucune recette du Worker de production ni déploiement. La référence complète demeure le lot 47 R2. [Rapport](../QA_V25_CONSOLIDATION_20270101.md).

---

# État du multijoueur - V25 lot 47 R2, 31 décembre 2026

Le terrain et ses composants visuels restent mutualisés avec le solo, immersion et hors immersion ; la source Worker (`src/`), le protocole et le stockage sont inchangés depuis la V23, le Worker de production n'a pas été redéployé et le moteur généré est identique (`1dde5a72b7154c93042710b10154166c9741ff755c1f0385a071ef3543259bf5`). Qualification locale V25 lot 47 R2 : suites UI, flux, parties, WebSocket, lobby et phases C/D, 60/60 comparaisons terrain, 820/820 identifiants ; voir [qualification V25](../QA_V25_LOT47_QUALIFICATION.md). Firefox uniquement, aucun déploiement ni qualification de production. Les états précédents ci-dessous restent historiques.

---

# État du multijoueur - V23, 29 décembre 2026

Le terrain et ses composants visuels ont été mutualisés avec le solo, immersion et hors immersion ; la source Worker, le protocole et le stockage restent inchangés. Qualification V23 locale : UI, flux, 8 parties, WebSocket, lobby et phases C/D ; 36 profils comparatifs avec deux rôles fictifs. L'autorité serveur et les indices historiques de commandes sont conservés. Aucun déploiement Worker ni qualification de production ; Firefox uniquement. Voir [qualification V23](../QA_V23_SHARED_INTERFACE.md). Les états précédents ci-dessous restent historiques.

---

# TECHNOLOGIE — multijoueur en ligne (phases B, C et D)

> **État P1 V13 (27 décembre 2026).** Le moteur encapsulé dans le dépôt a été régénéré à partir du HTML produit `0a169fd2791f9a32f3e58fad66e9fbb2610bb833` (SHA-256 `b38895a2cb127b141cf1658161b09be0d721b22f5cb123714e7d22655a9a016e`). Les libellés/journal du front sont compatibles avec les messages précédents. Aucun déploiement du Worker ni modification de son protocole/configuration n’a été effectué pour P1 V13. Les huit parties simulées et le flux moteur de base sont vérifiés en local ; la qualification des parcours en ligne réels reste séparée.


Backend **Cloudflare Workers + Durable Objects** pour le mode deux joueurs humains.
Le front statique reste `index.html` sur GitHub Pages ; il appelle le Worker déployé sur :

**https://technologie-online.draconm01.workers.dev**

## Fonctionnement

- **Partie rapide** : file d'attente anonyme (Durable Object `Lobby`), appariement direct de deux joueurs.
  Après **30 s** sans adversaire, si l'option est cochée (par défaut), l'interface affiche un compte à
  rebours transparent de 5 s (Continuer à attendre / Jouer contre l'IA maintenant) ; un joueur humain
  reste prioritaire. Le repli lance la partie IA locale existante. Si l'option est décochée, la
  recherche continue sans repli automatique.
- **Salon privé par code** : création d'un code lisible à 6 caractères, l'autre joueur rejoint, faction,
  prêt, lancement par l'hôte.
- **Défis ouverts asynchrones** : un joueur crée un défi avec sa faction, n'importe quel autre joueur
  peut le relever plus tard, chacun joue à son rythme et reprend via son jeton local. Expiration des
  défis non relevés et des parties inactives après **7 jours** (alarmes Durable Objects).
- **Durable Objects** : `Room` par partie (état autoritaire, sièges, jetons hachés SHA-256, présence,
  WebSockets hibernables, SQLite) et `Lobby` global (file d'attente, défis ouverts, pseudos invités,
  livraison différée à l'hôte hors ligne avec acquittement).
- Le moteur de règles est celui de `../index.html` : `build-engine.cjs` l'encapsule sans DOM dans
  `src/engine.generated.js`. Aucune règle n'est dupliquée ni modifiée.
- Les vues envoyées à chaque joueur sont filtrées : jamais de main adverse, de pioche, de graine,
  de jeton ni de hash. Les actions sont validées côté serveur.
- Aucun compte : identité invitée anonyme (jeton local) et pseudo généré côté serveur.

## Fichiers

- `src/index.js` — Worker : `/api/health`, `POST /api/rooms`, `POST /api/rooms/:code/join`,
  `GET /api/ws`, `GET /api/lobby/ws`, CORS/origines (GitHub Pages + `localhost`/`127.0.0.1`),
  limitation de débit simple.
- `src/lobby.js` — Durable Object `Lobby` (file d'attente, appariement, défis ouverts, pending).
- `src/room.js` — Durable Object `Room` (un par partie, mode privé/rapide/défi, alarme 7 jours).
- `src/game.js` — contrôleur de partie à deux humains au-dessus du moteur (tours, cartes, ciblage,
  réactions, attaque/blocage, fin de partie, vues filtrées).
- `src/engine.generated.js` — moteur encapsulé généré depuis `../index.html`.
- `build-engine.cjs`, `package.json`, `package-lock.json`, `wrangler.jsonc`.
- `test/` - tests d'intégration et recettes navigateur (`flow.test.cjs`, `playthrough.test.cjs`, `ws.test.cjs`, `lobby.test.cjs`, `ui.e2e.cjs`, `phase_cd.e2e.cjs`) ; prérequis et commandes dans `../qa/candidat/README.md`.

## Commandes

```powershell
cd online-worker
npm install
npm run build:engine   # régénère src/engine.generated.js depuis ../index.html
npm run dev            # http://127.0.0.1:8787 (wrangler dev --local)
npm run deploy         # wrangler deploy (migrations Durable Objects incluses)
```

L'URL du backend est configurée dans `index.html` :

```js
window.TECHNOLOGIE_ONLINE_CONFIG={apiBase:"https://technologie-online.draconm01.workers.dev"};
```

Origines autorisées par défaut : `https://draconm01.github.io`, `http://localhost:*`, `http://127.0.0.1:*`.
Pour en ajouter : variable d'environnement `ALLOWED_ORIGINS` (liste séparée par des virgules).
`QUEUE_FALLBACK_MS` permet de surcharger le délai de repli IA (30000 ms par défaut).

## Limites du prototype

- Un seul salon actif par onglet/contexte ; pas de liste publique de salons privés.
- Decks de départ uniquement ; aucun compte, aucun chat, aucun classement.
- Abandon par déconnexion en partie rapide/privée : bouton « Réclamer la victoire » accepté après 60 s.
- Défis et parties asynchrones : pas de notification hors ligne ; expiration après 7 jours sans activité.
- La page multijoueur dédiée (`#multijoueur`) conserve la session lors d’un rechargement ou d’un retour à l’accueil ; seul le bouton Quitter / Quitter le salon abandonne.
