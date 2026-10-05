import React, { useState } from "react";
import { PRODUCTS, IMAGES } from "./productsData";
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
    <section id="quiz" className="scroll-mt-20 min-h-screen flex flex-col md:flex-row">
      {/* Lado izquierdo: imagen */}
      <div className="w-full md:w-1/2 relative bg-[#152a4a] min-h-[260px] md:min-h-screen flex items-center justify-center p-4 md:p-8">
        <img
          src={IMAGES.quizMatch}
          alt="Un match para su bienestar"
          className="max-w-full max-h-full object-contain"
        />
      </div>

      {/* Lado derecho: quiz en vivo */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-50 to-white flex items-center justify-center p-6 md:p-10 lg:p-16">
        <div className="w-full max-w-lg">
          {!result ? (
            <div>
              {/* Encabezado */}
              <div className="mb-8">
                <span className="inline-block text-[#f98c56] font-heading font-extrabold uppercase tracking-widest text-xs mb-2">
                  Test de vitalidad
                </span>
                <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#1a263c] leading-tight">
                  Encuentra su PETFAST ideal
                </h2>
              </div>

              {/* Barra de progreso */}
              <div className="flex gap-1.5 mb-6">
                {STEPS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 rounded-full transition-colors ${i <= step ? "bg-[#f98c56]" : "bg-slate-200"}`}
                  />
                ))}
              </div>

              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                Pregunta {step + 1} de {STEPS.length}
              </p>
              <h3 className="font-heading text-xl md:text-2xl font-extrabold text-[#1a263c] mb-6 leading-tight">
                {currentStep.question}
              </h3>

              {/* Opciones o input */}
              <div className="space-y-3">
                {currentStep.type === "text" ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && submitName()}
                      placeholder={currentStep.placeholder}
                      autoFocus
                      className="w-full min-h-[56px] px-5 rounded-2xl border-2 border-slate-200 focus:border-[#f98c56] outline-none font-semibold text-[#1a263c]"
                    />
                    <button
                      onClick={submitName}
                      disabled={!nameInput.trim()}
                      className="w-full min-h-[56px] rounded-2xl bg-[#f98c56] text-white font-heading font-extrabold disabled:opacity-40 transition-opacity flex items-center justify-center gap-2"
                    >
                      Continuar <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                ) : (
                  currentStep.options.map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => choose(opt.value)}
                        className="w-full min-h-[56px] px-5 rounded-2xl border-2 border-slate-200 text-left font-semibold text-[#1a263c] hover:border-[#f98c56] hover:bg-orange-50/50 transition-all flex items-center gap-3"
                      >
                        {Icon && (
                          <span
                            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: opt.color + "20" }}
                          >
                            <Icon className="w-5 h-5" style={{ color: opt.color }} />
                          </span>
                        )}
                        <span>{opt.value}</span>
                        <ArrowRight className="w-5 h-5 ml-auto text-slate-300" />
                      </button>
                    );
                  })
                )}
              </div>

              {step > 0 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="mt-6 flex items-center gap-1 text-sm text-slate-400 hover:text-[#1a263c] self-start"
                >
                  <ArrowLeft className="w-4 h-4" /> Regresar
                </button>
              )}
            </div>
          ) : (
            /* Resultado */
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                {answers.name ? `¡${answers.name} va a amar esto!` : "Tu match PETFAST"}
              </p>
              <div
                className="w-40 h-40 mx-auto rounded-3xl overflow-hidden mb-5 flex items-center justify-center"
                style={{ backgroundColor: result.colorLight }}
              >
                <img src={result.image} alt={result.name} className="w-full h-full object-contain" />
              </div>
              <h3 className="font-heading text-3xl font-extrabold mb-2" style={{ color: result.color }}>
                {result.name}
              </h3>
              <p className="text-slate-500 mb-6">{result.benefits[0]}</p>
              <button
                onClick={() => onFinish(result.id)}
                className="min-h-[52px] px-8 rounded-full text-white font-heading font-extrabold shadow-lg inline-flex items-center justify-center gap-2 mx-auto"
                style={{ background: "linear-gradient(90deg,#f98c56,#7e57c2)" }}
              >
                Mi cupón de bienvenida <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={restart}
                className="mt-4 text-sm text-slate-400 hover:text-slate-600"
              >
                Volver a hacer el test
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}