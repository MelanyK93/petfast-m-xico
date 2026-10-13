import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Stethoscope, CheckCircle2, Building2, PawPrint, Sparkles } from "lucide-react";

const emptyForm = {
  vet_name: "",
  clinic_name: "",
  city: "",
  phone: "",
  email: "",
  license_number: "",
  request_type: "",
};

export default function VetSection() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.vet_name.trim()) e.vet_name = "Ingresa tu nombre.";
    if (!form.clinic_name.trim()) e.clinic_name = "Ingresa el nombre de la clínica.";
    if (!form.city) e.city = "Selecciona tu ciudad.";
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) e.phone = "Teléfono a 10 dígitos.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Correo no válido.";
    if (!form.request_type) e.request_type = "Selecciona una opción.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await base44.entities.VeterinarianLead.create(form);
    setSubmitting(false);
    setDone(true);
  };

  if (done) {
    return (
      <div className="max-w-lg mx-auto text-center bg-white rounded-[2rem] shadow-2xl border-4 border-[#7C8AAF]/20 p-10 relative overflow-hidden">
        <div className="absolute -top-6 -right-6 text-[#F2854D]/10">
          <PawPrint className="w-32 h-32" />
        </div>
        <div className="absolute -bottom-4 -left-4 text-[#7C8AAF]/10">
          <Sparkles className="w-24 h-24" />
        </div>
        <div className="relative z-10">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#7C8AAF] to-[#F2854D] flex items-center justify-center mb-5 shadow-lg">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <h3 className="font-heading text-3xl font-extrabold mb-2">
            <span className="bg-gradient-to-r from-[#7C8AAF] to-[#F2854D] bg-clip-text text-transparent">
              ¡Gracias, {form.vet_name}! 🎉
            </span>
          </h3>
          <p className="text-slate-500 text-lg leading-relaxed">
            El equipo comercial de Bimeda México se pondrá en contacto con usted a la brevedad.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto relative">
      {/* Decoraciones */}
      <div className="absolute -top-8 -left-8 text-[#7C8AAF]/15 hidden md:block">
        <Stethoscope className="w-20 h-20 rotate-12" />
      </div>
      <div className="absolute -top-4 -right-4 text-[#F2854D]/15 hidden md:block">
        <Building2 className="w-16 h-16" />
      </div>

      <div className="bg-white rounded-[2rem] shadow-2xl border border-black/5 overflow-hidden">
        {/* Header con gradiente */}
        <div className="bg-gradient-to-br from-[#7C8AAF] to-[#F2854D] p-8 md:p-10 text-center relative overflow-hidden">
          <div className="absolute top-4 left-4 text-white/10">
            <Stethoscope className="w-12 h-12" />
          </div>
          <div className="absolute bottom-4 right-4 text-white/10">
            <Building2 className="w-14 h-14" />
          </div>
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 text-white/80 text-sm font-bold uppercase tracking-widest mb-2">
              <Stethoscope className="w-4 h-4" /> Portal veterinario
            </span>
            <h3 className="font-heading text-3xl md:text-4xl font-extrabold text-white mb-2">
              Hablar con un asesor PETFAST
            </h3>
            <p className="text-white/80 text-base max-w-md mx-auto">
              Contacta con el equipo Bimeda para recibir asesoría profesional, información de precios o llevar PETFAST a tu clínica veterinaria en CDMX y Querétaro.
            </p>
          </div>
        </div>

        {/* Formulario */}
        <div className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <input
                  value={form.vet_name}
                  onChange={(e) => setForm({ ...form, vet_name: e.target.value })}
                  placeholder="Nombre del MVZ"
                  className="w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold transition-colors"
                />
                {errors.vet_name && <p className="text-xs text-red-500 mt-1">{errors.vet_name}</p>}
              </div>
              <div>
                <input
                  value={form.clinic_name}
                  onChange={(e) => setForm({ ...form, clinic_name: e.target.value })}
                  placeholder="Nombre de la clínica"
                  className="w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold transition-colors"
                />
                {errors.clinic_name && <p className="text-xs text-red-500 mt-1">{errors.clinic_name}</p>}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <select
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold transition-colors bg-white"
                >
                  <option value="">Ciudad</option>
                  <option value="CDMX">CDMX</option>
                  <option value="Querétaro">Querétaro</option>
                </select>
                {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
              </div>
              <div>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Teléfono (10 dígitos)"
                  className="w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold transition-colors"
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Correo electrónico"
                  className="w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold transition-colors"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
              <div>
                <input
                  value={form.license_number}
                  onChange={(e) => setForm({ ...form, license_number: e.target.value })}
                  placeholder="Cédula profesional (opcional)"
                  className="w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold transition-colors"
                />
              </div>
            </div>
            <div>
              <select
                value={form.request_type}
                onChange={(e) => setForm({ ...form, request_type: e.target.value })}
                className="w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold transition-colors bg-white"
              >
                <option value="">¿Qué desea solicitar?</option>
                <option value="Hablar con un asesor">Hablar con un asesor</option>
                <option value="Información de precios">Información de precios</option>
                <option value="Llevar PETFAST a mi clínica">Llevar PETFAST a mi clínica</option>
              </select>
              {errors.request_type && <p className="text-xs text-red-500 mt-1">{errors.request_type}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[60px] rounded-full text-white font-heading font-extrabold text-lg shadow-xl disabled:opacity-60 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(90deg,#F2854D,#7C8AAF)" }}
            >
              {submitting ? "Enviando..." : "Contactar al equipo Bimeda"} <Stethoscope className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}