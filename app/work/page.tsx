'use client';

import React from 'react';
import { SiteShell } from '@/components/SiteShell';
import { PageHeader } from '@/components/PageHeader';
import { Work } from '@/components/Work';

export default function WorkPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Work"
        title="Selected case studies"
        subtitle="A few recent projects—focused on clarity, usability, and conversion."
      />
      <Work />
    </SiteShell>
  );
}
