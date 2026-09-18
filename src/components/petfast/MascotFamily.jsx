import React, { useState } from "react";
import { Image } from "@/components/ui/image";
import { PRODUCTS } from "./productsData";
import { ArrowRight } from "lucide-react";

export default function MascotFamily({ onSelectProduct }) {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="familia" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-white relative overflow-hidden">
      {/* Decoración de fondo */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-50/50 to-transparent -z-10" />
      <div
        className="absolute top-20 -right-20 w-80 h-80 rounded-full opacity-5 blur-3xl -z-10"
        style={{ background: "linear-gradient(135deg,#005CB9,#F39200)" }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F39200] mb-2">
            Conoce a la familia
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#1A1A1B] mb-3">
            5 láminas, 5 personalidades
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Cada PETFAST tiene su propio carácter. Descubre cuál encaja con tu mascota.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-5">
          {PRODUCTS.map((p, i) => (
            <button
              key={p.id}
              onClick={() => onSelectProduct(p.id)}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              className="group text-left"
            >
              <div
                className="relative rounded-3xl overflow-hidden border-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{
                  borderColor: hovered === p.id ? p.color : "#00000010",
                  backgroundColor: p.colorLight,
                }}
              >
                {/* Badge de color del producto */}
                <div
                  className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide text-white"
                  style={{ backgroundColor: p.color }}
                >
                  {p.tagline}
                </div>

                <div className="aspect-square relative">
                  <Image
                    src={p.mascot}
                    alt={`Personaje ${p.mascotName} — ${p.name}`}
                    className="w-full h-full"
                    fittingType="fill"
                  />
                  {/* Overlay con info al hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4 transition-opacity ${
                      hovered === p.id ? "opacity-100" : "opacity-0 md:opacity-0"
                    }`}
                  >
                    <div className="text-white">
                      <p className="font-heading font-extrabold text-lg">{p.mascotName}</p>
                      <p className="text-xs text-white/80">{p.mascotDesc}</p>
                    </div>
                  </div>
                </div>

                {/* Nombre siempre visible */}
                <div className="p-3 bg-white">
                  <p className="font-heading font-bold text-sm text-[#1A1A1B]">{p.mascotName}</p>
                  <p className="text-xs text-slate-400">{p.name}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => onSelectProduct(null)}
            className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full text-white font-bold shadow-lg hover:scale-105 transition-transform"
            style={{ background: "linear-gradient(90deg,#005CB9,#F39200)" }}
          >
            Haz el test de vitalidad <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}