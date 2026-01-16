import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { InteractiveHoverButton } from './ui/interactive-hover-button';

type Plan = {
  name: string;
  price: string;
  note: string;
  highlights: string[];
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: 'Starter',
    price: '$299',
    note: 'Best for landing pages & quick redesigns',
    highlights: ['UI review + redesign', '1 key page (responsive)', 'Delivery in 3-5 days', '2 revision rounds'],
  },
  {
    name: 'Growth',
    price: '$799',
    note: 'Best for MVPs & product teams',
    highlights: ['3-5 screens (responsive)', 'UX flow + wireframes', 'Design system basics', 'Delivery in 7-10 days'],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    note: 'For full products & long-term partnerships',
    highlights: ['End-to-end product design', 'Design system + documentation', 'Ongoing support', 'Team collaboration'],
  },
];

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-background border-t border-white/5">
      <div className="container mx-auto px-5 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 md:mb-16 md:w-2/3"
        >
          <h2 className="text-sm font-semibold text-indigo-400 uppercase tracking-widest mb-4">Pricing</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Clear packages. Fast delivery.
          </h3>
          <p className="text-neutral-400 mt-5 text-lg">
            Choose a plan, or request a custom quote. All packages include clean handoff files.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((p, index) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`rounded-3xl border p-8 backdrop-blur ${
                p.featured
                  ? 'bg-indigo-500/10 border-indigo-500/30'
                  : 'bg-white/5 border-white/10'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-xl font-bold text-white">{p.name}</h4>
                  <p className="text-sm text-neutral-400 mt-1">{p.note}</p>
                </div>
                {p.featured && (
                  <span className="text-xs font-semibold uppercase tracking-widest text-indigo-200 bg-indigo-500/20 border border-indigo-500/30 px-3 py-1 rounded-full">
                    Popular
                  </span>
                )}
              </div>

              <div className="mt-8">
                <div className="text-4xl font-bold text-white tracking-tight">{p.price}</div>
                <div className="text-sm text-neutral-500 mt-2">Starting price</div>
              </div>

              <ul className="mt-8 space-y-3">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-neutral-200">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 border border-white/10">
                      <Check size={12} className="text-indigo-300" />
                    </span>
                    <span className="leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <InteractiveHoverButton
                  text="Start a Project"
                  onClick={() => (window.location.href = '/contact')}
                  className={p.featured ? 'border-indigo-500/20 bg-indigo-500/10' : ''}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
