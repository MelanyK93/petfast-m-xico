import React, { useState } from "react";
import { PRODUCTS, IMAGES } from "./productsData";
import { ArrowRight, X } from "lucide-react";

const PRODUCT_CARDS = {
  Mobility: IMAGES.productCardMobility,
  Multivitamin: IMAGES.productCardMultivitamin,
  Dental: IMAGES.productCardDental,
  Calming: IMAGES.productCardCalming,
  Omega: IMAGES.productCardOmega,
};

export default function InteractiveProducts({ onSelectProduct }) {
  const [selected, setSelected] = useState(null);
  const product = selected ? PRODUCTS.find((p) => p.id === selected) : null;

  return (
    <section id="productos" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#0a1f44] mb-3">
            La línea PETFAST
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Toca cada producto para conocer sus beneficios y cómo usarlo.
          </p>
        </div>

        {/* Grid de tarjetas blob interactivas */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {PRODUCTS.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelected(p.id)}
              className="group relative aspect-square rounded-3xl overflow-hidden transition-transform duration-300 hover:scale-105 hover:-rotate-1"
            >
              <img
                src={PRODUCT_CARDS[p.id]}
                alt={p.name}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end justify-center pb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/30 to-transparent rounded-3xl">
                <span className="text-white text-xs font-bold bg-black/50 px-3 py-1.5 rounded-full flex items-center gap-1">
                  Ver más <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal de detalles del producto */}
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header con color del producto */}
            <div className="relative p-6" style={{ backgroundColor: product.colorLight }}>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 flex items-center justify-center hover:bg-white transition-colors"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-4 pr-10">
                <img src={product.image} alt={product.name} className="w-24 h-24 object-contain flex-shrink-0" />
                <div>
                  <h3 className="font-heading text-2xl font-extrabold" style={{ color: product.color }}>
                    {product.name}
                  </h3>
                  <p className="text-slate-600 text-sm">{product.tagline}</p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              <div>
                <h4 className="font-bold text-[#0a1f44] mb-2 text-sm uppercase tracking-wide">Beneficios</h4>
                <ul className="space-y-2">
                  {product.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                        style={{ backgroundColor: product.color }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-bold text-[#0a1f44] mb-1 uppercase tracking-wide text-xs">Sabor</h4>
                  <p className="text-slate-600">{product.flavor}</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#0a1f44] mb-1 uppercase tracking-wide text-xs">Dosis</h4>
                  <p className="text-slate-600">{product.dose}</p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-[#0a1f44] mb-1 uppercase tracking-wide text-xs">Cómo usar</h4>
                <p className="text-slate-600 text-sm">{product.uso}</p>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs text-slate-400 italic">{product.respaldo}</p>
              </div>

              <button
                onClick={() => {
                  setSelected(null);
                  onSelectProduct?.(product.id);
                }}
                className="w-full min-h-[52px] rounded-full text-white font-heading font-extrabold shadow-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                style={{ background: `linear-gradient(90deg, ${product.color}, #f98c56)` }}
              >
                Quiero este producto <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}