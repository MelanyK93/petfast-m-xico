import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IMAGES } from "./productsData";

const ITEMS = [
  { icon: IMAGES.whyIcon1, title: "1 lámina al día", text: "Una sola lámina, cualquier tamaño de mascota." },
  { icon: IMAGES.whyIcon2, title: "Se disuelve en segundos", text: "Sin agua ni pelear. Fácil de administrar." },
  { icon: IMAGES.whyIcon3, title: "Para perros y gatos", text: "Toda la línea funciona para ambas especies." },
  { icon: IMAGES.bimedaLogo, title: "Respaldado por Bimeda", text: "Experiencia en salud animal global.", big: true },
];

export default function WhyPetfast() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % ITEMS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const item = ITEMS[current];

  return (
    <section id="beneficios" className="scroll-mt-20 py-14 px-4 sm:px-6 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-[#7C8AAF]/5 blur-3xl" />
      <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full bg-[#F2854D]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#005CB9] mb-2">
            ✦ Beneficios
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-3">
            <span className="text-[#F2854D]">
              Por qué PETFAST
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Cuidado sin estrés, respaldado por décadas de experiencia veterinaria de Bimeda.
          </p>
        </div>

        {/* Desktop: grid de 4 columnas */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ITEMS.map((it, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all border border-black/5 text-center hover:scale-105 duration-300"
            >
              <div
                className={`${it.big ? "w-40 h-40" : "w-20 h-20"} mx-auto mb-4 animate-petfast-float-sm`}
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                <img src={it.icon} alt={it.title} className="w-full h-full object-contain drop-shadow-lg" />
              </div>
              <h3 className="font-heading font-extrabold text-xl text-[#1A1A1B] mb-1">{it.title}</h3>
              <p className="text-base text-slate-500 leading-relaxed">{it.text}</p>
            </div>
          ))}
        </div>

        {/* Mobile: carrusel automático */}
        <div className="sm:hidden">
          <div className="relative min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative w-full max-w-xs bg-white rounded-3xl p-6 shadow-lg border border-black/5 text-center"
              >
                <div className={`${item.big ? "w-40 h-40" : "w-20 h-20"} mx-auto mb-4 animate-petfast-float-sm`}>
                  <img src={item.icon} alt={item.title} className="w-full h-full object-contain drop-shadow-lg" />
                </div>
                <h3 className="font-heading font-extrabold text-xl text-[#1A1A1B] mb-1">{item.title}</h3>
                <p className="text-base text-slate-500 leading-relaxed">{item.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicadores */}
          <div className="flex items-center justify-center gap-2 mt-2">
            {ITEMS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Beneficio ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "w-8 bg-[#F2854D]" : "w-2.5 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}