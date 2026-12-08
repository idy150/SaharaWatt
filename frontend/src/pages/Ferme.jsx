import { useState } from "react";
import { Link } from "react-router-dom";
import exploitations from "../mocks/exploitations.json";
import "./pages.css";

/* Aperçu 2D de la ferme (vue de dessus), en attendant la 3D de la phase 4 */

const ferme = exploitations[0];
const COULEURS = ["#cfe9c9", "#e6f2c4", "#d4ecd9", "#f0e6c0"];

const EQUIPEMENTS = [
  { id: "panneaux", nom: "Champ solaire", detail: "8 panneaux · 3,3 kWc", ton: "soleil" },
  { id: "pompe", nom: "Pompe immergée", detail: "750 W · forage 35 m", ton: "soleil" },
  { id: "reservoir", nom: "Réservoir", detail: "Citerne 5 m³ sur tour", ton: "eau" },
  { id: "tuyaux", nom: "Réseau d'irrigation", detail: "PEHD 50 mm · vannes", ton: "eau" },
];

export default function Ferme() {
  const [survol, setSurvol] = useState(null);

  // Répartition des parcelles sur la largeur du terrain selon leur surface
  const total = ferme.parcelles.reduce((s, p) => s + p.surfaceHa, 0);
  const blocs = ferme.parcelles.map((p, i) => {
    const avant = ferme.parcelles.slice(0, i).reduce((s, q) => s + q.surfaceHa, 0);
    return {
      ...p,
      x: 60 + (avant / total) * 680,
      largeur: (p.surfaceHa / total) * 680,
      couleur: COULEURS[i % COULEURS.length],
    };
  });

  const actif = (id) => (survol === id ? "plan-actif" : "");

  return (
    <div className="page conteneur">
      <div className="page-entete">
        <div>
          <span className="surtitre">🧊 Ma ferme · aperçu</span>
          <h1>{ferme.nom}</h1>
          <p>
            Plan vu de dessus · {ferme.localite}, {ferme.wilaya} · {ferme.superficieHa.toLocaleString("fr-FR")} ha.
            La ferme en 3D arrivera dans une prochaine version.
          </p>
        </div>
        <Link to="/simulation" className="bouton bouton-principal">Simuler cette ferme</Link>
      </div>

      <div className="grille ferme-grille">
        <div className="carte plan-carte">
          <svg viewBox="0 0 800 520" className="plan" role="img" aria-label={`Plan de la ferme ${ferme.nom}`}>
            <defs>
              <pattern id="rangs" width="12" height="12" patternUnits="userSpaceOnUse">
                <path d="M0 6 H12" stroke="#8fbf7f" strokeWidth="1.5" />
              </pattern>
              <pattern id="cellules" width="10" height="10" patternUnits="userSpaceOnUse">
                <rect width="10" height="10" fill="#1f4677" />
                <path d="M0 0 H10 M0 0 V10" stroke="#4f7fbd" strokeWidth="1" />
              </pattern>
            </defs>

            <rect x="20" y="20" width="760" height="480" rx="18" className="plan-terrain" />

            {/* Parcelles */}
            {blocs.map((b) => (
              <g key={b.id} className={actif(`p${b.id}`)} onMouseEnter={() => setSurvol(`p${b.id}`)} onMouseLeave={() => setSurvol(null)}>
                <rect x={b.x + 4} y="230" width={b.largeur - 8} height="240" rx="10" fill={b.couleur} className="plan-parcelle" />
                <rect x={b.x + 4} y="230" width={b.largeur - 8} height="240" rx="10" fill="url(#rangs)" opacity="0.6" />
                <text x={b.x + b.largeur / 2} y="340" className="plan-texte">{b.nom}</text>
                <text x={b.x + b.largeur / 2} y="362" className="plan-texte petit">{b.culture} · {b.surfaceHa} ha</text>
              </g>
            ))}

            {/* Réseau d'irrigation */}
            <g className={`plan-tuyaux ${actif("tuyaux")}`}>
              <path d="M640 150 V205 H64 M740 205 H640" />
              {blocs.map((b) => (
                <path key={b.id} d={`M${b.x + b.largeur / 2} 205 V230`} />
              ))}
              {blocs.map((b) => (
                <circle key={b.id} cx={b.x + b.largeur / 2} cy="214" r="6" className="plan-vanne" />
              ))}
            </g>
            <path d="M330 110 H600 V120" className={`plan-tuyau-montee ${actif("tuyaux")}`} />
            <path d="M200 110 C 240 110, 260 110, 300 110" className="plan-cable" />

            {/* Panneaux */}
            <g className={actif("panneaux")}>
              {Array.from({ length: 8 }, (_, i) => (
                <rect key={i} x={50 + (i % 4) * 38} y={60 + Math.floor(i / 4) * 58} width="32" height="48" rx="3" fill="url(#cellules)" className="plan-panneau" />
              ))}
            </g>

            {/* Pompe / forage */}
            <g className={actif("pompe")}>
              <circle cx="315" cy="110" r="22" className="plan-pompe" />
              <text x="315" y="116" className="plan-icone">⚙️</text>
            </g>

            {/* Réservoir */}
            <g className={actif("reservoir")}>
              <circle cx="640" cy="110" r="42" className="plan-reservoir" />
              <circle cx="640" cy="110" r="30" className="plan-reservoir-eau" />
              <text x="640" y="116" className="plan-texte blanc">5 m³</text>
            </g>

            {/* Boussole */}
            <g transform="translate(740 60)">
              <circle r="18" className="plan-boussole" />
              <path d="M0 -12 L5 2 L0 -1 L-5 2Z" fill="#c8372d" />
              <text y="-22" className="plan-texte petit">N</text>
            </g>
          </svg>
        </div>

        <aside className="carte">
          <h2>Équipements</h2>
          <ul className="legende-equipements">
            {EQUIPEMENTS.map((e) => (
              <li
                key={e.id}
                className={survol === e.id ? "legende-active" : ""}
                onMouseEnter={() => setSurvol(e.id)}
                onMouseLeave={() => setSurvol(null)}
                onFocus={() => setSurvol(e.id)}
                onBlur={() => setSurvol(null)}
                tabIndex={0}
              >
                <span className={`legende-pastille pastille-${e.ton}`} aria-hidden="true" />
                <div>
                  <strong>{e.nom}</strong>
                  <span className="texte-doux">{e.detail}</span>
                </div>
              </li>
            ))}
          </ul>
          <h3 className="legende-titre">Parcelles</h3>
          <ul className="legende-equipements">
            {blocs.map((b) => (
              <li
                key={b.id}
                className={survol === `p${b.id}` ? "legende-active" : ""}
                onMouseEnter={() => setSurvol(`p${b.id}`)}
                onMouseLeave={() => setSurvol(null)}
                tabIndex={0}
                onFocus={() => setSurvol(`p${b.id}`)}
                onBlur={() => setSurvol(null)}
              >
                <span className="legende-pastille" style={{ background: b.couleur }} aria-hidden="true" />
                <div>
                  <strong>{b.nom}</strong>
                  <span className="texte-doux">{b.culture} · {b.irrigation}</span>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
