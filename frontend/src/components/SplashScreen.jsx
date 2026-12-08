import { useCallback, useEffect, useState } from "react";
import FarmScene from "./FarmScene";
import Logo from "./Logo";
import "./SplashScreen.css";

const DUREE_TOTALE = 9200; // ms avant l'entrée automatique dans l'application

const LEGENDES = [
  { texte: "Un terrain vide, une terre assoiffée…", debut: 0.3, duree: 1.9 },
  { texte: "Le soleil devient énergie.", debut: 2.2, duree: 1.4 },
  { texte: "La pompe puise l'eau et remplit le réservoir.", debut: 3.6, duree: 1.5 },
  { texte: "Le champ reprend vie.", debut: 5.1, duree: 1.6 },
];

export default function SplashScreen({ onTermine }) {
  const [sortie, setSortie] = useState(false);
  // Sur téléphone (écran en hauteur), on agrandit le ciel pour garder
  // toute la scène visible : panneaux, pompe, réservoir et champ.
  const [portrait] = useState(() => window.innerHeight > window.innerWidth * 1.1);

  const terminer = useCallback(() => {
    setSortie(true);
    setTimeout(onTermine, 650);
  }, [onTermine]);

  useEffect(() => {
    const minuteur = setTimeout(terminer, DUREE_TOTALE);
    const touche = (e) => {
      if (e.key === "Escape" || e.key === "Enter") terminer();
    };
    window.addEventListener("keydown", touche);
    return () => {
      clearTimeout(minuteur);
      window.removeEventListener("keydown", touche);
    };
  }, [terminer]);

  return (
    <div className={`splash ${sortie ? "splash-sortie" : ""}`} role="dialog" aria-label="Animation d'ouverture SAHRAWATT">
      <FarmScene mode="intro" viewBox={portrait ? "0 -2300 1600 3200" : undefined} />

      <div className="splash-legendes" aria-live="polite">
        {LEGENDES.map((l) => (
          <p
            key={l.texte}
            className="splash-legende"
            style={{ "--d": `${l.debut}s`, "--duree": `${l.duree}s` }}
          >
            {l.texte}
          </p>
        ))}
      </div>

      <div className="splash-titre">
        <Logo taille={64} />
        <p className="splash-slogan">Voir, avant d'investir.</p>
        <button className="bouton bouton-principal splash-entrer" onClick={terminer}>
          Entrer dans ma ferme
        </button>
      </div>

      <button className="splash-passer" onClick={terminer}>
        Passer l'intro
      </button>
    </div>
  );
}
