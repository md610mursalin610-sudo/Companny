'use client';

import React, { useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  BookOpen,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  Sparkles,
  MessageSquare,
  Users,
  X,
} from 'lucide-react';

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

function NavLink({ item, active, onClick }: { item: NavItem; active: boolean; onClick?: () => void }) {
  return (
    <a
      href={item.href}
      onClick={onClick}
      className={
        'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ' +
        (active
          ? 'bg-primary text-primary-foreground'
          : 'text-muted-foreground hover:text-foreground hover:bg-accent')
      }
    >
      <item.icon className="h-4 w-4" />
      <span>{item.label}</span>
    </a>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = useMemo<NavItem[]>(
    () => [
      { label: 'Overview', href: '/admin', icon: LayoutDashboard },
      { label: 'Leads', href: '/admin/leads', icon: Users },
      { label: 'Contacts', href: '/admin/contacts', icon: Mail },
      { label: 'FAQ', href: '/admin/faq', icon: BookOpen },
      { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
      { label: 'Settings', href: '/admin/settings', icon: Settings },
    ],
    [],
  );

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' }).catch(() => null);
    router.push('/admin/login');
  }

  const title = useMemo(() => {
    const current = nav.find((n) => n.href === pathname);
    return current?.label || 'Admin';
  }, [nav, pathname]);

  const Sidebar = (
    <div className="h-full w-[280px] shrink-0 border-r border-border bg-card/40">
      <div className="h-16 px-4 flex items-center justify-between">
        <a href="/admin" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="text-sm">SYED Admin</span>
        </a>
      </div>

      <div className="px-3 pb-3">
        <div className="space-y-1">
          {nav.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              active={pathname === item.href}
              onClick={() => setMobileOpen(false)}
            />
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-background/40 p-3">
          <div className="text-xs font-semibold text-muted-foreground">Quick actions</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <a
              href="/admin/leads"
              className="rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold hover:bg-accent"
            >
              View leads
            </a>
            <button
              onClick={logout}
              className="rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <div className="hidden md:block">{Sidebar}</div>

        <div className="flex-1">
          <div className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
            <div className="h-16 px-4 md:px-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background"
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open menu"
                >
                  <Menu className="h-4 w-4" />
                </button>
                <div>
                  <div className="text-sm font-semibold">{title}</div>
                  <div className="text-xs text-muted-foreground">Manage your content & requests</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/"
                  className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold hover:bg-accent"
                >
                  <Sparkles className="h-4 w-4" />
                  Website
                </a>
                <button
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background hover:bg-accent"
                  aria-label="Notifications"
                >
                  <Bell className="h-4 w-4" />
                </button>
                <button
                  onClick={logout}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          </div>

          <main className="px-4 md:px-6 py-6">{children}</main>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-background/70" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-[86%] max-w-[320px] shadow-2xl">
            <div className="relative h-full">
              <div className="absolute right-3 top-3 z-10">
                <button
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {Sidebar}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
