"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CalendarCheck } from "lucide-react";
import { useConsultation } from "@/components/ConsultationModal";

const faqs = [
  {
    question: "1. What is ROOTED – The Metabolic Reset Method?",
    answer:
      "It is a doctor-guided and nutritionist-led programme that focuses on blood sugar management, insulin resistance and metabolic health through four phases: Root Cause, Stabilise, Restore and Sustain.",
  },
  {
    question: "2. Can this programme help if my HbA1c is 9.8%?",
    answer:
      "The programme is designed to support people with metabolic health concerns, including high HbA1c. Your individual health situation needs to be assessed first. No specific HbA1c reduction or reversal outcome can be guaranteed.",
  },
  {
    question: "3. Do I need to stop eating carbohydrates?",
    answer:
      "The approach focuses on adjusting food choices and eating patterns rather than unnecessary food restrictions.",
  },
  {
    question: "4. Is this programme suitable for working professionals?",
    answer:
      "Yes. It considers long working hours, travel, stress and irregular schedules when building practical lifestyle habits.",
  },
  {
    question: "5. Will I need to stop my diabetes medication?",
    answer:
      "No. Never discontinue or change prescribed medication without your treating doctor's advice.",
  },
  {
    question: "6. How experienced is Mahima Setia?",
    answer:
      "Mahima Setia has 10+ years of experience and has worked with 1,000+ clients worldwide.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openConsultation } = useConsultation();

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 md:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-10">
          <span className="inline-block px-4 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-secondary font-semibold text-xs sm:text-sm mb-4">
            Clear Answers Before You Begin
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-secondary sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="border border-blue-950/10 rounded-2xl overflow-hidden bg-[#f4f8fc]"
              >
                <button
                  type="button"
                  onClick={() => toggleOpen(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <span className="font-semibold text-base sm:text-lg text-secondary pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      isOpen
                        ? "bg-primary text-white"
                        : "bg-white text-secondary/70 border border-blue-950/10"
                    }`}
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-5 text-sm sm:text-base text-foreground/80 leading-relaxed pt-3 border-t border-blue-950/10">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={openConsultation}
            className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-xl shadow-primary/25 transition-all hover:bg-teal-700 hover:-translate-y-1 cursor-pointer"
          >
            <CalendarCheck className="w-5 h-5" />
            Book Your Consultation
          </button>
        </div>
      </div>
    </section>
  );
}

