import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Award, GraduationCap, Handshake, ArrowRight, Star } from "lucide-react";

const PRODUCTS_IMAGE = "https://media.base44.com/images/public/6aac1c5e7b793acd1314051e/c54beab08_productospetfast.png";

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
    text: "Experiencia en salud animal global. Un nombre en el que tus clientes ya confían.",
    color: "#7C8AAF",
  },
  {
    icon: GraduationCap,
    title: "Soporte y capacitación",
    text: "Acompañamiento profesional continuo. Te mantenemos al día con toda la línea PETFAST.",
    color: "#1ABC9C",
  },
  {
    icon: Handshake,
    title: "Crecimiento conjunto",
    text: "Una alianza de largo plazo. Crecemos contigo y con tu negocio.",
    color: "#2980B9",
  },
];

export default function BecomeDistributor({ onCTA }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % BENEFITS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const benefit = BENEFITS[current];
  const Icon = benefit.icon;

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
              Lleva PETFAST a tu negocio
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Ofrece a tus pacientes la línea de suplementos más innovadora de Bimeda. Lleva grandes beneficios a tu negocio con láminas de disolución rápida.
          </p>
        </div>

        {/* Carrusel de beneficios */}
        <div className="max-w-md mx-auto mb-10">
          <div className="relative min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="bg-white rounded-3xl p-8 shadow-lg border border-black/5 text-center"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto animate-petfast-float-sm"
                  style={{ backgroundColor: benefit.color + "15" }}
                >
                  <Icon className="w-8 h-8" style={{ color: benefit.color }} />
                </div>
                <h3 className="font-heading font-extrabold text-xl text-[#0f2249] mb-2">{benefit.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{benefit.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-center gap-2 mt-4">
            {BENEFITS.map((b, i) => (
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

        {/* Banner morado con foto de productos */}
        <div className="rounded-3xl p-8 md:p-10 text-center shadow-xl overflow-hidden" style={{ backgroundColor: "#5D2E7C" }}>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="order-2 md:order-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-1 mb-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-6 h-6 text-white fill-white" />
                ))}
              </div>
              <h3 className="font-heading text-2xl md:text-3xl font-extrabold text-white mb-2">
                ¿Listo para llevar PETFAST a tu negocio?
              </h3>
              <p className="text-white/80 text-base mb-6 max-w-xl mx-auto md:mx-0">
                Déjanos tus datos y un asesor de Bimeda te contactará con toda la información.
              </p>
              <button
                onClick={onCTA}
                className="min-h-[56px] px-10 rounded-full bg-white text-[#0f2249] font-heading font-extrabold text-lg shadow-xl hover:scale-105 transition-transform inline-flex items-center gap-2"
              >
                QUIERO LLEVAR PETFAST A MI NEGOCIO <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              <img
                src={PRODUCTS_IMAGE}
                alt="Línea de productos PETFAST"
                className="w-full max-w-md h-auto object-contain drop-shadow-2xl rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}