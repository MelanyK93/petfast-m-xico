import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { IMAGES } from "@/components/petfast/productsData";
import DistribuidoresAdmin from "@/components/admin/DistribuidoresAdmin";
import ProductosOnlineAdmin from "@/components/admin/ProductosOnlineAdmin";
import { ArrowLeft, Store, ShoppingCart, ShieldAlert } from "lucide-react";

export default function Admin() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("distribuidores");

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const isAdmin = user?.role === "admin";

  const tabClass = (id) =>
    `inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full text-sm font-bold transition-colors ${
      tab === id ? "bg-[#F2854D] text-white shadow-md" : "bg-slate-100 text-[#0f2249] hover:bg-slate-200"
    }`;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={IMAGES.logo} alt="PETFAST" className="h-9 w-auto" />
            <span className="text-sm font-bold text-[#0f2249]">Administración</span>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#005CB9] hover:text-[#F2854D]">
            <ArrowLeft className="w-4 h-4" /> Volver al sitio
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0f2249] mb-1">
          Distribuidores y compra en línea
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          Agrega, edita y activa o desactiva los distribuidores y los productos de compra en línea sin tocar código.
        </p>

        {user && !isAdmin && (
          <div className="mb-6 rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              Tu usuario no tiene permisos de administrador. Puedes consultar la información, pero no editarla.
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setTab("distribuidores")} className={tabClass("distribuidores")}>
            <Store className="w-4 h-4" /> Distribuidores
          </button>
          <button onClick={() => setTab("productos")} className={tabClass("productos")}>
            <ShoppingCart className="w-4 h-4" /> Productos en línea
          </button>
        </div>

        {tab === "distribuidores" ? (
          <DistribuidoresAdmin canEdit={isAdmin} />
        ) : (
          <ProductosOnlineAdmin canEdit={isAdmin} />
        )}
      </main>
    </div>
  );
}