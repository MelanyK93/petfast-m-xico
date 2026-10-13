import React, { useState, useEffect, useRef } from "react";
import { PRODUCTS, IMAGES } from "./productsData";
import { ArrowRight, ArrowLeft, PawPrint, Dog, Cat, Sparkles, Heart, AlertCircle } from "lucide-react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

// ──────────────────────────────────────────────
// Quiz config
// ──────────────────────────────────────────────

const CONCERNS = [
  { id: "mobility", label: "Le cuesta levantarse, subir escaleras o saltar.", emoji: "🦴", product: "Mobility", color: "#8E44AD" },
  { id: "skin", label: "Suelta mucho pelo, su pelaje luce opaco o su piel se siente sensible.", emoji: "✨", product: "Omega", color: "#F1C40F" },
  { id: "dental", label: "Su aliento podría estar más fresco o quiero reforzar su cuidado bucal.", emoji: "😁", product: "Dental", color: "#1ABC9C" },
  { id: "calming", label: "Se pone nervioso con viajes, tormentas, fuegos artificiales o cuando se queda solo.", emoji: "🧘", product: "Calming", color: "#2980B9" },
  { id: "wellness", label: "Lo noto con poca energía, está en recuperación o quiero apoyar su bienestar general.", emoji: "⚡", product: "Multivitamin", color: "#E67E22" },
  { id: "none", label: "Nada en particular. Solo quiero conocer opciones para cuidarlo.", emoji: "💙", product: null, color: "#7C8AAF" },
];

const SIGNALS = {
  mobility: {
    question: "¿Qué has observado?",
    options: ["Camina más despacio.", "Le cuesta levantarse después de descansar.", "Evita subir escaleras.", "Ya no salta como antes.", "Solo quiero apoyar su movilidad."],
  },
  skin: {
    question: "¿Cómo está su look?",
    options: ["Suelta más pelo de lo habitual.", "Su pelaje luce opaco o reseco.", "Su piel se siente sensible.", "Presenta molestias estacionales.", "Solo quiero apoyar su piel y pelaje."],
  },
  dental: {
    question: "¿Cómo está esa sonrisa?",
    options: ["Su aliento no se siente tan fresco.", "Quiero complementar su rutina de cuidado bucal.", "Busco una opción práctica para todos los días."],
  },
  calming: {
    question: "¿Qué situaciones lo ponen nervioso?",
    options: ["Viajes o paseos en auto.", "Tormentas eléctricas.", "Fuegos artificiales.", "Quedarse solo.", "Lugares o personas nuevas."],
  },
  wellness: {
    question: "¿Cómo anda de pila?",
    options: ["Lo noto con menos energía.", "Está atravesando una etapa de recuperación.", "Quiero complementar su nutrición.", "Busco apoyo para su bienestar general."],
  },
};

const FREQUENCY = [
  { value: "sometimes", label: "De vez en cuando", emoji: "🌤️", points: 0 },
  { value: "weekly", label: "Varias veces por semana", emoji: "📅", points: 1 },
  { value: "daily", label: "Casi todos los días", emoji: "🔔", points: 2 },
];

const AGE_OPTIONS = [
  { value: "Cachorro", label: "Cachorro o gatito", emoji: "🐾" },
  { value: "Adulto", label: "Adulto", emoji: "🎾" },
  { value: "Senior", label: "Senior", emoji: "👑" },
  { value: "No seguro", label: "No estoy seguro", emoji: "🤔" },
];

const LOADING_MSGS = (name) => [
  `🐾 Estamos siguiendo las pistas de ${name}…`,
  "Analizando movimiento…",
  "Revisando su look…",
  "Preparando su match PETFAST…",
];

// ──────────────────────────────────────────────
// Scoring
// ──────────────────────────────────────────────

function computeScores(a) {
  const scores = { Mobility: 0, Omega: 0, Dental: 0, Calming: 0, Multivitamin: 0 };
  const active = a.concerns.filter((id) => id !== "none");

  // Q3: +2 per concern
  active.forEach((id) => {
    const c = CONCERNS.find((x) => x.id === id);
    if (c?.product) scores[c.product] += 2;
  });

  // Q4: +1 per signal, max 2 per product
  Object.entries(a.signals || {}).forEach(([id, sigs]) => {
    const c = CONCERNS.find((x) => x.id === id);
    if (c?.product) scores[c.product] += Math.min(sigs.length, 2);
  });

  // Q5: frequency applies to all active
  if (a.frequency) {
    const freq = FREQUENCY.find((f) => f.value === a.frequency);
    if (freq) active.forEach((id) => {
      const c = CONCERNS.find((x) => x.id === id);
      if (c?.product) scores[c.product] += freq.points;
    });
  }

  // Q6: priority +2
  if (a.priority) {
    const c = CONCERNS.find((x) => x.id === a.priority);
    if (c?.product) scores[c.product] += 2;
  }

  return scores;
}

function getResults(scores) {
  if (Object.values(scores).every((s) => s === 0)) {
    return { main: "Multivitamin", complementary: [] };
  }
  const sorted = Object.entries(scores).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]);
  const main = sorted[0][0];
  const complementary = sorted.slice(1).filter(([, s]) => s >= 2).slice(0, 2).map(([p]) => p);
  return { main, complementary };
}

function buildSummary(a) {
  const active = a.concerns.filter((id) => id !== "none");
  if (active.length === 0) return "quieres conocer opciones para cuidarlo";
  const labels = active.map((id) => {
    const c = CONCERNS.find((x) => x.id === id);
    return c.label.toLowerCase().replace(".", "");
  });
  let s = `notaste ${labels.join(", ")}`;
  if (a.frequency) {
    const freq = FREQUENCY.find((f) => f.value === a.frequency);
    if (freq) s += ` y lo notas ${freq.label.toLowerCase()}`;
  }
  return s;
}

function matchReason(productId, a) {
  const c = CONCERNS.find((x) => x.product === productId);
  if (!c) return "Para apoyar su bienestar general.";
  const sigs = a.signals[c.id] || [];
  if (sigs.length > 0) return `Porque nos contaste que ${sigs[0].toLowerCase()}`;
  return `Porque nos contaste que ${c.label.toLowerCase().replace(".", "")}.`;
}

// ──────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────

export default function VitalityQuiz({ onFinish, initialPet }) {
  // step: 0=start, 1=Q1, 2=Q2, 3=Q3, 4=Q4, 5=Q5, 6=Q6, 7=safety, 8=loading, 9=result
  const [step, setStep] = useState(initialPet ? 2 : 0);
  const [answers, setAnswers] = useState({
    petType: initialPet || "",
    name: "",
    age: "",
    concerns: [],
    signals: {},
    frequency: "",
    priority: "",
    safety: "",
  });
  const [nameInput, setNameInput] = useState("");
  const [result, setResult] = useState(null);
  const [loadingMsg, setLoadingMsg] = useState(0);
  const loadingTimer = useRef(null);

  const activeConcerns = answers.concerns.filter((id) => id !== "none");
  const onlyNone = activeConcerns.length === 0;
  const TOTAL_Q = 6;

  // Loading animation
  useEffect(() => {
    if (step !== 8) return;
    const msgs = LOADING_MSGS(answers.name || "tu compañero");
    setLoadingMsg(0);
    let i = 0;
    loadingTimer.current = setInterval(() => {
      i++;
      if (i < msgs.length) {
        setLoadingMsg(i);
      } else {
        clearInterval(loadingTimer.current);
        setStep(9);
      }
    }, 900);
    return () => clearInterval(loadingTimer.current);
  }, [step, answers.name]);

  // Confetti on result
  useEffect(() => {
    if (step !== 9) return;
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#F2854D", "#7C8AAF", "#F1C40F", "#1ABC9C", "#8E44AD"],
    });
  }, [step]);

  const goToResult = () => {
    const scores = computeScores(answers);
    const res = getResults(scores);
    setResult({ ...res, summary: buildSummary(answers), scores });
    setStep(8); // loading
  };

  const restart = () => {
    setStep(0);
    setAnswers({ petType: "", name: "", age: "", concerns: [], signals: {}, frequency: "", priority: "", safety: "" });
    setNameInput("");
    setResult(null);
  };

  const toggleConcern = (id) => {
    setAnswers((a) => ({
      ...a,
      concerns: a.concerns.includes(id) ? a.concerns.filter((x) => x !== id) : [...a.concerns, id],
    }));
  };

  const toggleSignal = (concernId, opt) => {
    setAnswers((a) => {
      const current = a.signals[concernId] || [];
      const next = current.includes(opt) ? current.filter((x) => x !== opt) : [...current, opt];
      return { ...a, signals: { ...a.signals, [concernId]: next } };
    });
  };

  const scrollToProducts = () => {
    const el = document.getElementById("productos");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToDistributors = () => {
    const el = document.getElementById("distribuidores");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ── Progress bar ──
  const ProgressBar = () => (
    <div className="flex items-center gap-2 mb-6">
      {Array.from({ length: TOTAL_Q }).map((_, i) => (
        <div key={i} className="flex-1 flex items-center justify-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              i < step - 1 ? "bg-[#F2854D] text-white" : i === step - 1 ? "bg-[#7C8AAF] text-white scale-110" : "bg-slate-200 text-slate-400"
            }`}
          >
            <PawPrint className="w-4 h-4" />
          </div>
        </div>
      ))}
    </div>
  );

  // ── Option button ──
  const OptBtn = ({ emoji, label, selected, onClick, color, multi }) => (
    <button
      onClick={onClick}
      className={`w-full min-h-[60px] px-5 rounded-2xl border-2 text-left font-semibold text-base transition-all flex items-center gap-3 ${
        selected ? "border-transparent text-white shadow-lg" : "border-slate-200 text-[#0f2249] hover:border-[#F2854D] hover:bg-orange-50/50"
      }`}
      style={selected ? { backgroundColor: color } : {}}
    >
      <span className="text-2xl">{emoji}</span>
      <span className="flex-1">{label}</span>
      {multi && selected && <span className="text-white">✓</span>}
    </button>
  );

  return (
    <section id="quiz" className="scroll-mt-20 flex flex-col md:flex-row min-h-[500px] md:min-h-screen">
      {/* Left: image */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center p-4 md:p-8 min-h-[250px] md:min-h-screen">
        <img src={IMAGES.quizMatch} alt="Match PETFAST" className="max-w-full max-h-[300px] md:max-h-full object-contain" />
      </div>

      {/* Right: quiz */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-50 to-white flex items-center justify-center p-6 md:p-10 lg:p-16">
        <div className="w-full max-w-lg">
          {/* START */}
          {step === 0 && (
            <div className="text-center">
              <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#F2854D] mb-3">
                ✦ Quiz PETFAST
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-3">
                <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
                  ¿Cuál es el match ideal para tu compañero?
                </span>
              </h2>
              <p className="text-lg text-slate-500 mb-8 leading-relaxed">
                Responde unas preguntas rápidas y descubre qué productos PETFAST pueden acompañar su bienestar.
              </p>
              <button
                onClick={() => setStep(1)}
                className="min-h-[56px] px-10 rounded-full text-white font-heading font-extrabold text-lg shadow-xl transition-transform hover:scale-105 inline-flex items-center gap-2"
                style={{ background: "linear-gradient(90deg,#F2854D,#7C8AAF)" }}
              >
                DESCUBRIR SU MATCH <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Q1: Pet type */}
          {step === 1 && (
            <div>
              <ProgressBar />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Huella 1 de {TOTAL_Q}</p>
              <h3 className="font-heading text-2xl font-extrabold text-[#0f2249] mb-6">¿Quién es tu compañero?</h3>
              <div className="space-y-3">
                <OptBtn emoji="🐶" label="Perro" onClick={() => { setAnswers({ ...answers, petType: "Perro" }); setStep(2); }} color="#F2854D" />
                <OptBtn emoji="🐱" label="Gato" onClick={() => { setAnswers({ ...answers, petType: "Gato" }); setStep(2); }} color="#7C8AAF" />
              </div>
            </div>
          )}

          {/* Q2: Name + Age */}
          {step === 2 && (
            <div>
              <ProgressBar />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Huella 2 de {TOTAL_Q}</p>
              <h3 className="font-heading text-2xl font-extrabold text-[#0f2249] mb-4">¿Cómo se llama tu compañero?</h3>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && nameInput.trim()) {
                    setAnswers({ ...answers, name: nameInput.trim() });
                  }
                }}
                placeholder="Escribe su nombre"
                autoFocus
                className="w-full min-h-[56px] px-5 rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold text-lg text-[#0f2249] mb-6"
              />
              <h3 className="font-heading text-xl font-extrabold text-[#0f2249] mb-4">¿En qué etapa se encuentra?</h3>
              <div className="space-y-3">
                {AGE_OPTIONS.map((opt) => (
                  <OptBtn
                    key={opt.value}
                    emoji={opt.emoji}
                    label={opt.label}
                    selected={answers.age === opt.value}
                    onClick={() => { setAnswers({ ...answers, name: nameInput.trim() || answers.name, age: opt.value }); setStep(3); }}
                    color="#7C8AAF"
                  />
                ))}
              </div>
              <button onClick={() => setStep(1)} className="mt-6 flex items-center gap-1 text-sm text-slate-400 hover:text-[#0f2249]">
                <ArrowLeft className="w-4 h-4" /> Regresar
              </button>
            </div>
          )}

          {/* Q3: Concerns (multi) */}
          {step === 3 && (
            <div>
              <ProgressBar />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Huella 3 de {TOTAL_Q}</p>
              <h3 className="font-heading text-2xl font-extrabold text-[#0f2249] mb-2">
                ¿Qué has notado en {answers.name || "tu compañero"}?
              </h3>
              <p className="text-sm text-slate-400 mb-5">Puedes elegir todas las opciones que correspondan.</p>
              <div className="space-y-3">
                {CONCERNS.map((c) => (
                  <OptBtn
                    key={c.id}
                    emoji={c.emoji}
                    label={c.label}
                    selected={answers.concerns.includes(c.id)}
                    onClick={() => toggleConcern(c.id)}
                    color={c.color}
                    multi
                  />
                ))}
              </div>
              <div className="flex items-center justify-between mt-6">
                <button onClick={() => setStep(2)} className="flex items-center gap-1 text-sm text-slate-400 hover:text-[#0f2249]">
                  <ArrowLeft className="w-4 h-4" /> Regresar
                </button>
                <button
                  onClick={() => (onlyNone ? setStep(7) : setStep(4))}
                  disabled={answers.concerns.length === 0}
                  className="min-h-[48px] px-8 rounded-full text-white font-heading font-extrabold disabled:opacity-40 transition-opacity inline-flex items-center gap-2"
                  style={{ background: "linear-gradient(90deg,#F2854D,#7C8AAF)" }}
                >
                  Continuar <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Q4: Dynamic signals */}
          {step === 4 && (
            <div>
              <ProgressBar />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Huella 4 de {TOTAL_Q}</p>
              <h3 className="font-heading text-2xl font-extrabold text-[#0f2249] mb-2">Cuéntanos un poquito más.</h3>
              <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                {activeConcerns.map((cid) => {
                  const c = CONCERNS.find((x) => x.id === cid);
                  const sig = SIGNALS[cid];
                  if (!sig) return null;
                  return (
                    <div key={cid}>
                      <p className="font-bold text-base mb-3" style={{ color: c.color }}>
                        {c.emoji} {sig.question}
                      </p>
                      <div className="space-y-2">
                        {sig.options.map((opt) => (
                          <OptBtn
                            key={opt}
                            emoji=""
                            label={opt}
                            selected={(answers.signals[cid] || []).includes(opt)}
                            onClick={() => toggleSignal(cid, opt)}
                            color={c.color}
                            multi
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between mt-6">
                <button onClick={() => setStep(3)} className="flex items-center gap-1 text-sm text-slate-400 hover:text-[#0f2249]">
                  <ArrowLeft className="w-4 h-4" /> Regresar
                </button>
                <button
                  onClick={() => setStep(5)}
                  className="min-h-[48px] px-8 rounded-full text-white font-heading font-extrabold transition-opacity inline-flex items-center gap-2"
                  style={{ background: "linear-gradient(90deg,#F2854D,#7C8AAF)" }}
                >
                  Continuar <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Q5: Frequency */}
          {step === 5 && (
            <div>
              <ProgressBar />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Huella 5 de {TOTAL_Q}</p>
              <h3 className="font-heading text-2xl font-extrabold text-[#0f2249] mb-6">¿Con qué frecuencia lo notas?</h3>
              <div className="space-y-3">
                {FREQUENCY.map((f) => (
                  <OptBtn
                    key={f.value}
                    emoji={f.emoji}
                    label={f.label}
                    selected={answers.frequency === f.value}
                    onClick={() => { setAnswers({ ...answers, frequency: f.value }); setStep(6); }}
                    color="#F2854D"
                  />
                ))}
              </div>
              <button onClick={() => setStep(4)} className="mt-6 flex items-center gap-1 text-sm text-slate-400 hover:text-[#0f2249]">
                <ArrowLeft className="w-4 h-4" /> Regresar
              </button>
            </div>
          )}

          {/* Q6: Priority */}
          {step === 6 && (
            <div>
              <ProgressBar />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Huella 6 de {TOTAL_Q}</p>
              <h3 className="font-heading text-2xl font-extrabold text-[#0f2249] mb-2">
                Si pudieras mejorar una cosa primero, ¿cuál sería?
              </h3>
              <p className="text-sm text-slate-400 mb-5">Esto nos ayudará a elegir el producto principal de su combo.</p>
              <div className="space-y-3">
                {activeConcerns.map((cid) => {
                  const c = CONCERNS.find((x) => x.id === cid);
                  return (
                    <OptBtn
                      key={cid}
                      emoji={c.emoji}
                      label={c.label}
                      selected={answers.priority === cid}
                      onClick={() => { setAnswers({ ...answers, priority: cid }); setStep(7); }}
                      color={c.color}
                    />
                  );
                })}
              </div>
              <button onClick={() => setStep(5)} className="mt-6 flex items-center gap-1 text-sm text-slate-400 hover:text-[#0f2249]">
                <ArrowLeft className="w-4 h-4" /> Regresar
              </button>
            </div>
          )}

          {/* Safety question */}
          {step === 7 && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#E6123D]/10 flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8 text-[#E6123D]" />
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-[#0f2249] mb-2">
                Antes de conocer su match…
              </h3>
              <p className="text-base text-slate-500 mb-6 leading-relaxed">
                ¿El cambio fue repentino, intenso o está afectando su alimentación, movilidad o comportamiento?
              </p>
              <div className="space-y-3 text-left">
                <button
                  onClick={() => { setAnswers({ ...answers, safety: "no" }); goToResult(); }}
                  className="w-full min-h-[56px] px-5 rounded-2xl border-2 border-slate-200 text-left font-semibold text-base text-[#0f2249] hover:border-[#7C8AAF] hover:bg-blue-50/50 transition-all"
                >
                  No, todo está estable.
                </button>
                <button
                  onClick={() => { setAnswers({ ...answers, safety: "yes" }); goToResult(); }}
                  className="w-full min-h-[56px] px-5 rounded-2xl border-2 border-[#E6123D]/30 text-left font-semibold text-base text-[#E6123D] hover:bg-red-50 transition-all"
                >
                  Sí, el cambio es reciente o preocupante.
                </button>
              </div>
              <button onClick={() => (onlyNone ? setStep(3) : setStep(6))} className="mt-6 flex items-center gap-1 text-sm text-slate-400 hover:text-[#0f2249] mx-auto">
                <ArrowLeft className="w-4 h-4" /> Regresar
              </button>
            </div>
          )}

          {/* Loading */}
          {step === 8 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#7C8AAF] to-[#F2854D] flex items-center justify-center mb-6 animate-bounce">
                <PawPrint className="w-10 h-10 text-white" />
              </div>
              <p className="font-heading text-xl font-bold text-[#0f2249] animate-pulse">
                {LOADING_MSGS(answers.name || "tu compañero")[loadingMsg]}
              </p>
            </div>
          )}

          {/* Result */}
          {step === 9 && result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {answers.safety === "yes" && (
                <div className="bg-[#E6123D]/5 border border-[#E6123D]/20 rounded-2xl p-4 mb-5 text-sm text-[#E6123D] leading-relaxed">
                  Lo mejor es consultar primero con su médico veterinario. PETFAST puede complementar su rutina de bienestar, pero no sustituye una valoración profesional.
                </div>
              )}
              <div className="text-center mb-6">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#F2854D] to-[#7C8AAF] flex items-center justify-center mb-4 shadow-xl"
                >
                  <Sparkles className="w-10 h-10 text-white" />
                </motion.div>
                <span className="inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#F2854D] mb-2">
                  ✦ Resultado
                </span>
                <h3 className="font-heading text-2xl md:text-3xl font-extrabold">
                  <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
                    ¡Encontramos el match de {answers.name || "tu compañero"}! 🎉
                  </span>
                </h3>
              </div>

              {/* Main product */}
              {(() => {
                const main = PRODUCTS.find((p) => p.id === result.main);
                return (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                    className="rounded-3xl p-5 shadow-2xl mb-4 relative overflow-hidden border-2"
                    style={{ borderColor: main.color + "30", background: `linear-gradient(135deg, ${main.color}10, white)` }}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20" style={{ backgroundColor: main.color }} />
                    <div className="relative z-10">
                      <span className="inline-block text-xs font-bold uppercase tracking-wider text-white px-3 py-1 rounded-full mb-3" style={{ backgroundColor: main.color }}>
                        ★ Su producto principal
                      </span>
                      <div className="flex items-center gap-4">
                        <motion.div
                          initial={{ scale: 0, rotate: -10 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                          className="w-24 h-24 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                          style={{ backgroundColor: main.colorLight }}
                        >
                          <img src={main.image} alt={main.name} className="w-full h-full object-contain p-1 animate-petfast-float-sm" />
                        </motion.div>
                        <div className="flex-1 text-left">
                          <h4 className="font-heading text-xl font-extrabold" style={{ color: main.color }}>{main.name}</h4>
                          <p className="text-sm text-slate-600 mt-1">{main.benefits[0]}</p>
                          <p className="text-xs font-bold text-slate-400 mt-1">1 lámina al día · Perros y gatos de cualquier tamaño</p>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 mt-3 italic bg-white/60 rounded-xl p-2">Por qué apareció en su match: {matchReason(main.id, answers)}</p>
                    </div>
                  </motion.div>
                );
              })()}

              {/* Product video */}
              {(() => {
                const main = PRODUCTS.find((p) => p.id === result.main);
                if (!main.video) return null;
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55, duration: 0.4 }}
                    className="rounded-3xl overflow-hidden shadow-xl border-2 border-black/5 mb-4"
                  >
                    <video
                      src={main.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-auto"
                    />
                  </motion.div>
                );
              })()}

              {/* Complementary products */}
              {result.complementary.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <p className="text-sm font-bold text-slate-500 mb-3 text-center">También puede complementar su rutina con:</p>
                  <div className="space-y-3 mb-5">
                    {result.complementary.map((pid, idx) => {
                      const p = PRODUCTS.find((x) => x.id === pid);
                      return (
                        <motion.div
                          key={pid}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.7 + idx * 0.1 }}
                          className="bg-white rounded-2xl p-4 shadow-md border border-black/5 flex items-center gap-4 hover:scale-[1.02] transition-transform"
                        >
                          <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: p.colorLight }}>
                            <img src={p.image} alt={p.name} className="w-full h-full object-contain p-1" />
                          </div>
                          <div className="flex-1 text-left">
                            <h4 className="font-heading font-extrabold text-base" style={{ color: p.color }}>{p.name}</h4>
                            <p className="text-xs text-slate-500 mt-0.5">{p.benefits[0]}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Summary */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="bg-gradient-to-r from-[#7C8AAF]/10 to-[#F2854D]/10 rounded-2xl p-4 mb-5 text-sm text-slate-600 leading-relaxed text-center border border-[#F2854D]/10"
              >
                Elegimos esta combinación porque nos contaste que {result.summary}.
              </motion.div>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="flex flex-col gap-3"
              >
                <button
                  onClick={scrollToDistributors}
                  className="min-h-[56px] rounded-full text-white font-heading font-extrabold text-lg shadow-xl transition-transform hover:scale-105 inline-flex items-center justify-center gap-2"
                  style={{ background: "linear-gradient(90deg,#F2854D,#7C8AAF)" }}
                >
                  CONSEGUIR PETFAST <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={scrollToProducts}
                  className="min-h-[48px] rounded-full border-2 border-slate-200 text-[#0f2249] font-heading font-bold transition-colors hover:border-[#7C8AAF] inline-flex items-center justify-center gap-2"
                >
                  CONOCER LOS PRODUCTOS
                </button>
              </motion.div>

              {/* Disclaimer */}
              <p className="text-xs text-slate-400 mt-5 leading-relaxed text-center">
                Los resultados de este quiz son una orientación general de bienestar y no representan un diagnóstico. Si los cambios son repentinos, intensos o persistentes, consulta a tu médico veterinario.
              </p>

              <button onClick={restart} className="mt-4 text-sm text-slate-400 hover:text-slate-600 block mx-auto">
                Volver a hacer el quiz
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}