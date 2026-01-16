"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

type FAQItem = {
  question: string;
  answer: string;
};

interface FAQSectionProps {
  title?: string;
  subtitle?: string;
  description?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  faqsLeft: FAQItem[];
  faqsRight: FAQItem[];
  className?: string;
}

export function FAQSection({
  title = "Product & Account Help",
  subtitle = "Frequently Asked Questions",
  description = "Get instant answers to the most common questions about your account, product setup, and updates.",
  buttonLabel = "Browse All FAQs →",
  onButtonClick,
  faqsLeft,
  faqsRight,
  className,
}: FAQSectionProps) {
  const fadeUp = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0 },
  };

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  return (
    <section className={cn("w-full py-16 md:py-24", className)}>
      <div className="container mx-auto px-5 sm:px-6 md:px-12">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          </div>

          <div className="relative px-6 py-12 md:px-12 md:py-14">
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="text-center mb-10 md:mb-12">
                <div className="inline-flex items-center justify-center rounded-full border border-border bg-background/60 px-4 py-1.5 text-xs font-semibold tracking-widest text-muted-foreground">
                  {subtitle}
                </div>
                <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-foreground">
                  {title}
                </h2>
                <p className="mt-5 text-muted-foreground max-w-2xl mx-auto text-base md:text-lg whitespace-pre-line">
                  {description}
                </p>
                <div className="mt-7 flex justify-center">
                  <Button variant="default" className="rounded-full" onClick={onButtonClick}>
                    {buttonLabel}
                  </Button>
                </div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-left">
                {[faqsLeft, faqsRight].map((faqColumn, columnIndex) => (
                  <motion.div
                    key={columnIndex}
                    variants={container}
                    className="space-y-4"
                  >
                    <Accordion type="single" collapsible className="space-y-4">
                      {faqColumn.map((faq, i) => (
                        <motion.div
                          key={i}
                          variants={fadeUp}
                          transition={{ duration: 0.5 }}
                          whileHover={{ y: -2 }}
                        >
                          <AccordionItem
                            value={`item-${columnIndex}-${i}`}
                            className="border border-border rounded-2xl px-5 bg-background/40 transition-colors hover:bg-background/55"
                          >
                            <AccordionTrigger className="text-base md:text-lg font-semibold text-foreground hover:no-underline">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-sm md:text-base text-muted-foreground leading-relaxed">
                              <div className="min-h-[40px] transition-all duration-200 ease-in-out">
                                {faq.answer}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        </motion.div>
                      ))}
                    </Accordion>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
