import React from "react";

export default function CTA({ L }) {
  return (
    <section id="join" className="py-14 px-5 md:px-10">
      <div className="max-w-5xl mx-auto rounded-3xl bg-[#0e1826]/60 backdrop-blur-2xl border border-white/10 text-center py-16 px-6">
        <h2 className="text-white font-black text-3xl md:text-4xl max-w-xl mx-auto">{L.ctaTitle}</h2>
        <p className="text-slate-400 mt-3 max-w-md mx-auto">{L.ctaSub}</p>
        <div className="flex justify-center gap-3 mt-8 flex-wrap">
          <a
            href="#"
            className="px-6 py-3 rounded-xl bg-gradient-to-br from-[#f9a24b] to-[#f2811d] text-[#1a1206] font-bold"
          >
            {L.joinHero}
          </a>
          <a
            href="#heroes"
            className="px-6 py-3 rounded-xl bg-white/5 backdrop-blur border border-[#f2811d]/30 text-white font-bold"
          >
            {L.findHero}
          </a>
        </div>
      </div>
    </section>
  );
}
