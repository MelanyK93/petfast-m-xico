import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { DISTRIBUTOR_LOCATIONS } from "./distributorsData";

const PIN_ICON = L.divIcon({
  className: "",
  html: '<span style="display:block;width:16px;height:16px;background:#F2854D;border:2px solid #fff;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 8px rgba(15,34,73,0.45)"></span>',
  iconSize: [20, 20],
  iconAnchor: [10, 20],
  popupAnchor: [0, -18],
});

const BOUNDS = L.latLngBounds(DISTRIBUTOR_LOCATIONS.map((loc) => [loc.lat, loc.lng]));

export default function DistributorLocationsMap() {
  return (
    <div className="relative z-0 rounded-3xl overflow-hidden shadow-xl border-2 border-[#F2854D]/20">
      <MapContainer
        bounds={BOUNDS}
        boundsOptions={{ padding: [50, 50] }}
        scrollWheelZoom={false}
        className="h-[380px] sm:h-[460px] w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {DISTRIBUTOR_LOCATIONS.map((loc) => (
          <Marker key={loc.id} position={[loc.lat, loc.lng]} icon={PIN_ICON}>
            <Popup>
              <div className="min-w-[180px]">
                <p className="font-heading font-extrabold text-base text-[#0f2249] mb-1">{loc.name}</p>
                <p className="text-xs text-slate-500 mb-2">{loc.address}</p>
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold !text-[#F2854D] underline"
                >
                  Ver en Google Maps
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}