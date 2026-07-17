import React from "react";
import { STEPS_CUSTOMER, STEPS_WORKER } from "../data/constants";

export default function HowItWorks({ lang, L, tab, setTab }) {
  const steps = tab === "customers" ? STEPS_CUSTOMER : STEPS_WORKER;

  return (
    <section id="how" className="py-16 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="font-mono text-xs tracking-[0.2em] text-[#f2811d] mb-3">{L.hiwEyebrow}</div>
        <h2 className="font-black text-3xl md:text-4xl text-[#0e1826]">{L.hiwTitle}</h2>

        <div className="flex gap-1 bg-white/60 backdrop-blur-md border border-slate-200 rounded-full p-1 w-fit mt-6 shadow-sm">
          {["customers", "workers"].map((tKey) => (
            <button
              key={tKey}
              onClick={() => setTab(tKey)}
              className={`px-5 py-2 rounded-full font-mono text-xs font-semibold transition-all ${
                tab === tKey ? "bg-[#f2811d] text-white" : "text-slate-500"
              }`}
            >
              {tKey === "customers" ? L.forCustomers : L.forHeroes}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {steps.map((step, i) => (
            <div key={i}>
              <div className="w-12 h-12 rounded-full border-2 border-[#f2811d] text-[#f2811d] flex items-center justify-center font-black mb-5 bg-white/70 backdrop-blur">
                0{i + 1}
              </div>
              <h4 className="font-bold text-lg mb-2 text-[#0e1826]">{step[lang][0]}</h4>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">{step[lang][1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
