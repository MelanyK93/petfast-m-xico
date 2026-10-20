import React from "react";
import { MapPin, ExternalLink, Store } from "lucide-react";

export default function DistributorCard({ loc }) {
  return (
    <div className="h-full bg-white rounded-2xl p-5 shadow-md border-2 border-[#F2854D]/15 hover:shadow-lg transition-shadow">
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
  );
}