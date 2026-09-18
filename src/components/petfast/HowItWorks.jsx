import React from "react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "./productsData";
import { Hand, Zap, Heart } from "lucide-react";

const STEPS = [
  {
    icon: Hand,
    title: "Coloca",
    text: "Pon la lámina sobre la lengua de tu mascota.",
    color: "#005CB9",
  },
  {
    icon: Zap,
    title: "Se disuelve",
    text: "En segundos, sin agua ni masticar.",
    color: "#F39200",
  },
  {
    icon: Heart,
    title: "Listo",
    text: "Una vez al día, todos los días. Así de fácil.",
    color: "#E4002B",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#005CB9] mb-2">
            Así de fácil
          </span>
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#1A1A1B]">
            3 pasos. Cero estrés.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Línea conectora */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#005CB9] via-[#F39200] to-[#E4002B] opacity-30" />

          {STEPS.map((s, i) => (
            <div key={i} className="relative bg-white rounded-2xl p-6 shadow-sm border border-black/5 text-center">
              <div
                className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4 relative z-10"
                style={{ backgroundColor: s.color }}
              >
                <s.icon className="w-7 h-7 text-white" />
              </div>
              <span
                className="absolute top-4 right-5 text-5xl font-extrabold opacity-10"
                style={{ color: s.color }}
              >
                {i + 1}
              </span>
              <h3 className="font-heading font-bold text-lg text-[#1A1A1B] mb-1">{s.title}</h3>
              <p className="text-sm text-slate-500">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}