import React from "react";
import { useNavigate } from "react-router-dom";
import { SERVICES } from "../data/constants";
import { SERVICE_ICONS } from "../data/iconMap";
import useMarqueeDrag from "../hooks/useMarqueeDrag";

export default function SkillsMarquee({ lang }) {
  const navigate = useNavigate();
  const { trackRef, wasDragged } = useMarqueeDrag({ speed: 0.4, idleDelay: 2500 });
  const doubled = [...SERVICES, ...SERVICES];

  return (
    <div className="-mx-5 md:mx-0 overflow-hidden relative">
      <div
        ref={trackRef}
        className="flex gap-3 overflow-x-auto px-5 md:px-0 py-1 cursor-grab active:cursor-grabbing select-none [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: "none" }}
      >
        {doubled.map((s, i) => {
          const Icon = SERVICE_ICONS[s.icon];
          return (
            <button
              key={i}
              onClick={() => !wasDragged() && navigate(`/category/${s.id}`)}
              className="flex items-center gap-2 bg-white border border-slate-200 rounded-full pl-2 pr-4 py-2 shadow-sm shrink-0"
            >
              <span className="w-8 h-8 rounded-full bg-[#f2811d]/10 flex items-center justify-center">
                <Icon size={15} className="text-[#f2811d]" />
              </span>
              <span className="text-xs font-semibold text-[#0e1826] whitespace-nowrap">
                {lang === "en" ? s.name : s.nameHi}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}