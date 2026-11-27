import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import ProductoOnlineForm from "./ProductoOnlineForm";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Plus, ExternalLink } from "lucide-react";

const payloadOf = (data) => {
  const { id, created_date, updated_date, created_by_id, ...rest } = data;
  return rest;
};

export default function ProductosOnlineAdmin({ canEdit }) {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () =>
    base44.entities.ProductoOnline.list({ sort: "producto", limit: 100 }).then((p) => setItems(p.items));

  useEffect(() => {
    load();
  }, []);

  const save = async (data) => {
    setSaving(true);
    const payload = payloadOf(data);
    if (data.id) {
      await base44.entities.ProductoOnline.update(data.id, payload);
    } else {
      await base44.entities.ProductoOnline.create(payload);
    }
    setSaving(false);
    setEditing(null);
    load();
  };

  const remove = async (item) => {
    if (!window.confirm(`¿Eliminar “${item.producto}”?`)) return;
    await base44.entities.ProductoOnline.delete(item.id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-4">
        <p className="text-sm text-slate-500">{items.length} productos en línea</p>
        <Button
          onClick={() => setEditing({})}
          className="bg-[#F2854D] hover:bg-[#F2854D]/90 text-white"
          disabled={!canEdit}
        >
          <Plus className="w-4 h-4 mr-1" /> Agregar producto
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center gap-3"
          >
            <div className="min-w-0 flex-1">
              <p className="font-heading font-extrabold text-[#0f2249] leading-tight">{item.producto}</p>
              <p className="text-xs text-slate-500">
                {[item.beneficio, item.tienda].filter(Boolean).join(" · ")}
              </p>
              {item.url_compra && (
                <a
                  href={item.url_compra}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-[#005CB9] inline-flex items-center gap-1 mt-1 hover:underline"
                >
                  Ver enlace <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button size="icon" variant="outline" onClick={() => setEditing(item)} disabled={!canEdit}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" onClick={() => remove(item)} disabled={!canEdit}>
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!editing} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>{editing?.id ? "Editar producto" : "Nuevo producto"}</DialogTitle>
          </DialogHeader>
          {editing && (
            <ProductoOnlineForm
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