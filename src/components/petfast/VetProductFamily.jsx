import React, { useState } from "react";
import { PRODUCTS } from "./productsData";
import { FICHAS, SELLOS } from "./fichasData";
import FichaModal from "./FichaModal";
import { ChevronRight } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export default function VetProductFamily({ onShowProduct }) {
  const [fichaProduct, setFichaProduct] = useState(null);

  return (
    <section id="familia-vet" className="scroll-mt-20 py-10 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#005CB9] mb-2">
            ✦ Línea PETFAST
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold mb-3">
            <span className="text-[#F2854D]">
              1 línea, 5 soluciones
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Formulaciones respaldadas por Bimeda, uso veterinario. Fácil recomendación: 1 lámina al día, para perros y gatos.
          </p>
        </div>

        {/* 5 iconos de productos - grandes y flotantes */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-3 md:gap-4 mb-12 items-end">
          {PRODUCTS.map((p, i) => (
            <div
              key={p.id}
              className="animate-petfast-float-sm flex justify-center w-[44%] sm:w-auto sm:flex-1"
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <button
                onClick={() => onShowProduct(p.id)}
                className="group block w-full max-w-[235px] transition-transform duration-300 hover:scale-110"
              >
                <img
                  src={p.iconBadge}
                  alt={p.name}
                  className="w-full h-auto object-contain drop-shadow-xl"
                />
              </button>
            </div>
          ))}
        </div>

        {/* Ficha técnica de cada producto en acordeón */}
        <Accordion type="single" collapsible className="max-w-4xl mx-auto space-y-3">
          {PRODUCTS.map((p) => {
            const ficha = FICHAS[p.id];
            return (
            <AccordionItem
              key={p.id}
              value={p.id}
              className="bg-white rounded-3xl shadow-lg border border-black/5 overflow-hidden data-[state=open]:shadow-xl"
              style={{ borderTop: `6px solid ${p.color}` }}
            >
              <AccordionTrigger className="px-5 sm:px-6 py-4 hover:no-underline">
                <div className="flex items-center gap-3 text-left">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: p.colorLight }}
                  >
                    <img src={p.iconBadge} alt={p.name} className="w-8 h-8 object-contain" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-lg leading-tight" style={{ color: p.color }}>{p.name}</h3>
                    <p className="text-xs text-slate-500">{p.tagline}</p>
                  </div>
                </div>
              </AccordionTrigger>

              <AccordionContent className="px-5 sm:px-6 pb-6">
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{ficha.description}</p>

                <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 mb-4">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-[#0f2249] mb-1">Fórmula</p>
                  <p className="text-[11px] font-semibold text-slate-500 mb-2">{ficha.formulaNote}</p>
                  <ul className="divide-y divide-slate-200/70">
                    {ficha.formula.map((item, i) => (
                      <li key={i} className="flex items-start justify-between gap-4 py-1.5">
                        <span className="text-xs text-slate-600">{item.label}</span>
                        <span className="text-xs font-bold text-[#0f2249] whitespace-nowrap">{item.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 text-xs text-slate-500 mb-4">
                  <p><span className="font-bold text-[#0f2249]">Ingredientes inactivos:</span> {ficha.inactive}</p>
                  <p><span className="font-bold text-[#0f2249]">Indicaciones:</span> {ficha.indications}</p>
                  <p><span className="font-bold text-[#0f2249]">Modo de uso:</span> {p.uso}</p>
                  <p><span className="font-bold text-[#0f2249]">Presentación:</span> {ficha.presentation}</p>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {SELLOS.map((s) => (
                    <span
                      key={s}
                      className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full"
                      style={{ color: p.color, backgroundColor: p.colorLight }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setFichaProduct(p)}
                  className="mt-1 w-full text-sm font-bold py-2.5 rounded-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-1"
                  style={{ color: p.color, backgroundColor: p.colorLight }}
                >
                  Ver información técnica <ChevronRight className="w-4 h-4" />
                </button>
              </AccordionContent>
            </AccordionItem>
            );
          })}
        </Accordion>
      </div>

      {fichaProduct && <FichaModal product={fichaProduct} onClose={() => setFichaProduct(null)} />}
    </section>
  );
}