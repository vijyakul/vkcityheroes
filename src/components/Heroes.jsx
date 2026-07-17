import React from "react";
import { Star, ShieldCheck } from "lucide-react";
import { HEROES } from "../data/constants";

export default function Heroes({ lang, L }) {
  return (
    <section id="heroes" className="py-16 px-5 md:px-10 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="font-mono text-xs tracking-[0.2em] text-[#f2811d] mb-3">{L.meetHeroes}</div>
        <h2 className="font-black text-3xl md:text-4xl text-[#0e1826]">{L.meetHeroesTitle}</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 mt-10">
          {HEROES.map((h) => (
            <div
              key={h.id}
              className="rounded-2xl bg-[#0e1826]/60 backdrop-blur-xl border border-white/10 overflow-hidden shadow-[7px_7px_0_rgba(242,129,29,0.14)]"
            >
              <div className="p-5 pb-3 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#f9c569] to-[#f2811d] flex items-center justify-center font-black text-[#1a1206] text-sm relative">
                  {h.initials}
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#0e1826] flex items-center justify-center">
                    <ShieldCheck size={10} className="text-[#3fae49]" />
                  </span>
                </div>
                <div>
                  <div className="text-white font-bold text-sm">{h.name}</div>
                  <div className="text-[#f2811d] font-mono text-[10px]">{lang === "en" ? h.role : h.roleHi}</div>
                  <div className="text-slate-400 text-xs">{h.city}</div>
                </div>
              </div>
              <div className="px-5 flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1 font-mono text-[#f9c569]">
                  <Star size={11} fill="currentColor" /> {h.rating}
                </span>
                <span className="text-slate-400">
                  {h.jobs} {L.jobs}
                </span>
              </div>
              <div className="h-px bg-white/10 my-4 mx-5" />
              <div className="px-5 pb-5 flex gap-2">
                <button className="flex-1 py-2 rounded-lg bg-white/5 backdrop-blur border border-[#f2811d]/30 text-white text-xs font-bold">
                  {L.profile}
                </button>
                <button className="flex-1 py-2 rounded-lg bg-[#f2811d] text-[#1a1206] text-xs font-bold">
                  {L.hireNow}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
