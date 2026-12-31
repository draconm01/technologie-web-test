# TECHNOLOGIE - V25 lot 48 : bandeau des bases desktop uniquement

Date : 31/12/2026. **Statut : candidat en recette, non publie.** Version affichee WEB45 v4.5, deck 45 cartes.
Base : V25 lot 47 R2 (`3a1bff15f943f55f83bb1cfd4e6f595159cc9d8e6a7e02574a86ef2af3928a32`, commit produit `c3129da`).
Candidat lot 48 : HTML Git LF 3 247 691 octets, SHA-256 `0276cbb20e748d3056a515ef0f659d1c0083db1d8c11525e2b214aa9dc0feb04`.
Aucune modification des regles, de l'IA, du stockage, des assets, du moteur encapsule ni du Worker.

## Perimetre final apres retours de recette du proprietaire

Le candidat est **strictement identique au HTML publie V25 lot 47 R2**, a l'exception d'un seul bloc CSS ajoute
(`<style id="v25-lot48-accessibilite">`, 765 octets) qui plafonne le bandeau des bases hors immersion en paysage large.

Toutes les autres modifications initialement prevues pour le lot 48 ont ete **annulees** apres recette :

- **bouton d'information (i)** : inchange par rapport au lot 47 R2 (reduction proportionnelle avec la carte, position sur le repere natif du titre, pastille `::after` d'origine) ;
- **lisibilite portrait** : aucun plancher de hauteur de main ni changement d'echelle ; les echelles de cartes restent celles du lot 47 R2 (0,338 a 360x640, 0,262 a 320x568, 0,549 a 390x844) ;
- **cibles des controles de capacite** : aucun changement ; ils restent transformes avec la carte et alignes comme au lot 47 R2 ;
- la fonction `alignCardOverlayControls` est revenue a l'implementation exacte du lot 47 R2.

## Modification conservee

**Bandeau des bases hors immersion en paysage large (largeur >= 1100 px)** :
- colonne illustration 176 px, illustration plafonnee 166x124 px, information a droite ;
- hauteur du bandeau 192 -> 134 px (V24 : 114 px) en 1366x768 ;
- terrain ramene de y=355 a y=297, haut de la main de y=723 a y=665 ;
- paysage mobile (800x360, 914x411) et portrait inchanges.

## Verification ciblee Firefox (candidat `0276cbb2...`)

- **`qa/candidat/test_v25_lot48_bandeau_desktop.cjs` : 6/6 PASS** (320x568, 360x640, 390x844, 800x360, 914x411, 1366x768) : bandeau desktop 134 px (entre 100 et 148) avec illustration <= 124 px de haut, deux bases completes dans leur cadre, terrain et haut de main visibles ; bandeaux portrait/paysage mobiles inchanges ; en immersion, desactivation confirmee du plancher portrait (echelle <= 0,40 a 360x640, <= 0,31 a 320x568), bouton i proportionnel (44 x echelle), bouton et controle de capacite toujours transformes avec la carte comme au lot 47 R2, clic sur le bouton i ouvrant la fiche, geometrie dans `#game` et sortie d'immersion propres, zero erreur JavaScript.
- Difference avec le HTML publie V25 lot 47 R2 : uniquement le bloc `<style id="v25-lot48-accessibilite">` (verifie par comparaison octet a octet hors bloc).
- Syntaxe des 10 scripts inline : **10/10 OK** ; `scripts/verify-media.cjs` : **238/238 WebP** conformes (assets inchanges).

## Limites

- Firefox uniquement, dimensions simulees (pas de telephone Android physique) ; pas de campagne complete 820 (compteur QA-CADENCE-01 : 1 lot depuis la reference V25 lot 47 R2 ; tests cibles suffisants, campagne complete vers ~10 lots ou avant publication sur demande).
- Les parcours en ligne reels avec Worker local n'ont pas ete rejoues localement (`wrangler` non installe sur ce poste) ; le CSS du bandeau desktop est partage solo/en ligne (`:is(#basesSection, .online-stats)`) et la fonction d'alignement est identique au lot 47 R2 qualifie.
- La recette manuelle du proprietaire sur appareil physique reste requise avant publication ; aucune publication n'est effectuee par ce lot.
