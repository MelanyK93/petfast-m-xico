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

export default function InteractiveProducts({ onShowProduct }) {
  return (
    <section id="productos" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-[#0a1f44] mb-3">
            La línea PETFAST
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Toca cada producto para conocer sus beneficios y cómo usarlo.
          </p>
        </div>

        {/* Grid de tarjetas grandes y flotantes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {PRODUCTS.map((p, i) => (
            <div
              key={p.id}
              className="animate-petfast-float"
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              <button
                onClick={() => onShowProduct(p.id)}
                className="group relative w-full aspect-[4/5] rounded-[2rem] overflow-visible flex items-center justify-center hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={PRODUCT_CARDS[p.id]}
                  alt={p.name}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-sm font-bold bg-[#0a1f44]/80 px-5 py-2.5 rounded-full flex items-center gap-2 whitespace-nowrap">
                    Ver más <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}