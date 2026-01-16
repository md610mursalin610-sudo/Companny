'use client';

import React from 'react';
import { SiteShell } from '@/components/SiteShell';
import { PageHeader } from '@/components/PageHeader';
import { Testimonials } from '@/components/Testimonials';

export default function TestimonialsPage() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Testimonials"
        title="What clients say"
        subtitle="Real feedback from founders and product teams who worked with Syed Studio."
      />
      <Testimonials />
    </SiteShell>
  );
}
