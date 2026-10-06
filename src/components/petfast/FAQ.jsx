import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQS = [
  {
    q: "¿Cómo se administra una lámina PETFAST?",
    a: "Solo coloca la lámina sobre la lengua de tu mascota. Se disuelve sola en segundos, sin necesidad de agua ni de mezclarla con alimento.",
  },
  {
    q: "¿Es seguro para cachorros o gatitos?",
    a: "PETFAST está formulado para perros y gatos de cualquier edad. Te recomendamos consultar a tu médico veterinario antes de iniciar cualquier suplemento en cachorros o gatitos.",
  },
  {
    q: "¿Dónde se puede comprar PETFAST?",
    a: "Este sitio no realiza ventas directas. Al dejar tus datos, un asesor de Bimeda te contactará para indicarte los puntos de venta y veterinarias más cercanos.",
  },
  {
    q: "¿Cada cuánto se debe dar una lámina?",
    a: "Se recomienda 1 lámina al día, sin importar el tamaño de la mascota, salvo indicación distinta de tu médico veterinario.",
  },
  {
    q: "¿Puedo combinar varias líneas de PETFAST?",
    a: "Sí, cada línea atiende una necesidad distinta. Consulta a tu veterinario si tu mascota necesita más de un producto al mismo tiempo.",
  },
];

export default function FAQ() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#F2854D] mb-2">
            ✦ Resuelve tus dudas
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold">
            <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
              Preguntas frecuentes
            </span>
          </h2>
        </div>
        <Accordion type="single" collapsible className="bg-white rounded-2xl shadow-sm border border-black/5 px-2">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left font-semibold text-[#1A1A1B] px-2">{f.q}</AccordionTrigger>
              <AccordionContent className="text-slate-500 px-2 leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}