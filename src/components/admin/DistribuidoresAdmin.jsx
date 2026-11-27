import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import DistribuidorForm from "./DistribuidorForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Pencil, Trash2, Plus, MapPin } from "lucide-react";

const payloadOf = (data) => {
  const { id, created_date, updated_date, created_by_id, ...rest } = data;
  return rest;
};

export default function DistribuidoresAdmin({ canEdit }) {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () => base44.entities.Distribuidor.list({ sort: "nombre", limit: 200 }).then((p) => setItems(p.items));

  useEffect(() => {
    load();
  }, []);

  const save = async (data) => {
    setSaving(true);
    const payload = payloadOf(data);
    if (data.id) {
      await base44.entities.Distribuidor.update(data.id, payload);
    } else {
      await base44.entities.Distribuidor.create(payload);
    }
    setSaving(false);
    setEditing(null);
    load();
  };

  const toggle = async (d) => {
    await base44.entities.Distribuidor.update(d.id, { activo: !d.activo });
    load();
  };

  const remove = async (d) => {
    if (!window.confirm(`¿Eliminar “${d.nombre}”? Esta acción no se puede deshacer.`)) return;
    await base44.entities.Distribuidor.delete(d.id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-4">
        <p className="text-sm text-slate-500">{items.length} distribuidores registrados</p>
        <Button
          onClick={() => setEditing({ activo: true })}
          className="bg-[#F2854D] hover:bg-[#F2854D]/90 text-white"
          disabled={!canEdit}
        >
          <Plus className="w-4 h-4 mr-1" /> Agregar distribuidor
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((d) => (
          <div
            key={d.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center gap-3"
          >
            <div className="min-w-0 flex-1">
              <p className="font-heading font-extrabold text-[#0f2249] leading-tight">{d.nombre}</p>
              <p className="text-xs text-slate-500">
                {[d.sucursal, d.ciudad, d.estado].filter(Boolean).join(" · ")}
              </p>
              <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {d.latitud && d.longitud ? `${d.latitud}, ${d.longitud}` : "Sin coordenadas"}
                {d.telefono ? ` · Tel. ${d.telefono}` : ""}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Switch checked={!!d.activo} onCheckedChange={() => toggle(d)} disabled={!canEdit} />
                <span className="text-xs font-semibold text-slate-500">{d.activo ? "Activo" : "Inactivo"}</span>
              </div>
              <Button size="icon" variant="outline" onClick={() => setEditing(d)} disabled={!canEdit}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" onClick={() => remove(d)} disabled={!canEdit}>
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing?.id ? "Editar distribuidor" : "Nuevo distribuidor"}</DialogTitle>
          </DialogHeader>
          {editing && (
            <DistribuidorForm
              value={editing}
              onSubmit={save}
              onCancel={() => setEditing(null)}
              saving={saving}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}