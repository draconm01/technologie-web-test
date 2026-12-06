# TECHNOLOGIE v2.10.3 — version de test GitHub Pages

Cette distribution découple **229 des 238 illustrations WebP** du fichier `index.html` pour le chargement à la demande. Le gameplay et le catalogue ne sont pas modifiés.

- Source : `TECHNOLOGIE_v2.10.3_guide_factions_fiches_compactes.html`.
- `assets/art/*.webp` : 229 images originales extraites à l’identique, sans recompression. Neuf blocs Base64 irréguliers ont été conservés à l’identique dans `index.html` afin de ne pas altérer les visuels de référence.
- `index.html` : mêmes règles et mêmes données de gameplay ; les liens vers les 229 images remplacent leurs données Base64.
- Les sauvegardes d’un autre domaine ou d’un fichier local ne sont pas automatiquement reprises : l’origine HTTPS a un stockage distinct.

## Publication

Copier `index.html`, `.nojekyll`, `assets/` et `README.md` à la racine du dépôt `draconm01/technologie-web-test`. Puis **Settings → Pages → Deploy from a branch → main / (root)**.

Adresse attendue après activation : `https://draconm01.github.io/technologie-web-test/`.

## QA

Ne pas diffuser publiquement avant la recette navigateur sur l’URL publiée : chargement réseau, images, parties, sauvegardes et mesures mobile. Les tests locaux ne prouvent pas les performances Internet.
