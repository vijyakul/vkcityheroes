import React from "react";
import useCountUp from "../hooks/useCountUp";

export default function Stat({ s, active }) {
  const v = useCountUp(s.value, s.decimal, active);
  return (
    <div className="rounded-xl bg-white/40 backdrop-blur border-l-2 border-[#f2811d] pl-4 py-3 pr-3">
      <div className="font-black text-3xl md:text-4xl text-[#0e1826]">
        {s.decimal ? v.toFixed(1) : v.toLocaleString("en-IN")}
        {s.suffix}
      </div>
      <div className="font-mono text-[11px] tracking-wider text-slate-500 mt-1">{s.label}</div>
    </div>
  );
}
