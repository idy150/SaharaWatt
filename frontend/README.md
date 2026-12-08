# SAHRAWATT · Frontend (React + Vite)

Prototype de l'interface (phase 1) : toutes les pages avec des **données fictives**, et une **animation d'ouverture**.

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
npm run build    # dossier dist/ (servi par Nginx en production)
```

## Animation d'ouverture

Au lancement, un **champ vide** dans le désert prend vie en suivant le fonctionnement de l'application :

1. Un terrain sec, à l'aube : la ferme vide de l'agriculteur
2. Le soleil se lève, les **panneaux solaires** s'installent : l'énergie
3. La **pompe** démarre, l'eau monte dans le **réservoir** : le pompage
4. L'eau coule dans les sillons, les **cultures poussent** : l'irrigation simulée

Elle dure environ 9 s, se passe avec « Passer l'intro » (ou Échap), n'est jouée qu'une fois par session et est désactivée si le système demande moins d'animations. Le lien « Revoir l'animation » du pied de page la rejoue.
Code : `src/components/FarmScene.jsx` (scène SVG + CSS, réutilisée en illustration sur l'accueil) et `src/components/SplashScreen.jsx`.

## Pages

| Route | Page |
|---|---|
| `/` | Accueil |
| `/tableau-de-bord` | Tableau de bord |
| `/exploitation` | Mon exploitation (ferme + parcelles) |
| `/ferme` | Ma ferme, plan 2D (en attendant la 3D) |
| `/catalogue` | Catalogue avec filtres |
| `/simulation` | Simulation Eh / Ee / Ppv |
| `/devis` | Demande de devis |

## Organisation

```text
src/
├── api/          appels au backend (simulation.js : calcul local tant que l'API n'est pas prête)
├── mocks/        données fictives JSON (à aligner sur docs/API.md, tâche T04)
├── components/   Layout, Logo, Champ, FarmScene, SplashScreen
├── pages/        les 7 écrans + 404
└── styles/       charte : 🟧 soleil · 🟦 eau · 🟩 culture, polices Manrope + Space Grotesk
```

> Pour brancher la vraie API : passer `UTILISER_API` à `true` dans `src/api/simulation.js` et configurer le proxy Vite (guide G13).
