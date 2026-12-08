import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Champ from "../components/Champ";
import installateurs from "../mocks/installateurs.json";
import exploitations from "../mocks/exploitations.json";
import "./pages.css";

const nf = (n) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const VIDE = { nom: "", telephone: "", exploitation: "", installateurs: [], delai: "", message: "" };

function valider(d) {
  const e = {};
  if (!d.nom.trim()) e.nom = "Indiquez votre nom.";
  if (!/^(\+222)?\s?[234]\d{7}$/.test(d.telephone.replace(/\s/g, "")))
    e.telephone = "Numéro mauritanien à 8 chiffres (ex. 22 12 34 56).";
  if (!d.exploitation) e.exploitation = "Choisissez l'exploitation concernée.";
  if (d.installateurs.length === 0) e.installateurs = "Choisissez au moins un installateur.";
  if (!d.delai) e.delai = "Indiquez un délai souhaité.";
  return e;
}

export default function Devis() {
  const { state } = useLocation();
  const simulation = state?.simulation;
  const [donnees, setDonnees] = useState({ ...VIDE, exploitation: exploitations[0].nom });
  const [erreurs, setErreurs] = useState({});
  const [envoye, setEnvoye] = useState(false);

  const maj = (champ) => (ev) => setDonnees({ ...donnees, [champ]: ev.target.value });
  const basculer = (id) =>
    setDonnees({
      ...donnees,
      installateurs: donnees.installateurs.includes(id)
        ? donnees.installateurs.filter((x) => x !== id)
        : [...donnees.installateurs, id],
    });

  const envoyer = (ev) => {
    ev.preventDefault();
    const e = valider(donnees);
    setErreurs(e);
    if (Object.keys(e).length === 0) setEnvoye(true);
  };

  if (envoye) {
    return (
      <div className="page conteneur">
        <div className="carte confirmation">
          <div className="confirmation-icone" aria-hidden="true">✓</div>
          <h1>Demande envoyée</h1>
          <p className="texte-doux">
            {donnees.installateurs.length} installateur{donnees.installateurs.length > 1 ? "s ont" : " a"} reçu votre projet
            pour « {donnees.exploitation} ». Vous serez contacté au {donnees.telephone}.
          </p>
          <div className="formulaire-actions centre">
            <Link to="/tableau-de-bord" className="bouton bouton-principal">Retour au tableau de bord</Link>
            <button className="bouton bouton-secondaire" onClick={() => { setDonnees(VIDE); setEnvoye(false); }}>
              Nouvelle demande
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page conteneur">
      <div className="page-entete">
        <div>
          <span className="surtitre">📝 Demande de devis</span>
          <h1>Recevez des devis d'installateurs</h1>
          <p>Envoyez votre projet aux installateurs de votre région. La demande est gratuite et sans engagement.</p>
        </div>
      </div>

      <div className="grille devis-grille">
        <form className="carte formulaire" onSubmit={envoyer} noValidate>
          <h2>Vos coordonnées</h2>
          <div className="ligne-2">
            <Champ id="nom" label="Nom complet" erreur={erreurs.nom}>
              <input className="saisie" value={donnees.nom} onChange={maj("nom")} autoComplete="name" />
            </Champ>
            <Champ id="telephone" label="Téléphone" erreur={erreurs.telephone}>
              <input className="saisie" value={donnees.telephone} onChange={maj("telephone")} inputMode="tel" placeholder="22 12 34 56" autoComplete="tel" />
            </Champ>
          </div>

          <div className="ligne-2">
            <Champ id="exploitation" label="Exploitation" erreur={erreurs.exploitation}>
              <select className="saisie" value={donnees.exploitation} onChange={maj("exploitation")}>
                <option value="">Choisir…</option>
                {exploitations.map((e) => <option key={e.id}>{e.nom}</option>)}
              </select>
            </Champ>
            <Champ id="delai" label="Délai souhaité" erreur={erreurs.delai}>
              <select className="saisie" value={donnees.delai} onChange={maj("delai")}>
                <option value="">Choisir…</option>
                <option>Moins d'un mois</option>
                <option>1 à 3 mois</option>
                <option>Avant la prochaine saison</option>
              </select>
            </Champ>
          </div>

          <fieldset className="champ installateurs" aria-describedby={erreurs.installateurs ? "inst-erreur" : undefined}>
            <legend>Installateurs</legend>
            {installateurs.map((i) => (
              <label key={i.id} className={`choix ${donnees.installateurs.includes(i.id) ? "choix-actif" : ""}`}>
                <input type="checkbox" checked={donnees.installateurs.includes(i.id)} onChange={() => basculer(i.id)} />
                <span>
                  <strong>{i.nom}</strong>
                  <span className="texte-doux">{i.ville} · ★ {i.note.toLocaleString("fr-FR")}</span>
                </span>
              </label>
            ))}
            {erreurs.installateurs && <span id="inst-erreur" className="erreur">{erreurs.installateurs}</span>}
          </fieldset>

          <Champ id="message" label="Message (facultatif)">
            <textarea className="saisie" rows="4" value={donnees.message} onChange={maj("message")} placeholder="Accès au terrain, source d'eau, contraintes…" />
          </Champ>

          <div className="formulaire-actions">
            <button className="bouton bouton-principal" type="submit">Envoyer la demande</button>
          </div>
        </form>

        <aside className="carte recap">
          <h2>Votre projet</h2>
          {simulation ? (
            <dl className="recap-liste chiffres">
              <div><dt>Volume</dt><dd>{simulation.params.volume} m³/j</dd></div>
              <div><dt>HMT</dt><dd>{simulation.params.hmt} m</dd></div>
              <div><dt>Énergie électrique</dt><dd>{nf(simulation.ee)} kWh/j</dd></div>
              <div><dt>Puissance PV</dt><dd><strong>{nf(simulation.ppv)} kWc</strong></dd></div>
            </dl>
          ) : (
            <p className="texte-doux">
              Aucune simulation jointe. <Link to="/simulation">Faites une simulation</Link> pour que les installateurs
              aient vos besoins exacts.
            </p>
          )}
          <div className="alerte petite-alerte">
            <span aria-hidden="true">🔒</span>
            <span>Vos coordonnées ne sont transmises qu'aux installateurs choisis.</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
