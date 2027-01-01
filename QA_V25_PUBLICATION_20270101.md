# TECHNOLOGIE - complement V25 du 1er janvier 2027
Publication sur main autorisee par le proprietaire le 01/01/2027 a 04 h 09 CET. Conservation de l'historique public, sans reintroduire le suivi automatique annule du bandeau Tour, sans GitHub Actions de test, sans deploiement du Worker.
## Produit
- Animations tactiques de combat, technologies et rythme de jeu : moteur partage simple/multijoueur, reduction d'effets disponible.
- Identite sonore originale : 47 ressources WAV (3 musiques, 7 ambiances de louange instrumentale et 37 effets/signatures), volumes separes, une seule piste de fond a la fois, sans orgue, violon et plusieurs instruments. Les titres de morceaux sont originaux ; aucune oeuvre ni enregistrement tiers.
- Pied compact : marge gauche de 12 px des statistiques d'unite/jeton ; pieds gris et liseres conserves. Surbrillance pulsee des cartes selectionnees et cibles, sans mouvement ni interception du clic, respect du mouvement reduit et des effets desactives.
- Aucun changement des regles ou du Worker de production ; design natif partage ; suivi automatique du bandeau Tour annule.
- HTML SHA-256 bf3e68d5dff7f381a1649a680abcc66b5b24b7f7e2a6d91d883e0ee418f479f5 ; manifest audio Git LF SHA-256 2d008f3536898f5c0dae359fc5c2f211ab09f068babf24dbff824ddf3c5d0d99.
## Preuves et limites
- [Animations](QA_V25_ANIMATIONS_20261231.md) : 27/27 groupes cibles sur candidat animations.
- [Audio initial](QA_V25_AUDIO_20261231.md), [exclusivite](QA_V25_AUDIO_EXCLUSIVITE_20270101.md), [refonte](QA_V25_AUDIO_V2_20270101.md) : preuves intermediaires datees, non cumulees comme oracles distincts.
- [Louange](QA_V25_AUDIO_LOUANGE_20270101.md) : 9/9 groupes Firefox, 47/47 fichiers decodes, sur candidat sonore avant le dernier lot CSS.
- [Cartes](QA_V25_CARD_HIGHLIGHT_20270101.md) : 6/6 groupes Firefox sur l'HTML final (5 solo dont immersion et mouvement reduit, multijoueur reel a deux clients sur Worker local), sans erreur JavaScript. Banc unitaire de vue partagee maintenu : 22/22 controles (19 vue partagee et 3 plan de qualification).
- La suite de presentation ajoute les recettes tactique, audio et surbrillance, sans duplication Chromium ni reexecution du registre. 820/820 identifiants historiques demeurent qualifies sur l'instantane V25 lot 47 R2 du 31/12/2026, non rejoues sur le complement. Le catalogue des 818 controles, 2 aliases et 31 archives reste date de cette preuve, sans falsifier son empreinte.
- Qualification physique Android et audition subjective non certifiees ; nouvelle campagne complete apres un lot suffisant d'evolutions selon decision utilisateur. Aucun resultat de qualification de production du Worker.
- Chemins locaux anonymises dans l'un des rapports intermediaires, preuve brute preservee localement.

## Vérification après publication

Commit main f8543eca904606529766c105dd1da9d91bc3c306, 294/294 ressources GitHub Pages identiques aux blobs publiés. Le 01/01/2027, la recette audio a été rejouée sur l'HTML final : 9/9 groupes et 47/47 décodages. Les contrôles de la partie Qualité et développement et les vérificateurs de médias sont consolidés dans [QA_V25_CONSOLIDATION_20270101.md](QA_V25_CONSOLIDATION_20270101.md).
