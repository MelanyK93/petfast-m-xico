import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IMAGES } from "./productsData";

const STEPS = [
  { icon: IMAGES.stepIcon1, title: "Coloca", text: "Pon la lámina sobre la lengua de tu mascota.", color: "#7C8AAF" },
  { icon: IMAGES.stepIcon2, title: "Se disuelve", text: "En segundos, sin agua ni masticar.", color: "#F2854D" },
  { icon: IMAGES.stepIcon3, title: "Listo", text: "Una vez al día, todos los días. Así de fácil.", color: "#E6123D" },
];

export default function HowItWorks() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % STEPS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const s = STEPS[current];

  return (
    <section className="py-12 px-4 sm:px-6 bg-slate-50 relative overflow-hidden">
      {/* Decoraciones de fondo */}
      <div className="absolute top-10 left-4 w-24 h-24 rounded-full bg-[#7C8AAF]/5 blur-2xl" />
      <div className="absolute bottom-10 right-4 w-32 h-32 rounded-full bg-[#F2854D]/5 blur-2xl" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#F2854D] mb-2">
            ✦ Así de fácil
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
              3 pasos. Cero estrés.
            </span>
          </h2>
        </div>

        {/* Desktop: grid de 3 columnas */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 relative">
          {/* Línea conectora */}
          <div className="absolute top-20 left-[18%] right-[18%] h-0.5 rounded-full bg-gradient-to-r from-[#7C8AAF] via-[#F2854D] to-[#E6123D] opacity-25" />

          {STEPS.map((step, i) => (
            <div
              key={i}
              className="relative bg-white rounded-3xl p-6 shadow-xl border border-black/5 text-center hover:scale-105 transition-transform duration-300"
            >
              <span
                className="absolute top-2 right-4 text-7xl font-extrabold opacity-5"
                style={{ color: step.color }}
              >
                {i + 1}
              </span>
              <div className="relative w-24 h-24 mx-auto mb-4 animate-petfast-float-sm" style={{ animationDelay: `${i * 0.5}s` }}>
                <img src={step.icon} alt={step.title} className="w-full h-full object-contain drop-shadow-lg" />
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-[#1A1A1B] mb-1">{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        {/* Mobile: carrusel automático */}
        <div className="md:hidden">
          <div className="relative h-[340px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative w-full max-w-xs bg-white rounded-3xl p-6 shadow-xl border border-black/5 text-center"
              >
                <span
                  className="absolute top-2 right-4 text-7xl font-extrabold opacity-5"
                  style={{ color: s.color }}
                >
                  {current + 1}
                </span>
                <div className="relative w-24 h-24 mx-auto mb-4 animate-petfast-float-sm">
                  <img src={s.icon} alt={s.title} className="w-full h-full object-contain drop-shadow-lg" />
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-[#1A1A1B] mb-1">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicadores */}
          <div className="flex items-center justify-center gap-2 mt-2">
            {STEPS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Paso ${i + 1}`}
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