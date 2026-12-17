# TP1 — Observations

## Contrôle 1 : tests unitaires
- Manipulation : `node --test`
- Attendu : 2 tests réussis, 0 échec.
- Observé : <coller les lignes # tests / # pass / # fail>
- Explication : les attentes du sujet sont écrites dans bulletin.test.mjs ;
  elles comparent titre() et le contenu de bulletin().
- Preuve : sortie du terminal (ou capture).

## Contrôle 2 : build local
- Manipulation : `npm run build && cat dist/bulletin.txt`
- Attendu : dist/bulletin.txt contient « Bulletin du campus » puis
  « Atelier Git - 14 h ».
- Observé : coller la sortie
- Explication : build.mjs lit bulletin() et écrit le fichier dans dist/.
- Preuve : chemin dist/bulletin.txt.

## Contrôle 3 : chaîne interrompue sur échec
- Manipulation : rm dist/bulletin.txt ; titre remplacé par « Bulletin du club » ;
  `npm run verifier` ; `ls -a dist`
- Attendu : 1 test rouge, build non exécuté, dist/ existe mais bulletin.txt absent.
- Observé : <coller les lignes not ok et la sortie de ls -a dist>
- Explication : `&&` n'exécute build que si test réussit.
- Preuve : sortie du terminal.

## Contrôle 4 : relance après correction
- Manipulation : rétablir « Bulletin du campus » ; `npm run verifier`
- Attendu : 2 tests verts, fichier recréé.
- Observé : <coller la sortie>
- Explication : la correction rétablit l'assertion attendue, la chaîne repart.
- Preuve : chemin dist/bulletin.txt.

## Question : un ancien artefact prouve-t-il le dernier build ?
Non : sa présence peut dater d'un build antérieur. Seul le statut / journal
du dernier run prouve que le dernier build a réussi.

## Définitions
- Automatisation : exécution par une machine de tâches répétitives
  (tests, build) sans intervention manuelle.
- CI : intégration fréquente des changements ; chaque push/PR est validé
  automatiquement pour détecter les régressions tôt.
- Livraison continue : tout changement validé est prêt à être déployé ;
  la mise en production reste une décision humaine.
- Déploiement continu : tout changement qui passe les contrôles est déployé
  automatiquement en production.
