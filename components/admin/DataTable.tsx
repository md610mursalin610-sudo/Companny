'use client';

import React, { useMemo } from 'react';

export type Row = Record<string, any>;

function formatValue(v: any) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (v instanceof Date) return v.toISOString();
  return JSON.stringify(v);
}

export function DataTable({ title, rows }: { title: string; rows: Row[] }) {
  const columns = useMemo(() => {
    const keys = new Set<string>();
    for (const r of rows) {
      Object.keys(r || {}).forEach((k) => keys.add(k));
    }
    const preferred = ['created_at', 'name', 'email', 'project_type', 'budget', 'timeline', 'message', 'source'];
    const sorted = [...keys].sort((a, b) => {
      const ai = preferred.indexOf(a);
      const bi = preferred.indexOf(b);
      if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
      return a.localeCompare(b);
    });
    return sorted.slice(0, 8);
  }, [rows]);

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <div>
          <div className="text-base font-semibold">{title}</div>
          <div className="text-sm text-muted-foreground mt-1">Showing latest {rows.length} items</div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-background/40">
            <tr>
              {columns.map((c) => (
                <th key={c} className="text-left px-5 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-border/60">
                {columns.map((c) => (
                  <td key={c} className="px-5 py-3 text-foreground/90 align-top">
                    <span className="block max-w-[520px] truncate">{formatValue(r?.[c])}</span>
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td className="px-5 py-6 text-muted-foreground" colSpan={Math.max(columns.length, 1)}>
                  No data yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
