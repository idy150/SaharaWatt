<div align="center">

# 🗂️ Répartition des tâches & guides d'installation

### Qui fait quoi, quand, et comment tout installer, pas à pas

![Phase](https://img.shields.io/badge/Phase%20actuelle-1%20·%20Prototype-blueviolet?style=for-the-badge)
![Durée](https://img.shields.io/badge/Prototype-2%20semaines-orange?style=for-the-badge)
![Équipe](https://img.shields.io/badge/Équipe-2%20personnes-2ea44f?style=for-the-badge)
![Stack](https://img.shields.io/badge/Stack-Jakarta%20EE%20·%20WildFly%20·%20PostgreSQL-F7941E?style=for-the-badge)

</div>

---

## 📑 Sommaire

1. [👥 L'équipe et la logique de répartition](#1--léquipe-et-la-logique-de-répartition)
2. [🗓️ Le planning global](#2-️-le-planning-global)
3. [🖼️ Phase 1 · Prototype de l'interface (2 semaines)](#3-️-phase-1--prototype-de-linterface-2-semaines)
4. [🧠 Phase 2 · Logique métier](#4--phase-2--logique-métier)
5. [🗄️ Phase 3 · Base de données](#5-️-phase-3--base-de-données)
6. [🧊 Phase 4 · Ferme 3D](#6--phase-4--ferme-3d)
7. [✅ Suivi : cases à cocher](#7--suivi--cases-à-cocher)
8. [🛠️ Guides d'installation et de configuration pas à pas](#guides-dinstallation-et-de-configuration-pas-à-pas)

---

## 1. 👥 L'équipe et la logique de répartition

| | 👨‍💻 **Idy** | 👨‍🔧 **Collègue** |
|---|---|---|
| 🎓 Formation | Licence **Développement des systèmes informatiques**, parcours **SI** | **Réseaux & télécommunications**, parcours **RSC** |
| 💪 Points forts | Programmation Java, analyse, modélisation, bases de données | Serveurs, réseau, déploiement, sécurité, tests |
| 🎯 Responsable de | **Logique métier**, services Java (SOAP/REST), **base de données**, modélisation UML | **Infrastructure** (WildFly, Nginx, Keycloak, PostgreSQL serveur), **déploiement**, **réseau**, **tests**, une **partie de l'interface** |
| 📁 Dossiers principaux | `services/`, `infra/sql/`, `docs/` (UML) | `infra/`, `web/` (pages qui lui sont attribuées), `tests/` |

> [!TIP]
> 🧩 **Pourquoi cette répartition ?** Chacun travaille surtout dans **ses dossiers**, ce qui évite les conflits Git. Sur l'interface, on se partage **des pages différentes** : jamais la même page en même temps.

**Légende :** 👨‍💻 = Idy · 👨‍🔧 = Collègue · 🤝 = les deux ensemble · ⏱️ = durée estimée · 📗 = guide à suivre

---

## 2. 🗓️ Le planning global

> [!NOTE]
> Dates proposées en partant du **lundi 30 novembre 2026**. Si vous démarrez plus tard, décalez simplement toutes les dates.

```mermaid
gantt
    title SAHRAWATT · Prototype (phase 1)
    dateFormat  YYYY-MM-DD
    axisFormat  %d/%m
    excludes    weekends

    section 🛠️ Installation
    T01-T03 Environnement & dépôt         :a1, 2026-11-30, 2d
    section 🖼️ Interface
    T04 Parcours & écrans                  :a2, 2026-12-01, 1d
    T05 Gabarit & charte                   :a3, 2026-12-02, 1d
    T06 Accueil & tableau de bord          :a4, 2026-12-02, 2d
    T07 Catalogue                          :a5, 2026-12-03, 2d
    T08 Exploitation & parcelles           :a6, 2026-12-04, 1d
    T11 Page Simulation                    :a9, 2026-12-08, 1d
    T14 Devis & aperçu ferme               :a12, 2026-12-09, 1d
    section ⚙️ Services
    T09 Service SOAP Simulation            :a7, 2026-12-07, 1d
    T10 Déploiement & test SoapUI          :a8, 2026-12-07, 2d
    T12 Façade REST → SOAP                 :a10, 2026-12-08, 2d
    T13 Passerelle Nginx                   :a11, 2026-12-09, 1d
    section ✅ Finition
    T15 Tests du parcours                  :a13, 2026-12-10, 1d
    T16 Corrections & README               :a14, 2026-12-10, 1d
    T17 Démo v0.1-prototype                :milestone, 2026-12-11, 0d
```

| Phase | Période | Objectif | Résultat attendu |
|---|---|---|---|
| 🖼️ **1 · Prototype** | **Semaines 1–2** (30 nov → 11 déc) | Toutes les pages de l'interface + un vrai calcul SOAP | ✅ Démo cliquable, tag `v0.1-prototype` |
| 🧠 **2 · Logique** | Semaines 3–4 | Vrais services REST, composition, sécurité, JMS | ✅ Tag `v0.2-logique` |
| 🗄️ **3 · Base de données** | Semaine 5 | PostgreSQL + JPA, données persistantes | ✅ Tag `v0.3-donnees` |
| 🧊 **4 · 3D** | Semaines 6–7 | Ferme 3D Three.js animée par la simulation | ✅ Tag `v1.0-mvp` |

### 🔁 Routine quotidienne (15 minutes)

1. ☀️ `git switch main && git pull` (voir [manuel Git](01-MANUEL-GIT-GITHUB.md#12--notre-workflow-à-deux-sur-saharawatt)).
2. 💬 Point rapide : *qu'ai-je fini hier ? que fais-je aujourd'hui ? suis-je bloqué ?*
3. 👀 Relire la PR de l'autre s'il y en a une.

---

## 3. 🖼️ Phase 1 · Prototype de l'interface (2 semaines)

> [!IMPORTANT]
> 🎯 **But du prototype :** montrer **toutes les pages** de SAHRAWATT avec des **données fictives**, et **un vrai calcul** (énergie / puissance PV) fait par un **service SOAP Jakarta EE**. Pas encore de base de données, pas encore de 3D.

### 🖼️ Les écrans du prototype

| Écran | Contenu | Qui |
|---|---|:-:|
| 🏠 Accueil | Présentation, bouton « Commencer » | 👨‍💻 |
| 📊 Tableau de bord | Mes exploitations, dernières simulations, indicateurs | 👨‍💻 |
| 🌾 Mon exploitation | Formulaire ferme + liste des parcelles | 👨‍💻 |
| 📦 Catalogue | Pompes, panneaux, réservoirs, filtres | 👨‍🔧 |
| 🧮 Simulation | Paramètres → résultats (Eh, Ee, Ppv) + avertissement | 👨‍💻 |
| 📝 Demande de devis | Formulaire de demande | 👨‍🔧 |
| 🧊 Ma ferme (aperçu) | Plan 2D / image en attendant la 3D | 👨‍🔧 |

### 📅 Semaine 1 · Installation et interface

| N° | Tâche | Qui | ⏱️ | 📗 Guide | ✅ C'est fini quand… |
|:-:|---|:-:|:-:|:-:|---|
| **T01** | Installer tout l'environnement (JDK 21, Maven, WildFly 42, PostgreSQL 17, IDE, Git) sur son PC, puis **aider Idy** à vérifier le sien | 👨‍🔧 | 1 j | [G1](#g1--installer-le-jdk-21)→[G4](#g4--installer-et-configurer-postgresql-17) | `java -version`, `mvn -v`, page WildFly et pgAdmin OK |
| **T02** | Installer le même environnement, **protéger `main`** sur GitHub, créer le **squelette Maven** (POM parent + `simulation-service` + `scenario-service` + `web`) et le pousser | 👨‍💻 | 1,5 j | [G1](#g1--installer-le-jdk-21)→[G4](#g4--installer-et-configurer-postgresql-17), [G6](#g6--créer-le-projet-maven-multi-modules) | `mvn clean package` produit 3 fichiers `.war` |
| **T03** | Scripts de démarrage/arrêt WildFly (profil `standalone-full.xml`), utilisateur d'admin, vérifier les ports 8080/9990/5432, écrire `infra/README.md` | 👨‍🔧 | 0,5 j | [G3](#g3--installer-et-démarrer-wildfly-42) | L'autre peut lancer WildFly en lisant juste `infra/README.md` |
| **T04** | Définir le **parcours utilisateur** et la liste des écrans (croquis papier ou Figma/Excalidraw) ; les mettre dans `docs/maquettes/` | 👨‍💻 | 0,5 j | — | Les 7 écrans sont dessinés et validés à deux |
| **T05** | **Gabarit HTML commun** (en-tête, menu, pied de page), **charte graphique** (couleurs SAHRAWATT 🟧 soleil / 🟦 eau / 🟩 culture) avec Bootstrap 5, dans `web/src/main/webapp/` | 👨‍🔧 | 1 j | [G6](#g6--créer-le-projet-maven-multi-modules) | Toutes les pages partagent le même menu et le même CSS |
| **T06** | Pages **Accueil** + **Tableau de bord** (données fictives dans `data/*.json`) | 👨‍💻 | 1,5 j | — | Navigation OK, cartes d'indicateurs affichées |
| **T07** | Page **Catalogue** : liste + filtres (catégorie, puissance, prix indicatif), données dans `data/catalogue.json` | 👨‍🔧 | 1,5 j | — | Les filtres marchent, mention « prix déclaratifs » |
| **T08** | Page **Mon exploitation** : formulaire ferme (nom, localisation, superficie) + ajout de parcelles (culture, irrigation), validation JavaScript | 👨‍💻 | 1 j | — | Messages d'erreur clairs si un champ est vide ou négatif |

### 📅 Semaine 2 · Le vrai calcul SOA et la finition

| N° | Tâche | Qui | ⏱️ | 📗 Guide | ✅ C'est fini quand… |
|:-:|---|:-:|:-:|:-:|---|
| **T09** | **Service SOAP `simulation-service`** (`@WebService`) : `calculerPompage` avec les formules + **test JUnit** du cas de référence (20 m³/j, 35 m → 1,91 / 3,47 / 0,93) | 👨‍💻 | 1 j | [doc 02 §8](02-SOA-SAHRAWATT-JAKARTA-EE.md#-service-soap--le-moteur-de-simulation) | `mvn test` vert, WSDL visible |
| **T10** | **Déployer** `simulation-service` sur WildFly, le **tester avec SoapUI**, sauvegarder le projet SoapUI dans `tests/soapui/` | 👨‍🔧 | 1 j | [G7](#g7--déployer-un-war-sur-wildfly), [G9](#g9--tester-les-services-soapui--postman) | Réponse SOAP correcte dans SoapUI |
| **T11** | Page **Simulation** : formulaire des paramètres + affichage des résultats (unités, hypothèses, avertissement « estimation ») | 👨‍💻 | 1 j | — | Les résultats viennent du serveur, pas du JavaScript |
| **T12** | **Façade REST** dans `scenario-service` : `POST /api/v1/simulations/calcul` (JSON) qui **appelle le service SOAP** et renvoie du JSON au navigateur | 👨‍💻 | 1,5 j | [doc 02 §9](02-SOA-SAHRAWATT-JAKARTA-EE.md#9--déroulé-dune-simulation) | Postman : JSON en entrée → JSON avec résultats |
| **T13** | **Passerelle Nginx** : `/` → interface, `/api/v1/...` → bons services ; accès depuis **l'autre PC du réseau** + règle de pare-feu | 👨‍🔧 | 1 j | [G8](#g8--configurer-la-passerelle-nginx) | `http://IP-du-PC/` ouvre SAHRAWATT depuis l'autre ordinateur |
| **T14** | Pages **Demande de devis** + **Ma ferme (aperçu 2D)** | 👨‍🔧 | 1 j | — | Formulaire validé, plan de la ferme affiché |
| **T15** | **Tests du parcours complet** sur Chrome + Firefox (+ téléphone), créer une **Issue GitHub** par bug trouvé | 👨‍🔧 | 0,5 j | [G9](#g9--tester-les-services-soapui--postman) | Liste des bugs dans *Issues* |
| **T16** | **Corrections** des bugs + `README.md` « comment lancer le prototype » | 👨‍💻 | 0,5 j | — | Toutes les Issues bloquantes fermées |
| **T17** | 🎉 **Démo à deux**, puis tag `v0.1-prototype` | 🤝 | 0,5 j | [manuel Git](01-MANUEL-GIT-GITHUB.md) | `git tag v0.1-prototype && git push --tags` |

> [!WARNING]
> ⚠️ **T11 dépend de T12** et **T12 dépend de T09** : Idy fait T09 en premier le lundi de la semaine 2. En attendant, T11 peut afficher des résultats fictifs.

---

## 4. 🧠 Phase 2 · Logique métier

*Semaines 3–4 · on remplace les données fictives par de vrais services (données encore en mémoire).*

| N° | Tâche | Qui | ✅ C'est fini quand… |
|:-:|---|:-:|---|
| **T18** | `exploitation-service` REST : CRUD fermes + parcelles, **Bean Validation** (`@NotBlank`, `@Positive`) | 👨‍💻 | Tests Postman verts |
| **T19** | `catalogue-service` REST : liste, recherche, filtres | 👨‍💻 | `GET /api/v1/equipements?categorie=POMPE` OK |
| **T20** | Brancher **toutes les pages** sur les vraies API (`fetch`), gérer chargement et erreurs | 👨‍🔧 | Plus aucun fichier `data/*.json` utilisé |
| **T21** | `scenario-service` : **composition** (catalogue + simulation), simulation **horaire** d'une journée type (24 pas), réservoir | 👨‍💻 | Courbe horaire renvoyée en JSON |
| **T22** | Installer **Keycloak**, créer le realm `sahrawatt`, les rôles (`AGRICULTEUR`, `INSTALLATEUR`, `FOURNISSEUR`, `ADMIN`) et des comptes de test | 👨‍🔧 | Connexion possible avec chaque rôle |
| **T23** | Sécuriser les services : `@RolesAllowed`, client OIDC de WildFly (`elytron-oidc-client`), propriété des données | 👨‍💻 | Un agriculteur ne voit pas la ferme d'un autre |
| **T24** | Créer la file **JMS** `SimulationDemandee` dans WildFly (script `infra/wildfly/jms.cli`) | 👨‍🔧 | File visible dans la console 9990 |
| **T25** | **Message-Driven Bean** : simulation asynchrone + statut (`EN_COURS`, `TERMINEE`) | 👨‍💻 | La page Simulation affiche le statut |
| **T26** | **Collection Postman** de tous les services + **tests de panne** (arrêter `simulation-service` ⇒ message clair) | 👨‍🔧 | Collection dans `tests/postman/` |
| **T27** | **Alertes métier** : réserve insuffisante, débit insuffisant, besoin non satisfait | 👨‍💻 | Alertes affichées dans les résultats |
| **T28** | Revue commune + tag `v0.2-logique` | 🤝 | Démo de bout en bout |

---

## 5. 🗄️ Phase 3 · Base de données

*Semaine 5 · les données deviennent persistantes dans PostgreSQL.*

| N° | Tâche | Qui | ✅ C'est fini quand… |
|:-:|---|:-:|---|
| **T29** | **MCD / MLD** (UML) + scripts SQL par schéma dans `infra/sql/` | 👨‍💻 | Diagrammes dans `docs/uml/` validés |
| **T30** | **Datasource WildFly scriptée** (`infra/wildfly/datasource.cli`) appliquée sur les deux PC | 👨‍🔧 | `test-connection-in-pool` = `true` partout ([G5](#g5--relier-wildfly-à-postgresql-datasource)) |
| **T31** | **Entités JPA** + `persistence.xml` par service + `EntityManager` | 👨‍💻 | Les données survivent à un redémarrage |
| **T32** | Scripts de **sauvegarde/restauration** (`pg_dump` / `pg_restore`) | 👨‍🔧 | Restauration testée sur l'autre PC |
| **T33** | **Jeu de données de démonstration** (catalogue fictif marqué « démo ») | 👨‍💻 | Script `infra/sql/demo-data.sql` |
| **T34** | **Tests des droits d'accès** + tests de charge légers | 👨‍🔧 | Rapport dans `tests/RAPPORT.md` |
| **T35** | *(optionnel)* **PostGIS** : géométrie des parcelles (SRID 4326) | 👨‍💻 | Parcelle dessinée et enregistrée |
| **T36** | Tag `v0.3-donnees` | 🤝 | — |

---

## 6. 🧊 Phase 4 · Ferme 3D

*Semaines 6–7 · la ferme virtuelle prend vie.*

| N° | Tâche | Qui | ✅ C'est fini quand… |
|:-:|---|:-:|---|
| **T37** | Page **Ferme 3D** avec **Three.js** : terrain, caméra orbitale (zoom, rotation) | 👨‍🔧 | Scène fluide sur un portable courant |
| **T38** | API `PUT /api/v1/farms/{id}/layout` : enregistrer positions/rotations des objets | 👨‍💻 | La scène se recharge à l'identique |
| **T39** | Modèles 3D légers `.glb` (pompe, panneaux, réservoir, tuyaux), **compression** et chargement progressif (connexions lentes) | 👨‍🔧 | Page < 5 Mo, chargement progressif |
| **T40** | Placement / déplacement des objets + **animation pilotée par la simulation** (eau qui coule, niveau du réservoir) | 👨‍💻 | L'animation affiche le débit **calculé** par le serveur |
| **T41** | **Déploiement final** (Docker Compose : PostgreSQL + WildFly + Nginx) + tests de performance | 👨‍🔧 | `docker compose up` lance tout |
| **T42** | 🎓 Préparation de la **soutenance** + tag `v1.0-mvp` | 🤝 | Démo répétée 2 fois |

---

## 7. ✅ Suivi : cases à cocher

> [!TIP]
> Cochez les cases directement sur GitHub (bouton ✏️ *Edit* sur ce fichier) ou créez une **Issue par tâche** et un tableau dans l'onglet **Projects**.

<details open>
<summary><b>🖼️ Phase 1 · Prototype</b></summary>

- [ ] **T01** 👨‍🔧 Environnement installé + aide à Idy
- [ ] **T02** 👨‍💻 Environnement, protection de `main`, squelette Maven
- [ ] **T03** 👨‍🔧 Scripts WildFly + `infra/README.md`
- [ ] **T04** 👨‍💻 Parcours utilisateur et écrans
- [ ] **T05** 👨‍🔧 Gabarit HTML + charte graphique
- [ ] **T06** 👨‍💻 Accueil + tableau de bord
- [ ] **T07** 👨‍🔧 Catalogue
- [ ] **T08** 👨‍💻 Mon exploitation
- [ ] **T09** 👨‍💻 Service SOAP Simulation + JUnit
- [ ] **T10** 👨‍🔧 Déploiement + SoapUI
- [ ] **T11** 👨‍💻 Page Simulation
- [ ] **T12** 👨‍💻 Façade REST → SOAP
- [ ] **T13** 👨‍🔧 Passerelle Nginx + réseau
- [ ] **T14** 👨‍🔧 Devis + aperçu ferme
- [ ] **T15** 👨‍🔧 Tests du parcours
- [ ] **T16** 👨‍💻 Corrections + README
- [ ] **T17** 🤝 Démo + tag `v0.1-prototype`

</details>

<details>
<summary><b>🧠 Phase 2 · Logique</b></summary>

- [ ] **T18** 👨‍💻 exploitation-service
- [ ] **T19** 👨‍💻 catalogue-service
- [ ] **T20** 👨‍🔧 Pages branchées sur les API
- [ ] **T21** 👨‍💻 scenario-service (composition + horaire)
- [ ] **T22** 👨‍🔧 Keycloak
- [ ] **T23** 👨‍💻 Sécurité des services
- [ ] **T24** 👨‍🔧 File JMS
- [ ] **T25** 👨‍💻 MDB asynchrone
- [ ] **T26** 👨‍🔧 Postman + tests de panne
- [ ] **T27** 👨‍💻 Alertes métier
- [ ] **T28** 🤝 Tag `v0.2-logique`

</details>

<details>
<summary><b>🗄️ Phase 3 · Base de données</b></summary>

- [ ] **T29** 👨‍💻 MCD/MLD + SQL
- [ ] **T30** 👨‍🔧 Datasource scriptée
- [ ] **T31** 👨‍💻 Entités JPA
- [ ] **T32** 👨‍🔧 Sauvegarde/restauration
- [ ] **T33** 👨‍💻 Données de démo
- [ ] **T34** 👨‍🔧 Tests droits + charge
- [ ] **T35** 👨‍💻 PostGIS (optionnel)
- [ ] **T36** 🤝 Tag `v0.3-donnees`

</details>

<details>
<summary><b>🧊 Phase 4 · 3D</b></summary>

- [ ] **T37** 👨‍🔧 Scène Three.js
- [ ] **T38** 👨‍💻 API layout
- [ ] **T39** 👨‍🔧 Modèles .glb légers
- [ ] **T40** 👨‍💻 Placement + animation
- [ ] **T41** 👨‍🔧 Docker Compose + perf
- [ ] **T42** 🤝 Soutenance + `v1.0-mvp`

</details>

---

# Guides d'installation et de configuration pas à pas

> [!IMPORTANT]
> 📌 **Les deux installent exactement les mêmes versions** (voir le tableau du [document 02 §10](02-SOA-SAHRAWATT-JAKARTA-EE.md#10--les-logiciels-à-télécharger-versions-compatibles)).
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

**5️⃣ 🌐 (Collègue) Rendre WildFly accessible depuis l'autre PC**

```bat
standalone.bat -c standalone-full.xml -b 0.0.0.0
:: -b 0.0.0.0 = écouter sur toutes les cartes réseau (pas seulement localhost)
:: La console d'admin reste sur localhost (on ne l'ouvre pas au réseau)
```

> [!TIP]
> 👨‍🔧 Pour T03, crée `infra/wildfly/start.bat` et `infra/wildfly/start.sh` qui contiennent cette commande, pour que personne n'oublie le `-c standalone-full.xml`.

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

*(à faire en phase 3, tâche T30, mais on peut le faire dès l'installation)*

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
mkdir -p web/src/main/webapp/{css,js,data,img}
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
        <module>web</module>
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

➡️ Copie ce fichier pour `services/scenario-service/pom.xml` (change `artifactId`) et pour `web/pom.xml` (`artifactId` = `sahrawatt-web`, `relativePath` = `../pom.xml`, aucune dépendance).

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
# ➜ web/target/sahrawatt-web.war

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
| 🌐 Façade REST (T12) | `POST http://localhost:8080/scenario-service/api/v1/simulations/calcul` |
| 🖼️ Interface | <http://localhost:8080/sahrawatt-web/> |
| 🛠️ Liste des déploiements | Console <http://localhost:9990> → *Deployments* |

---

## G8 · Configurer la passerelle Nginx

*(tâche T13 · Collègue)*

**1️⃣ Installation**

- 🪟 Windows : télécharger la version **Stable** sur <https://nginx.org/en/download.html>, dézipper dans `C:\dev\nginx`.
- 🐧 Linux : `sudo apt install nginx -y`

**2️⃣ Configuration** : versionnée dans `infra/nginx/sahrawatt.conf`, puis incluse dans `conf/nginx.conf` (Windows) ou copiée dans `/etc/nginx/conf.d/` (Linux)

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

    # 🖼️ Interface web
    location / {
        proxy_pass http://wildfly/sahrawatt-web/;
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

**3️⃣ Tester et démarrer**

```bat
cd C:\dev\nginx
nginx -t            :: ✅ syntax is ok / test is successful
start nginx         :: démarrer
nginx -s reload     :: recharger après une modification
nginx -s stop       :: arrêter
```

🐧 Linux : `sudo nginx -t && sudo systemctl reload nginx`

**4️⃣ 🌐 Accès depuis l'autre PC (même Wi-Fi / même réseau)**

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
- *Export* de la collection dans `tests/postman/` (tâche T26).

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

<div align="center">

---

💪 **Bon courage à l'équipe SAHRAWATT !** *« Voir, avant d'investir. »* ☀️💧🌱

⬅️ [02 – SOA et SAHRAWATT](02-SOA-SAHRAWATT-JAKARTA-EE.md) · 🏠 [README](../README.md)

</div>
