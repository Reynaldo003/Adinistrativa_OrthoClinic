import React from 'react';
import { Card } from './Card';

export function Stat({ title, value, hint, right }) {
    return (
        <Card className="p-4">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <div className="text-xs text-slate-400">{title}</div>
                    <div className="mt-1 text-2xl font-extrabold text-slate-100 tracking-tight">{value}</div>
                    {hint ? <div className="mt-1 text-xs text-slate-400">{hint}</div> : null}
                </div>
                {right ? <div className="text-slate-300">{right}</div> : null}
            </div>
        </Card>
    );
}
