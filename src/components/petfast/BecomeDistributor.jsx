import React from "react";
import { Sparkles, Award, TrendingUp, GraduationCap, Megaphone, Handshake, ArrowRight, Star } from "lucide-react";

const BENEFITS = [
  {
    icon: Sparkles,
    title: "Línea innovadora",
    text: "Láminas de disolución rápida, la forma más fácil de administrar suplementos. Una novedad que tus clientes ya querrán.",
    color: "#F2854D",
  },
  {
    icon: Award,
    title: "Respaldo de Bimeda",
    text: "Décadas de experiencia veterinaria global. Un nombre en el que tus clientes ya confían.",
    color: "#7C8AAF",
  },
  {
    icon: TrendingUp,
    title: "Márgenes atractivos",
    text: "Precios competitivos para tu clínica. Ganas mientras ofreces lo mejor a tus pacientes.",
    color: "#E67E22",
  },
  {
    icon: GraduationCap,
    title: "Soporte y capacitación",
    text: "Acompañamiento profesional continuo. Te mantenemos al día con toda la línea PETFAST.",
    color: "#1ABC9C",
  },
  {
    icon: Megaphone,
    title: "Material promocional",
    text: "Recursos de marketing listos para tu clínica. Punto de venta, digital y más.",
    color: "#8E44AD",
  },
  {
    icon: Handshake,
    title: "Crecimiento conjunto",
    text: "Una alianza de largo plazo. Crecemos contigo y con tu clínica veterinaria.",
    color: "#2980B9",
  },
];

export default function BecomeDistributor({ onCTA }) {
  return (
    <section id="distribuidor" className="scroll-mt-20 py-16 px-4 sm:px-6 bg-gradient-to-br from-[#7C8AAF]/5 via-white to-[#F2854D]/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#F2854D]/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#7C8AAF]/10 blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#F2854D] mb-2">
            ✦ Alianza PETFAST
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-4 max-w-3xl mx-auto leading-tight">
            <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
              Lleva PETFAST a tu clínica veterinaria
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Ofrece a tus pacientes la línea de suplementos más innovadora de Bimeda. Lleva grandes beneficios a tu clínica veterinaria con láminas de disolución rápida.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {BENEFITS.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all border border-black/5 hover:scale-105 duration-300"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 animate-petfast-float-sm"
                  style={{ backgroundColor: b.color + "15", animationDelay: `${i * 0.3}s` }}
                >
                  <Icon className="w-7 h-7" style={{ color: b.color }} />
                </div>
                <h3 className="font-heading font-extrabold text-lg text-[#0f2249] mb-2">{b.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{b.text}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] rounded-3xl p-8 md:p-10 text-center shadow-xl">
          <div className="flex items-center justify-center gap-1 mb-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="w-6 h-6 text-white fill-white" />
            ))}
          </div>
          <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-white mb-2">
            ¿Listo para llevar PETFAST a tu clínica?
          </h3>
          <p className="text-white/80 text-base mb-6 max-w-xl mx-auto">
            Déjanos tus datos y un asesor de Bimeda te contactará con toda la información.
          </p>
          <button
            onClick={onCTA}
            className="min-h-[56px] px-10 rounded-full bg-white text-[#0f2249] font-heading font-extrabold text-lg shadow-xl hover:scale-105 transition-transform inline-flex items-center gap-2"
          >
            QUIERO LLEVAR PETFAST A MI CLÍNICA <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}