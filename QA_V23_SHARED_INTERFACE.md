# État de diffusion et complément documentaire V23

V23 publiée sur main le 29/12/2026, commit `7a4386562e34bae683d78d3209727024ee934c8a`. Pages natif réussi, 240/240 ressources publiques conformes. Le [complément documentaire et catalogue](QA_V23_CATALOGUE_CONSOLIDATION.md) conserve le rapport complet ci-dessous à son empreinte réelle et actualise uniquement trois métadonnées du catalogue, avec 7/7 contrôles Firefox sur une nouvelle empreinte. Les résultats intégraux ci-dessous ne sont pas présentés comme rejoués sur la consolidation.

---

> **Mise à jour du 29/12/2026 à 09 h 53 CET :** l’utilisateur a autorisé la publication sur main de cette V23 qualifiée pour recette manuelle. Les mentions d’absence d’autorisation ci-dessous décrivent l’état au moment de la campagne, avant cette décision. Les résultats techniques restent inchangés.

# TECHNOLOGIE — V23 en préparation : interface commune simple/multijoueur

## Décision de conception (28/12/2026)

Une seule définition des composants de jeu et de leurs paramètres visuels. Le mode de partie ne doit plus choisir une seconde maquette : il choisit la source des données et la destination des commandes. Le moteur solo reste autonome et le serveur multijoueur reste l'autorité. Ne jamais transmettre au client les cartes cachées, secrets de salon ou l'état serveur complet.

## Candidat de travail

Base publique préservée : 88ad77b, V22.1 ; aucune fusion ni publication. Le composant `BATTLE_VIEW` est commun aux deux adaptations : terrain/rangées, faces de carte/base, métriques, tri (indices originaux conservés), Journal (repli/aperçu/alignement), cadre du plein écran, politique de taille et transformation proportionnelle, validation des attaquants et indications de phase. Les styles communs sont regroupés dans les mêmes blocs de déclarations ; les classes de montage et les contrôles d'action spécifiques restent nécessaires pour les deux hôtes. Les fonctions de rendu ne décident pas des coups légaux côté serveur. Les choix des attaquants en ligne restent une phase de présentation client ; le serveur reçoit les commandes historiques declareAttack/passCombat/endTurn. La préférence de tri reste la même préférence locale. Aucun changement de source Worker, de données de jeu, d'assets ou de workflows.

## Conditions de validation avant diffusion

- Comparer sur Firefox le jeu simple et deux joueurs dans un salon **local fictif**, pas la production.
- Clair/sombre, trois tailles de texte, trois tailles de cartes, portrait classique et paysage immersif, A/B et seuils utiles/rotation ; aucune coupure de carte, proportion largeur/hauteur et contenu conservés.
- Journal compact et déplié, bord des commandes, flèches et Échap, noms et couleurs, panneau Infos et outils, tri visible et indices serveur inchangés, indicateurs d'énergie et de PV selon faction. Vérifier les sélections et commandes clavier/tactiles, les fiches et les overlays.
- Tour principal, choix des attaquants (zéro/une/plusieurs, retour), défense, fenêtres Technologie, adverse en attente, victoire, reprise/reconnexion et fermeture du plein écran.
- Réutiliser la campagne consolidée Firefox seule, garder 820 IDs historiques/818 oracles sans refaire les mêmes specs ; intégrer les nouveaux tests de contrat et adapter les anciennes assertions uniquement si le changement utilisateur les rend obsolètes. Les anciens résultats V22 ne valent pas preuve sur le nouveau candidat.
- Vérification visuelle et sur téléphone réel distinctes ; durabilité et production Worker non démontrées.
- Pas de GitHub Actions, pas de ChatGPT Work, aucun push main ni déploiement Worker sans autorisation et qualification.

## État
Contrôles structurels et syntaxiques exécutés ; recette navigateur et qualification globale à réaliser. Le changement est conservé sur une branche locale isolée, pas sur le site public.
### Reprise du 29/12/2026

Première qualification du candidat 76a6c03 : 820/820 identifiants historiques, 818 oracles distincts, 22 lots PASS bruts, contraste en ligne corrigé et 19 écarts de comparaison de mains aléatoires résolus par un banc déterministe séparé (336 états, zéro écart, zéro erreur). Le comparatif 18 profils de cartes a réussi, mais la revue des captures a révélé l'énergie non visible sur les bases en immersion multijoueur : le sélecteur d'affichage compact ne couvrait que le solo. Le correctif regroupe les deux sélecteurs dans la même règle, sans toucher aux commandes ni au Worker. Le nouveau lot partagé contrôle 36 profils (3 tailles de cartes, 3 de texte, 2 thèmes, 2 hauteurs utiles 390/320 px), structure, visibilité et contenu des cartes, énergie, PV et jauges, sans confondre le calque d'animation solo avec les zones du terrain. Les résultats précédents restent relatifs à leur empreinte respective. Qualification du nouveau candidat en cours, aucune publication autorisée.

## Qualification finale du 29/12/2026 — Firefox uniquement

**Résultat : éligible à la revue technique ; publication non autorisée.** Candidat produit `da6ccb319c4fc241ed71c5c70ef190867508085e`, HTML SHA-256 `eb4ebb069a420adb297932fdb9715cc70dd2e0913c25c74b782c079974c0a0aa`. Campagne achevée à 07 h 10 CET, diagnostic complémentaire à 07 h 22. Le contrôle final non modifié a accepté les 26 lots, 820 identifiants / 818 oracles distincts. Preuve locale `final-evidence-v23.json`, SHA-256 `d0c7e264f97c7061f3ae90b2ac1610bfe565930d4f5916df173f0681fcc20824`. Les rapports bruts, empreintes et justificatifs sont conservés dans le dossier de qualification local ; ils ne sont pas inclus dans le dépôt public.

| Contrôle | Résultat exact |
| --- | --- |
| Registre historique | 820/820 PASS (818 exécutions distinctes : 154 Web, 2 smoke, 662 moteur instrumenté) |
| Comparaison terrain solo/hôte/invité | 36/36 profils PASS, 2 hauteurs utiles 320/390 px × 3 tailles carte × 3 tailles texte × 2 thèmes ; énergie/PV/jauges et contenu visible conservés |
| Tutoriels | 30/30 audits, 25/25 contrôles module 2, 42/42 placement, 6/6 sortie |
| Interface, pages et immersion | 561 contrôles interface, 668 contrôles sur 26 parcours, 18/18 profils immersion |
| Interaction, visuel, catalogue, titres | 3/3, 12/12, 7/7, 6/6 |
| Médias et politique QA | 238/238 médias, 30/30 contrôles de politique |
| Multijoueur local | Lots UI, flux, 8 parties moteur, WebSocket, lobby et phases C/D réussis ; serveur de production non testé/déployé |
| Thèmes | 1 333 états, 54 670 contrastes mesurés, zéro échec de contraste ou erreur JS, 23 444 gradients sans minimum sous le seuil ; 39 964 mesures indéterminées, non assimilées à un PASS automatique |
| Adjudication thématique | 23 écarts bruts de comparaison d'identités de mains aléatoires en ligne ; contrôle même partie 188 états/6 groupes, banc local à graine fixe 336 états/12 profils, 3 204 contrastes, zéro écart, zéro erreur ou échec ; aucun changement du Worker réel |
| Revue visuelle ciblée | 80 captures matrice, 24 factions, 12 même partie, 26 comparatif ; six factions vérifiées, 1 397 mesures / 1 912 gradients, zéro échec ; couverture non exhaustive |

Bilan : **23 lots PASS bruts, 3 lots résolus par adjudication documentée** (matrice, même partie, factions), aucun échec non résolu au contrôle final. Les codes bruts 1/2, l'identité des rapports et les preuves de réconciliation sont conservés, non réétiquetés comme codes 0. Le banc déterministe est une copie strictement locale (seule la graine de test change) et ne doit jamais être déployé. L'affichage proportionnel et les composants communs sont qualifiés dans les configurations testées, pas une identité pixel à pixel de toutes les interfaces : les commandes et états spécifiques restent adaptés au mode de jeu. Aucun test sur un téléphone Android physique n'a été exécuté pour ce candidat. Les contrôles ne constituent ni certification WCAG exhaustive ni qualification de production ou de durabilité TX1.

V22.1 publique, base `88ad77b`, préservée. Aucun push, fusion main, GitHub Actions, ChatGPT Work, déploiement Worker ni modification des règles ou du stockage. La notice de confidentialité préexistante conserve un contact à compléter et une mention d'hébergement futur : point documentaire séparé, hors périmètre de la mutualisation, à traiter par décision distincte. La publication V23 reste soumise à l'autorisation de l'utilisateur.