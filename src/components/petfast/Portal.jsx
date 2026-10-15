import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { IMAGES } from "./productsData";

export default function Portal({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  // Preload active images so the swap is instant
  useEffect(() => {
    [IMAGES.portalTutorActive, IMAGES.portalVetActive].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const handleSelect = (mode) => {
    setHovered(mode);
    setTimeout(() => onSelect(mode), 600);
  };

  const Card = ({ mode, defaultImg, activeImg, alt, delay }) => (
    <motion.button
      onClick={() => handleSelect(mode)}
      onMouseEnter={() => setHovered(mode)}
      onMouseLeave={() => setHovered(null)}
      className="flex-1 relative cursor-pointer block"
      whileHover={{ scale: 1.03, transition: { type: "spring", stiffness: 300 } }}
      whileTap={{ scale: 0.97, transition: { type: "spring", stiffness: 300 } }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <div className="relative w-full">
        {/* Imagen base, siempre visible */}
        <img src={defaultImg} alt={alt} className="w-full h-auto block" />
        {/* Imagen activa sobrepuesta, sin transición de opacidad */}
        <img
          src={activeImg}
          alt=""
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-auto pointer-events-none"
          style={{ visibility: hovered === mode ? "visible" : "hidden" }}
        />
      </div>
    </motion.button>
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white">
      <div className="relative z-10 min-h-full flex flex-col items-center justify-center px-4 py-6 md:py-10">
        {/* Logo */}
        <motion.img
          src={IMAGES.logo}
          alt="PETFAST"
          className="h-12 md:h-16 mb-2 md:mb-3 w-auto"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* Title */}
        <motion.img
          src={IMAGES.portalTitle}
          alt="¿Cómo quieres conocer PETFAST?"
          className="w-full max-w-2xl md:max-w-3xl mb-3 md:mb-5"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        />

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-3 md:gap-6 w-full max-w-4xl">
          <Card
            mode="b2c"
            defaultImg={IMAGES.portalTutorDefault}
            activeImg={IMAGES.portalTutorActive}
            alt="Para mi mascota"
            delay={0.15}
          />
          <Card
            mode="b2b"
            defaultImg={IMAGES.portalVetDefault}
            activeImg={IMAGES.portalVetActive}
            alt="Para mi clínica"
            delay={0.2}
          />
        </div>
      </div>
    </div>
  );
}