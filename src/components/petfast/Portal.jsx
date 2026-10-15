import React from "react";
import { motion } from "framer-motion";
import { IMAGES } from "./productsData";

export default function Portal({ onSelect }) {
  const handleSelect = (mode) => {
    setTimeout(() => onSelect(mode), 300);
  };

  const Card = ({ mode, img, alt, delay }) => (
    <motion.button
      onClick={() => handleSelect(mode)}
      className="flex-1 relative cursor-pointer block overflow-hidden rounded-3xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <motion.img
        src={img}
        alt={alt}
        className="w-full h-auto block"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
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
            img={IMAGES.portalTutorActive}
            alt="Para mi mascota"
            delay={0.15}
          />
          <Card
            mode="b2b"
            img={IMAGES.portalVetActive}
            alt="Para mi clínica"
            delay={0.2}
          />
        </div>
      </div>
    </div>
  );
}