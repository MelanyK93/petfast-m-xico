import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function ProductoOnlineForm({ value, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState({ ...value });
  const set = (key, v) => setForm((f) => ({ ...f, [key]: v }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label htmlFor="producto" className="text-xs font-bold text-[#0f2249]">Producto</Label>
          <Input id="producto" value={form.producto ?? ""} onChange={(e) => set("producto", e.target.value)} />
        </div>
        <div className="space-y-1">
          <Label htmlFor="beneficio" className="text-xs font-bold text-[#0f2249]">Beneficio</Label>
          <Input id="beneficio" value={form.beneficio ?? ""} onChange={(e) => set("beneficio", e.target.value)} />
        </div>
        <div className="space-y-1">
          <Label htmlFor="tienda" className="text-xs font-bold text-[#0f2249]">Tienda</Label>
          <Input id="tienda" value={form.tienda ?? ""} onChange={(e) => set("tienda", e.target.value)} />
        </div>
        <div className="space-y-1">
          <Label htmlFor="url_compra" className="text-xs font-bold text-[#0f2249]">URL de compra</Label>
          <Input id="url_compra" value={form.url_compra ?? ""} onChange={(e) => set("url_compra", e.target.value)} />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
          Cancelar
        </Button>
        <Button type="submit" disabled={saving} className="bg-[#F2854D] hover:bg-[#F2854D]/90 text-white">
          {saving ? "Guardando..." : "Guardar"}
        </Button>
      </div>
    </form>
  );
}