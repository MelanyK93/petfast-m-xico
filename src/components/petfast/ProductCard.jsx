import React, { useState } from "react";
import { Image } from "@/components/ui/image";
import { Bone, Sparkles, Smile, Moon, Droplet, Check, ChevronDown, ShoppingCart } from "lucide-react";
import useOnlineProducts, { findOnlineProduct } from "@/hooks/useOnlineProducts";

const ICONS = { Bone, Sparkles, Smile, Moon, Droplet };

export default function ProductCard({ product }) {
  const [open, setOpen] = useState(false);
  const Icon = ICONS[product.icon];
  const onlineProducts = useOnlineProducts();
  const online = findOnlineProduct(onlineProducts, product.id);

  return (
    <div
      className="flex-shrink-0 w-[280px] sm:w-[300px] rounded-3xl bg-white shadow-md hover:shadow-xl transition-shadow border border-black/5 overflow-hidden snap-center"
      style={{ borderTop: `6px solid ${product.color}` }}
    >
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: product.colorLight }}
          >
            <Icon className="w-5 h-5" style={{ color: product.color }} />
          </div>
          <span className="text-xs font-bold uppercase tracking-wide" style={{ color: product.color }}>
            {product.tagline}
          </span>
        </div>

        <div className="rounded-xl bg-slate-50 mb-4 overflow-hidden">
          <Image src={product.image} alt={`Caja PETFAST ${product.name}`} className="w-full aspect-square" fittingType="fit" />
        </div>

        <h3 className="font-heading font-extrabold text-lg text-[#1A1A1B] mb-2">{product.name}</h3>
        <ul className="space-y-1.5 mb-3">
          {product.benefits.slice(0, 2).map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
              <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: product.color }} />
              {b}
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-400 mb-4">Sabor: {product.flavor}</p>

        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between text-sm font-bold min-h-[48px] px-4 rounded-xl"
          style={{ color: product.color, backgroundColor: product.colorLight }}
        >
          Más información
          <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>

        {open && (
          <div className="mt-4 space-y-2 text-sm text-slate-600 border-t border-black/5 pt-4">
            <p>
              <span className="font-bold text-[#1A1A1B]">Dosis: </span>
              {product.dose}
            </p>
            <p>
              <span className="font-bold text-[#1A1A1B]">Uso: </span>
              {product.uso}
            </p>
            <p>
              <span className="font-bold text-[#1A1A1B]">Respaldo Bimeda: </span>
              {product.respaldo}
            </p>
          </div>
        )}

        {online && (
          <a
            href={online.url_compra}
            target="_blank"
            rel="noreferrer"
            className="mt-3 w-full flex items-center justify-center gap-2 text-sm font-bold min-h-[48px] px-4 rounded-xl bg-[#F2854D] text-white hover:scale-[1.02] transition-transform"
          >
            <ShoppingCart className="w-4 h-4" /> Comprar en línea
          </a>
        )}
      </div>
    </div>
  );
}