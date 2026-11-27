import React from "react";
import { PRODUCTS, IMAGES } from "./productsData";
import { ArrowRight, X, Check, ShoppingCart } from "lucide-react";
import useOnlineProducts, { findOnlineProduct } from "@/hooks/useOnlineProducts";

export default function ProductModal({ productId, onClose, onSelectCoupon }) {
  const onlineProducts = useOnlineProducts();
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return null;
  const online = findOnlineProduct(onlineProducts, product.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a1f44]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl relative overflow-visible max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors z-20"
          aria-label="Cerrar"
        >
          <X className="w-5 h-5 text-slate-600" />
        </button>

        {/* Circular icon at top-left, overlapping border */}
        <div
          className="absolute -top-6 -left-6 w-16 h-16 rounded-full flex items-center justify-center shadow-lg z-20"
          style={{ backgroundColor: product.color }}
        >
          <img src={product.iconBadge} alt={product.name} className="w-10 h-10 object-contain" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
          {/* Left: product image + badge */}
          <div
            className="relative flex items-center justify-center p-8 sm:p-10 min-h-[280px]"
            style={{ backgroundColor: product.colorLight }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-[200px] h-auto object-contain drop-shadow-2xl"
            />
            {/* Badge 1 lámina al día */}
            <div className="absolute bottom-4 left-4 bg-[#F1C40F] text-[#0a1f44] px-3 py-1.5 rounded-lg text-center shadow-md">
              <p className="text-xs font-extrabold leading-tight">1 LÁMINA AL DÍA</p>
              <p className="text-[10px] font-semibold leading-tight">CUALQUIER TAMAÑO</p>
            </div>
          </div>

          {/* Right: info */}
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <h3 className="font-heading text-2xl font-extrabold mb-1" style={{ color: product.color }}>
              {product.name.toUpperCase()}
            </h3>
            <p className="text-sm font-semibold text-[#0a1f44] mb-4">{product.tagline}</p>

            <ul className="space-y-2.5 mb-5">
              {product.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#0a1f44]">
                  <span className="w-5 h-5 rounded-full bg-[#F2854D] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="border-t border-slate-100 pt-3">
              <p className="text-sm font-bold text-[#0a1f44]">Cuidado diario perros y gatos.</p>
              <p className="text-xs text-slate-500 mt-1">{product.uso}</p>
            </div>

            <button
              onClick={() => onSelectCoupon(product.id)}
              className="mt-5 w-full min-h-[48px] rounded-full text-white font-heading font-extrabold shadow-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
              style={{ background: `linear-gradient(90deg, ${product.color}, #F2854D)` }}
            >
              Quiero este producto <ArrowRight className="w-5 h-5" />
            </button>

            {online && (
              <a
                href={online.url_compra}
                target="_blank"
                rel="noreferrer"
                className="mt-2 w-full min-h-[48px] rounded-full border-2 border-[#F2854D] text-[#F2854D] font-heading font-extrabold flex items-center justify-center gap-2 hover:bg-[#F2854D]/10 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" /> Comprar en línea
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}