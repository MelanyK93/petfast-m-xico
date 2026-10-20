import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DistributorCard from "./DistributorCard";

function usePerView() {
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const update = () => setPerView(query.matches ? 2 : 1);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return perView;
}

export default function DistributorCarousel({ locations }) {
  const perView = usePerView();
  const [page, setPage] = useState(0);
  const pages = Math.max(1, Math.ceil(locations.length / perView));
  const current = Math.min(page, pages - 1);

  useEffect(() => {
    setPage(0);
  }, [locations, perView]);

  useEffect(() => {
    if (pages < 2) return;
    const timer = setInterval(() => setPage((p) => (p + 1) % pages), 5000);
    return () => clearInterval(timer);
  }, [pages]);

  const go = (dir) => setPage((current + dir + pages) % pages);
  const items = locations.slice(current * perView, current * perView + perView);

  return (
    <div className="relative mt-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${current}-${perView}`}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={(e, info) => {
            if (info.offset.x < -60) go(1);
            else if (info.offset.x > 60) go(-1);
          }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {items.map((loc) => (
            <DistributorCard key={loc.id} loc={loc} />
          ))}
        </motion.div>
      </AnimatePresence>

      {pages > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Distribuidor anterior"
            className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-[#F2854D]/20 items-center justify-center text-[#0f2249] hover:text-[#F2854D] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Distribuidor siguiente"
            className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-[#F2854D]/20 items-center justify-center text-[#0f2249] hover:text-[#F2854D] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="flex items-center justify-center gap-2 mt-4">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`Grupo ${i + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "w-8 bg-[#F2854D]" : "w-2.5 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}