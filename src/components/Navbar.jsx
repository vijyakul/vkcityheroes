import React from "react";
import { Menu } from "lucide-react";

const LOGO_URL =
  "https://res.cloudinary.com/yewu4cx4/image/upload/v1784271112/photo_2026-07-16_23-01-43_xlhgtw.jpg";

export default function Navbar({ lang, setLang, L, scrolled, setMobileOpen }) {
  const navHrefs = ["#home", "#categories", "#how", "#heroes", "#contact"];

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between gap-2 transition-all duration-300
        bg-[#0e1826]/60 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.25)] overflow-hidden
        ${scrolled ? "py-2.5 px-4" : "py-4 px-4"} md:px-10`}
    >
      {/* logo + brand — min-w-0 + truncate stops mobile overflow */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <img
          src={LOGO_URL}
          alt="Vijaykul CityHeros logo"
          className="w-9 h-9 md:w-10 md:h-10 shrink-0 rounded-xl object-cover border border-[#f2811d]/30 bg-white/5"
        />
        <div className="font-mono text-xs sm:text-sm text-white truncate">
          Vijaykul_<b className="text-[#f2811d]">CityHeros</b>
        </div>
      </div>

      <div className="hidden md:flex gap-8 shrink-0">
        {navHrefs.map((h, i) => (
          <a
            key={h}
            href={h}
            onClick={() => setMobileOpen(false)}
            className="text-sm font-semibold text-slate-300 hover:text-white transition-colors"
          >
            {L.nav[i]}
          </a>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-3 shrink-0">
        <div className="flex bg-white/5 backdrop-blur border border-white/10 rounded-full p-1">
          {["en", "hi"].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-3 py-1 rounded-full font-mono text-xs font-semibold transition-all ${
                lang === l ? "bg-[#f2811d] text-[#1a1206]" : "text-slate-400"
              }`}
            >
              {l === "en" ? "EN" : "हिं"}
            </button>
          ))}
        </div>
        <a
          href="#join"
          className="px-4 py-2 rounded-lg bg-white/5 backdrop-blur border border-[#f2811d]/30 text-white text-sm font-bold hover:bg-white/10 transition-colors"
        >
          {L.joinHero}
        </a>
        
        <a
          href="#heroes"
          className="px-4 py-2 rounded-lg bg-gradient-to-br from-[#f9a24b] to-[#f2811d] text-[#1a1206] text-sm font-bold shadow-[3px_3px_0_rgba(242,129,29,0.3)]"
        >
          {L.findHero}
        </a>
      </div>

      <button
        className="md:hidden text-[#f2811d] shrink-0"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={24} />
      </button>
    </nav>
  );
}