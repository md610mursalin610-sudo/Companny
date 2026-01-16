 'use client';

import React from 'react';
import { motion } from 'framer-motion';

type Testimonial = {
  text: string;
  image: string;
  name: string;
  role: string;
};

const testimonials: Testimonial[] = [
  {
    text:
      'Syed took our rough product idea and shaped it into a clean, modern interface that users instantly understood.',
    image: 'https://i.pravatar.cc/120?img=32',
    name: 'Sarah J.',
    role: 'CEO, TechFlow',
  },
  {
    text:
      'The process was fast, structured, and the final UI looked premium. Our conversions improved in the first week.',
    image: 'https://i.pravatar.cc/120?img=12',
    name: 'Daniel K.',
    role: 'Founder, LaunchLab',
  },
  {
    text:
      'Strong design taste + practical delivery. We finally have a design system we can scale with.',
    image: 'https://i.pravatar.cc/120?img=47',
    name: 'Amina R.',
    role: 'Product Lead, Northwind',
  },
  {
    text:
      'Great communication, crisp delivery, and every screen felt intentionally designed. We shipped faster than planned.',
    image: 'https://i.pravatar.cc/120?img=5',
    name: 'Rafi S.',
    role: 'COO, PeakOps',
  },
  {
    text:
      'Our landing page went from “okay” to premium. The new layout improved sign-ups without changing our offer.',
    image: 'https://i.pravatar.cc/120?img=18',
    name: 'Nadia H.',
    role: 'Growth, BrightLabs',
  },
  {
    text:
      'The design system was clean and easy to implement. Engineers loved it—less guesswork, more consistency.',
    image: 'https://i.pravatar.cc/120?img=24',
    name: 'Imran A.',
    role: 'Engineering Manager, Orbit',
  },
];

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: '-50%',
        }}
        transition={{
          duration: props.duration || 12,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="flex flex-col gap-8 pb-8"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div
                  className="group p-12 md:p-14 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl shadow-indigo-500/20 w-full max-w-md transition-transform duration-300"
                  key={`${index}-${name}-${i}`}
                >
                  <p className="text-neutral-100 text-lg md:text-xl leading-relaxed">“{text}”</p>
                  <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-12 w-12 rounded-full"
                    />
                    <div className="flex flex-col">
                      <div className="font-semibold tracking-tight leading-6 text-white text-base md:text-lg">{name}</div>
                      <div className="leading-5 opacity-70 tracking-tight text-neutral-300 text-sm">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};

export const Testimonials: React.FC = () => {
  const col1 = testimonials.slice(0, 3);
  const col2 = testimonials.slice(3, 6);
  const col3 = [testimonials[1], testimonials[4], testimonials[0]];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-neutral-950 border-t border-white/5">
      <div className="container mx-auto px-5 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 md:mb-16 md:w-2/3"
        >
          <h2 className="text-sm font-semibold text-indigo-400 uppercase tracking-widest mb-4">
            Testimonials
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Trusted by founders who move fast.
          </h3>
        </motion.div>

        <div className="relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <TestimonialsColumn testimonials={col1} duration={14} className="h-[560px] md:h-[640px]" />
            <TestimonialsColumn testimonials={col2} duration={18} className="hidden md:block h-[640px]" />
            <TestimonialsColumn testimonials={col3} duration={16} className="hidden md:block h-[640px]" />
          </div>
        </div>
      </div>
    </section>
  );
};
