import React, { useEffect, useMemo, useState } from "react";
import { base44 } from "@/api/base44Client";
import DistributorSearch from "./DistributorSearch";
import LocatorMap from "./LocatorMap";
import DistributorCard from "./DistributorCard";
import { coordsOf, distanceKm } from "./geo";
import { PETFAST_ONLINE_URL } from "./distributorsData";
import { ShoppingCart, ExternalLink } from "lucide-react";

const NEARBY_KM = 80;

export default function DistributorMap() {
  const [distributors, setDistributors] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  const [anchor, setAnchor] = useState(null);
  const [center, setCenter] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [noZone, setNoZone] = useState(false);
  const [locating, setLocating] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    base44.entities.Distribuidor.filter({ activo: true }, { limit: 200 }).then((page) => {
      setDistributors(page.items);
      setLoaded(true);
    });
  }, []);

  const items = useMemo(() => {
    const list = distributors.filter((d) => coordsOf(d));
    if (!anchor) return list.map((d) => ({ d, dist: null }));
    return list
      .map((d) => ({ d, dist: distanceKm(anchor, coordsOf(d)) }))
      .sort((a, b) => a.dist - b.dist);
  }, [distributors, anchor]);

  const search = () => {
    const q = query
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
    if (!q) {
      setAnchor(null);
      setCenter(null);
      setNoZone(false);
      setMessage("");
      return;
    }
    const matches = distributors.filter(
      (d) =>
        coordsOf(d) &&
        [d.ciudad, d.estado, d.codigo_postal, d.colonia, d.sucursal, d.nombre].some((f) =>
          String(f || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .includes(q)
        )
    );
    if (matches.length) {
      const point = coordsOf(matches[0]);
      setAnchor(point);
      setCenter(point);
      setNoZone(false);
      setUserLocation(null);
      setMessage(
        `${matches.length} ${matches.length === 1 ? "distribuidor" : "distribuidores"} en “${query.trim()}”, del más cercano al más lejano.`
      );
    } else {
      setAnchor(null);
      setCenter(null);
      setUserLocation(null);
      setNoZone(true);
      setMessage("");
    }
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setNoZone(true);
      setMessage("Tu navegador no permite geolocalización. Busca por ciudad o código postal.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const point = [pos.coords.latitude, pos.coords.longitude];
        const near = distributors.filter((d) => {
          const c = coordsOf(d);
          return c && distanceKm(point, c) <= NEARBY_KM;
        });
        setUserLocation(point);
        setAnchor(point);
        setCenter(point);
        setNoZone(near.length === 0);
        setMessage(
          near.length
            ? "Estos son los distribuidores autorizados más cercanos a tu ubicación."
            : ""
        );
        setLocating(false);
      },
      () => {
        setLocating(false);
        setMessage("No pudimos obtener tu ubicación. Busca por ciudad o código postal.");
      },
      { timeout: 10000 }
    );
  };

  return (
    <section id="distribuidores" className="scroll-mt-20 py-14 px-4 sm:px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#005CB9] mb-2">
            ✦ Distribuidores
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-3">
            <span className="text-[#F2854D]">Encuentra tu distribuidor PETFAST</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto">
            Puntos autorizados donde puedes conseguir la línea PETFAST. Busca por ciudad, estado o código postal.
          </p>
        </div>

        <DistributorSearch
          value={query}
          onChange={setQuery}
          onSubmit={search}
          onUseLocation={useMyLocation}
          locating={locating}
        />

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-2xl bg-white p-4 shadow-md border-2 border-[#F2854D]/15">
          <p className="text-sm font-semibold text-[#0f2249] text-center sm:text-left">
            ¿Prefieres no salir de casa? Compra PETFAST en línea con envío a todo México.
          </p>
          <a
            href={PETFAST_ONLINE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#F2854D] text-white text-sm font-bold shadow-md hover:scale-[1.02] transition-transform whitespace-nowrap"
          >
            <ShoppingCart className="w-4 h-4" /> Compra PETFAST en línea <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {message && <p className="text-sm font-semibold text-[#0f2249] text-center mt-4">{message}</p>}

        {noZone && (
          <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#F2854D]/12 to-[#005CB9]/12 border border-[#F2854D]/25 p-5 text-center">
            <p className="text-sm sm:text-base font-semibold text-[#0f2249] mb-3">
              Aún no tenemos un distribuidor en tu zona, pero puedes comprar PETFAST en línea con envío a todo México.
            </p>
            <a
              href={PETFAST_ONLINE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#F2854D] text-white text-sm font-bold shadow-md hover:scale-[1.02] transition-transform"
            >
              Comprar en línea
            </a>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mt-5">
          <div className="lg:col-span-3">
            <LocatorMap distributors={distributors} center={center} userLocation={userLocation} />
          </div>

          <div className="lg:col-span-2">
            <div className="flex flex-col gap-3 lg:max-h-[520px] lg:overflow-y-auto lg:pr-1">
              {items.map(({ d, dist }) => (
                <DistributorCard key={d.id} distributor={d} distance={dist} />
              ))}

              {loaded && items.length === 0 && (
                <p className="text-sm text-slate-500 text-center py-8">
                  Aún no hay distribuidores publicados. Puedes comprar PETFAST en línea con envío a todo México.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}