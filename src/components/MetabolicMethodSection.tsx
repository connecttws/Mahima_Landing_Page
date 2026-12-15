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
    phase: "PHASE 1 – CLARITY",
    title: "Understand What's Disrupting Your Blood Sugar",
    description:
      "Our doctor and nutritionist review your lab reports, lifestyle and symptoms to understand factors such as insulin resistance, stress-driven dysregulation, sleep deprivation and visceral fat.",
    icon: SearchCheck,
  },
  {
    phase: "PHASE 2 – STABILIZATION",
    title: "Build Better Food Habits",
    description:
      "We adjust your food choices and eating patterns to support blood sugar management without calorie counting or depending on food-log apps.",
    icon: UtensilsCrossed,
  },
  {
    phase: "PHASE 3 – REPAIR",
    title: "Focus on the Factors Affecting Your Metabolic Health",
    description:
      "Work on gut health, digestion, micronutrient deficiencies, sleep, stress dysregulation and inflammation through an individualised approach.",
    icon: HeartHandshake,
  },
  {
    phase: "PHASE 4 – LOCK-IN",
    title: "Make Healthy Habits Your New Normal",
    description:
      "Build simple and sustainable routines that fit your work, travel, family and everyday responsibilities.",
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
            The Metabolic Reset Method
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
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    {item.description}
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

