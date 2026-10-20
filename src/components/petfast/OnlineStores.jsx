import React from "react";
import { ShoppingCart, ExternalLink } from "lucide-react";
import { ONLINE_STORES } from "./distributorsData";

export default function OnlineStores() {
  return (
    <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-md border-2 border-[#F2854D]/20 text-center">
      <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-[#005CB9] mb-2">
        ✦ Compra en línea
      </span>
      <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0f2249] mb-2">
        Surte tu clínica en línea
      </h3>
      <p className="text-slate-500 max-w-xl mx-auto mb-5">
        Distritovet atiende exclusivamente a médicos veterinarios y negocios del sector. Compra la línea PETFAST al
        mayoreo con entrega a domicilio.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {ONLINE_STORES.map((store) => (
          <a
            key={store.id}
            href={store.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 min-h-[52px] px-7 rounded-full text-white font-heading font-extrabold text-base shadow-md hover:scale-105 transition-transform"
            style={{ backgroundColor: "#F2854D" }}
          >
            <ShoppingCart className="w-5 h-5" /> Comprar en {store.name} <ExternalLink className="w-4 h-4" />
          </a>
        ))}
      </div>
    </div>
  );
}