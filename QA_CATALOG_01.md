# Consolidation du 01/01/2027

Le catalogue des 818 contrôles, 2 aliases et 31 archives (849 entrées) est intact et garde la preuve du lot 47 R2. La rubrique « Recettes ciblées et compléments récents » présente séparément six suites et 42 groupes avec leur date, empreinte et fichier de preuve. 10/10 parcours Firefox, page autonome et hors connexion. Aucun nouveau résultat global déclaré. [Rapport](QA_V25_CONSOLIDATION_20270101.md).

---

# Complement V25 du 01/01/2027
Le catalogue historique ne change pas : sa preuve reste le lot 47 R2 du 31/12/2026. Les nouveaux tests ciblés d'animations, de son et de surbrillance sont consignes dans [le rapport de livraison](QA_V25_PUBLICATION_20270101.md) et integres a la suite de presentation. Pas de nouvelle qualification globale.
---
# QA-CATALOG-01 - V25 lot 47 R2 (31/12/2026)

Page et ressources independantes dans `quality/`. Derniere preuve datee : V25 lot 47 R2 (820/820 identifiants, 818 oracles distincts, deux aliases, 31 archives, 849 entrees). Mise a jour limitee aux trois metadonnees de preuve dans `quality/catalogue-data.js`; objets identiques, HTML inchange. 10/10 Firefox et 3/3 controles structure. [Qualification et empreintes](QA_V25_LOT47_QUALIFICATION.md). L'ancien catalogue demeure conserve, sans sources privees ni rapports bruts.

---

# QA-CATALOG-01 — consolidation V23, 29 décembre 2026

Le catalogue V22 a été intégré et publié, puis conservé dans V23. Le complément documentaire V23 actualise strictement la référence de preuve (date 2026-12-29, V23 et SHA qualifié), 818 lignes distinctes et 31 archives conservées byte/objet pour objet, 2 aliases, 849 entrées et 22 pages. 7/7 tests ciblés Firefox réussis sur l'empreinte distincte. [Rapport complet](QA_V23_CATALOGUE_CONSOLIDATION.md). Les mentions ci-dessous de candidat V22 non publié décrivent une préparation historique, pas l'état courant.

---

# QA-CATALOG-01 — candidat V22, 28 décembre 2026

> Mise à jour V22 : campagne Firefox consolidée, éligible à la revue technique locale ; diffusion sur main autorisée par le propriétaire le 28/12/2026 à 21 h 18 CET. Voir [QA_V22_QUALIFICATION.md](QA_V22_QUALIFICATION.md). Les résultats ci-dessous restent historiques et datés.

**Statut : préparé sur copie indépendante de V21, non publié.** HTML SHA-256 `15e1f79d2259b59eb05b299ff1f59afebbe53d17399bb894662e2fdf4e6c1e1c`. Référence publique V21 : `8741c5bbe94a64a9d85d38879beaceea8ffe2e20`.

## Intégration

- 818 contrôles historiques distincts (156 Web et 662 moteur instrumenté), 2 aliases d'identifiants (820 IDs). Les 129 entrées de l'ancien catalogue correspondant exactement au registre sont liées et leurs extraits historiques conservés. Les 31 autres archives complémentaires sont maintenues, soit 849 entrées consultables sans doublon du registre.
- Recherche accent-insensible par identifiant, alias, nom de fichier ou objectif ; filtre par catégorie, sections dépliables et 40 entrées par page. Les 818 lignes sont accessibles sans serveur et sans réseau.
- Résultats de l'exécution V21 datée du 28 décembre 2026 affichés comme instantané de preuve, jamais comme résultat du candidat V22. Empreinte de référence visible ; les scripts privés et détails de preuve bruts ne sont pas inclus. Les titres historiques sont conservés à l'identique.
- Présentation harmonisée avec l'existant en clair/sombre et responsive. Seuls le rendu, les données embarquées et le CSS du catalogue ont changé dans index.html ; suppression de ces deux ajouts et restauration du bloc d'origine reproduisent exactement l'HTML V21. Assets, moteur, sauvegardes et serveur inchangés.

## Qualification ciblée

`node <playwright-cli> test --config qa-catalog.config.cjs` avec Firefox installé localement. `QA_EXPECTED_SHA256` lie les tests au candidat exact. Le banc héberge le jeu en loopback et refuse les appels externes.

7/7 PASS, 0 échec/instable/ignoré (16,5 s) sur empreinte V22 ci-dessus : parcours exhaustif des 22 pages, 818 IDs exacts une seule fois, 31 archives, deux aliases, filtres et absence de résultats fictifs ; six cas portrait/paysage/bureau × clair/sombre, lisibilité, contrastes calculables, fermeture et absence de débordement. Revue visuelle ciblée clair/sombre sur bureau et portrait. Pas de recette physique Android, pas de campagne consolidée V22 effectuée. Les tests de V21 ne sont pas transférés comme qualification V22.

Le générateur `scripts/build-permanent-qa-catalog.cjs` vérifie le rapport d'exécution complet, le mapping des 820 identifiants, ses statuts, aliases et empreinte, puis ne copie que les données publiques et la preuve datée. Repositionner le résultat du catalogue sur une nouvelle version seulement après une véritable nouvelle preuve ; toute persistance d'un ancien résultat est explicitement datée. Le générateur est déterministe sur la même preuve.

**Suite :** lancer la campagne consolidée Firefox sur le candidat exact après accord de diffusion ; intégrer la config des 7 nouveaux tests à cette campagne sans les compter deux fois. Les tâches QA-PERF-01 et QA-PERF-02 restent séparées, aucune optimisation des workers ni déduplication non autorisée n'a été effectuée. Ne pas publier V22 sur main avant qualification et autorisation.

## Correctif local des titres de la collection, 28 décembre 2026

Candidat V22 préparé, non publié. HTML SHA-256 `f5dd0054c66ec0faac4c44ca96d2cf3b9ba02e8ec74ad28463cf664497182f6e`. Le résultat 7/7 ci-dessus reste attaché à l’empreinte précédente ; la campagne totale de cette nouvelle empreinte n’a pas été lancée.

- TECHNOLOGIE · ENCYCLOPÉDIE et Collection des cartes adoptent le même style d’en-tête que Nouvelle partie : typographie, couleurs, taille, alignement, espace réservé au bouton de fermeture, sans bandeau ni pictogramme. Seul cet en-tête change ; le contenu et la fiche détaillée restent inchangés.
- `node scripts/check-codex-heading-firefox.cjs` : 6/6 PASS sur Firefox, portrait/paysage/bureau × clair/sombre. Comparaison des styles et positions relatifs, absence de chevauchement avec Fermer, maintien des six factions, recherche, filtrage et retour à l’accueil. Les captures portrait et bureau ont été inspectées. Aucun test sur téléphone réel.
- Intégrer ces six contrôles à la future campagne Firefox suivant l’accord de qualification ; pas de publication de V22 en l’absence d’autorisation.
