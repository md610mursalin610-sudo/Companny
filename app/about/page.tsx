'use client';

import React from 'react';
import { SiteShell } from '@/components/SiteShell';
import { PageHeader } from '@/components/PageHeader';
import { About } from '@/components/About';

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Studio"
        title="Syed Studio"
        subtitle="Founder-led design studio focused on clarity, craft, and fast execution."
      />
      <About />
    </SiteShell>
  );
}
