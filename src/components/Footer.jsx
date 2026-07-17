import React from "react";
import { FaInstagram, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import { FOOTER_COLUMNS } from "../data/constants";

const SOCIALS = [
  { Icon: FaInstagram, label: "Instagram", href: "#" },
  { Icon: FaXTwitter, label: "X / Twitter", href: "#" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
];

export default function Footer({ lang, L }) {
  return (
    <footer id="contact" className="pt-16 pb-8 px-5 md:px-10 bg-[#152539]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-white/5 backdrop-blur border border-[#f2811d]/25 flex items-center justify-center font-black text-[#f2811d] text-sm">
              VK
            </div>
            <div className="font-mono text-sm text-white">
              Vijaykul_<b className="text-[#f2811d]">CityHeros</b>
            </div>
          </div>
          <p className="text-slate-400 text-sm mt-4 leading-relaxed">{L.footerTag}</p>
          <div className="flex gap-2 mt-5">
            {SOCIALS.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-lg bg-white/5 backdrop-blur border border-[#f2811d]/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <Icon size={15} className="text-[#f2811d]" />
              </a>
            ))}
          </div>
        </div>

        {FOOTER_COLUMNS.map((col, i) => (
          <div key={i}>
            <h5 className="font-mono text-xs tracking-wider text-[#f2811d] uppercase mb-4">
              {lang === "en" ? col.h : col.hHi}
            </h5>
            {col.links.map(([en, hi], j) => (
              <a key={j} href="#" className="block text-sm text-slate-400 mb-3 hover:text-white transition-colors">
                {lang === "en" ? en : hi}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto border-t border-white/10 mt-12 pt-6 flex flex-wrap justify-between gap-3">
        <p className="text-xs font-mono text-slate-500">© 2026 Vijaykul_CityHeros. {L.rights}</p>
        <p className="text-xs text-slate-500">{L.tagline}</p>
      </div>
    </footer>
  );
}
