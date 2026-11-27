import React from "react";
import { PRODUCTS } from "./productsData";
import { ArrowRight, X, Check, ShoppingCart } from "lucide-react";
import useOnlineProducts, { findOnlineProduct } from "@/hooks/useOnlineProducts";

export default function ProductModal({ productId, onClose, onSelectCoupon }) {
  const onlineProducts = useOnlineProducts();
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return null;
  const online = findOnlineProduct(onlineProducts, product.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0a1f44]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[2rem] max-w-4xl w-full shadow-2xl relative overflow-hidden max-h-[94vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 shadow-md hover:bg-white flex items-center justify-center transition-colors"
          aria-label="Cerrar"
        >
          <X className="w-5 h-5 text-[#0f2249]" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Mascotas de la línea */}
          <div
            className="relative flex items-center justify-center p-6 sm:p-8 min-h-[240px] md:min-h-[420px]"
            style={{ background: `linear-gradient(160deg, ${product.colorLight} 0%, #ffffff 100%)` }}
          >
            <img
              src={product.mascot}
              alt={`Mascotas PETFAST ${product.name}`}
              className="w-full max-h-[300px] md:max-h-[360px] object-contain drop-shadow-xl"
            />
            <div
              className="absolute bottom-4 left-4 right-4 md:left-6 md:right-auto rounded-2xl px-4 py-2 text-center shadow-md"
              style={{ backgroundColor: product.color }}
            >
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-white leading-tight">
                1 lámina al día · cualquier tamaño
              </p>
            </div>
          </div>

          {/* Información */}
          <div className="p-6 sm:p-9 flex flex-col justify-center">
            <span
              className="text-[11px] font-extrabold uppercase tracking-[0.18em] mb-2"
              style={{ color: product.color }}
            >
              ✦ Línea PETFAST
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold leading-tight mb-1" style={{ color: product.color }}>
              {product.name.toUpperCase()}
            </h3>
            <p className="text-sm font-semibold text-[#0f2249] mb-5">{product.tagline}</p>

            <ul className="space-y-3 mb-6">
              {product.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#0f2249]">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: product.color }}
                  >
                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 mb-6">
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#0f2249] mb-1">
                Modo de uso
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">{product.uso}</p>
            </div>

            <button
              onClick={() => onSelectCoupon(product.id)}
              className="w-full min-h-[50px] rounded-full text-white font-heading font-extrabold shadow-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
              style={{ background: `linear-gradient(90deg, ${product.color}, #F2854D)` }}
            >
              Quiero este producto <ArrowRight className="w-5 h-5" />
            </button>

            {online && (
              <a
                href={online.url_compra}
                target="_blank"
                rel="noreferrer"
                className="mt-2 w-full min-h-[50px] rounded-full border-2 font-heading font-extrabold flex items-center justify-center gap-2 transition-colors hover:bg-slate-50"
                style={{ borderColor: "#F2854D", color: "#F2854D" }}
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