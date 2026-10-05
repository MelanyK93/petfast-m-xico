import React from "react";
import { PRODUCTS, IMAGES } from "./productsData";

export default function MascotFamily({ onSelectProduct, onSelectPet }) {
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

        {/* ELIGE A TU COMPAÑERO */}
        <div className="text-center mb-10">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-[#0a1f44] leading-[1.1] tracking-tight">
            ELIGE A TU<br />COMPAÑERO
          </h2>
          <div className="mx-auto mt-1 h-2.5 w-44 rounded-full bg-[#ff822e]" />
        </div>

        {/* Selector Perro / Gato */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 max-w-3xl mx-auto">
          <button
            onClick={() => onSelectPet("Perro")}
            className="group w-full sm:flex-1 max-w-sm transition-transform hover:scale-105"
          >
            <img
              src={IMAGES.selectorPerro}
              alt="Perro"
              className="w-full h-auto object-contain drop-shadow-lg"
            />
          </button>
          <button
            onClick={() => onSelectPet("Gato")}
            className="group w-full sm:flex-1 max-w-sm transition-transform hover:scale-105"
          >
            <img
              src={IMAGES.selectorGato}
              alt="Gato"
              className="w-full h-auto object-contain drop-shadow-lg"
            />
          </button>
        </div>
      </div>
    </section>
  );
}