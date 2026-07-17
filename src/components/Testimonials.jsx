import React from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/constants";

export default function Testimonials({ L }) {
  return (
    <section className="py-16 px-5 md:px-10 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="font-mono text-xs tracking-[0.2em] text-[#f2811d] mb-3">{L.testiEyebrow}</div>
        <h2 className="font-black text-3xl md:text-4xl text-[#0e1826]">{L.testiTitle}</h2>

        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="p-6 rounded-2xl bg-white/60 backdrop-blur-md border border-slate-100">
              <Quote size={22} className="text-[#f2811d] mb-4" />
              <p className="text-sm leading-relaxed text-[#0e1826]">{t.quote}</p>
              <div className="flex items-center gap-3 mt-5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f9a24b] to-[#f2811d]" />
                <div>
                  <div className="font-bold text-sm text-[#0e1826]">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
