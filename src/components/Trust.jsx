import React from "react";
import { TRUST_POINTS, TRUST_BADGES } from "../data/constants";
import { TRUST_ICONS } from "../data/iconMap";

export default function Trust({ lang, L }) {
  return (
    <section className="py-16 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="font-mono text-xs tracking-[0.2em] text-[#f2811d] mb-3">{L.trustEyebrow}</div>
        <h2 className="font-black text-3xl md:text-4xl max-w-xl text-[#0e1826]">{L.trustTitle}</h2>

        <div className="grid md:grid-cols-2 gap-10 mt-10 items-start">
          <div className="flex flex-col gap-6">
            {TRUST_POINTS.map((point, i) => {
              const Icon = TRUST_ICONS[point.icon];
              const [title, desc] = lang === "en" ? point.en : point.hi;
              return (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#3fae49]/10 border border-[#3fae49]/25 flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-[#3fae49]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0e1826]">{title}</h4>
                    <p className="text-slate-500 text-sm mt-1 max-w-sm">{desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Glassy verified badge panel */}
          <div className="rounded-2xl bg-[#0e1826]/55 backdrop-blur-2xl border border-white/10 p-8 text-center shadow-xl">
            <div className="w-28 h-28 rounded-full mx-auto mb-5 flex items-center justify-center bg-[conic-gradient(from_0deg,#f2811d,#f9c569,#7a5b22,#f2811d)] animate-[spin_10s_linear_infinite]">
              <div className="w-[85%] h-[85%] rounded-full bg-[#0e1826]/80 backdrop-blur flex items-center justify-center">
                <TRUST_ICONS.shield size={36} className="text-[#f9c569]" />
              </div>
            </div>
            <h3 className="text-white font-bold text-xl">{L.verifiedBadge}</h3>
            <p className="text-slate-400 text-sm mt-1">{L.verifiedSub}</p>
            <div className="grid grid-cols-2 gap-2.5 mt-6">
              {TRUST_BADGES.map((b, i) => {
                const Icon = TRUST_ICONS[b.icon];
                return (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 backdrop-blur border border-white/10 text-white text-xs"
                  >
                    <Icon size={14} className="text-[#f2811d]" /> {lang === "en" ? b.en : b.hi}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
