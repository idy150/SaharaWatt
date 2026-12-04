<div align="center">

# 🏛️ La SOA expliquée avec SAHRAWATT

### Architecture orientée services en Java EE / Jakarta EE (sans Spring Boot)

![Jakarta EE](https://img.shields.io/badge/Jakarta%20EE-11-F7941E?style=for-the-badge&logo=eclipse&logoColor=white)
![Java](https://img.shields.io/badge/Java-21%20LTS-007396?style=for-the-badge&logo=openjdk&logoColor=white)
![WildFly](https://img.shields.io/badge/WildFly-42-CC0000?style=for-the-badge&logo=redhat&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-3.9-C71A36?style=for-the-badge&logo=apachemaven&logoColor=white)
![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-interdit%20par%20le%20prof-lightgrey?style=for-the-badge&logo=springboot&logoColor=white)

</div>

---

## 📑 Sommaire

1. [🤔 La SOA, c'est quoi ?](#1--la-soa-cest-quoi-)
2. [📐 Les 8 principes de la SOA (appliqués à SAHRAWATT)](#2--les-8-principes-de-la-soa-appliqués-à-sahrawatt)
3. [🧼 SOAP ou 🌐 REST ?](#3--soap-ou--rest-)
4. [🌱 Le projet SAHRAWATT en bref](#4--le-projet-sahrawatt-en-bref)
5. [🏗️ L'architecture SOA de SAHRAWATT en Jakarta EE](#5-️-larchitecture-soa-de-sahrawatt-en-jakarta-ee)
6. [🧩 Le catalogue des services](#6--le-catalogue-des-services)
7. [🔁 Spring Boot ➜ Jakarta EE : la correspondance](#7--spring-boot--jakarta-ee--la-correspondance)
8. [💻 À quoi ressemble le code](#8--à-quoi-ressemble-le-code)
9. [🎬 Déroulé d'une simulation](#9--déroulé-dune-simulation)
10. [📥 Les logiciels à télécharger (versions compatibles)](#10--les-logiciels-à-télécharger-versions-compatibles)
11. [📚 Glossaire](#11--glossaire)

---

## 1. 🤔 La SOA, c'est quoi ?

**SOA** = *Service-Oriented Architecture* = **architecture orientée services**.

C'est une façon de construire une application en la **découpant en services indépendants**. Chaque service :

- 🎯 s'occupe d'**un seul métier** (ex. : le catalogue des pompes) ;
- 📜 expose un **contrat** clair (WSDL pour SOAP, OpenAPI pour REST) qui dit « voici ce que je sais faire, voici comment me parler » ;
- 🗄️ possède **ses propres données** ;
- 🔌 communique avec les autres **uniquement par le réseau** (HTTP, messages), jamais en lisant directement leur base.

### 🍽️ L'analogie du restaurant

| Dans un restaurant | Dans SAHRAWATT |
|---|---|
| 🧑‍🍳 La cuisine, le bar, la caisse sont des **postes indépendants** | Exploitations, Catalogue, Simulation, Devis sont des **services indépendants** |
| 📋 Le **menu** dit ce qu'on peut commander | Le **contrat** (WSDL / OpenAPI) dit ce qu'on peut demander |
| 🤵 Le **serveur** prend la commande et l'apporte au bon poste | La **passerelle (API Gateway)** reçoit la requête et l'envoie au bon service |
| 🍹 Si le bar est fermé, on peut quand même manger | Si le service Devis tombe, la simulation fonctionne encore |

### 🆚 Monolithe, SOA, microservices

| | 🧱 Monolithe | 🏛️ **SOA** | 🐝 Microservices |
|---|---|---|---|
| Découpage | Une seule grosse application | Services **métier** moyens | Beaucoup de très petits services |
| Communication | Appels de méthodes Java | **SOAP, REST, messages (JMS)** | Surtout REST + messages |
| Contrat | Aucun | **WSDL / OpenAPI obligatoires** | OpenAPI |
| Déploiement | Un seul `.war` | **Un `.war` par service** (ici sur WildFly) | Un conteneur par service |
| Pour notre projet | ❌ Pas SOA | ✅ **C'est ce qu'on fait** | Trop lourd pour 2 personnes |

---

## 2. 📐 Les 8 principes de la SOA (appliqués à SAHRAWATT)

| # | Principe | Ce que ça veut dire | 🌍 Dans SAHRAWATT |
|:-:|---|---|---|
| 1 | 📜 **Contrat standardisé** | Chaque service publie son interface | `SimulationService?wsdl` et OpenAPI `/api/v1/...` |
| 2 | 🔗 **Couplage faible** | Les services se connaissent le moins possible | Le service Exploitations ne lit **jamais** la table du Catalogue |
| 3 | 🎭 **Abstraction** | On cache le « comment » | Le front ne sait pas comment l'énergie est calculée |
| 4 | ♻️ **Réutilisabilité** | Un service sert à plusieurs clients | Le moteur de simulation servira au web, au mobile, à la 3D |
| 5 | 🦾 **Autonomie** | Chaque service se déploie seul | `catalogue-service.war` redéployé sans toucher aux autres |
| 6 | 🧘 **Sans état** (*stateless*) | Le service ne garde pas de session | Chaque calcul reçoit tous ses paramètres |
| 7 | 🔎 **Découvrabilité** | On peut trouver et lire les services | Page `/docs` + WSDL + fichiers OpenAPI |
| 8 | 🧩 **Composabilité** | On combine des services pour en faire un plus gros | Un **scénario** = Exploitation + Catalogue + Simulation |

---

## 3. 🧼 SOAP ou 🌐 REST ?

On utilise **les deux**, c'est ce qui rend la démonstration SOA complète.

| | 🧼 **SOAP** (JAX-WS) | 🌐 **REST** (JAX-RS) |
|---|---|---|
| API Jakarta | **Jakarta XML Web Services** | **Jakarta RESTful Web Services** |
| Format | XML (enveloppe SOAP) | JSON (le plus souvent) |
| Contrat | **WSDL** (généré automatiquement) | OpenAPI (Swagger) |
| Annotations clés | `@WebService`, `@WebMethod` | `@Path`, `@GET`, `@POST`, `@Produces` |
| Forces | Contrat strict, typage fort, standard « entreprise » | Simple, léger, parfait pour un front web |
| Outil de test | **SoapUI** | **Postman** / navigateur |
| 🌍 Dans SAHRAWATT | **Moteur de simulation** (calculs énergie/eau) | Exploitations, Catalogue, Scénarios, Devis |

```mermaid
flowchart LR
    subgraph SOAP["🧼 SOAP"]
      A1["Client"] -- "POST XML<br/>&lt;soap:Envelope&gt;" --> B1["SimulationService<br/>@WebService"]
    end
    subgraph REST["🌐 REST"]
      A2["Navigateur"] -- "GET /api/v1/equipements<br/>JSON" --> B2["EquipementResource<br/>@Path"]
    end
```

---

## 4. 🌱 Le projet SAHRAWATT en bref

> [!NOTE]
> **SAHRAWATT** est une plateforme web qui permet à un agriculteur de **Mauritanie** de **construire sa ferme virtuelle**, d'y placer une **pompe solaire, des panneaux, un réservoir, des tuyaux et des vannes**, puis de **simuler** combien d'eau et d'énergie son installation produira **avant de l'acheter**. Il peut ensuite **demander des devis** à des installateurs.
>
> *« Voir, avant d'investir. »*

### 👥 Les acteurs

| Acteur | Ce qu'il fait |
|---|---|
| 👨‍🌾 **Agriculteur** | Crée sa ferme et ses parcelles, place les équipements, lance les simulations, demande des devis |
| 🔧 **Installateur** | Consulte les demandes et répond par un devis |
| 🏭 **Fournisseur** | Gère les fiches d'équipements du catalogue |
| 🎓 **Conseiller technique** | Vérifie les hypothèses et formules |
| 🛡️ **Administrateur** | Gère comptes, rôles et catalogue |

### 🧮 Le cœur du calcul (formules du cahier des charges, à valider par un spécialiste)

| Grandeur | Formule | Exemple (V = 20 m³/j, H = 35 m, η = 0,55, HSP = 5 h, PR = 0,75) |
|---|---|---|
| 💧 Énergie hydraulique | `Eh = ρ·g·V·H / 3 600 000` | ≈ **1,91 kWh/jour** |
| ⚡ Énergie électrique | `Ee = Eh / η` | ≈ **3,47 kWh/jour** |
| ☀️ Puissance PV | `Ppv = Ee / (HSP × PR)` | ≈ **0,93 kWc** |

> [!WARNING]
> Ces résultats sont des **estimations pédagogiques**. SAHRAWATT ne remplace pas une étude d'ingénieur : l'interface doit toujours l'afficher.

### 🗺️ Les phases du projet

```mermaid
flowchart LR
    P1["🖼️ Phase 1<br/>Prototype interface<br/>(2 semaines)"] --> P2["🧠 Phase 2<br/>Logique métier<br/>+ services"] --> P3["🗄️ Phase 3<br/>Base de données<br/>PostgreSQL"] --> P4["🧊 Phase 4<br/>Ferme 3D<br/>React Three Fiber"]
```

Le détail des tâches est dans 👉 [03-REPARTITION-DES-TACHES.md](03-REPARTITION-DES-TACHES.md).

---

## 5. 🏗️ L'architecture SOA de SAHRAWATT en Jakarta EE

> [!IMPORTANT]
> 🎓 **Consigne du professeur : Java EE / Jakarta EE, pas Spring Boot.**
> Le cahier des charges v3 parlait de Spring Boot : on le **remplace** par des services Jakarta EE (JAX-RS, JAX-WS, CDI, JPA, JMS) déployés sur le serveur d'applications **WildFly**. Le reste de la vision (services séparés, passerelle, PostgreSQL, 3D) ne change pas.
>
> ℹ️ « J2EE » est l'ancien nom. Il est devenu **Java EE**, puis **Jakarta EE** (packages `jakarta.*` au lieu de `javax.*`). C'est la même famille de technologies, en version moderne.

```mermaid
flowchart TB
    U["👨‍🌾 Navigateur<br/>Application React (Vite)<br/>(React Three Fiber en phase 4)"]

    subgraph INFRA["🛡️ Infrastructure (Idy)"]
      GW["🚪 Passerelle API<br/>Nginx : sert le build React<br/>+ reverse proxy :80 → :8080"]
      KC["🔐 Keycloak<br/>(phase 2+)"]
    end

    subgraph WF["🟥 Serveur WildFly 42 (Jakarta EE 11) — :8080"]
      EXP["🌾 exploitation-service.war<br/>REST · JAX-RS"]
      CAT["📦 catalogue-service.war<br/>REST · JAX-RS"]
      SCE["🎬 scenario-service.war<br/>REST · JAX-RS + client SOAP"]
      SIM["🧮 simulation-service.war<br/>SOAP · JAX-WS"]
      DEV["📝 devis-service.war<br/>REST · JAX-RS"]
      JMS[["📨 File JMS<br/>ActiveMQ Artemis (intégré)"]]
    end

    subgraph DB["🐘 PostgreSQL 17 — :5432 — base sahrawatt"]
      S1[("schéma exploitation")]
      S2[("schéma catalogue")]
      S3[("schéma scenario")]
      S4[("schéma devis")]
    end

    U --> GW
    GW --> EXP & CAT & SCE & DEV
    GW -. vérifie le jeton .-> KC
    SCE -- "SOAP" --> SIM
    SCE -- "SimulationDemandée" --> JMS --> SIM
    EXP --> S1
    CAT --> S2
    SCE --> S3
    DEV --> S4
```

### 🔑 Les règles de cette architecture

- 🚪 Le navigateur ne parle **qu'à la passerelle** (Nginx). C'est la seule porte d'entrée.
- 📦 **Un service = un projet Maven = un `.war`** déployé sur WildFly.
- 🗄️ **Une seule base PostgreSQL, mais un schéma par service.** Aucun service ne lit le schéma d'un autre : s'il a besoin d'une info, il **appelle l'API** de l'autre service.
- 🧮 Le moteur de simulation est **sans état** : il reçoit des paramètres, renvoie des résultats + unités + hypothèses + version du modèle.
- 📨 Les simulations longues passent par une **file JMS** (asynchrone) ; les petites requêtes en **REST** (synchrone).

---

## 6. 🧩 Le catalogue des services

| Service | Type | API Jakarta utilisées | Points d'entrée principaux | Données |
|---|:-:|---|---|---|
| 🌾 **exploitation-service** | 🌐 REST | JAX-RS, CDI, JPA, Bean Validation | `GET/POST /api/v1/farms`, `POST /api/v1/farms/{id}/plots` | `farm`, `plot` |
| 📦 **catalogue-service** | 🌐 REST | JAX-RS, CDI, JPA | `GET /api/v1/equipements?categorie=POMPE` | `equipment_model`, `supplier` |
| 🎬 **scenario-service** | 🌐 REST | JAX-RS, JAX-WS (client), JMS, JPA | `POST /api/v1/simulations`, `GET /api/v1/simulations/{id}` | `farm_layout`, `simulation_run` |
| 🧮 **simulation-service** | 🧼 SOAP | **JAX-WS**, CDI, JMS (MDB) | `SimulationService?wsdl` → `calculerPompage`, `dimensionnerPV` | ❌ aucune (sans état) |
| 📝 **devis-service** | 🌐 REST | JAX-RS, JPA | `POST /api/v1/quote-requests` | `quote_request`, `quote` |
| 🖼️ **frontend** (React) | Application web | — (React, Vite, React Router) | `/` servi par Nginx | — |

> [!TIP]
> 🎯 **Pour le prototype (2 semaines)**, on se concentre sur **l'application React** + **simulation-service** (SOAP, juste des formules) + des **réponses REST fictives**. Les autres services arrivent en phase 2.

---

## 7. 🔁 Spring Boot ➜ Jakarta EE : la correspondance

Si vous trouvez un tutoriel Spring Boot, voici comment le « traduire » :

| 🍃 Spring Boot | 🟧 Jakarta EE (ce qu'on utilise) |
|---|---|
| `@RestController` + `@RequestMapping` | `@Path` (JAX-RS) |
| `@GetMapping`, `@PostMapping` | `@GET`, `@POST` + `@Path` |
| `@RequestBody`, `@PathVariable` | paramètre de méthode, `@PathParam`, `@QueryParam` |
| `@Service`, `@Component` | `@ApplicationScoped` (CDI) ou `@Stateless` (EJB) |
| `@Autowired` | `@Inject` |
| Spring Data `JpaRepository` | `EntityManager` + `@PersistenceContext` |
| `@Transactional` (Spring) | `@Transactional` (`jakarta.transaction`) ou EJB `@Stateless` |
| `application.properties` (datasource) | `persistence.xml` + **datasource configurée dans WildFly** |
| Tomcat embarqué, `java -jar` | **Serveur WildFly**, on déploie un **`.war`** |
| Spring Web Services | **JAX-WS** `@WebService` |
| RabbitMQ / `@RabbitListener` | **JMS** + **Message-Driven Bean** `@MessageDriven` |
| `RestTemplate` / `WebClient` | **JAX-RS Client** (`ClientBuilder.newClient()`) |

---

## 8. 💻 À quoi ressemble le code

### 📁 Organisation du dépôt (monorepo Maven)

```text
SaharaWatt/
├── 📄 pom.xml                      ← POM parent (versions communes)
├── 📂 services/
│   ├── 📂 simulation-service/      ← SOAP (JAX-WS)          👨‍💻 Idy
│   ├── 📂 exploitation-service/    ← REST (JAX-RS)          👨‍💻 Idy
│   ├── 📂 catalogue-service/       ← REST (JAX-RS)          👨‍💻 Idy
│   ├── 📂 scenario-service/        ← REST + client SOAP     👨‍💻 Idy
│   └── 📂 devis-service/           ← REST (phase 2)
├── 📂 frontend/                    ← application React (Vite)  🎨 Collègue
├── 📂 infra/                       ← Nginx, scripts SQL, scripts WildFly 👨‍💻 Idy
└── 📂 docs/                        ← cette documentation
```

### 📦 Dépendances Maven (dans chaque service)

```xml
<properties>
    <maven.compiler.release>21</maven.compiler.release>
    <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    <failOnMissingWebXml>false</failOnMissingWebXml>
</properties>

<dependencies>
    <!-- Toute l'API Jakarta EE 11 : fournie par WildFly, donc scope "provided" -->
    <dependency>
        <groupId>jakarta.platform</groupId>
        <artifactId>jakarta.jakartaee-api</artifactId>
        <version>11.0.0</version>
        <scope>provided</scope>
    </dependency>
    <!-- API SOAP (JAX-WS), seulement pour simulation-service et scenario-service -->
    <dependency>
        <groupId>jakarta.xml.ws</groupId>
        <artifactId>jakarta.xml.ws-api</artifactId>
        <version>4.0.2</version>
        <scope>provided</scope>
    </dependency>
    <!-- Tests unitaires -->
    <dependency>
        <groupId>org.junit.jupiter</groupId>
        <artifactId>junit-jupiter</artifactId>
        <version>5.11.4</version>
        <scope>test</scope>
    </dependency>
</dependencies>

<build>
    <finalName>${project.artifactId}</finalName>
    <plugins>
        <plugin>
            <groupId>org.apache.maven.plugins</groupId>
            <artifactId>maven-war-plugin</artifactId>
            <version>3.4.0</version>
        </plugin>
    </plugins>
</build>
```

> [!CAUTION]
> ⛔ N'ajoutez **aucune** dépendance `org.springframework` ni Hibernate/Jersey/RESTEasy avec un scope `compile` : **WildFly fournit déjà tout**. Les mettre dans le `.war` crée des conflits de versions au démarrage.

### 🧼 Service SOAP : le moteur de simulation

```java
package mr.sahrawatt.simulation;

import jakarta.jws.WebMethod;
import jakarta.jws.WebParam;
import jakarta.jws.WebService;

@WebService(serviceName = "SimulationService")
public class SimulationService {

    private static final double RHO = 1000.0;   // kg/m³
    private static final double G = 9.81;       // m/s²
    public static final String VERSION_MODELE = "0.1-pedagogique";

    @WebMethod
    public ResultatPompage calculerPompage(
            @WebParam(name = "volumeJournalierM3") double volume,
            @WebParam(name = "hmtM") double hmt,
            @WebParam(name = "rendement") double rendement,
            @WebParam(name = "heuresSoleil") double hsp,
            @WebParam(name = "ratioPerformance") double pr) {

        if (volume <= 0 || hmt <= 0 || rendement <= 0 || rendement > 1 || hsp <= 0 || pr <= 0 || pr > 1) {
            throw new IllegalArgumentException("Paramètres invalides : valeurs positives, rendement et PR entre 0 et 1");
        }
        double eh = RHO * G * volume * hmt / 3_600_000;   // kWh/jour
        double ee = eh / rendement;                       // kWh/jour
        double ppv = ee / (hsp * pr);                     // kWc
        return new ResultatPompage(eh, ee, ppv, VERSION_MODELE,
                "Estimation pédagogique, à valider par un professionnel");
    }
}
```

```java
// L'objet renvoyé : JAX-WS le transforme en XML automatiquement (JAXB)
// ⚠️ Il lui faut un constructeur vide + getters/setters
public class ResultatPompage {
    private double energieHydrauliqueKwh;
    private double energieElectriqueKwh;
    private double puissancePvKwc;
    private String versionModele;
    private String avertissement;

    public ResultatPompage() { }
    public ResultatPompage(double eh, double ee, double ppv, String version, String avert) {
        this.energieHydrauliqueKwh = eh; this.energieElectriqueKwh = ee;
        this.puissancePvKwc = ppv; this.versionModele = version; this.avertissement = avert;
    }
    // getters / setters …
}
```

📍 Une fois déployé : 👉 `http://localhost:8080/simulation-service/SimulationService?wsdl` (le WSDL est **généré tout seul**).

### 🌐 Service REST : les exploitations

```java
// 1) Activer JAX-RS : toutes les ressources sous /api/v1
@ApplicationPath("/api/v1")
public class RestApplication extends jakarta.ws.rs.core.Application { }
```

```java
// 2) La ressource REST
@Path("/farms")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class FarmResource {

    @Inject
    FarmService farmService;            // CDI (équivalent de @Autowired)

    @GET
    public List<Farm> lister() {
        return farmService.lister();
    }

    @POST
    public Response creer(@Valid Farm farm) {
        Farm cree = farmService.creer(farm);
        return Response.status(Response.Status.CREATED).entity(cree).build();
    }

    @GET
    @Path("/{id}")
    public Farm trouver(@PathParam("id") UUID id) {
        return farmService.trouver(id)
                .orElseThrow(() -> new NotFoundException("Exploitation introuvable"));
    }
}
```

```java
// 3) La logique métier + accès à la base (phase 3)
@ApplicationScoped
@Transactional
public class FarmService {

    @PersistenceContext(unitName = "exploitationPU")
    EntityManager em;

    public List<Farm> lister() {
        return em.createQuery("SELECT f FROM Farm f ORDER BY f.nom", Farm.class).getResultList();
    }
    public Farm creer(Farm f) { em.persist(f); return f; }
    public Optional<Farm> trouver(UUID id) { return Optional.ofNullable(em.find(Farm.class, id)); }
}
```

```java
// 4) L'entité JPA
@Entity
@Table(name = "farm", schema = "exploitation")
public class Farm {
    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @NotBlank @Column(nullable = false)
    private String nom;

    private String localisation;
    @Positive private double superficieHa;
    // getters / setters
}
```

### 🗄️ `persistence.xml` (dans `src/main/resources/META-INF/`)

```xml
<persistence xmlns="https://jakarta.ee/xml/ns/persistence" version="3.0">
    <persistence-unit name="exploitationPU">
        <!-- La datasource est configurée dans WildFly (voir docs/03, guide G5) -->
        <jta-data-source>java:jboss/datasources/SahrawattDS</jta-data-source>
        <properties>
            <property name="jakarta.persistence.schema-generation.database.action" value="update"/>
            <property name="hibernate.default_schema" value="exploitation"/>
        </properties>
    </persistence-unit>
</persistence>
```

> [!NOTE]
> `update` crée et met à jour les tables automatiquement : pratique pour le prototype. Plus tard, on passera à des scripts SQL versionnés dans `infra/sql/`.

### 🔗 Un service qui appelle un autre service (composition)

```java
// scenario-service appelle catalogue-service en REST
Client client = ClientBuilder.newClient();
Equipement pompe = client
        .target("http://localhost:8080/catalogue-service/api/v1/equipements/{id}")
        .resolveTemplate("id", pompeId)
        .request(MediaType.APPLICATION_JSON)
        .get(Equipement.class);
```

### 📨 Message asynchrone (phase 2) : un Message-Driven Bean

```java
@MessageDriven(activationConfig = {
    @ActivationConfigProperty(propertyName = "destinationLookup",
                              propertyValue = "java:/jms/queue/SimulationDemandee"),
    @ActivationConfigProperty(propertyName = "destinationType",
                              propertyValue = "jakarta.jms.Queue")
})
public class SimulationListener implements MessageListener {
    @Override
    public void onMessage(Message message) {
        // lire les paramètres, lancer le calcul horaire, publier SimulationTerminee
    }
}
```

---

## 9. 🎬 Déroulé d'une simulation

```mermaid
sequenceDiagram
    autonumber
    actor A as 👨‍🌾 Agriculteur
    participant W as 🖼️ Interface web
    participant N as 🚪 Passerelle Nginx
    participant S as 🎬 scenario-service (REST)
    participant C as 📦 catalogue-service (REST)
    participant M as 🧮 simulation-service (SOAP)
    participant D as 🐘 PostgreSQL

    A->>W: Clique « Lancer la simulation »
    W->>N: POST /api/v1/simulations (JSON)
    N->>S: transmet la requête
    S->>C: GET /equipements/{pompe} (caractéristiques)
    C-->>S: débit, puissance, rendement
    S->>M: calculerPompage(V, HMT, η, HSP, PR) (XML SOAP)
    M-->>S: Eh, Ee, Ppv + version du modèle
    S->>D: enregistre la simulation (paramètres + résultats)
    S-->>N: 201 Created + résultats JSON
    N-->>W: résultats
    W-->>A: Affiche les indicateurs (et anime la 3D en phase 4)
```

---

## 10. 📥 Les logiciels à télécharger (versions compatibles)

> [!IMPORTANT]
> 🔒 **Installez exactement ces versions tous les deux.** Le trio **JDK 21 + WildFly 42 + Jakarta EE 11** est certifié compatible. Si deux PC ont des versions différentes, « ça marche chez moi mais pas chez toi » arrivera forcément.

### ✅ Indispensables dès la semaine 1

| # | Logiciel | Version à prendre | Lien | Pourquoi |
|:-:|---|---|---|---|
| 1 | ☕ **JDK Eclipse Temurin** | **21 LTS** (21.0.x, dernière mise à jour) | <https://adoptium.net/temurin/releases/?version=21> | Le Java pour compiler et faire tourner WildFly |
| 2 | 🟥 **WildFly** | **42.0.x.Final** (distribution standard, pas « Preview ») | <https://www.wildfly.org/downloads/> | Le **serveur d'applications** Jakarta EE |
| 3 | 🪶 **Apache Maven** | **3.9.x** (dernière 3.9) | <https://maven.apache.org/download.cgi> | Compiler les projets et produire les `.war` |
| 4 | 🧠 **IntelliJ IDEA** (licence étudiante gratuite) | **2026.x** | <https://www.jetbrains.com/idea/download/> · licence : <https://www.jetbrains.com/community/education/> | IDE avec support Jakarta EE et WildFly |
| 4 bis | 🌘 *ou* **Eclipse IDE for Enterprise Java and Web Developers** | **2026-09** (ou la dernière) | <https://www.eclipse.org/downloads/packages/> | Alternative gratuite à IntelliJ |
| 5 | 🐘 **PostgreSQL** (+ **pgAdmin 4** inclus) | **17.x** | <https://www.postgresql.org/download/> | La base de données |
| 6 | 🔌 **Pilote JDBC PostgreSQL** | **42.7.x** (fichier `postgresql-42.7.x.jar`) | <https://jdbc.postgresql.org/download/> | Permet à WildFly de parler à PostgreSQL |
| 7 | 🟠 **Git** + ⚫ **GitHub CLI** | Git **2.4x+**, gh **2.x** | <https://git-scm.com/downloads> · <https://cli.github.com/> | Travailler ensemble (voir [manuel 01](01-MANUEL-GIT-GITHUB.md)) |
| 8 | 🟩 **Node.js** (avec npm) | **24 LTS** | <https://nodejs.org/fr/download> | Lancer et construire l'application **React** (Vite) |
| 8 bis | 🟦 **Visual Studio Code** | dernière | <https://code.visualstudio.com/> | Éditer le code React (extensions ES7+ React snippets, ESLint, Prettier) |
| 9 | 📮 **Postman** | dernière | <https://www.postman.com/downloads/> | Tester les services **REST** |
| 10 | 🧼 **SoapUI Open Source** | **5.x** | <https://www.soapui.org/downloads/soapui/> | Tester le service **SOAP** |

### 🕒 Plus tard (phases 2 à 4)

| Logiciel | Version | Phase | Qui |
|---|---|:-:|---|
| 🚪 **Nginx** (passerelle API) | dernière **stable** (1.28 ou plus) | 1 – 2 | 👨‍💻 Idy |
| 🔐 **Keycloak** (authentification) | dernière version stable (26.x ou plus), **la même** sur les deux PC | 2 | 👨‍💻 Idy (serveur) · 🎨 Collègue (connexion dans React avec `keycloak-js`) |
| 🗺️ **PostGIS** (cartes, parcelles) | **3.5.x** pour PostgreSQL 17 (via *Stack Builder*) | 3 | 👨‍💻 Idy |
| 🐳 **Docker Desktop** | dernière | 3 – 4 | 👨‍💻 Idy |
| 🧊 **Three.js + React Three Fiber + drei** | installés avec `npm` (versions figées dans `package-lock.json`) | 4 | 🎨 Collègue |
| 🎨 **Blender** (modèles 3D `.glb`) | **4.x LTS** | 4 | 🎨 Collègue |

### 🧯 Les pièges à éviter

| ❌ Piège | ✅ Bonne pratique |
|---|---|
| Installer **Tomcat** | Tomcat n'est **pas** un serveur Jakarta EE complet (pas d'EJB, JMS, JAX-WS). On prend **WildFly**. |
| Prendre **JDK 25** ou **JDK 17** « parce qu'il est là » | Tout le monde en **JDK 21**. WildFly 42 est certifié EE 11 sur Java 17 et 21, pas sur 25. |
| Mélanger `javax.*` et `jakarta.*` (vieux tutos J2EE) | Toujours **`jakarta.*`**. Un import `javax.ws.rs` ne marchera pas sur WildFly 42. |
| Ajouter Spring dans le `pom.xml` | ⛔ Interdit par le prof, et inutile. |
| Mettre le mot de passe PostgreSQL dans Git | Le mot de passe reste dans la config WildFly de **chaque PC**. |
| Démarrer WildFly avec `standalone.sh` simple | Démarrer avec **`standalone.sh -c standalone-full.xml`** (profil complet : JMS + SOAP). |

> [!TIP]
> 📌 Si WildFly 42 n'est plus proposé en téléchargement direct, prenez la **dernière version Final** de la même ligne et prévenez votre coéquipier pour qu'il prenne **la même**. Les guides d'installation pas à pas (JDK, WildFly, PostgreSQL, création du projet) sont dans 👉 [03-REPARTITION-DES-TACHES.md](03-REPARTITION-DES-TACHES.md#guides-dinstallation-et-de-configuration-pas-à-pas).

---

## 11. 📚 Glossaire

| Terme | Définition |
|---|---|
| **SOA** | Architecture orientée services : application découpée en services autonomes qui communiquent par des contrats. |
| **Jakarta EE** | Ensemble de spécifications Java pour les applications d'entreprise (anciennement J2EE / Java EE). |
| **Serveur d'applications** | Logiciel qui exécute les applications Jakarta EE (`.war`) et fournit les API : ici **WildFly**. |
| **WAR** | *Web ARchive* : le fichier qu'on déploie sur le serveur. |
| **JAX-RS** | API Jakarta pour les services **REST**. |
| **JAX-WS** | API Jakarta pour les services **SOAP**. |
| **WSDL** | Contrat XML d'un service SOAP. |
| **OpenAPI** | Contrat JSON/YAML d'un service REST. |
| **CDI** | Injection de dépendances (`@Inject`). |
| **JPA** | Correspondance objets Java ↔ tables SQL (`@Entity`). Implémentée par Hibernate dans WildFly. |
| **JMS** | Messagerie asynchrone (files de messages). |
| **MDB** | *Message-Driven Bean* : composant qui réagit aux messages JMS. |
| **Datasource** | Connexion à la base déclarée dans le serveur, utilisée par JPA via un nom JNDI. |
| **API Gateway** | Point d'entrée unique devant les services (ici Nginx). |
| **HMT** | Hauteur manométrique totale que la pompe doit fournir. |
| **HSP** | Heures de soleil équivalent plein. |
| **kWc** | Kilowatt-crête : puissance d'un panneau dans les conditions standard. |

<div align="center">

---

⬅️ [01 – Manuel Git/GitHub](01-MANUEL-GIT-GITHUB.md) · 🏠 [README](../README.md) · ➡️ [03 – Répartition des tâches](03-REPARTITION-DES-TACHES.md)

</div>
