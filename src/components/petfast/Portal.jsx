import React from "react";
import { motion } from "framer-motion";
import { IMAGES } from "./productsData";

// Recortes: eliminan el espacio vacío de cada PNG para que los elementos queden pegados entre sí
const CROPS = {
  tutor: { aspect: "aspect-[700/641]", position: "object-[52.4%_46.5%]" },
  vet: { aspect: "aspect-[745/656]", position: "object-[52.9%_45.6%]" },
  title: { aspect: "aspect-[677/598]", position: "object-[51.6%_51.9%]" },
};

export default function Portal({ onSelect }) {
  const handleSelect = (mode) => {
    setTimeout(() => onSelect(mode), 300);
  };

  const Card = ({ mode, img, alt, delay, crop, className = "" }) => (
    <motion.button
      onClick={() => handleSelect(mode)}
      className={`relative cursor-pointer block overflow-hidden rounded-3xl ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <div className={`w-full overflow-hidden ${crop.aspect}`}>
        <motion.img
          src={img}
          alt={alt}
          className={`w-full h-full object-cover ${crop.position}`}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>
    </motion.button>
  );

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-white"
      style={{
        backgroundImage: `url(${IMAGES.portalFondo})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "repeat",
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
            crop={CROPS.tutor}
            className="order-1 w-full max-w-[18rem] justify-self-center sm:max-w-none md:col-start-1 md:row-start-2"
          />
          <motion.div
            className={`order-2 md:col-span-2 md:row-start-1 justify-self-center w-full max-w-[18rem] sm:max-w-md md:max-w-md overflow-hidden ${CROPS.title.aspect}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <img
              src={IMAGES.portalTitle}
              alt="¿Cómo quieres conocer PETFAST?"
              className={`w-full h-full object-cover ${CROPS.title.position}`}
            />
          </motion.div>
          <Card
            mode="b2b"
            img={IMAGES.portalVetActive}
            alt="Para mi negocio"
            delay={0.2}
            crop={CROPS.vet}
            className="order-3 w-full max-w-[18rem] justify-self-center sm:max-w-none md:col-start-2 md:row-start-2"
          />
        </div>
      </div>
    </div>
  );
}