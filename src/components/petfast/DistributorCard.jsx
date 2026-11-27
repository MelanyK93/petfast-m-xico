import React from "react";
import { MapPin, MessageCircle, ShoppingCart, Navigation, Phone, Store } from "lucide-react";
import { fullAddress, telHref, directionsHref, waHref } from "./geo";

const BTN = "inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-full text-xs font-bold transition-transform hover:scale-[1.03]";

export default function DistributorCard({ distributor: d, distance }) {
  const address = fullAddress(d);
  const tel = telHref(d.telefono);
  const directions = directionsHref(d);
  const whatsapp = waHref(d);

  return (
    <div className="h-full bg-white rounded-2xl p-4 sm:p-5 shadow-md border-2 border-[#F2854D]/15 flex flex-col">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F2854D] to-[#7C8AAF] flex items-center justify-center flex-shrink-0">
          <Store className="w-5 h-5 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-heading font-extrabold text-base text-[#0f2249] leading-tight">{d.nombre}</h3>
          {d.sucursal && (
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#F2854D] mt-0.5">{d.sucursal}</p>
          )}
        </div>
        {distance != null && (
          <span className="text-[11px] font-bold bg-slate-100 text-[#0f2249] px-2 py-1 rounded-full whitespace-nowrap">
            a {distance < 1 ? "menos de 1" : Math.round(distance)} km
          </span>
        )}
      </div>

      {address && (
        <p className="flex items-start gap-1.5 text-sm text-slate-500 leading-snug mb-2">
          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-400" />
          <span>{address}</span>
        </p>
      )}

      {tel && (
        <a href={tel} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f2249] hover:text-[#F2854D] mb-3">
          <Phone className="w-4 h-4" /> {d.telefono}
        </a>
      )}

      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {directions && (
          <a
            href={directions}
            target="_blank"
            rel="noreferrer"
            className={`${BTN} bg-[#0f2249] text-white`}
          >
            <Navigation className="w-4 h-4" /> Cómo llegar
          </a>
        )}
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className={`${BTN} bg-[#25D366] text-white`}
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
        )}
        {d.tienda_online_url && (
          <a
            href={d.tienda_online_url}
            target="_blank"
            rel="noreferrer"
            className={`${BTN} bg-[#F2854D] text-white`}
          >
            <ShoppingCart className="w-4 h-4" /> Comprar en línea
          </a>
        )}
      </div>
    </div>
  );
}