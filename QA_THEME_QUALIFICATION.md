# Actualisation 01/01/2027

Le dernier balayage complet des thèmes reste daté du lot 47 R2 ; les correctifs suivants ont des recettes ciblées. Le catalogue actualisé passe les dix tests Firefox (clair/sombre, portrait/paysage, PC, autonome et hors connexion). Aucune nouvelle certification globale des contrastes.

---

# Bilan des thèmes — V25 lot 47 R2, 31 décembre 2026

Référence courante : [qualification V25 lot 47 R2](QA_V25_LOT47_QUALIFICATION.md) — 15 profils, 1 338 états, 55 327 mesures, zéro échec de contraste mesuré ni erreur JS ; 25 divergences brutes limitées à des cartes tirées aléatoirement dans des salons distincts, résolues par le contre-test à tirages identiques (12 profils, 336 états, 24 groupes d'identités, zéro écart) ; 40 477 valeurs non mesurables non assimilées à PASS. Les bilans V23 et antérieurs ci-dessous restent historiques et datés.

---

# Bilan des thèmes — V23, 29 décembre 2026

Voir [V23](QA_V23_SHARED_INTERFACE.md) : 1 333 états, 54 670 contrastes mesurés, zéro échec de contraste ni erreur JS, gradients sans minimum sous le seuil. 39 964 mesures indéterminées, non assimilées à un PASS automatique. Revue visuelle ciblée de 80 captures matrice, 24 factions, 12 même partie et 26 comparatif. 23 écarts aléatoires de cartes en ligne résolus par même partie et banc déterministe local (336 états, zéro écart), sans modifier le Worker réel. 3 lots thématiques adjudicés par le contrôle final strict ; preuves de V22 et antérieures conservées ci-dessous. Le [complément catalogue](QA_V23_CATALOGUE_CONSOLIDATION.md) ajoute uniquement des métadonnées et 7 contrôles dédiés réussis, dont six profils clair/sombre ; moteur et styles inchangés.

---

# Qualification transversale des thèmes — TECHNOLOGIE

> Mise à jour V22 : campagne Firefox consolidée, éligible à la revue technique locale ; diffusion sur main autorisée par le propriétaire le 28/12/2026 à 21 h 18 CET. Voir [QA_V22_QUALIFICATION.md](QA_V22_QUALIFICATION.md). Les résultats ci-dessous restent historiques et datés.

## Contrat permanent

Ce banc complète le registre historique de 820 identifiants ; il ne le remplace pas et ne modifie aucun résultat historique. Exécuter localement, sans GitHub Actions. Aucun changement de HTML, d'illustrations, de moteur ni de Worker de production.

La matrice par défaut couvre 3 profils (mobile portrait, mobile paysage, PC), 4 situations (Système sombre, Système clair, thème sombre imposé avec OS clair, thème clair imposé avec OS sombre), et uniquement Firefox (un lancement, sans duplication sur un autre navigateur). Firefox est vérifié en taille mobile sans émulation isMobile. Un profil de navigateur neuf contient uniquement des données fictives ; les cartes du jeu solo sont distribuées avec une graine de test stable. Les WebSockets sont exclusivement locaux. La seule substitution du HTML servi en mémoire est l'URL de l'API multijoueur vers le Worker de recette en boucle locale. Le SHA-256 du HTML original est inscrit dans le rapport.

- Inventaire de l'accueil : menu, actions non cartographiées signalées, nouvelle partie, choix adversaire, guide avec factions ouvertes, encyclopédie et fiche, constructeur de deck, sauvegarde et refus d'import fictif, découverte et ses étapes, centre des six tutoriels, règles, réglages, outils/qualité, couleurs des unités et documents juridiques.
- Partie simple : terrain, cartes, bases, panneau inspection, attaque, confirmation de fin de tour, immersion paysage réellement activée (classe et composants), journal et infos/outils.
- Six tutoriels interactifs : accès, suivi de chaque étape via la cible utilisateur, fin, panneau, indication de ciblage et contrôles visibles. Le panneau ne doit pas rester clair en sombre effectif, ou sombre en clair effectif.
- Multijoueur local : écran d'accueil en ligne, salon privé à deux contextes, prêt/lancement, plateau de chaque joueur, fiches et passage de tour. Le banc prévoit aussi la file d'attente et son panneau de repli IA, la liste des défis, leur acceptation, la reprise et l'écran de résultat. Ces scénarios étendus n'ont pas été rejoués dans la mise au point ciblée. Le jeu en ligne réel reste à qualifier séparément.
- Changement du thème Système pendant l'ouverture, persistance du choix explicite après rechargement et changement de thème OS.
- À chaque écran, scanner les éléments effectivement rendus de la modale active (pas le fond inert), calculer les couleurs, fonds, bordures, contours, ombres et textes CSS générés ; comparer les palettes des mêmes composants pour un thème effectif équivalent, indépendamment du choix Système/imposé. Les boutons de sélection du thème sont volontairement différents ; les autres composants sont comparés. Les surfaces neutres désignées dans le scanner doivent changer d'apparence entre thèmes. Les couleurs identitaires des factions, illustrations et symboles ne doivent pas être uniformisées.
- Contraste du texte calculé sur les fonds solides composés avec transparence : 4,5:1 pour texte courant, 3:1 pour texte large et icônes graphiques identifiées. Les contrôles désactivés sont exclus du seuil mais restent inventoriés. Les gradients/images, superpositions, ombres et contrastes non calculables sont signalés pour revue visuelle au lieu d'un faux PASS. Les animations CSS sont neutralisées uniquement pendant les mesures, pour éviter de comparer deux phases d'une animation. Les tests de placement/animation restent distincts.
- Les règles CSS susceptibles de confondre choix et thème effectif sont recensées à titre de risque statique ; elles ne sont pas automatiquement des anomalies confirmées.
- Rapport JSON détaillé et captures des anomalies ; option QA_THEME_SHOTS=all pour les captures de chaque état et la revue visuelle. Les suites filtrées ne constituent jamais une qualification complète.

## Lancement

Depuis le dépôt, avec Node et Playwright installés (playwright-core et navigateurs). `PLAYWRIGHT_CORE_PATH` peut pointer vers une installation existante. Firefox est le seul navigateur autorisé par le lanceur ; utiliser le Firefox Playwright installé localement. `QA_THEME_EXECUTABLE` doit désigner Firefox si utilisé.

```powershell
node scripts/theme-scan.test.cjs
node scripts/run-theme-qualification.cjs --list
$env:QA_THEME_HTML = "chemin vers le candidat exact/index.html"
$env:QA_THEME_ASSETS = "chemin vers le dossier contenant assets"
$env:QA_THEME_REPORT = "dossier de rapports existant en dehors du dépôt"
$env:QA_THEME_BROWSER = "firefox"
$env:QA_THEME_SHOTS = "all"
# démarrer le Worker local isolé, sans déploiement, port 8787 :
# dans online-worker : npm run dev -- --ip 127.0.0.1 --port 8787 --persist-to chemin-état-fictif
$env:QA_THEME_ONLINE_LOCAL = "1"
node scripts/run-theme-qualification.cjs
# Ne pas répéter sur Chromium ou WebKit.
```

Filtres de mise au point : QA_THEME_SCOPE=pages, tutorials, online ou switch ; QA_THEME_DEVICES=mobile,desktop,landscape ; QA_THEME_MODES=system-dark,explicit-dark,system-light,explicit-light ; QA_THEME_MODULES=defense, etc. QA_THEME_ONLINE_EXTENDED=0 limite le sous-parcours en ligne au salon privé lors de la mise au point. Les filtres sont documentaires et ne remplacent pas la campagne finale. Le registre historique et ce banc doivent être exécutés sur le même candidat authentifié avant un GO global. Sortie 1 = anomalie/blocage/comparaison en échec ; sortie 2 = revue visuelle encore nécessaire ; sortie 0 = aucune anomalie automatique ou revue non résolue pour le périmètre exécuté. Un rapport sans état observé est en échec. Aucun GO global sur le seul résultat du scanner.

## Validation du banc

Le 27/12/2026, sur V15 SHA-256 b03a64894aac878966997b81a06f4d6d2d2f5fdc0330813838b550e423fbf320 :
- l'auto-test synthétique contrôle les seuils, l'exclusion du contenu inert, les contrastes non mesurables et les textes générés ;
- les quatre choix sur le tutoriel Défense reproduisent le fond presque blanc en Système sombre et le fond foncé en Sombre imposé ;
- le parcours des pages en sombre a été exercé sur 37 états × 2 modes, avec revue visuelle nécessaire pour les fonds complexes ;
- 8 états multijoueur ont été parcourus dans un premier profil système sombre via Worker local ; pas de déploiement. Le contrôle final tous profils/moteurs/états n'a pas été exécuté, et les candidats ne sont pas corrigés par ce banc.

Le résultat de validation ciblée n'autorise ni publication ni fusion. La matrice doit être complétée lors de la qualification consolidée, après traitement des anomalies et revue des images/gradients.


## Qualification V21 — 28 décembre 2026

Voir TEST_REPORT.md : matrice Firefox 1 334 états, même partie 188 états, comparaison à graine fixe 336 états, 24 états factions et revue ciblée pixels/visuels. Les tests `scripts/matched-online-theme.cjs` et `scripts/qa-faction-contrast.cjs` utilisent Firefox uniquement. Le banc à graine fixe est strictement un diagnostic isolé, ne jamais remplacer le Worker du produit par la copie. Le code 2 signale toujours les fonds complexes nécessitant revue ; les 27 écarts de tirage de la vraie matrice ont été résolus par les comparaisons sur états identiques, et non ignorés.
