'use client';

import React from 'react';
import { SiteShell } from '@/components/SiteShell';
import { PageHeader } from '@/components/PageHeader';
import { Contact } from '@/components/Contact';

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Contact"
        title="Start a project"
        subtitle="Share your goal, budget, and timeline. Syed Studio will reply with next steps."
      />
      <Contact />
    </SiteShell>
  );
}
