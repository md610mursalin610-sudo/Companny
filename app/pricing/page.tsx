'use client';

import React from 'react';
import { SiteShell } from '@/components/SiteShell';
import { Pricing } from '@/components/ui/pricing';

const plans = [
  {
    name: 'STARTER',
    price: '299',
    yearlyPrice: '239',
    period: 'per project',
    features: ['UI review + redesign', '1 key page (responsive)', 'Delivery in 3-5 days', '2 revision rounds'],
    description: 'Best for landing pages & quick redesigns.',
    buttonText: 'Start a Project',
    href: '/contact',
    isPopular: false,
  },
  {
    name: 'GROWTH',
    price: '799',
    yearlyPrice: '639',
    period: 'per project',
    features: ['3-5 screens (responsive)', 'UX flow + wireframes', 'Design system basics', 'Delivery in 7-10 days'],
    description: 'Best for MVPs & product teams.',
    buttonText: 'Get Started',
    href: '/contact',
    isPopular: true,
  },
  {
    name: 'ENTERPRISE',
    price: '2999',
    yearlyPrice: '2399',
    period: 'per project',
    features: ['End-to-end product design', 'Design system + documentation', 'Ongoing support', 'Team collaboration'],
    description: 'For full products & long-term partnerships.',
    buttonText: 'Contact',
    href: '/contact',
    isPopular: false,
  },
];

export default function PricingPage() {
  return (
    <SiteShell>
      <div className="pt-28 md:pt-32">
        <Pricing
          plans={plans}
          title="Packages for every stage"
          description="Pick a plan or request a custom quote.\nIf you have a strict deadline, mention it—we can prioritize delivery."
        />
      </div>
    </SiteShell>
  );
}
