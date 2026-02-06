import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@/app/store';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import toast from 'react-hot-toast';
import { PatientForm } from './PatientForm';

export function PacientesPage() {
    const { state, dispatch } = useApp();
    const nav = useNavigate();

    const [open, setOpen] = useState(false);
    const [edit, setEdit] = useState(null);
    const [q, setQ] = useState('');

    const filtered = useMemo(() => {
        const t = q.trim().toLowerCase();
        if (!t) return state.patients;
        return state.patients.filter((p) => (p.nombre + ' ' + p.telefono + ' ' + p.email).toLowerCase().includes(t));
    }, [state.patients, q]);

    const columns = [
        {
            key: 'nombre',
            header: 'Paciente',
            render: (r) => (
                <button
                    className="text-left"
                    onClick={() => nav(`/pacientes/${r.id}`)}
                    title="Abrir expediente"
                >
                    <div className="font-semibold hover:underline">{r.nombre}</div>
                    <div className="text-xs text-slate-400">{r.telefono || 'Sin teléfono'} • {r.email || 'Sin email'}</div>
                </button>
            ),
        },
        { key: 'sexo', header: 'Sexo', render: (r) => <Badge tone="neutral">{r.sexo || '—'}</Badge> },
        { key: 'nacimiento', header: 'Nacimiento', render: (r) => <span className="text-slate-200">{r.nacimiento || '—'}</span> },
        {
            key: 'actions',
            header: '',
            render: (r) => (
                <div className="flex justify-end gap-2">
                    <Button variant="soft" onClick={() => setEdit(r)}>Editar</Button>
                    <Button
                        variant="danger"
                        onClick={() => {
                            dispatch({ type: 'patient/delete', payload: r.id });
                            toast.success('Paciente eliminado');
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
                title="Pacientes"
                subtitle="CRUD de pacientes + acceso a expediente clínico."
                right={
                    <>
                        <input
                            className="hidden md:block w-[260px] rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-sky-400/30"
                            placeholder="Buscar paciente..."
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                        />
                        <Button onClick={() => setOpen(true)}>Registrar paciente</Button>
                    </>
                }
            />

            <Card className="p-4">
                <Table
                    columns={columns}
                    rows={filtered.map((x) => ({ ...x, _rowKey: x.id }))}
                    emptyText="No hay pacientes registrados."
                />
            </Card>

            <Modal open={open} onClose={() => setOpen(false)} title="Registrar paciente">
                <PatientForm
                    onCancel={() => setOpen(false)}
                    onSubmit={(payload) => dispatch({ type: 'patient/add', payload })}
                />
            </Modal>

            <Modal open={!!edit} onClose={() => setEdit(null)} title="Editar paciente">
                {edit ? (
                    <PatientForm
                        initial={edit}
                        onCancel={() => setEdit(null)}
                        onSubmit={(payload) => dispatch({ type: 'patient/update', payload: { id: edit.id, patch: payload } })}
                    />
                ) : null}
            </Modal>
        </div>
    );
}
