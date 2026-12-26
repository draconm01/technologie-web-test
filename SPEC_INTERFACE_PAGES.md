# TECHNOLOGIE — Spécification du socle d'interface et de normalisation des pages

Version 1.8 — 26 décembre 2026. Ce document formalise le contrat commun aux pages de l'application, les vagues de normalisation 1 à 5 (socle, actions, consultation, plateau/main, gestion/multijoueur), la page multijoueur dédiée, l’accès aux Règles, à l’Encyclopédie et aux fiches depuis cette page, l’inspection des cartes et unités en ligne, le mode plein écran/immersif en ligne, la réutilisation du terrain du jeu simple et le résumé de fin de partie. Il ne modifie aucune règle de jeu, sauvegarde, ni le protocole en ligne.

## 1. Objet et non-objectifs

**Objet** : rendre explicites les zones, tokens, couches, champs, états et règles d'accessibilité partagés par toutes les pages, puis faire converger leur présentation vers ce socle.

**Non-objectifs** : refonte graphique, changement de framework, modification du moteur autoritaire, du catalogue officiel de tests ou des règles d'équilibrage.

## 2. Inventaire des surfaces

| Surface | Conteneur / point d'entrée | Fermeture |
|---|---|---|
| Accueil | `.home-modal` / `.home-menu` | Accueil permanent (pas de croix de fermeture) |
| Pages secondaires (Nouvelle partie, Guide, Encyclopédie, Atelier, Sauvegardes, Découvrir, Tutoriels, Règles, Réglages, Charte des couleurs) | `.home-secondary-layer .secondary-page-modal` | croix `.modal-close-x` |
| Encyclopédie — fiche détaillée | `.encyclopedia.codex-detail` | `codexback` puis `codexhome` |
| Qualité & développement | `.qa-catalog-overlay .qa-catalog-modal` | croix `.modal-close-x` |
| Panneau en ligne | `#onlineOverlay` | `.online-close-x` |
| Confirmation d'attaque/défense/fin de tour | `#modal .attack-dialog` | `cancel*` / boutons dédiés |
| Fiche de carte / capacité | `#modal .info-card-modal`, `.ability-info-dialog` | `.modal-close-x` / boutons dédiés |
| Plateau de jeu | `#game` dans `.wrap` | en-tête Accueil / Nouvelle partie |
| Tutoriels interactifs | `#tech37-training` + cibles | bouton Quitter/Terminer du panneau |
| Pages légales | `#modal .legal-doc` | croix `.modal-close-x` |

## 3. Tokens (`style#ui-normalisation-pages`)

### Espacement et formes
- Espacements : `--ui-space-1` 4 px, `--ui-space-2` 8 px, `--ui-space-3` 12 px, `--ui-space-4` 16 px, `--ui-space-5` 24 px.
- Rayons : `--ui-radius-sm` 8 px, `--ui-radius-md` 10 px, `--ui-radius-lg` 12 px, `--ui-radius-modal` 18 px.
- Rayons de consultation : `--ui-surface-radius` 12 px (tuiles), `--ui-details-radius` 12 px (listes dépliables).
- Cible tactile : `--ui-tap-min` **44 px**. La croix de fermeture `.modal-close-x` a une cible minimale 44×44 px.
- Police d'interface : `--ui-font-ui` (`system-ui, -apple-system, "Segoe UI", sans-serif`).

### Actions et boutons (vague 2)
- `--ui-control-radius` 10 px, `--ui-control-min-h` **44 px**, `--ui-control-font-size` 12 px, `--ui-control-font-weight` 800.
- `.btn`, `.online-btn`, boutons qualité : hauteur minimale 44 px, rayon 10 px, transition uniforme (désactivée en `prefers-reduced-motion`).
- `.home-info-tools-link` (Accueil) : 44 px minimum, rayon 10 px.
- `.tg-pick` (Guide des factions) : 44 px minimum, rayon 10 px.
- `.builder .counter button` (+/− Atelier) : **44×44 px**, rayon 8 px.
- `.codex-card-action` : 44 px minimum.
- `.hand-controls .btn` (tri de main) : 34 px visuels conservés, cible tactile 44 px via pseudo-élément `::after`.
- Surcharges héritées retirées : sélecteurs morts `.topbar`, `.toolbar`, `.game-toolbar`, `.bottom-nav`, `.nav-bottom`, `.home-return`, `.deck-builder`, `.ency-filter`, `.ency-tab` (21 sélecteurs, 13 `!important`) ; malgré l'ajout de la vague 2, le HTML final perd 651 octets.

### Composants de consultation (vague 3)
- Onglets et filtres Encyclopédie `.codex-faction`, `.codex-filter` : hauteur ≥ 44 px, rayon 10 px, texte 12 px (l'override mobile à 10 px est retiré).
- Tuiles `.codex-card`, `.tg-faction`, `.tuc-faction`, `.training-hub-card` : rayon 12 px (`--ui-surface-radius`) ; `.codex-card-action` conserve des coins inférieurs à 12 px.
- Listes dépliables `.tg-term`, `.tech31-manual-group`, `.qa-file`, `.qa-test` : rayon 12 px (`--ui-details-radius`) ; résumés `.tg-term summary`, `.tech31-manual details > summary`, `.qa-catalog-overlay details > summary` : hauteur ≥ 44 px, curseur pointeur ; `.tg-term summary` rayon 10 px.
- Étapes illustrées Découvrir `.tech31-step` : **44×44 px**.
- Sommaire du Guide `.tg-jumps a` : boîte flexible centrée, hauteur ≥ 44 px, rayon 10 px ; le clic effectue un saut interne sans modifier l'URL ni fermer la page (le gestionnaire `popstate` ne détourne plus le lien).
- Actions Charte : `.tg-tools-row .btn` (Guide) et `.codex-heading > .btn` (Encyclopédie) ≥ 44 px via `.btn` ; les surcharges héritées de 38 px / 36 px et de texte 10 px sont retirées.
- Ancres de la Charte `.tuc-anchor` : rayon 10 px.
- Surcharges héritées retirées : 4 `!important` (`.encyclopedia .codex-faction`, `.encyclopedia .codex-heading > .btn` ×2, `.tg-tools-row .btn`) et 7 rayons dupliqués (`.codex-faction`, `.codex-filter`, `.encyclopedia .codex-card`, `.tg-jumps a`, `.tg-term`, `.tech31-manual-group`, `.qa-file`/`.qa-test`). Aucun tableau HTML statique n'existe dans le produit : les consultations reposent sur des grilles, listes, tuiles et listes dépliables.

### Plateau, main, barres d'action et modales de partie (vague 4)
- Toutes les cibles visibles du plateau, de la main, de l'en-tête et de la navigation rapide atteignent au moins 44 px (taille réelle ou pseudo-élément d'extension).
- **Barre d'action** `.card-action-bar` : panneau rayon `--ui-surface-radius` 12 px sur bureau et mobile ; boutons `.btn` et `.card-action-mini` à `--ui-control-min-h` 44 px, rayon `--ui-control-radius` 10 px. Les hauteurs héritées 30/32/36/38/42/44 px et les 4 rayons dupliqués du panneau ont été retirés.
- **Main** : `.card-info-control` (Fiche) conserve une cible 44×44 px nommée « Informations sur … » avec badge visuel 26 px ; `.card-ability-control[data-act="abilityinfo"]` garde son badge visuel de 28 px mais expose une cible tactile ≥ 44×44 px via `::after` centré, avec `aria-label` « Voir la capacité … ». Les boutons de tri `.hand-controls .btn` conservent 34 px visuels et une cible tactile 44 px via `::after` (exception documentée).
- **Flèches de repli** `#phaseCollapseToggle` et `#handHintToggle` : boutons 44×44 px nommés, boîte visuelle 28×28 px et rayon `--ui-control-radius` 10 px.
- **Synthèses d'aide de la main** : `.card-color-guide` et `.energy-help` en rayon 10 px ; leurs résumés cliquables `summary` font au moins 44 px de haut avec rayon 10 px ; `#ux2bEnergyToggle` fait au moins 44 px.
- **Modales de partie** : `.attack-dialog` (fin de tour, confirmation d'attaque/défense), `.info-card-modal`, `.ability-info-dialog` : panneau `--ui-radius-modal` 18 px, boutons ≥ 44 px, boutons `.btn` rayon 10 px, croix de fermeture 44×44 px.
- Navigation basse mobile `.quicknav button` : 46 px de haut, libellés accessibles.
- Surcharges héritées retirées : 6 `!important` (4 `min-height` de `.card-action-mini`/`.card-action-bar .btn` et 2 `border-radius` du panneau) et 4 déclarations de taille/rayon dupliquées ; le compteur `!important` de la source passe de 2 633 à 2 627.

### Gestion et finitions multijoueur (vague 5)
- **Nouvelle partie** : boutons visibles ≥ 44 px et nommés ; choix d'adversaire `.opponent-option` : hauteur minimale 44 px, rayon 10 px (surcharges héritées 40/42 px et rayon 9 px retirées).
- **Sauvegardes** : `#backupImportFile` aligné sur les tokens de champ (hauteur minimale 44 px, rayon 10 px, surface/bordure/texte du thème, nom accessible) ; bouton natif `::file-selector-button` en rayon 10 px (32 px de haut dans la ligne de 44 px) ; règles héritées dupliquées retirées.
- **Réglages** : curseurs `#techAudioVolume`, `#techMusicVolume` portés à **44 px de haut** (cible tactile, piste visuelle inchangée) ; boutons du groupe 44 px / rayon 10 px ; libellés accessibles conservés.
- **Atelier** : champs et sélecteurs 44 px / rayon 10 px ; boutons +/− 44×44 px rayon 8 px (vagues 1/2).
- **Multijoueur** (`online_client.css`) : `.online-check` (ligne cliquable) 44 px avec case 20 px ; `.online-btn-sm` 44 px ; `.online-unit-act` 44 px / rayon 10 px ; `.online-block-opt` 44 px / rayon 10 px ; `.online-base` hauteur minimale 44 px ; champs, sélecteurs, factions et actions en ligne 44 px / rayon 10 px conservés. En thème clair, les boutons de la page en ligne sont exclus des règles génériques de boutons clairs afin de préserver les états propres au multijoueur : faction active en surbrillance (fond teinté, bordure et halo à la couleur de faction), boutons or/danger, cartes et actions de partie.
- **Page multijoueur dédiée (`#multijoueur`)** : `#onlineOverlay` est une page plein écran opaque (aucun panneau flottant : largeur pleine, rayon/bordure/ombre nuls), avec en-tête `.online-page-head` (kicker, titre `h1` « Jouer en ligne », actions **« 📖 Règles »**, **« 📚 Cartes »**, **« ⚙ Réglages »** et **« ← Retour à l’accueil »** à 44 px / rayon 10 px, toutes nommées par `aria-label`) et contenu centré (largeur maximale 1160 px, pleine largeur sur mobile). Toute couche d’interface (Règles, Encyclopédie, fiche de carte/capacité, Réglages) s’ouvre au-dessus de la page en ligne par `openOnlineUiLayer()` : `#onlineOverlay` passe temporairement à z-index 9000 sous `#modal` 10000, reçoit `.online-under-settings` et `inert`, `html.online-layer-open` masque le fond `.home-modal`, puis un observateur DOM restaure la page dès que la couche (`.home-secondary-layer` ou `#modal > .modal:not(.home-modal)`) disparaît ou que `#modal` est masqué. Échap ferme d’abord la couche puis la page en ligne. L’ouverture depuis l’accueil pousse une entrée d’historique et met l’URL à `#multijoueur` ; l’accès direct `index.html#multijoueur` ouvre la page ; le bouton Retour, Échap ou le retour navigateur ferment la page et retirent le hash. Pendant l’ouverture : `role="region"` sans `aria-modal`, `.wrap` en `inert`, défilement `html/body` verrouillé et défilement propre de la page en ligne ; tout est restauré à la fermeture. `window.TECHNOLOGIE_UI` expose hors frontière du moteur encapsulé : `openSettings`, `rules`, `codexOpen`, `openCardInfo` (le moteur reste inchangé).
- **Terrain du jeu simple réutilisé en ligne** : en partie, le rendu en ligne utilise les mêmes composants visuels que la partie simple : `.stats` (résumés de base), `.phase` (bandeau de tour et actions), `.battlefield` avec `.base-station` (illustration de base, `--base-accent`/`--base-bg`), zones `.belt`/`.creatures`, cartes d’unité `.card.smallcard.terrain-card` (illustrations `thumb-*`, coût, type, description, badges de capacité, pied) et main `.hand` / `.hand-slot .card.online-card` (cartes illustrées du jeu simple, états sélectionné/indisponible). Les titres de zones d’unités `.belt-title` (« VOS UNITÉS … », « NON ENGAGÉES … », « UNITÉS ENNEMIES … ») sont masqués (`display:none`) sur le terrain simple comme sur le terrain multijoueur. Les actions conservent les mêmes `data-online-action` (carte ciblée ou attaquant sélectionné au clic sur la carte de terrain, boutons de phase, blocage, réaction). Les classes `.online-side.is-you` et `.online-card[data-index]` restent des crochets de test. En thème clair, les boutons de `#onlineOverlay` sont exclus des règles génériques par `:not(:where(#onlineOverlay *))` (spécificité nulle) afin de ne pas perturber les autres boutons clairs ni les états actifs des pages existantes.
- Surcharges héritées retirées : 3 `!important` (`.opponent-option` 42/40 px et rayon 9 px) ; le compteur `!important` de la source passe de 2 627 à **2 624**.

### Finitions multijoueur (v1.7)
- **Inspection des cartes et unités en ligne** : chaque emplacement de carte en main (`.online-hand-slot`) et chaque unité du terrain (`.online-unit`) porte un bouton ⓘ `.online-inspect-btn` de **44×44 px** (badge visuel 28×28 px, `z-index` local 8, nom accessible « Informations sur <carte> », `data-online-action="inspect-hand"` avec `data-index`, ou `inspect-unit` avec `data-side`/`data-uid`). Le bouton ouvre la fiche de carte/capacité existante (`#modal .info-card-modal`) au-dessus de la partie, sans quitter la partie ni modifier son état ; pour une unité déployée, la fiche reçoit son état courant (PV courants/max et attaque courante) via le paramètre optionnel `unit` de `TECHNOLOGIE_UI.openCardInfo` ; les emplacements sont `position: relative`. Un **clic long** (550 ms, tolérance de déplacement 10 px, souris ou tactile) sur la carte elle-même déclenche la même fiche ; le relâchement n’envoie aucune action de jeu et le clic résiduel est neutralisé (drapeau remis à zéro à la fermeture de la couche ou au pointeur suivant).
- **Accessibilité du terrain en ligne** : `.online-status` porte `role="status"`, `aria-live="polite"` et `aria-atomic="true"` ; les cartes sans action (unités non ciblables) sont retirées de l’ordre de tabulation (`tabindex="-1"`, `aria-disabled="true"`). Après chaque `render()`, le focus clavier est restauré sur l’élément équivalent (identifiant ou descripteur stable `data-online-action` + index/côté/uid/carte/faction) ; si l’élément a disparu (fin de tour, carte jouée), le focus revient sur le statut de tour (`.online-status`, `tabindex="-1"`, contour visible). Le focus reste ainsi dans la page et le changement d’état est annoncé.
- **Résumé de fin de partie** : `.online-result` affiche `.online-result-stats` (grille de 6 métriques : tours, dégâts infligés, dégâts subis, cartes jouées, unités déployées, attaques déclarées ; 3 colonnes sur bureau, 2 sur mobile, cartes de statistiques adaptées au thème clair). Les statistiques sont calculées localement dans `local.matchStats` à partir des deltas de PV et des actions du joueur (`recordCardPlay` pour `play-card`/`target-unit`/`target-base`, incrément sur `declare-attack`, suivi des unités déployées), sans aucune modification du Worker, du protocole ni du moteur. Elles sont conservées dans `sessionStorage` sous la clé `technologie.online.matchStats.v1` (associée au code du salon) afin de survivre à une reconnexion/rechargement, et réinitialisées à l’entrée d’un nouveau salon ou d’une nouvelle partie ; `window.TECHNOLOGIE_ONLINE.getState().matchStats` expose une copie de ces statistiques pour les tests.

### Mode plein écran en ligne (v1.8)
- **Bouton** : `.online-fullscreen-btn` (`.btn.sm`, 44×44 px minimum, rayon 10 px) dans `.online-meta-actions` de la barre de partie `.online-game-meta`, à côté de « Quitter ». Action `data-online-action="toggle-fullscreen"`, `aria-pressed` et `aria-label` explicites, libellé « Plein écran » / « Quitter le plein écran ». Le bouton n’est présent qu’en partie active (masqué quand `phase === 'finished'`, la fin de partie rétablissant automatiquement l’affichage normal).
- **Disposition immersive (`html.online-immersive`)** : la page d’en-tête `.online-page-head`, les statistiques redondantes `.online-stats`, le journal/pile `.online-game-lower`, le pied `.online-card-box` et `.online-result` sont masqués. Le panneau occupe `100dvh` (marges de zone sûre), la barre de partie devient une ligne compacte (statut + actions, ligne des joueurs masquée), le terrain est une colonne flexible : phase compacte (actions 44 px sur une ligne défilante), barre de ciblage, champ de bataille en grille à deux rangées (bases dans une colonne de 108 px, ceintures d’unités à droite, ligne centrale de 16 px), puis titre de main (15 px) et main horizontale de 112 px (96 px si hauteur ≤ 480 px). Les cartes de main deviennent compactes (emplacement 206 px, carte ≤ 110 px : illustration 46×36 px, titre/type/statistiques, bouton ⓘ 44×44 px conservé) et les unités du champ également (emplacement 188 px, carte ≤ 104 px, 86 px en hauteur courte, illustration 44×36 px, coût/statut en pastilles, bouton ⓘ 44×44 px conservé). Les cibles tactiles restent ≥ 44 px ; le focus visible utilise un contour interne de 2 px.
- **Conditions** : le mode compact n’est appliqué qu’en partie active, en orientation paysage, pour une fenêtre d’au moins 560×320 px et avec le texte d’interface à la taille normale (les classes `ui-text-large` / `ui-text-xlarge` le désactivent pour ne pas réduire les textes agrandis). Sur mobile ou petit écran portrait, le bouton explique pourquoi le mode compact n’est pas activé ; sur bureau, une fenêtre trop étroite ou portrait replie l’affichage sans perdre l’intention (le mode se rétablit au retour en paysage large) et un message « Espace insuffisant… » est affiché si le clic n’aboutit pas.
- **Plein écran natif mobile** : sur appareil mobile (`Android|iPhone|iPad|iPod`, ou iPadOS `MacIntel` avec points tactiles), l’activation demande immédiatement `document.documentElement.requestFullscreen()` puis `screen.orientation.lock('landscape')` dans le geste utilisateur (échecs tolérés avec message). La sortie libère le verrouillage d’orientation et le plein écran natif uniquement s’ils ont été demandés par le mode ; une sortie manuelle du plein écran natif (`fullscreenchange`) annule le mode. Les événements `resize`, `orientationchange` et `visualViewport.resize` réévaluent la disposition. La position de défilement de la page en ligne est mémorisée puis restaurée à la sortie du mode.
- **Clavier et couches** : Entrée/Espace sur le bouton active le mode et le focus reste sur le bouton ; Échap ferme d’abord une couche ouverte (Règles, Encyclopédie, fiche, Réglages), puis quitte le mode plein écran, puis ferme la page en ligne. Les couches existantes (fiche de carte, Réglages, etc.) restent au-dessus (`#onlineOverlay` en `inert`, z-index 9000 sous `#modal` 10000) et le plein écran est conservé à leur fermeture ; un changement de taille de texte dans les Réglages est réévalué à la fermeture de la couche. `window.TECHNOLOGIE_ONLINE.getState().immersive` expose `{ wanted, active, ownFullscreen, ownLock }` pour les tests.

### Champs
- Surface : `--ui-field-bg`, bordure `--ui-field-border`, texte `--ui-field-text`, placeholder `--ui-field-placeholder`.
- Mode sombre par défaut : fond `#0a1d2a`, bordure `#456c82`, texte `#e8f7ff`, placeholder `#9fbace`.
- Thème clair (`html[data-theme-effective="light"]`) : fond `#f8fbfd`, bordure `#bfd2dc`, texte `#17384e`, placeholder `#5b7484`.
- Hauteur minimale `--ui-field-min-h` = 44 px ; rayon `--ui-field-radius` = 10 px ; texte 14 px ; padding 10×12 px.

### Échelle z-index
Les valeurs existantes sont conservées pour éviter toute régression, mais deviennent des tokens uniques :

| Token | Valeur | Usage |
|---|---|---|
| `--ui-z-board` | 1 | contenu du plateau |
| `--ui-z-sublayer` | 4 | `.home-secondary-layer` dans l'overlay |
| `--ui-z-modal` | 10000 | `#modal.overlay`, `.overlay` |
| `--ui-z-toast` | 10010 | `#toast` |
| `--ui-z-longpress` | 10020 | `.longpress-zoom` |
| `--ui-z-turn-notice` | 10030 | `#turnNotice` |
| `--ui-z-tutorial` | 11000 | `#tech37-training` |
| `--ui-z-cue` | 11020 | bulles de guidage (`#tech37-*-cue`) |
| `--ui-z-quality` | 2147483000 | `.qa-catalog-overlay` |
| `--ui-z-online` | 2147483600 | `#onlineOverlay` |

Toute nouvelle couche doit réutiliser un de ces tokens ; aucune valeur `z-index` arbitraire n'est admise sans mise à jour de ce tableau.

## 4. Contrat des champs et contrôles de formulaire

Champs normalisés par la vague 1 : `#codexSearch`, `#builderSearch`, `#builderKind`, `#builderSort`, `#qaTestSearch`, `#onlineCodeInput`, plus tout `input[type=search]` ou `select` dans `#modal`/`.qa-catalog-overlay` et `input[type=text]` dans `#onlineOverlay`.

- Même surface, rayon 10 px, hauteur ≥ 44 px, texte 14 px dans les deux thèmes.
- Focus visible : contour 3 px `var(--gold)` décalé de 2 px, commun aux boutons, champs, sélecteurs, `details/summary` et liens.
- Cases à cocher (`#onlineAllowAi`, `#skipAttackConfirmation`, `#skipDefenseConfirmation`) : 20×20 px, `accent-color: var(--cyan)`.
- Curseurs `#techAudioVolume`, `#techMusicVolume` : `accent-color: var(--cyan)`, hauteur minimale 24 px.
- Champ fichier `#backupImportFile` : police héritée, largeur limitée au conteneur.
- **Nom accessible obligatoire** : `aria-label`, `title`, label englobant ou `label[for]` non vide.
- Toute nouvelle recherche ou sélecteur doit utiliser un de ces contrôles ou être ajouté au présent contrat et à `qa/candidat/test_interface_contract.cjs`.

## 5. Contrat de défilement et de guidage

- Bureau : défilement du document ; mobile : conteneur `.wrap` (le document est en `overflow:hidden`).
- Les helpers de tutoriel (`trainingScroller`, `trainingScrollBy`, `trainingFitDelta`) concentrent le choix du conteneur et la marge au-dessus de `.quicknav`.
- Un panneau de tutoriel collant reste la limite haute ; une cible ne doit jamais être sous le panneau ou sous `.quicknav` après stabilisation.
- La fenêtre de réaction (`beginReaction`) ne déclenche pas son défilement fluide lorsqu'un panneau `#tech37-training` est présent.
- Les bulles de guidage sont ancrées au coin du bouton, à l'intérieur de la carte, ou à côté du badge de capacité ; une bulle ne doit pas recouvrir un texte explicatif.
- Toute nouvelle page à défilement interne doit exposer son conteneur réel ou utiliser un helper existant.

## 6. Composants et états

- **Boutons** : `.btn` (secondaire), `.btn.gold` (action principale), `.btn.primary`, `.btn.danger`, `.btn.sm`. Cible tactile minimale 44 px pour les actions principales et les croix.
- **Cartes** : `.card` (main, 3 modes Compact/Normal/Confort), `.terrain-card` (plateau, états `attack-ready`, `target`, `tapped`, `arrival-locked`, `marked`), `.codex` tuiles, `.training-hub-card`, `.online-challenge-item`.
- **Panneaux** : `.glass`, `.setting-card`, `.builder-toolbar`, `.qa-catalog-modal`, `.home-secondary-layer .secondary-page-modal`.
- **États** : sélection via `aria-pressed` / `.active` / `.selected` ; capacité `aria-expanded` ; dialogues `aria-modal="true"` et rôle `dialog` ; arrière-plan `inert` quand une modale est ouverte.
- **Fermeture** : croix unique `.modal-close-x` (44×44, libellé accessible) ; Échap et clic sur le voile quand prévu ; jamais de fermeture implicite d'une page sans retour à l'accueil ou à la page précédente.

## 7. Accessibilité

- Chaque contrôle interactif a un nom accessible et un état lisible (`aria-pressed`, `aria-expanded`, `aria-selected`, `role=option`).
- Focus visible sur tous les contrôles ; le focus est restauré après fermeture d'une modale ou d'un tutoriel. En ligne, il est également restauré après chaque rendu de partie (élément équivalent ou statut de tour).
- L'arrière-plan est inerte pendant une modale (`#modal` / `.wrap`), et redevient actif à la fermeture. En ligne, la page `#onlineOverlay` devient `inert` sous toute couche (Règles, Encyclopédie, fiche, Réglages) et le redevient à sa fermeture.
- Le statut de tour en ligne est une région `role="status"` / `aria-live="polite"` / `aria-atomic="true"`.
- Le bouton de mode plein écran en ligne est nommé et expose `aria-pressed` ; il s’active au clavier (Entrée/Espace) sans perdre le focus, Échap quitte le plein écran avant de fermer la page, et les cibles tactiles du terrain compact restent ≥ 44 px. Le mode compact est refusé lorsque le texte est agrandi (Réglages) afin de préserver la lisibilité choisie.
- Les textes ne doivent pas être masqués par un panneau, une bulle ou la navigation basse aux largeurs testées (390×844, 360×640, 1366×900).

## 8. Vague de normalisation appliquée (socle v1)

| Vague | Périmètre | État |
|---|---|---|
| 0. Contrat | ce document + suite de contrat d'interface | fait |
| 1. Socle | tokens, z-index, champs/recherches/sélecteurs, focus, croix, cases/curseurs | fait |
| 2. Actions | `.btn`, actions du Guide, liens outils Accueil, steppers Atelier, actions Encyclopédie, cible tactile des tris ; nettoyage de surcharges héritées mortes | fait |
| 3. Consultation | Guide (sommaire, onglets, dictionnaire, tuiles), Encyclopédie (onglets, filtres, cartes, actions), Règles/Découvrir (listes, étapes), Charte, Qualité (listes dépliables) ; surcharges héritées retirées | fait |
| 4. Plateau/main | plateau, main, barres d'action, flèches de repli, synthèses d'aide, modales de fin de tour/attaque/fiche de carte ; surcharges héritées retirées | fait |
| 5. Gestion | Nouvelle partie et choix d'adversaire, Atelier, Sauvegardes (champ fichier), Réglages (boutons et curseurs audio 44 px), Qualité | fait |
| 6. Jeu/tutoriels | 6 tutoriels interactifs, panneau et bulles | contrôles validés et audités (30/30 parcours) |
| 7. Multijoueur | page dédiée plein écran `#multijoueur`, accès aux Règles, à l’Encyclopédie, aux Réglages et aux fiches dans l’en-tête et le terrain, terrain et main du jeu simple réutilisés en partie, mode plein écran/immersif en ligne, salon privé, file rapide, défis ouverts | finitions v1.8 faites : cibles 44 px / rayon 10 px, page plein écran, historique, couches Règles/Encyclopédie/fiches/Réglages au-dessus de la page, inspection ⓘ et clic long, focus et statut accessibles, résumé de fin local, mode plein écran compact avec plein écran natif/verrouillage paysage mobile, terrain solo, titres de zones masqués |

## 9. Vérifications obligatoires

- `qa/candidat/test_interface_contract.cjs` : tokens, hiérarchie z-index, styles de champs, actions/boutons 44 px, composants de consultation (onglets, tuiles, listes dépliables, sommaire, étapes), plateau/main/barres d'action/modales de partie, gestion (adversaire, fichier de sauvegarde, curseurs 44 px) et finitions multijoueur (case 44 px, actions unité/blocage/défi 44 px, page dédiée plein écran `#multijoueur`, en-tête 4 actions dont Règles et Cartes, API `TECHNOLOGIE_UI`, ouverture/fermeture des couches Règles et Encyclopédie au-dessus de la page, inertie et historique), labels accessibles, croix, focus et panneau tutoriel (3 profils, 561 vérifications).
- `online-worker/test/ui.e2e.cjs` : partie en ligne réelle sur deux navigateurs ; vérifie le terrain solo réutilisé, le statut `role=status`/`aria-live`, l’ouverture clavier d’une fiche de carte, la fiche d’une unité déployée, l’inspection par clic long sans effet de jeu, la conservation du focus après rendu (fin de tour), le mode plein écran en ligne (bouton 44 px/10 px, disposition compacte sans défilement de page, fiche ouverte au-dessus, repli/rétablissement au redimensionnement, activation au clavier et sortie par Échap sans fermer la page, refus explicité en portrait/petit écran) et le résumé de fin (tours, dégâts, cartes, unités, attaques) conservé après reconnexion.
- `qa/candidat/test_all_pages_controls.cjs` : 26 parcours, 662 vérifications.
- `qa/candidat/audit_tutoriels.cjs` : 30 parcours, 215 étapes, 0 alerte.
- `qa/candidat/test_tuto2.cjs` : 25/25 étapes.
- Suite publique : 127/127 + smoke 2/2 ; `test_close_buttons.cjs` 39/39 ; `test_version_catalog.cjs` 16/16 ; `test_quality_scroll.cjs` 5/5 ; `test_energy_grayscale.cjs` 4/4 ; tests Worker `qa/candidat`/`online-worker/test`.

## 10. Checklist pour toute nouvelle page ou composant

1. Réutiliser les tokens (`--ui-*`) et aucun z-index littéral hors échelle.
2. Utiliser la croix unique `.modal-close-x` avec libellé accessible.
3. Tout champ a un nom accessible, une hauteur ≥ 44 px et le focus visible.
4. Vérifier le défilement dans `.wrap` et la marge au-dessus de `.quicknav` sur 360×640 et 390×844.
5. Vérifier que textes, titres et bulles ne se chevauchent pas sur bureau/mobile clair/sombre.
6. Ajouter la page au scénario `qa/candidat/test_all_pages_controls.cjs` et au contrat si nouveau champ/token.
7. Rejouer le contrat d'interface, les recettes pages/tutoriels et la non-régression publique.
