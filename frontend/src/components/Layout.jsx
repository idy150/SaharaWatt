import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Logo from "./Logo";
import "./Layout.css";

const MENU = [
  { vers: "/tableau-de-bord", libelle: "Tableau de bord" },
  { vers: "/exploitation", libelle: "Mon exploitation" },
  { vers: "/ferme", libelle: "Ma ferme" },
  { vers: "/catalogue", libelle: "Catalogue" },
  { vers: "/simulation", libelle: "Simulation" },
  { vers: "/devis", libelle: "Devis" },
];

export default function Layout({ onRevoirIntro }) {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="appli">
      <header className="entete">
        <div className="conteneur entete-interieur">
          <Link to="/" className="entete-logo" aria-label="SAHRAWATT, accueil" onClick={() => setMenuOuvert(false)}>
            <Logo taille={34} />
          </Link>

          <button
            className="burger"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOuvert}
            onClick={() => setMenuOuvert((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`menu ${menuOuvert ? "menu-ouvert" : ""}`} aria-label="Menu principal">
            {MENU.map((m) => (
              <NavLink key={m.vers} to={m.vers} className="menu-lien" onClick={() => setMenuOuvert(false)}>
                {m.libelle}
              </NavLink>
            ))}
            <div className="menu-profil" title="Compte de démonstration">
              <span className="avatar">AO</span>
              <span className="menu-profil-nom">Agriculteur</span>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="pied-page">
        <div className="conteneur pied-interieur">
          <div>
            <Logo taille={26} clair />
            <p className="pied-texte">
              Ferme virtuelle pour concevoir le pompage solaire et l'irrigation en Mauritanie.
            </p>
          </div>
          <div className="pied-liens">
            <Link to="/simulation">Simuler</Link>
            <Link to="/catalogue">Catalogue</Link>
            <Link to="/devis">Demander un devis</Link>
            <button className="lien-bouton" onClick={onRevoirIntro}>
              Revoir l'animation
            </button>
          </div>
        </div>
        <div className="conteneur pied-bas">
          <span>Projet universitaire SOA · Jakarta EE · BMCI Business Challenge 2026</span>
          <span>Résultats indicatifs : estimations pédagogiques.</span>
        </div>
      </footer>
    </div>
  );
}
