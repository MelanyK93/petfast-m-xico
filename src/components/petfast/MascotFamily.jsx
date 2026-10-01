import React, { useState } from "react";
import { PRODUCTS } from "./productsData";
import { ArrowRight, PawPrint } from "lucide-react";

const FUN_DATA = {
  Mobility:     { bg: "#7e57c2", tagline: "PARA SEGUIR EN MOVIMIENTO" },
  Multivitamin: { bg: "#f98c56", tagline: "BIENESTAR TODOS LOS DÍAS" },
  Omega:        { bg: "#f1c40f", tagline: "PIEL, PELO Y VITALIDAD" },
  Calming:      { bg: "#4fc3f7", tagline: "MÁS TRANQUILIDAD CADA DÍA" },
  Dental:       { bg: "#26a69a", tagline: "UNA SONRISA MÁS SANA" },
};

const BLOB_SHAPES = [
  "63% 37% 54% 46% / 55% 48% 52% 45%",
  "37% 63% 46% 54% / 48% 55% 45% 52%",
  "54% 46% 38% 62% / 52% 45% 55% 48%",
  "46% 54% 62% 38% / 45% 52% 48% 55%",
  "58% 42% 52% 48% / 48% 58% 42% 52%",
];

export default function MascotFamily({ onSelectProduct }) {
  const [petFilter, setPetFilter] = useState("perro");

  return (
    <section id="familia" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-[#fffaf0] relative overflow-hidden">
      {/* Huellas decorativas */}
      <PawPrint className="absolute top-10 right-[6%] w-10 h-10 text-[#1a263c]/8 -rotate-12" />
      <PawPrint className="absolute bottom-20 left-[4%] w-8 h-8 text-[#1a263c]/8 rotate-12" />

      <div className="max-w-7xl mx-auto">
        {/* Título */}
        <div className="text-center mb-8">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-[#1a263c] mb-2 tracking-tight">
            ¿Qué necesita hoy?
          </h2>
          <p className="text-[#1a263c]/50 text-base mb-6">5 láminas, 5 formas de cuidarlo</p>

          {/* Toggle Perro / Gato */}
          <div className="inline-flex items-center bg-white rounded-full p-1.5 shadow-lg border border-black/5">
            <button
              onClick={() => setPetFilter("perro")}
              className={`min-h-[44px] px-6 rounded-full font-heading font-extrabold text-sm transition-all flex items-center gap-2 ${
                petFilter === "perro"
                  ? "bg-[#f98c56] text-white shadow-md"
                  : "text-[#1a263c]/50 hover:text-[#1a263c]"
              }`}
            >
              <PawPrint className="w-4 h-4" /> Perro
            </button>
            <button
              onClick={() => setPetFilter("gato")}
              className={`min-h-[44px] px-6 rounded-full font-heading font-extrabold text-sm transition-all flex items-center gap-2 ${
                petFilter === "gato"
                  ? "bg-[#7e57c2] text-white shadow-md"
                  : "text-[#1a263c]/50 hover:text-[#1a263c]"
              }`}
            >
              <PawPrint className="w-4 h-4" /> Gato
            </button>
          </div>
        </div>

        {/* Grid de blobs */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-5 mt-10">
          {PRODUCTS.map((p, i) => {
            const fun = FUN_DATA[p.id];
            return (
              <button
                key={p.id}
                onClick={() => onSelectProduct(p.id)}
                className="group text-left"
              >
                <div className="relative">
                  {/* Mascota encima del blob */}
                  <img
                    src={p.mascot}
                    alt={`Personaje ${p.mascotName}`}
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-[75%] h-auto object-contain z-20 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2"
                  />
                  {/* Blob */}
                  <div
                    className="aspect-[3/4] flex flex-col items-center justify-end p-4 pt-[55%] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2 shadow-lg"
                    style={{
                      background: fun.bg,
                      borderRadius: BLOB_SHAPES[i],
                    }}
                  >
                    <img
                      src={p.image}
                      alt={`Caja ${p.name}`}
                      className="w-14 h-14 object-contain mb-2 drop-shadow-md"
                    />
                    <p className="text-white font-heading font-extrabold text-[10px] md:text-xs text-center leading-tight tracking-wide">
                      {fun.tagline}
                    </p>
                    <p className="text-white/60 text-[9px] md:text-[10px] mt-1 font-medium">{p.name}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* CTA inferior */}
        <div className="text-center mt-12">
          <button
            onClick={() => onSelectProduct(null)}
            className="inline-flex items-center gap-2 min-h-[52px] px-7 rounded-full bg-[#1a263c] text-white font-heading font-extrabold shadow-xl hover:scale-105 transition-transform"
          >
            Haz el test de vitalidad <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}