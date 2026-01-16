'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DataTable, Row } from '@/components/admin/DataTable';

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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
          <p className="text-sm text-muted-foreground mt-1">A quick snapshot of your latest requests.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={load}
            className="rounded-xl border border-border bg-background px-4 py-2 text-sm font-semibold hover:bg-accent disabled:opacity-60"
            disabled={loading}
          >
            {loading ? 'Refreshing…' : 'Refresh'}
          </button>
          <button
            onClick={logout}
            className="rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-sm text-muted-foreground">Total leads</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight">{leads.length}</div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-sm text-muted-foreground">Total contacts</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight">{contacts.length}</div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-sm text-muted-foreground">Needs reply</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight">—</div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-sm text-muted-foreground">This week</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight">—</div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <DataTable title="Latest Contacts" rows={contacts.slice(0, 20)} />
        <DataTable title="Latest Leads" rows={leads.slice(0, 20)} />
      </div>
    </div>
  );
}
