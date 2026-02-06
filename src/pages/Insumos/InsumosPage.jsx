import React, { useMemo, useState } from "react";
import { useApp } from "@/app/store";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Table } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import toast from "react-hot-toast";
import { SupplyForm } from "./SupplyForm";

export function InsumosPage() {
    const { state, dispatch } = useApp();
    const [open, setOpen] = useState(false);
    const [edit, setEdit] = useState(null);
    const [q, setQ] = useState("");

    const filtered = useMemo(() => {
        const t = q.trim().toLowerCase();
        if (!t) return state.supplies;
        return state.supplies.filter((s) => (s.nombre + " " + s.categoria).toLowerCase().includes(t));
    }, [state.supplies, q]);

    const columns = [
        { key: "nombre", header: "Nombre", render: (r) => <div className="font-semibold text-[color:var(--text)]">{r.nombre}</div> },
        { key: "categoria", header: "Categoría", render: (r) => <Badge tone="neutral">{r.categoria}</Badge> },
        { key: "cantidad", header: "Cantidad", render: (r) => `${r.cantidad} ${r.unidad}` },
        {
            key: "minimo",
            header: "Estado",
            render: (r) => {
                const low = r.cantidad <= r.minimo;
                return <Badge tone={low ? "warn" : "ok"}>{low ? "Bajo" : "OK"}</Badge>;
            },
        },
        {
            key: "actions",
            header: "",
            render: (r) => (
                <div className="flex justify-end gap-2">
                    <Button variant="soft" onClick={() => setEdit(r)}>Editar</Button>
                    <Button
                        variant="danger"
                        onClick={() => {
                            dispatch({ type: "supply/delete", payload: r.id });
                            toast.success("Eliminado");
                        }}
                    >
                        Eliminar
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-4">
            <SectionHeader
                title="Control de insumos"
                subtitle="Inventario con stock mínimo para alertas rápidas."
                right={
                    <>
                        <input
                            className="hidden md:block w-[260px] rounded-xl border border-[color:var(--border)] bg-white/70 px-3 py-2 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted2)] outline-none focus:ring-2 focus:ring-[color:var(--brand)]/30"
                            placeholder="Buscar insumo..."
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                        />
                        <Button onClick={() => setOpen(true)}>Agregar insumo</Button>
                    </>
                }
            />

            <Card className="p-4">
                <Table columns={columns} rows={filtered.map((x) => ({ ...x, _rowKey: x.id }))} emptyText="No hay insumos registrados." />
            </Card>

            <Modal open={open} onClose={() => setOpen(false)} title="Agregar insumo">
                <SupplyForm onCancel={() => setOpen(false)} onSubmit={(payload) => dispatch({ type: "supply/add", payload })} />
            </Modal>

            <Modal open={!!edit} onClose={() => setEdit(null)} title="Editar insumo">
                {edit ? (
                    <SupplyForm
                        initial={edit}
                        onCancel={() => setEdit(null)}
                        onSubmit={(payload) => dispatch({ type: "supply/update", payload: { id: edit.id, patch: payload } })}
                    />
                ) : null}
            </Modal>
        </div>
    );
}
