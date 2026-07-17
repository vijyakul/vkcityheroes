import React, { useState } from "react";
import { SERVICES } from "../data/constants";
import { SERVICE_ICONS } from "../data/iconMap";

export default function SkillsMarquee({ lang }) {
  const [reverse, setReverse] = useState(false);
  const doubled = [...SERVICES, ...SERVICES];

  return (
    <div className="md:hidden -mx-4 overflow-hidden relative">
      <button
        onClick={() => setReverse((r) => !r)}
        className="absolute right-3 -top-8 text-[10px] font-mono text-[#f2811d] flex items-center gap-1"
      >
        ⇄ swap
      </button>
      <div className="marquee-mask">
        <div className={`flex gap-3 w-max px-4 ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
          {doubled.map((s, i) => {
            const Icon = SERVICE_ICONS[s.icon];
            return (
              <div
                key={i}
                className="flex items-center gap-2 bg-white/50 backdrop-blur-md border border-white/60 rounded-full pl-2 pr-4 py-2 shadow-sm shrink-0"
              >
                <span className="w-8 h-8 rounded-full bg-[#f2811d]/10 flex items-center justify-center">
                  <Icon size={15} className="text-[#f2811d]" />
                </span>
                <span className="text-xs font-semibold text-[#0e1826] whitespace-nowrap">
                  {lang === "en" ? s.name : s.nameHi}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
