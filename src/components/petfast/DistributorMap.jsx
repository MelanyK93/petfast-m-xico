import React from "react";
import { MapPin, ExternalLink, Store } from "lucide-react";
import DistributorLocationsMap from "./DistributorLocationsMap";
import OnlineStores from "./OnlineStores";
import { DISTRIBUTOR_LOCATIONS } from "./distributorsData";

export default function DistributorMap() {
  return (
    <section id="distribuidores" className="scroll-mt-20 py-14 px-4 sm:px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#005CB9] mb-2">
            ✦ Distribuidores
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-3">
            <span className="text-[#F2854D]">
              ¿Dónde conseguir PETFAST?
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Estos son los puntos autorizados donde ya puedes encontrar la línea PETFAST.
          </p>
        </div>

        <DistributorLocationsMap />

        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          {DISTRIBUTOR_LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              className="bg-white rounded-2xl p-5 shadow-md border-2 border-[#F2854D]/15 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F2854D] to-[#7C8AAF] flex items-center justify-center flex-shrink-0">
                  <Store className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading font-extrabold text-lg text-[#0f2249] leading-tight">{loc.name}</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F2854D] mb-1">{loc.city}</p>
                  <p className="text-sm text-slate-500 leading-snug">{loc.address}</p>
                  <a
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-[#0f2249] hover:text-[#F2854D] transition-colors"
                  >
                    <MapPin className="w-4 h-4" /> Ver en Google Maps <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <OnlineStores />

        <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#7C8AAF]/10 to-[#F2854D]/10 p-4 text-center text-sm text-slate-500 font-semibold">
          📍 Próximamente más distribuidores en tu ciudad.
        </div>
      </div>
    </section>
  );
}