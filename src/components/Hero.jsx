import React, { useEffect, useState } from "react";
import { Search, MapPin, Star, ShieldCheck } from "lucide-react";
import { STATS } from "../data/constants";
import SkillsMarquee from "./SkillsMarquee";
import Stat from "./Stat";

const HERO_BG_IMAGES = [
  "https://res.cloudinary.com/yewu4cx4/image/upload/v1784270420/WhatsApp_Image_2026-07-16_at_11.27.23_PM_2_cqz67t.jpg",
  "https://res.cloudinary.com/yewu4cx4/image/upload/v1784270418/WhatsApp_Image_2026-07-16_at_11.27.24_PM_ghdmgo.jpg",
  "https://res.cloudinary.com/yewu4cx4/image/upload/v1784270418/WhatsApp_Image_2026-07-16_at_11.27.25_PM_beilms.jpg",
  "https://res.cloudinary.com/yewu4cx4/image/upload/v1784270417/WhatsApp_Image_2026-07-16_at_11.27.23_PM_vmzrqk.jpg",
  "https://res.cloudinary.com/yewu4cx4/image/upload/v1784270417/WhatsApp_Image_2026-07-16_at_11.27.24_PM_1_njdf92.jpg",
  "https://res.cloudinary.com/yewu4cx4/image/upload/v1784270417/WhatsApp_Image_2026-07-16_at_11.27.24_PM_2_wzinn7.jpg",
  "https://res.cloudinary.com/yewu4cx4/image/upload/v1784270417/WhatsApp_Image_2026-07-16_at_11.27.23_PM_1_ea4jpn.jpg",
];

function useSlideshow(delay = 4000) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % HERO_BG_IMAGES.length), delay);
    return () => clearInterval(t);
  }, [delay]);
  return index;
}

export default function Hero({ lang, L, statsRef, statsInView }) {
  const index = useSlideshow();

  return (
    <section id="home" className="relative">
      {/* ===== Photo hero — same treatment mobile & desktop ===== */}
      <div className="relative overflow-hidden h-[460px] md:h-[560px]">
        {HERO_BG_IMAGES.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className="absolute inset-0 w-full h-full object-cover transition-opacity ease-in-out"
            style={{ opacity: i === index ? 1 : 0, transitionDuration: "1500ms" }}
          />
        ))}

        {/* scrim: bottom-heavy on mobile, left-heavy on desktop so overlaid text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/45 to-black/80 md:bg-gradient-to-r md:from-black/75 md:via-black/45 md:to-black/10" />

        <div className="relative h-full max-w-6xl mx-auto px-5 md:px-10 flex flex-col justify-end md:justify-center pb-8 md:pb-0">
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#f9a24b] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3fae49] animate-pulse" />
            {L.heroEyebrow}
          </div>
          <h1 className="font-black text-3xl md:text-6xl leading-[1.15] md:leading-[1.05] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] max-w-xl">
            {L.heroTitle[0]} {L.heroTitle[1]}{" "}
            <span className="text-[#f9a24b]">{L.heroTitle[2]}</span>
          </h1>
          <p className="mt-3 md:mt-5 text-white/85 text-sm md:text-lg leading-relaxed max-w-xs md:max-w-md">
            {L.heroLede}
          </p>
          <div className="flex gap-3 mt-6 flex-wrap">
            <a
              href="#heroes"
              className="px-5 md:px-6 py-3 rounded-xl bg-gradient-to-br from-[#f9a24b] to-[#f2811d] text-[#1a1206] font-bold shadow-[4px_4px_0_rgba(0,0,0,0.25)]"
            >
              {L.findHero}
            </a>
            <a
              href="#join"
              className="px-5 md:px-6 py-3 rounded-xl bg-white/15 backdrop-blur border border-white/40 font-bold text-white"
            >
              {L.joinHero}
            </a>
          </div>
        </div>

        {/* desktop-only floating ID card accent, over the photo's lighter right edge */}
        <div className="hidden md:block absolute right-10 top-1/2 -translate-y-1/2 w-full max-w-xs">
          <div className="absolute -top-8 right-5 w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border-2 border-[#f2811d] flex items-center justify-center font-black text-[#f2811d] z-10 shadow-lg">
            VK
          </div>
          <div className="rounded-2xl bg-[#0e1826]/60 backdrop-blur-2xl border border-white/10 shadow-[8px_8px_0_rgba(242,129,29,0.16)] overflow-hidden">
            <div className="p-6 pb-4 flex items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#f9c569] to-[#f2811d] flex items-center justify-center font-black text-[#1a1206] relative">
                RY
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#0e1826] border border-white/20 flex items-center justify-center">
                  <ShieldCheck size={11} className="text-[#3fae49]" />
                </span>
              </div>
              <div>
                <div className="text-white font-bold">Ramesh Yadav</div>
                <div className="text-[#f2811d] font-mono text-xs">
                  {lang === "en" ? "Master Electrician" : "मास्टर इलेक्ट्रीशियन"}
                </div>
                <div className="text-slate-400 text-xs">Delhi NCR</div>
              </div>
            </div>
            <div className="px-6 flex items-center gap-3 text-sm">
              <span className="flex items-center gap-1 font-mono text-[#f9c569]">
                <Star size={12} fill="currentColor" /> 4.9
              </span>
              <span className="text-slate-400 text-xs">380 {L.jobs}</span>
            </div>
            <div className="h-px bg-white/10 my-4 mx-6" />
            <div className="px-6 pb-6">
              <button className="w-full py-2.5 rounded-lg bg-[#f2811d] text-[#1a1206] font-bold text-sm">
                {L.hireNow}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===== floating search card — overlaps the photo's bottom edge ===== */}
      <div className="relative -mt-8 md:-mt-7 mx-5 md:mx-auto md:max-w-xl md:ml-10 p-2.5 rounded-2xl bg-white shadow-xl flex items-center gap-2 border border-slate-100 z-10">
        <div className="flex-1 min-w-0 flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-3">
          <Search size={16} className="text-[#f2811d] shrink-0" />
          <input placeholder={L.searchPh} className="bg-transparent outline-none text-sm w-full min-w-0" />
        </div>
        <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-3 shrink-0">
          <MapPin size={16} className="text-[#f2811d]" />
          <input placeholder={L.cityPh} className="bg-transparent outline-none text-sm w-14 md:w-20" />
        </div>
        <button className="hidden md:block px-6 py-3 rounded-xl bg-[#f2811d] text-white font-bold text-sm shrink-0">
          {L.search}
        </button>
      </div>

      {/* ===== category chips — single row, solid style matching the search card ===== */}
      <div className="px-5 md:px-10 mt-5 max-w-6xl md:mx-auto">
        <SkillsMarquee lang={lang} />
      </div>

      {/* ===== stats — single instance, single ref, works on every breakpoint ===== */}
      <div
        ref={statsRef}
        className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-5 md:px-10 mt-8 md:mt-14"
      >
        {STATS.map((s) => (
          <Stat key={s.label} s={s} active={statsInView} />
        ))}
      </div>
    </section>
  );
}