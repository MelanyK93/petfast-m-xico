import React from "react";
import { Calendar, Hand, PawPrint, ShieldCheck } from "lucide-react";

const ITEMS = [
  { icon: Calendar, title: "1 lámina al día", text: "Una sola lámina, cualquier tamaño de mascota." },
  { icon: Hand, title: "Fácil de administrar", text: "Se disuelve sola en segundos, sin agua ni pelear." },
  { icon: PawPrint, title: "Para perros y gatos", text: "Toda la línea funciona para ambas especies." },
  { icon: ShieldCheck, title: "Tecnología única en México", text: "Respaldo de seguridad y eficacia de Bimeda." },
];

export default function WhyPetfast() {
  return (
    <section id="beneficios" className="scroll-mt-20 py-12 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-center mb-3">
          <span className="bg-gradient-to-r from-[#005CB9] via-[#7e57c2] to-[#F39200] bg-clip-text text-transparent">
            Por qué PETFAST
          </span>
        </h2>
        <p className="text-center text-slate-500 max-w-xl mx-auto mb-8">
          Cuidado sin estrés, respaldado por décadas de experiencia veterinaria de Bimeda.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-black/5"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: "linear-gradient(135deg,#005CB9,#F39200)" }}
              >
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading font-bold text-[#1A1A1B] mb-1">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}