<div align="center">

# 🗂️ Répartition des tâches & guides d'installation

### Qui fait quoi, quand, et comment tout installer, pas à pas

![Phase](https://img.shields.io/badge/Phase%20actuelle-1%20·%20Prototype-blueviolet?style=for-the-badge)
![Durée](https://img.shields.io/badge/Prototype-2%20semaines-orange?style=for-the-badge)
![Équipe](https://img.shields.io/badge/Équipe-2%20personnes-2ea44f?style=for-the-badge)
![Backend](https://img.shields.io/badge/Backend-Jakarta%20EE%20·%20WildFly%20·%20PostgreSQL-F7941E?style=for-the-badge)
![Frontend](https://img.shields.io/badge/Frontend-React%20·%20Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)

</div>

---

## 📑 Sommaire

1. [👥 L'équipe et qui fait quoi](#1--léquipe-et-qui-fait-quoi)
2. [🗓️ Le planning global](#2-️-le-planning-global)
3. [🖼️ Phase 1 · Prototype (2 semaines)](#3-️-phase-1--prototype-2-semaines)
4. [🧠 Phase 2 · Logique métier](#4--phase-2--logique-métier)
5. [🗄️ Phase 3 · Base de données](#5-️-phase-3--base-de-données)
6. [🧊 Phase 4 · Ferme 3D](#6--phase-4--ferme-3d)
7. [📝 Rapport et présentation (ensemble)](#7--rapport-et-présentation-ensemble)
8. [✅ Suivi : cases à cocher](#8--suivi--cases-à-cocher)
9. [🛠️ Guides d'installation et de configuration pas à pas](#guides-dinstallation-et-de-configuration-pas-à-pas)

---

## 1. 👥 L'équipe et qui fait quoi

| | 👨‍💻 **Idy** | 🎨 **Collègue** | 🤝 **Ensemble** |
|---|---|---|---|
| 🎓 Formation | Développement des systèmes informatiques, parcours **SI** | Réseaux & télécommunications, parcours **RSC** | |
| 🎯 Responsable de | **Tout le backend** : services Jakarta EE (SOAP, REST), logique métier, **base de données**, serveur WildFly, sécurité, déploiement | **Tout le frontend** : application **React**, **design**, maquettes, pages, composants, graphiques, **3D** | **Rapport**, **présentation**, démos, relecture des PR |
| 📁 Dossiers | `services/`, `infra/`, `tests/` (API) | `frontend/` | `docs/` |
| 🔧 Outils principaux | IntelliJ, JDK 21, Maven, WildFly 42, PostgreSQL 17, SoapUI, Postman | VS Code, Node.js 24 LTS, React + Vite, Figma, (Blender en phase 4) | Word / PowerPoint, GitHub |

> [!TIP]
> 🧩 **Le point de contact entre vous deux, ce sont les API.** Idy écrit d'abord les **contrats d'API** et des **données fictives** (tâche T04). Le collègue construit les pages avec ces données, puis les branche sur les vrais services dès qu'ils sont prêts. Chacun avance sans attendre l'autre, et comme vous travaillez dans des dossiers différents (`services/` et `frontend/`), il n'y aura presque jamais de conflit Git.

**Légende :** 👨‍💻 = Idy (backend) · 🎨 = Collègue (frontend) · 🤝 = les deux ensemble · ⏱️ = durée estimée · 📗 = guide à suivre

---

## 2. 🗓️ Le planning global

> [!NOTE]
> Dates proposées en partant du **lundi 7 décembre 2026**. Si vous démarrez à un autre moment, décalez simplement toutes les dates.

```mermaid
gantt
    title SAHRAWATT · Prototype (phase 1)
    dateFormat  YYYY-MM-DD
    axisFormat  %d/%m
    excludes    weekends

    section 🎨 Frontend (Collègue)
    T01 Projet React                    :f1, 2026-12-07, 1d
    T03 Maquettes & charte              :f2, 2026-12-08, 1d
    T05 Layout & composants             :f3, 2026-12-09, 1d
    T07 Accueil & tableau de bord       :f4, 2026-12-10, 1d
    T09 Mon exploitation                :f5, 2026-12-11, 1d
    T11 Catalogue                       :f6, 2026-12-14, 1d
    T13 Simulation (API réelle)         :f7, 2026-12-15, 1d
    T14 Devis & aperçu ferme            :f8, 2026-12-16, 1d
    T16 Responsive & finitions          :f9, 2026-12-17, 1d
    section 👨‍💻 Backend (Idy)
    T02 Environnement & squelette       :b1, 2026-12-07, 2d
    T04 Contrats d'API & mocks          :b2, 2026-12-09, 1d
    T06 Service SOAP Simulation         :b3, 2026-12-10, 1d
    T08 Déploiement & SoapUI            :b4, 2026-12-11, 1d
    T10 Façade REST → SOAP              :b5, 2026-12-14, 1d
    T12 Postman & README backend        :b6, 2026-12-15, 1d
    T15 Intégration avec le front       :b7, 2026-12-16, 1d
    T17 Tests bout en bout              :b8, 2026-12-17, 1d
    section 🤝 Ensemble
    R01 Plan du rapport                 :r1, 2026-12-08, 1d
    R02 Rapport : prototype             :r2, 2026-12-17, 1d
    T18 Démo v0.1-prototype             :milestone, 2026-12-18, 0d
```

| Phase | Période | Objectif | Résultat attendu |
|---|---|---|---|
| 🖼️ **1 · Prototype** | **Semaines 1–2** (7 → 18 déc) | Toutes les pages React + un vrai calcul SOAP | ✅ Démo cliquable, tag `v0.1-prototype` |
| 🧠 **2 · Logique** | Semaines 3–4 | Vrais services REST, composition, sécurité, JMS | ✅ Tag `v0.2-logique` |
| 🗄️ **3 · Base de données** | Semaine 5 | PostgreSQL + JPA, données persistantes | ✅ Tag `v0.3-donnees` |
| 🧊 **4 · 3D** | Semaines 6–7 | Ferme 3D (React Three Fiber) animée par la simulation | ✅ Tag `v1.0-mvp` |
| 📝 **Rapport & présentation** | En continu | Un chapitre à la fin de chaque phase | ✅ Rapport + diapos prêts pour la soutenance |

### 🔁 Routine quotidienne (15 minutes)

1. ☀️ `git switch main && git pull` (voir le [manuel Git](01-MANUEL-GIT-GITHUB.md#12--notre-workflow-à-deux-sur-saharawatt)).
2. 💬 Point rapide : *qu'ai-je fini hier ? que fais-je aujourd'hui ? suis-je bloqué ?* Le collègue dit quelles API il attend, Idy dit lesquelles sont prêtes.
3. 👀 Relire la PR de l'autre s'il y en a une.

---

## 3. 🖼️ Phase 1 · Prototype (2 semaines)

> [!IMPORTANT]
> 🎯 **But du prototype :** une application **React** avec **toutes les pages** de SAHRAWATT (données fictives), et **un vrai calcul** (énergie et puissance PV) fait par le **service SOAP Jakarta EE** à travers une façade REST. Pas encore de base de données, pas encore de 3D.

### 🖼️ Les écrans du prototype (tous 🎨 Collègue)

| Écran | Route React | Contenu |
|---|---|---|
| 🏠 Accueil | `/` | Présentation, bouton « Commencer » |
| 📊 Tableau de bord | `/tableau-de-bord` | Mes exploitations, dernières simulations, indicateurs |
| 🌾 Mon exploitation | `/exploitation` | Formulaire ferme + liste des parcelles |
| 📦 Catalogue | `/catalogue` | Pompes, panneaux, réservoirs, filtres |
| 🧮 Simulation | `/simulation` | Paramètres → résultats (Eh, Ee, Ppv) + avertissement |
| 📝 Demande de devis | `/devis` | Formulaire de demande |
| 🧊 Ma ferme (aperçu) | `/ferme` | Plan 2D / image en attendant la 3D |

### 📅 Semaine 1 · Installation, contrats et premières pages

| N° | Tâche | Qui | ⏱️ | 📗 Guide | ✅ C'est fini quand… |
|:-:|---|:-:|:-:|:-:|---|
| **T01** | Installer Node.js 24 LTS, VS Code, Git ; créer l'application **React (Vite)** dans `frontend/` avec React Router | 🎨 | 1 j | [G12](#g12--créer-lapplication-react-vite), [manuel Git](01-MANUEL-GIT-GITHUB.md) | `npm run dev` affiche la page sur `localhost:5173` |
| **T02** | Installer JDK 21, Maven, WildFly 42, PostgreSQL 17, IntelliJ ; **protéger `main`** ; créer le **squelette Maven** (`simulation-service`, `scenario-service`) | 👨‍💻 | 2 j | [G1](#g1--installer-le-jdk-21) → [G6](#g6--créer-le-projet-maven-multi-modules) | `mvn clean package` produit 2 fichiers `.war` |
| **T03** | **Maquettes** des 7 écrans (Figma ou papier) + **charte graphique** : couleurs 🟧 soleil / 🟦 eau / 🟩 culture, polices, logo | 🎨 | 1 j | — | Maquettes dans `docs/maquettes/`, validées à deux |
| **T04** | **Contrats d'API** (`docs/API.md` : URL, méthode, JSON d'entrée et de sortie) + **données fictives** JSON dans `frontend/src/mocks/` | 👨‍💻 | 1 j | [doc 02 §6](02-SOA-SAHRAWATT-JAKARTA-EE.md#6--le-catalogue-des-services) | Le collègue peut coder toutes les pages sans attendre le backend |
| **T05** | **Layout commun** (en-tête, menu, pied de page) + **composants** réutilisables (bouton, carte, champ de formulaire, tableau) | 🎨 | 1 j | [G12](#g12--créer-lapplication-react-vite) | Toutes les routes partagent le même menu et le même style |
| **T06** | **Service SOAP `simulation-service`** (`@WebService`) : `calculerPompage` + **test JUnit** du cas de référence (20 m³/j, 35 m → 1,91 / 3,47 / 0,93) | 👨‍💻 | 1 j | [doc 02 §8](02-SOA-SAHRAWATT-JAKARTA-EE.md#-service-soap--le-moteur-de-simulation) | `mvn test` vert, WSDL visible |
| **T07** | Pages **Accueil** + **Tableau de bord** (données de `mocks/`) | 🎨 | 1 j | — | Navigation OK, cartes d'indicateurs affichées |
| **T08** | **Déployer** sur WildFly, **tester avec SoapUI**, scripts `infra/wildfly/start.bat` / `start.sh` | 👨‍💻 | 1 j | [G3](#g3--installer-et-démarrer-wildfly-42), [G7](#g7--déployer-un-war-sur-wildfly), [G9](#g9--tester-les-services-soapui--postman) | Réponse SOAP correcte, projet SoapUI dans `tests/soapui/` |
| **T09** | Page **Mon exploitation** : formulaire ferme (nom, localisation, superficie) + ajout de parcelles (culture, irrigation), validation des champs | 🎨 | 1 j | — | Messages d'erreur clairs si un champ est vide ou négatif |

### 📅 Semaine 2 · Le vrai calcul SOA, l'intégration et la finition

| N° | Tâche | Qui | ⏱️ | 📗 Guide | ✅ C'est fini quand… |
|:-:|---|:-:|:-:|:-:|---|
| **T10** | **Façade REST** dans `scenario-service` : `POST /api/v1/simulations/calcul` (JSON) qui **appelle le service SOAP** et renvoie du JSON | 👨‍💻 | 1 j | [doc 02 §9](02-SOA-SAHRAWATT-JAKARTA-EE.md#9--déroulé-dune-simulation) | Postman : JSON en entrée → JSON avec résultats |
| **T11** | Page **Catalogue** : liste + filtres (catégorie, puissance, prix indicatif) | 🎨 | 1 j | — | Les filtres marchent, mention « prix déclaratifs » |
| **T12** | **Collection Postman** des API + `services/README.md` (comment compiler, déployer, tester le backend) | 👨‍💻 | 1 j | [G9](#g9--tester-les-services-soapui--postman) | Le collègue lance le backend seul en lisant le README |
| **T13** | Page **Simulation** branchée sur la **vraie API** (proxy Vite) : formulaire, résultats avec unités, hypothèses, avertissement « estimation » | 🎨 | 1 j | [G13](#g13--relier-react-au-backend-proxy-vite) | Les résultats viennent du serveur, pas du JavaScript |
| **T14** | Pages **Demande de devis** + **Ma ferme (aperçu 2D)** | 🎨 | 1 j | — | Formulaire validé, plan de la ferme affiché |
| **T15** | **Session d'intégration** avec le collègue : WildFly accessible sur le réseau (`-b 0.0.0.0`, pare-feu), corriger les écarts entre contrats et réponses réelles | 👨‍💻 | 1 j | [G3](#g3--installer-et-démarrer-wildfly-42) étape 5, [G13](#g13--relier-react-au-backend-proxy-vite) | La page Simulation marche depuis le PC du collègue |
| **T16** | **Responsive** (téléphone, tablette), finitions du design, tests sur Chrome + Firefox | 🎨 | 1 j | — | Aucune page cassée en largeur téléphone |
| **T17** | **Tests du parcours complet**, une **Issue GitHub** par bug, `README.md` « comment lancer le prototype » | 👨‍💻 | 1 j | — | Toutes les Issues bloquantes fermées |
| **T18** | 🎉 **Démo à deux**, puis tag `v0.1-prototype` | 🤝 | 0,5 j | [manuel Git](01-MANUEL-GIT-GITHUB.md) | `git tag v0.1-prototype && git push --tags` |

> [!WARNING]
> ⚠️ **T13 dépend de T10**, et **T10 dépend de T06**. Tant que T10 n'est pas prêt, la page Simulation affiche les résultats fictifs de `mocks/` : le collègue n'est jamais bloqué.

---

## 4. 🧠 Phase 2 · Logique métier

*Semaines 3–4 · on remplace les données fictives par de vrais services (données encore en mémoire).*

| N° | Tâche | Qui | ✅ C'est fini quand… |
|:-:|---|:-:|---|
| **T19** | `exploitation-service` REST : CRUD fermes + parcelles, **Bean Validation** (`@NotBlank`, `@Positive`) | 👨‍💻 | Tests Postman verts |
| **T20** | `catalogue-service` REST : liste, recherche, filtres | 👨‍💻 | `GET /api/v1/equipements?categorie=POMPE` OK |
| **T21** | Brancher **toutes les pages** sur les vraies API (`src/api/`), états de chargement et messages d'erreur | 🎨 | Plus aucune page n'utilise `mocks/` |
| **T22** | `scenario-service` : **composition** (catalogue + simulation), simulation **horaire** d'une journée type (24 pas), réservoir | 👨‍💻 | Courbe horaire renvoyée en JSON |
| **T23** | **Graphiques** des résultats horaires (Recharts) + **comparaison de deux scénarios** côte à côte | 🎨 | Courbes énergie / débit / niveau du réservoir affichées |
| **T24** | **Keycloak** : realm `sahrawatt`, rôles (`AGRICULTEUR`, `INSTALLATEUR`, `FOURNISSEUR`, `ADMIN`), sécurisation des services (`@RolesAllowed`, client OIDC de WildFly) | 👨‍💻 | Un agriculteur ne voit pas la ferme d'un autre |
| **T25** | **Connexion dans React** (`keycloak-js`), menus selon le rôle, pages protégées | 🎨 | Chaque rôle voit son propre menu |
| **T26** | File **JMS** `SimulationDemandee` + **Message-Driven Bean** : simulation asynchrone avec statut (`EN_COURS`, `TERMINEE`) | 👨‍💻 | Statut consultable par l'API |
| **T27** | Affichage du **statut** de la simulation (chargement, terminé) et des **alertes métier** | 🎨 | Alertes visibles et compréhensibles |
| **T28** | **Alertes métier** (réserve insuffisante, débit insuffisant, besoin non satisfait) + **tests de panne** (service arrêté ⇒ message clair) | 👨‍💻 | Collection Postman à jour dans `tests/postman/` |
| **T29** | Revue commune + tag `v0.2-logique` | 🤝 | Démo de bout en bout |

---

## 5. 🗄️ Phase 3 · Base de données

*Semaine 5 · les données deviennent persistantes dans PostgreSQL.*

| N° | Tâche | Qui | ✅ C'est fini quand… |
|:-:|---|:-:|---|
| **T30** | **MCD / MLD** (UML) + scripts SQL par schéma dans `infra/sql/` | 👨‍💻 | Diagrammes dans `docs/uml/` |
| **T31** | **Datasource WildFly** + **entités JPA** + `persistence.xml` par service | 👨‍💻 | Les données survivent à un redémarrage ([G5](#g5--relier-wildfly-à-postgresql-datasource)) |
| **T32** | **Données de démonstration** (catalogue fictif marqué « démo ») + sauvegarde / restauration (`pg_dump`, `pg_restore`) | 👨‍💻 | Script `infra/sql/demo-data.sql` |
| **T33** | Écrans de **modification et suppression**, pagination, confirmations, gestion des erreurs 4xx / 5xx | 🎨 | CRUD complet utilisable depuis l'interface |
| **T34** | *(optionnel)* **Carte** pour dessiner les parcelles (Leaflet) | 🎨 | La parcelle dessinée est envoyée au backend |
| **T35** | *(optionnel)* **PostGIS** : géométrie des parcelles (SRID 4326) | 👨‍💻 | Parcelle enregistrée et relue |
| **T36** | Tag `v0.3-donnees` | 🤝 | — |

---

## 6. 🧊 Phase 4 · Ferme 3D

*Semaines 6–7 · la ferme virtuelle prend vie.*

| N° | Tâche | Qui | ✅ C'est fini quand… |
|:-:|---|:-:|---|
| **T37** | Page **Ferme 3D** avec **React Three Fiber** + drei : terrain, caméra orbitale (zoom, rotation) | 🎨 | Scène fluide sur un portable courant |
| **T38** | Modèles 3D légers `.glb` (pompe, panneaux, réservoir, tuyaux) avec Blender, compressés, chargés progressivement | 🎨 | Page < 5 Mo |
| **T39** | Placement / déplacement / rotation des objets dans la scène | 🎨 | Les objets se manipulent à la souris |
| **T40** | API `PUT /api/v1/farms/{id}/layout` : enregistrer et relire positions, rotations et paramètres des objets | 👨‍💻 | La scène se recharge à l'identique |
| **T41** | **Animation pilotée par la simulation** (eau qui coule, niveau du réservoir, état de la pompe) | 🎨 | L'animation affiche le débit **calculé** par le serveur |
| **T42** | **Déploiement final** : build React servi par **Nginx** + passerelle vers WildFly + Docker Compose (PostgreSQL, WildFly, Nginx) | 👨‍💻 | `docker compose up` lance tout ([G8](#g8--configurer-la-passerelle-nginx)) |
| **T43** | Tests finaux, répétition de la soutenance, tag `v1.0-mvp` | 🤝 | Démo répétée 2 fois |

---

## 7. 📝 Rapport et présentation (ensemble)

> [!NOTE]
> 🤝 Le rapport et la présentation se font **à deux**. On écrit **un peu à la fin de chaque phase**, pendant que tout est frais, au lieu de tout écrire la dernière semaine. Rangez les sources dans `docs/rapport/` et les captures d'écran dans `docs/rapport/captures/`.

| N° | Tâche | Quand | ✅ C'est fini quand… |
|:-:|---|---|---|
| **R01** | **Plan du rapport** et de la présentation (reprendre le cahier des charges et le rapport existants) | Semaine 1 | Plan validé à deux |
| **R02** | Chapitre **prototype** : captures des écrans, parcours utilisateur, choix de design | Fin de phase 1 | Chapitre relu par les deux |
| **R03** | Chapitre **architecture SOA** : schéma, services SOAP / REST, Jakarta EE, sécurité, JMS | Fin de phase 2 | Schémas à jour |
| **R04** | Chapitre **données** : MCD / MLD, schémas par service | Fin de phase 3 | Diagrammes intégrés |
| **R05** | Chapitre **3D, résultats, tests et limites** + conclusion et perspectives (IoT, jumeau numérique) | Phase 4 | Rapport complet |
| **R06** | **Diapositives** + **démo enregistrée** (au cas où) + répétitions | Dernière semaine | Présentation chronométrée |

---

## 8. ✅ Suivi : cases à cocher

> [!TIP]
> Cochez les cases directement sur GitHub (bouton ✏️ *Edit* sur ce fichier) ou créez une **Issue par tâche** et un tableau dans l'onglet **Projects**.

<details open>
<summary><b>🖼️ Phase 1 · Prototype</b></summary>

- [ ] **T01** 🎨 Projet React (Vite)
- [ ] **T02** 👨‍💻 Environnement, protection de `main`, squelette Maven
- [ ] **T03** 🎨 Maquettes + charte graphique
- [ ] **T04** 👨‍💻 Contrats d'API + données fictives
- [ ] **T05** 🎨 Layout + composants
- [ ] **T06** 👨‍💻 Service SOAP Simulation + JUnit
- [ ] **T07** 🎨 Accueil + tableau de bord
- [ ] **T08** 👨‍💻 Déploiement + SoapUI
- [ ] **T09** 🎨 Mon exploitation
- [ ] **T10** 👨‍💻 Façade REST → SOAP
- [ ] **T11** 🎨 Catalogue
- [ ] **T12** 👨‍💻 Postman + README backend
- [ ] **T13** 🎨 Page Simulation (API réelle)
- [ ] **T14** 🎨 Devis + aperçu ferme
- [ ] **T15** 👨‍💻 Intégration avec le front
- [ ] **T16** 🎨 Responsive + finitions
- [ ] **T17** 👨‍💻 Tests bout en bout + README
- [ ] **T18** 🤝 Démo + tag `v0.1-prototype`

</details>

<details>
<summary><b>🧠 Phase 2 · Logique</b></summary>

- [ ] **T19** 👨‍💻 exploitation-service
- [ ] **T20** 👨‍💻 catalogue-service
- [ ] **T21** 🎨 Pages branchées sur les API
- [ ] **T22** 👨‍💻 scenario-service (composition + horaire)
- [ ] **T23** 🎨 Graphiques + comparaison
- [ ] **T24** 👨‍💻 Keycloak + sécurité des services
- [ ] **T25** 🎨 Connexion React + menus par rôle
- [ ] **T26** 👨‍💻 JMS + MDB
- [ ] **T27** 🎨 Statut + alertes à l'écran
- [ ] **T28** 👨‍💻 Alertes métier + tests de panne
- [ ] **T29** 🤝 Tag `v0.2-logique`

</details>

<details>
<summary><b>🗄️ Phase 3 · Base de données</b></summary>

- [ ] **T30** 👨‍💻 MCD/MLD + SQL
- [ ] **T31** 👨‍💻 Datasource + JPA
- [ ] **T32** 👨‍💻 Données de démo + sauvegarde
- [ ] **T33** 🎨 Modification, suppression, erreurs
- [ ] **T34** 🎨 Carte des parcelles (optionnel)
- [ ] **T35** 👨‍💻 PostGIS (optionnel)
- [ ] **T36** 🤝 Tag `v0.3-donnees`

</details>

<details>
<summary><b>🧊 Phase 4 · 3D</b></summary>

- [ ] **T37** 🎨 Scène React Three Fiber
- [ ] **T38** 🎨 Modèles .glb légers
- [ ] **T39** 🎨 Placement des objets
- [ ] **T40** 👨‍💻 API layout
- [ ] **T41** 🎨 Animation pilotée par la simulation
- [ ] **T42** 👨‍💻 Nginx + Docker Compose
- [ ] **T43** 🤝 Soutenance + `v1.0-mvp`

</details>

<details>
<summary><b>📝 Rapport et présentation</b></summary>

- [ ] **R01** 🤝 Plan
- [ ] **R02** 🤝 Chapitre prototype
- [ ] **R03** 🤝 Chapitre architecture SOA
- [ ] **R04** 🤝 Chapitre données
- [ ] **R05** 🤝 3D, résultats, limites, conclusion
- [ ] **R06** 🤝 Diapositives + répétitions

</details>

---

# Guides d'installation et de configuration pas à pas

> [!IMPORTANT]
> 📌 **Idy** suit G1 → G11 (backend, base, serveur). **Le collègue** suit G12 → G13 (React), plus G1 → G3 s'il veut faire tourner le backend sur son propre PC (sinon il utilise celui d'Idy par le réseau, voir G13).
> 📌 **Quand vous installez le même logiciel, prenez exactement la même version** (voir le tableau du [document 02 §10](02-SOA-SAHRAWATT-JAKARTA-EE.md#10--les-logiciels-à-télécharger-versions-compatibles)).
> 🪟 Les exemples sont pour **Windows** (le plus courant) ; les équivalents **Linux/macOS** sont donnés à chaque fois.
> 📂 Conseil : créez un dossier **`C:\dev\`** (sans espaces ni accents) pour y mettre Maven, WildFly et les pilotes.

| Guide | Sujet |
|:-:|---|
| [G1](#g1--installer-le-jdk-21) | ☕ JDK 21 |
| [G2](#g2--installer-maven-39) | 🪶 Maven 3.9 |
| [G3](#g3--installer-et-démarrer-wildfly-42) | 🟥 WildFly 42 |
| [G4](#g4--installer-et-configurer-postgresql-17) | 🐘 PostgreSQL 17 |
| [G5](#g5--relier-wildfly-à-postgresql-datasource) | 🔌 Datasource WildFly ↔ PostgreSQL |
| [G6](#g6--créer-le-projet-maven-multi-modules) | 🏗️ Créer le projet |
| [G7](#g7--déployer-un-war-sur-wildfly) | 🚀 Déployer un `.war` |
| [G8](#g8--configurer-la-passerelle-nginx) | 🚪 Passerelle Nginx |
| [G9](#g9--tester-les-services-soapui--postman) | 🧪 SoapUI & Postman |
| [G10](#g10--configurer-lide) | 🧠 IntelliJ / Eclipse |
| [G11](#g11--dépannage) | 🆘 Dépannage |
| [G12](#g12--créer-lapplication-react-vite) | ⚛️ Créer l'application React (Vite) |
| [G13](#g13--relier-react-au-backend-proxy-vite) | 🔗 Relier React au backend (proxy Vite) |

---

## G1 · Installer le JDK 21

**🪟 Windows**

1. Va sur <https://adoptium.net/temurin/releases/?version=21> → **Windows · x64 · JDK · .msi**.
2. Pendant l'installation, active ces options (icône ➜ *Will be installed on local hard drive*) :
   - ✅ **Add to PATH**
   - ✅ **Set JAVA_HOME variable**
3. Ferme et rouvre le terminal, puis vérifie :

```bat
java -version
:: ➜ openjdk version "21.0.x" ... Temurin
echo %JAVA_HOME%
:: ➜ C:\Program Files\Eclipse Adoptium\jdk-21.0.x...
```

**🐧 Linux (Ubuntu)** : `sudo apt install openjdk-21-jdk -y` · **🍎 macOS** : `brew install --cask temurin@21`

> [!WARNING]
> Si `java -version` affiche une autre version (8, 17, 25…), un autre Java passe avant dans le `Path`. Va dans **Paramètres système → Variables d'environnement → Path** et place le JDK 21 **en premier**.

---

## G2 · Installer Maven 3.9

1. Télécharge **apache-maven-3.9.x-bin.zip** sur <https://maven.apache.org/download.cgi>.
2. Dézippe dans `C:\dev\apache-maven-3.9.x`.
3. **Variables d'environnement** (touche Windows ➜ « variables d'environnement ») :
   - Nouvelle variable **`MAVEN_HOME`** = `C:\dev\apache-maven-3.9.x`
   - Dans **`Path`**, ajoute `%MAVEN_HOME%\bin`
4. Nouveau terminal :

```bat
mvn -v
:: ➜ Apache Maven 3.9.x … Java version: 21.0.x  ✅ (doit bien afficher Java 21)
```

**🐧 Linux** : `sudo apt install maven -y` · **🍎 macOS** : `brew install maven`

---

## G3 · Installer et démarrer WildFly 42

**1️⃣ Télécharger et dézipper**

- <https://www.wildfly.org/downloads/> → **42.0.x.Final** → la distribution **WildFly** standard en `.zip` (⚠️ pas « WildFly Preview »).
- Dézippe dans `C:\dev\wildfly-42.0.x.Final`.
- Crée la variable d'environnement **`WILDFLY_HOME`** = ce dossier.

**2️⃣ Créer un utilisateur d'administration**

```bat
cd %WILDFLY_HOME%\bin
add-user.bat
:: a) Management User  ➜ choisir "a"
:: Username : admin
:: Password : (un mot de passe à toi, à ne PAS mettre dans Git)
:: Groups   : (laisser vide)  ➜ yes ➜ no
```

**3️⃣ Démarrer avec le profil complet** (JMS + SOAP)

```bat
cd %WILDFLY_HOME%\bin
standalone.bat -c standalone-full.xml
```

🐧🍎 Linux/macOS : `./standalone.sh -c standalone-full.xml`

✅ Quand tu vois `WFLYSRV0025: WildFly ... started in ...ms`, ouvre :

| Adresse | Ce que tu dois voir |
|---|---|
| <http://localhost:8080> | 🟥 Page d'accueil WildFly |
| <http://localhost:9990> | 🛠️ Console d'administration (login `admin`) |

**4️⃣ Arrêter** : `Ctrl + C` dans la fenêtre, ou :

```bat
jboss-cli.bat --connect --command=":shutdown"
```

**5️⃣ 🌐 (Idy) Rendre WildFly accessible depuis le PC du collègue**

```bat
standalone.bat -c standalone-full.xml -b 0.0.0.0
:: -b 0.0.0.0 = écouter sur toutes les cartes réseau (pas seulement localhost)
:: La console d'admin reste sur localhost (on ne l'ouvre pas au réseau)

:: Ouvrir le port 8080 dans le pare-feu Windows (terminal en administrateur)
netsh advfirewall firewall add rule name="SAHRAWATT WildFly" dir=in action=allow protocol=TCP localport=8080
```

> [!TIP]
> 👨‍💻 Pour T02, crée `infra/wildfly/start.bat` et `infra/wildfly/start.sh` qui contiennent cette commande, pour que personne n'oublie le `-c standalone-full.xml`.

---

## G4 · Installer et configurer PostgreSQL 17

**1️⃣ Installation (🪟 Windows)**

1. <https://www.postgresql.org/download/windows/> → *Download the installer* (EDB) → **PostgreSQL 17.x, Windows x86-64**.
2. Composants à cocher : ✅ **PostgreSQL Server** · ✅ **pgAdmin 4** · ✅ **Command Line Tools** · ✅ **Stack Builder** (pour PostGIS plus tard).
3. Dossier des données : par défaut.
4. **Mot de passe du super-utilisateur `postgres`** : choisis-le et **note-le** dans un endroit sûr (pas dans Git !).
5. **Port** : `5432` (par défaut) · **Locale** : *Default locale*.
6. À la fin, décoche Stack Builder (on le lancera en phase 3).
7. Ajoute `C:\Program Files\PostgreSQL\17\bin` dans le **`Path`** pour utiliser `psql`.

**🐧 Linux (Ubuntu)**

```bash
sudo apt install -y postgresql-common
sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh   # dépôt officiel PostgreSQL
sudo apt install -y postgresql-17
sudo -u postgres psql
```

**🍎 macOS** : installe [Postgres.app](https://postgresapp.com/) (choisis PostgreSQL 17).

**2️⃣ Créer l'utilisateur, la base et les schémas SAHRAWATT**

Ouvre un terminal et connecte-toi :

```bat
psql -U postgres
```

Puis colle :

```sql
-- 👤 Utilisateur applicatif (pas le super-utilisateur !)
CREATE ROLE sahrawatt WITH LOGIN PASSWORD 'change-moi';

-- 🗄️ La base
CREATE DATABASE sahrawatt OWNER sahrawatt ENCODING 'UTF8';

-- 🔁 Se placer dans la base
\c sahrawatt

-- 🧩 Un schéma par service (principe SOA : chacun ses données)
CREATE SCHEMA exploitation AUTHORIZATION sahrawatt;
CREATE SCHEMA catalogue    AUTHORIZATION sahrawatt;
CREATE SCHEMA scenario     AUTHORIZATION sahrawatt;
CREATE SCHEMA devis        AUTHORIZATION sahrawatt;

-- ✅ Vérifier
\dn
\q
```

**3️⃣ Vérifier avec pgAdmin 4**

1. Ouvre **pgAdmin 4** → clic droit sur *Servers* → **Register → Server…**
2. Onglet *General* : Name = `SAHRAWATT local`
3. Onglet *Connection* : Host = `localhost` · Port = `5432` · Database = `sahrawatt` · Username = `sahrawatt` · Password = celui choisi.
4. ✅ Tu dois voir les 4 schémas dans *sahrawatt → Schemas*.

> [!CAUTION]
> 🔐 Le mot de passe `change-moi` est un exemple : **changez-le**. Il ne doit apparaître que dans la config de WildFly de chaque PC (guide G5), **jamais dans le dépôt**.

---

## G5 · Relier WildFly à PostgreSQL (datasource)

*(à faire en phase 3, tâche T31, mais on peut le faire dès l'installation)*

1. Télécharge le pilote **`postgresql-42.7.x.jar`** sur <https://jdbc.postgresql.org/download/> et mets-le dans `C:\dev\drivers\`.
2. **WildFly doit être démarré** (G3). Dans un autre terminal :

```bat
cd %WILDFLY_HOME%\bin
jboss-cli.bat --connect
```

3. Dans la console `jboss-cli` (remplace `42.7.x` par ta version exacte et le mot de passe) :

```bash
# 1) Déployer le pilote JDBC
deploy C:/dev/drivers/postgresql-42.7.x.jar

# 2) Créer la datasource
data-source add --name=SahrawattDS --jndi-name=java:jboss/datasources/SahrawattDS --driver-name=postgresql-42.7.x.jar --connection-url=jdbc:postgresql://localhost:5432/sahrawatt --user-name=sahrawatt --password=change-moi --enabled=true

# 3) Tester la connexion
/subsystem=datasources/data-source=SahrawattDS:test-connection-in-pool
```

✅ Résultat attendu : `{"outcome" => "success", "result" => [true]}`

> [!NOTE]
> La datasource est enregistrée dans `standalone/configuration/standalone-full.xml` (le profil démarré). Les services l'utilisent avec `<jta-data-source>java:jboss/datasources/SahrawattDS</jta-data-source>` dans leur `persistence.xml` (voir [doc 02 §8](02-SOA-SAHRAWATT-JAKARTA-EE.md#️-persistencexml-dans-srcmainresourcesmeta-inf)).

---

## G6 · Créer le projet Maven multi-modules

*(tâche T02 · Idy)*

**1️⃣ Cloner le dépôt et créer les dossiers**

```bash
git clone https://github.com/idy150/SaharaWatt.git
cd SaharaWatt
git switch -c feature/squelette-maven

mkdir -p services/simulation-service/src/main/java/mr/sahrawatt/simulation
mkdir -p services/simulation-service/src/test/java/mr/sahrawatt/simulation
mkdir -p services/scenario-service/src/main/java/mr/sahrawatt/scenario
mkdir -p infra/{wildfly,nginx,sql} tests
```

*(Sous Windows, utilise **Git Bash** pour ces commandes `mkdir -p`.)*

**2️⃣ Le POM parent** : `pom.xml` à la racine

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>mr.sahrawatt</groupId>
    <artifactId>sahrawatt-parent</artifactId>
    <version>0.1.0-SNAPSHOT</version>
    <packaging>pom</packaging>
    <name>SAHRAWATT</name>

    <modules>
        <module>services/simulation-service</module>
        <module>services/scenario-service</module>
    </modules>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <failOnMissingWebXml>false</failOnMissingWebXml>
    </properties>

    <dependencyManagement>
        <dependencies>
            <dependency>
                <groupId>jakarta.platform</groupId>
                <artifactId>jakarta.jakartaee-api</artifactId>
                <version>11.0.0</version>
                <scope>provided</scope>
            </dependency>
            <dependency>
                <groupId>jakarta.xml.ws</groupId>
                <artifactId>jakarta.xml.ws-api</artifactId>
                <version>4.0.2</version>
                <scope>provided</scope>
            </dependency>
            <dependency>
                <groupId>org.junit.jupiter</groupId>
                <artifactId>junit-jupiter</artifactId>
                <version>5.11.4</version>
                <scope>test</scope>
            </dependency>
        </dependencies>
    </dependencyManagement>

    <build>
        <pluginManagement>
            <plugins>
                <plugin>
                    <groupId>org.apache.maven.plugins</groupId>
                    <artifactId>maven-war-plugin</artifactId>
                    <version>3.4.0</version>
                </plugin>
                <plugin>
                    <groupId>org.apache.maven.plugins</groupId>
                    <artifactId>maven-surefire-plugin</artifactId>
                    <version>3.5.2</version>
                </plugin>
            </plugins>
        </pluginManagement>
    </build>
</project>
```

**3️⃣ Le POM d'un service** : `services/simulation-service/pom.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <parent>
        <groupId>mr.sahrawatt</groupId>
        <artifactId>sahrawatt-parent</artifactId>
        <version>0.1.0-SNAPSHOT</version>
        <relativePath>../../pom.xml</relativePath>
    </parent>

    <artifactId>simulation-service</artifactId>
    <packaging>war</packaging>

    <dependencies>
        <dependency>
            <groupId>jakarta.platform</groupId>
            <artifactId>jakarta.jakartaee-api</artifactId>
        </dependency>
        <dependency>
            <groupId>jakarta.xml.ws</groupId>
            <artifactId>jakarta.xml.ws-api</artifactId>
        </dependency>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
        </dependency>
    </dependencies>

    <build>
        <finalName>${project.artifactId}</finalName>
    </build>
</project>
```

➡️ Copie ce fichier pour `services/scenario-service/pom.xml` (change seulement `artifactId`). Le dossier `frontend/` (React) **n'est pas** un module Maven : il a son propre `package.json` (guide G12).

**4️⃣ Le code du premier service** : copie `SimulationService.java` et `ResultatPompage.java` depuis le [document 02 §8](02-SOA-SAHRAWATT-JAKARTA-EE.md#-service-soap--le-moteur-de-simulation).

**5️⃣ Le test JUnit du cas de référence** : `services/simulation-service/src/test/java/mr/sahrawatt/simulation/SimulationServiceTest.java`

```java
package mr.sahrawatt.simulation;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class SimulationServiceTest {

    @Test
    void casDeReference20m3() {
        ResultatPompage r = new SimulationService().calculerPompage(20, 35, 0.55, 5, 0.75);
        assertEquals(1.91, r.getEnergieHydrauliqueKwh(), 0.01);
        assertEquals(3.47, r.getEnergieElectriqueKwh(), 0.01);
        assertEquals(0.93, r.getPuissancePvKwc(), 0.01);
    }

    @Test
    void refuseUnVolumeNegatif() {
        assertThrows(IllegalArgumentException.class,
                () -> new SimulationService().calculerPompage(-1, 35, 0.55, 5, 0.75));
    }
}
```

**6️⃣ Le `.gitignore`** est déjà à la racine du dépôt (il ignore `target/`, `.idea/`, `.env`…).

**7️⃣ Compiler, tester, pousser**

```bash
mvn clean package
# ✅ BUILD SUCCESS
# ➜ services/simulation-service/target/simulation-service.war
# ➜ services/scenario-service/target/scenario-service.war

git add .
git commit -m "chore: squelette Maven multi-modules (T02)"
git push -u origin feature/squelette-maven
gh pr create --base main --fill
```

> [!TIP]
> 🧪 Alternative : le générateur officiel <https://start.jakarta.ee> (choisir Jakarta EE 11, Java 21, runtime WildFly) produit un projet prêt à l'emploi. Utile pour comparer, mais gardez **notre** structure multi-modules.

---

## G7 · Déployer un `.war` sur WildFly

Trois façons, de la plus simple à la plus pro :

| Méthode | Comment |
|---|---|
| 📂 **Copier-coller** | Copier `simulation-service.war` dans `%WILDFLY_HOME%\standalone\deployments\` → WildFly le déploie tout seul (un fichier `.deployed` apparaît ✅, ou `.failed` ❌) |
| ⌨️ **jboss-cli** | `jboss-cli.bat --connect --command="deploy services/simulation-service/target/simulation-service.war --force"` |
| 🧠 **Depuis l'IDE** | Bouton ▶️ de la configuration WildFly (voir [G10](#g10--configurer-lide)) |

✅ **Vérifications :**

| Service | Adresse |
|---|---|
| 🧼 WSDL du service SOAP | <http://localhost:8080/simulation-service/SimulationService?wsdl> |
| 🌐 Façade REST (T10) | `POST http://localhost:8080/scenario-service/api/v1/simulations/calcul` |
| 🛠️ Liste des déploiements | Console <http://localhost:9990> → *Deployments* |

---

## G8 · Configurer la passerelle Nginx

*(tâche T42 · Idy. Pendant le développement, le proxy Vite du guide G13 fait le même travail : Nginx sert pour la démo et le déploiement final.)*

**1️⃣ Installation**

- 🪟 Windows : télécharger la version **Stable** sur <https://nginx.org/en/download.html>, dézipper dans `C:\dev\nginx`.
- 🐧 Linux : `sudo apt install nginx -y`

**2️⃣ Construire le frontend** (collègue) : `cd frontend && npm run build` → dossier `frontend/dist/`.

**3️⃣ Configuration** : versionnée dans `infra/nginx/sahrawatt.conf`, puis incluse dans `conf/nginx.conf` (Windows) ou copiée dans `/etc/nginx/conf.d/` (Linux)

```nginx
upstream wildfly {
    server 127.0.0.1:8080;
}

server {
    listen 80;
    server_name _;

    proxy_set_header Host              $host;
    proxy_set_header X-Real-IP         $remote_addr;
    proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;

    # ⚛️ Application React (fichiers construits par « npm run build »)
    root C:/dev/SaharaWatt/frontend/dist;     # 🐧 ex. /home/idy/SaharaWatt/frontend/dist
    index index.html;
    location / {
        try_files $uri $uri/ /index.html;    # indispensable pour React Router
    }

    # 🌾 Exploitations
    location /api/v1/farms {
        proxy_pass http://wildfly/exploitation-service/api/v1/farms;
    }

    # 📦 Catalogue
    location /api/v1/equipements {
        proxy_pass http://wildfly/catalogue-service/api/v1/equipements;
    }

    # 🎬 Scénarios et simulations
    location /api/v1/simulations {
        proxy_pass http://wildfly/scenario-service/api/v1/simulations;
    }

    # 📝 Devis
    location /api/v1/quote-requests {
        proxy_pass http://wildfly/devis-service/api/v1/quote-requests;
    }

    # 🧼 Le service SOAP n'est PAS exposé : seul scenario-service l'appelle (en interne)
}
```

**4️⃣ Tester et démarrer**

```bat
cd C:\dev\nginx
nginx -t            :: ✅ syntax is ok / test is successful
start nginx         :: démarrer
nginx -s reload     :: recharger après une modification
nginx -s stop       :: arrêter
```

🐧 Linux : `sudo nginx -t && sudo systemctl reload nginx`

**5️⃣ 🌐 Accès depuis l'autre PC (même Wi-Fi / même réseau)**

```bat
ipconfig
:: ➜ repère l'« Adresse IPv4 », ex. 192.168.1.23

:: Ouvrir le port 80 dans le pare-feu Windows (terminal en administrateur)
netsh advfirewall firewall add rule name="SAHRAWATT HTTP" dir=in action=allow protocol=TCP localport=80
```

✅ Sur l'autre PC, ouvre `http://192.168.1.23/` → l'interface SAHRAWATT s'affiche.

> [!NOTE]
> 🧠 Grâce à la passerelle, le navigateur ne voit **qu'une seule adresse** : pas de problème de CORS, et on peut déplacer un service sur une autre machine en changeant **une seule ligne** de la config. C'est le principe SOA de **couplage faible** appliqué au réseau.

---

## G9 · Tester les services (SoapUI & Postman)

**🧼 SoapUI : tester le service SOAP**

1. *File → New SOAP Project*.
2. *Initial WSDL* : `http://localhost:8080/simulation-service/SimulationService?wsdl` → OK.
3. Déplie `calculerPompage` → double-clic sur *Request 1*.
4. Remplis les valeurs :

```xml
<volumeJournalierM3>20</volumeJournalierM3>
<hmtM>35</hmtM>
<rendement>0.55</rendement>
<heuresSoleil>5</heuresSoleil>
<ratioPerformance>0.75</ratioPerformance>
```

5. ▶️ Envoyer. ✅ Attendu : `energieHydrauliqueKwh ≈ 1.91`, `energieElectriqueKwh ≈ 3.47`, `puissancePvKwc ≈ 0.93`.
6. *File → Save Project* dans `tests/soapui/sahrawatt-soapui-project.xml`.

**🌐 Postman : tester la façade REST**

- Méthode **POST** · URL `http://localhost/api/v1/simulations/calcul` (via Nginx) · *Body → raw → JSON* :

```json
{
  "dailyWaterVolumeM3": 20,
  "totalDynamicHeadM": 35,
  "pumpEfficiency": 0.55,
  "peakSunHours": 5,
  "performanceRatio": 0.75
}
```

- ✅ Attendu : statut `200` et un JSON avec les trois résultats, les unités et l'avertissement.
- *Export* de la collection dans `tests/postman/` (tâche T12).

---

## G10 · Configurer l'IDE

<details open>
<summary><b>IntelliJ IDEA (recommandé · licence étudiante gratuite)</b></summary>

1. 🎓 Demande la licence étudiante : <https://www.jetbrains.com/community/education/> (avec l'e-mail de l'université).
2. *File → Open* → sélectionne le **`pom.xml` racine** → *Open as Project*.
3. *File → Project Structure → SDK* → **Temurin 21**.
4. *Settings → Build Tools → Maven* → *Maven home path* = `C:\dev\apache-maven-3.9.x`.
5. *Run → Edit Configurations → ➕ → JBoss/WildFly Server → Local* :
   - *Application server* → *Configure…* → `C:\dev\wildfly-42.0.x.Final`
   - Onglet *Startup/Connection* → ajoute `-c standalone-full.xml` aux paramètres de démarrage
   - Onglet *Deployment* → ➕ *Artifact* → `simulation-service:war exploded` (et les autres)
6. ▶️ **Run** : IntelliJ démarre WildFly et déploie les services.

</details>

<details>
<summary><b>Eclipse IDE for Enterprise Java and Web Developers</b></summary>

1. *Help → Eclipse Marketplace* → installe **JBoss Tools** (adaptateur WildFly).
2. *File → Import → Maven → Existing Maven Projects* → dossier `SaharaWatt`.
3. *Window → Preferences → Java → Installed JREs* → ajoute et coche le **JDK 21**.
4. Vue *Servers* → *New → Server → JBoss Community → WildFly* (la plus récente proposée) → dossier `C:\dev\wildfly-42.0.x.Final` → configuration **`standalone-full.xml`**.
5. Clic droit sur le serveur → *Add and Remove…* → ajoute les projets → ▶️ *Start*.

</details>

---

## G11 · Dépannage

| 😩 Problème | 🔍 Cause probable | 💊 Solution |
|---|---|---|
| `'java' n'est pas reconnu…` | JDK absent du `Path` | Refaire [G1](#g1--installer-le-jdk-21), rouvrir le terminal |
| `mvn -v` affiche Java 17/25 | Mauvais `JAVA_HOME` | Mettre `JAVA_HOME` sur le JDK 21 |
| `Address already in use: 8080` | Un autre programme utilise le port | `netstat -ano \| findstr :8080` puis fermer le programme (souvent Oracle XE, Skype, un autre serveur) |
| `.war.failed` dans `deployments` | Erreur au déploiement | Lire `standalone\log\server.log` (chercher `ERROR`) |
| `ClassNotFoundException: javax...` | Import `javax.*` d'un vieux tuto | Remplacer par `jakarta.*` |
| Le WSDL ne s'affiche pas | WildFly démarré sans le profil full | Relancer avec `-c standalone-full.xml` |
| `password authentication failed for user "sahrawatt"` | Mauvais mot de passe dans la datasource | Corriger dans la console 9990 → *Configuration → Datasources* |
| `Connection refused` vers PostgreSQL | Service PostgreSQL arrêté | 🪟 *services.msc* → *postgresql-x64-17* → Démarrer · 🐧 `sudo systemctl start postgresql` |
| L'autre PC n'accède pas à `http://IP/` | Pare-feu ou mauvais réseau | Règle `netsh` du [G8](#g8--configurer-la-passerelle-nginx), même Wi-Fi, `ping IP` |
| Conflits Git | Même fichier modifié à deux | [Manuel Git §10](01-MANUEL-GIT-GITHUB.md#10--résoudre-un-conflit) |

## G12 · Créer l'application React (Vite)

*(tâche T01 · Collègue)*

**1️⃣ Installer Node.js 24 LTS**

- 🪟🍎 <https://nodejs.org/fr/download> → **LTS 24.x** → installateur (laisser les options par défaut).
- 🐧 Linux : passer par [nvm](https://github.com/nvm-sh/nvm) puis `nvm install 24`.

```bash
node -v    # ➜ v24.x.x
npm -v     # ➜ 10.x ou 11.x
```

**2️⃣ Créer le projet dans le dépôt**

```bash
cd SaharaWatt
git switch main && git pull
git switch -c feature/frontend-react

npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install react-router-dom      # navigation entre les pages
npm run dev                       # ➜ http://localhost:5173 ✅
```

> [!TIP]
> Si vous êtes à l'aise avec TypeScript, prenez `--template react-ts` (le cahier des charges cite React + TypeScript). Sinon, `react` en JavaScript suffit largement pour le prototype.

**3️⃣ Organisation conseillée de `frontend/src/`**

```text
frontend/src/
├── 📂 api/          ← fonctions d'appel au backend (fetch), une par service
├── 📂 mocks/        ← données fictives JSON (fournies par Idy, tâche T04)
├── 📂 components/   ← éléments réutilisables : Header, Menu, Card, Button…
├── 📂 pages/        ← Accueil, TableauDeBord, Exploitation, Catalogue, Simulation, Devis, Ferme
├── 📂 styles/       ← couleurs et polices de la charte SAHRAWATT
├── 📂 assets/       ← logo, images, (modèles .glb en phase 4)
├── App.jsx          ← routes (React Router)
└── main.jsx
```

**4️⃣ Les routes de base** (`App.jsx`)

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Accueil from "./pages/Accueil";
import TableauDeBord from "./pages/TableauDeBord";
import Exploitation from "./pages/Exploitation";
import Catalogue from "./pages/Catalogue";
import Simulation from "./pages/Simulation";
import Devis from "./pages/Devis";
import Ferme from "./pages/Ferme";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Accueil />} />
          <Route path="/tableau-de-bord" element={<TableauDeBord />} />
          <Route path="/exploitation" element={<Exploitation />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/devis" element={<Devis />} />
          <Route path="/ferme" element={<Ferme />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

**5️⃣ Pousser**

```bash
git add .
git commit -m "feat(frontend): projet React Vite + routes (T01)"
git push -u origin feature/frontend-react
```

> [!NOTE]
> `node_modules/` et `dist/` sont ignorés par Git (voir `.gitignore`). Après un `git pull`, si `package.json` a changé, relance `npm install`.

---

## G13 · Relier React au backend (proxy Vite)

*(tâches T13 et T21 · Collègue, avec Idy)*

Le navigateur appelle toujours des adresses courtes comme `/api/v1/simulations`. Le **proxy de Vite** les envoie au bon service WildFly, exactement comme le fera Nginx plus tard. Résultat : **pas de problème de CORS**, et le code React ne change pas entre le développement et la démo.

**`frontend/vite.config.js`**

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 🖥️ WildFly sur ton PC : "http://localhost:8080"
// 🌐 WildFly sur le PC d'Idy (même Wi-Fi) : "http://192.168.1.23:8080" (son adresse IPv4)
const BACKEND = "http://localhost:8080";

const vers = (service) => ({
  target: BACKEND,
  changeOrigin: true,
  rewrite: (chemin) => `/${service}${chemin}`,
});

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/v1/farms": vers("exploitation-service"),
      "/api/v1/equipements": vers("catalogue-service"),
      "/api/v1/simulations": vers("scenario-service"),
      "/api/v1/quote-requests": vers("devis-service"),
    },
  },
});
```

**`frontend/src/api/simulation.js`**

```js
export async function calculerSimulation(parametres) {
  const reponse = await fetch("/api/v1/simulations/calcul", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parametres),
  });
  if (!reponse.ok) {
    throw new Error(`Le service de simulation a répondu ${reponse.status}`);
  }
  return reponse.json();
}
```

✅ **Test :** WildFly démarré avec `scenario-service` et `simulation-service` déployés, `npm run dev`, puis la page Simulation affiche 1,91 / 3,47 / 0,93 kWh·kWc pour le cas de référence.

> [!WARNING]
> Si le backend est sur le PC d'Idy : il doit démarrer WildFly avec `-b 0.0.0.0` et ouvrir le port 8080 dans son pare-feu (guide G3, étape 5).

---

<div align="center">

---

💪 **Bon courage à l'équipe SAHRAWATT !** *« Voir, avant d'investir. »* ☀️💧🌱

⬅️ [02 – SOA et SAHRAWATT](02-SOA-SAHRAWATT-JAKARTA-EE.md) · 🏠 [README](../README.md)

</div>
