import React from "react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "./productsData";
import { PlayCircle } from "lucide-react";

const STRIP_VIDEO = "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/8bb87ee0a_Strip_dissolving_loop.mp4";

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
          <div className="absolute -bottom-8 -left-4 sm:-left-8 bg-white rounded-2xl shadow-xl p-3 border border-black/5 w-44 sm:w-52">
            <div className="rounded-xl overflow-hidden bg-slate-100 mb-2">
              <video
                src={STRIP_VIDEO}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-20 sm:h-24 object-cover"
              />
            </div>
            <div className="flex items-center gap-1.5 px-1">
              <PlayCircle className="w-4 h-4 text-[#005CB9] flex-shrink-0" />
              <p className="text-[11px] font-bold text-slate-800 leading-tight">Se disuelve en segundos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}