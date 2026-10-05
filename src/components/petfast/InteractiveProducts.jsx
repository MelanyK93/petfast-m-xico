import React from "react";
import { PRODUCTS, IMAGES } from "./productsData";
import { ArrowRight } from "lucide-react";

const PRODUCT_CARDS = {
  Mobility: IMAGES.productCardMobility,
  Multivitamin: IMAGES.productCardMultivitamin,
  Dental: IMAGES.productCardDental,
  Calming: IMAGES.productCardCalming,
  Omega: IMAGES.productCardOmega,
};

const PRODUCT_ORDER = ["Mobility", "Dental", "Multivitamin", "Calming", "Omega"];

export default function InteractiveProducts({ onShowProduct }) {
  const orderedProducts = PRODUCT_ORDER.map((id) => PRODUCTS.find((p) => p.id === id));

  return (
    <section id="productos" className="scroll-mt-20 py-8 px-4 sm:px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-2">
            <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
              La línea PETFAST
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Toca cada producto para conocer sus beneficios y cómo usarlo.
          </p>
        </div>

        {/* Grid de 2 por fila, pegadas sin espacio */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-0 gap-y-20 sm:gap-y-28">
          {orderedProducts.map((p, i) => (
            <div key={p.id} className="overflow-hidden">
              <button
                onClick={() => onShowProduct(p.id)}
                className="group relative w-full flex items-center justify-center hover:scale-[1.02] transition-transform duration-300"
              >
                <img
                  src={PRODUCT_CARDS[p.id]}
                  alt={p.name}
                  className="w-full h-auto object-cover drop-shadow-xl scale-110"
                />
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <span className="text-white text-sm font-bold bg-[#0a1f44]/80 px-5 py-2.5 rounded-full flex items-center gap-2 whitespace-nowrap">
                    Ver más <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </div>
          ))}
          {/* Badge 1 lámina al día al final, junto a Omega */}
          <div className="flex items-center justify-center p-6 bg-white">
            <img
              src={IMAGES.laminaAlDia}
              alt="1 lámina al día"
              className="w-full max-w-sm h-auto object-contain drop-shadow-xl animate-petfast-float"
            />
          </div>
        </div>
      </div>
    </section>
  );
}