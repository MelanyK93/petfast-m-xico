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
    <section id="quiz" className="scroll-mt-20 relative py-16 md:py-24 px-4 sm:px-6 bg-white overflow-hidden">
      {/* Contenedor principal con el diseño del ejemplo */}
      <div className="max-w-6xl mx-auto relative">
        {/* Blob orgánico azul oscuro - fondo decorativo */}
        <div className="absolute top-0 left-0 w-[55%] h-full pointer-events-none z-0 hidden md:block">
          <svg viewBox="0 0 600 500" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            <path
              d="M50,180 C30,100 90,30 180,35 C240,38 280,15 340,30 C420,50 480,80 500,150 C520,220 510,300 470,370 C430,440 340,480 250,470 C160,460 80,420 50,340 C30,280 70,250 50,180 Z"
              fill="#0f2249"
            />
          </svg>
        </div>

        {/* Huellas decorativas */}
        <div className="absolute top-[15%] left-[42%] z-10 hidden md:block opacity-60">
          <PawPrint className="w-7 h-7 text-[#7e74c8]" />
        </div>
        <div className="absolute top-[40%] left-[48%] z-10 hidden md:block opacity-60">
          <PawPrint className="w-6 h-6 text-[#7e74c8] rotate-12" />
        </div>
        <div className="absolute top-[65%] left-[40%] z-10 hidden md:block opacity-60">
          <PawPrint className="w-7 h-7 text-[#7e74c8] -rotate-6" />
        </div>

        {/* Línea punteada decorativa */}
        <svg className="absolute top-[10%] left-[35%] w-[20%] h-[80%] z-10 hidden md:block pointer-events-none" viewBox="0 0 100 300">
          <path d="M10,20 Q40,80 30,150 Q20,220 50,280" stroke="white" strokeWidth="2" strokeDasharray="4 6" fill="none" opacity="0.5" />
        </svg>

        {/* Contenido del blob: texto + botón */}
        <div className="relative z-20 md:absolute md:top-0 md:left-0 md:w-[48%] md:h-full md:flex md:flex-col md:justify-center px-6 md:px-16 mb-8 md:mb-0">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-white md:text-white text-[#0f2249] leading-tight mb-3">
            Un match para su bienestar
          </h2>
          <p className="text-base md:text-lg text-white/80 md:text-white/80 text-slate-500 mb-6 max-w-xs">
            Cuéntanos quién es y qué necesita.
          </p>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-heading font-extrabold text-white text-sm whitespace-nowrap self-start"
            style={{ background: "linear-gradient(90deg,#ff8c42,#ff5e3a)" }}
          >
            ENCUENTRA SU PETFAST <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Tarjeta flotante del quiz - sobresale del blob */}
        <div className="relative z-30 md:absolute md:top-[8%] md:right-0 md:w-[52%] lg:w-[48%]">
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 mx-auto max-w-md md:max-w-none">
            {!result ? (
              <div>
                <div className="mb-6">
                  <span className="inline-block text-[#f98c56] font-heading font-extrabold uppercase tracking-widest text-xs mb-1">
                    Test de vitalidad
                  </span>
                  <h3 className="font-heading text-xl md:text-2xl font-extrabold text-[#0f2249] leading-tight">
                    {currentStep.question}
                  </h3>
                </div>

                {/* Barra de progreso */}
                <div className="flex gap-1.5 mb-5">
                  {STEPS.map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 flex-1 rounded-full transition-colors ${i <= step ? "bg-[#f98c56]" : "bg-slate-200"}`}
                    />
                  ))}
                </div>

                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                  Pregunta {step + 1} de {STEPS.length}
                </p>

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
                        className="w-full min-h-[52px] px-5 rounded-2xl border-2 border-slate-200 focus:border-[#f98c56] outline-none font-semibold text-[#0f2249]"
                      />
                      <button
                        onClick={submitName}
                        disabled={!nameInput.trim()}
                        className="w-full min-h-[52px] rounded-2xl bg-[#f98c56] text-white font-heading font-extrabold disabled:opacity-40 transition-opacity flex items-center justify-center gap-2"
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
                          className="w-full min-h-[52px] px-4 rounded-2xl border-2 border-slate-200 text-left font-semibold text-[#0f2249] hover:border-[#f98c56] hover:bg-orange-50/50 transition-all flex items-center gap-3"
                        >
                          {Icon && (
                            <span
                              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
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
                    className="mt-4 flex items-center gap-1 text-sm text-slate-400 hover:text-[#0f2249]"
                  >
                    <ArrowLeft className="w-4 h-4" /> Regresar
                  </button>
                )}
              </div>
            ) : (
              /* Resultado */
              <div className="text-center py-4">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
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
                <p className="text-slate-500 mb-5 text-sm">{result.benefits[0]}</p>
                <button
                  onClick={() => onFinish(result.id)}
                  className="min-h-[48px] px-8 rounded-full text-white font-heading font-extrabold shadow-lg inline-flex items-center justify-center gap-2 mx-auto"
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

        {/* Espaciador para desktop (el contenido es absolute) */}
        <div className="hidden md:block h-[440px]"></div>
      </div>
    </section>
  );
}