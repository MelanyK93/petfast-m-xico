import React from "react";
import { Globe, Award, ShieldCheck } from "lucide-react";

const TICKER_TEXT =
  "Bimeda — Global Excellence in Animal Health · Más de 60 años de trayectoria · Respaldo veterinario · Fabricado en instalaciones certificadas · ";

export default function TrustSection() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-5xl mx-auto text-center mb-14">
        <span className="text-xs font-bold uppercase tracking-widest text-[#E4002B]">Respaldo de marca</span>
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#1A1A1B] mt-2 mb-4">
          Bimeda: salud animal global
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Bimeda es una empresa global de salud animal con más de seis décadas de trayectoria, presente en clínicas
          veterinarias de todo el mundo. PETFAST nace de ese mismo compromiso: seguridad, eficacia y ciencia
          aplicada al bienestar de perros y gatos.
        </p>
        <div className="flex flex-wrap justify-center gap-8 mt-8 text-slate-500">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Globe className="w-5 h-5 text-[#005CB9]" /> Presencia global
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Award className="w-5 h-5 text-[#E4002B]" /> 60+ años de trayectoria
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <ShieldCheck className="w-5 h-5 text-[#F39200]" /> Respaldo veterinario
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden bg-[#E4002B] py-3">
        <div className="flex whitespace-nowrap animate-petfast-marquee">
          <span className="text-white font-bold text-sm px-4">{TICKER_TEXT}</span>
          <span className="text-white font-bold text-sm px-4">{TICKER_TEXT}</span>
        </div>
      </div>
    </section>
  );
}