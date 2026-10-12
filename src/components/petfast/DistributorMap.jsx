import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin, Navigation, Clock, Phone } from "lucide-react";

const petfastIcon = L.divIcon({
  html: `<div style="
    width: 38px;
    height: 38px;
    background: linear-gradient(135deg, #F2854D, #7C8AAF);
    border-radius: 50% 50% 50% 0;
    transform: rotate(-45deg);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 12px rgba(242,133,77,0.5);
    border: 2px solid white;
  "><span style="transform: rotate(45deg); font-size: 15px;">🐾</span></div>`,
  className: "",
  iconSize: [38, 38],
  iconAnchor: [19, 38],
  popupAnchor: [0, -34],
});

const DISTRIBUTORS = [
  {
    name: "Veterinaria San Rafael",
    address: "Av. Insurgentes Sur 1234, Col. Del Valle, CDMX",
    phone: "(55) 1234-5678",
    hours: "Lun a Sáb · 9:00 - 20:00",
    lat: 19.3707,
    lng: -99.1689,
  },
];

export default function DistributorMap() {
  return (
    <section id="distribuidores" className="scroll-mt-20 py-14 px-4 sm:px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#F2854D] mb-2">
            ✦ Distribuidores
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-3">
            <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
              ¿Dónde conseguir PETFAST?
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Acércate a nuestras veterinarias aliadas y pregunta por la línea PETFAST.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Map */}
          <div className="md:col-span-2 rounded-3xl overflow-hidden shadow-xl border-2 border-slate-100" style={{ height: "450px" }}>
            <MapContainer
              center={[19.3707, -99.1689]}
              zoom={13}
              style={{ height: "100%", width: "100%" }}
              scrollWheelZoom={false}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenStreetMap'
              />
              {DISTRIBUTORS.map((d, i) => (
                <Marker key={i} position={[d.lat, d.lng]} icon={petfastIcon}>
                  <Popup>
                    <div style={{ fontFamily: "Fredoka, sans-serif" }}>
                      <strong style={{ color: "#F2854D", fontSize: "14px" }}>{d.name}</strong>
                      <br />
                      <span style={{ fontSize: "12px", color: "#666" }}>{d.address}</span>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* Distributor info card */}
          <div className="flex flex-col gap-4">
            {DISTRIBUTORS.map((d, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 shadow-lg border-2 border-[#F2854D]/20">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F2854D] to-[#7C8AAF] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-heading font-extrabold text-lg text-[#0f2249]">{d.name}</h3>
                </div>
                <div className="space-y-2 text-sm text-slate-600">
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
        </div>
      </div>
    </section>
  );
}