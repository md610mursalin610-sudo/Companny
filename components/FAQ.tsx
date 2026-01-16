import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

type FaqItem = {
  q: string;
  a: string;
};

export const FAQ: React.FC = () => {
  const items: FaqItem[] = useMemo(
    () => [
      {
        q: 'How fast can you deliver?',
        a: 'Most small projects take 3–5 days. MVP packages typically take 7–10 days depending on scope.',
      },
      {
        q: 'What do I receive at the end?',
        a: 'You’ll receive clean design files, responsive layouts, and handoff-ready screens. If we build a system, you also get components and tokens guidance.',
      },
      {
        q: 'Do you provide revisions?',
        a: 'Yes. Each package includes revision rounds. For long-term engagements, revisions are handled continuously with weekly checkpoints.',
      },
      {
        q: 'Do you also develop websites/apps?',
        a: 'Yes. We can deliver design-only or design + full development. If you want fullstack delivery, we’ll confirm stack and timeline before starting.',
      },
      {
        q: 'How do we start?',
        a: 'Send a project request from the contact form or chat. We’ll reply with next steps and a clear timeline.',
      },
    ],
    [],
  );

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32 bg-neutral-950 border-t border-white/5">
      <div className="container mx-auto px-5 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 md:mb-16 md:w-2/3"
        >
          <h2 className="text-sm font-semibold text-indigo-400 uppercase tracking-widest mb-4">FAQ</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Answers before you ask.
          </h3>
          <p className="text-neutral-400 mt-5 text-lg">Quick clarity on scope, timeline, and delivery.</p>
        </motion.div>

        <div className="max-w-3xl">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-white font-semibold">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-neutral-400 transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 text-neutral-400 leading-relaxed">{item.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
