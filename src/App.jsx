import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { STRINGS } from "./data/constants";
import Navbar from "./components/Navbar";
import MobileDrawer from "./components/MobileDrawer";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import HowItWorks from "./components/HowItWorks";
import Heroes from "./components/Heroes";
import Trust from "./components/Trust";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import CategoryPage from "./pages/CategoryPage";

function HomePage({ lang, L, statsRef, statsInView, tab, setTab }) {
  return (
    <>
      <Hero lang={lang} L={L} statsRef={statsRef} statsInView={statsInView} />
      <div
        className="h-2 w-full"
        style={{ background: "repeating-linear-gradient(135deg, #f2811d 0 16px, #0e1826 16px 32px)" }}
      />
      <Categories lang={lang} L={L} />
      <HowItWorks lang={lang} L={L} tab={tab} setTab={setTab} />
      <Heroes lang={lang} L={L} />
      <Trust lang={lang} L={L} />
      <Testimonials L={L} />
      <CTA L={L} />
    </>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tab, setTab] = useState("customers");
  const [statsInView, setStatsInView] = useState(false);
  const statsRef = useRef(null);
  const L = STRINGS[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setStatsInView(true), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f7f8fa] text-[#0e1826] font-sans">
        <Navbar lang={lang} setLang={setLang} L={L} scrolled={scrolled} setMobileOpen={setMobileOpen} />
        <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} lang={lang} setLang={setLang} L={L} />

        <Routes>
          <Route
            path="/"
            element={<HomePage lang={lang} L={L} statsRef={statsRef} statsInView={statsInView} tab={tab} setTab={setTab} />}
          />
          <Route path="/category/:id" element={<CategoryPage lang={lang} />} />
        </Routes>

        <Footer lang={lang} L={L} />
      </div>
    </BrowserRouter>
  );
}