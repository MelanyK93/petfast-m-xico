import React from "react";
import { IMAGES } from "./productsData";

const STEPS = [
  { icon: IMAGES.stepIcon1, title: "Coloca", text: "Pon la lámina sobre la lengua de tu mascota.", color: "#7C8AAF" },
  { icon: IMAGES.stepIcon2, title: "Se disuelve", text: "En segundos, sin agua ni masticar.", color: "#F2854D" },
  { icon: IMAGES.stepIcon3, title: "Listo", text: "Una vez al día, todos los días. Así de fácil.", color: "#E6123D" },
];

export default function HowItWorks() {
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

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Línea conectora */}
          <div className="hidden md:block absolute top-20 left-[18%] right-[18%] h-0.5 rounded-full bg-gradient-to-r from-[#7C8AAF] via-[#F2854D] to-[#E6123D] opacity-25" />

          {STEPS.map((s, i) => (
            <div
              key={i}
              className="relative bg-white rounded-3xl p-6 shadow-xl border border-black/5 text-center hover:scale-105 transition-transform duration-300"
            >
              {/* Número de fondo */}
              <span
                className="absolute top-2 right-4 text-7xl font-extrabold opacity-5"
                style={{ color: s.color }}
              >
                {i + 1}
              </span>

              {/* Ícono personalizado con animación */}
              <div className="relative w-24 h-24 mx-auto mb-4 animate-petfast-float-sm" style={{ animationDelay: `${i * 0.5}s` }}>
                <img src={s.icon} alt={s.title} className="w-full h-full object-contain drop-shadow-lg" />
              </div>

              <h3 className="font-heading font-extrabold text-2xl text-[#1A1A1B] mb-1">{s.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}