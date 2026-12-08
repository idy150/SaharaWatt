/* Logo SAHRAWATT : un soleil qui se lève au-dessus d'une goutte et d'une pousse */
export function LogoMarque({ taille = 36 }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#12202f" />
      <g stroke="#f29a1f" strokeWidth="2.6" strokeLinecap="round">
        {[-60, -30, 0, 30, 60].map((a) => (
          <line key={a} x1="24" y1="9" x2="24" y2="12.5" transform={`rotate(${a} 24 24)`} />
        ))}
      </g>
      <path d="M13 26 a11 11 0 0 1 22 0Z" fill="#f29a1f" />
      <path d="M24 29 C 21 33, 19.5 35, 19.5 37 a4.5 4.5 0 0 0 9 0 c0 -2 -1.5 -4 -4.5 -8Z" fill="#3d9be3" />
      <path d="M8 27.5 H40" stroke="#efd5a3" strokeWidth="2" strokeLinecap="round" />
      <path d="M33 37 c0 -4 2 -6 5 -6.5 c0 3.5 -2 6 -5 6.5Z" fill="#4fb866" />
    </svg>
  );
}

export default function Logo({ taille = 36, clair = false }) {
  return (
    <span className={`logo ${clair ? "logo-clair" : ""}`} style={{ "--taille": `${taille}px` }}>
      <LogoMarque taille={taille} />
      <span className="logo-texte">
        SAHRA<span className="logo-watt">WATT</span>
      </span>
    </span>
  );
}
