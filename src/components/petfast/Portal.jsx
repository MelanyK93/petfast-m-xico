import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
    setTimeout(() => onSelect(mode), 700);
  };

  const Card = ({ mode, defaultImg, activeImg, alt, delay }) => (
    <motion.button
      onClick={() => handleSelect(mode)}
      onMouseEnter={() => setHovered(mode)}
      onMouseLeave={() => setHovered(null)}
      className="flex-1 relative cursor-pointer block"
      whileHover={{ scale: 1.03, transition: { type: "spring", stiffness: 300 } }}
      whileTap={{ scale: 0.97, transition: { type: "spring", stiffness: 300 } }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <AnimatePresence mode="popLayout">
        <motion.img
          key={hovered === mode ? "active" : "default"}
          src={hovered === mode ? activeImg : defaultImg}
          alt={alt}
          className="w-full h-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        />
      </AnimatePresence>
    </motion.button>
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white">
      <div className="relative z-10 min-h-full flex flex-col items-center justify-center px-4 py-8 md:py-12">
        {/* Logo */}
        <motion.img
          src={IMAGES.logo}
          alt="PETFAST"
          className="h-14 md:h-20 mb-4 md:mb-6 w-auto"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        />

        {/* Title */}
        <motion.img
          src={IMAGES.portalTitle}
          alt="¿Cómo quieres conocer PETFAST?"
          className="w-full max-w-3xl mb-6 md:mb-10"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        />

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-5 md:gap-8 w-full max-w-4xl">
          <Card
            mode="b2c"
            defaultImg={IMAGES.portalTutorDefault}
            activeImg={IMAGES.portalTutorActive}
            alt="Para mi mascota"
            delay={0.2}
          />
          <Card
            mode="b2b"
            defaultImg={IMAGES.portalVetDefault}
            activeImg={IMAGES.portalVetActive}
            alt="Para mi clínica"
            delay={0.3}
          />
        </div>
      </div>
    </div>
  );
}