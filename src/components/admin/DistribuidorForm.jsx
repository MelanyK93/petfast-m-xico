import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

const FIELDS = [
  { key: "nombre", label: "Nombre" },
  { key: "sucursal", label: "Sucursal" },
  { key: "direccion", label: "Dirección" },
  { key: "colonia", label: "Colonia" },
  { key: "ciudad", label: "Ciudad" },
  { key: "estado", label: "Estado" },
  { key: "codigo_postal", label: "Código postal" },
  { key: "latitud", label: "Latitud", type: "number" },
  { key: "longitud", label: "Longitud", type: "number" },
  { key: "telefono", label: "Teléfono" },
  { key: "whatsapp", label: "WhatsApp (10 dígitos)" },
  { key: "tipo_venta", label: "Tipo de venta" },
  { key: "email", label: "Email" },
  { key: "sitio_web", label: "Sitio web" },
  { key: "tienda_online_url", label: "Tienda en línea (URL)" },
  { key: "google_maps_url", label: "Google Maps (URL)" },
  { key: "whatsapp_url", label: "WhatsApp (URL)" },
];

export default function DistribuidorForm({ value, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState({ activo: true, ...value });
  const set = (key, v) => setForm((f) => ({ ...f, [key]: v }));

  const submit = (e) => {
    e.preventDefault();
    const payload = { ...form };
    payload.latitud = form.latitud === "" || form.latitud == null ? undefined : Number(form.latitud);
    payload.longitud = form.longitud === "" || form.longitud == null ? undefined : Number(form.longitud);
    onSubmit(payload);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {FIELDS.map((f) => (
          <div key={f.key} className="space-y-1">
            <Label htmlFor={f.key} className="text-xs font-bold text-[#0f2249]">
              {f.label}
            </Label>
            <Input
              id={f.key}
              type={f.type || "text"}
              step={f.type === "number" ? "any" : undefined}
              value={form[f.key] ?? ""}
              onChange={(e) => set(f.key, e.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="space-y-1">
        <Label htmlFor="notas" className="text-xs font-bold text-[#0f2249]">
          Notas internas (no se muestran en el sitio)
        </Label>
        <Textarea id="notas" rows={2} value={form.notas ?? ""} onChange={(e) => set("notas", e.target.value)} />
      </div>

      <div className="flex items-center gap-3">
        <Switch checked={!!form.activo} onCheckedChange={(v) => set("activo", v)} id="activo" />
        <Label htmlFor="activo" className="text-sm text-[#0f2249]">
          Visible en el sitio (activo)
        </Label>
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