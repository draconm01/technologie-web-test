// Recette exhaustive des pages, boutons et champs de TECHNOLOGIE (hors règles gameplay déjà couvertes par les 127 tests publics).
// Parcourt chaque page/modal, clique chaque contrôle, remplit chaque champ, vérifie les réactions et l'absence d'erreur JS.
const path = require('path');
const fs = require('fs');
const { firefox }=require(process.env.PLAYWRIGHT_CORE_PATH||"playwright-core");
const BASE = process.env.QA_BASE_URL || 'http://127.0.0.1:8006/index.html';

const PROFILES = [
  { name: 'desktop', viewport: { width: 1366, height: 900 }, opts: {}, scheme: 'light' },
  { name: 'mobile390', viewport: { width: 390, height: 844 }, opts: { isMobile:false, hasTouch: true, deviceScaleFactor: 1 }, scheme: 'light' },
];
const HOME = '.home-modal .home-menu';
const LAYER = '.home-secondary-layer .secondary-page-modal';

function makeChecker() {
  let checks = 0;
  const ok = (cond, msg) => { if (!cond) throw new Error('ASSERT: ' + msg); checks++; };
  return { ok, get checks() { return checks; } };
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function gotoHome(page) {
  await page.goto(BASE, { waitUntil: 'load' });
  await page.locator(HOME).waitFor({ state: 'visible', timeout: 20000 });
  await page.waitForTimeout(120);
}
async function layerVisible(page) {
  return page.locator(LAYER).last().isVisible().catch(() => false);
}
async function openFromHome(page, act) {
  await page.locator(`${HOME} [data-act="${act}"]`).first().click();
  await page.locator(LAYER).last().waitFor({ state: 'visible', timeout: 8000 });
  await page.waitForTimeout(180);
}
async function closeLayer(page) {
  const btn = page.locator('.home-secondary-layer .modal-close-x').last();
  if (await btn.count()) await btn.click({ timeout: 5000 });
  await page.waitForFunction(() => {
    const l = document.querySelector('.home-secondary-layer');
    return !l || !l.querySelector('.secondary-page-modal') || getComputedStyle(l).display === 'none' || !l.getClientRects().length;
  }, null, { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(120);
}
async function title(page) {
  return (await page.locator(`${LAYER} h1, ${LAYER} .secondary-page-title-row h1`).first().innerText().catch(() => '')).replace(/\s+/g, ' ').trim();
}
async function closeTopModal(page) {
  const layerBtn = page.locator('#modal .home-secondary-layer .modal-close-x').last();
  const modalBtn = page.locator('#modal .modal-close-x:visible').last();
  const legacyBtn = page.locator('#modal .info-card-close-top:visible').first();
  if (await layerBtn.count() && await layerBtn.isVisible().catch(() => false)) await layerBtn.click();
  else if (await modalBtn.count()) await modalBtn.click();
  else if (await legacyBtn.count()) await legacyBtn.click();
  await page.waitForTimeout(260);
}
async function clickAll(page, locator, label, { after } = {}) {
  const n = await locator.count();
  if (!n) throw new Error('Aucun contrôle pour ' + label);
  for (let i = 0; i < n; i++) {
    const el = locator.nth(i);
    if (!(await el.isVisible().catch(() => false))) continue;
    if (await el.isDisabled().catch(() => false)) continue;
    await el.click();
    await page.waitForTimeout(after ?? 110);
  }
  return n;
}

const TESTS = [];
function test(name, fn) { TESTS.push({ name, fn }); }

// ------------------------------------------------------------------ HOME
test('home', async (page, t) => {
  t.ok((await page.locator(`${HOME} button`).count()) === 9, '9 entrées dans le menu d’accueil');
  const labels = await page.locator(`${HOME} button`).allInnerTexts();
  for (const l of labels) t.ok(l.trim().length > 3, 'libellé bouton accueil non vide : ' + l.slice(0, 25));
  t.ok(await page.locator('.home-info-tools [data-act="unitcolors"]').isVisible(), 'bouton Couleurs des unités visible');
  t.ok(await page.locator('.home-info-tools [data-act="quality"]').isVisible(), 'bouton Qualité & développement visible');
  t.ok(await page.locator('[data-online-open]').first().isVisible(), 'entrée Jouer en ligne visible');

  // Bascule des effets testée en partie (les boutons d'en-tête sont inertes derrière l'accueil)
  // Panneau en ligne : champ, case à cocher, 6 factions, fermeture
  await page.locator('[data-online-open]').first().click();
  await page.locator('#onlineOverlay:not(.hidden)').waitFor({ state: 'visible', timeout: 8000 });
  await page.waitForFunction(() => { const b = document.querySelector('[data-online-action="queue-join"]'); const p = document.querySelector('.online-pseudo'); return b && !b.disabled && p && p.innerText && !/Connexion/i.test(p.innerText); }, null, { timeout: 12000 });
  const ai = page.locator('#onlineAllowAi');
  const ai0 = await ai.isChecked();
  await ai.click(); await page.waitForTimeout(120);
  t.ok((await ai.isChecked()) === !ai0, 'case Autoriser l’IA bascule');
  await ai.click(); await page.waitForTimeout(120);
  t.ok((await ai.isChecked()) === ai0, 'case Autoriser l’IA restaurée');
  const factions = ['helios', 'nyx', 'synode', 'spectre', 'biosyn', 'nexus'];
  for (const f of factions) {
    const b = page.locator(`[data-online-action="pick-faction"][data-target="home"][data-faction="${f}"]`);
    t.ok(await b.isVisible(), 'faction en ligne visible ' + f);
    await b.click(); await page.waitForTimeout(90);
    t.ok((await page.locator('.online-faction-choice.active').count()) === 1, 'une seule faction active ' + f);
  }
  const code = page.locator('#onlineCodeInput');
  await code.fill('ABC123'); t.ok((await code.inputValue()) === 'ABC123', 'champ code salon accepte la saisie');
  await code.fill(''); t.ok((await code.inputValue()) === '', 'champ code salon effaçable');
  await page.locator('.online-close-x').click();
  await page.waitForTimeout(200);
  t.ok((await page.locator('#onlineOverlay').getAttribute('class')).includes('hidden') || await page.locator('#onlineOverlay').isHidden(), 'panneau en ligne refermé');
});

// ------------------------------------------------------------------ NEW GAME PAGE
test('new', async (page, t) => {
  await openFromHome(page, 'new');
  t.ok((await title(page)).includes('Nouvelle partie'), 'page Nouvelle partie');
  const root = page.locator(LAYER).last();
  const fids = ['helios', 'nyx', 'synode', 'spectre', 'biosyn', 'nexus'];
  for (const id of fids) {
    const b = root.locator(`[data-act="faction"][data-id="${id}"]`);
    await b.click(); await page.waitForTimeout(80);
    t.ok((await b.getAttribute('aria-pressed')) === 'true', 'faction sélectionnée ' + id);
    t.ok((await root.locator('[data-act="faction"][aria-pressed="true"]').count()) === 1, 'une seule faction active ' + id);
  }
  await root.locator('[data-act="faction"][data-id="helios"]').click();
  for (const id of ['discovery', 'strategic', 'expert']) {
    const b = root.locator(`[data-act="aidifficulty"][data-id="${id}"]`);
    await b.click(); await page.waitForTimeout(80);
    t.ok((await b.getAttribute('aria-pressed')) === 'true', 'difficulté IA sélectionnée ' + id);
  }
  await root.locator('[data-act="aidifficulty"][data-id="strategic"]').click();
  const manual = root.locator('[data-act="opponentmode"][data-mode="manual"]');
  const random = root.locator('[data-act="opponentmode"][data-mode="random"]');
  await manual.click(); await page.waitForTimeout(100);
  t.ok(await root.locator('#opponentManual').isVisible(), 'mode adversaire manuel déploie le sélecteur');
  await root.locator('[data-act="opponentpicker"]').click(); await page.waitForTimeout(100);
  t.ok(await root.locator('#opponentFactionMenu').isVisible(), 'menu des factions adverses visible');
  const idsOpp = await root.locator('#opponentFactionMenu .opponent-option').evaluateAll(els => els.map(e => e.dataset.id));
  t.ok(idsOpp.length === 6, '6 factions adverses');
  for (let i = 0; i < 6; i++) {
    if (!(await root.locator('#opponentFactionMenu').isVisible().catch(() => false))) {
      await root.locator('[data-act="opponentpicker"]').click(); await page.waitForTimeout(90);
    }
    const o = root.locator('#opponentFactionMenu .opponent-option').nth(i);
    await o.click(); await page.waitForTimeout(90);
    const selected = await root.locator('#opponentFactionMenu .opponent-option[aria-selected="true"]').first().getAttribute('data-id');
    t.ok(selected === idsOpp[i], 'adversaire sélectionné ' + idsOpp[i]);
  }
  await root.locator('[data-act="opponentmode"][data-mode="random"]').click(); await page.waitForTimeout(100);
  t.ok(!(await root.locator('#opponentManual').isVisible().catch(() => false)), 'mode aléatoire masque le sélecteur manuel');
  // Liens secondaires depuis Nouvelle partie
  for (const [act, expect] of [['guide', 'Guide des 6 factions'], ['rules', 'Règles complètes'], ['builder', 'Construction de deck'], ['codex', 'Collection des cartes']]) {
    await root.locator(`[data-act="${act}"]`).first().click();
    await page.waitForTimeout(300);
    t.ok((await title(page)).includes(expect), 'lien ' + act + ' ouvre ' + expect);
    await closeLayer(page);
    await page.locator(HOME).waitFor({ state: 'visible', timeout: 5000 });
    await openFromHome(page, 'new');
  }
});

// ------------------------------------------------------------------ GUIDE
test('guide', async (page, t) => {
  await openFromHome(page, 'guide');
  t.ok((await title(page)).includes('Guide des 6 factions'), 'page Guide des factions');
  const root = page.locator(LAYER).last();
  const details = root.locator('details');
  const dn = await details.count();
  t.ok(dn >= 6, 'sections dépliables présentes');
  for (let i = 0; i < dn; i++) {
    const d = details.nth(i);
    const sum = d.locator('summary').first();
    if (!(await sum.isVisible().catch(() => false))) continue;
    await sum.click(); await page.waitForTimeout(35);
    t.ok(await d.evaluate(el => el.open === true), 'détail ouvert ' + i);
  }
  for (const s of ['offense', 'defense', 'tactical', 'flexible']) {
    await root.locator(`[data-act="tgstyle"][data-id="${s}"]`).click(); await page.waitForTimeout(60);
    for (const lv of ['beginner', 'advanced']) {
      await root.locator(`[data-act="tglevel"][data-id="${lv}"]`).click(); await page.waitForTimeout(60);
      const rec = root.locator('#tg-choice-result [data-act="guidechoose"]');
      t.ok((await rec.count()) === 2, `2 recommandations pour ${s}/${lv}`);
      const ids = await rec.evaluateAll(els => els.map(e => e.dataset.id));
      t.ok(ids.length === 2 && ids[0] && ids[1], 'identifiants de recommandation');
      t.ok((await root.locator('#tg-choice-result').innerText()).length > 20, 'texte de recommandation présent');
    }
  }
  // Charte des couleurs depuis le guide
  await root.locator('[data-act="unitcolors"]').first().click(); await page.waitForTimeout(250);
  t.ok(await page.locator('.unit-color-charter').isVisible(), 'charte des couleurs ouverte depuis le guide');
  await closeLayer(page);
  await page.locator(HOME).waitFor({ state: 'visible', timeout: 5000 });
  await openFromHome(page, 'guide');
  const r2 = page.locator(LAYER).last();
  // Choisir une faction recommandée
  const choose = r2.locator('#tg-choice-result [data-act="guidechoose"]').first();
  const chosenId = await choose.getAttribute('data-id');
  await choose.click(); await page.waitForTimeout(350);
  const newTitle = await title(page);
  t.ok(newTitle.includes('Nouvelle partie'), 'guidechoose ouvre la préparation de partie');
  t.ok((await page.locator(`${LAYER} [data-act="faction"][data-id="${chosenId}"][aria-pressed="true"]`).count()) === 1, 'faction recommandée présélectionnée');
  await closeLayer(page);
});

// ------------------------------------------------------------------ CODEX
test('codex', async (page, t) => {
  await openFromHome(page, 'codex');
  t.ok((await title(page)).includes('Collection des cartes'), 'page Encyclopédie');
  const root = page.locator(LAYER).last();
  const tiles = () => root.locator('.codex-card.library-card-entry [data-act="codexdetail"].battle-card');
  t.ok((await tiles().count()) === 27, '27 cartes HÉLIOS initialement');
  const search = root.locator('#codexSearch');
  await search.fill('orbital'); await page.waitForTimeout(160);
  const filtered = await tiles().count();
  t.ok(filtered > 0 && filtered < 27, 'recherche orbital filtre (' + filtered + ')');
  await search.fill('zzzz-introuvable'); await page.waitForTimeout(160);
  t.ok((await tiles().count()) === 0, 'recherche sans résultat');
  await search.fill(''); await page.waitForTimeout(160);
  t.ok((await tiles().count()) === 27, 'effacement de la recherche restaure 27 cartes');
  for (const f of ['helios', 'nyx', 'synode', 'spectre', 'biosyn', 'nexus']) {
    const b = root.locator(`[data-act="codexfaction"][data-id="${f}"]`);
    await b.click(); await page.waitForTimeout(100);
    t.ok((await b.getAttribute('aria-pressed')) === 'true', 'faction codex ' + f);
    t.ok((await tiles().count()) > 0, 'cartes présentes pour ' + f);
  }
  await root.locator('[data-act="codexfaction"][data-id="helios"]').click(); await page.waitForTimeout(100);
  for (const [id, expected] of [['all', 27], ['unit', 16], ['tech', 8], ['module', 3]]) {
    const b = root.locator(`[data-act="codexfilter"][data-id="${id}"]`);
    await b.click(); await page.waitForTimeout(100);
    t.ok((await b.getAttribute('aria-pressed')) === 'true', 'filtre codex ' + id);
    t.ok((await tiles().count()) === expected, `filtre ${id} => ${expected} cartes`);
  }
  await root.locator('[data-act="codexfilter"][data-id="all"]').click(); await page.waitForTimeout(100);
  // Fiche détaillée
  await tiles().first().click(); await page.waitForTimeout(200);
  t.ok(await page.locator('.codex-detail').isVisible(), 'fiche détaillée ouverte');
  await page.locator('#modal [data-act="codexback"]:visible').first().click(); await page.waitForTimeout(200);
  t.ok(await page.locator('.encyclopedia:not(.codex-detail)').isVisible(), 'retour collection depuis la fiche');
  await tiles().first().click(); await page.waitForTimeout(200);
  await page.locator('.codex-detail-nav [data-act="codexhome"]').click(); await page.waitForTimeout(250);
  t.ok(await page.locator(HOME).isVisible(), 'retour accueil depuis la fiche');
  // Charte des couleurs depuis le codex
  await openFromHome(page, 'codex');
  await page.locator(`${LAYER} [data-act="unitcolors"]`).first().click(); await page.waitForTimeout(250);
  t.ok(await page.locator('.unit-color-charter').isVisible(), 'charte des couleurs ouverte depuis le codex');
  await closeLayer(page);
});

// ------------------------------------------------------------------ BUILDER
test('builder', async (page, t) => {
  page.on('dialog', d => d.accept());
  await openFromHome(page, 'builder');
  t.ok((await title(page)).includes('Construction de deck'), 'page Atelier des decks');
  const root = page.locator(LAYER).last();
  const search = root.locator('#builderSearch');
  const plusCount = () => root.locator('[data-act="deckplus"]:visible').count();
  const baseCount = await plusCount();
  t.ok(baseCount >= 20, 'cartes du deck affichées (' + baseCount + ')');
  await search.fill('orbital'); await page.waitForTimeout(150);
  const filteredCount = await plusCount(); t.ok(filteredCount > 0 && filteredCount < baseCount, 'recherche builder filtre');
  await search.fill('zzzz'); await page.waitForTimeout(150);
  t.ok((await plusCount()) === 0, 'recherche builder sans résultat');
  await search.fill(''); await page.waitForTimeout(150);
  t.ok((await plusCount()) === baseCount, 'effacement recherche builder restaure la liste');
  const kind = root.locator('#builderKind');
  for (const v of ['all', 'unit', 'tech', 'module']) {
    await kind.selectOption(v); await page.waitForTimeout(140);
    t.ok((await kind.inputValue()) === v, 'filtre type ' + v);
    const c = await plusCount(); t.ok(c > 0, 'cartes affichées pour type ' + v + ' (' + c + ')');
  }
  await kind.selectOption('all'); await page.waitForTimeout(120);
  const sort = root.locator('#builderSort');
  for (const v of ['cost', 'name', 'type']) {
    await sort.selectOption(v); await page.waitForTimeout(140);
    t.ok((await sort.inputValue()) === v, 'tri ' + v);
    t.ok((await plusCount()) === baseCount, 'tri conserve toutes les cartes');
  }
  await sort.selectOption('cost'); await page.waitForTimeout(120);
  // Tous les boutons + et - de chaque carte : un aller-retour
  const ids = await root.locator('[data-act="deckplus"]').evaluateAll(els => [...new Set(els.map(e => e.dataset.id))]);
  t.ok(ids.length === baseCount, 'identifiants de cartes uniques');
  for (const id of ids) {
    const plus = root.locator(`[data-act="deckplus"][data-id="${id}"]`);
    if ((await plus.count()) && !(await plus.isDisabled())) { await plus.click(); await page.waitForTimeout(25); }
    const minus = root.locator(`[data-act="deckminus"][data-id="${id}"]`);
    if ((await minus.count()) && !(await minus.isDisabled())) { await minus.click(); await page.waitForTimeout(25); }
    t.ok(await page.locator(LAYER).last().isVisible(), 'atelier toujours affiché après ' + id);
  }
  await root.locator('[data-act="deckreset"]').click(); await page.waitForTimeout(200);
  t.ok(await page.locator(LAYER).last().isVisible(), 'deck réinitialisé sans erreur');
  await root.locator('[data-act="deckdone"]').click(); await page.waitForTimeout(350);
  t.ok(!(await layerVisible(page)), 'Utiliser ce deck referme l’atelier');
  await page.locator(HOME).waitFor({ state: 'visible', timeout: 5000 });
});

// ------------------------------------------------------------------ BACKUP
test('backup', async (page, t) => {
  await openFromHome(page, 'backup');
  t.ok((await title(page)).includes('Sauvegardes'), 'page Sauvegardes');
  t.ok(await page.locator(`${LAYER} [data-act="backup-source"]`).isVisible(), 'bouton Exporter la source présent');
  t.ok(await page.locator(`${LAYER} [data-act="backup-previous"]`).isVisible(), 'bouton Exporter l’état précédent présent');
  t.ok(await page.locator(`${LAYER} #backupImportFile`).count() === 1, 'champ fichier import présent');
  // Export principal
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 12000 }),
    page.locator(`${LAYER} [data-act="backup-export"]`).click()
  ]);
  const dlPath = await download.path();
  const json = JSON.parse(fs.readFileSync(dlPath, 'utf8'));
  t.ok(json && typeof json === 'object', 'export JSON valide');
  t.ok(download.suggestedFilename().endsWith('.json'), 'nom de fichier .json');
  // Import invalide
  await page.locator('#backupImportFile').setInputFiles({ name: 'invalide.json', mimeType: 'application/json', buffer: Buffer.from('{ceci nest pas du json') });
  await page.waitForTimeout(700);
  const confirmVisible = await page.getByText('Importer cette sauvegarde ?').isVisible().catch(() => false);
  t.ok(!confirmVisible, 'import invalide refusé sans confirmation');
  t.ok(await page.locator(LAYER).last().isVisible(), 'page Sauvegardes conservée après fichier invalide');
  // Import valide puis Annuler
  await page.locator('#backupImportFile').setInputFiles({ name: 'export.json', mimeType: 'application/json', buffer: fs.readFileSync(dlPath) });
  await page.waitForTimeout(700);
  t.ok(await page.getByText('Importer cette sauvegarde ?').isVisible(), 'confirmation d’import affichée');
  t.ok(await page.locator('[data-act="backup-commit"]').isVisible(), 'bouton Confirmer la restauration visible');
  t.ok(await page.locator('[data-act="backup-cancel"]').isVisible(), 'bouton Annuler visible');
  await page.locator('[data-act="backup-cancel"]').click(); await page.waitForTimeout(300);
  t.ok(!(await page.getByText('Importer cette sauvegarde ?').isVisible().catch(() => false)), 'Annuler referme la confirmation');
  // Import valide puis Confirmer
  await gotoHome(page);
  await openFromHome(page, 'backup');
  await page.locator('#backupImportFile').setInputFiles({ name: 'export.json', mimeType: 'application/json', buffer: fs.readFileSync(dlPath) });
  await page.waitForTimeout(700);
  t.ok(await page.getByText('Importer cette sauvegarde ?').isVisible(), 'seconde confirmation affichée');
  await page.locator('[data-act="backup-commit"]').click(); await page.waitForTimeout(1000);
  t.ok(!(await page.getByText('Importer cette sauvegarde ?').isVisible().catch(() => false)), 'Confirmer referme la confirmation');
  t.ok(await page.locator(LAYER).last().isVisible().catch(() => false) || await page.locator(HOME).isVisible(), 'application de l’import sans erreur');
  // Boutons source / précédent après import (désormais exportables)
  for (const act of ['backup-source', 'backup-previous']) {
    const b = page.locator(`[data-act="${act}"]`).first();
    if (await b.isVisible().catch(() => false) && !(await b.isDisabled().catch(() => true))) {
      const [d] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }), b.click()]);
      t.ok(!!(await d.path()), 'téléchargement ' + act);
      await page.waitForTimeout(400);
    }
  }
});

// ------------------------------------------------------------------ DISCOVERY
test('discovery', async (page, t) => {
  await openFromHome(page, 'discovery');
  const root = page.locator(LAYER).last();
  t.ok((await root.innerText()).includes('DÉCOUVRIR LE JEU'), 'page Découvrir le jeu');
  for (let i = 0; i < 6; i++) {
    await root.locator(`[data-act="discoverystep"][data-i="${i}"]`).first().click(); await page.waitForTimeout(140);
    t.ok((await root.innerText()).includes(`DÉCOUVRIR LE JEU · ${i + 1} / 6`), 'étape ' + (i + 1) + '/6');
  }
  t.ok(await root.locator('[data-act="tutorial"]').isVisible(), 'bouton Passer au tutoriel sur la dernière étape');
  await root.locator('[data-act="rules"]').click(); await page.waitForTimeout(250);
  t.ok((await title(page)).includes('Règles complètes'), 'lien Règles complètes depuis Découvrir');
  await closeLayer(page);
  await page.locator(HOME).waitFor({ state: 'visible', timeout: 5000 });
  await openFromHome(page, 'discovery');
  await page.locator(`${LAYER} [data-act="discoverystep"][data-i="5"]`).first().click(); await page.waitForTimeout(120);
  await page.locator(`${LAYER} [data-act="tutorial"]`).click(); await page.waitForTimeout(300);
  t.ok(await page.locator('.training-hub').isVisible(), 'Passer au tutoriel ouvre le centre d’apprentissage');
  await closeLayer(page);
});

// ------------------------------------------------------------------ TRAINING HUB
test('traininghub', async (page, t) => {
  await openFromHome(page, 'traininghub');
  t.ok((await title(page)).includes('Tutoriel interactif'), 'page Tutoriel interactif');
  const mods = ['first-steps', 'attack', 'defense', 'abilities', 'technology', 'full-game'];
  t.ok((await page.locator('.training-hub-list [data-act="trainingmodule"]').count()) === 6, '6 modules listés');
  for (const id of mods) {
    const cardBtn = page.locator(`.training-hub-list [data-act="trainingmodule"][data-id="${id}"]`);
    await cardBtn.click();
    await page.locator('#tech37-training').waitFor({ state: 'visible', timeout: 8000 });
    t.ok((await page.evaluate(() => document.body.dataset.trainingStep || '')).length > 0, 'module lancé ' + id);
    const exit = page.locator('#tech37-training button[data-act$="trainingexit"]').first();
    await exit.click();
    await page.locator('.training-hub').waitFor({ state: 'visible', timeout: 8000 });
    t.ok(await page.locator('.training-hub').isVisible(), 'retour au centre après ' + id);
  }
  await closeLayer(page);
});

// ------------------------------------------------------------------ RULES
test('rules', async (page, t) => {
  await openFromHome(page, 'rules');
  t.ok((await title(page)).includes('Règles complètes'), 'page Règles complètes');
  const root = page.locator(LAYER).last();
  const ds = root.locator('details');
  const n = await ds.count();
  t.ok(n >= 5, 'rubriques du manuel présentes');
  for (let i = 0; i < n; i++) {
    const d = ds.nth(i), sum = d.locator('summary').first();
    if (!(await sum.isVisible().catch(() => false))) continue;
    const was = await d.evaluate(el => el.open);
    await sum.click(); await page.waitForTimeout(45);
    t.ok((await d.evaluate(el => el.open)) === !was, 'rubrique bascule ' + i);
  }
  for (const [act, selector] of [['discovery', '.tech31-discovery'], ['tutorial', '.training-hub'], ['guide', '.tg-intro'], ['unitcolors', '.unit-color-charter']]) {
    await root.locator(`[data-act="${act}"]`).first().click(); await page.waitForTimeout(280);
    t.ok(await page.locator(selector).isVisible(), 'lien manuel ' + act);
    await closeLayer(page);
    await page.locator(HOME).waitFor({ state: 'visible', timeout: 5000 });
    await openFromHome(page, 'rules');
  }
  await closeLayer(page);
});

// ------------------------------------------------------------------ SETTINGS
test('settings', async (page, t) => {
  await openFromHome(page, 'settings');
  t.ok((await title(page)).includes('Réglages'), 'page Réglages');
  const root = () => page.locator(LAYER).last();
  const pref = (key, value) => root().locator(`[data-act="setpref"][data-key="${key}"][data-value="${value}"]`);
  for (const [key, values] of [['theme', ['system', 'dark', 'light']], ['layout', ['compact', 'normal', 'comfort']], ['text', ['normal', 'large', 'xlarge']], ['animSpeed', ['fast', 'normal', 'cinematic']]]) {
    const initial = await root().locator(`[data-act="setpref"][data-key="${key}"][aria-pressed="true"]`).first().getAttribute('data-value');
    for (const v of values) {
      await pref(key, v).click(); await page.waitForTimeout(120);
      t.ok((await pref(key, v).getAttribute('aria-pressed')) === 'true', `${key}=${v} sélectionné`);
    }
    await pref(key, initial).click(); await page.waitForTimeout(120);
    t.ok((await pref(key, initial).getAttribute('aria-pressed')) === 'true', `${key} restauré`);
  }
  for (const key of ['contrast', 'haptics', 'effects']) {
    const cur = root().locator(`[data-act="setpref"][data-key="${key}"]`).first();
    const val = await cur.getAttribute('data-value');
    await cur.click(); await page.waitForTimeout(140);
    const next = await root().locator(`[data-act="setpref"][data-key="${key}"]`).first().getAttribute('data-value');
    t.ok(next !== val, `${key} bascule`);
    await root().locator(`[data-act="setpref"][data-key="${key}"]`).first().click(); await page.waitForTimeout(140);
    t.ok((await root().locator(`[data-act="setpref"][data-key="${key}"]`).first().getAttribute('data-value')) === val, `${key} restauré`);
  }
  // Boutons audio et curseurs
  for (const prefix of ['Son :', 'Effets sonores :', 'Musique :', 'Ambiance :', 'Spatialisation :', 'Survol :']) {
    const b = root().locator('button', { hasText: prefix }).first();
    t.ok(await b.count() === 1, 'bouton audio ' + prefix);
    const before = (await b.innerText()).trim();
    await b.click(); await page.waitForTimeout(100);
    const after = (await root().locator('button', { hasText: prefix }).first().innerText()).trim();
    t.ok(after !== before, 'bouton audio bascule ' + prefix);
    await root().locator('button', { hasText: prefix }).first().click(); await page.waitForTimeout(100);
  }
  const testAudio = root().locator('button[data-audio-test]').first();
  if (await testAudio.count()) { await testAudio.click(); await page.waitForTimeout(100); t.ok(true, 'bouton Tester l’ambiance tactique cliqué'); }
  for (const [id, outId] of [['techAudioVolume', 'techAudioValue'], ['techMusicVolume', 'techMusicValue'], ['techAmbientVolume', 'techAmbientValue']]) {
    const input = root().locator('#' + id);
    t.ok(await input.count() === 1, 'curseur ' + id + ' présent');
    const before = await input.inputValue();
    await input.evaluate(el => { el.value = String(Number(el.value) > 50 ? 25 : 75); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); });
    await page.waitForTimeout(120);
    t.ok((await input.inputValue()) !== before, 'curseur ' + id + ' modifié');
    await input.evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }, before);
    await page.waitForTimeout(80);
  }
  // Confirmations de combat Oui/Non
  for (const group of ['attack', 'defense']) {
    const btns = root().locator(`[data-act="combatconfirm"][data-confirm="${group}"]`);
    t.ok(await btns.count() === 2, '2 options confirmation ' + group);
    await btns.nth(1).click(); await page.waitForTimeout(160);
    t.ok((await root().locator(`[data-act="combatconfirm"][data-confirm="${group}"][data-value="false"]`).getAttribute('aria-pressed')) === 'true', 'confirmation ' + group + ' = Non');
    await root().locator(`[data-act="combatconfirm"][data-confirm="${group}"][data-value="true"]`).click(); await page.waitForTimeout(160);
    t.ok((await root().locator(`[data-act="combatconfirm"][data-confirm="${group}"][data-value="true"]`).getAttribute('aria-pressed')) === 'true', 'confirmation ' + group + ' = Oui');
  }
  // Bouton Qualité depuis les réglages
  await root().locator('[data-act="quality"]').click(); await page.waitForTimeout(300);
  t.ok(await page.locator('.qa-catalog-overlay').isVisible(), 'catalogue qualité ouvert depuis Réglages');
  await page.locator('.qa-catalog-overlay .modal-close-x').click(); await page.waitForTimeout(200);
  t.ok(await root().isVisible(), 'Réglages toujours affiché après fermeture du catalogue');
  await closeLayer(page);
});

// ------------------------------------------------------------------ QUALITY CATALOG
test('quality', async (page, t) => {
  await page.locator('.home-info-tools [data-act="quality"]').click();
  await page.locator('.qa-catalog-overlay').waitFor({ state: 'visible', timeout: 6000 });
  const overlay = page.locator('.qa-catalog-overlay');
  t.ok((await overlay.locator('.qa-catalog-modal h2').innerText()).includes('Qualité & développement'), 'titre catalogue');
  const inspectCatalog=()=>overlay.evaluate(o=>({count:o.querySelectorAll('.qa-test').length,label:o.querySelector('#qaTestCount')?.textContent,pages:[...o.querySelectorAll('[data-qa-page-info]')].map(e=>e.textContent),ids:[...o.querySelectorAll('.qa-test')].slice(0,3).map(e=>e.dataset.qaId)}));
  console.log('CATALOG before',JSON.stringify(await inspectCatalog()));
  await page.waitForFunction(()=>{const o=document.querySelector('.qa-catalog-overlay');return o?.querySelectorAll('.qa-test').length===40&&o.querySelector('#qaTestCount')?.textContent.includes('1–40 sur 849')},null,{timeout:5000}).catch(()=>{});
  console.log('CATALOG after',JSON.stringify(await inspectCatalog()));
  const all = await overlay.locator('.qa-test').count();
  t.ok(all === 40 && (await overlay.locator('#qaTestCount').textContent()).includes('1–40 sur 849'), '40 entrées visibles sur 849 au total');
  await overlay.locator('[data-qa-page="1"]').first().click();
  t.ok((await overlay.locator('#qaTestCount').textContent()).includes('41–80 sur 849'), 'page suivante du catalogue');
  await overlay.locator('[data-qa-page="-1"]').first().click();
  t.ok((await overlay.locator('#qaTestCount').textContent()).includes('1–40 sur 849'), 'page précédente du catalogue');
  const firstFileSummary = overlay.locator('.qa-file summary').first();
  if(await overlay.locator('.qa-file').first().evaluate(el=>el.open)){await firstFileSummary.click();t.ok(await overlay.locator('.qa-file').first().evaluate(el=>!el.open),'fichier replie');}await firstFileSummary.click(); await page.waitForTimeout(100);
  t.ok(await overlay.locator('.qa-file').first().evaluate(el => el.open === true), 'fichier de tests déplié');
  const firstTest = overlay.locator('.qa-test summary').first();
  if (await firstTest.isVisible().catch(() => false)) { await firstTest.click(); await page.waitForTimeout(80); }
  const input = overlay.locator('#qaTestSearch');
  await input.fill('V6-WEB-116'); await page.waitForTimeout(180);
  t.ok((await overlay.locator('.qa-test:not([hidden])').count()) === 1 && await overlay.locator('.qa-test[data-qa-id="V6-WEB-116"]').count()===1 && (await overlay.locator('.qa-test').innerText()).includes('238 assets'), 'recherche du contrôle 238 assets par identifiant canonique');
  await input.fill('zzzz-introuvable'); await page.waitForTimeout(180);
  t.ok((await overlay.locator('.qa-test:not([hidden])').count()) === 0, 'recherche catalogue sans résultat');
  await input.fill(''); await page.waitForTimeout(180);
  t.ok((await overlay.locator('.qa-test:not([hidden])').count()) === all, 'effacement recherche catalogue restaure ' + all + ' tests');
  await overlay.locator('.modal-close-x').click(); await page.waitForTimeout(200);
  t.ok(!(await overlay.isVisible().catch(() => false)), 'catalogue qualité refermé');
});

// ------------------------------------------------------------------ UNIT COLORS
test('unitcolors', async (page, t) => {
  await page.locator('.home-info-tools [data-act="unitcolors"]').click();
  await page.locator('.unit-color-charter').waitFor({ state: 'visible', timeout: 6000 });
  const root = page.locator(LAYER).last();
  t.ok((await root.innerText()).includes('Charte des couleurs'), 'page Charte des couleurs');
  t.ok((await root.locator('button, [role="button"]').count()) >= 1, 'contrôles présents dans la charte');
  await closeLayer(page);
});

// ------------------------------------------------------------------ IN GAME + LEGAL
test('ingame', async (page, t) => {
  page.on('dialog', d => d.accept());
  // Démarrer une partie
  await openFromHome(page, 'new');
  await page.locator(`${LAYER} [data-act="faction"][data-id="helios"]`).click();
  await page.locator(`${LAYER} [data-act="start"]`).click();
  await page.waitForFunction(() => document.querySelector('#handSection .card'), null, { timeout: 15000 });
  await page.waitForTimeout(450);
  t.ok(await page.locator('#game').isVisible(), 'partie lancée');
  // En-tête : bascule des effets
  const fx = page.locator('#effectsBtn'); const f0 = (await fx.innerText()).trim();
  await fx.click(); await page.waitForTimeout(100); t.ok((await fx.innerText()).trim() !== f0, 'Effets bascule en partie'); await fx.click();
  // Modales accessibles depuis l'en-tête en partie
  for (const [act, selector] of [['settings', '.settings-grid'], ['codex', '.encyclopedia'], ['rules', '.tech31-manual'], ['builder', '.builder-toolbar']]) {
    await page.locator(`header [data-act="${act}"]`).first().click(); await page.waitForTimeout(280);
    t.ok(await page.locator(selector).last().isVisible(), 'en-tête ' + act + ' ouvre ' + selector);
    await closeTopModal(page);
    await page.waitForFunction(() => !document.querySelector('.wrap').inert && document.querySelector('#game').getClientRects().length > 0, null, { timeout: 5000 });
    t.ok(await page.locator('#game').isVisible(), 'retour en partie après fermeture ' + act);
  }
  // Accueil -> Continuer ma partie
  await page.locator('header [data-act="home"]').first().click(); await page.waitForTimeout(300);
  t.ok(await page.locator(HOME).isVisible(), 'Accueil ouvre le menu');
  await page.locator(`${HOME} [data-act="resume"], .home-resume[data-act="resume"]`).first().click(); await page.waitForTimeout(350);
  t.ok(await page.locator('#game').isVisible(), 'Continuer ma partie revient au jeu');
  // Toggles de phase, main et énergie
  for (const [sel, attr, label] of [['#phaseCollapseToggle', 'aria-expanded', 'phase']]) {
    const b = page.locator(sel); t.ok(await b.count() === 1, 'bouton ' + label + ' présent');
    const v0 = await b.getAttribute(attr); await b.click(); await page.waitForTimeout(160);
    const v1 = await b.getAttribute(attr); t.ok(v1 !== v0, 'bouton ' + label + ' bascule');
    await b.click(); await page.waitForTimeout(160);
  }
  t.ok(await page.locator('#handHintToggle').count() === 0, 'aucune flèche inutile dans le titre de la main');
  const energyToggle = page.locator('#ux2bEnergyToggle');
  if (await energyToggle.count() && await energyToggle.isVisible()) {
    const e0 = await energyToggle.getAttribute('aria-expanded');
    await energyToggle.click(); await page.waitForTimeout(160);
    t.ok((await energyToggle.getAttribute('aria-expanded')) !== e0, 'détails de l’énergie basculent');
    await energyToggle.click(); await page.waitForTimeout(160);
  }
  // Tri de la main
  const sorts = page.locator('[data-act="handsort"]');
  t.ok((await sorts.count()) === 4, '4 boutons de tri de la main');
  for (let i = 0; i < 4; i++) {
    await page.locator('[data-act="handsort"]').nth(i).click(); await page.waitForTimeout(100);
    t.ok((await page.locator('[data-act="handsort"][aria-pressed="true"]').count()) === 1, 'tri main ' + i);
  }
  // Fiche de carte et capacité
  const inspect = page.locator('[data-act="inspecthand"]:visible').first();
  await inspect.click(); await page.waitForTimeout(250);
  t.ok(await page.locator('.info-card-modal').or(page.locator('.info-card-close-top')).first().isVisible(), 'fiche de carte ouverte');
  await closeTopModal(page);
  await page.waitForFunction(() => !document.querySelector('.wrap').inert, null, { timeout: 5000 });
  const abil = page.locator('[data-act="abilityinfo"]:visible').first();
  if (await abil.count()) {
    await abil.click(); await page.waitForTimeout(250);
    t.ok(await page.locator('.ability-info-dialog, #abilityInfoTitle').first().isVisible(), 'fiche de capacité ouverte');
    await closeTopModal(page);
    await page.waitForFunction(() => !document.querySelector('.wrap').inert, null, { timeout: 5000 });
  }
  // Nouvelle main
  const mull = page.locator('[data-act="mulligan"]:visible');
  if (await mull.count()) { await mull.first().click(); await page.waitForTimeout(250); t.ok(await page.locator('#game').isVisible(), 'Nouvelle main exécutée'); }
  // Passer au combat puis retour
  if (await page.locator('[data-act="combat"]:visible').count()) {
    await page.locator('[data-act="combat"]:visible').click(); await page.waitForTimeout(300);
    t.ok(await page.locator('[data-act="backattack"], [data-act="attack"]').first().isVisible(), 'phase de déclaration des attaquants');
    const back = page.locator('[data-act="backattack"]:visible');
    if (await back.count() && !(await back.isDisabled().catch(() => true))) { await back.click(); await page.waitForTimeout(250); t.ok(await page.locator('[data-act="combat"]:visible').count() > 0, 'retour phase principale I'); }
  }
  // Fin de tour : Annuler puis Confirmer
  const qe = page.locator('[data-act="quickend"]:visible');
  if (await qe.count()) {
    await qe.first().click(); await page.waitForTimeout(250);
    t.ok(await page.locator('#modal').innerText().then(x => x.includes('Terminer mon tour')), 'confirmation de fin de tour');
    const cancel = page.locator('#modal [data-act="cancelquickend"]');
    t.ok(await cancel.isVisible(), 'bouton Annuler fin de tour');
    await cancel.click(); await page.waitForTimeout(200);
    t.ok((await page.locator('#modal').getAttribute('class')).includes('hidden') || await page.locator('#modal').isHidden(), 'modale fermée');
    // Confirmer réellement
    await page.locator('[data-act="quickend"]:visible').first().click(); await page.waitForTimeout(250);
    await page.locator('#modal [data-act="confirmquickend"]').click();
    try {
      await page.waitForFunction(() => {
        if (!document.getElementById('modal').classList.contains('hidden')) return false;
        for (const sel of ['[data-act="combat"]:not([disabled])', '[data-act="resolve"]:not([disabled])', '[data-act="autoblock"]:not([disabled])', '[data-act="resolveReact"]:not([disabled])']) {
          const b = document.querySelector(sel);
          if (b && b.getClientRects().length > 0) return true;
        }
        return false;
      }, null, { timeout: 30000, polling: 100 });
    } catch (e) {
      console.log('DEBUG_QE', JSON.stringify(await page.evaluate(() => ({ modal: document.getElementById('modal').className, kind: document.getElementById('modal').dataset.kind, combat: !!document.querySelector('[data-act="combat"]'), countCombat: document.querySelectorAll('[data-act="combat"]').length, acts: [...document.querySelectorAll('#game button[data-act], #actionsSection button[data-act]')].filter(b=>b.getClientRects().length).map(b=>b.dataset.act + ':' + b.innerText.slice(0,18)), phaseText: [...document.querySelectorAll('.phase-title,.turn-compact,.phase')].map(e=>e.innerText.replace(/\s+/g,' ').slice(0,100)).slice(0,3), toast: document.getElementById('toast').innerText, turnNotice: document.getElementById('turnNotice').className, hand: document.querySelectorAll('#handSection .card').length, body: document.body.innerText.slice(-280) }))));
      throw e;
    }
    t.ok(await page.locator('#game').isVisible(), 'fin de tour confirmée, retour au tour suivant');
  }
  // Liens légaux en bas de page (accessibles hors modale)
  for (const [act, heading] of [['legal', 'Centre juridique'], ['privacy', 'Politique de confidentialité'], ['terms', 'Conditions générales'], ['credits', 'Crédits & licences'], ['sales', 'CGV']]) {
    const link = page.locator(`[data-act="${act}"]`).first();
    await link.scrollIntoViewIfNeeded(); await link.click(); await page.waitForTimeout(280);
    t.ok(await page.locator('#modal h1').first().innerText().then(x => x.includes(heading)).catch(() => false), 'page légale ' + act);
    await closeTopModal(page);
    await page.waitForFunction(() => !document.querySelector('.wrap').inert, null, { timeout: 5000 });
  }
});

(async () => {
  const browser = await firefox.launch({headless:true});
  const all = [];
  let failed = 0;
  for (const profile of PROFILES) {
    if (process.env.ONLY_PROFILE && profile.name !== process.env.ONLY_PROFILE) continue;
    for (const testCase of TESTS) {
      if (process.env.ONLY_TEST && testCase.name !== process.env.ONLY_TEST) continue;
      const t = makeChecker();
      const ctx = await browser.newContext({ viewport: profile.viewport, colorScheme: profile.scheme, ...profile.opts });
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push('PAGEERR ' + e.message));
      page.on('console', m => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) errors.push('CONSOLE ' + m.text()); });
      let status = 'OK', err = null;
      try {
        await gotoHome(page);
        await testCase.fn(page, t);
        if (errors.length) throw new Error('Erreurs JS: ' + errors.join(' | '));
      } catch (e) {
        status = 'FAIL'; err = String(e.message || e).slice(0, 500); failed++;
      }
      all.push({ profile: profile.name, test: testCase.name, status, checks: t.checks, error: err, errors });
      console.log(status.padEnd(4), profile.name.padEnd(9), testCase.name.padEnd(12), 'checks=' + String(t.checks).padStart(3), err ? 'ERR ' + err : '');
      await ctx.close();
    }
  }
  await browser.close();
  const out = { date: new Date().toISOString(), base: BASE, profiles: PROFILES.map(p => p.name), total: all.length, passed: all.filter(x => x.status === 'OK').length, failed, checks: all.reduce((n, x) => n + x.checks, 0), results: all };
  fs.writeFileSync(path.join(process.env.QA_REPORT_DIR || require('node:os').tmpdir(), 'tests_pages_controles_resultats.json'), JSON.stringify(out, null, 2));
  console.log(`\nPAGES CONTROLES — ${out.passed}/${out.total} parcours OK, ${out.checks} vérifications, échecs=${out.failed}`);
  if (out.failed) process.exit(1);
})();
