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