import { useEffect, useState, memo, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SplashScreen from "./components/SplashScreen";
import ScrollToTop from "./components/ScrollToTop";
import { useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

// Lazy load non-critical pages
const GameDetails = lazy(() => import("./pages/GameDetails"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const PlayGame = lazy(() => import("./pages/PlayGame"));
const Favorites = lazy(() => import("./pages/Favorites"));
const Terms = lazy(() => import("./pages/Terms"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));
function Layout() {
  const location = useLocation();
  const isPlayPage = location.pathname.startsWith("/play/");

  return (
    <>
      <ScrollToTop />
      <Analytics />
      <SpeedInsights />
      {!isPlayPage && <Navbar />}
      <Suspense fallback={<div className="min-h-screen bg-[#030b18]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:slug" element={<GameDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/play/:slug" element={<PlayGame />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {!isPlayPage && <Footer />}
    </>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      <div className={showSplash ? "opacity-0 invisible h-0 overflow-hidden" : "opacity-100 visible"}>
        <BrowserRouter>
          <Layout />
        </BrowserRouter>
      </div>
      {showSplash && <SplashScreen />}
    </div>
  );
}

