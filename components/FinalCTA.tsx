import React from 'react';
import { motion } from 'framer-motion';
import { InteractiveHoverButton } from './ui/interactive-hover-button';

export const FinalCTA: React.FC = () => {
  return (
    <section id="cta" className="py-24 md:py-32 bg-background border-t border-white/5">
      <div className="container mx-auto px-5 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-white/5 px-8 py-14 md:px-16 md:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-10"
        >
          <div className="max-w-2xl">
            <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Ready to build something that looks premium?
            </h3>
            <p className="text-neutral-400 text-lg mt-5 leading-relaxed">
              Tell us your goal, timeline, and budget. Syed will reply with a clear plan and next steps.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <InteractiveHoverButton
              text="Start a Project"
              onClick={() => (window.location.href = '/contact')}
            />
            <InteractiveHoverButton
              text="Ask in Chat"
              onClick={() => (window.location.href = '/')}
              className="border-white/5 bg-white/0"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
