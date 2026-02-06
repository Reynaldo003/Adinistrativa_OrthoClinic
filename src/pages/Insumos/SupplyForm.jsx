import React, { useState } from 'react';
import { Field, Input, Select } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';

export function SupplyForm({ initial, onCancel, onSubmit }) {
    const [form, setForm] = useState(() => ({
        nombre: initial?.nombre || '',
        categoria: initial?.categoria || 'Insumo',
        cantidad: initial?.cantidad ?? 0,
        minimo: initial?.minimo ?? 0,
        unidad: initial?.unidad || 'pzas',
    }));

    function change(k, v) {
        setForm((s) => ({ ...s, [k]: v }));
    }

    function submit(e) {
        e.preventDefault();
        if (!form.nombre.trim()) return toast.error('Nombre requerido');
        onSubmit?.({
            ...form,
            cantidad: Number(form.cantidad || 0),
            minimo: Number(form.minimo || 0),
        });
        onCancel?.();
    }

    return (
        <form onSubmit={submit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="md:col-span-2">
                    <Field label="Nombre">
                        <Input value={form.nombre} onChange={(e) => change('nombre', e.target.value)} />
                    </Field>
                </div>

                <Field label="Categoría">
                    <Select value={form.categoria} onChange={(e) => change('categoria', e.target.value)}>
                        <option>Insumo</option>
                        <option>Medicamento</option>
                    </Select>
                </Field>

                <Field label="Unidad">
                    <Input value={form.unidad} onChange={(e) => change('unidad', e.target.value)} placeholder="pzas, cajas, ml..." />
                </Field>

                <Field label="Cantidad">
                    <Input type="number" value={form.cantidad} onChange={(e) => change('cantidad', e.target.value)} />
                </Field>

                <Field label="Stock mínimo">
                    <Input type="number" value={form.minimo} onChange={(e) => change('minimo', e.target.value)} />
                </Field>
            </div>

            <div className="flex justify-end gap-2">
                <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
                <Button type="submit">{initial ? 'Guardar cambios' : 'Agregar'}</Button>
            </div>
        </form>
    );
}
