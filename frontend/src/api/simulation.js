/*
 * Appel du service de simulation.
 *
 * Phase 1 (prototype) : tant que la façade REST /api/v1/simulations
 * n'est pas prête (tâche T10), on calcule localement avec les MÊMES
 * formules que le service SOAP calculerPompage, pour que l'écran soit
 * utilisable. Passer UTILISER_API à true dès que le backend répond
 * (proxy Vite, guide G13). Les résultats officiels viendront du serveur.
 */
const UTILISER_API = false;

const RHO = 1000; // kg/m³
const G = 9.81; // m/s²

export function calculerLocalement({ volume, hmt, rendement, hsp, pr }) {
  const eh = (RHO * G * volume * hmt) / 3_600_000; // kWh/jour
  const ee = eh / rendement; // kWh/jour
  const ppv = ee / (hsp * pr); // kWc
  return {
    eh,
    ee,
    ppv,
    versionModele: "prototype-local",
    avertissement:
      "Estimation pédagogique : elle ne remplace pas l'étude d'un professionnel du pompage solaire.",
  };
}

export async function lancerSimulation(parametres) {
  if (!UTILISER_API) {
    await new Promise((r) => setTimeout(r, 700)); // simule le réseau
    return calculerLocalement(parametres);
  }
  const reponse = await fetch("/api/v1/simulations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parametres),
  });
  if (!reponse.ok) throw new Error(`Erreur serveur (${reponse.status})`);
  return reponse.json();
}
