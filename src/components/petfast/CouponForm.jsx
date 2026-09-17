import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { PRODUCTS } from "./productsData";
import { CheckCircle2 } from "lucide-react";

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
      <div className="max-w-md mx-auto text-center bg-white rounded-3xl shadow-lg border border-black/5 p-10">
        <CheckCircle2 className="w-14 h-14 text-[#005CB9] mx-auto mb-4" />
        <h3 className="font-heading text-2xl font-extrabold text-[#1A1A1B] mb-2">¡Listo, {form.full_name}!</h3>
        <p className="text-slate-500">
          Un asesor de Bimeda se pondrá en contacto pronto para indicarte dónde comprar y entregarte tu cupón de
          bienvenida.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto bg-white rounded-3xl shadow-lg border border-black/5 p-6 sm:p-10">
      <h3 className="font-heading text-2xl font-extrabold text-[#1A1A1B] mb-2">Quiero mi cupón</h3>
      <p className="text-sm text-slate-500 mb-6">
        Déjanos tus datos y un asesor de Bimeda te contactará con tu descuento o regalo de primera compra. No
        vendemos directo en este sitio.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            placeholder="Nombre completo"
            className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#005CB9] outline-none"
          />
          {errors.full_name && <p className="text-xs text-red-500 mt-1">{errors.full_name}</p>}
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Correo electrónico"
              className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#005CB9] outline-none"
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>
          <div>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Teléfono (10 dígitos)"
              className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#005CB9] outline-none"
            />
            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <select
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#005CB9] outline-none"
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
              className="w-full min-h-[48px] px-4 rounded-xl border border-slate-200 focus:border-[#005CB9] outline-none"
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
          <p className="text-sm font-semibold text-[#1A1A1B] mb-2">¿Qué producto te interesa?</p>
          <div className="flex flex-wrap gap-2">
            {PRODUCTS.map((p) => (
              <button
                type="button"
                key={p.id}
                onClick={() => toggleProduct(p.id)}
                className="text-xs font-bold px-3 py-2 rounded-full border-2 transition-colors"
                style={{
                  borderColor: p.color,
                  backgroundColor: products.includes(p.id) ? p.color : "white",
                  color: products.includes(p.id) ? "white" : p.color,
                }}
              >
                {p.id}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[48px] rounded-full text-white font-bold shadow-lg disabled:opacity-60"
          style={{ background: "linear-gradient(90deg,#005CB9,#F39200)" }}
        >
          {submitting ? "Enviando..." : "Obtener mi cupón"}
        </button>
      </form>
    </div>
  );
}