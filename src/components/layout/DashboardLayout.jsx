import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { UIProvider } from "@/app/ui";

export function DashboardLayout() {
    const [search, setSearch] = useState("");

    return (
        <UIProvider>
            <div className="min-h-screen">
                <div className="pointer-events-none fixed inset-0 -z-10">
                    <div className="absolute inset-0 app-dots" />
                </div>

                <div className="mx-auto flex max-w-[1400px] gap-4 p-4">
                    <Sidebar />
                    <main className="flex-1 space-y-4">
                        <Topbar search={search} setSearch={setSearch} />
                        <Outlet context={{ search }} />
                    </main>
                </div>
            </div>
        </UIProvider>
    );
}
