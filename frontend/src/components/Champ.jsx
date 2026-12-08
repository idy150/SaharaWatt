import { Children, cloneElement } from "react";

/* Champ de formulaire : libellé + saisie + aide + message d'erreur */
export default function Champ({ id, label, erreur, aide, unite, children }) {
  const saisie = cloneElement(Children.only(children), {
    id,
    "aria-invalid": erreur ? "true" : undefined,
    "aria-describedby": erreur ? `${id}-erreur` : aide ? `${id}-aide` : undefined,
  });
  return (
    <div className="champ">
      <label htmlFor={id}>{label}</label>
      {unite ? (
        <div className="unite">
          {saisie}
          <span>{unite}</span>
        </div>
      ) : (
        saisie
      )}
      {aide && !erreur && <span id={`${id}-aide`} className="aide">{aide}</span>}
      {erreur && <span id={`${id}-erreur`} className="erreur">{erreur}</span>}
    </div>
  );
}
