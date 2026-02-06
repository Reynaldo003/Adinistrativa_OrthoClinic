import React, { useState } from 'react';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';

export function PatientForm({ initial, onCancel, onSubmit }) {
    const [form, setForm] = useState(() => ({
        nombre: initial?.nombre || '',
        telefono: initial?.telefono || '',
        email: initial?.email || '',
        nacimiento: initial?.nacimiento || '',
        sexo: initial?.sexo || '',
        notas: initial?.notas || '',
    }));

    function change(k, v) {
        setForm((s) => ({ ...s, [k]: v }));
    }

    function submit(e) {
        e.preventDefault();
        if (!form.nombre.trim()) return toast.error('Nombre requerido');
        onSubmit?.({ ...form, nombre: form.nombre.trim() });
        onCancel?.();
    }

    return (
        <form onSubmit={submit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="md:col-span-2">
                    <Field label="Nombre completo">
                        <Input value={form.nombre} onChange={(e) => change('nombre', e.target.value)} />
                    </Field>
                </div>
                <Field label="Teléfono">
                    <Input value={form.telefono} onChange={(e) => change('telefono', e.target.value)} />
                </Field>
                <Field label="Email">
                    <Input value={form.email} onChange={(e) => change('email', e.target.value)} />
                </Field>
                <Field label="Nacimiento">
                    <Input type="date" value={form.nacimiento} onChange={(e) => change('nacimiento', e.target.value)} />
                </Field>
                <Field label="Sexo">
                    <Select value={form.sexo} onChange={(e) => change('sexo', e.target.value)}>
                        <option value="">—</option>
                        <option value="F">F</option>
                        <option value="M">M</option>
                        <option value="Otro">Otro</option>
                    </Select>
                </Field>
                <div className="md:col-span-2">
                    <Field label="Notas clínicas (resumen)">
                        <Textarea value={form.notas} onChange={(e) => change('notas', e.target.value)} />
                    </Field>
                </div>
            </div>

            <div className="flex justify-end gap-2">
                <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
                <Button type="submit">{initial ? 'Guardar cambios' : 'Registrar'}</Button>
            </div>
        </form>
    );
}
