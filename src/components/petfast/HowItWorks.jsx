import React from "react";
import { Hand, Zap, Heart } from "lucide-react";

const STEPS = [
  { icon: Hand, title: "Coloca", text: "Pon la lámina sobre la lengua de tu mascota.", color: "#005CB9" },
  { icon: Zap, title: "Se disuelve", text: "En segundos, sin agua ni masticar.", color: "#F39200" },
  { icon: Heart, title: "Listo", text: "Una vez al día, todos los días. Así de fácil.", color: "#E4002B" },
];

export default function HowItWorks() {
  return (
    <section className="py-10 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#27A5A4] mb-2">
            ✦ Así de fácil
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold leading-tight">
            <span className="bg-gradient-to-r from-[#005CB9] via-[#27A5A4] to-[#F39200] bg-clip-text text-transparent">
              3 pasos. Cero estrés.
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 relative">
          <div className="hidden md:block absolute top-14 left-[16%] right-[16%] h-1 rounded-full bg-gradient-to-r from-[#005CB9] via-[#F39200] to-[#E4002B] opacity-30" />

          {STEPS.map((s, i) => (
            <div key={i} className="relative bg-white rounded-3xl p-6 shadow-lg border border-black/5 text-center hover:scale-105 transition-transform">
              <div
                className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 relative z-10 shadow-lg"
                style={{ backgroundColor: s.color }}
              >
                <s.icon className="w-8 h-8 text-white" />
              </div>
              <span
                className="absolute top-3 right-5 text-6xl font-extrabold opacity-10"
                style={{ color: s.color }}
              >
                {i + 1}
              </span>
              <h3 className="font-heading font-extrabold text-xl text-[#1A1A1B] mb-1">{s.title}</h3>
              <p className="text-sm text-slate-500">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}