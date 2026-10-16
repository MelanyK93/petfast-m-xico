import React from "react";
import { Globe, Award, ShieldCheck, ExternalLink } from "lucide-react";

const BIMEDA_LOGO = "https://media.base44.com/images/public/6aac1c5e7b793acd1314051e/362b3e39b_Bimeda-logotipoPNG.png";

const TICKER_TEXT =
  "Bimeda — Global Excellence in Animal Health · Más de 60 años de trayectoria · Respaldo veterinario · Fabricado en instalaciones certificadas · ";

export default function TrustSection() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-5xl mx-auto text-center mb-14">
        <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#F2854D] mb-2">
          ✦ Respaldo de marca
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-extrabold mt-2 mb-4">
          <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
            Bimeda: salud animal global
          </span>
        </h2>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Bimeda es una empresa global de salud animal con más de seis décadas de trayectoria, presente en clínicas
          veterinarias de todo el mundo. PETFAST nace de ese mismo compromiso: seguridad, eficacia y ciencia
          aplicada al bienestar de perros y gatos.
        </p>
        <div className="flex flex-wrap justify-center gap-8 mt-8 text-slate-500">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Globe className="w-5 h-5 text-[#7C8AAF]" /> Presencia global
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Award className="w-5 h-5 text-[#F2854D]" /> 60+ años de trayectoria
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold">
            <ShieldCheck className="w-5 h-5 text-[#7C8AAF]" /> Respaldo veterinario
          </div>
        </div>

        <div className="flex flex-col items-center gap-5 mt-10">
          <div className="bg-white rounded-2xl p-4 shadow-md border border-black/5">
            <img src={BIMEDA_LOGO} alt="Bimeda" className="h-20 w-auto object-contain" />
          </div>
          <a
            href="http://bimeda.com.mx"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full text-white text-sm font-bold shadow-md hover:scale-105 transition-transform"
            style={{ background: "#E4002B" }}
          >
            Visitar bimeda.com.mx <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="relative overflow-hidden py-3" style={{ background: "linear-gradient(90deg,#7C8AAF,#F2854D)" }}>
        <div className="flex whitespace-nowrap animate-petfast-marquee">
          <span className="text-white font-bold text-sm px-4">{TICKER_TEXT}</span>
          <span className="text-white font-bold text-sm px-4">{TICKER_TEXT}</span>
        </div>
      </div>
    </section>
  );
}