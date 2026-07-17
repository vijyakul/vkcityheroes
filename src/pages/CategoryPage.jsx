import React from "react";
import { useParams, Link } from "react-router-dom";
import { SERVICES } from "../data/constants";
import { SERVICE_ICONS } from "../data/iconMap";
import CategoryResults from "../components/category/CategoryResults";

export default function CategoryPage({ lang }) {
  const { id } = useParams();
  const service = SERVICES.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-28 text-center">
        <p className="text-slate-500">Category not found.</p>
        <Link to="/" className="text-[#f2811d] font-bold">← Back home</Link>
      </div>
    );
  }

  const Icon = SERVICE_ICONS[service.icon];

  return (
    <div className="max-w-5xl mx-auto px-5 pt-28 pb-16 min-h-[70vh]">
      <Link to="/" className="text-xs font-mono text-[#f2811d] font-bold">
        ← {lang === "en" ? "Back" : "वापस"}
      </Link>

      <div className="flex items-center gap-4 mt-4">
        <span className="w-14 h-14 rounded-full bg-[#f2811d]/10 flex items-center justify-center">
          <Icon size={26} className="text-[#f2811d]" />
        </span>
        <div>
          <h1 className="font-black text-3xl text-[#0e1826]">
            {lang === "en" ? service.name : service.nameHi}
          </h1>
          <p className="text-slate-500 text-sm font-mono">
            {service.count.toLocaleString("en-IN")}+ verified heroes
          </p>
        </div>
      </div>

      <CategoryResults service={service} lang={lang} />
    </div>
  );
}