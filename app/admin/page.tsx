'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SiteShell } from '@/components/SiteShell';

type Row = Record<string, any>;

function formatValue(v: any) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (v instanceof Date) return v.toISOString();
  return JSON.stringify(v);
}

function Table({ title, rows }: { title: string; rows: Row[] }) {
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
    <div className="rounded-3xl border border-border bg-card overflow-hidden">
      <div className="px-6 py-5 border-b border-border flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold">{title}</div>
          <div className="text-sm text-muted-foreground mt-1">Showing latest {rows.length} items</div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-background/40">
            <tr>
              {columns.map((c) => (
                <th key={c} className="text-left px-6 py-3 font-semibold text-muted-foreground whitespace-nowrap">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-border/60">
                {columns.map((c) => (
                  <td key={c} className="px-6 py-3 text-foreground/90 align-top">
                    <span className="block max-w-[480px] truncate">{formatValue(r?.[c])}</span>
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td className="px-6 py-6 text-muted-foreground" colSpan={columns.length}>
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

export default function AdminDashboardPage() {
  const router = useRouter();

  const [contacts, setContacts] = useState<Row[]>([]);
  const [leads, setLeads] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const [cRes, lRes] = await Promise.all([
        fetch('/api/admin/contacts'),
        fetch('/api/admin/leads'),
      ]);

      if (cRes.status === 401 || lRes.status === 401) {
        router.push('/admin/login');
        return;
      }

      const cJson = await cRes.json().catch(() => ({ data: [] }));
      const lJson = await lRes.json().catch(() => ({ data: [] }));
      setContacts(Array.isArray(cJson?.data) ? cJson.data : []);
      setLeads(Array.isArray(lJson?.data) ? lJson.data : []);
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => null);
    router.push('/admin/login');
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SiteShell>
      <div className="pt-28 md:pt-32 pb-16">
        <div className="container mx-auto px-5 sm:px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-semibold tracking-tight">Admin Dashboard</h1>
              <p className="text-muted-foreground mt-3">Manage your incoming messages and leads.</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={load}
                className="rounded-xl border border-border bg-background px-4 py-2 text-sm font-semibold"
                disabled={loading}
              >
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>
              <button
                onClick={logout}
                className="rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold"
              >
                Logout
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8">
            <Table title="Contacts" rows={contacts} />
            <Table title="Leads" rows={leads} />
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
