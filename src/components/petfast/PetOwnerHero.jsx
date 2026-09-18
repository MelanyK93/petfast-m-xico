import React from "react";
import { Image } from "@/components/ui/image";
import { PRODUCTS, IMAGES } from "./productsData";
import { Star, PawPrint, ShieldCheck, Stethoscope, Award, ArrowRight, PlayCircle } from "lucide-react";

const STRIP_VIDEO = "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/8bb87ee0a_Strip_dissolving_loop.mp4";

const TRUST_BADGES = [
  { icon: Stethoscope, text: "Recomendado por veterinarios" },
  { icon: ShieldCheck, text: "Tecnología única en México" },
  { icon: Award, text: "Respaldo Bimeda" },
];

export default function PetOwnerHero({ scrollToId }) {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 px-4 sm:px-6 overflow-hidden">
      {/* Fondo vibrante tipo Dogelthy */}
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(135deg, #005CB9 0%, #0E7BD6 40%, #F39200 100%)" }}
      />
      <div className="absolute inset-0 -z-10 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-[#F39200] rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Columna izquierda: texto + social proof */}
        <div className="text-white">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#F39200] text-[#F39200]" />
              ))}
            </div>
            <span className="text-sm font-semibold text-white/90">Únete a miles de mascotas felices</span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <span className="font-heading font-extrabold text-[#E4002B] text-lg tracking-tight">Bimeda</span>
            <span className="h-5 w-px bg-white/30" />
            <img src={IMAGES.logo} alt="PETFAST" className="h-10 w-auto" />
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] mb-5">
            Se disuelve en segundos.
            <br />
            <span className="text-[#FFE0B0]">Sin pelear.</span>
          </h1>
          <p className="text-lg text-white/90 max-w-md mb-7 leading-relaxed">
            PETFAST son suplementos en lámina de rápida disolución para perros y gatos. Una lámina al día, sin
            pastillas ni agua — solo un gesto pequeño con grandes cambios.
          </p>

          <div className="space-y-2.5 mb-8">
            {TRUST_BADGES.map((b, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <b.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-semibold text-white/95">{b.text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollToId("quiz")}
              className="min-h-[52px] px-7 rounded-full bg-[#F39200] text-white font-bold shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
            >
              Descubre tu lámina ideal <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollToId("productos")}
              className="min-h-[52px] px-7 rounded-full bg-white/15 backdrop-blur-sm border-2 border-white/40 text-white font-bold hover:bg-white/25 transition-colors flex items-center gap-2"
            >
              <PlayCircle className="w-5 h-5" /> Ver cómo funciona
            </button>
          </div>
        </div>

        {/* Columna derecha: mascotas personajes + video */}
        <div className="relative h-[420px] md:h-[500px]">
          {/* Mascota central grande */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 md:w-72 md:h-72 z-20">
            <div
              className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl"
              style={{ background: "radial-gradient(circle, #fff, #f0f0f0)" }}
            >
              <Image src={PRODUCTS[0].mascot} alt="Mascota PETFAST" className="w-full h-full" fittingType="fill" />
            </div>
          </div>

          {/* Mascotas flotantes alrededor */}
          {[
            { p: PRODUCTS[1], pos: "top-0 left-0", size: "w-24 h-24 md:w-28 md:h-28", delay: "0s" },
            { p: PRODUCTS[2], pos: "top-0 right-0", size: "w-20 h-20 md:w-24 md:h-24", delay: "0.5s" },
            { p: PRODUCTS[3], pos: "bottom-0 left-0", size: "w-20 h-20 md:w-24 md:h-24", delay: "1s" },
            { p: PRODUCTS[4], pos: "bottom-0 right-0", size: "w-24 h-24 md:w-28 md:h-28", delay: "1.5s" },
          ].map((m, i) => (
            <div
              key={i}
              className={`absolute ${m.pos} ${m.size} rounded-full overflow-hidden border-2 border-white/70 shadow-lg z-10 animate-bounce`}
              style={{ animationDuration: "3s", animationDelay: m.delay, animationIterationCount: "infinite" }}
            >
              <Image src={m.p.mascot} alt={m.p.mascotName} className="w-full h-full" fittingType="fill" />
            </div>
          ))}

          {/* Card de video flotante */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-2xl p-2.5 w-44 z-30">
            <div className="rounded-xl overflow-hidden bg-slate-100 mb-1.5">
              <video src={STRIP_VIDEO} autoPlay loop muted playsInline className="w-full h-16 object-cover" />
            </div>
            <div className="flex items-center gap-1.5 px-1">
              <PlayCircle className="w-4 h-4 text-[#005CB9] flex-shrink-0" />
              <p className="text-[11px] font-bold text-slate-800 leading-tight">Se disuelve en segundos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cinta de logos/mascotas en el fondo inferior */}
      <div className="mt-12 flex items-center justify-center gap-2 flex-wrap">
        <PawPrint className="w-5 h-5 text-white/40" />
        <span className="text-white/50 text-sm font-medium">Para perros y gatos de todas las edades</span>
        <PawPrint className="w-5 h-5 text-white/40" />
      </div>
    </section>
  );
}