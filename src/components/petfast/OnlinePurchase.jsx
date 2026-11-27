import React from "react";
import { Image } from "@/components/ui/image";
import { ShoppingCart, ExternalLink, Truck } from "lucide-react";
import useOnlineProducts from "@/hooks/useOnlineProducts";
import { PRODUCTS } from "./productsData";

function productFor(item) {
  const name = String(item.producto || "").toLowerCase();
  return PRODUCTS.find((p) => name.includes(p.id.toLowerCase()));
}

export default function OnlinePurchase() {
  const products = useOnlineProducts();
  if (!products.length) return null;

  const store = products[0].tienda || "Farmacia Veterinaria San Bernardo";

  return (
    <section id="compra-en-linea" className="scroll-mt-20 py-14 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#005CB9] mb-2">
            ✦ Compra en línea
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-3">
            <span className="text-[#F2854D]">Compra PETFAST en línea</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto">
            Envío a todo México a través de {store}, distribuidor autorizado.
          </p>
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#005CB9] bg-[#005CB9]/8 px-4 py-2 rounded-full mt-4">
            <Truck className="w-4 h-4" /> La tienda muestra precio y disponibilidad al abrir el enlace.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((item) => {
            const product = productFor(item);
            return (
              <div
                key={item.id}
                className="rounded-3xl bg-white shadow-md border border-black/5 overflow-hidden flex flex-col"
                style={{ borderTop: `5px solid ${product?.color || "#F2854D"}` }}
              >
                <div className="bg-slate-50">
                  {product && (
                    <Image
                      src={product.image}
                      alt={`PETFAST ${item.producto}`}
                      className="w-full aspect-square"
                      fittingType="fit"
                    />
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-heading font-extrabold text-lg text-[#0f2249] leading-tight">
                    {item.producto}
                  </h3>
                  {item.beneficio && (
                    <p className="text-xs font-bold uppercase tracking-wide mt-1 mb-2" style={{ color: product?.color || "#F2854D" }}>
                      {item.beneficio}
                    </p>
                  )}
                  {item.tienda && <p className="text-xs text-slate-400 mb-4">{item.tienda}</p>}
                  <a
                    href={item.url_compra}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-full bg-[#F2854D] text-white text-sm font-bold shadow-md hover:scale-[1.02] transition-transform"
                  >
                    <ShoppingCart className="w-4 h-4" /> Comprar <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}