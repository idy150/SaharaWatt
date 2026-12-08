import "./FarmScene.css";

/*
 * Scène SAHRAWATT : un champ vide qui prend vie, en suivant le
 * fonctionnement de l'application.
 *
 *   1. Un terrain sec, à l'aube           (la ferme vide de l'agriculteur)
 *   2. Le soleil se lève, les panneaux     (l'énergie solaire)
 *   3. La pompe démarre, le réservoir      (le pompage de l'eau)
 *      se remplit
 *   4. L'eau coule dans les sillons,       (l'irrigation simulée)
 *      les cultures poussent
 *
 * mode="intro"    → joue l'animation complète (écran d'ouverture)
 * mode="statique" → affiche directement l'état final (illustration)
 *
 * Chaque élément animé reçoit son retard dans la variable CSS --d.
 */

const d = (s) => ({ "--d": `${s}s` });

// Champ en perspective : bord haut (y=640) et bord bas (y=900)
const CHAMP = { haut: 640, bas: 900, hg: 470, hd: 1130, bg: 60, bd: 1540 };
const NB_SILLONS = 11;

const sillons = Array.from({ length: NB_SILLONS }, (_, i) => {
  const f = i / (NB_SILLONS - 1);
  return {
    x1: CHAMP.hg + (CHAMP.hd - CHAMP.hg) * f,
    x2: CHAMP.bg + (CHAMP.bd - CHAMP.bg) * f,
  };
});

// Plants entre les sillons, plus grands au premier plan
const PROFONDEURS = [0.1, 0.2, 0.33, 0.49, 0.69, 0.93];
const plants = PROFONDEURS.flatMap((t, rang) => {
  const y = CHAMP.haut + (CHAMP.bas - CHAMP.haut) * t;
  const xg = CHAMP.hg + (CHAMP.bg - CHAMP.hg) * t;
  const xd = CHAMP.hd + (CHAMP.bd - CHAMP.hd) * t;
  return Array.from({ length: NB_SILLONS - 1 }, (_, i) => ({
    cle: `${rang}-${i}`,
    x: xg + ((xd - xg) * (i + 0.5)) / (NB_SILLONS - 1),
    y,
    echelle: 0.5 + 1.7 * t,
    retard: 5.5 + rang * 0.18 + Math.abs(i - 4.5) * 0.04,
    teinte: (rang + i) % 3,
  }));
});

const fissures = [
  "M560 700 l18 10 l-6 14 l20 8",
  "M760 690 l-14 16 l10 12 l-8 18",
  "M980 705 l16 8 l-4 16 l22 6",
  "M420 800 l26 -6 l10 18 l28 -4",
  "M700 820 l-20 14 l12 20 l-16 18",
  "M1060 790 l22 12 l-10 18 l26 10",
  "M1300 850 l-24 10 l6 20",
  "M260 870 l30 -8 l14 16",
  "M880 760 l14 14 l-12 12",
  "M600 760 l-18 6 l-4 16",
];

const etoiles = [
  [120, 80], [260, 150], [380, 60], [520, 120], [640, 40], [760, 170],
  [880, 90], [990, 30], [1080, 140], [1240, 70], [1360, 160], [1480, 50],
  [200, 260], [470, 230], [700, 280], [950, 240], [1420, 260], [1540, 180],
];

// Panneaux solaires : rang arrière puis rang avant
const panneaux = [
  { x: 120, y: 585, s: 0.85 },
  { x: 195, y: 585, s: 0.85 },
  { x: 270, y: 585, s: 0.85 },
  { x: 345, y: 585, s: 0.85 },
  { x: 95, y: 640, s: 1.05 },
  { x: 185, y: 640, s: 1.05 },
  { x: 275, y: 640, s: 1.05 },
  { x: 365, y: 640, s: 1.05 },
];

function Panneau({ x, y, s, retard }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="anim pop" style={d(retard)}>
        <line x1="14" y1="0" x2="14" y2="-26" className="pied" />
        <line x1="54" y1="0" x2="54" y2="-40" className="pied" />
        <polygon points="0,-22 66,-22 78,-58 12,-58" className="panneau-cadre" />
        <polygon points="3,-25 63,-25 74,-55 15,-55" className="panneau-cellules" />
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={3 + 60 * f}
            y1="-25"
            x2={15 + 59 * f}
            y2="-55"
            className="panneau-ligne"
          />
        ))}
        <line x1="8" y1="-40" x2="69" y2="-40" className="panneau-ligne" />
        <polygon
          points="3,-25 63,-25 74,-55 15,-55"
          className="anim eclat"
          style={d(retard + 0.5)}
        />
      </g>
    </g>
  );
}

function Plant({ x, y, echelle, retard, teinte }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${echelle.toFixed(2)})`}>
      <g className={`anim pousse plant-${teinte}`} style={d(retard)}>
        <ellipse cx="0" cy="1" rx="9" ry="2.5" className="plant-ombre" />
        <path d="M0 0 C 0 -8, 1 -14, 0 -22" className="plant-tige" />
        <path d="M0 -7 C -10 -9, -15 -17, -13 -22 C -5 -20, -1 -14, 0 -7Z" className="plant-feuille" />
        <path d="M0 -11 C 10 -13, 15 -21, 13 -27 C 5 -25, 1 -19, 0 -11Z" className="plant-feuille-claire" />
        <path d="M0 -18 C -5 -22, -5 -28, -1 -32 C 2 -28, 2 -22, 0 -18Z" className="plant-feuille" />
      </g>
    </g>
  );
}

export default function FarmScene({ mode = "intro", className = "", viewBox = "0 0 1600 900" }) {
  const sommetChamp = `${CHAMP.hg},${CHAMP.haut} ${CHAMP.hd},${CHAMP.haut} ${CHAMP.bd},${CHAMP.bas} ${CHAMP.bg},${CHAMP.bas}`;

  return (
    <svg
      className={`scene scene-${mode} ${className}`}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Un champ vide dans le désert prend vie : le soleil se lève, les panneaux solaires alimentent la pompe, le réservoir se remplit et les cultures poussent."
    >
      <defs>
        <linearGradient id="ciel-nuit" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="560">
          <stop offset="0" stopColor="#0b1626" />
          <stop offset="0.55" stopColor="#2c2b4d" />
          <stop offset="1" stopColor="#c8684a" />
        </linearGradient>
        <linearGradient id="ciel-jour" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="560">
          <stop offset="0" stopColor="#5fb6e8" />
          <stop offset="0.6" stopColor="#bfe2f2" />
          <stop offset="1" stopColor="#fbe3b2" />
        </linearGradient>
        <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4c2" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffd36b" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sol" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ecd3a0" />
          <stop offset="1" stopColor="#d9b67a" />
        </linearGradient>
        <linearGradient id="terre" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfa86c" />
          <stop offset="1" stopColor="#b88c52" />
        </linearGradient>
        <linearGradient id="eau-reservoir" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fb3ef" />
          <stop offset="1" stopColor="#1b6fb8" />
        </linearGradient>
        <clipPath id="clip-reservoir">
          <rect x="1302" y="452" width="116" height="91" rx="6" />
        </clipPath>
      </defs>

      {/* ---------- Ciel : de la nuit au plein jour ---------- */}
      <rect y="-2600" width="1600" height="3500" fill="url(#ciel-nuit)" />
      <rect y="-2600" width="1600" height="3500" fill="url(#ciel-jour)" className="anim fondu-entrant lent" style={d(0.6)} />

      <g className="anim fondu-sortant" style={d(0.4)}>
        {etoiles.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.2 : 1.4} className="etoile" />
        ))}
      </g>

      {/* ---------- Soleil ---------- */}
      <g transform="translate(1180 200)">
        <g className="anim lever-soleil" style={d(0.3)}>
          <circle r="170" fill="url(#halo)" />
          <g className="rayons">
            {Array.from({ length: 12 }, (_, i) => (
              <line
                key={i}
                x1="0"
                y1="-74"
                x2="0"
                y2="-100"
                transform={`rotate(${i * 30})`}
                className="rayon"
              />
            ))}
          </g>
          <circle r="58" className="soleil" />
        </g>
      </g>

      {/* ---------- Dunes et sol ---------- */}
      <path d="M0 520 C 180 470, 330 470, 520 505 S 860 470, 1060 500 S 1400 460, 1600 495 L1600 900 L0 900Z" className="dune-loin" />
      <path d="M0 560 C 220 520, 420 540, 640 555 S 1080 515, 1300 540 S 1500 545, 1600 535 L1600 900 L0 900Z" className="dune-proche" />
      <rect x="0" y="575" width="1600" height="325" fill="url(#sol)" />

      {/* ---------- Le champ (vide au départ) ---------- */}
      <polygon points={sommetChamp} fill="url(#terre)" />
      <polygon points={sommetChamp} className="anim fondu-entrant champ-humide" style={d(5.2)} />

      <g className="anim fondu-sortant lent" style={d(5.0)}>
        {fissures.map((p, i) => (
          <path key={i} d={p} className="fissure" />
        ))}
      </g>

      {sillons.map((s, i) => (
        <line key={i} x1={s.x1} y1={CHAMP.haut} x2={s.x2} y2={CHAMP.bas} className="sillon" />
      ))}

      {/* Voile de nuit sur le paysage, qui s'efface au lever du soleil */}
      <rect x="0" y="470" width="1600" height="430" className="anim fondu-sortant lent voile-nuit" style={d(0.5)} />

      {/* ---------- Tuyaux (installés avec la pompe) ---------- */}
      <g className="anim fondu-entrant" style={d(2.6)}>
        <path d="M620 592 L700 572 L1262 572 L1262 440 L1330 440" className="tuyau" />
        <path d="M1360 545 L1360 636 L470 636" className="tuyau" />
        <path d="M440 612 C 490 622, 540 618, 586 600" className="cable" />
      </g>

      {/* Énergie : du panneau vers la pompe */}
      <path
        d="M440 612 C 490 622, 540 618, 586 600"
        pathLength="1"
        className="anim trace energie"
        style={d(2.85)}
      />
      <path
        d="M440 612 C 490 622, 540 618, 586 600"
        className="anim fondu-entrant flux flux-energie"
        style={d(3.3)}
      />

      {/* Eau : de la pompe vers le réservoir */}
      <path
        d="M620 592 L700 572 L1262 572 L1262 440 L1330 440"
        pathLength="1"
        className="anim trace eau rapide"
        style={d(3.3)}
      />
      <path
        d="M620 592 L700 572 L1262 572 L1262 440 L1330 440"
        className="anim fondu-entrant flux flux-eau"
        style={d(4.0)}
      />

      {/* Eau : du réservoir vers le champ */}
      <path
        d="M1360 545 L1360 636 L470 636"
        pathLength="1"
        className="anim trace eau"
        style={d(4.7)}
      />
      <path
        d="M1360 545 L1360 636 L470 636"
        className="anim fondu-entrant flux flux-eau"
        style={d(5.5)}
      />

      {/* L'eau descend dans les sillons */}
      {sillons.map((s, i) => (
        <line
          key={i}
          x1={s.x1}
          y1={CHAMP.haut}
          x2={s.x2}
          y2={CHAMP.bas}
          pathLength="1"
          className="anim trace sillon-eau"
          style={d(5.05 + (NB_SILLONS - 1 - i) * 0.05)}
        />
      ))}

      {/* ---------- Panneaux solaires ---------- */}
      {panneaux.map((p, i) => (
        <Panneau key={i} {...p} retard={1.7 + i * 0.11} />
      ))}

      {/* ---------- Puits + pompe ---------- */}
      <g transform="translate(602 606)">
        <g className="anim pop" style={d(2.55)}>
          <ellipse cx="0" cy="6" rx="40" ry="11" className="puits-bord" />
          <ellipse cx="0" cy="6" rx="30" ry="7" className="puits-fond" />
          <rect x="-20" y="-34" width="40" height="34" rx="5" className="pompe" />
          <rect x="-20" y="-34" width="40" height="9" rx="4" className="pompe-haut" />
          <path d="M3 -22 L-5 -10 L1 -10 L-3 -2 L7 -15 L1 -15Z" className="pompe-eclair" />
          <circle cx="0" cy="-17" r="16" className="anim fondu-sortant pompe-onde" style={d(3.2)} />
        </g>
      </g>

      {/* ---------- Réservoir surélevé ---------- */}
      <g className="anim pop" style={d(2.75)}>
        <line x1="1312" y1="545" x2="1300" y2="652" className="pied-reservoir" />
        <line x1="1408" y1="545" x2="1420" y2="652" className="pied-reservoir" />
        <line x1="1306" y1="600" x2="1414" y2="600" className="pied-reservoir fin" />
        <line x1="1310" y1="600" x2="1416" y2="648" className="pied-reservoir fin" />
        <rect x="1298" y="448" width="124" height="99" rx="10" className="reservoir" />
        <g clipPath="url(#clip-reservoir)">
          <g className="anim remplir" style={d(3.9)}>
            <rect x="1302" y="462" width="116" height="81" fill="url(#eau-reservoir)" />
            <path d="M1290 466 q 15 -6 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 V 476 H1290Z" className="vague" />
          </g>
        </g>
        <rect x="1298" y="448" width="124" height="99" rx="10" className="reservoir-contour" />
        <ellipse cx="1360" cy="448" rx="62" ry="10" className="reservoir-couvercle" />
      </g>

      {/* ---------- Les cultures poussent ---------- */}
      {plants.map(({ cle, ...p }) => (
        <Plant key={cle} {...p} />
      ))}
    </svg>
  );
}
