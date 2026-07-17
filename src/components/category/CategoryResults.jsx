import React from "react";

export default function CategoryResults({ service, lang }) {
  const placeholders = Array.from({ length: 6 });

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-10">
      {placeholders.map((_, i) => (
        <div key={i} className="rounded-xl border border-slate-200 bg-white p-5 animate-pulse">
          <div className="h-4 w-2/3 bg-slate-200 rounded mb-3" />
          <div className="h-3 w-1/2 bg-slate-100 rounded mb-2" />
          <div className="h-3 w-1/3 bg-slate-100 rounded" />
        </div>
      ))}
      <p className="col-span-full text-center text-xs text-slate-400 font-mono mt-2">
        {lang === "en"
          ? `Real ${service.name} listings will appear here once accounts are live.`
          : `असली सूची यहाँ लॉगिन सिस्टम आने के बाद दिखेगी।`}
      </p>
    </div>
  );
}