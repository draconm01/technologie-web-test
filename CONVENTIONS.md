# Conventions — actualisation 01/01/2027

Firefox uniquement ; aucun workflow GitHub Actions de test ni déploiement Worker. Le contrôle médias couvre les 238 WebP et 47 WAV. Le registre historique et les recettes ciblées possèdent des preuves datées distinctes. Les branches et les sauvegardes sont préservées ; pas de suppression non autorisée. Les références antérieures ci-dessous sont historiques.

---

# Conventions — actualisation V25 lot 47 R2, 31 décembre 2026

- **Dépôt public** : fichiers texte en LF via `.gitattributes` ; les empreintes SHA-256 publiées portent sur les blobs Git LF (pas sur une copie de travail CRLF). Licence « tous droits réservés » (voir `LICENSE`).
- **Lot produit** (toute modification de `index.html` ou des assets) : nouvelle empreinte, tests ciblés Firefox, entrée en tête de `CHANGELOG.md`, mise à jour de `SPEC_INTERFACE_PAGES.md` et de `TEST_REPORT.md` (ou renvoi explicite), index de preuves `QA_V25_<lot>_EVIDENCE.json`, puis tag Git après qualification et autorisation. Un lot documentaire ou d'hygiène seul ne change jamais l'empreinte du produit.
- **Branche `main`** : publication uniquement après autorisation ; préserver les branches et l’historique, pas de suppression ni de réécriture sans accord explicite.

## Actualisation V23, 29 décembre 2026

Firefox exclusivement pour les tests navigateur ; conserver les résultats historiques datés, ne pas répéter Chromium/WebKit. Plan unique des 27 étapes/lots `node scripts/final-qualification-plan.cjs --list` (inventaire seul). Une preuve appartient exactement au candidat exécuté ; pour un complément exclusivement documentaire, démontrer les octets hors périmètre inchangés, vérifier les tests concernés et expliciter l'empreinte de preuve différente. Le catalogue ne doit jamais afficher comme exécuté un candidat sans preuve. Aucun push main, déploiement Worker ou activation GitHub Actions de test sans autorisation. Les conventions historiques restent ci-dessous.

---

# Conventions de travail — actualisation 22 décembre 2026

Garanties locales standard retenues le 19 décembre ; migration automatique des anciennes sauvegardes annulée, import manuel conservé. Ne pas promettre la détection d'un recul complet du poste. D02-A2 est distincte de la version locale. Aucune nouvelle publication, modification de règles, fusion produit, test GitHub Actions ou manipulation de sauvegardes réelles sans mandat adapté.

Identifier le dépôt, la branche, le candidat et les empreintes exactes ; ne pas assimiler modèle et preuve native. Les campagnes navigateur sont regroupées avant livraison sauf mandat spécifique. Les rapports de qualification historiques restent associés à leur version. Toute nouvelle diffusion nécessite un GO explicite.

## Historique des conventions du 7 décembre (non prescriptif en cas d'écart)

- Identifier explicitement dépôt, branche, version et SHA ; ne pas confondre Web et HTML autonome.
- Vérifier le HEAD de `main` et partir d’une branche dédiée pour chaque nouveau lot. La branche QA v2.10.3 est une référence historique. Limiter les commits, contrôler le diff et soumettre à revue avant toute fusion explicitement validée.
- Ne pas modifier volontairement règles, équilibrage, cartes, factions ou médias pendant une qualification.
- Distinguer faits vérifiés, résultats historiques, hypothèses et propositions. Ne jamais inventer un résultat ou masquer un test échoué.
- Tester les corrections et les non-régressions ; conserver les preuves (run, SHA, environnement). Ne pas supprimer de tests sans justification et validation.
- Conserver les rapports historiques avec des liens vers leur commit. Après chaque étape significative, actualiser les documents de suivi concernés en séparant état publié, éléments historiques et tâches ouvertes. Ne pas recopier les logs volumineux.
- Reprise IA : lire les six documents, puis uniquement les extraits nécessaires ; résumer les résultats des outils, éviter les dumps de HTML et logs. Si une information manque, consulter sa source ciblée.
- Ne pas publier de secrets, jetons, données personnelles ou contenus privés dans le dépôt Web public.

## Cadence de qualification Web par lots
- Regrouper 3 à 5 scénarios cohérents par lot lorsque le périmètre le permet ; ne pas créer de doublons pour atteindre un quota. Comparer les cas historiques au registre avant de les réécrire.
- Pendant les travaux, exécuter uniquement les tests ciblés sur les changements du lot. Sur QA, documenter où ils ont été exécutés et leur résultat sans présenter le lot comme qualifié globalement.
- Lancer la campagne Chromium locale complète une seule fois à la fin de l’ensemble des travaux, sur le candidat final, avec les smoke et le contrôle intégral des médias. Ne la lancer ni à la fin d’un lot intermédiaire ni lors d’un audit documentaire. Un échec ou une preuve manquante bloque la qualification finale.
- Documenter les résultats et le prochain lot dans le dépôt. Garder les 664 cas historiques distincts de leurs équivalents Web. Pas de GitHub Actions pour ces lots ; Android physique en pause ; aucune fusion vers `main` sans validation.

## Publication et compatibilité
- Enregistrer séparément le SHA du candidat testé, le SHA de fusion et la preuve de déploiement. Un contrôle d’intégrité du site ne vaut pas une campagne fonctionnelle.
- Distinguer largeur mobile sur navigateur PC, profil tactile émulé et appareil réel. Ne pas présenter Firefox PC comme Firefox Android, ni WebKit Linux comme Safari sur iPhone.
- Une fusion validée ne vaut pas autorisation pour les suivantes. Ne pas ouvrir de PR qui déclencherait GitHub Actions automatiquement sans accord.
