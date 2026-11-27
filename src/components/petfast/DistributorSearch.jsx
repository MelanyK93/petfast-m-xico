import React from "react";
import { Search, LocateFixed, Loader2 } from "lucide-react";

export default function DistributorSearch({ value, onChange, onSubmit, onUseLocation, locating }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="rounded-3xl bg-white p-4 sm:p-5 shadow-md border-2 border-[#F2854D]/15"
    >
      <p className="font-heading font-extrabold text-lg text-[#0f2249] mb-3">
        Busca por ciudad, estado o código postal
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Ej. Querétaro, Cuernavaca, 03500"
            className="w-full min-h-[48px] pl-11 pr-4 rounded-full bg-slate-50 border border-slate-200 text-sm text-[#0f2249] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F2854D]/40"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="min-h-[48px] px-5 rounded-full bg-[#F2854D] text-white text-sm font-bold shadow-md hover:scale-[1.02] transition-transform"
          >
            Buscar
          </button>
          <button
            type="button"
            onClick={onUseLocation}
            disabled={locating}
            className="min-h-[48px] px-5 rounded-full bg-slate-100 text-[#0f2249] text-sm font-bold hover:bg-slate-200 transition-colors inline-flex items-center gap-2 disabled:opacity-60"
          >
            {locating ? <Loader2 className="w-4 h-4 animate-spin" /> : <LocateFixed className="w-4 h-4" />}
            Usar mi ubicación
          </button>
        </div>
      </div>
    </form>
  );
}