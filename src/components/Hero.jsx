import React from "react";
import { Search, MapPin, Star, ShieldCheck } from "lucide-react";
import { SERVICES, STATS } from "../data/constants";
import { SERVICE_ICONS } from "../data/iconMap";
import SkillsMarquee from "./SkillsMarquee";
import Stat from "./Stat";

export default function Hero({ lang, L, statsRef, statsInView }) {
  return (
    <section id="home" className="pt-28 md:pt-36 pb-12 px-5 md:px-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_800px_400px_at_85%_10%,rgba(242,129,29,0.08),transparent_60%),radial-gradient(ellipse_600px_400px_at_5%_95%,rgba(63,174,73,0.08),transparent_60%)]" />
      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#f2811d] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3fae49] animate-pulse" />
            {L.heroEyebrow}
          </div>
          <h1 className="font-black text-4xl md:text-6xl leading-[1.05] text-[#0e1826]">
            {L.heroTitle[0]}
            <br />
            {L.heroTitle[1]}
            <br />
            <span className="text-[#f2811d]">{L.heroTitle[2]}</span>
          </h1>
          <p className="mt-5 text-slate-600 text-base md:text-lg max-w-md leading-relaxed">{L.heroLede}</p>

          <div className="flex gap-3 mt-7 flex-wrap">
            <a
              href="#heroes"
              className="px-6 py-3 rounded-xl bg-gradient-to-br from-[#f9a24b] to-[#f2811d] text-[#1a1206] font-bold shadow-[4px_4px_0_rgba(242,129,29,0.28)]"
            >
              {L.findHero}
            </a>
            <a
              href="#join"
              className="px-6 py-3 rounded-xl bg-white/40 backdrop-blur border border-slate-300 font-bold text-[#0e1826]"
            >
              {L.joinHero}
            </a>
          </div>

          {/* Glassy search card */}
          <div className="mt-8 p-3 rounded-2xl bg-white/50 backdrop-blur-xl shadow-lg flex flex-wrap gap-2 border border-white/60">
            <div className="flex-1 min-w-[140px] flex items-center gap-2 bg-white/60 backdrop-blur border border-white/70 rounded-xl px-3 py-3">
              <Search size={16} className="text-[#f2811d]" />
              <input placeholder={L.searchPh} className="bg-transparent outline-none text-sm w-full" />
            </div>
            <div className="flex-1 min-w-[100px] flex items-center gap-2 bg-white/60 backdrop-blur border border-white/70 rounded-xl px-3 py-3">
              <MapPin size={16} className="text-[#f2811d]" />
              <input placeholder={L.cityPh} className="bg-transparent outline-none text-sm w-full" />
            </div>
            <button className="px-6 rounded-xl bg-[#f2811d] text-white font-bold text-sm">{L.search}</button>
          </div>

          <div className="mt-6">
            <SkillsMarquee lang={lang} />
          </div>

          <div className="hidden md:flex gap-2 mt-5 flex-wrap">
            {SERVICES.slice(0, 4).map((s) => {
              const Icon = SERVICE_ICONS[s.icon];
              return (
                <span
                  key={s.id}
                  className="flex items-center gap-1.5 font-mono text-xs px-3 py-2 rounded-full border border-white/60 bg-white/50 backdrop-blur text-slate-600"
                >
                  <Icon size={13} className="text-[#f2811d]" /> {lang === "en" ? s.name : s.nameHi}
                </span>
              );
            })}
          </div>
        </div>

        {/* Hero ID card — glassy dark plate */}
        <div className="hidden md:flex justify-center relative">
          <div className="relative w-full max-w-sm">
            <div className="absolute -top-8 right-5 w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border-2 border-[#f2811d] flex items-center justify-center font-black text-[#f2811d] z-10 shadow-lg">
              VK
            </div>
            <div className="rounded-2xl bg-[#0e1826]/50 backdrop-blur-2xl border border-white/10 shadow-[8px_8px_0_rgba(242,129,29,0.16)] overflow-hidden">
              <div className="p-6 pb-4 flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#f9c569] to-[#f2811d] flex items-center justify-center font-black text-[#1a1206] relative">
                  RY
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#0e1826] border border-white/20 flex items-center justify-center">
                    <ShieldCheck size={11} className="text-[#3fae49]" />
                  </span>
                </div>
                <div>
                  <div className="text-white font-bold">Ramesh Yadav</div>
                  <div className="text-[#f2811d] font-mono text-xs">
                    {lang === "en" ? "Master Electrician" : "मास्टर इलेक्ट्रीशियन"}
                  </div>
                  <div className="text-slate-400 text-xs">Delhi NCR</div>
                </div>
              </div>
              <div className="px-6 flex items-center gap-3 text-sm">
                <span className="flex items-center gap-1 font-mono text-[#f9c569]">
                  <Star size={12} fill="currentColor" /> 4.9
                </span>
                <span className="text-slate-400 text-xs">380 {L.jobs}</span>
              </div>
              <div className="h-px bg-white/10 my-4 mx-6" />
              <div className="px-6 pb-6">
                <button className="w-full py-2.5 rounded-lg bg-[#f2811d] text-[#1a1206] font-bold text-sm">
                  {L.hireNow}
                </button>
              </div>
            </div>
            <div className="absolute top-3 -left-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg">
              <ShieldCheck size={16} className="text-[#3fae49]" />
              <div>
                <div className="text-white font-black text-sm">12.4K+</div>
                <div className="text-slate-300 text-[9px] font-mono">VERIFIED</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={statsRef} className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
        {STATS.map((s) => (
          <Stat key={s.label} s={s} active={statsInView} />
        ))}
      </div>
    </section>
  );
}
