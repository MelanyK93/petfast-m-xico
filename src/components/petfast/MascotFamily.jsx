import React from "react";
import { PRODUCTS, IMAGES } from "./productsData";

export default function MascotFamily({ onShowProduct, onSelectPet, onStartQuiz }) {
  return (
    <section id="familia" className="scroll-mt-20 py-6 md:py-10 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* 5 iconos de productos - grandes y flotantes */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-3 md:gap-4 mb-4 md:mb-10 items-end">
          {PRODUCTS.map((p, i) => (
            <div
              key={p.id}
              className="animate-petfast-float-sm flex justify-center w-[44%] sm:w-auto sm:flex-1"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <button
                onClick={() => onShowProduct(p.id)}
                className="group block w-full max-w-[235px] transition-transform duration-300 hover:scale-110"
              >
                <img
                  src={p.iconBadge}
                  alt={p.name}
                  className="w-full h-auto object-contain drop-shadow-xl"
                />
              </button>
            </div>
          ))}
        </div>

        {/* ELIGE A TU COMPAÑERO: imagen izquierda, botones derecha */}
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-16">
          <div className="text-center md:text-left flex-shrink-0">
            <img
              src={IMAGES.eligeTuCompanero}
              alt="Elige a tu compañero"
              className="w-full max-w-[280px] md:max-w-[400px] h-auto object-contain"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-8 flex-1 max-w-2xl w-full">
            <button
              onClick={() => onSelectPet("Perro")}
              className="group relative w-[80%] sm:flex-1 max-w-[220px] sm:max-w-sm transition-transform hover:scale-105 -my-1 sm:my-0"
            >
              <img
                src={IMAGES.selectorPerroBlanco}
                alt="Perro"
                className="w-full h-auto object-contain drop-shadow-md transition-opacity duration-200 group-hover:opacity-0"
              />
              <img
                src={IMAGES.selectorPerroAzul}
                alt="Perro"
                className="absolute inset-0 w-full h-full object-contain drop-shadow-md opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            </button>
            <button
              onClick={() => onSelectPet("Gato")}
              className="group relative w-[80%] sm:flex-1 max-w-[220px] sm:max-w-sm transition-transform hover:scale-105 -my-1 sm:my-0"
            >
              <img
                src={IMAGES.selectorGatoBlanco}
                alt="Gato"
                className="w-full h-auto object-contain drop-shadow-md transition-opacity duration-200 group-hover:opacity-0"
              />
              <img
                src={IMAGES.selectorGatoAzul}
                alt="Gato"
                className="absolute inset-0 w-full h-full object-contain drop-shadow-md opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}