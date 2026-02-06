import React from 'react';

export function Field({ label, hint, children }) {
    return (
        <label className="block">
            <div className="mb-1 flex items-end justify-between">
                <span className="text-xs font-semibold text-slate-200">{label}</span>
                {hint ? <span className="text-[11px] text-slate-400">{hint}</span> : null}
            </div>
            {children}
        </label>
    );
}

export function Input(props) {
    return (
        <input
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-sky-400/30"
            {...props}
        />
    );
}

export function Select(props) {
    return (
        <select
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-sky-400/30"
            {...props}
        />
    );
}

export function Textarea(props) {
    return (
        <textarea
            className="w-full min-h-[90px] rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-sky-400/30"
            {...props}
        />
    );
}
