import { useMemo, useState } from "react";
import produits from "../mocks/catalogue.json";
import "./pages.css";

const CATEGORIES = ["Toutes", "Pompe", "Panneau", "Réservoir", "Filtre", "Contrôleur"];
const ICONES = { Pompe: "⚙️", Panneau: "☀️", Réservoir: "🛢️", Filtre: "🧪", Contrôleur: "🎛️" };
const TONS = { Pompe: "eau", Panneau: "soleil", Réservoir: "eau", Filtre: "culture", Contrôleur: "soleil" };

const PRIX_MAX = Math.max(...produits.map((p) => p.prixMru));
const prix = (n) => `${n.toLocaleString("fr-FR")} MRU`;

export default function Catalogue() {
  const [categorie, setCategorie] = useState("Toutes");
  const [puissanceMin, setPuissanceMin] = useState("0");
  const [prixMax, setPrixMax] = useState(PRIX_MAX);
  const [recherche, setRecherche] = useState("");

  const liste = useMemo(
    () =>
      produits.filter(
        (p) =>
          (categorie === "Toutes" || p.categorie === categorie) &&
          p.puissanceW >= Number(puissanceMin) &&
          p.prixMru <= prixMax &&
          `${p.nom} ${p.fabricant}`.toLowerCase().includes(recherche.trim().toLowerCase()),
      ),
    [categorie, puissanceMin, prixMax, recherche],
  );

  const reinitialiser = () => {
    setCategorie("Toutes");
    setPuissanceMin("0");
    setPrixMax(PRIX_MAX);
    setRecherche("");
  };

  return (
    <div className="page conteneur">
      <div className="page-entete">
        <div>
          <span className="surtitre">📦 Catalogue</span>
          <h1>Le matériel de votre installation</h1>
          <p>Pompes, panneaux, réservoirs et filtres proposés par les fournisseurs partenaires.</p>
        </div>
      </div>

      <div className="carte filtres">
        <div className="filtres-categories" role="group" aria-label="Catégorie">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`puce ${categorie === c ? "puce-active" : ""}`}
              onClick={() => setCategorie(c)}
              aria-pressed={categorie === c}
            >
              {ICONES[c] ? `${ICONES[c]} ` : ""}{c}
            </button>
          ))}
        </div>
        <div className="filtres-ligne">
          <div className="champ">
            <label htmlFor="recherche">Rechercher</label>
            <input id="recherche" className="saisie" value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Nom, fabricant…" />
          </div>
          <div className="champ">
            <label htmlFor="puissance">Puissance minimale</label>
            <select id="puissance" className="saisie" value={puissanceMin} onChange={(e) => setPuissanceMin(e.target.value)}>
              <option value="0">Toutes</option>
              <option value="300">≥ 300 W</option>
              <option value="500">≥ 500 W</option>
              <option value="1000">≥ 1 000 W</option>
            </select>
          </div>
          <div className="champ">
            <label htmlFor="prix">Prix indicatif maximum : <span className="chiffres">{prix(prixMax)}</span></label>
            <input id="prix" type="range" min="2000" max={PRIX_MAX} step="1000" value={prixMax} onChange={(e) => setPrixMax(Number(e.target.value))} className="curseur" />
          </div>
          <button className="bouton bouton-fantome" onClick={reinitialiser}>Réinitialiser</button>
        </div>
      </div>

      <p className="alerte petite-alerte">
        <span aria-hidden="true">ℹ️</span>
        <span>Prix <strong>déclaratifs</strong>, indiqués par les fournisseurs. Le prix final est fixé par le devis de l'installateur.</span>
      </p>

      {liste.length === 0 ? (
        <div className="carte vide">Aucun produit ne correspond à ces filtres.</div>
      ) : (
        <div className="grille grille-3">
          {liste.map((p) => (
            <article key={p.id} className="carte produit">
              <div className={`produit-visuel visuel-${TONS[p.categorie]}`} aria-hidden="true">
                {ICONES[p.categorie]}
              </div>
              <span className={`badge badge-${TONS[p.categorie]}`}>{p.categorie}</span>
              <h3>{p.nom}</h3>
              <p className="texte-doux produit-detail">{p.detail}</p>
              <div className="produit-pied">
                <div>
                  <span className="texte-doux petit">{p.fabricant}</span>
                  <strong className="chiffres">{prix(p.prixMru)}</strong>
                </div>
                {p.puissanceW > 0 && <span className="badge chiffres">{p.puissanceW.toLocaleString("fr-FR")} W</span>}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
