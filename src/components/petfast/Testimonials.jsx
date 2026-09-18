import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "María",
    role: "Dueña de Golden Retriever",
    quote: "Antes era una pelea darle sus vitaminas. Con PETFAST solo la pongo en su lengua y listo.",
    video: "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/de6baf347_MicrosoftTeams-video3.mp4",
  },
  {
    name: "Dra. Ana",
    role: "MVZ, Querétaro",
    quote: "Se lo recomiendo a mis clientes por lo fácil que es de administrar, incluso en gatos.",
    video: "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/bf02cb4a2_MicrosoftTeams-video.mp4",
  },
  {
    name: "Carlos",
    role: "Dueño de gato senior",
    quote: "Mi gato es exigente con todo, pero las láminas Mobility se disuelven antes de que se dé cuenta.",
    video: "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/c1f0d96f4_MicrosoftTeams-video.mp4",
  },
  {
    name: "Sofía",
    role: "Dueña de French Bulldog",
    quote: "Mi perro no tomaba pastillas. Con PETFAST se acabó el estrés diario.",
    video: "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/65a79b960_MicrosoftTeams-video1.mp4",
  },
  {
    name: "Dr. Luis",
    role: "MVZ, CDMX",
    quote: "La adherencia mejoró notablemente en mis pacientes geriátricos.",
    video: "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/d1daaa172_MicrosoftTeams-video6.mp4",
  },
  {
    name: "Valeria",
    role: "Dueña de Beagle",
    quote: "Lo administro en segundos, sin agua ni forcejeo. Increíble.",
    video: "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/453f250ff_MicrosoftTeams-video5.mp4",
  },
  {
    name: "Andrés",
    role: "Dueño de Pomerania",
    quote: "Mi perrita lo recibe como un premio, no como medicina.",
    video: "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/9cce76e20_MicrosoftTeams-video2.mp4",
  },
  {
    name: "Dra. Karen",
    role: "MVZ, Querétaro",
    quote: "La presentación en lámina cambia la experiencia para dueños y mascotas.",
    video: "https://media.base44.com/videos/public/6aac1c5e7b793acd1314051e/e1e6291fe_MicrosoftTeams-video.mp4",
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    slidesToScroll: 1,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateButtons = useCallback((api) => {
    if (!api) return;
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    updateButtons(emblaApi);
    emblaApi.on("select", updateButtons);
    emblaApi.on("reInit", updateButtons);
  }, [emblaApi, updateButtons]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  return (
    <section id="testimonios" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#1A1A1B] mb-3">
              Lo que dicen dueños y veterinarios
            </h2>
            <p className="text-slate-500 max-w-xl">
              Testimonios en video sobre el uso y la aplicación de PETFAST.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              aria-label="Anterior"
              className="w-11 h-11 rounded-full border border-black/10 bg-white flex items-center justify-center text-[#005CB9] hover:bg-[#005CB9] hover:text-white disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#005CB9] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Siguiente"
              className="w-11 h-11 rounded-full border border-black/10 bg-white flex items-center justify-center text-[#005CB9] hover:bg-[#005CB9] hover:text-white disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#005CB9] transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4 md:gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="flex-[0_0_75%] sm:flex-[0_0_45%] md:flex-[0_0_24%] min-w-0"
              >
                <div className="rounded-3xl overflow-hidden border border-black/5 shadow-sm bg-slate-50">
                  {/* Video vertical formato celular 9:16 */}
                  <div className="relative bg-black" style={{ aspectRatio: "9 / 16" }}>
                    <video
                      src={`${t.video}#t=0.1`}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <Quote className="w-5 h-5 text-[#005CB9] mb-2" />
                    <p className="text-sm text-slate-600 mb-4 leading-relaxed line-clamp-4">"{t.quote}"</p>
                    <p className="text-sm font-bold text-[#1A1A1B]">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Botones en móvil */}
        <div className="flex md:hidden items-center justify-center gap-3 mt-8">
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            aria-label="Anterior"
            className="w-11 h-11 rounded-full border border-black/10 bg-white flex items-center justify-center text-[#005CB9] disabled:opacity-40"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            aria-label="Siguiente"
            className="w-11 h-11 rounded-full border border-black/10 bg-white flex items-center justify-center text-[#005CB9] disabled:opacity-40"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}