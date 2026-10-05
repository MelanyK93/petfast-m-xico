import React from "react";
import { PRODUCTS, IMAGES } from "./productsData";

export default function MascotFamily({ onSelectProduct, onSelectPet, onStartQuiz }) {
  return (
    <section id="familia" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* 5 iconos de productos */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-20">
          {PRODUCTS.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelectProduct(p.id)}
              className="group w-[42%] sm:w-[28%] md:w-[17%] max-w-[180px]"
            >
              <img
                src={p.iconBadge}
                alt={p.name}
                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2 drop-shadow-md"
              />
            </button>
          ))}
        </div>

        {/* ELIGE A TU COMPAÑERO: imagen izquierda, botones derecha */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          {/* Imagen a la izquierda */}
          <div className="text-center md:text-left flex-shrink-0">
            <img
              src={IMAGES.eligeTuCompanero}
              alt="Elige a tu compañero"
              className="w-full max-w-[400px] h-auto object-contain"
            />
          </div>

          {/* Botones a la derecha */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 flex-1 max-w-2xl w-full">
            <button
              onClick={() => onSelectPet("Perro")}
              className="group relative w-full sm:flex-1 max-w-sm transition-transform hover:scale-105"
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
              className="group relative w-full sm:flex-1 max-w-sm transition-transform hover:scale-105"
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

        {/* Imagen del quiz clickeable */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={onStartQuiz}
            className="group relative w-full max-w-4xl transition-transform hover:scale-[1.02]"
          >
            <img
              src={IMAGES.quizImage}
              alt="Haz el quiz"
              className="w-full h-auto object-contain drop-shadow-lg"
            />
          </button>
        </div>
      </div>
    </section>
  );
}