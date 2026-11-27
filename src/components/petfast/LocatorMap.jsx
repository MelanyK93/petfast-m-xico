import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { coordsOf, fullAddress, telHref } from "./geo";

const PIN_ICON = L.divIcon({
  className: "",
  html: '<span style="display:block;width:16px;height:16px;background:#F2854D;border:2px solid #fff;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 8px rgba(15,34,73,0.45)"></span>',
  iconSize: [20, 20],
  iconAnchor: [10, 20],
  popupAnchor: [0, -18],
});

const USER_ICON = L.divIcon({
  className: "",
  html: '<span style="display:block;width:16px;height:16px;background:#005CB9;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 8px rgba(15,34,73,0.45)"></span>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const DEFAULT_CENTER = [23.6345, -102.5528];

function MapFocus({ center }) {
  const map = useMap();

  useEffect(() => {
    if (!center) return;
    map.setView(center, 12, { animate: true });
  }, [center, map]);

  return null;
}

export default function LocatorMap({ distributors, center, userLocation }) {
  return (
    <div className="relative z-0 rounded-3xl overflow-hidden shadow-xl border-2 border-[#F2854D]/20">
      <MapContainer
        center={center || DEFAULT_CENTER}
        zoom={center ? 11 : 5}
        scrollWheelZoom={false}
        className="h-[320px] sm:h-[420px] lg:h-[520px] w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {distributors.map((d) => {
          const coords = coordsOf(d);
          if (!coords) return null;
          return (
            <Marker key={d.id} position={coords} icon={PIN_ICON}>
              <Popup>
                <div className="min-w-[190px]">
                  <p className="font-heading font-extrabold text-base text-[#0f2249] mb-0.5">{d.nombre}</p>
                  {d.sucursal && (
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#F2854D] mb-1">
                      {d.sucursal}
                    </p>
                  )}
                  <p className="text-xs text-slate-500 mb-1.5">{fullAddress(d)}</p>
                  {d.telefono && (
                    <a href={telHref(d.telefono)} className="text-xs font-bold !text-[#005CB9]">
                      Tel. {d.telefono}
                    </a>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
        {userLocation && <Marker position={userLocation} icon={USER_ICON} />}
        <MapFocus center={center} />
      </MapContainer>
    </div>
  );
}