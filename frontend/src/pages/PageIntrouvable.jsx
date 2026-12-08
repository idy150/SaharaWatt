import { Link } from "react-router-dom";
import "./pages.css";

export default function PageIntrouvable() {
  return (
    <div className="page conteneur">
      <div className="carte confirmation">
        <div className="confirmation-icone introuvable" aria-hidden="true">🏜️</div>
        <h1>Rien à cultiver ici</h1>
        <p className="texte-doux">Cette page n'existe pas. Revenez à votre ferme.</p>
        <div className="formulaire-actions centre">
          <Link to="/" className="bouton bouton-principal">Retour à l'accueil</Link>
        </div>
      </div>
    </div>
  );
}
