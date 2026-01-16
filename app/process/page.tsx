'use client';

import React from 'react';
import { SiteShell } from '@/components/SiteShell';
import { PageHeader } from '@/components/PageHeader';
import { Process } from '@/components/Process';

export default function ProcessPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Process"
        title="A simple process that ships results"
        subtitle="Clear steps, fast feedback loops, and clean delivery so you can move forward with confidence."
      />
      <Process />
    </SiteShell>
  );
}
