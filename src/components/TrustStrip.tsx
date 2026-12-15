"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const points = [
  "Doctor-Guided & Nutritionist-Led",
  "10+ Years Experience",
  "1,000+ Clients Worldwide",
  "Certified Diabetes Educator",
  "4-Phase Metabolic Reset",
];

export default function TrustStrip() {
  const repeatedPoints = [...points, ...points, ...points];

  return (
    <div className="bg-secondary text-white py-5 sm:py-7 overflow-hidden relative flex">
      <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-r from-secondary to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 bg-gradient-to-l from-secondary to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 38,
        }}
      >
        {repeatedPoints.map((point, index) => (
          <div
            key={`${point}-${index}`}
            className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl w-max mx-2 sm:mx-3 hover:bg-white/10 transition-colors cursor-default"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/25 text-teal-300">
              <Check className="h-4 w-4 stroke-[2.5]" />
            </div>
            <span className="font-medium text-sm sm:text-base leading-tight">
              {point}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

