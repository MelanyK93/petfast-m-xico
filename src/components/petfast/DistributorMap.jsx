import React, { useState } from "react";
import { MapPin, Navigation, Clock, Phone, Search, Store } from "lucide-react";

const DISTRIBUTORS = [
  {
    name: "Veterinaria San Rafael",
    address: "Av. Insurgentes Sur 1234, Col. Del Valle, CDMX",
    phone: "(55) 1234-5678",
    hours: "Lun a Sáb · 9:00 - 20:00",
    cp: "03100",
  },
];

export default function DistributorMap() {
  const [postalCode, setPostalCode] = useState("");
  const [searched, setSearched] = useState(false);
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(postalCode)) return;
    setSearched(true);
    setResults(DISTRIBUTORS);
  };

  return (
    <section id="distribuidores" className="scroll-mt-20 py-14 px-4 sm:px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#F2854D] mb-2">
            ✦ Distribuidores
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-3">
            <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
              ¿Dónde conseguir PETFAST?
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Busca tu código postal y encuentra a los distribuidores autorizados más cercanos.
          </p>
        </div>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-8">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7C8AAF]" />
              <input
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, "").slice(0, 5))}
                placeholder="Código postal (5 dígitos)"
                className="w-full min-h-[56px] pl-12 pr-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={postalCode.length !== 5}
              className="min-h-[56px] px-8 rounded-2xl text-white font-heading font-extrabold shadow-lg disabled:opacity-40 transition-opacity flex items-center gap-2"
              style={{ background: "linear-gradient(90deg,#F2854D,#7C8AAF)" }}
            >
              <Search className="w-5 h-5" /> Buscar
            </button>
          </div>
        </form>

        {/* Results */}
        {searched && results.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm font-bold text-slate-500 text-center mb-4">
              ✅ Distribuidores autorizados cerca de ti:
            </p>
            {results.map((d, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 shadow-lg border-2 border-[#F2854D]/20 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F2854D] to-[#7C8AAF] flex items-center justify-center flex-shrink-0">
                    <Store className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-heading font-extrabold text-xl text-[#0f2249]">{d.name}</h3>
                </div>
                <div className="grid sm:grid-cols-3 gap-3 text-sm text-slate-600">
                  <p className="flex items-start gap-2">
                    <Navigation className="w-4 h-4 text-[#7C8AAF] mt-0.5 flex-shrink-0" />
                    {d.address}
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#7C8AAF]" />
                    {d.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#7C8AAF]" />
                    {d.hours}
                  </p>
                </div>
              </div>
            ))}
            <div className="bg-gradient-to-br from-[#7C8AAF]/10 to-[#F2854D]/10 rounded-2xl p-4 text-center text-sm text-slate-500 font-semibold">
              📍 Próximamente más distribuidores en tu ciudad.
            </div>
          </div>
        )}

        {/* Empty state before search */}
        {!searched && (
          <div className="text-center py-10">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#7C8AAF]/10 to-[#F2854D]/10 flex items-center justify-center mb-4">
              <Search className="w-10 h-10 text-[#7C8AAF]" />
            </div>
            <p className="text-slate-400 font-semibold">
              Ingresa tu código postal para encontrar distribuidores cercanos.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}