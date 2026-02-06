import React from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { Input } from '@/components/ui/Field';

export function Topbar({ search, setSearch }) {
    return (
        <div className="flex items-center justify-between gap-3 rounded-2xl glass p-3">
            <div className="flex items-center gap-2">
                <div className="text-sm font-bold text-[color:var(--text)]">Dashboard</div>
                <span className="text-xs text-[color:var(--muted2)]">• Clínica</span>
            </div>

            <div className="w-[320px] hidden md:block">
                <div className="relative">
                    <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-[color:var(--muted2)]" />
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar en la pantalla..."
                        className="pl-10 bg-white/70"
                    />
                </div>
            </div>
        </div>
    );
}
