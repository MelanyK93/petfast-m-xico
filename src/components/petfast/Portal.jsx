import React from "react";
import { PawPrint, Stethoscope, ArrowRight } from "lucide-react";

export default function Portal({ onSelect }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col md:flex-row bg-white">
      <button
        onClick={() => onSelect("b2c")}
        className="group relative flex-1 flex flex-col items-center justify-center text-white overflow-hidden min-h-[50vh]"
        style={{ background: "radial-gradient(circle at 30% 30%, #0E7BD6, #003A78)" }}
      >
        <PawPrint className="w-16 h-16 mb-6 opacity-90 group-hover:scale-110 transition-transform" />
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-2">Mi Mascota</h2>
        <p className="text-white/80 max-w-xs text-center px-6">
          Descubre qué lámina PETFAST es ideal para tu perro o gato.
        </p>
        <span className="mt-6 flex items-center gap-2 text-sm font-bold bg-white/15 px-5 py-3 rounded-full group-hover:bg-white/25 transition-colors min-h-[48px]">
          Empezar el test <ArrowRight className="w-4 h-4" />
        </span>
      </button>

      <button
        onClick={() => onSelect("b2b")}
        className="group relative flex-1 flex flex-col items-center justify-center text-white overflow-hidden min-h-[50vh]"
        style={{ background: "radial-gradient(circle at 70% 30%, #B3001F, #4A0009)" }}
      >
        <Stethoscope className="w-16 h-16 mb-6 opacity-90 group-hover:scale-110 transition-transform" />
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-2">Mi Clínica</h2>
        <p className="text-white/80 max-w-xs text-center px-6">
          Información técnica, muestras y distribución para médicos veterinarios.
        </p>
        <span className="mt-6 flex items-center gap-2 text-sm font-bold bg-white/15 px-5 py-3 rounded-full group-hover:bg-white/25 transition-colors min-h-[48px]">
          Ver información <ArrowRight className="w-4 h-4" />
        </span>
      </button>

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-heading font-extrabold text-xs px-3 py-1.5 rounded-full shadow-lg z-10"
        style={{ background: "linear-gradient(90deg,#005CB9,#F39200)" }}
      >
        PETFAST
      </div>
    </div>
  );
}