import { useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ThemeToggle } from "./components/ThemeToggle";
import AppPage from "./pages/AppPage";
import Apps from "./pages/Apps";
import Home from "./pages/Home";
import Sightglass from "./pages/Sightglass";

/** A new page starts at its top, or at the part its address names (/#experience). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

/** The product page is standalone: no name, no links back, just the theme toggle. */
function ProductPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="container flex items-center justify-end py-6">
          <ThemeToggle />
        </div>
      </header>
      <Sightglass />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/apps/:slug" element={<AppPage />} />
        <Route path="/sightglass" element={<ProductPage />} />
        {/* The product page shipped as /cadence and was shared at that URL, so
            the old path has to keep resolving after the rename. */}
        <Route path="/cadence" element={<Navigate to="/sightglass" replace />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
