import React from 'react';

export function Table({ columns, rows, emptyText = 'Sin datos' }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white/60">
            <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                    <thead className="bg-black/5 text-[color:var(--muted)]">
                        <tr>
                            {columns.map((c) => (
                                <th key={c.key} className="px-4 py-3 font-semibold">
                                    {c.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[color:var(--border2)]">
                        {rows.length === 0 ? (
                            <tr>
                                <td className="px-4 py-6 text-[color:var(--muted2)]" colSpan={columns.length}>
                                    {emptyText}
                                </td>
                            </tr>
                        ) : (
                            rows.map((r) => (
                                <tr key={r._rowKey} className="hover:bg-black/5 transition">
                                    {columns.map((c) => (
                                        <td key={c.key} className="px-4 py-3 text-[color:var(--text)]">
                                            {c.render ? c.render(r) : r[c.key]}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
