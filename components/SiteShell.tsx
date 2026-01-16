'use client';

import React from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { ChatAgent } from './ChatAgent';

type SiteShellProps = {
  children: React.ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="bg-background min-h-screen text-white font-sans selection:bg-indigo-500/30">
      <Navigation />
      <main>{children}</main>
      <Footer />
      <ChatAgent />
    </div>
  );
}
