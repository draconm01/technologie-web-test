// Génère src/engine.generated.js à partir du script de règles de index.html.
// Le moteur reste la source unique des règles : ce script ne fait que l'encapsuler
// avec des stubs d'interface (aucun DOM) pour une exécution serveur autoritaire.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const input = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, 'index.html');
const output = path.join(__dirname, 'src', 'engine.generated.js');

const html = fs.readFileSync(input, 'utf8');
const scriptOpen = html.indexOf('<script>', html.indexOf('id="web45-storage-v1"'));
if (scriptOpen < 0) throw new Error('script principal introuvable');
const scriptStart = scriptOpen + '<script>'.length;
const scriptEnd = html.indexOf('</script>', scriptStart);
if (scriptEnd < 0) throw new Error('fin du script principal introuvable');
const full = html.slice(scriptStart, scriptEnd);

const iife = full.indexOf('(async()=>{');
if (iife < 0) throw new Error('ouverture du script de jeu introuvable');
const cut = full.indexOf("document.addEventListener('input',e=>{if(e.target.id==='codexSearch')");
if (cut < 0) throw new Error('marqueur de fin du moteur introuvable');
let body = full.slice(iife + '(async()=>{'.length, cut);
if (!body.startsWith("'use strict';")) throw new Error('corps inattendu');

// RNG local au moteur (la graine reste côté serveur).
if (!body.includes("const $=id=>document.getElementById(id),r=x=>Math.floor(Math.random()*x)")) {
  throw new Error('déclaration rng du moteur introuvable');
}
body = body.replace(
  "const $=id=>document.getElementById(id),r=x=>Math.floor(Math.random()*x)",
  "const $=id=>document.getElementById(id),r=x=>Math.floor(__serverRng()*x)"
);

const stubs = `
show=()=>{}; hideModal=()=>{}; openModal=()=>null; toast=()=>{}; haptic=()=>{};
persist=()=>{}; showTurnNotice=()=>{}; showAiPassNotice=()=>{}; hideTurnNotice=()=>{};
fxAllowed=()=>false; capturePlayCardFx=()=>null; queuePlayCardFx=()=>{}; discardPlayCardFx=()=>{};
queueRecenter=()=>{}; captureCombatView=()=>null; restoreCombatView=()=>{};
showPreserveCombatView=()=>{}; aiMayRespond=()=>false; aiContinue=()=>{}; aiMain=()=>{};
playCardFxAfterRender=()=>{}; scheduleBlockLinkRefresh=()=>{}; alignCardOverlayControls=()=>{};
syncNavigationLayers=()=>{}; focusDialog=()=>{}; saveUiPrefs=()=>{}; applyUiPrefs=()=>{};
applyThemePreference=()=>{}; applyFxPreference=()=>{};
return {
  get game(){return game}, setGame(g){game=g},
  get ui(){return ui}, setUi(u){ui=u},
  get saved(){return saved}, setSaved(v){saved=v},
  C, FA, DECK_SIZE, AI_DIFFICULTIES, TACTICS, STARTER_UNIT_COUNT,
  deckFor, defaultDeck, deckValid,
  setRng(fn){__serverRng=fn},
  setChosen(v){chosen=v}, setOpponentMode(m){opponentMode=m}, setOpponentChosen(v){opponentChosen=v},
  openGame, useCard, playTech, legalTech, isInstant, resolveStack, applyTech,
  startTurn, cleanTurn, refillTurnGold, endCheck, battle, removeDead, onUnitDeployed,
  draw, shuffle, mkUnit, allocate, removeHand, avail, side, foe, atk, has, kw,
  canAttack, canBlock, stackTopEnemy, directTechDamage, validatedDefenseBlocks,
  copyDefenseBlocks, log, mulligan
};
`;

const header = `// FICHIER GÉNÉRÉ par build-engine.cjs — ne pas modifier à la main.
// Source des règles : ../index.html (script principal), exécuté sans DOM.
export async function createServerEngine() {
  const noop = () => {};
  const memory = new Map();
  const stateKey = 'technologie_web45_state_v1';
  memory.set(stateKey, JSON.stringify({ decks: {}, stats: { win: 0, loss: 0 } }));
  const localStorageStub = {
    getItem(k) { return memory.has(k) ? memory.get(k) : null; },
    setItem(k, v) { memory.set(k, String(v)); },
    removeItem(k) { memory.delete(k); },
    clear() { memory.clear(); }
  };
  const adapter = {
    getItem: (k) => localStorageStub.getItem(k),
    setItem: (k, v) => localStorageStub.setItem(k, v),
    removeItem: (k) => localStorageStub.removeItem(k)
  };
  const WEB45 = {
    STATE: stateKey,
    adapter,
    setTimeout: () => 0,
    raf: () => 0,
    enter: async () => true,
    reveal: noop,
    complete: noop,
    bootReceipt: () => null,
    halt: (msg) => { throw new Error(String(msg)); },
    active: () => true,
    importGate: {}
  };
  const elementStub = new Proxy({}, {
    get(_t, p) {
      if (p === 'addEventListener' || p === 'removeEventListener') return noop;
      if (p === 'classList') return { add: noop, remove: noop, toggle: noop, contains: () => true };
      if (p === 'style' || p === 'dataset') return {};
      if (p === 'children') return [];
      if (p === 'querySelectorAll') return () => [];
      if (p === 'querySelector') return () => null;
      if (p === 'getBoundingClientRect') return () => ({ top: 0, left: 0, right: 0, bottom: 0, width: 1, height: 1 });
      if (p === 'replaceChildren' || p === 'appendChild' || p === 'append' || p === 'prepend' || p === 'remove' || p === 'setAttribute' || p === 'removeAttribute') return noop;
      return undefined;
    }
  });
  const document = new Proxy({}, {
    get(_t, p) {
      if (p === 'addEventListener' || p === 'removeEventListener') return noop;
      if (p === 'getElementById') return () => elementStub;
      if (p === 'querySelector') return () => elementStub;
      if (p === 'querySelectorAll') return () => [];
      if (p === 'createElement') return () => elementStub;
      if (p === 'documentElement') return { style: {}, dataset: {} };
      if (p === 'body') return { classList: { add: noop, remove: noop, toggle: noop }, dataset: {}, appendChild: noop, addEventListener: noop };
      return undefined;
    }
  });
  const window = {
    addEventListener: noop, removeEventListener: noop,
    matchMedia: () => ({ matches: false, addEventListener: noop }),
    location: { href: 'http://localhost/', hostname: 'localhost' },
    history: { pushState: noop, state: null },
    localStorage: localStorageStub
  };
  const navigator = { userAgent: 'server', maxTouchPoints: 0, onLine: true, vibrate: noop };
  const location = { href: 'http://localhost/', hostname: 'localhost' };
  const history = { pushState: noop, state: null };
  const performance = { now: () => Date.now() };
  const observers = { observe: noop, disconnect: noop, unobserve: noop };
  const MutationObserver = class { constructor() { return observers; } };
  const ResizeObserver = class { constructor() { return observers; } };
  const IntersectionObserver = class { constructor() { return observers; } };
  const Audio = class { constructor() { return {}; } };
  const Image = class { constructor() { return {}; } };
  const requestAnimationFrame = () => 0;
  const setTimeout = () => 0;
  const localStorage = localStorageStub;
  let __serverRng = Math.random;
`;

const footer = `
  return api;
}
`;

const out = header + "\n  const api = await (async () => {\n    'use strict';\n    let __serverRng = __serverRngOuter;\n    void __serverRng;\n"
  .replace('let __serverRng = __serverRngOuter;', 'let __serverRng = __serverRngOuter;');
// On préfère conserver le nom __serverRng unique : le bloc interne reçoit directement la variable externe via closure.
const intro = `\n  const api = await (async () => {\n`;
const out2 = header + intro + body + "\nconst __setRngInternal=(fn)=>{__serverRng=fn};\n" + stubs.replace('setRng(fn){__serverRng=fn}', 'setRng(fn){__setRngInternal(fn)}') + "\n  })();\n  return api;\n}\n";

fs.writeFileSync(output, out2, 'utf8');
console.log('engine generated:', output, out2.length, 'bytes');
