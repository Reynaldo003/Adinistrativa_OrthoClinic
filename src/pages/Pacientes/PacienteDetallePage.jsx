import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "@/app/store";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";
import { Modal } from "@/components/ui/Modal";
import { PatientForm } from "./PatientForm";
import { fmtHuman, asDate } from "@/utils/dates";
import BodyPainMap from "@/components/medical/BodyPainMap";

export function PacienteDetallePage() {
    const { id } = useParams();
    const nav = useNavigate();
    const { state, dispatch } = useApp();

    const patient = state.patients.find((p) => p.id === id);
    const [edit, setEdit] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    const history = useMemo(() => {
        if (!patient) return [];
        return state.appointments
            .filter((a) => a.patientId === patient.id)
            .sort((a, b) => new Date(b.fechaHora) - new Date(a.fechaHora));
    }, [state.appointments, patient]);

    if (!patient) {
        return (
            <Card className="p-6">
                <div className="text-sm text-[color:var(--muted2)]">Paciente no encontrado.</div>
                <Button className="mt-3" onClick={() => nav("/pacientes")}>
                    Volver
                </Button>
            </Card>
        );
    }

    const safe = (v) => (v === undefined || v === null || v === "" ? "—" : v);
    const yesNo = (v) => (v === true ? "Sí" : v === false ? "No" : "—");

    const selected = useMemo(() => {
        const idToUse = selectedId || (history[0]?.id ?? null);
        return history.find((h) => h.id === idToUse) || null;
    }, [history, selectedId]);

    const tabItems = [
        {
            key: "resumen",
            label: "Resumen",
            content: (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 min-w-0">
                    <div className="space-y-4 lg:col-span-2">
                        <Card className="p-4">
                            <div className="text-sm font-extrabold text-[color:var(--text)]">Datos personales</div>
                            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                <Info label="Nombre completo" value={safe(patient.nombre)} />
                                <Info label="Edad" value={safe(patient.edad)} />
                                <Info label="Sexo" value={safe(patient.sexo)} />
                                <Info label="Fecha de nacimiento" value={safe(patient.nacimiento)} />
                                <Info label="Ocupación / trabajo" value={safe(patient.ocupacion)} />
                                <Info label="Teléfono / celular" value={safe(patient.telefono)} />
                                <Info label="Correo electrónico" value={safe(patient.email)} />
                                <Info className="md:col-span-2" label="Dirección completa" value={safe(patient.direccion)} />
                            </div>
                        </Card>

                        <Card className="p-4">
                            <div className="text-sm font-extrabold text-[color:var(--text)]">Antecedentes de salud</div>
                            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                <Info label="Diabetes" value={yesNo(patient.antecedentes?.diabetes)} />
                                <Info label="Presión alta" value={yesNo(patient.antecedentes?.presionAlta)} />
                                <Info label="Problemas del corazón" value={yesNo(patient.antecedentes?.corazon)} />
                                <Info label="Alergias" value={yesNo(patient.antecedentes?.alergias)} />
                                <Info label="Asma" value={yesNo(patient.antecedentes?.asma)} />
                                <Info label="Cirugías previas" value={yesNo(patient.antecedentes?.cirugiasPrevias)} />
                                <Info label="Fracturas anteriores" value={yesNo(patient.antecedentes?.fracturasAnteriores)} />
                                <Info label="Otras enfermedades" value={safe(patient.antecedentes?.otrasEnfermedades)} />
                                <Info className="md:col-span-2" label="Tratamientos previos" value={safe(patient.antecedentes?.tratamientosPrevios)} />
                            </div>
                        </Card>

                        <Card className="p-4">
                            <div className="text-sm font-extrabold text-[color:var(--text)]">Hábitos y estilo de vida</div>
                            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                <Info label="Fumo" value={yesNo(patient.habitos?.fumo)} />
                                <Info label="Tomo alcohol" value={yesNo(patient.habitos?.tomoAlcohol)} />
                                <Info label="Hago ejercicio regularmente" value={yesNo(patient.habitos?.hagoEjercicio)} />
                            </div>
                        </Card>

                        <Card className="p-4">
                            <div className="text-sm font-extrabold text-[color:var(--text)]">Notas clínicas</div>
                            <div className="mt-2 text-sm text-[color:var(--text)] whitespace-pre-wrap">{safe(patient.notas)}</div>
                        </Card>
                    </div>

                    <Card className="p-4">
                        <div className="text-sm font-extrabold text-[color:var(--text)]">Indicadores</div>
                        <div className="mt-3 space-y-2">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                                <div className="text-xs text-[color:var(--muted2)]">Visitas registradas</div>
                                <div className="mt-1 text-2xl font-extrabold">{history.length}</div>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                                <div className="text-xs text-[color:var(--muted2)]">Última visita</div>
                                <div className="mt-1 font-semibold">
                                    {history[0] ? fmtHuman(asDate(history[0].fechaHora), "dd MMM yyyy") : "—"}
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            ),
        },
        {
            key: "historial",
            label: "Historial clínico",
            content: (
                <div className="space-y-4">
                    <Card className="p-4">
                        <div className="text-sm font-extrabold text-[color:var(--text)]">Consultas / Citas</div>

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
                                                const active = selected?.id === h.id;
                                                return (
                                                    <tr key={h.id} className={active ? "bg-[color:var(--brand)]/8" : "hover:bg-black/5"}>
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
                                                                Ver detalle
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
                                <div className="text-sm font-extrabold text-[color:var(--text)]">Detalle por consulta</div>
                                <div className="text-xs text-[color:var(--muted2)]">
                                    {selected
                                        ? `Consulta seleccionada: ${new Date(selected.fechaHora).toLocaleString("es-MX")}`
                                        : "Selecciona una consulta del historial."}
                                </div>
                            </div>
                        </div>

                        {!selected ? null : (
                            <div className="mt-4 grid grid-cols-1 gap-4">
                                <Card className="p-4 bg-white/50 border border-[color:var(--border2)]">
                                    <div className="text-sm font-extrabold text-[color:var(--text)]">Dolor</div>

                                    <div className="mt-3 grid grid-cols-1 gap-3">
                                        <LabeledInput
                                            label="Tiempo con el problema"
                                            placeholder="Ej. 2 semanas"
                                            value={selected.dolorTiempo || ""}
                                            onChange={(v) => patchAppt(dispatch, selected.id, { dolorTiempo: v })}
                                        />

                                        <div>
                                            <div className="text-xs font-semibold text-[color:var(--muted)]">Nivel de dolor (0-10)</div>
                                            <div className="mt-2 flex flex-wrap gap-2">
                                                {Array.from({ length: 11 }).map((_, n) => (
                                                    <button
                                                        key={n}
                                                        type="button"
                                                        onClick={() => patchAppt(dispatch, selected.id, { dolorNivel: n })}
                                                        className={[
                                                            "h-9 w-9 rounded-xl border text-sm font-bold transition",
                                                            selected.dolorNivel === n
                                                                ? "border-[color:var(--brand)] bg-[color:var(--brand)]/12 text-[color:var(--text)]"
                                                                : "border-[color:var(--border)] bg-white/60 text-[color:var(--muted)] hover:bg-white",
                                                        ].join(" ")}
                                                        aria-label={`Dolor ${n}`}
                                                    >
                                                        {n}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="rounded-2xl border border-[color:var(--border)] bg-white/60 p-3">
                                            <div className="mt-3">
                                                <BodyPainMap
                                                    value={selected.pain || { front: [], back: [] }}
                                                    onChange={(nextPain) => patchAppt(dispatch, selected.id, { pain: nextPain })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                                <div className="space-y-4">
                                    <Card className="p-4 bg-white/50 border border-[color:var(--border2)]">
                                        <div className="text-sm font-extrabold text-[color:var(--text)]">
                                            Evaluación médica y/o terapéutica
                                        </div>

                                        <div className="mt-3 space-y-3">
                                            <LabeledInput
                                                label="Diagnóstico preliminar"
                                                placeholder="Escribe el diagnóstico..."
                                                value={selected.evaluacion?.diagnostico || ""}
                                                onChange={(v) =>
                                                    patchNested(dispatch, selected.id, "evaluacion", { diagnostico: v }, selected.evaluacion)
                                                }
                                            />
                                            <LabeledInput
                                                label="Tratamiento o estudios sugeridos"
                                                placeholder="Escribe el tratamiento..."
                                                value={selected.evaluacion?.tratamiento || ""}
                                                onChange={(v) =>
                                                    patchNested(dispatch, selected.id, "evaluacion", { tratamiento: v }, selected.evaluacion)
                                                }
                                            />
                                            <LabeledTextarea
                                                label="Observaciones"
                                                placeholder="Notas y observaciones..."
                                                value={selected.evaluacion?.observaciones || ""}
                                                onChange={(v) =>
                                                    patchNested(dispatch, selected.id, "evaluacion", { observaciones: v }, selected.evaluacion)
                                                }
                                            />
                                        </div>
                                    </Card>

                                    <Card className="p-4 bg-white/50 border border-[color:var(--border2)]">
                                        <div className="text-sm font-extrabold text-[color:var(--text)]">Consentimiento informado</div>

                                        <div className="mt-3 space-y-3">
                                            <label className="flex items-center gap-2 text-sm text-[color:var(--text)]">
                                                <input
                                                    type="checkbox"
                                                    className="h-4 w-4"
                                                    checked={!!selected.consentimiento?.autorizo}
                                                    onChange={(e) =>
                                                        patchNested(dispatch, selected.id, "consentimiento", { autorizo: e.target.checked }, selected.consentimiento)
                                                    }
                                                />
                                                Autorizo valoración y tratamiento
                                            </label>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                <LabeledInput
                                                    label="Firma del paciente (texto)"
                                                    placeholder="Nombre / firma"
                                                    value={selected.consentimiento?.firma || ""}
                                                    onChange={(v) =>
                                                        patchNested(dispatch, selected.id, "consentimiento", { firma: v }, selected.consentimiento)
                                                    }
                                                />
                                                <LabeledInput
                                                    label="Fecha"
                                                    placeholder="dd/mm/aaaa"
                                                    value={selected.consentimiento?.fecha || ""}
                                                    onChange={(v) =>
                                                        patchNested(dispatch, selected.id, "consentimiento", { fecha: v }, selected.consentimiento)
                                                    }
                                                />
                                            </div>

                                            <div className="text-xs text-[color:var(--muted2)]">
                                                Nota: aquí guardamos el consentimiento por consulta (como en tu formato físico).
                                            </div>
                                        </div>
                                    </Card>
                                </div>


                            </div>
                        )}
                    </Card>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-4">
            <SectionHeader
                title="Expediente del paciente"
                subtitle="Resumen + historial. (Luego aquí conectaremos notas médicas estructuradas.)"
                right={
                    <>
                        <Button variant="ghost" onClick={() => nav("/pacientes")}>
                            Volver
                        </Button>
                        <Button variant="soft" onClick={() => setEdit(true)}>
                            Editar datos
                        </Button>
                    </>
                }
            />

            <Card className="p-4">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <div className="text-lg font-extrabold">{patient.nombre}</div>
                        <div className="text-sm text-[color:var(--muted2)]">
                            {patient.telefono || "—"} • {patient.email || "—"}
                        </div>
                    </div>
                    <Badge tone="neutral">ID: {patient.id.slice(0, 8)}…</Badge>
                </div>
            </Card>

            <Tabs items={tabItems} />

            <Modal open={edit} onClose={() => setEdit(false)} title="Editar paciente">
                <PatientForm
                    initial={patient}
                    onCancel={() => setEdit(false)}
                    onSubmit={(payload) =>
                        dispatch({ type: "patient/update", payload: { id: patient.id, patch: payload } })
                    }
                />
            </Modal>
        </div>
    );
}

function Info({ label, value, className = "" }) {
    return (
        <div className={["rounded-2xl border border-[color:var(--border2)] bg-white/60 p-3", className].join(" ")}>
            <div className="text-xs font-semibold text-[color:var(--muted)]">{label}</div>
            <div className="mt-1 font-semibold text-[color:var(--text)] break-words">{value}</div>
        </div>
    );
}

function LabeledInput({ label, value, onChange, placeholder = "" }) {
    return (
        <label className="block">
            <div className="text-xs font-semibold text-[color:var(--muted)]">{label}</div>
            <input
                className="mt-1 w-full rounded-2xl border border-[color:var(--border)] bg-white/70 px-3 py-2 text-sm text-[color:var(--text)] outline-none focus:ring-2 focus:ring-[color:var(--brand)]/30"
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
            />
        </label>
    );
}

function LabeledTextarea({ label, value, onChange, placeholder = "" }) {
    return (
        <label className="block">
            <div className="text-xs font-semibold text-[color:var(--muted)]">{label}</div>
            <textarea
                className="mt-1 min-h-[110px] w-full resize-y rounded-2xl border border-[color:var(--border)] bg-white/70 px-3 py-2 text-sm text-[color:var(--text)] outline-none focus:ring-2 focus:ring-[color:var(--brand)]/30"
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
            />
        </label>
    );
}

function patchAppt(dispatch, id, patch) {
    dispatch({
        type: "appt/update",
        payload: { id, patch },
    });
}

function patchNested(dispatch, id, key, patch, current) {
    patchAppt(dispatch, id, { [key]: { ...(current || {}), ...patch } });
}
