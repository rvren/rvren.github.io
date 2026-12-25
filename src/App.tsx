import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Nav } from "./components/Nav";
import Apps from "./pages/Apps";
import Home from "./pages/Home";
import Sightglass from "./pages/Sightglass";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // A link such as /apps#kinetiq opens at that app, also on a first load.
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/sightglass" element={<Sightglass />} />
        {/* The product page shipped as /cadence and was shared at that URL, so
            the old path has to keep resolving after the rename. */}
        <Route path="/cadence" element={<Navigate to="/sightglass" replace />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}
