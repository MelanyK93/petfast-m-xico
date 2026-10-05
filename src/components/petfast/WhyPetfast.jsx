import React from "react";
import { IMAGES } from "./productsData";

const ITEMS = [
  { icon: IMAGES.whyIcon1, title: "1 lámina al día", text: "Una sola lámina, cualquier tamaño de mascota." },
  { icon: IMAGES.whyIcon2, title: "Se disuelve en segundos", text: "Sin agua ni pelear. Fácil de administrar." },
  { icon: IMAGES.whyIcon3, title: "Para perros y gatos", text: "Toda la línea funciona para ambas especies." },
  { icon: IMAGES.whyIcon4, title: "Respaldado por Bimeda", text: "Décadas de experiencia veterinaria global." },
];

export default function WhyPetfast() {
  return (
    <section id="beneficios" className="scroll-mt-20 py-14 px-4 sm:px-6 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-[#7C8AAF]/5 blur-3xl" />
      <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full bg-[#F2854D]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#F2854D] mb-2">
            ✦ Beneficios
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-3">
            <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
              Por qué PETFAST
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Cuidado sin estrés, respaldado por décadas de experiencia veterinaria de Bimeda.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all border border-black/5 text-center hover:scale-105 duration-300"
            >
              <div
                className="w-20 h-20 mx-auto mb-4 animate-petfast-float-sm"
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <img src={item.icon} alt={item.title} className="w-full h-full object-contain drop-shadow-lg" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-[#1A1A1B] mb-1">{item.title}</h3>
              <p className="text-base text-slate-500 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}