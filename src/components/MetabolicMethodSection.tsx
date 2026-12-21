"use client";

import { motion } from "framer-motion";
import {
  SearchCheck,
  UtensilsCrossed,
  HeartHandshake,
  ShieldCheck,
  CalendarCheck,
} from "lucide-react";
import { useConsultation } from "@/components/ConsultationModal";

const phases = [
  {
    phase: "PHASE 1 – ROOT CAUSE",
    title: "Understand Why Your Blood Sugar Is High",
    paragraphs: [
      "Before we change what you eat, we understand what is happening inside your body.",
      "Our doctor and nutritionist assess your blood reports, insulin resistance, metabolic markers, lifestyle, sleep, stress and health history to identify the factors driving your blood sugar fluctuations.",
    ],
    outcome:
      "A clear picture of your metabolic health and a personalised roadmap.",
    icon: SearchCheck,
  },
  {
    phase: "PHASE 2 – STABILISE",
    title: "Regain Control of Your Blood Sugar",
    paragraphs: [
      "We work on the everyday factors that influence your glucose and insulin response.",
      "Through personalised nutrition, meal timing, movement and practical food strategies, we help improve post-meal glucose responses, reduce fluctuations and support better insulin sensitivity.",
      "No crash diets. No extreme restrictions. No dependence on calorie-counting apps.",
    ],
    outcome:
      "Better blood sugar management and more predictable energy levels.",
    icon: UtensilsCrossed,
  },
  {
    phase: "PHASE 3 – RESTORE",
    title: "Address the Metabolic Factors Holding You Back",
    paragraphs: [
      "Blood sugar is only one part of your metabolic health.",
      "We address the interconnected factors that can affect your progress, including visceral fat, gut health, digestive function, nutrient deficiencies, sleep quality, stress and inflammation.",
      "Your plan evolves as your body responds, with regular reviews and professional guidance.",
    ],
    outcome:
      "Improved metabolic health, better insulin sensitivity and measurable progress in your health markers.",
    icon: HeartHandshake,
  },
  {
    phase: "PHASE 4 – SUSTAIN",
    title: "Make Your Progress Last Beyond the Program",
    paragraphs: [
      "The goal isn't to follow a diet for six months. It's to build a lifestyle your body can thrive on for years.",
      "We help you establish sustainable food, movement, sleep and stress-management routines that fit your work, travel and family commitments.",
      "We reassess your health markers, review your progress and create a long-term maintenance strategy with appropriate medical oversight.",
    ],
    outcome:
      "Sustainable metabolic health and a roadmap to maintain your progress.",
    icon: ShieldCheck,
  },
];

export default function MetabolicMethodSection() {
  const { openConsultation } = useConsultation();

  return (
    <section
      id="method"
      className="py-12 md:py-20 bg-secondary relative overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 bg-teal-700/20 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 font-semibold text-xs sm:text-sm tracking-wide uppercase mb-4">
            4-Phase Clinical &amp; Nutritional Framework
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            ROOTED – The Metabolic Reset Method
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
            Not Another Diet Plan. A Structured Approach to Understanding Your
            Metabolic Health.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {phases.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white/[0.06] border border-sky-200/15 rounded-3xl p-6 sm:p-8 backdrop-blur-sm hover:bg-white/[0.11] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span className="inline-flex items-center rounded-full bg-amber-400/15 border border-amber-300/30 px-3.5 py-1 text-xs font-bold tracking-wider text-amber-300 uppercase">
                      {item.phase}
                    </span>
                    <div className="w-11 h-11 bg-primary rounded-xl flex items-center justify-center shrink-0 shadow-md">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <div className="space-y-3 text-sm sm:text-base text-white/80 leading-relaxed">
                    {item.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/15">
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                    <span className="font-bold uppercase tracking-wider text-amber-300 mr-1.5">
                      THE OUTCOME:
                    </span>
                    <span>{item.outcome}</span>
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 sm:mt-12 flex justify-center">
          <button
            type="button"
            onClick={openConsultation}
            className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-xl shadow-black/25 transition-all hover:bg-teal-500 hover:-translate-y-1 cursor-pointer"
          >
            <CalendarCheck className="w-5 h-5" />
            BOOK YOUR METABOLIC CONSULTATION
          </button>
        </div>
      </div>
    </section>
  );
}

