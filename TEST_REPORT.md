# Rapport synthétique de qualification

## Référence Web publiée
v2.10.3 : [PR #1](https://github.com/draconm01/technologie-web-test/pull/1), fusion [`4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25`](https://github.com/draconm01/technologie-web-test/commit/4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25). Candidat qualifié : [`114b0d3`](https://github.com/draconm01/technologie-web-test/commit/114b0d305a6239bcb11fc76fac1aebd4cd4db0a0) (arbre repris sans modification par la fusion). [déploiement GitHub Pages n° 47921127042](https://github.com/draconm01/technologie-web-test/actions/runs/47921127042) réussi. Après publication, vérification HTTPS de l’empreinte du HTML et de la taille et de l’empreinte des **238 WebP**. SHA-256 du HTML servi : `68240ef58728aebd28fce0d8aa4e3b1977fab7e385d295a5274736e705ad9d90`. Le contrôle du site ne remplace pas un test de jeu ; aucune campagne fonctionnelle n’a été relancée à la fusion ni lors de l’alignement documentaire.

## Portée et limites de compatibilité

| Support | Preuve et portée |
| --- | --- |
| Chromium sur environnement de test | 793/793 dans la campagne locale finale ; contrôles web en affichage PC et mobile émulé. Pas un essai sur téléphone physique. |
| Firefox 159.0 PC | 8/8 de jeu et 13/13 d’affichage ciblés, dont des dimensions mobiles sans mode tactile. Pas Firefox pour Android. |
| WebKit 27.2 sous Linux | 4/4 ciblés. Pas Safari sur iPhone. |
| Firefox Android | Aucun test du jeu. L’installation sur l’émulateur non accéléré n’a pas abouti ; ce n’est pas un échec fonctionnel du jeu. Android physique en pause. |
| Safari sur iPhone | Aucun essai sur appareil réel documenté dans cette qualification. |
| Performances | Mesures locales indicatives uniquement, sans seuil de qualification ; pas de mesures représentatives d’un téléphone physique ou d’une connexion réelle. |

Les détails des essais Firefox, WebKit et des résultats intermédiaires restent dans le [rapport pré-fusion archivé](https://github.com/draconm01/technologie-web-test/blob/4fd12b7f44aa824a7042e8bc9443bf2bbbf01a25/TEST_REPORT.md). Ses anciens verdicts, résultats CI et consignes de reprise correspondent aux candidats de l’époque et non à la version publiée. Voir aussi le [bilan final local pré-fusion](https://github.com/draconm01/technologie-web-test/blob/114b0d305a6239bcb11fc76fac1aebd4cd4db0a0/QA_FINAL_SUMMARY.md).

## Bilan de la campagne finale locale — 2026-12-07
Base QA `9f5476bf81acd755dc255e622d1357d03795efd2`. Jeu intact. Nouveau fichier de tests Web : `tests/web-regressions.spec.cjs` (SHA-256 `beadc559411d9d76e4f0348361317872a073d9c57a0395579a403584690cb9e3`). Générateur : `scripts/prepare-historical-web-checks.cjs` (SHA-256 `5c06ecc1352378b5362b8b46d4f0a3c672a0d17937f241f9d9be7aea804eb8e2`). Chromium 158.0.8127.0 / Playwright 1.65.1 / Node 24.22.3, HTTP local. Après les vérifications ciblées, un seul lancement combiné de 793 cas, plus le contrôle médias : **127/127** fonctionnels Web, **2/2** smoke, **664/664** historiques adaptés, **238 WebP**. Durée totale Playwright : 6 min 10 s.

Neuf nouveaux tests d’interface comparent deux états qui ne diffèrent que par l’identité des cartes cachées du joueur, sans modifier la taille de sa main, la taille du paquet ni le plateau visible. Pour Découverte, Stratégique et Expert, vérifier trois décisions observées : déploiement et attaque de l’IA, attribution d’un blocage et réponse de contre. Les neuf cas ciblés ont réussi en 16,3 s. Ils complètent la matrice historique mais n’en reproduisent pas les six factions ni les deux sièges en interface.

Périmètre historique : 2 parcours à l’URL Web réelle, 600 comparaisons du moteur Web instrumenté dans Chromium, et 62 cas en exécution isolée du moteur ou de son pilote. Le jeu public n’est pas modifié : le pont de test, rendu neutralisé pour ces comparaisons, n’est injecté qu’en copie de test. L’oracle indépendant est l’extraction historique épinglée, pas un second jeu de résultats produit par le candidat. Les 18 départs et 18 duels du pilote correspondaient ; le catalogue dénombre 116 identifiants dans chaque moteur, sans différence sur les attributs métier comparés. Les 132 états associés aux 24 cas avancés et 108 différentiels ne sont pas textuellement identiques dans leur journal. Les assertions portent toujours sur l’état complet, avec une normalisation limitée aux espaces, à deux séparateurs et au signe de présentation du débit ; aucun extra ni statistique n’est masqué.

Échantillon local Chromium 158, 7 contextes neufs par profil. Médianes (min–max), en ms : PC 1280 × 800, accueil **272 (243–563)**, première carte **185 (154–346)**, résolution sur plateau chargé **97 (83–107)** ; format tactile émulé 320 × 720, **268 (205–321)**, **149 (123–210)**, **88 (74–104)**. Les mesures incluent l’interaction Playwright et l’attente de visibilité de l’élément. Aucun débit Internet, Android physique ni objectif de performance contractuel n’est représenté.

Le générateur `scripts/prepare-historical-web-checks.cjs` vérifie 18 empreintes Git des entrées historiques et exige un dossier de sortie neuf hors du dépôt Web. Utiliser `node scripts/prepare-historical-web-checks.cjs <dossier-prive-tests-active> <dossier-temporaire-hors-depot>`. Avec Playwright 1.65.1 et Chromium 158.0.8127.0, servir la racine Web en HTTP local à l’URL `QA_BASE_URL` (par défaut `http://127.0.0.1:8765/`), pointer le projet historique Chromium sur le dossier généré et ajouter les dépendances Playwright du dépôt Web à la résolution de modules (par exemple `NODE_PATH`). La campagne locale a agrégé les configurations Web fonctionnelle et smoke et le projet historique, avec 4 workers sans nouvelle tentative. Aucun fichier historique n’est inclus dans le dépôt Web.

Aucun échec, test ignoré ou réessai dans la campagne finale. Le journal historique n’est pas garanti à l’identique ; la normalisation est uniquement dans le test. La mise en ligne a ensuite été validée séparément ; les essais sur appareils réels restent distincts.

Cette exécution locale, antérieure à la fusion, n’a pas modifié le jeu, lancé GitHub Actions ni déployé le site.
