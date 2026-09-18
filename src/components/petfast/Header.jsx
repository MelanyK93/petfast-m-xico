import React, { useState } from "react";
import { Menu, X, PawPrint, Stethoscope } from "lucide-react";
import { IMAGES } from "./productsData";

const NAV_LINKS = [
  { label: "Productos", id: "productos" },
  { label: "Beneficios", id: "beneficios" },
  { label: "Testimonios", id: "testimonios" },
  { label: "Veterinarios", id: "veterinarios" },
  { label: "Contacto", id: "cupon" },
];

const HEADER_VIDEO = "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/700ad1344_MicrosoftTeams-video.mp4";

export default function Header({ mode, setMode, scrollToId }) {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header className="relative z-40">
      <div className="w-full bg-black">
        <video
          src={HEADER_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-[40vh] max-h-[420px] object-cover"
        />
      </div>

      <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-heading font-extrabold text-[#E4002B] text-lg tracking-tight">Bimeda</span>
            <span className="h-6 w-px bg-black/10" />
            <img src={IMAGES.logo} alt="PETFAST" className="h-9 w-auto" />
          </div>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="text-sm font-medium text-[#1A1A1B]/80 hover:text-[#005CB9] transition-colors"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center bg-slate-100 rounded-full p-1 text-xs font-semibold">
              <button
                onClick={() => setMode("b2c")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-all ${
                  mode === "b2c" ? "bg-white shadow text-[#005CB9]" : "text-slate-500"
                }`}
              >
                <PawPrint className="w-3.5 h-3.5" /> Dueño
              </button>
              <button
                onClick={() => setMode("b2b")}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-all ${
                  mode === "b2b" ? "bg-white shadow text-[#E4002B]" : "text-slate-500"
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5" /> Veterinario
              </button>
            </div>
            <button
              onClick={() => go("cupon")}
              className="ml-2 min-h-[48px] px-5 rounded-full text-white text-sm font-bold shadow-md hover:shadow-lg transition-shadow"
              style={{ background: "linear-gradient(90deg,#005CB9,#F39200)" }}
            >
              Quiero mi cupón
            </button>
          </div>

          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Abrir menú">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden bg-white border-t border-black/5 px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <button key={l.id} onClick={() => go(l.id)} className="text-left text-sm font-medium text-[#1A1A1B]">
                {l.label}
              </button>
            ))}
            <button
              onClick={() => go("cupon")}
              className="min-h-[48px] px-5 rounded-full text-white text-sm font-bold"
              style={{ background: "linear-gradient(90deg,#005CB9,#F39200)" }}
            >
              Quiero mi cupón
            </button>
          </div>
        )}
      </div>
    </header>
  );
}