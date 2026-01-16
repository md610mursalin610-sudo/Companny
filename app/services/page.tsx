'use client';

import React from 'react';
import { SiteShell } from '@/components/SiteShell';
import { PageHeader } from '@/components/PageHeader';
import { Services } from '@/components/Services';

export default function ServicesPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Services"
        title="Design services for modern products"
        subtitle="From UI/UX to design systems—Syed Studio helps you ship clean, consistent interfaces that convert."
      />
      <Services />
    </SiteShell>
  );
}
