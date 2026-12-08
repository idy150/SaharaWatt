import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import SplashScreen from "./components/SplashScreen";
import Accueil from "./pages/Accueil";
import TableauDeBord from "./pages/TableauDeBord";
import Exploitation from "./pages/Exploitation";
import Catalogue from "./pages/Catalogue";
import Simulation from "./pages/Simulation";
import Devis from "./pages/Devis";
import Ferme from "./pages/Ferme";
import PageIntrouvable from "./pages/PageIntrouvable";

const CLE_INTRO = "sahrawatt-intro-vue";

function introDejaVue() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return true;
  return sessionStorage.getItem(CLE_INTRO) === "1";
}

export default function App() {
  const [intro, setIntro] = useState(() => !introDejaVue());

  const finIntro = () => {
    sessionStorage.setItem(CLE_INTRO, "1");
    setIntro(false);
  };

  return (
    <BrowserRouter>
      {intro && <SplashScreen onTermine={finIntro} />}
      <Routes>
        <Route element={<Layout onRevoirIntro={() => setIntro(true)} />}>
          <Route path="/" element={<Accueil />} />
          <Route path="/tableau-de-bord" element={<TableauDeBord />} />
          <Route path="/exploitation" element={<Exploitation />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/devis" element={<Devis />} />
          <Route path="/ferme" element={<Ferme />} />
          <Route path="*" element={<PageIntrouvable />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
