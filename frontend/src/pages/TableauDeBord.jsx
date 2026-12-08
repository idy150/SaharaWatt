import { Link } from "react-router-dom";
import exploitations from "../mocks/exploitations.json";
import simulations from "../mocks/simulations.json";
import besoins from "../mocks/besoins.json";
import "./pages.css";

const nf = (n, d = 1) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

function GraphiqueBesoins({ donnees }) {
  const max = Math.ceil(Math.max(...donnees.map((d) => d.m3j)) / 10) * 10;
  const H = 180;
  const graduations = [0, max / 2, max];
  return (
    <div className="graphique" role="img" aria-label="Besoin en eau moyen par mois, en mètres cubes par jour">
      <div className="graphique-axe">
        {graduations.map((g) => (
          <span key={g} style={{ bottom: `${(g / max) * H}px` }}>
            {g}
          </span>
        ))}
      </div>
      <div className="graphique-zone" style={{ height: H }}>
        {graduations.map((g) => (
          <div key={g} className="graphique-grille" style={{ bottom: `${(g / max) * H}px` }} />
        ))}
        {donnees.map((d, i) => (
          <div key={d.mois} className="graphique-colonne" tabIndex={0}>
            <div className="graphique-barre" style={{ height: `${(d.m3j / max) * H}px`, "--i": i }} />
            <span className="graphique-infobulle">
              {d.mois} : <strong>{d.m3j} m³/j</strong>
            </span>
            <span className="graphique-mois">{d.mois}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TableauDeBord() {
  const surface = exploitations.reduce((s, e) => s + e.superficieHa, 0);
  const parcelles = exploitations.reduce((s, e) => s + e.parcelles.length, 0);
  const derniere = simulations[0];

  const indicateurs = [
    { libelle: "Exploitations", valeur: exploitations.length, detail: `${parcelles} parcelles`, ton: "culture", icone: "🌾" },
    { libelle: "Surface totale", valeur: `${nf(surface)} ha`, detail: "déclarée", ton: "sable", icone: "📐" },
    { libelle: "Puissance PV conseillée", valeur: `${nf(derniere.ppv, 2)} kWc`, detail: "dernière simulation", ton: "soleil", icone: "☀️" },
    { libelle: "Eau pompée", valeur: `${derniere.volumeM3j} m³/j`, detail: `à ${derniere.hmtM} m de HMT`, ton: "eau", icone: "💧" },
  ];

  return (
    <div className="page conteneur">
      <div className="page-entete">
        <div>
          <span className="surtitre">Tableau de bord</span>
          <h1>Bonjour 👋</h1>
          <p>Voici l'état de vos exploitations et de vos dernières simulations.</p>
        </div>
        <Link to="/simulation" className="bouton bouton-principal">
          Nouvelle simulation
        </Link>
      </div>

      <div className="grille grille-4">
        {indicateurs.map((i) => (
          <div key={i.libelle} className={`carte indicateur indicateur-${i.ton}`}>
            <span className="indicateur-icone" aria-hidden="true">{i.icone}</span>
            <span className="indicateur-libelle">{i.libelle}</span>
            <strong className="indicateur-valeur chiffres">{i.valeur}</strong>
            <span className="indicateur-detail">{i.detail}</span>
          </div>
        ))}
      </div>

      <div className="grille tdb-grille">
        <section className="carte">
          <div className="carte-titre">
            <h2>Besoin en eau sur l'année</h2>
            <span className="badge badge-eau">Ferme Oasis de Rosso</span>
          </div>
          <GraphiqueBesoins donnees={besoins} />
          <p className="texte-doux petite-note">Moyenne en m³ par jour · pic en saison chaude (mai–juin).</p>
        </section>

        <section className="carte">
          <div className="carte-titre">
            <h2>Mes exploitations</h2>
            <Link to="/exploitation" className="bouton bouton-secondaire bouton-petit">Gérer</Link>
          </div>
          <ul className="liste-exploitations">
            {exploitations.map((e) => (
              <li key={e.id}>
                <div className="liste-pastille" aria-hidden="true">🌾</div>
                <div>
                  <strong>{e.nom}</strong>
                  <span className="texte-doux">
                    {e.localite}, {e.wilaya} · {nf(e.superficieHa)} ha · {e.parcelles.length} parcelles
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="carte">
        <div className="carte-titre">
          <h2>Dernières simulations</h2>
          <span className="badge badge-soleil">Estimations</span>
        </div>
        <div className="defile-x">
          <table className="tableau chiffres">
            <thead>
              <tr>
                <th>Date</th>
                <th>Exploitation</th>
                <th>Volume</th>
                <th>HMT</th>
                <th>Eh</th>
                <th>Ee</th>
                <th>Ppv</th>
              </tr>
            </thead>
            <tbody>
              {simulations.map((s) => (
                <tr key={s.id}>
                  <td>{new Date(s.date).toLocaleDateString("fr-FR")}</td>
                  <td>{s.exploitation}</td>
                  <td>{s.volumeM3j} m³/j</td>
                  <td>{s.hmtM} m</td>
                  <td>{nf(s.eh, 2)} kWh/j</td>
                  <td>{nf(s.ee, 2)} kWh/j</td>
                  <td><strong>{nf(s.ppv, 2)} kWc</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
