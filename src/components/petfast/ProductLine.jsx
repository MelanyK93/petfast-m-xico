import React from "react";
import { PRODUCTS } from "./productsData";
import ProductCard from "./ProductCard";

export default function ProductLine() {
  return (
    <section id="productos" className="scroll-mt-20 py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-center text-[#1A1A1B] mb-3">
          1 línea, 5 soluciones
        </h2>
        <p className="text-center text-slate-500 max-w-xl mx-auto">
          Cada producto tiene su propio color, sabor y beneficio — reconócelos a simple vista.
        </p>
      </div>
      <div className="flex gap-5 overflow-x-auto pb-4 px-4 sm:px-6 snap-x snap-mandatory scrollbar-hide">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}