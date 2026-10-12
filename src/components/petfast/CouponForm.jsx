import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { PRODUCTS, IMAGES } from "./productsData";
import { CheckCircle2, PawPrint, Sparkles, Mail } from "lucide-react";

const emptyForm = { full_name: "", email: "", phone: "", city: "", pet_type: "" };

export default function CouponForm({ preselectedProduct }) {
  const [form, setForm] = useState(emptyForm);
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (preselectedProduct) setProducts([preselectedProduct]);
  }, [preselectedProduct]);

  const toggleProduct = (id) => {
    setProducts((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  };

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = "Ingresa tu nombre.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Correo no válido.";
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) e.phone = "Teléfono a 10 dígitos.";
    if (!form.city) e.city = "Selecciona tu ciudad.";
    if (!form.pet_type) e.pet_type = "Selecciona una opción.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await base44.entities.PetOwnerLead.create({
      ...form,
      products_interested: products,
      quiz_recommended_product: preselectedProduct || "",
    });
    setSubmitting(false);
    setDone(true);
  };

  if (done) {
    return (
      <div className="max-w-lg mx-auto text-center bg-white rounded-[2rem] shadow-2xl border-4 border-[#f98c56]/20 p-10 relative overflow-hidden">
        <div className="absolute -top-6 -right-6 text-[#F2854D]/10">
          <PawPrint className="w-32 h-32" />
        </div>
        <div className="absolute -bottom-4 -left-4 text-[#7C8AAF]/10">
          <Sparkles className="w-24 h-24" />
        </div>
        <div className="relative z-10">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#F2854D] to-[#7C8AAF] flex items-center justify-center mb-5 shadow-lg">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <h3 className="font-heading text-3xl font-extrabold mb-2">
            <span className="bg-gradient-to-r from-[#F2854D] to-[#7C8AAF] bg-clip-text text-transparent">
              ¡Listo, {form.full_name}! 🎉
            </span>
          </h3>
          <p className="text-slate-500 text-lg leading-relaxed">
            Un asesor de Bimeda se pondrá en contacto pronto con más información sobre PETFAST y dónde comprarlo.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto relative">
      {/* Decoraciones */}
      <div className="absolute -top-8 -left-8 text-[#F2854D]/15 hidden md:block">
        <PawPrint className="w-20 h-20 rotate-12" />
      </div>
      <div className="absolute -top-4 -right-4 text-[#7C8AAF]/15 hidden md:block">
        <Sparkles className="w-16 h-16" />
      </div>

      <div className="bg-white rounded-[2rem] shadow-2xl border border-black/5 overflow-hidden">
        {/* Header con gradiente */}
        <div className="bg-gradient-to-br from-[#7C8AAF] to-[#F2854D] p-8 md:p-10 text-center relative overflow-hidden">
          <div className="absolute top-4 left-4 text-white/10">
            <PawPrint className="w-12 h-12" />
          </div>
          <div className="absolute bottom-4 right-4 text-white/10">
            <Mail className="w-14 h-14" />
          </div>
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 text-white/80 text-sm font-bold uppercase tracking-widest mb-2">
              <Mail className="w-4 h-4" /> Solicitar información
            </span>
            <h3 className="font-heading text-3xl md:text-4xl font-extrabold text-white mb-2">
              Quiero saber más
            </h3>
            <p className="text-white/80 text-base max-w-md mx-auto">
              Déjanos tus datos y un asesor de Bimeda te contactará con toda la información sobre PETFAST, la línea innovadora de láminas de disolución rápida.
            </p>
          </div>
        </div>

        {/* Formulario */}
        <div className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                placeholder="Nombre completo"
                className="w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#F2854D] outline-none font-semibold transition-colors"
              />
              {errors.full_name && <p className="text-xs text-red-500 mt-1">{errors.full_name}</p>}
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
                <select
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#f98c56] outline-none font-semibold transition-colors bg-white"
                >
                  <option value="">Ciudad</option>
                  <option value="CDMX">CDMX</option>
                  <option value="Querétaro">Querétaro</option>
                </select>
                {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
              </div>
              <div>
                <select
                  value={form.pet_type}
                  onChange={(e) => setForm({ ...form, pet_type: e.target.value })}
                  className="w-full min-h-[56px] px-5 text-base rounded-2xl border-2 border-slate-200 focus:border-[#f98c56] outline-none font-semibold transition-colors bg-white"
                >
                  <option value="">¿Perro o gato?</option>
                  <option value="Perro">Perro</option>
                  <option value="Gato">Gato</option>
                  <option value="Ambos">Ambos</option>
                </select>
                {errors.pet_type && <p className="text-xs text-red-500 mt-1">{errors.pet_type}</p>}
              </div>
            </div>

            <div>
              <p className="text-sm font-extrabold text-[#0f2249] mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F2854D]" /> ¿Qué producto te interesa?
              </p>
              <div className="flex flex-wrap gap-2">
                {PRODUCTS.map((p) => {
                  const selected = products.includes(p.id);
                  return (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => toggleProduct(p.id)}
                      className="text-sm font-bold px-4 py-2.5 rounded-full border-2 transition-all hover:scale-105"
                      style={{
                        borderColor: p.color,
                        backgroundColor: selected ? p.color : "white",
                        color: selected ? "white" : p.color,
                      }}
                    >
                      {p.id}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[60px] rounded-full text-white font-heading font-extrabold text-lg shadow-xl disabled:opacity-60 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(90deg,#F2854D,#7C8AAF)" }}
            >
              {submitting ? "Enviando..." : "Solicitar información"} <Mail className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}