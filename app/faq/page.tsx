'use client';

import React from 'react';
import { SiteShell } from '@/components/SiteShell';
import { PageHeader } from '@/components/PageHeader';
import { FAQ } from '@/components/FAQ';

export default function FAQPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="FAQ"
        title="Common questions"
        subtitle="Quick answers about scope, delivery, revisions, and how we work."
      />
      <FAQ />
    </SiteShell>
  );
}
