import React from "react";
import { IMAGES } from "./productsData";
import { ArrowRight, PawPrint, Heart, Sparkles } from "lucide-react";

export default function PetOwnerHero({ scrollToId }) {
  return (
    <section className="relative pt-28 pb-32 md:pt-36 md:pb-44 px-4 sm:px-6 overflow-hidden bg-[#1a263c]">
      {/* Blobs decorativos */}
      <div className="absolute top-10 right-[-40px] w-80 h-80 rounded-full opacity-25 blur-3xl" style={{ background: "#7e57c2" }} />
      <div className="absolute bottom-10 left-[-60px] w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: "#f98c56" }} />
      <div className="absolute top-1/3 left-1/2 w-64 h-64 rounded-full opacity-10 blur-3xl" style={{ background: "#4fc3f7" }} />

      {/* Huellas flotantes */}
      <PawPrint className="absolute top-32 left-[8%] w-7 h-7 text-white/10 rotate-[20deg]" />
      <PawPrint className="absolute bottom-40 right-[12%] w-6 h-6 text-white/10 -rotate-[15deg]" />
      <PawPrint className="absolute top-1/2 left-[4%] w-5 h-5 text-white/10 rotate-[45deg]" />
      <PawPrint className="absolute top-24 right-[40%] w-4 h-4 text-white/10 -rotate-[30deg]" />

      {/* Badge burbuja */}
      <div className="absolute top-28 right-4 md:right-12 z-20 bg-white rounded-2xl px-4 py-3 shadow-2xl max-w-[180px]">
        <p className="text-[11px] font-heading font-extrabold text-[#1a263c] leading-tight tracking-wide">
          PEQUEÑOS HÁBITOS<br />GRANDES MOMENTOS
        </p>
        <div className="absolute -bottom-1.5 left-6 w-4 h-4 bg-white rotate-45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Columna izquierda */}
          <div className="text-center md:text-left order-2 md:order-1">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-5">
              <span className="font-heading font-extrabold text-[#E4002B] text-lg tracking-tight">Bimeda</span>
              <span className="h-5 w-px bg-white/30" />
              <img src={IMAGES.logo} alt="PETFAST" className="h-9 w-auto" />
            </div>

            <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-[1.02] mb-5 tracking-tight">
              Cuidarlos<br />nunca fue<br />
              <span className="text-[#f98c56]">tan fácil</span>
            </h1>

            <p className="text-lg text-white/75 max-w-md mx-auto md:mx-0 mb-8 leading-relaxed">
              Suplementos en lámina de disolución rápida. Una lámina al día, sin pastillas ni agua — un gesto pequeño para grandes momentos.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <button
                onClick={() => scrollToId("quiz")}
                className="min-h-[54px] px-8 rounded-full bg-[#f98c56] text-white font-heading font-extrabold text-base shadow-xl hover:scale-105 hover:bg-[#e87a3f] transition-all flex items-center justify-center gap-2"
              >
                Encuentra su PETFAST <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollToId("familia")}
                className="min-h-[54px] px-7 rounded-full bg-white/10 backdrop-blur-sm border-2 border-white/25 text-white font-bold hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" /> Ver las 5 láminas
              </button>
            </div>
          </div>

          {/* Columna derecha: mascotas */}
          <div className="relative flex items-center justify-center gap-2 md:gap-6 order-1 md:order-2 min-h-[300px] md:min-h-[420px]">
            {/* Gato ballerina (Mobility) */}
            <div className="relative animate-bounce" style={{ animationDuration: "3s" }}>
              <img
                src={IMAGES.mascotMobility}
                alt="Mascota PETFAST Mobility"
                className="w-40 md:w-56 h-auto object-contain drop-shadow-2xl -rotate-3"
              />
              <div className="absolute -top-2 -right-2 bg-[#7e57c2] rounded-full p-2 shadow-lg">
                <Heart className="w-4 h-4 text-white" />
              </div>
            </div>
            {/* Perro con hoja (Dental) */}
            <div className="relative animate-bounce" style={{ animationDuration: "3.5s", animationDelay: "0.5s" }}>
              <img
                src={IMAGES.mascotDental}
                alt="Mascota PETFAST Dental"
                className="w-40 md:w-56 h-auto object-contain drop-shadow-2xl rotate-3 mt-8"
              />
              <div className="absolute -top-2 -left-2 bg-[#26a69a] rounded-full p-2 shadow-lg">
                <PawPrint className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Onda de transición */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
        style={{ height: "80px" }}
      >
        <path
          d="M0,40 C240,100 360,0 600,30 C840,60 960,20 1200,50 C1320,65 1380,30 1440,40 L1440,120 L0,120 Z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
}