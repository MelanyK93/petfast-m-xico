import React, { useMemo, useState } from "react";
import DistributorLocationsMap from "./DistributorLocationsMap";
import DistributorCarousel from "./DistributorCarousel";
import OnlineStores from "./OnlineStores";
import { DISTRIBUTOR_LOCATIONS, DISTRIBUTOR_REGIONS } from "./distributorsData";

const REGION_FILTERS = ["Todos", ...DISTRIBUTOR_REGIONS];

export default function DistributorMap() {
  const [region, setRegion] = useState("Todos");

  const locations = useMemo(
    () => (region === "Todos" ? DISTRIBUTOR_LOCATIONS : DISTRIBUTOR_LOCATIONS.filter((loc) => loc.region === region)),
    [region]
  );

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
        </div>

        <div className="rounded-3xl bg-white p-5 sm:p-6 shadow-md border-2 border-[#F2854D]/15 mb-5">
          <p className="font-heading font-extrabold text-xl sm:text-2xl text-[#0f2249] text-center mb-1">
            ¿Dónde vives?
          </p>
          <p className="text-sm sm:text-base text-slate-500 text-center mb-4">
            Elige tu estado y te mostramos los puntos autorizados más cercanos.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {REGION_FILTERS.map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={`min-h-[44px] px-5 rounded-full font-heading font-extrabold text-sm sm:text-base transition-colors ${
                  region === r
                    ? "bg-[#F2854D] text-white shadow-md"
                    : "bg-slate-100 text-[#0f2249] hover:bg-[#F2854D]/15"
                }`}
              >
                {r === "Todos" ? "Todos los estados" : r}
              </button>
            ))}
          </div>
        </div>

        <DistributorLocationsMap locations={locations} />

        <DistributorCarousel locations={locations} />

        <OnlineStores />

        <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#7C8AAF]/10 to-[#F2854D]/10 p-4 text-center text-sm text-slate-500 font-semibold">
          📍 Próximamente más distribuidores en tu ciudad.
        </div>
      </div>
    </section>
  );
}