import React from "react";
import { Image } from "@/components/ui/image";
import { PlayCircle, Quote } from "lucide-react";
import { IMAGES } from "./productsData";

const TESTIMONIALS = [
  {
    name: "María",
    role: "Dueña de Golden Retriever",
    quote: "Antes era una pelea darle sus vitaminas. Con PETFAST solo la pongo en su lengua y listo.",
    thumb: IMAGES.poster2,
    video: "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/de6baf347_MicrosoftTeams-video3.mp4",
  },
  {
    name: "Dra. Ana",
    role: "MVZ, Querétaro",
    quote: "Se lo recomiendo a mis clientes por lo fácil que es de administrar, incluso en gatos.",
    thumb: IMAGES.poster1,
    video: "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/bf02cb4a2_MicrosoftTeams-video.mp4",
  },
  {
    name: "Carlos",
    role: "Dueño de gato senior",
    quote: "Mi gato es exigente con todo, pero las láminas Mobility se disuelven antes de que se dé cuenta.",
    thumb: IMAGES.mascots,
    video: null,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-center text-[#1A1A1B] mb-3">
          Lo que dicen dueños y veterinarios
        </h2>
        <p className="text-center text-slate-500 max-w-xl mx-auto mb-12">
          Testimonios en video sobre el uso y la aplicación de PETFAST.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="rounded-3xl overflow-hidden border border-black/5 shadow-sm bg-slate-50">
              <div className="relative aspect-video bg-slate-200">
                {t.video ? (
                  <video
                    src={t.video}
                    controls
                    playsInline
                    poster={t.thumb}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <Image src={t.thumb} alt={`Video testimonio de ${t.name}`} className="w-full h-full" fittingType="fill" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <PlayCircle className="w-14 h-14 text-white drop-shadow-lg" />
                    </div>
                  </>
                )}
              </div>
              <div className="p-5">
                <Quote className="w-5 h-5 text-[#005CB9] mb-2" />
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">"{t.quote}"</p>
                <p className="text-sm font-bold text-[#1A1A1B]">{t.name}</p>
                <p className="text-xs text-slate-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}