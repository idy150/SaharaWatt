<div align="center">

# 🧭 Manuel complet Git & GitHub

### Le guide de l'équipe SAHRAWATT pour travailler à deux sans rien casser

![Git](https://img.shields.io/badge/Git-2.5x-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-Collaboration-181717?style=for-the-badge&logo=github&logoColor=white)
![Niveau](https://img.shields.io/badge/Niveau-Débutant%20→%20Autonome-2ea44f?style=for-the-badge)
![Langue](https://img.shields.io/badge/Langue-Français-0055A4?style=for-the-badge)

</div>

---

## 📑 Sommaire

| # | Partie | Ce que tu vas apprendre |
|:-:|---|---|
| 1 | [🤔 Git et GitHub, c'est quoi ?](#1--git-et-github-cest-quoi-) | La différence entre les deux |
| 2 | [💾 Installation](#2--installation) | Installer Git sur Windows, macOS, Linux |
| 3 | [⚙️ Configuration de départ](#3-️-configuration-de-départ) | Nom, e-mail, éditeur, fins de ligne |
| 4 | [🔐 Se connecter à GitHub](#4--se-connecter-à-github) | GitHub CLI, clé SSH ou jeton |
| 5 | [🧠 Les notions à comprendre](#5--les-notions-à-comprendre) | Dépôt, commit, branche, remote… |
| 6 | [⌨️ Les commandes essentielles](#6-️-les-commandes-essentielles) | Le quotidien avec Git |
| 7 | [🌿 Les branches](#7--les-branches) | Travailler en parallèle |
| 8 | [🔄 Synchroniser avec GitHub](#8--synchroniser-avec-github) | push, pull, fetch |
| 9 | [📬 Les Pull Requests (PR)](#9--les-pull-requests-pr) | Proposer et relire du code |
| 10 | [💥 Résoudre un conflit](#10--résoudre-un-conflit) | Pas de panique ! |
| 11 | [⏪ Annuler, corriger, mettre de côté](#11--annuler-corriger-mettre-de-côté) | restore, reset, revert, stash |
| 12 | [👥 Notre workflow à deux](#12--notre-workflow-à-deux-sur-saharawatt) | Les règles de l'équipe |
| 13 | [🚨 Erreurs fréquentes](#13--erreurs-fréquentes-et-solutions) | Les messages d'erreur expliqués |
| 14 | [📋 Antisèche](#14--antisèche-à-garder-sous-la-main) | Toutes les commandes en un coup d'œil |

---

## 1. 🤔 Git et GitHub, c'est quoi ?

| | 🟠 **Git** | ⚫ **GitHub** |
|---|---|---|
| **C'est quoi ?** | Un **logiciel** installé sur ton PC | Un **site web** qui héberge des dépôts Git |
| **Rôle** | Garder l'**historique** de chaque modification du code | **Partager** le code, collaborer, relire (Pull Requests) |
| **Fonctionne hors ligne ?** | ✅ Oui | ❌ Non |
| **Analogie** | Le « Ctrl+Z illimité » + des sauvegardes nommées | Le « Google Drive » du code, avec des outils d'équipe |

> [!NOTE]
> On peut utiliser Git sans GitHub, mais pas GitHub sans Git. Dans notre projet, **chacun a une copie complète du dépôt sur son PC**, et GitHub sert de **point de rendez-vous** entre nous deux.

```mermaid
flowchart LR
    A["💻 PC de Idy<br/>(dépôt local)"] -- "git push" --> G[("☁️ GitHub<br/>idy150/SaharaWatt")]
    G -- "git pull" --> A
    B["💻 PC du collègue<br/>(dépôt local)"] -- "git push" --> G
    G -- "git pull" --> B
```

---

## 2. 💾 Installation

<details open>
<summary><b>🪟 Windows</b></summary>

1. Va sur 👉 <https://git-scm.com/download/win> et télécharge **Git for Windows (64-bit)**.
2. Lance l'installateur. Laisse les options par défaut, **sauf** :
   - **Default editor** → choisis *Visual Studio Code* (ou Notepad++) au lieu de Vim.
   - **Initial branch name** → coche *Override* et écris `main`.
   - **Line ending conversions** → *Checkout Windows-style, commit Unix-style* (option par défaut).
3. Termine l'installation. Tu as maintenant **Git Bash** (un terminal Linux sur Windows). 👍 Utilise-le pour toutes les commandes de ce manuel.

</details>

<details>
<summary><b>🍎 macOS</b></summary>

```bash
# Option 1 : avec Homebrew (recommandé)
brew install git

# Option 2 : les outils Apple (installe aussi Git)
xcode-select --install
```

</details>

<details>
<summary><b>🐧 Linux (Ubuntu / Debian)</b></summary>

```bash
sudo apt update
sudo apt install git -y
```

</details>

✅ **Vérifier l'installation :**

```bash
git --version
# Résultat attendu : git version 2.4x.x ou plus récent
```

---

## 3. ⚙️ Configuration de départ

> [!IMPORTANT]
> À faire **une seule fois** par ordinateur. Utilise **le même e-mail que ton compte GitHub**, sinon tes commits ne seront pas reliés à ton profil.

```bash
# 👤 Ton identité (visible dans chaque commit)
git config --global user.name "Prénom Nom"
git config --global user.email "ton-email@exemple.com"

# 🌿 Nom de la branche principale
git config --global init.defaultBranch main

# 📝 Éditeur utilisé par Git (ici VS Code)
git config --global core.editor "code --wait"

# ↩️ Fins de ligne (évite les faux conflits entre Windows et Linux)
git config --global core.autocrlf true     # 🪟 sur Windows
git config --global core.autocrlf input    # 🍎🐧 sur macOS / Linux

# 🔁 git pull fait un rebase au lieu d'un merge (historique plus propre)
git config --global pull.rebase true

# 🎨 Couleurs dans le terminal
git config --global color.ui auto
```

🔍 **Voir ta configuration :**

```bash
git config --list --global
```

---

## 4. 🔐 Se connecter à GitHub

Depuis 2021, GitHub **n'accepte plus le mot de passe** dans le terminal. Choisis **une** des trois méthodes :

| Méthode | Difficulté | Recommandée pour |
|---|:-:|---|
| 🅰️ **GitHub CLI** (`gh auth login`) | ⭐ Facile | ✅ **Nous deux** |
| 🅱️ **Clé SSH** | ⭐⭐ Moyen | Ceux qui veulent ne plus jamais se reconnecter |
| 🅲 **Jeton personnel (PAT)** | ⭐⭐ Moyen | Dépannage |

### 🅰️ Méthode recommandée : GitHub CLI

1. Installe GitHub CLI : 👉 <https://cli.github.com/> (Windows : `winget install --id GitHub.cli`).
2. Dans le terminal :

```bash
gh auth login
# ➜ GitHub.com  ➜ HTTPS  ➜ Yes (authenticate Git)  ➜ Login with a web browser
# Copie le code affiché, colle-le dans la page qui s'ouvre, valide. C'est fini ✅
```

### 🅱️ Méthode SSH

```bash
# 1. Générer une clé
ssh-keygen -t ed25519 -C "ton-email@exemple.com"
# (Entrée, Entrée, Entrée pour accepter les valeurs par défaut)

# 2. Afficher la clé PUBLIQUE et la copier
cat ~/.ssh/id_ed25519.pub
```

3. Sur GitHub : **Settings → SSH and GPG keys → New SSH key**, colle la clé, enregistre.
4. Teste : `ssh -T git@github.com` → « Hi pseudo! You've successfully authenticated ».

> [!CAUTION]
> Ne partage **jamais** le fichier `id_ed25519` (sans `.pub`) : c'est ta clé **privée**. Ne mets jamais de mot de passe, de jeton ou de fichier `.env` dans le dépôt.

### 📩 Pour le collègue : accepter l'invitation

Idy t'a ajouté comme **collaborateur**. Tu dois accepter l'invitation :
👉 ouvre l'e-mail de GitHub **ou** va sur <https://github.com/idy150/SaharaWatt/invitations> et clique **Accept invitation**. Sans ça, tu ne pourras pas pousser ton code.

---

## 5. 🧠 Les notions à comprendre

| Mot | Signification | Exemple dans SAHRAWATT |
|---|---|---|
| 📦 **Dépôt** (*repository*, *repo*) | Le dossier du projet + tout son historique | `SaharaWatt` |
| 📸 **Commit** | Une « photo » du code à un instant, avec un message | `feat(web): page de création d'exploitation` |
| 🌿 **Branche** (*branch*) | Une ligne de travail parallèle | `feature/page-simulation` |
| 🏠 **main** | La branche principale, **toujours stable** | La version qu'on montre au prof |
| ☁️ **Remote** / **origin** | La copie du dépôt sur GitHub | `https://github.com/idy150/SaharaWatt` |
| 📬 **Pull Request** (PR) | Une demande pour fusionner une branche dans `main` | « Ajout du service Catalogue » |
| 🔀 **Merge** | Fusionner deux branches | La PR acceptée est fusionnée dans `main` |
| 💥 **Conflit** | Deux personnes ont modifié la même ligne | Les deux ont modifié `index.html` ligne 12 |
| 🎭 **Staging area** (index) | La « salle d'attente » avant le commit | Ce que tu as ajouté avec `git add` |

### 🔄 Le cycle de vie d'un fichier

```mermaid
flowchart LR
    W["📝 Répertoire de travail<br/>(tu modifies tes fichiers)"] -- "git add" --> S["🎭 Zone de préparation<br/>(staging)"]
    S -- "git commit" --> L["📦 Dépôt local<br/>(historique sur ton PC)"]
    L -- "git push" --> R[("☁️ GitHub")]
    R -- "git pull" --> W
```

---

## 6. ⌨️ Les commandes essentielles

### 🚀 Démarrer

```bash
# Récupérer le projet pour la première fois (une seule fois)
git clone https://github.com/idy150/SaharaWatt.git
cd SaharaWatt
```

### 📅 Le quotidien

| Commande | À quoi ça sert |
|---|---|
| `git status` | 🔍 Voir ce qui a changé (**à taper tout le temps !**) |
| `git add fichier.java` | ➕ Préparer un fichier pour le commit |
| `git add .` | ➕ Préparer **tous** les fichiers modifiés |
| `git commit -m "message"` | 📸 Enregistrer une photo du code |
| `git log --oneline --graph` | 📜 Voir l'historique en joli graphe |
| `git diff` | 🔎 Voir les lignes modifiées (pas encore ajoutées) |
| `git diff --staged` | 🔎 Voir ce qui va partir dans le prochain commit |
| `git push` | ⬆️ Envoyer tes commits sur GitHub |
| `git pull` | ⬇️ Récupérer les commits de l'autre |

### ✍️ Écrire un bon message de commit

On suit la convention **Conventional Commits** : `type(zone): description courte au présent`.

| Type | Quand l'utiliser | Exemple |
|---|---|---|
| ✨ `feat` | Nouvelle fonctionnalité | `feat(simulation): calcul de l'énergie hydraulique` |
| 🐛 `fix` | Correction de bug | `fix(web): le bouton Enregistrer ne réagissait pas` |
| 📝 `docs` | Documentation | `docs: guide d'installation de PostgreSQL` |
| 🎨 `style` | Mise en forme, CSS | `style(web): couleurs du tableau de bord` |
| ♻️ `refactor` | Réorganiser sans changer le comportement | `refactor(catalogue): extraire EquipementService` |
| ✅ `test` | Ajouter des tests | `test(simulation): cas de référence 20 m³/j` |
| 🔧 `chore` | Configuration, outils | `chore(infra): config Nginx` |

> [!TIP]
> Un commit = **une seule idée**. Mieux vaut 5 petits commits clairs qu'un énorme commit « modifs ».

---

## 7. 🌿 Les branches

> [!WARNING]
> **On ne travaille jamais directement sur `main`.** Chaque tâche = une branche = une Pull Request.

```mermaid
gitGraph
    commit id: "init"
    branch feature/page-accueil
    checkout feature/page-accueil
    commit id: "maquette accueil"
    commit id: "CSS accueil"
    checkout main
    branch feature/service-catalogue
    commit id: "JAX-RS catalogue"
    checkout main
    merge feature/page-accueil id: "PR #1"
    merge feature/service-catalogue id: "PR #2"
```

### 🏷️ Nommer ses branches

| Préfixe | Usage | Exemple |
|---|---|---|
| `feature/` | Nouvelle fonctionnalité | `feature/formulaire-exploitation` |
| `fix/` | Correction | `fix/calcul-pv-arrondi` |
| `docs/` | Documentation | `docs/guide-wildfly` |
| `infra/` | Serveur, réseau, déploiement | `infra/nginx-passerelle` |

### ⌨️ Commandes de branches

```bash
git branch                         # 📋 lister les branches locales
git branch -a                      # 📋 lister aussi celles de GitHub
git switch -c feature/ma-tache     # 🌱 créer une branche ET y aller
git switch main                    # 🔀 revenir sur main
git branch -d feature/ma-tache     # 🗑️ supprimer une branche fusionnée
git merge feature/ma-tache         # 🔀 fusionner une branche dans la branche actuelle
```

---

## 8. 🔄 Synchroniser avec GitHub

| Commande | Effet | Modifie tes fichiers ? |
|---|---|:-:|
| `git fetch` | Télécharge les nouveautés **sans les appliquer** | ❌ |
| `git pull` | `fetch` + applique sur ta branche | ✅ |
| `git push` | Envoie tes commits | ❌ (côté local) |
| `git push -u origin feature/ma-tache` | **Premier** push d'une nouvelle branche | ❌ |

```bash
# Mettre à jour ta branche avec le dernier main (à faire chaque matin ☀️)
git switch main
git pull
git switch feature/ma-tache
git rebase main          # ou : git merge main
```

---

## 9. 📬 Les Pull Requests (PR)

### 🪜 Étapes complètes

```bash
# 1️⃣ Partir d'un main à jour
git switch main && git pull

# 2️⃣ Créer sa branche
git switch -c feature/page-catalogue

# 3️⃣ Coder… puis enregistrer
git add .
git commit -m "feat(web): page catalogue avec données fictives"

# 4️⃣ Envoyer la branche sur GitHub
git push -u origin feature/page-catalogue

# 5️⃣ Ouvrir la PR (ou via le bouton vert « Compare & pull request » sur GitHub)
gh pr create --base main --title "Page catalogue" --body "Tâche T07 – voir docs/03"
```

6️⃣ Sur GitHub, dans la PR :
- 👀 **Reviewers** → choisis ton coéquipier.
- 🧑‍💻 Le coéquipier va dans **Files changed**, commente, puis **Review changes → Approve** (ou *Request changes*).
- 🔁 Si des corrections sont demandées : tu modifies, tu fais `git commit` + `git push` sur **la même branche**, la PR se met à jour toute seule.
- ✅ Une fois approuvée : **Squash and merge**, puis **Delete branch**.

7️⃣ Nettoyer chez soi :

```bash
git switch main
git pull
git branch -d feature/page-catalogue
```

> [!TIP]
> Dans la description de la PR, écris le **numéro de la tâche** (ex. `T07`) du fichier [03-REPARTITION-DES-TACHES.md](03-REPARTITION-DES-TACHES.md) et ajoute une capture d'écran si c'est de l'interface.

### 🛡️ Protéger `main` (à faire par Idy, propriétaire du dépôt)

**Settings → Branches → Add branch ruleset** (ou *Add rule*) sur `main` :
- ✅ *Require a pull request before merging* (1 approbation)
- ✅ *Block force pushes*

---

## 10. 💥 Résoudre un conflit

Un conflit arrive quand **vous avez modifié tous les deux les mêmes lignes**. Git ne sait pas laquelle garder et te demande de choisir.

**Ce que tu vois dans le fichier :**

```html
<<<<<<< HEAD
<h1>Bienvenue sur SAHRAWATT</h1>
=======
<h1>SAHRAWATT – Ferme virtuelle</h1>
>>>>>>> feature/page-accueil
```

| Zone | Signification |
|---|---|
| Entre `<<<<<<< HEAD` et `=======` | 🟢 Ta version (branche actuelle) |
| Entre `=======` et `>>>>>>>` | 🔵 La version de l'autre branche |

**🛠️ Résolution pas à pas :**

1. Ouvre le fichier (VS Code / IntelliJ proposent les boutons *Accept Current*, *Accept Incoming*, *Accept Both*).
2. Garde le bon contenu et **supprime les trois lignes de marqueurs** `<<<<<<<`, `=======`, `>>>>>>>`.
3. Puis :

```bash
git add index.html
git rebase --continue      # si tu étais en train de faire un rebase
# ou
git commit                 # si tu étais en train de faire un merge
```

😱 **Tu veux tout annuler et revenir avant le conflit ?**

```bash
git rebase --abort    # ou : git merge --abort
```

> [!TIP]
> 🧩 Pour **éviter** les conflits : faites des petites PR, faites `git pull` souvent, et évitez de travailler à deux en même temps sur le **même fichier** (la répartition des tâches est pensée pour ça).

---

## 11. ⏪ Annuler, corriger, mettre de côté

| Situation 😬 | Commande 💊 | Dangereux ? |
|---|---|:-:|
| J'ai modifié un fichier et je veux revenir à la dernière version | `git restore fichier` | ⚠️ perd les modifs |
| J'ai fait `git add` par erreur | `git restore --staged fichier` | ✅ sans risque |
| Je veux changer le message du dernier commit (pas encore poussé) | `git commit --amend -m "nouveau message"` | ✅ |
| J'ai oublié un fichier dans le dernier commit (pas encore poussé) | `git add oubli.java` puis `git commit --amend --no-edit` | ✅ |
| Annuler le dernier commit **mais garder** les modifications | `git reset --soft HEAD~1` | ✅ |
| Annuler un commit **déjà poussé** | `git revert <id-du-commit>` | ✅ crée un commit inverse |
| Mettre mon travail de côté pour changer de branche | `git stash` puis plus tard `git stash pop` | ✅ |
| Voir l'historique de tout ce que j'ai fait (même « perdu ») | `git reflog` | ✅ sauveur ! |

> [!CAUTION]
> ⛔ **Jamais** de `git push --force` sur `main`. ⛔ Jamais de `git reset --hard` si tu n'es pas sûr : tes modifications non commitées seraient perdues.

---

## 12. 👥 Notre workflow à deux sur SaharaWatt

```mermaid
sequenceDiagram
    autonumber
    participant I as 👨‍💻 Idy (SI)
    participant G as ☁️ GitHub
    participant C as 🎨 Collègue (React)
    I->>G: push feature/service-exploitation
    I->>G: ouvre la PR #3 (tâche T05)
    G-->>C: notification de review
    C->>G: commente / approuve ✅
    I->>G: Squash and merge dans main
    C->>G: git pull (récupère main à jour)
```

### 📜 Les 8 règles de l'équipe

1. 🌿 **Une tâche = une branche = une PR.** Le nom de la branche contient le sujet de la tâche.
2. ☀️ **Chaque matin** : `git switch main && git pull`, puis rebase ta branche.
3. 📸 **Commits petits et clairs** (convention `feat/fix/docs…`).
4. 👀 **Toute PR est relue** par l'autre avant fusion (même 5 minutes).
5. 🏠 **`main` doit toujours compiler et se lancer.** On ne fusionne pas du code cassé.
6. 🔐 **Aucun secret** dans Git (mots de passe PostgreSQL, jetons) → fichiers `.env` ignorés.
7. 📁 Chacun travaille **dans ses dossiers** (voir la répartition) pour limiter les conflits.
8. 💬 On écrit le **numéro de tâche** (T01, T02…) dans la PR et on coche la tâche une fois fusionnée.

---

## 13. 🚨 Erreurs fréquentes et solutions

| Message d'erreur | Ce que ça veut dire | Solution |
|---|---|---|
| `fatal: not a git repository` | Tu n'es pas dans le dossier du projet | `cd SaharaWatt` |
| `! [rejected] main -> main (fetch first)` | L'autre a poussé avant toi | `git pull` puis `git push` |
| `Permission denied (publickey)` | Clé SSH absente ou non ajoutée | Refaire la [section 4](#4--se-connecter-à-github) |
| `remote: Permission to idy150/SaharaWatt.git denied` | Invitation non acceptée | Accepter l'invitation collaborateur |
| `Support for password authentication was removed` | Mot de passe refusé | Utiliser `gh auth login` |
| `CONFLICT (content): Merge conflict in …` | Conflit | Voir la [section 10](#10--résoudre-un-conflit) |
| `Your branch is behind 'origin/main'` | Ta copie n'est pas à jour | `git pull` |
| `detached HEAD` | Tu es sur un ancien commit, pas sur une branche | `git switch main` |
| `LF will be replaced by CRLF` | Simple avertissement Windows | Rien à faire ✅ |

---

## 14. 📋 Antisèche à garder sous la main

```bash
# ───────── 🏁 DÉBUT DE TÂCHE ─────────
git switch main
git pull
git switch -c feature/nom-de-la-tache

# ───────── 🔁 PENDANT ─────────
git status
git add .
git commit -m "feat(zone): ce que j'ai fait"
git push -u origin feature/nom-de-la-tache   # 1re fois
git push                                      # les fois suivantes

# ───────── 📬 FIN DE TÂCHE ─────────
gh pr create --base main --fill
# ➜ relecture par le coéquipier ➜ Squash and merge sur GitHub

# ───────── 🧹 APRÈS LA FUSION ─────────
git switch main
git pull
git branch -d feature/nom-de-la-tache

# ───────── 🆘 SECOURS ─────────
git stash            # mettre de côté
git stash pop        # reprendre
git log --oneline --graph --all
git reflog           # retrouver un commit « perdu »
```

<div align="center">

---

📚 **Pour aller plus loin :** [Pro Git (livre gratuit en français)](https://git-scm.com/book/fr/v2) · [Learn Git Branching (jeu interactif)](https://learngitbranching.js.org/?locale=fr_FR) · [Docs GitHub](https://docs.github.com/fr)

⬅️ [Retour au README](../README.md) · ➡️ [02 – SOA et SAHRAWATT](02-SOA-SAHRAWATT-JAKARTA-EE.md)

</div>
