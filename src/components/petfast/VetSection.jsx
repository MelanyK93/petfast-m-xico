import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Stethoscope, CheckCircle2, Building2, PawPrint, Sparkles, GraduationCap, Store, IdCard } from "lucide-react";

const emptyForm = {
  vet_name: "",
  profile_type: "",
  clinic_name: "",
  business_name: "",
  school: "",
  license_number: "",
  city: "",
  phone: "",
  email: "",
  request_type: "",
};

const PROFILE_OPTIONS = [
  { value: "Veterinario", label: "Veterinario", icon: Stethoscope, color: "#7C8AAF" },
  { value: "Distribuidor", label: "Distribuidor", icon: Store, color: "#F2854D" },
  { value: "Estudiante", label: "Estudiante", icon: GraduationCap, color: "#1ABC9C" },
];

export default function VetSection() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const validate = () => {
    const e = {};
    if (!form.profile_type) e.profile_type = "Selecciona tu perfil.";
    if (!form.vet_name.trim()) e.vet_name = "Ingresa tu nombre.";
    if (form.profile_type === "Veterinario" && !form.clinic_name.trim())
      e.clinic_name = "Ingresa el nombre de la clínica.";
    if (form.profile_type === "Distribuidor" && !form.business_name.trim())
      e.business_name = "Ingresa el nombre de tu negocio.";
    if (form.profile_type === "Estudiante" && !form.school.trim())
      e.school = "Ingresa tu universidad o escuela.";
    if (form.profile_type === "Veterinario" && !form.license_number.trim())
      e.license_number = "Ingresa tu cédula profesional.";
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
    // Limpia campos según el perfil antes de enviar
    const payload = { ...form };
    if (form.profile_type !== "Veterinario") {
      payload.clinic_name = "";
      payload.license_number = "";
    }
    if (form.profile_type !== "Distribuidor") payload.business_name = "";
    if (form.profile_type !== "Estudiante") payload.school = "";
    await base44.entities.VeterinarianLead.create(payload);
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

  const inputClass =
    "w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold transition-colors";

  return (
    <div className="max-w-3xl mx-auto relative">
      <div className="absolute -top-8 -left-8 text-[#7C8AAF]/15 hidden md:block">
        <Stethoscope className="w-20 h-20 rotate-12" />
      </div>
      <div className="absolute -top-4 -right-4 text-[#F2854D]/15 hidden md:block">
        <Building2 className="w-16 h-16" />
      </div>

      <div className="bg-white rounded-[2rem] shadow-2xl border border-black/5 overflow-hidden">
        <div className="bg-gradient-to-br from-[#7C8AAF] to-[#F2854D] p-8 md:p-10 text-center relative overflow-hidden">
          <div className="absolute top-4 left-4 text-white/10">
            <Stethoscope className="w-12 h-12" />
          </div>
          <div className="absolute bottom-4 right-4 text-white/10">
            <Building2 className="w-14 h-14" />
          </div>
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 text-white/80 text-sm font-bold uppercase tracking-widest mb-2">
              <Stethoscope className="w-4 h-4" /> Portal profesional
            </span>
            <h3 className="font-heading text-3xl md:text-4xl font-extrabold text-white mb-2">
              Hablar con un asesor PETFAST
            </h3>
            <p className="text-white/80 text-base max-w-md mx-auto">
              Contacta con el equipo Bimeda para recibir asesoría profesional, información de precios o llevar PETFAST a tu negocio en CDMX y Querétaro.
            </p>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Selector de perfil */}
            <div>
              <label className="block text-sm font-bold text-slate-600 mb-2">¿Cómo te identificas?</label>
              <div className="grid grid-cols-3 gap-2">
                {PROFILE_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = form.profile_type === opt.value;
                  return (
                    <button
                      type="button"
                      key={opt.value}
                      onClick={() => set("profile_type", opt.value)}
                      className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-2xl border-2 transition-all ${
                        active
                          ? "border-[#F2854D] bg-[#F2854D]/5 shadow-sm"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <Icon className="w-6 h-6" style={{ color: active ? opt.color : "#94a3b8" }} />
                      <span className={`text-xs font-bold ${active ? "text-[#0f2249]" : "text-slate-500"}`}>
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.profile_type && <p className="text-xs text-red-500 mt-1">{errors.profile_type}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <input
                  value={form.vet_name}
                  onChange={(e) => set("vet_name", e.target.value)}
                  placeholder="Nombre completo"
                  className={inputClass}
                />
                {errors.vet_name && <p className="text-xs text-red-500 mt-1">{errors.vet_name}</p>}
              </div>

              {/* Campo condicional según perfil */}
              {form.profile_type === "Veterinario" && (
                <div>
                  <input
                    value={form.clinic_name}
                    onChange={(e) => set("clinic_name", e.target.value)}
                    placeholder="Nombre de la clínica"
                    className={inputClass}
                  />
                  {errors.clinic_name && <p className="text-xs text-red-500 mt-1">{errors.clinic_name}</p>}
                </div>
              )}
              {form.profile_type === "Distribuidor" && (
                <div>
                  <input
                    value={form.business_name}
                    onChange={(e) => set("business_name", e.target.value)}
                    placeholder="Nombre de tu negocio"
                    className={inputClass}
                  />
                  {errors.business_name && <p className="text-xs text-red-500 mt-1">{errors.business_name}</p>}
                </div>
              )}
              {form.profile_type === "Estudiante" && (
                <div>
                  <input
                    value={form.school}
                    onChange={(e) => set("school", e.target.value)}
                    placeholder="Universidad o escuela"
                    className={inputClass}
                  />
                  {errors.school && <p className="text-xs text-red-500 mt-1">{errors.school}</p>}
                </div>
              )}
            </div>

            {/* Cédula solo para veterinario */}
            {form.profile_type === "Veterinario" && (
              <div>
                <div className="relative">
                  <IdCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    value={form.license_number}
                    onChange={(e) => set("license_number", e.target.value)}
                    placeholder="Cédula profesional"
                    className={`${inputClass} pl-12`}
                  />
                </div>
                {errors.license_number && <p className="text-xs text-red-500 mt-1">{errors.license_number}</p>}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <select
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  className={`${inputClass} bg-white`}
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
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="Teléfono (10 dígitos)"
                  className={inputClass}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>
            </div>
            <div>
              <input
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="Correo electrónico"
                className={inputClass}
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>
            <div>
              <select
                value={form.request_type}
                onChange={(e) => set("request_type", e.target.value)}
                className={`${inputClass} bg-white`}
              >
                <option value="">¿Qué desea solicitar?</option>
                <option value="Hablar con un asesor">Hablar con un asesor</option>
                <option value="Información de precios">Información de precios</option>
                <option value="Llevar PETFAST a mi negocio">Llevar PETFAST a mi negocio</option>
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