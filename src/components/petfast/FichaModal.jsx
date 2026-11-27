import React from "react";
import { X } from "lucide-react";
import { FICHAS } from "./fichasData";

export default function FichaModal({ product, onClose }) {
  const ficha = FICHAS[product.id];
  if (!ficha) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start sm:items-center justify-center p-3 sm:p-6 bg-[#0a1f44]/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-5xl shadow-2xl relative my-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: product.colorLight }}
            >
              <img src={product.iconBadge} alt={product.name} className="w-6 h-6 object-contain" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-base sm:text-lg leading-tight" style={{ color: product.color }}>
                {product.name}
              </h3>
              <p className="text-[11px] text-slate-500">Ficha técnica · Uso veterinario</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors flex-shrink-0"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        <div className="p-2 sm:p-4">
          <img
            src={ficha.image}
            alt={`Ficha técnica ${product.name}`}
            className="w-full h-auto rounded-2xl"
          />
        </div>
      </div>
    </div>
  );
}