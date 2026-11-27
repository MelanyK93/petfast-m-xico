import React from "react";
import { PRODUCTS, IMAGES } from "./productsData";

const PRODUCT_CARDS = {
  Mobility: IMAGES.boxMobility,
  Multivitamin: IMAGES.boxMultivitamin,
  Dental: IMAGES.boxDental,
  Calming: IMAGES.boxCalming,
  Omega: IMAGES.boxOmega,
};

const PRODUCT_ORDER = ["Mobility", "Dental", "Multivitamin", "Calming", "Omega"];

export default function InteractiveProducts({ onShowProduct }) {
  const orderedProducts = PRODUCT_ORDER.map((id) => PRODUCTS.find((p) => p.id === id));

  return (
    <section id="productos" className="scroll-mt-20 py-4 sm:py-8 px-0 sm:px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-2">
            <span className="text-[#F2854D]">La línea PETFAST</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto px-4">
            Toca cada producto para conocer sus beneficios y cómo usarlo.
          </p>
        </div>

        {/* Los 5 productos en una sola línea */}
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto sm:overflow-visible px-3 sm:px-0 pb-2">
          {orderedProducts.map((p) => (
            <button
              key={p.id}
              onClick={() => onShowProduct(p.id)}
              className="flex-1 min-w-[104px] sm:min-w-0 flex items-center justify-center transition-transform duration-300 hover:scale-105"
            >
              <img
                src={PRODUCT_CARDS[p.id]}
                alt={p.name}
                className="w-full h-auto object-contain drop-shadow-xl"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}