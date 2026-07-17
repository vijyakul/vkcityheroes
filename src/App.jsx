import React, { useEffect, useRef, useState } from "react";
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
    <div className="min-h-screen bg-[#f7f8fa] text-[#0e1826] font-sans">
      <Navbar lang={lang} setLang={setLang} L={L} scrolled={scrolled} setMobileOpen={setMobileOpen} />
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} lang={lang} setLang={setLang} L={L} />

      <Hero lang={lang} L={L} statsRef={statsRef} statsInView={statsInView} />

      {/* hazard strip — signature brand element */}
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
      <Footer lang={lang} L={L} />
    </div>
  );
}
