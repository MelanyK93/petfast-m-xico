import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Stethoscope, CheckCircle2 } from "lucide-react";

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

  return (
    <section id="veterinarios" className="scroll-mt-20 py-20 px-4 sm:px-6 bg-[#0B1622] text-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F39200] mb-3">
            <Stethoscope className="w-4 h-4" /> Portal para médicos veterinarios
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-4">Soy veterinario / distribuidor</h2>
          <p className="text-white/70 leading-relaxed mb-6">
            PETFAST es la primera tecnología en lámina de disolución rápida disponible en México. Solicite muestras
            clínicas, información de precios al mayoreo o inicie una relación comercial directa con el equipo de
            Bimeda en CDMX y Querétaro.
          </p>
          <ul className="space-y-3 text-sm text-white/80">
            <li>• Formulaciones respaldadas por Bimeda, uso veterinario.</li>
            <li>• 5 líneas: Mobility, Multivitamin, Dental, Calming, Omega.</li>
            <li>• Fácil recomendación: 1 lámina al día, para perros y gatos.</li>
          </ul>
        </div>

        {done ? (
          <div className="bg-white text-[#1A1A1B] rounded-3xl p-10 text-center">
            <CheckCircle2 className="w-14 h-14 text-[#E4002B] mx-auto mb-4" />
            <h3 className="font-heading text-2xl font-extrabold mb-2">Gracias, {form.vet_name}</h3>
            <p className="text-slate-500">
              El equipo comercial de Bimeda México se pondrá en contacto con usted a la brevedad.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white text-[#1A1A1B] rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <input
                  value={form.vet_name}
                  onChange={(e) => setForm({ ...form, vet_name: e.target.value })}
                  placeholder="Nombre del MVZ"
                  className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#E4002B] outline-none"
                />
                {errors.vet_name && <p className="text-xs text-red-500 mt-1">{errors.vet_name}</p>}
              </div>
              <div>
                <input
                  value={form.clinic_name}
                  onChange={(e) => setForm({ ...form, clinic_name: e.target.value })}
                  placeholder="Nombre de la clínica"
                  className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#E4002B] outline-none"
                />
                {errors.clinic_name && <p className="text-xs text-red-500 mt-1">{errors.clinic_name}</p>}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <select
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#E4002B] outline-none"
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
                  placeholder="Teléfono"
                  className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#E4002B] outline-none"
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>
            </div>
            <div>
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Correo electrónico"
                className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#E4002B] outline-none"
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>
            <input
              value={form.license_number}
              onChange={(e) => setForm({ ...form, license_number: e.target.value })}
              placeholder="Cédula profesional (opcional)"
              className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#E4002B] outline-none"
            />
            <div>
              <select
                value={form.request_type}
                onChange={(e) => setForm({ ...form, request_type: e.target.value })}
                className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#E4002B] outline-none"
              >
                <option value="">¿Qué desea solicitar?</option>
                <option value="Muestras">Muestras</option>
                <option value="Información de precios">Información de precios</option>
                <option value="Ser distribuidor">Ser distribuidor</option>
              </select>
              {errors.request_type && <p className="text-xs text-red-500 mt-1">{errors.request_type}</p>}
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[48px] rounded-full bg-[#E4002B] text-white font-bold shadow-lg disabled:opacity-60"
            >
              {submitting ? "Enviando..." : "Solicitar muestras médicas"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}