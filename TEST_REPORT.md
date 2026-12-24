# Rapport synthétique de qualification — WEB45, 24 décembre 2026

WEB45 (45 cartes), mise à jour produit du 24 décembre 2026 publiée à la même adresse. Commit produit `6beed0f3c84c4fcaade546b73df97d5c7668ecd1` ; SHA-256 du HTML publié `67d8462e8b9a4d3d6b9303434681a6de7012eaad93631421761266ef9589c878` (octets Git LF, 3 270 424 octets). Ce commit désigne les octets du produit, non le dernier commit documentaire.

## Qualification exécutée le 24 décembre 2026

- **Campagne ciblée finale** : **29/29** scripts réussis sur le candidat `index.html` (SHA-256 fichier de travail Windows `5b396458023ba9a949bed900474562ffdbc437f22557db966edfb4db60706c40`, 3 283 448 octets, même contenu que le blob Git publié aux fins de ligne près) : 26 tests Playwright + 3 contrôles transverses. Détail : 24 contrôles de non-régression, multi-sélection unités **13/13**, défilement Main **12/12**, plein écran réel **23/23**, grisage des cartes sans énergie **4/4**, QA52 **5/5**, QA53 **32/32** et **4/4** admissions, médias **238/238**.
- **Cartes sans énergie** (`test_energy_grayscale.cjs`) : **4/4** scénarios (mobile 390×844, desktop 1400×1000, plein écran réel 1920×1080 Normal, plein écran mini 844×390). Aucun libellé « INDISP. » dans la main ; les cartes sans énergie suffisante sont désactivées et grisées partiellement (`grayscale(0.72)`, opacité 74 %, illustration conservée à 90 %), les cartes jouables restent en couleur ; le libellé accessible « Énergie insuffisante » est conservé.
- **Plein écran réel** (`test_fullscreen_real_cards.cjs`) : **23/23** contrôles sur 1024×768, 1366×768, 1366×1024, 1920×1080, 2560×1440 et 844×390, dans les modes Compact, Normal et Confort. Les cartes utilisent leur vrai format quand l'écran et le mode choisi le permettent (par exemple Compact 124×192 sur 1024×768 et 1366×768, Normal 165×250 sur 1366×1024 et 1920×1080, Confort 270×370 sur 2560×1440) ; sinon repli mini-cartes (159×110, ou 159×88/76,5 sur 844×390). Vérifie aussi la sélection, le bouton d'information 44×44, les badges de capacité, le redimensionnement dynamique et la sortie du plein écran.
- **Suite fonctionnelle publique adaptée WEB45** : **127/127 tests réussis** en 11,7 min (single worker, 0 échec) ; **smoke public 2/2** en 6,7 s. Les tests publics obsolètes ont été adaptés dans le commit `cfd4b06`.
- **Médias** : `verify-media.cjs` PASS (238 WebP, tailles, SHA-256, manifeste et 238 références HTML) ; contrôle HTTP des **240/240 fichiers servis** (index + manifeste + 238 WebP) : empreintes conformes.
- **Parité différentielle candidat vs public non modifié** : **270/270** parties instrumentées identiques (6 factions × 5 adversaires × 3 niveaux IA × 3 graines), **19 961 étapes d'état** comparées, 0 divergence, 36,7 s, 0 erreur JS. Le moteur et les règles sont inchangés par rapport au RC01 public.
- **Suite historique 664** : non concluante avec l'oracle historique V3.9.6, qui diverge du deck RC01 dès le pas 0 exactement comme sur le témoin public non modifié. Elle n'a pas été exécutée intégralement et n'est pas comptée comme réussie.

## Limites

- Périmètre : Chromium (Chrome système 160.0.8195.45) pour les tests candidat et la suite publique, Firefox 159.0 pour QA53 ; pas de qualification multi-navigateurs complète ni sur appareil physique. Firefox PC n'est pas Firefox Android ; WebKit Linux n'est pas Safari iPhone.
- Les tests publics et le candidat ont été exécutés sur la copie de recette avec les 238 WebP et le manifeste du dépôt public ; le déploiement Pages est contrôlé séparément après publication.
- Les rapports QA_* antérieurs correspondent à v2.10.3 ou à des états datés et ne constituent pas des résultats de cette mise à jour.
- Les garanties locales standard n'incluent pas la détection garantie d'une restauration complète du poste ; la migration automatique reste annulée et l'import manuel conservé.
