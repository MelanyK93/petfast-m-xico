import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCTS, IMAGES } from "./productsData";
import { ArrowRight } from "lucide-react";

const PRODUCT_CARDS = {
  Mobility: IMAGES.productCardMobility,
  Multivitamin: IMAGES.productCardMultivitamin,
  Dental: IMAGES.productCardDental,
  Calming: IMAGES.productCardCalming,
  Omega: IMAGES.productCardOmega,
};

const PRODUCT_ORDER = ["Mobility", "Dental", "Multivitamin", "Calming", "Omega"];

export default function InteractiveProducts({ onShowProduct }) {
  const orderedProducts = PRODUCT_ORDER.map((id) => PRODUCTS.find((p) => p.id === id));
  const [current, setCurrent] = useState(0);
  const [desktopCurrent, setDesktopCurrent] = useState(0);

  // Slides: 5 productos + badge 1 lámina al día
  const slides = [...orderedProducts, { badge: true, id: "lamina" }];
  // Desktop: agrupar de 2 en 2
  const desktopSlides = [];
  for (let i = 0; i < slides.length; i += 2) {
    desktopSlides.push(slides.slice(i, i + 2));
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setDesktopCurrent((c) => (c + 1) % desktopSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [desktopSlides.length]);

  const slide = slides[current];
  const desktopSlide = desktopSlides[desktopCurrent];

  const renderItem = (item, sizeClass) =>
    item.badge ? (
      <div className="flex items-center justify-center p-6">
        <img
          src={IMAGES.laminaAlDia}
          alt="1 lámina al día"
          className={`w-full max-w-sm h-auto object-contain drop-shadow-xl animate-petfast-float ${sizeClass}`}
        />
      </div>
    ) : (
      <div className="px-2 py-6 sm:py-10">
        <button
          onClick={() => onShowProduct(item.id)}
          className="group relative w-full flex items-center justify-center hover:scale-[1.02] transition-transform duration-300"
        >
          <img
            src={PRODUCT_CARDS[item.id]}
            alt={item.name}
            className="w-full h-auto object-contain drop-shadow-xl"
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            <span className="text-white text-sm font-bold bg-[#0a1f44]/80 px-5 py-2.5 rounded-full flex items-center gap-2 whitespace-nowrap">
              Ver más <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </button>
      </div>
    );

  return (
    <section id="productos" className="scroll-mt-20 py-4 sm:py-8 px-0 sm:px-6 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-2">
            <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
              La línea PETFAST
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Toca cada producto para conocer sus beneficios y cómo usarlo.
          </p>
        </div>

        {/* Desktop: carrusel automático de 2 en 2 */}
        <div className="hidden sm:block">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={desktopCurrent}
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="grid grid-cols-2 gap-x-0 gap-y-20 sm:gap-y-28"
              >
                {desktopSlide.map((item) => (
                  <div key={item.id}>{renderItem(item)}</div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicadores desktop */}
          <div className="flex items-center justify-center gap-2 mt-2">
            {desktopSlides.map((s, i) => (
              <button
                key={i}
                onClick={() => setDesktopCurrent(i)}
                aria-label={`Página ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === desktopCurrent ? "w-8 bg-[#F2854D]" : "w-2.5 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mobile: carrusel automático */}
        <div className="sm:hidden">
          <div className="relative flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative w-full aspect-square flex items-center justify-center"
              >
                {slide.badge ? (
                  <img
                    src={IMAGES.laminaAlDia}
                    alt="1 lámina al día"
                    className="w-[70%] max-w-sm h-auto object-contain drop-shadow-xl animate-petfast-float"
                  />
                ) : (
                  <button
                    onClick={() => onShowProduct(slide.id)}
                    className="group relative w-full h-full flex items-center justify-center hover:scale-[1.02] transition-transform duration-300"
                  >
                    <img
                      src={PRODUCT_CARDS[slide.id]}
                      alt={slide.name}
                      className="w-full h-full object-cover drop-shadow-xl"
                    />
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <span className="text-white text-sm font-bold bg-[#0a1f44]/80 px-5 py-2.5 rounded-full flex items-center gap-2 whitespace-nowrap">
                        Ver más <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </button>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicadores */}
          <div className="flex items-center justify-center gap-2 mt-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setCurrent(i)}
                aria-label={`Producto ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "w-8 bg-[#F2854D]" : "w-2.5 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}