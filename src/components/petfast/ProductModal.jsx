import React from "react";
import { PRODUCTS } from "./productsData";
import { ArrowRight, X } from "lucide-react";

export default function ProductModal({ productId, onClose, onSelectCoupon }) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-6" style={{ backgroundColor: product.colorLight }}>
          <button
            onClick={onClose}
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
            onClick={() => onSelectCoupon(product.id)}
            className="w-full min-h-[52px] rounded-full text-white font-heading font-extrabold shadow-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
            style={{ background: `linear-gradient(90deg, ${product.color}, #f98c56)` }}
          >
            Quiero este producto <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}