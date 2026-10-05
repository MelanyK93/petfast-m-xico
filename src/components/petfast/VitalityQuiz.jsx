import React, { useState } from "react";
import { PRODUCTS } from "./productsData";
import { ArrowRight, ArrowLeft, PawPrint, Dog, Cat } from "lucide-react";

const STEPS = [
  {
    key: "petType",
    type: "choice",
    question: "¿Quién es tu compañero?",
    options: [
      { value: "Perro", icon: Dog, color: "#f98c56" },
      { value: "Gato", icon: Cat, color: "#7e57c2" },
      { value: "Ambos", icon: PawPrint, color: "#4fc3f7" },
    ],
  },
  {
    key: "name",
    type: "text",
    question: "¿Cuál es su nombre?",
    placeholder: "Escribe su nombre...",
  },
  {
    key: "age",
    type: "choice",
    question: "¿Qué edad tiene?",
    options: [
      { value: "Cachorro", color: "#26a69a" },
      { value: "Adulto", color: "#f98c56" },
      { value: "Senior", color: "#7e57c2" },
    ],
  },
  {
    key: "activity",
    type: "choice",
    question: "¿Cuál es su nivel de actividad?",
    options: [
      { value: "Bajo", color: "#4fc3f7" },
      { value: "Medio", color: "#26a69a" },
      { value: "Alto", color: "#f98c56" },
    ],
  },
  {
    key: "concern",
    type: "choice",
    question: "¿Qué necesitas hoy?",
    options: PRODUCTS.map((p) => ({ value: p.concern, color: p.color })),
  },
];

export default function VitalityQuiz({ onFinish, initialPet }) {
  const [step, setStep] = useState(initialPet ? 1 : 0);
  const [answers, setAnswers] = useState(initialPet ? { petType: initialPet } : {});
  const [result, setResult] = useState(null);
  const [nameInput, setNameInput] = useState("");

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

  const submitName = () => {
    if (!nameInput.trim()) return;
    const next = { ...answers, name: nameInput.trim() };
    setAnswers(next);
    setStep(step + 1);
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
    setNameInput("");
  };

  const currentStep = STEPS[step];

  return (
    <section id="quiz" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-[#1a263c] relative overflow-hidden">
      {/* Blobs decorativos */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-20 blur-3xl" style={{ background: "#7e57c2" }} />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-15 blur-3xl" style={{ background: "#f98c56" }} />
      <PawPrint className="absolute top-16 left-[8%] w-8 h-8 text-white/8 rotate-12" />
      <PawPrint className="absolute bottom-20 right-[10%] w-6 h-6 text-white/8 -rotate-12" />

      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Lado izquierdo: texto */}
        <div className="text-center md:text-left">
          <span className="inline-block text-[#f98c56] font-heading font-extrabold uppercase tracking-widest text-sm mb-3">
            Encuentra su PETFAST
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight tracking-tight">
            Un match para<br />su bienestar
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-md mx-auto md:mx-0">
            Cuéntanos quién es y qué necesita. Te recomendamos su PETFAST ideal en segundos.
          </p>
          <button
            onClick={() => {
              const phone = document.getElementById("quiz-phone");
              if (phone) phone.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
            className="hidden md:inline-flex items-center gap-2 min-h-[54px] px-8 rounded-full bg-[#f98c56] text-white font-heading font-extrabold shadow-xl hover:scale-105 transition-transform"
          >
            Hacer el test <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Lado derecho: teléfono con quiz */}
        <div className="flex justify-center" id="quiz-phone">
          <div className="relative w-[300px] bg-white rounded-[2.5rem] shadow-2xl border-[7px] border-[#0d1521] overflow-hidden">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#0d1521] rounded-b-2xl z-30" />

            <div className="p-5 pt-8 min-h-[480px] flex flex-col">
              {!result ? (
                <>
                  {/* Barra de progreso */}
                  <div className="flex gap-1.5 mb-6 mt-2">
                    {STEPS.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-[#f98c56]" : "bg-slate-200"}`}
                      />
                    ))}
                  </div>

                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                    Pregunta {step + 1} de {STEPS.length}
                  </p>
                  <h3 className="font-heading text-xl font-extrabold text-[#1a263c] mb-5 leading-tight">
                    {currentStep.question}
                  </h3>

                  {/* Opciones o input de texto */}
                  <div className="space-y-2.5 flex-1">
                    {currentStep.type === "text" ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={nameInput}
                          onChange={(e) => setNameInput(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && submitName()}
                          placeholder={currentStep.placeholder}
                          autoFocus
                          className="w-full min-h-[52px] px-4 rounded-2xl border-2 border-slate-100 focus:border-[#f98c56] outline-none font-semibold text-[#1a263c] text-sm"
                        />
                        <button
                          onClick={submitName}
                          disabled={!nameInput.trim()}
                          className="w-full min-h-[52px] rounded-2xl bg-[#f98c56] text-white font-heading font-extrabold disabled:opacity-40 transition-opacity flex items-center justify-center gap-2"
                        >
                          Continuar <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      currentStep.options.map((opt) => {
                        const Icon = opt.icon;
                        return (
                          <button
                            key={opt.value}
                            onClick={() => choose(opt.value)}
                            className="w-full min-h-[52px] px-4 rounded-2xl border-2 border-slate-100 text-left font-semibold text-[#1a263c] hover:border-[#f98c56] hover:bg-orange-50/50 transition-all flex items-center gap-3"
                          >
                            {Icon && (
                              <span
                                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: opt.color + "20" }}
                              >
                                <Icon className="w-5 h-5" style={{ color: opt.color }} />
                              </span>
                            )}
                            <span className="text-sm">{opt.value}</span>
                            <ArrowRight className="w-4 h-4 ml-auto text-slate-300" />
                          </button>
                        );
                      })
                    )}
                  </div>

                  {step > 0 && (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="mt-4 flex items-center gap-1 text-sm text-slate-400 hover:text-[#1a263c] self-start"
                    >
                      <ArrowLeft className="w-4 h-4" /> Regresar
                    </button>
                  )}
                </>
              ) : (
                /* Resultado */
                <div className="text-center flex-1 flex flex-col justify-center">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                    {answers.name ? `¡${answers.name} va a amar esto!` : "Tu match PETFAST"}
                  </p>
                  <div
                    className="w-32 h-32 mx-auto rounded-3xl overflow-hidden mb-4 flex items-center justify-center"
                    style={{ backgroundColor: result.colorLight }}
                  >
                    <img src={result.image} alt={result.name} className="w-full h-full object-contain" />
                  </div>
                  <h3 className="font-heading text-2xl font-extrabold mb-1" style={{ color: result.color }}>
                    {result.name}
                  </h3>
                  <p className="text-slate-500 text-sm mb-5">{result.benefits[0]}</p>
                  <button
                    onClick={() => onFinish(result.id)}
                    className="min-h-[48px] px-6 rounded-full text-white font-heading font-extrabold shadow-lg inline-flex items-center justify-center gap-2 mx-auto"
                    style={{ background: "linear-gradient(90deg,#f98c56,#7e57c2)" }}
                  >
                    Mi cupón de bienvenida <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={restart}
                    className="mt-3 text-xs text-slate-400 hover:text-slate-600"
                  >
                    Volver a hacer el test
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}