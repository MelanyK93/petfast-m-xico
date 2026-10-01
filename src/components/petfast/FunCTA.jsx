import React from "react";
import { ArrowRight, PawPrint } from "lucide-react";

const PAWS = [
  { top: "8%", left: "8%", size: "w-8 h-8", rotate: "rotate-[15deg]", opacity: "opacity-[0.07]" },
  { top: "15%", left: "80%", size: "w-6 h-6", rotate: "-rotate-[20deg]", opacity: "opacity-[0.06]" },
  { top: "40%", left: "5%", size: "w-10 h-10", rotate: "rotate-[30deg]", opacity: "opacity-[0.08]" },
  { top: "55%", left: "88%", size: "w-7 h-7", rotate: "-rotate-[10deg]", opacity: "opacity-[0.07]" },
  { top: "75%", left: "12%", size: "w-6 h-6", rotate: "rotate-[25deg]", opacity: "opacity-[0.06]" },
  { top: "82%", left: "75%", size: "w-9 h-9", rotate: "-rotate-[15deg]", opacity: "opacity-[0.08]" },
  { top: "25%", left: "45%", size: "w-5 h-5", rotate: "rotate-[40deg]", opacity: "opacity-[0.05]" },
  { top: "65%", left: "50%", size: "w-7 h-7", rotate: "-rotate-[25deg]", opacity: "opacity-[0.06]" },
];

export default function FunCTA({ scrollToId }) {
  return (
    <section className="bg-[#fffaf0] py-20 md:py-28 px-4 sm:px-6 relative overflow-hidden">
      {/* Huellas dispersas */}
      {PAWS.map((paw, i) => (
        <PawPrint
          key={i}
          className={`absolute ${paw.size} text-[#1a263c] ${paw.rotate} ${paw.opacity}`}
          style={{ top: paw.top, left: paw.left }}
        />
      ))}

      <div className="text-center max-w-2xl mx-auto relative z-10">
        <h2 className="font-heading text-4xl md:text-6xl font-extrabold text-[#1a263c] mb-4 leading-tight tracking-tight">
          Cuidarlos nunca<br />fue tan fácil
        </h2>
        <p className="text-lg text-[#1a263c]/60 mb-8">
          Una lámina al día. Cinco formas de acompañar su bienestar.
        </p>
        <button
          onClick={() => scrollToId("quiz")}
          className="inline-flex items-center gap-2 min-h-[56px] px-10 rounded-full bg-[#1a263c] text-white font-heading font-extrabold text-lg shadow-2xl hover:scale-105 transition-transform"
        >
          Encuentra su PETFAST <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}