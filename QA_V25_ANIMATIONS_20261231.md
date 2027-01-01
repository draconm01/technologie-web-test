# TECHNOLOGIE — animations tactiques, candidat privé du 31/12/2026

Base publique : 9f762f7 (complément V25). HTML candidat SHA-256 : d23297be54d9f407e71f60af35e402c222443ffcc2a8506e9e3a476a70e4fce2. Aperçu Tailscale privé vérifié HTTP 200. Aucun push public ni changement Worker, règles, IA, stockage ou sauvegardes.

## Trois priorités approuvées
1. Combat : déplacement visuel de l’illustration d’une unité vers la cible réellement engagée, retour, impact ou bouclier ; nombres de PV réellement perdus/récupérés, pulsation du compteur ; désintégration de l’unité définitivement retirée et particules aux couleurs de faction.
2. Technologies : entrée progressive de la carte annoncée et halo ; motifs et teintes selon effet (attaque, soins, renfort, bouclier, pioche, sabotage, contre) ; disparition grisée lorsque la carte neutralisée n’est pas résolue. La cible visuelle vient des données de jeu publiques lorsqu’elle est identifiable, sinon effet centré. Aucun contenu masqué de la main adverse n’est consulté.
3. Rythme : fluidité du vol de carte et de la pioche de droite à gauche, réglage de vitesse existant utilisé ; impulsion progressive des pastilles modifiées, halo à la base qui commence réellement son tour. Réglages Effets OFF et réduction de mouvement respectés. Aucun déplacement de page ajouté aux animations de combat et de technologie ; si une cible est hors écran, son animation locale n’est pas forcée.

Composant commun tacticalFxView : lecture des états validés avant/après, overlays non interactifs et hors flux, animation uniquement côté client. Le multijoueur s’appuie sur les états/logs officiels du Worker ; aucune nouvelle commande ni donnée n’est envoyée. La base et le terrain gardent leur design. Les animations existantes de trajectoires solo et suivi de carte sont conservées.

## Recette ciblée Firefox
- 8/8 profils solo : combat bloqué/direct (immersion portrait/paysage, desktop hors immersion), technologies résolues et contrées (desktop et portrait immersif), pose, dépenses, tours, pioche ; mode réduit et Effets OFF.
- 1/1 groupe multijoueur réel, deux clients Firefox 390x844 et 844x390 en immersion (thèmes clair/sombre), Worker local ; tours, déploiement, dépenses, annonce et résolution de Tir perforant, destruction, attaque directe et PV sur les deux perspectives.
- Aucune erreur JavaScript, couches éphémères nettoyées, aucune animation à l’ouverture simple de la partie. Les modifications de PV/unités et d’énergie constatées sont celles des actions de jeu ; aucun changement de règle.
- Résultats bruts ciblés : qa/candidat/QA_V25_ANIMATIONS_PREUVES.json. Script reproductible : qa/candidat/test_v25_tactical_fx.cjs. Exécution locale avec Firefox uniquement ; pour la branche multijoueur, configurer ONLINE_BASE sur Worker local autorisé.

Pas de campagne globale 820 ; la dernière qualification exhaustive reste V47 R2. Recette physique propriétaire en cours. Les contrôles historiques complémentaires de vol et pioche ont également réussi.

## Non-régression complémentaire
- Vol et suivi de l’écran : 11/11 profils Firefox, incluant unité, installation, technologie immédiate/ciblée, modes normal/immersif, écran mobile/PC, réduction de mouvement.
- Pioche : 7/7 groupes Firefox, dont 6 solo (pioche côté joueur/adversaire, portrait/paysage, mode réduit, paquet épuisé) et un salon multijoueur réel, deux changements de tour.
- Total : 27 groupes ciblés (9 nouveaux + 18 historiques complémentaires), sans qualification globale. Le Worker de recette local a été arrêté.
- Empreintes des rapports bruts dans qa/candidat/QA_V25_ANIMATIONS_REGRESSION.json.
