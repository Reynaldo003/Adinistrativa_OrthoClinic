import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
    CalendarDaysIcon,
    ChartBarSquareIcon,
    CubeIcon,
    UsersIcon,
} from "@heroicons/react/24/outline";
import { cn } from "@/utils/cn";

import logo from "/logo.png";
import MiniCalendar from "@/pages/agenda/MiniCalendar";
import { useUI } from "@/app/ui";

const items = [
    { to: "/agenda", label: "Agenda", icon: CalendarDaysIcon },
    { to: "/ingresos", label: "Ingresos", icon: ChartBarSquareIcon },
    { to: "/insumos", label: "Insumos", icon: CubeIcon },
    { to: "/pacientes", label: "Pacientes", icon: UsersIcon },
    { to: "/acondicionamiento", label: "Acondicionamiento", icon: UsersIcon },
    { to: "/terapia", label: "Terapia", icon: UsersIcon },
];

export function Sidebar() {
    const location = useLocation();
    const isAgenda = location.pathname.startsWith("/agenda");
    const { agendaAnchorDate, setAgendaAnchorDate } = useUI();

    return (
        <aside className="hidden md:flex md:w-72 md:flex-col md:gap-4 md:p-2 md:sticky md:top-4 md:self-start md:max-h-[calc(100vh-2rem)] overflow-y-auto">
            <div className="rounded-2xl glass p-4">
                <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-white/70 border border-[color:var(--border)] grid place-items-center overflow-hidden">
                        <img src={logo} alt="Ortho Clinic Córdoba" className="h-10 w-10 object-contain" />
                    </div>
                    <div>
                        <div className="text-sm font-extrabold text-[color:var(--text)] tracking-tight">
                            Ortho Clinic Córdoba
                        </div>
                        <div className="text-xs text-[color:var(--muted2)]">Panel administrativo</div>
                    </div>
                </div>
            </div>

            <div className="rounded-2xl glass p-2">
                {items.map((it) => (
                    <NavLink
                        key={it.to}
                        to={it.to}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition",
                                isActive
                                    ? "bg-[color:var(--brand)]/15 text-[color:var(--text)] border border-[color:var(--brand)]/25"
                                    : "text-[color:var(--text)] hover:bg-black/5"
                            )
                        }
                    >
                        <it.icon className="h-5 w-5 text-[color:var(--brand)]" />
                        {it.label}
                    </NavLink>
                ))}
            </div>

            {/* 👇 Solo en Agenda */}
            {isAgenda ? (
                <MiniCalendar value={agendaAnchorDate} onChange={setAgendaAnchorDate} />
            ) : null}
        </aside>
    );
}
