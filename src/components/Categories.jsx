import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SERVICES } from "../data/constants";
import { SERVICE_ICONS } from "../data/iconMap";

export default function Categories({ lang, L }) {
  const navigate = useNavigate();

  return (
    <section id="categories" className="py-16 px-5 md:px-10 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="font-mono text-xs tracking-[0.2em] text-[#f2811d] mb-3">{L.catEyebrow}</div>
        <h2 className="font-black text-3xl md:text-4xl max-w-lg text-[#0e1826]">{L.catTitle}</h2>
        <p className="text-slate-500 mt-3 max-w-md">{L.catSub}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {SERVICES.map((s) => {
            const Icon = SERVICE_ICONS[s.icon];
            return (
              <button
                key={s.id}
                onClick={() => navigate(`/category/${s.id}`)}
                className="text-left p-5 rounded-2xl bg-white/60 backdrop-blur-md border border-slate-100 hover:border-[#f2811d]/50 hover:-translate-y-1 transition-all shadow-sm hover:shadow-md relative group"
              >
                <ArrowUpRight
                  size={16}
                  className="absolute top-5 right-5 text-[#f2811d] opacity-0 group-hover:opacity-100 transition-opacity"
                />
                <div className="w-11 h-11 rounded-xl bg-[#f2811d]/10 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-[#f2811d]" />
                </div>
                <h3 className="font-bold text-sm md:text-base text-[#0e1826]">{lang === "en" ? s.name : s.nameHi}</h3>
                <div className="font-mono text-xs text-slate-400 mt-1">
                  {s.count.toLocaleString("en-IN")}+ {L.heroesLabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}