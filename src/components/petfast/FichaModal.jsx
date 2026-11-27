import React from "react";
import { X } from "lucide-react";
import { FICHAS, SELLOS } from "./fichasData";

export default function FichaModal({ product, onClose }) {
  const ficha = FICHAS[product.id];
  if (!ficha) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start sm:items-center justify-center p-3 sm:p-6 bg-[#0a1f44]/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-3xl shadow-2xl relative my-4"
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

        <div className="p-5 sm:p-7">
          <p className="text-sm text-slate-600 leading-relaxed mb-5">{ficha.description}</p>

          <div className="flex flex-wrap gap-2 mb-5">
            {SELLOS.map((s) => (
              <span
                key={s}
                className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full"
                style={{ color: product.color, backgroundColor: product.colorLight }}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="space-y-3 text-xs text-slate-500">
            <p>
              <span className="font-bold text-[#0f2249]">Ingredientes inactivos:</span> {ficha.inactive}
            </p>
            <p>
              <span className="font-bold text-[#0f2249]">Indicaciones:</span> {ficha.indications}
            </p>
            <p>
              <span className="font-bold text-[#0f2249]">Modo de uso:</span> {product.uso}
            </p>
            <p>
              <span className="font-bold text-[#0f2249]">Presentación:</span> {ficha.presentation}
            </p>
          </div>

          <p className="mt-5 text-[11px] font-semibold text-slate-400">
            Este producto puede administrarse a perros y gatos de cualquier tamaño, raza o edad.
          </p>
        </div>
      </div>
    </div>
  );
}