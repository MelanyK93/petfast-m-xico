import React from "react";
import { IMAGES } from "./productsData";
import { ArrowRight } from "lucide-react";

export default function PetOwnerHero({ scrollToId }) {
  return (
    <section className="relative h-[92vh] min-h-[560px] w-full overflow-hidden bg-black">
      {/* Video de fondo */}
      <video
        src={IMAGES.heroVideo}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Degradado para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />

      {/* Contenido */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <div className="flex items-center gap-3 mb-6">
          <span className="font-heading font-extrabold text-white text-lg drop-shadow-lg">Bimeda</span>
          <span className="h-5 w-px bg-white/50" />
          <img src={IMAGES.logo} alt="PETFAST" className="h-10 w-auto drop-shadow-lg" />
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-white max-w-3xl leading-[1.05] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
          Cuidarlos nunca fue tan fácil
        </h1>
        <p className="text-white/90 text-base sm:text-lg mt-4 max-w-xl drop-shadow-lg">
          Suplementos en lámina de disolución rápida. Una lámina al día, sin pastillas ni agua.
        </p>
        <button
          onClick={() => scrollToId("familia")}
          className="mt-8 min-h-[54px] px-8 rounded-full bg-[#f98c56] text-white font-heading font-extrabold shadow-xl hover:scale-105 hover:bg-[#e87a3f] transition-all flex items-center gap-2"
        >
          Encuentra su PETFAST <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}