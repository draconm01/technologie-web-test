## Consolidation du 01/01/2027

Jeu inchangé (HTML SHA-256 bf3e68d5dff7f381a1649a680abcc66b5b24b7f7e2a6d91d883e0ee418f479f5). Le catalogue affiche séparément les 42 groupes de recettes ciblées datées : 27 animations sur le candidat du 31/12, 9 audio et 6 cartes sur l'HTML final. Les 820 identifiants historiques demeurent rattachés au lot 47 R2. Intégrité : 238 illustrations et 47 WAV ; 10/10 tests Firefox du catalogue, audio final 9/9. Voir [rapport de consolidation](QA_V25_CONSOLIDATION_20270101.md).

---

# TECHNOLOGIE - complement V25 du 1er janvier 2027

**Reference autorisee pour main.** HTML SHA-256 bf3e68d5dff7f381a1649a680abcc66b5b24b7f7e2a6d91d883e0ee418f479f5. Animations tactiques, 47 sons originaux dont sept instrumentales de louange martiale avec violon sans orgue, mixage exclusif et correctifs de marge compact/surbrillance. Suivi automatique du bandeau Tour annule. Derniere recette du produit : 6/6 groupes Firefox sur l'HTML final, 22/22 controles unitaires de vue/plan ; 9/9 groupes audio (47/47 sons) sur l'HTML final, rejoués le 01/01/2027. Derniere qualification complete : 820/820 sur V25 lot 47 R2 du 31/12/2026, non rejouee. Voir [rapport de livraison](QA_V25_PUBLICATION_20270101.md).

---

## Archive - travaux du 31 decembre 2026
# Candidat local V25 — animations et identité sonore (31/12/2026)

**Non publié.** Candidat audio : 47 WAV originaux, moteur partagé, réglages indépendants et mixage dynamique. HTML SHA-256 `ce7cbfe9ce93dd6958940d36431fe7a2f2771720c0e4b7f61b006f0e5fff2a09`. Recette ciblée Firefox : 8/8 groupes audio et 9/9 groupes tactiques/audio, dont deux clients réels en local. Voir [rapport audio](QA_V25_AUDIO_20261231.md) et [animations](QA_V25_ANIMATIONS_20261231.md). Référence publique précédente inchangée ; 820/820 historiques du lot 47 R2, non rejoués pour ce candidat.

---

# Complément V25 — 31 décembre 2026

**Complément V25 post-lot 47 — 31/12/2026.** Diffusion sur main autorisée exceptionnellement sans nouvelle campagne à 19 h 56 CET. HTML : `41a843c9aa396ba36a55f25f806cc7976a03b3148e6a20c93ec7abfc710f572e`. Bandeau desktop lot 48 conservé, trois bases harmonisées, galerie des six bases, badges cliquables et dialogues épurés. Dernière qualification complète : V25 lot 47 R2 (820/820), non rejouée sur ce complément. [Périmètre et preuves ciblées](QA_V25_POST47_20261231.md).

---

## Référence historique V25 lot 47 R2

# Contrat d’interface — complément V25 lot 47 R2 (31 décembre 2026)

- **Composants de bataille partagés** : une définition commune (`BATTLE_VIEW`) et des rôles visuels uniques (`.battle-card.card`, `.game-info-message`, base illustrée, pied de commandes) pour partie simple et multijoueur, en immersion et hors immersion ; les adaptateurs de chaque mode conservent leurs commandes et données autorisées.
- **Immersion** : activable en portrait comme en paysage, sans verrouillage d'orientation. En portrait : barre supérieure de 92 px avec Journal repliable, bases illustrées dans le terrain, cartes natives réduites proportionnellement, commandes de phase en pied. En paysage : colonne d'actions à droite (ou barre selon la largeur). Sortie par le bouton dédié, Échap hiérarchisé et sortie du plein écran natif.
- **Bases** : hors immersion, les deux bases illustrées remplacent l'ancien résumé dans le bandeau supérieur (illustration 4:3 plafonnée, textes et compteurs dessous, PV/énergie/bordure de faction) ; en paysage, disposition horizontale compacte. En immersion, les bases retournent dans le terrain (illustrations en portrait uniquement).
- **Messages et guidage** : une seule valeur par situation (`BATTLE_VIEW.phaseGuidance` / `opponentTechnologyGuidance`) rendue par le rôle commun `.game-info-message` : sous le titre de la main hors immersion, dans le pied du bloc de commandes en immersion (immédiatement au-dessus du bouton de fin de tour, ou du bouton « Laisser l'adversaire activer sa technologie »).
- **Technologie adverse** : carte native en lecture seule centrée sur le terrain, contour doré pulsant (1,8 s, statique en mouvement réduit), voile gris limité au terrain, aucun bouton sur la carte ; retirée à la résolution, au contre ou pendant le ciblage.
- **Cartes et inspection** : design natif unique pour main, terrain, deck et encyclopédie ; inspection des modules installés, de la bibliothèque et des cartes via le contrôle ⓘ ; main adverse masquée (dos de cartes et compteurs uniquement).
- **Animations et retours** : pioche et pose animées (progression image par image), maintien du défilement pendant la sélection, alerte d'énergie insuffisante, défense « Blocage automatique » en solo (le multijoueur conserve ses commandes propres).
- **Catalogue** : 818 contrôles distincts, 2 aliases, 31 archives, 849 entrées ; référence datée et empreinte de la preuve réelle (V25 lot 47 R2, SHA HTML exact), page autonome `quality/qualite.html` consultable hors ligne. Voir [qualification V25](QA_V25_LOT47_QUALIFICATION.md). Ce contrat prime sur les compléments V23, V21 et V13 ci-dessous.
- **Limites connues de ce lot** : pas de validation Android physique ni de certification WCAG exhaustive ; navigateurs modernes requis (`:has`, `color-mix`, `dvh`, conteneurs `cqw`). Les cibles tactiles des contrôles superposés aux cartes natives réduites en immersion ne sont pas garanties à 44 px (contrôle ⓘ mesuré entre 15 et 24 px sur mobile dans l'audit du 31/12/2026) ; point ouvert pour un lot ultérieur.

---

# Contrat d’interface — complément V23, 29 décembre 2026

- Même définition des composants de bataille (`BATTLE_VIEW`) et des paramètres visuels pour partie simple et multijoueur : rangées, faces de carte/base, métriques énergie/PV/jauges, Journal et tri. Les adaptateurs propres à chaque mode conservent les commandes et données autorisées.
- Immersion/hors immersion : dimensions proportionnelles au design natif, informations visibles conservées, trois tailles de texte et trois tailles de cartes, clair/sombre. Les zones utiles 320/390 px et les deux rôles multijoueurs ont été comparés sur Firefox (36 profils). Pas de revendication d'identité intégrale pixel à pixel ni de validation Android physique.
- Indications de phase sous Votre main hors immersion, au-dessus du bouton de fin de tour en immersion ; validation des attaquants selon la sélection, Journal repliable et accès Infos et outils, tri avec indices serveur préservés.
- Catalogue : 818 oracles, 2 aliases, 31 archives, 849 entrées ; résultat daté et empreinte de la preuve réelle, distincte de l'HTML qui présente ce résultat. Voir [V23](QA_V23_SHARED_INTERFACE.md) et [complément catalogue](QA_V23_CATALOGUE_CONSOLIDATION.md). Ce contrat prime sur les états V21 et V13 ci-dessous.

---

# Contrat d’interface — complément V21 (28 décembre 2026)

- Le texte « Touchez ici » est au-dessus de la limite supérieure de la cible surlignée, avec repositionnement lors des défilements et changements de dimensions. Les éléments du tutoriel restent lisibles en thème sombre et clair ; le panneau ne doit pas recouvrir une cible nécessaire.
- Le thème effectif (système ou choix imposé) s'applique à toutes les surfaces, textes, commandes, modales, tutoriels et catalogue. Contrastes contrôlés sur fonds calculables (4,5:1 texte courant, 3:1 texte large et icônes selon le cas), gradients/images revus. Couleurs d'identité des factions conservées.
- Immersion : cartes et informations à échelle proportionnelle, géométrie responsive et zone d'action accessible. Les règles de jeu restent inchangées. Voir le bilan V21 pour la preuve et les limites physiques.
- Le catalogue historique daté n'annonce pas les résultats non démontrés du candidat ; l'intégration complète des 818 oracles est le chantier QA-CATALOG-01.


---

## Archive documentaire — état antérieur (non applicable à V21)

# TECHNOLOGIE — Spécification du socle d'interface et de normalisation des pages

Version 1.12 - 27 décembre 2026 (consolidation documentaire P1 V13). Ce document formalise le contrat commun aux pages de l'application, les vagues de normalisation 1 à 5 (socle, actions, consultation, plateau/main, gestion/multijoueur), la page multijoueur dédiée, l’accès aux Règles, à l’Encyclopédie et aux fiches depuis cette page, l’inspection des cartes et unités en ligne, le mode plein écran des parties simples et multijoueur (contrat P1 V13 pour le solo dans l’addendum et dispositions historiques pour le mode en ligne), la réutilisation du terrain du jeu simple et le résumé de fin de partie. Il ne modifie aucune règle de jeu, sauvegarde, ni le protocole en ligne.

### Addendum P1 V13 - dispositions prioritaires

Cet addendum précise le contrat du jeu simple après les évolutions du 27 décembre. Il prime sur la description historique des mini-cartes et des compteurs dans la section pleine écran v1.9 lorsque les deux diffèrent. Le mode en ligne conserve son propre agencement précédent ; seuls les libellés et la présentation textuelle de son journal sont harmonisés dans cette livraison.

| Surface | Contrat P1 V13 (jeu simple) |
|---|---|
| Cartes en immersion | Même design et format que hors immersion ; dimensions naturelles mesurées puis transformation uniforme de la carte et de tout son contenu. Les dimensions visuelles occupées sont réservées dans la rangée ; taille recalculée selon l'espace disponible, sans agrandir au-delà de la taille naturelle. |
| Infos et outils | Tiroir au-dessus des contrôles superposés des cartes ; aucun bouton d'information flottant au-dessus du tiroir. |
| Journal immersif | Remplace les trois compteurs de la barre supérieure ; dernier événement dans le résumé, liste complète au dépliement ; flèche à gauche, orientée à droite fermé et vers le bas ouvert ; ouverture exclusive avec Infos et outils. |
| Journal hors immersion | Titre Journal, présentation plane sans ombre ; chaque ligne identifie l'auteur (joueur, adversaire ou système), sans répéter inutilement son nom dans le message ; le formatage corrige les concaténations et conserve les données brutes. |
| Phases principales I et II | Conseil « Posez une unité ou une installation, ou activez une technologie selon votre énergie disponible. » Dans le panneau de commandes en immersion ; sous Votre main hors immersion, indépendamment du repli du guide de tour. Absent pendant le combat. |
| Fenêtre Technologie | Libellé utilisateur Technologie ; clé technique de phase et commandes du moteur préservées. Invitation « Laisser la technologie adversaire s'activer » lorsqu'une seule technologie adverse non neutralisée est en attente ; « Valider votre défense » pour valider l'attribution des bloqueurs. |
| Zone centrale hors immersion | Traits horizontaux masqués ; zone et indice d'annulation de ciblage préservés. |
| Bases | Couleur dérivée de la faction réelle de chaque camp, PV numériques et fine jauge proportionnelle, énergie et pastilles centrées. En immersion, panneaux compacts sans illustration ; hors immersion, illustrations conservées. Sélection/ciblage de soin et règles préservés. |

Contrôles ciblés réalisés et limites dans [TEST_REPORT.md](TEST_REPORT.md). L'addendum ne constitue pas un nouveau GO de qualification générale.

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

### Mode plein écran partagé solo / en ligne (v1.9)
- **Même mode, même mise en page** : le plein écran en ligne reproduit le plein écran du jeu simple (`ux1`) : barre supérieure de 44 px avec titre/statut à gauche, bouton **« Infos et outils »** (tiroir) et bouton **« Quitter le plein écran »** à droite ; grille à deux colonnes en paysage large — mode B (`largeur ≥ 800 px` et `hauteur ≥ 360 px`) : champ en haut à gauche, main en bas à gauche, colonne d’actions de phase à droite (`clamp(176px, 24vw, 240px)`) sur toute la hauteur ; mode A (repli) : champ, main, puis barre d’actions de phase en bas sur 48 px — sauf sur écran court mobile où la colonne d’actions reste à droite (voir ci-dessous). La grille est définie par les mêmes règles CSS pour `body.ux1-immersive #game` (solo, moteur inchangé) et `html.online-immersive .online-body` (en ligne, feuille `online_client.css`).
- **Bouton** : en ligne, `.online-fullscreen-btn` (`.btn.sm`, 44×44 px minimum, rayon 10 px) reste dans `.online-meta-actions` de la barre de partie en mode normal, avec `data-online-action="toggle-fullscreen"`, `aria-pressed`, `aria-label` et libellé « Plein écran » / « Quitter le plein écran » ; il est masqué quand `phase === 'finished'` (la fin de partie rétablit l’affichage normal). En plein écran, le bouton est déplacé dans la barre supérieure aux côtés de « Infos et outils », comme `#ux1Toggle` du solo. « Infos et outils » ouvre un tiroir (`.online-fs-info > .online-fs-drawer`) contenant la ligne des joueurs, le journal et la pile (`.online-game-lower`), la zone de blocage éventuelle, l’avis de déconnexion et le bouton « Quitter » ; le tiroir s’ouvre automatiquement si une zone de blocage ou un avis de déconnexion doit être traité.
- **Réorganisation en ligne** : le rendu de partie est empaqueté à l’affichage (`online-fs-packed`) dans `.online-fs-title` (statut), `.online-fs-info` (tiroir) et `.online-fs-hand` (titre de main 15 px + main) ; `.online-terrain` passe en `display: contents`. La page d’en-tête `.online-page-head`, les statistiques redondantes `.online-stats`, le pied `.online-card-box`, le résultat `.online-result` et le titre de phase redondant sont masqués. Le panneau occupe `100dvh` (marges de zone sûre), sans défilement de page. La barre de ciblage `.online-target-bar` est superposée en haut du champ. Le mode est conservé pendant l’ouverture d’une fiche ou d’une couche et à sa fermeture.
- **Cartes miniatures : design normal conservé et proportionnel** : en plein écran, chaque emplacement `.hand-slot` (main et unités du champ, solo comme en ligne) devient un conteneur de requête (`container-type: inline-size`) au format portrait `124 / 192`, de hauteur `min(100%, 192px)`, la largeur suivant la hauteur disponible ; la carte le remplit intégralement et conserve son design vertical normal avec **tous ses éléments à l’intérieur**, dimensionnés en unités de conteneur (`cqw`) pour suivre la taille réelle : illustration (55cqw de haut, marges 4cqw, rayon 7cqw), pastille de coût et statut d’unité dans les coins de l’illustration, titre (2 lignes maximum, 9,4cqw), type (6,4cqw), description (2 lignes, 6,8cqw), badges de capacité (5,6cqw, retour à la ligne limité), pied complet avec ses deux groupes (7,2cqw) et bouton ⓘ de 44×44 px (badge 26×26 px) au coin inférieur droit de l’illustration. En solo, `.card-info-control` et `.card-ability-control` sont neutralisés/alignés sur ce modèle ; en ligne, `.online-inspect-btn` reçoit le même badge 26 px. Aucun élément de la carte n’est masqué ; les contrôles restent accessibles (cible ⓘ 44 px) et le focus visible utilise un contour interne de 2 px.
- **Écrans courts (mobiles paysage, hauteur ≤ 560 px)** : la barre d’action de phase est **toujours à droite** (`clamp(176px, 24vw, 240px)`), y compris en mode A : la grille passe à deux colonnes et la phase occupe la colonne de droite sur les lignes du champ et de la main. En mode B (paysage large), les boutons restent empilés sur toute la largeur de la colonne, fin de tour poussée en bas ; en mode A mobile (téléphone étroit), la rangée d’actions est une **bande horizontale défilante** dans cette colonne, ce qui garde tous les boutons — y compris la barre d’action de carte — dans les bornes de la rangée. La main et le champ se partagent la hauteur à parts égales (`minmax(98px, 1fr)`), et le champ passe en trois colonnes — bases empilées dans une colonne de 96 px à gauche, ceinture ennemie au centre, ceinture alliée à droite — la ligne centrale étant masquée. Les ceintures disposent ainsi de toute la hauteur du champ pour les cartes miniatures. Les enfants de la phase (`.row`, `.ux1-end`, `.online-phase-actions`, barre d’action de carte) sont contraints à la largeur de la colonne (`width/max-width: 100%`, `min-width: 0`, `box-sizing: border-box`) ; la barre d’action de carte est remise dans le flux (`position: static`, sans transformation de centrage), son bouton « ⓘ Fiche » reste visible et ses boutons peuvent passer à la ligne, afin que la sélection d’une carte ne fasse jamais échouer la géométrie. Cette règle s’applique à l’identique au solo et au mode en ligne ; sur écran haut, les ceintures restent empilées (ennemie en haut, alliée en bas) derrière la colonne de bases de 104 px.
- **Cartes réduites de moitié sur mobile (v1.10)** : sur écran court, la hauteur d’emplacement passe de `min(100%, 192px)` à `clamp(70px, 50%, 96px)` (maximum 96 px), soit la moitié exacte de la taille précédente dès que la place le permet (par exemple 47×72 px sur 844×390, 45×70 px sur 800×360) ; un plancher de 70 px (environ 45×70 px) est conservé sur les écrans les plus courts car le contrôle de géométrie du plein écran solo exige des cartes et un contrôle d’au moins 44 px — le moteur encapsulé reste ainsi inchangé. Une largeur minimale de 44 px sur l’emplacement et une hauteur minimale de 44 px sur les ceintures et les bases garantissent ces cibles lorsqu’une zone sûre réduit la hauteur. Comme tous les éléments intérieurs sont en `cqw`, ils se réduisent tous proportionnellement (illustration, titre, type, description, capacités, pied, coût/statut) et restent à l’intérieur de la carte.
- **Bouton ⓘ mobile discret (v1.10)** : en plein écran mobile, le bouton ⓘ est placé au **coin inférieur droit** de chaque carte (centre du badge à 8 px du bord droit et du bord bas). La boîte de 44×44 px reste présente pour la géométrie du solo et le clavier (`pointer-events: none`), mais seuls le badge visuel et sa zone cliquable reçoivent les clics (`pointer-events: auto` sur `::after` / `span`). Le badge visuel est réduit à `18 cqw` (environ 8 px sur 844×390, 12 px sur les grandes cartes), avec police `11 cqw`, fond semi-opaque et bordure discrète, en thème clair comme sombre. Le mode plein écran clique sur le badge pour ouvrir la fiche, sans bloquer le clic sur le reste de la carte.
- **Conditions** : le mode n’est appliqué qu’en partie active, en orientation paysage, pour une fenêtre d’au moins 560×320 px et avec le texte d’interface à la taille normale (`ui-text-large` / `ui-text-xlarge` le désactivent). Sur mobile ou petit écran portrait, le bouton explique pourquoi le mode n’est pas activé ; sur bureau, une fenêtre trop étroite ou portrait replie l’affichage sans perdre l’intention (rétabli au retour en paysage large) et un message « Espace insuffisant… » est affiché si le clic n’aboutit pas.
- **Zones sûres des téléphones (v1.11)** : en plein écran natif, les insets `env(safe-area-inset-*)` (encoche, barre de geste) réduisent la zone réellement disponible. La sonde cachée que le moteur encapsulé utilise pour calculer la hauteur utile retirait ces insets ; sur un téléphone 800×360 avec 24 px en haut et en bas, la hauteur utile tombait à 312 px, sous le seuil de 320 px du moteur, et le plein écran se repliait en page normale tout en laissant le bouton « Quitter le plein écran » actif. Une règle CSS de `online_client.css` neutralise la marge de cette sonde (`html body > div[style*="safe-area-inset-top"] { padding: 0 !important; }`) sans toucher au moteur (`b911e2ba…`) : la disposition peut démarrer, tandis que le contrôle de géométrie du moteur continue de vérifier les rectangles réels dans `.wrap`, borné par les zones sûres. Vérifié sous insets 24/24, 32/32, 40/40, 48/48, encoche 844×390 (47 px latéraux, 21 px bas) et 800×320 avec insets : plein écran actif, colonne d’action à droite, carte 45×70 px, sélection de carte conservée.
- **Plein écran natif mobile** : sur appareil mobile (`Android|iPhone|iPad|iPod`, ou iPadOS `MacIntel` avec points tactiles), l’activation demande immédiatement `document.documentElement.requestFullscreen()` puis `screen.orientation.lock('landscape')` dans le geste utilisateur (échecs tolérés avec message). La sortie libère le verrouillage d’orientation et le plein écran natif uniquement s’ils ont été demandés ; une sortie manuelle (`fullscreenchange`) annule le mode. Les événements `resize`, `orientationchange` et `visualViewport.resize` réévaluent la disposition. La position de défilement de la page en ligne et le défilement horizontal de la main sont préservés autant que possible.
- **Clavier et couches** : Entrée/Espace sur le bouton active le mode et le focus reste sur le bouton ; Échap ferme d’abord une couche ouverte (Règles, Encyclopédie, fiche, Réglages), puis le tiroir « Infos et outils », puis quitte le mode plein écran, puis ferme la page en ligne. Les couches existantes restent au-dessus (`#onlineOverlay` en `inert`, z-index 9000 sous `#modal` 10000) et le plein écran est conservé à leur fermeture. `window.TECHNOLOGIE_ONLINE.getState().immersive` expose `{ wanted, active, ownFullscreen, ownLock, mode }` pour les tests.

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
- Le bouton de mode plein écran (solo et en ligne) est nommé et expose `aria-pressed` ; il s’active au clavier (Entrée/Espace) sans perdre le focus, Échap ferme successivement une couche, le tiroir « Infos et outils », le plein écran puis la page, et les cibles tactiles du terrain compact restent ≥ 44 px (bouton ⓘ 44×44 px, badge visuel 26 px). Les cartes miniatures conservent leur design et tous leurs éléments en unités proportionnelles à leur taille. Le mode compact est refusé lorsque le texte est agrandi (Réglages) afin de préserver la lisibilité choisie.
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
| 7. Multijoueur | page dédiée plein écran `#multijoueur`, accès aux Règles, à l’Encyclopédie, aux Réglages et aux fiches dans l’en-tête et le terrain, terrain et main du jeu simple réutilisés en partie, mode plein écran partagé identique au solo avec cartes miniatures proportionnelles, salon privé, file rapide, défis ouverts | finitions v1.11 faites : cibles 44 px / rayon 10 px, page plein écran, historique, couches Règles/Encyclopédie/fiches/Réglages au-dessus de la page, inspection ⓘ et clic long, focus et statut accessibles, résumé de fin local, plein écran solo/en ligne identique (barre Infos et outils + Quitter le plein écran, grille, tiroir, cartes miniatures complètes en cqw), mobile paysage avec barre d’action à droite, cartes réduites de moitié et bouton ⓘ discret en bas à droite, ceintures côte à côte, zones sûres des téléphones (sonde de hauteur utile neutralisée sans toucher au moteur), sélection de carte stable, plein écran natif/verrouillage paysage mobile, terrain solo, titres de zones masqués |

## 9. Vérifications obligatoires

- `qa/candidat/test_interface_contract.cjs` : tokens, hiérarchie z-index, styles de champs, actions/boutons 44 px, composants de consultation (onglets, tuiles, listes dépliables, sommaire, étapes), plateau/main/barres d'action/modales de partie, gestion (adversaire, fichier de sauvegarde, curseurs 44 px) et finitions multijoueur (case 44 px, actions unité/blocage/défi 44 px, page dédiée plein écran `#multijoueur`, en-tête 4 actions dont Règles et Cartes, API `TECHNOLOGIE_UI`, ouverture/fermeture des couches Règles et Encyclopédie au-dessus de la page, inertie et historique), labels accessibles, croix, focus et panneau tutoriel (3 profils, 561 vérifications).
- `online-worker/test/ui.e2e.cjs` : partie en ligne réelle sur deux navigateurs ; vérifie le terrain solo réutilisé, le statut `role=status`/`aria-live`, l’ouverture clavier d’une fiche de carte, la fiche d’une unité déployée, l’inspection par clic long sans effet de jeu, la conservation du focus après rendu (fin de tour), le mode plein écran partagé (barre titre + « Infos et outils » + « Quitter le plein écran » comme le solo, grille à deux colonnes avec phase à droite, cartes miniatures 124×192 à tous les éléments visibles et proportionnels — illustration, coût, titre, type, description, capacités, pied, ⓘ 44×44/26 px —, tiroir joueurs/journal/Quitter et Échap hiérarchisé, fiche ouverte au-dessus, repli/rétablissement au redimensionnement, activation au clavier et sortie par Échap sans fermer la page, refus explicité en portrait/petit écran), le plein écran mobile paysage (barre d’action à droite du champ et de la main, cartes réduites de moitié — 47×72 px sur 844×390 — avec tous les éléments intérieurs dans la carte, bouton ⓘ discret de 44×44 px au coin inférieur droit avec badge 8 px cliquable, fiche ouverte par ce bouton, sortie et restauration) et le résumé de fin (tours, dégâts, cartes, unités, attaques) conservé après reconnexion.
- `qa/candidat/test_plein_ecran_solo.cjs` : recette ciblée du plein écran solo mobile 800×360 (Android, tactiles) avec zones sûres émulées 24 px en haut et en bas ; vérifie que le plein écran reste actif, la colonne d’action à droite, la carte 45×70 px, le bouton ⓘ discret et la sélection d’une carte (barre d’action de carte dans la colonne), puis la sortie et la restauration de la page normale.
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
