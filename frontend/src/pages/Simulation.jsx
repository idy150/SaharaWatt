import { useState } from "react";
import { Link } from "react-router-dom";
import Champ from "../components/Champ";
import { lancerSimulation } from "../api/simulation";
import "./pages.css";

const DEFAUTS = { volume: "20", hmt: "35", rendement: "0.55", hsp: "5", pr: "0.75" };

const PARAMETRES = [
  { cle: "volume", label: "Volume d'eau journalier", unite: "m³/j", aide: "Besoin total de vos parcelles par jour.", pas: "1" },
  { cle: "hmt", label: "Hauteur manométrique totale (HMT)", unite: "m", aide: "Profondeur du niveau d'eau + hauteur du réservoir + pertes.", pas: "1" },
  { cle: "rendement", label: "Rendement de la pompe (η)", unite: "0–1", aide: "Typiquement 0,45 à 0,65.", pas: "0.01" },
  { cle: "hsp", label: "Heures de soleil équivalentes (HSP)", unite: "h/j", aide: "5 à 6 h en Mauritanie selon la saison.", pas: "0.1" },
  { cle: "pr", label: "Ratio de performance (PR)", unite: "0–1", aide: "Pertes chaleur, poussière, câbles : 0,7 à 0,8.", pas: "0.01" },
];

const nf = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

function valider(v) {
  const e = {};
  for (const { cle } of PARAMETRES) {
    const n = Number(v[cle]);
    if (v[cle] === "" || Number.isNaN(n)) e[cle] = "Champ obligatoire.";
    else if (n <= 0) e[cle] = "La valeur doit être positive.";
    else if ((cle === "rendement" || cle === "pr") && n > 1) e[cle] = "Entre 0 et 1.";
  }
  return e;
}

export default function Simulation() {
  const [valeurs, setValeurs] = useState(DEFAUTS);
  const [erreurs, setErreurs] = useState({});
  const [etat, setEtat] = useState("repos"); // repos | calcul | resultat | erreur
  const [resultat, setResultat] = useState(null);
  const [messageErreur, setMessageErreur] = useState("");

  const maj = (cle) => (ev) => setValeurs({ ...valeurs, [cle]: ev.target.value });

  const soumettre = async (ev) => {
    ev.preventDefault();
    const e = valider(valeurs);
    setErreurs(e);
    if (Object.keys(e).length) return;
    setEtat("calcul");
    try {
      const params = Object.fromEntries(Object.entries(valeurs).map(([k, v]) => [k, Number(v)]));
      setResultat({ ...(await lancerSimulation(params)), params });
      setEtat("resultat");
    } catch (err) {
      setMessageErreur(err.message);
      setEtat("erreur");
    }
  };

  const nbPanneaux = resultat ? Math.ceil((resultat.ppv * 1000) / 410) : 0;

  return (
    <div className="page conteneur">
      <div className="page-entete">
        <div>
          <span className="surtitre">🧮 Simulation</span>
          <h1>Combien de soleil pour votre eau ?</h1>
          <p>Entrez vos besoins : SAHRAWATT calcule l'énergie hydraulique, l'énergie électrique et la puissance solaire à installer.</p>
        </div>
      </div>

      <div className="grille simulation-grille">
        <form className="carte formulaire" onSubmit={soumettre} noValidate>
          <h2>Paramètres</h2>
          {PARAMETRES.map((p) => (
            <Champ key={p.cle} id={p.cle} label={p.label} aide={p.aide} unite={p.unite} erreur={erreurs[p.cle]}>
              <input className="saisie chiffres" type="number" step={p.pas} min="0" value={valeurs[p.cle]} onChange={maj(p.cle)} />
            </Champ>
          ))}
          <div className="formulaire-actions">
            <button className="bouton bouton-principal" type="submit" disabled={etat === "calcul"}>
              {etat === "calcul" ? "Calcul en cours…" : "Lancer la simulation"}
            </button>
            <button className="bouton bouton-fantome" type="button" onClick={() => { setValeurs(DEFAUTS); setErreurs({}); }}>
              Cas de référence
            </button>
          </div>
        </form>

        <section className="carte resultats" aria-live="polite">
          {etat === "repos" && (
            <div className="resultats-vide">
              <div className="chaine" aria-hidden="true">
                <span>☀️</span><i /><span>🔆</span><i /><span>⚙️</span><i /><span>💧</span><i /><span>🌱</span>
              </div>
              <h2>Vos résultats s'afficheront ici</h2>
              <p className="texte-doux">Le cas de référence (20 m³/j à 35 m) est déjà rempli : lancez la simulation pour voir.</p>
            </div>
          )}

          {etat === "calcul" && (
            <div className="resultats-vide">
              <div className="chargeur" aria-hidden="true" />
              <p className="texte-doux">Le moteur de simulation calcule…</p>
            </div>
          )}

          {etat === "erreur" && (
            <div className="alerte">
              <span aria-hidden="true">⚠️</span>
              <span>Le calcul a échoué : {messageErreur}. Réessayez dans un instant.</span>
            </div>
          )}

          {etat === "resultat" && resultat && (
            <>
              <h2>Résultats</h2>
              <div className="grille resultats-cartes">
                <div className="resultat resultat-eau">
                  <span className="resultat-libelle">💧 Énergie hydraulique <abbr title="Énergie hydraulique">Eh</abbr></span>
                  <strong className="chiffres">{nf(resultat.eh)}</strong>
                  <span className="resultat-unite">kWh / jour</span>
                </div>
                <div className="resultat resultat-culture">
                  <span className="resultat-libelle">⚡ Énergie électrique <abbr title="Énergie électrique">Ee</abbr></span>
                  <strong className="chiffres">{nf(resultat.ee)}</strong>
                  <span className="resultat-unite">kWh / jour</span>
                </div>
                <div className="resultat resultat-soleil resultat-principal">
                  <span className="resultat-libelle">☀️ Puissance PV <abbr title="Puissance photovoltaïque">Ppv</abbr></span>
                  <strong className="chiffres">{nf(resultat.ppv)}</strong>
                  <span className="resultat-unite">kWc à installer</span>
                </div>
              </div>

              <div className="equivalence">
                <div className="equivalence-panneaux" aria-hidden="true">
                  {Array.from({ length: Math.min(nbPanneaux, 24) }, (_, i) => (
                    <span key={i} style={{ animationDelay: `${i * 60}ms` }} />
                  ))}
                </div>
                <p>
                  Soit environ <strong>{nbPanneaux} panneau{nbPanneaux > 1 ? "x" : ""} de 410 Wc</strong> pour
                  pomper <strong>{resultat.params.volume} m³</strong> par jour à <strong>{resultat.params.hmt} m</strong>.
                </p>
              </div>

              <details className="hypotheses">
                <summary>Hypothèses et formules</summary>
                <ul>
                  <li><code>Eh = ρ·g·V·H / 3 600 000</code> avec ρ = 1 000 kg/m³, g = 9,81 m/s²</li>
                  <li><code>Ee = Eh / η</code> (η = {resultat.params.rendement})</li>
                  <li><code>Ppv = Ee / (HSP × PR)</code> (HSP = {resultat.params.hsp} h, PR = {resultat.params.pr})</li>
                  <li>Modèle : {resultat.versionModele}</li>
                </ul>
              </details>

              <div className="alerte">
                <span aria-hidden="true">⚠️</span>
                <span><strong>Estimation.</strong> {resultat.avertissement}</span>
              </div>

              <div className="formulaire-actions">
                <Link to="/devis" state={{ simulation: resultat }} className="bouton bouton-eau">
                  Demander un devis pour cette installation
                </Link>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
