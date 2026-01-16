'use client';

import React from 'react';

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <div className="pt-28 pb-10 md:pt-32 md:pb-14">
      <div className="container mx-auto px-5 sm:px-6 md:px-12">
        {eyebrow && (
          <div className="text-sm font-semibold text-indigo-400 uppercase tracking-widest mb-4">
            {eyebrow}
          </div>
        )}
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">{title}</h1>
        {subtitle && <p className="text-neutral-400 text-lg mt-5 max-w-3xl">{subtitle}</p>}
      </div>
    </div>
  );
}
