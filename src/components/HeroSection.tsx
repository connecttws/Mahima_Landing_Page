"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, CalendarCheck, Stethoscope, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useConsultation } from "@/components/ConsultationModal";

const highlights = [
  "Personalised Guidance",
  "Nutrition-Led Approach",
  "Sustainable Lifestyle Changes",
];

export default function HeroSection() {
  const { openConsultation } = useConsultation();
  const [videoNotice, setVideoNotice] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#f4f8fc] pt-24 pb-10 sm:pt-28 sm:pb-16">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f29420d_1px,transparent_1px),linear-gradient(to_bottom,#0f29420d_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-br from-sky-100/70 via-blue-50/40 to-transparent opacity-85 blur-3xl" />
        <div className="absolute top-20 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-100/50 rounded-full blur-3xl" />

        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 left-[8%] w-24 h-24 rounded-full border-2 border-blue-600/10 bg-gradient-to-br from-blue-50 to-transparent"
        />
        <motion.div
          animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-[12%] w-32 h-32 rounded-3xl border border-sky-500/15 bg-gradient-to-bl from-sky-50 to-transparent transform rotate-12"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/80 px-4 py-1.5 text-xs sm:text-sm font-semibold text-secondary mb-4 sm:mb-6 shadow-xs">
              <Stethoscope className="w-4 h-4 text-primary" />
              Doctor-Guided &amp; Nutritionist-Led Metabolic Care
            </span>

            <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-5xl lg:text-6xl mb-4 sm:mb-5 leading-tight">
              <span className="block">HbA1c Still High?</span>
              <span className="block text-primary mt-1.5 sm:mt-2">
                It&apos;s Time to Look Beyond Sugar, Diet &amp; Exercise.
              </span>
            </h1>

            <p className="mt-3 sm:mt-4 text-sm sm:text-lg leading-relaxed sm:leading-8 text-foreground/80 font-medium max-w-3xl mx-auto">
              A doctor-guided and nutritionist-led Metabolic Reset Method designed to address insulin resistance, metabolic stress, digestion, sleep, and lifestyle factors affecting your blood sugar — works towards diabetes reversal.
            </p>
          </motion.div>

          {/* VSL Video Container */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mt-7 sm:mt-10 relative w-full max-w-3xl mx-auto aspect-video bg-secondary rounded-2xl shadow-2xl overflow-hidden group border-4 border-white/70"
          >
            {SITE_CONFIG.vslEmbedUrl ? (
              <iframe
                src={SITE_CONFIG.vslEmbedUrl}
                title="Metabolic Reset Method Overview Video"
                allow="autoplay; fullscreen"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_top_right,#1e3a5f_0%,#0f2942_55%,#091b2e_100%)] text-white p-6 text-center">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
                <div className="relative z-10 flex flex-col items-center max-w-md">
                  <button
                    type="button"
                    onClick={() => setVideoNotice(true)}
                    aria-label="Play Metabolic Reset Method VSL Video"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/95 hover:bg-primary text-white flex items-center justify-center shadow-2xl shadow-teal-950/50 ring-4 ring-white/20 transition-transform group-hover:scale-105 cursor-pointer"
                  >
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-white" />
                  </button>
                  <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.2em] text-amber-300 font-semibold">
                    Video Presentation
                  </p>
                  <h2 className="mt-1.5 text-base sm:text-xl font-bold text-white">
                    Why Blood Sugar Fluctuates Even When You Cut Sugar
                  </h2>
                  {videoNotice ? (
                    <p className="mt-3 text-xs sm:text-sm text-teal-100 bg-white/10 border border-white/15 rounded-xl px-4 py-2">
                      VSL video embed slot ready — add your video URL in{" "}
                      <code className="text-amber-300">src/config/site.ts</code>{" "}
                      or book a consultation below.
                    </p>
                  ) : (
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-teal-200/80">
                      <Clock className="w-3.5 h-3.5" />
                      Understanding ROOTED – The Metabolic Reset Method
                    </span>
                  )}
                </div>
              </div>
            )}
          </motion.div>

          {/* Primary CTA (Centered on all viewports, helper text below) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="mt-7 sm:mt-10 flex flex-col items-center justify-center gap-3 text-center"
          >
            <button
              type="button"
              onClick={openConsultation}
              className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-xl shadow-primary/30 transition-all hover:bg-teal-700 hover:shadow-primary/40 hover:-translate-y-1 cursor-pointer"
            >
              <CalendarCheck className="w-5 h-5" />
              BOOK YOUR CONSULTATION
              <div className="absolute inset-0 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-background opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
            <p className="text-xs sm:text-sm text-foreground/65 font-medium max-w-md mx-auto">
              Personalised assessment of your labs, routine &amp; metabolic triggers.
            </p>
          </motion.div>

          {/* 3 Animated Pill Highlights (After VSL & CTA) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="mt-6 sm:mt-8 flex flex-row flex-wrap items-stretch justify-center gap-2 sm:gap-4 text-[11px] sm:text-sm font-semibold text-secondary w-full"
          >
            {highlights.map((label) => (
              <div
                key={label}
                className="relative flex overflow-hidden rounded-full p-[1.5px] shadow-sm"
              >
                <div className="absolute left-1/2 top-1/2 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#0d9488_50%,transparent_100%)] opacity-80" />
                <div className="relative flex items-center justify-center bg-white/95 backdrop-blur px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-center leading-tight">
                  <span>{label}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

