import { Link } from "react-router-dom";
import FarmScene from "../components/FarmScene";
import "./pages.css";

const ETAPES = [
  {
    num: "1",
    titre: "Construisez votre ferme",
    texte: "Décrivez votre exploitation, vos parcelles et vos cultures. Placez la pompe, les panneaux, le réservoir et les tuyaux.",
    couleur: "culture",
    lien: "/exploitation",
  },
  {
    num: "2",
    titre: "Simulez l'eau et l'énergie",
    texte: "Combien d'eau par jour, à quelle profondeur ? SAHRAWATT calcule l'énergie nécessaire et la puissance solaire à installer.",
    couleur: "soleil",
    lien: "/simulation",
  },
  {
    num: "3",
    titre: "Demandez des devis",
    texte: "Comparez le matériel du catalogue et envoyez votre projet à des installateurs, avant de dépenser le moindre ouguiya.",
    couleur: "eau",
    lien: "/devis",
  },
];

export default function Accueil() {
  return (
    <div className="page accueil">
      <section className="conteneur hero">
        <div className="hero-texte">
          <span className="surtitre">☀️ Pompage solaire · Irrigation · Mauritanie</span>
          <h1>
            Votre champ, <span className="souligne-soleil">alimenté par le soleil</span>,
            avant même d'acheter.
          </h1>
          <p className="hero-intro">
            SAHRAWATT est une ferme virtuelle : vous construisez votre exploitation, vous y
            installez une pompe solaire et vous voyez l'eau et l'énergie de votre installation.
            <strong> Voir, avant d'investir.</strong>
          </p>
          <div className="hero-actions">
            <Link to="/exploitation" className="bouton bouton-principal">
              Commencer
            </Link>
            <Link to="/simulation" className="bouton bouton-secondaire">
              Essayer une simulation
            </Link>
          </div>
          <dl className="hero-chiffres">
            <div>
              <dt>20 m³/jour à 35 m</dt>
              <dd className="chiffres">≈ 0,92 kWc</dd>
            </div>
            <div>
              <dt>Énergie hydraulique</dt>
              <dd className="chiffres">1,91 kWh/j</dd>
            </div>
            <div>
              <dt>Ensoleillement moyen</dt>
              <dd className="chiffres">5 à 6 h/j</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visuel">
          <FarmScene mode="statique" viewBox="30 40 1420 860" />
          <div className="hero-etiquette etiquette-soleil">☀️ Pompe solaire 0,92 kWc</div>
          <div className="hero-etiquette etiquette-eau">💧 Réservoir 5 m³</div>
          <div className="hero-etiquette etiquette-culture">🌱 3 parcelles irriguées</div>
        </div>
      </section>

      <section className="conteneur">
        <div className="grille grille-3 etapes">
          {ETAPES.map((e) => (
            <Link key={e.num} to={e.lien} className={`carte etape etape-${e.couleur}`}>
              <span className="etape-num">{e.num}</span>
              <h3>{e.titre}</h3>
              <p>{e.texte}</p>
              <span className="etape-lien">Ouvrir →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="conteneur">
        <div className="bandeau">
          <div>
            <h2>Pensé pour les agriculteurs du fleuve et des oasis</h2>
            <p>
              Riz à Rosso, maraîchage à Kaédi, palmeraies de l'Adrar : chaque ferme a ses besoins
              en eau. SAHRAWATT vous aide à dimensionner juste, sans sur-investir.
            </p>
          </div>
          <Link to="/tableau-de-bord" className="bouton bouton-eau">
            Voir le tableau de bord
          </Link>
        </div>
      </section>
    </div>
  );
}
