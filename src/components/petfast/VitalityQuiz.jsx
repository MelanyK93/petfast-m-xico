import React, { useState } from "react";
import { PRODUCTS } from "./productsData";
import { Image } from "@/components/ui/image";
import { ArrowRight, ArrowLeft, PawPrint } from "lucide-react";

const STEPS = [
  {
    key: "petType",
    question: "¿Tienes perro o gato?",
    options: ["Perro", "Gato", "Ambos"],
  },
  {
    key: "age",
    question: "¿Qué edad tiene tu mascota?",
    options: ["Cachorro", "Adulto", "Senior"],
  },
  {
    key: "activity",
    question: "¿Cuál es su nivel de actividad?",
    options: ["Bajo", "Medio", "Alto"],
  },
  {
    key: "concern",
    question: "¿Cuál es tu principal preocupación hoy?",
    options: PRODUCTS.map((p) => p.concern),
  },
];

export default function VitalityQuiz({ onFinish }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const choose = (value) => {
    const key = STEPS[step].key;
    const next = { ...answers, [key]: value };
    setAnswers(next);
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      const product = PRODUCTS.find((p) => p.concern === value) || PRODUCTS[1];
      setResult(product);
    }
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
  };

  return (
    <section id="quiz" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#005CB9] mb-2">
            <PawPrint className="w-4 h-4" /> Test de vitalidad
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#1A1A1B]">
            ¿Cuál PETFAST es para tu mascota?
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow-lg border border-black/5 p-6 sm:p-10">
          {!result ? (
            <>
              <div className="flex gap-1.5 mb-8">
                {STEPS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-[#005CB9]" : "bg-slate-100"}`}
                  />
                ))}
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1A1B] mb-6">
                {STEPS[step].question}
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {STEPS[step].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => choose(opt)}
                    className="min-h-[48px] px-5 py-3 rounded-xl border-2 border-slate-200 text-left font-semibold text-[#1A1A1B] hover:border-[#005CB9] hover:bg-blue-50/50 transition-colors"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {step > 0 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="mt-6 flex items-center gap-1 text-sm text-slate-500 hover:text-[#005CB9]"
                >
                  <ArrowLeft className="w-4 h-4" /> Regresar
                </button>
              )}
            </>
          ) : (
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-3">Tu ritual PETFAST</p>
              <div
                className="w-40 h-40 mx-auto rounded-2xl overflow-hidden mb-5"
                style={{ backgroundColor: result.colorLight }}
              >
                <Image src={result.image} alt={result.name} className="w-full h-full" fittingType="fit" />
              </div>
              <h3 className="font-heading text-2xl font-extrabold mb-2" style={{ color: result.color }}>
                {result.name}
              </h3>
              <p className="text-slate-600 max-w-sm mx-auto mb-6">{result.benefits[0]}.</p>
              <button
                onClick={() => onFinish(result.id)}
                className="min-h-[48px] px-6 rounded-full text-white font-bold shadow-lg inline-flex items-center gap-2"
                style={{ background: "linear-gradient(90deg,#005CB9,#F39200)" }}
              >
                Obtener mi cupón de bienvenida <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={restart} className="block mx-auto mt-4 text-sm text-slate-400 hover:text-slate-600">
                Volver a hacer el test
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}