import React from "react";
import { motion } from "framer-motion";
import { IMAGES } from "./productsData";

export default function Portal({ onSelect }) {
  const handleSelect = (mode) => {
    setTimeout(() => onSelect(mode), 300);
  };

  const Card = ({ mode, img, alt, delay, className = "" }) => (
    <motion.button
      onClick={() => handleSelect(mode)}
      className={`flex-1 relative cursor-pointer block overflow-hidden rounded-3xl ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <motion.img
        src={img}
        alt={alt}
        className="block mx-auto md:w-full md:h-auto max-h-[40vh] md:max-h-none w-auto object-contain"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
    </motion.button>
  );

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#050505]"
      style={{
        backgroundImage: `url(${IMAGES.portalFondo})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="relative z-10 min-h-full flex flex-col items-center justify-center px-4 py-4 md:py-10">
        {/* Selección: en móvil la imagen va al centro, con las tarjetas arriba y abajo */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-0 w-full max-w-4xl">
          <Card
            mode="b2c"
            img={IMAGES.portalTutorActive}
            alt="Para mi mascota"
            delay={0.15}
            className="order-1 md:col-start-1 md:row-start-2"
          />
          <motion.img
            src={IMAGES.portalTitle}
            alt="¿Cómo quieres conocer PETFAST?"
            className="order-2 md:col-span-2 md:row-start-1 justify-self-center w-full max-w-sm sm:max-w-md md:max-w-3xl -mt-[26%] md:mt-0 md:-mb-[12.4%]"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          />
          <Card
            mode="b2b"
            img={IMAGES.portalVetActive}
            alt="Para mi negocio"
            delay={0.2}
            className="order-3 md:col-start-2 md:row-start-2 -mt-[14%] md:mt-0"
          />
        </div>
      </div>
    </div>
  );
}