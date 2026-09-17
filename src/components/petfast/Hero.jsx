import React from "react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "./productsData";
import { PlayCircle } from "lucide-react";

export default function Hero({ scrollToId }) {
  return (
    <section className="relative pt-32 pb-16 md:pt-44 md:pb-24 px-4 sm:px-6 overflow-hidden bg-white">
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "linear-gradient(135deg,#005CB9,#F39200)" }}
      />
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E4002B] mb-4">
            Bimeda · Global Excellence in Animal Health
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#1A1A1B] leading-[1.05] mb-6">
            Se disuelve en segundos.
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(90deg,#005CB9,#F39200)" }}
            >
              Sin pelear.
            </span>
          </h1>
          <p className="text-lg text-slate-600 max-w-md mb-8 leading-relaxed">
            PETFAST son suplementos en lámina de rápida disolución para perros y gatos. Una lámina al día, sin
            pastillas ni agua — solo un gesto pequeño con grandes cambios.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollToId("quiz")}
              className="min-h-[48px] px-6 rounded-full text-white font-bold shadow-lg hover:shadow-xl transition-shadow"
              style={{ background: "linear-gradient(90deg,#005CB9,#F39200)" }}
            >
              Quiero mi cupón de bienvenida
            </button>
            <button
              onClick={() => scrollToId("veterinarios")}
              className="min-h-[48px] px-6 rounded-full font-bold border-2 border-[#E4002B] text-[#E4002B] hover:bg-[#E4002B] hover:text-white transition-colors"
            >
              Soy veterinario
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl bg-slate-50">
            <Image src={IMAGES.lineup} alt="Línea completa de suplementos PETFAST" className="w-full aspect-[4/5]" fittingType="fit" />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-black/5">
            <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center">
              <PlayCircle className="w-7 h-7 text-[#005CB9]" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">Video 8s — próximamente</p>
              <p className="text-[11px] text-slate-500">La lámina disolviéndose</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}