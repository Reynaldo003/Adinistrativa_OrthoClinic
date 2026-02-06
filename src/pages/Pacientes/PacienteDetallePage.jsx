import React, { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '@/app/store';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { Table } from '@/components/ui/Table';
import { Modal } from '@/components/ui/Modal';
import { PatientForm } from './PatientForm';
import { fmtHuman, asDate } from '@/utils/dates';
import BodyPainMap from "@/components/medical/BodyPainMap";

export function PacienteDetallePage() {
    const { id } = useParams();
    const nav = useNavigate();
    const { state, dispatch } = useApp();


    const patient = state.patients.find((p) => p.id === id);
    const [edit, setEdit] = useState(false);

    const history = useMemo(() => {
        if (!patient) return [];
        return state.appointments
            .filter((a) => a.patientId === patient.id)
            .sort((a, b) => new Date(b.fechaHora) - new Date(a.fechaHora));
    }, [state.appointments, patient]);

    if (!patient) {
        return (
            <Card className="p-6">
                <div className="text-sm text-slate-300">Paciente no encontrado.</div>
                <Button className="mt-3" onClick={() => nav('/pacientes')}>Volver</Button>
            </Card>
        );
    }

    const [selectedId, setSelectedId] = useState(null);

    const selected = useMemo(() => {
        const idToUse = selectedId || (history[0]?.id ?? null);
        return history.find((h) => h.id === idToUse) || null;
    }, [history, selectedId]);

    const columns = [
        { key: 'fechaHora', header: 'Fecha', render: (r) => fmtHuman(asDate(r.fechaHora), "dd MMM yyyy, HH:mm") },
        { key: 'motivo', header: 'Molestia / Motivo' },
        { key: 'duracionMin', header: 'Duración', render: (r) => `${r.duracionMin} min` },
        { key: 'estado', header: 'Estado', render: (r) => <Badge tone={r.estado === 'CANCELADA' ? 'bad' : r.estado === 'COMPLETADA' ? 'ok' : 'info'}>{r.estado}</Badge> },
    ];

    const tabItems = [
        {
            key: 'resumen',
            label: 'Resumen',
            content: (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <Card className="p-4 lg:col-span-2">
                        <div className="text-sm font-extrabold">Datos del paciente</div>
                        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                                <div className="text-xs text-slate-400">Nombre</div>
                                <div className="mt-1 font-semibold">{patient.nombre}</div>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                                <div className="text-xs text-slate-400">Teléfono</div>
                                <div className="mt-1 font-semibold">{patient.telefono || '—'}</div>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                                <div className="text-xs text-slate-400">Email</div>
                                <div className="mt-1 font-semibold">{patient.email || '—'}</div>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                                <div className="text-xs text-slate-400">Nacimiento</div>
                                <div className="mt-1 font-semibold">{patient.nacimiento || '—'}</div>
                            </div>
                            <div className="md:col-span-2 rounded-2xl border border-white/10 bg-white/5 p-3">
                                <div className="text-xs text-slate-400">Notas clínicas</div>
                                <div className="mt-1 text-slate-200 whitespace-pre-wrap">{patient.notas || '—'}</div>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-4">
                        <div className="text-sm font-extrabold">Indicadores</div>
                        <div className="mt-3 space-y-2">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                                <div className="text-xs text-slate-400">Visitas registradas</div>
                                <div className="mt-1 text-2xl font-extrabold">{history.length}</div>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                                <div className="text-xs text-slate-400">Última visita</div>
                                <div className="mt-1 font-semibold">
                                    {history[0] ? fmtHuman(asDate(history[0].fechaHora), "dd MMM yyyy") : '—'}
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            ),
        },
        {
            key: 'historial',
            label: 'Historial',
            content: (
                <Card className="p-4">
                    <div className="text-sm font-extrabold">Consultas / Citas</div>
                    <div className="mt-3">
                        <Table
                            columns={columns}
                            rows={history.map((h) => ({ ...h, _rowKey: h.id }))}
                            emptyText="Sin historial todavía."
                        />
                    </div>
                </Card>
            ),
        },
        {
            key: "motivo",
            label: "Motivo Consulta",
            content: (
                <div className="space-y-4">
                    <Card className="p-4">
                        <div className="text-sm font-extrabold text-[color:var(--text)]">Historial de consultas</div>
                        <div className="mt-3">
                            <div className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white/60">
                                <table className="min-w-full text-left text-sm">
                                    <thead className="bg-black/5 text-[color:var(--muted)]">
                                        <tr>
                                            <th className="px-4 py-3 font-semibold">Fecha</th>
                                            <th className="px-4 py-3 font-semibold">Motivo</th>
                                            <th className="px-4 py-3 font-semibold">Estado</th>
                                            <th className="px-4 py-3 font-semibold"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[color:var(--border2)]">
                                        {history.length === 0 ? (
                                            <tr>
                                                <td className="px-4 py-6 text-[color:var(--muted2)]" colSpan={4}>
                                                    Sin historial todavía.
                                                </td>
                                            </tr>
                                        ) : (
                                            history.map((h) => {
                                                const active = (selected?.id === h.id);
                                                return (
                                                    <tr
                                                        key={h.id}
                                                        className={active ? "bg-[color:var(--brand)]/8" : "hover:bg-black/5"}
                                                    >
                                                        <td className="px-4 py-3 text-[color:var(--text)]">
                                                            {new Date(h.fechaHora).toLocaleString("es-MX")}
                                                        </td>
                                                        <td className="px-4 py-3 text-[color:var(--text)]">{h.motivo || "—"}</td>
                                                        <td className="px-4 py-3">
                                                            <Badge tone={h.estado === "CANCELADA" ? "bad" : h.estado === "COMPLETADA" ? "ok" : "info"}>
                                                                {h.estado}
                                                            </Badge>
                                                        </td>
                                                        <td className="px-4 py-3 text-right">
                                                            <Button variant="soft" onClick={() => setSelectedId(h.id)}>
                                                                Editar dolor
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-4">
                        <div className="flex items-end justify-between gap-2">
                            <div>
                                <div className="text-sm font-extrabold text-[color:var(--text)]">Mapa de dolor de la consulta</div>
                                <div className="text-xs text-[color:var(--muted2)]">
                                    Consulta seleccionada: {selected ? new Date(selected.fechaHora).toLocaleString("es-MX") : "—"}
                                </div>
                            </div>
                        </div>

                        <div className="mt-3">
                            {selected ? (
                                <BodyPainMap
                                    value={selected.pain || { front: [], back: [] }}
                                    onChange={(nextPain) => {
                                        dispatch({
                                            type: "appt/update",
                                            payload: {
                                                id: selected.id,
                                                patch: { pain: nextPain },
                                            },
                                        });
                                    }}
                                />
                            ) : (
                                <div className="text-sm text-[color:var(--muted2)]">Selecciona una consulta del historial.</div>
                            )}
                        </div>
                    </Card>
                </div>
            ),
        }
    ];

    return (
        <div className="space-y-4">
            <SectionHeader
                title="Expediente del paciente"
                subtitle="Resumen + historial. (Luego aquí conectaremos notas médicas estructuradas.)"
                right={
                    <>
                        <Button variant="ghost" onClick={() => nav('/pacientes')}>Volver</Button>
                        <Button variant="soft" onClick={() => setEdit(true)}>Editar datos</Button>
                    </>
                }
            />

            <Card className="p-4">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <div className="text-lg font-extrabold">{patient.nombre}</div>
                        <div className="text-sm text-slate-400">{patient.telefono || '—'} • {patient.email || '—'}</div>
                    </div>
                    <Badge tone="neutral">ID: {patient.id.slice(0, 8)}…</Badge>
                </div>
            </Card>

            <Tabs items={tabItems} />

            <Modal open={edit} onClose={() => setEdit(false)} title="Editar paciente">
                <PatientForm
                    initial={patient}
                    onCancel={() => setEdit(false)}
                    onSubmit={(payload) => dispatch({ type: 'patient/update', payload: { id: patient.id, patch: payload } })}
                />
            </Modal>
        </div>
    );
}
