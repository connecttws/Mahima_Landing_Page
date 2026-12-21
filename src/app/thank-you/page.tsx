"use client";

import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowLeft,
  CalendarHeart,
  Stethoscope,
  Activity,
  Moon,
  HeartHandshake,
} from "lucide-react";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#f4f8fc]">
      <div className="flex-grow relative overflow-hidden py-12 sm:py-16 flex items-center justify-center">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f29420d_1px,transparent_1px),linear-gradient(to_bottom,#0f29420d_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-gradient-to-b from-sky-100/70 to-transparent opacity-85 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-100/45 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/85 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-xl shadow-blue-950/5 border border-blue-950/10 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-blue-100"
            >
              <CheckCircle2 className="w-10 h-10" />
            </motion.div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-secondary mb-4">
              Thank You!
            </h1>
            <p className="text-lg sm:text-xl text-primary font-semibold mb-2">
              Your metabolic consultation request has been received.
            </p>
            <p className="text-foreground/70 mb-10 text-sm sm:text-base">
              Our team will reach out shortly to coordinate your assessment with
              Mahima Setia&apos;s doctor-guided &amp; nutritionist-led team.
            </p>

            <div className="bg-blue-50/70 rounded-2xl p-6 sm:p-8 text-left mb-8 border border-blue-950/10">
              <h2 className="text-xl font-bold text-secondary flex items-center gap-2 mb-3">
                <CalendarHeart className="w-5 h-5 text-primary" />
                What Happens Next
              </h2>
              <p className="text-foreground/80 mb-5 text-sm sm:text-base leading-relaxed">
                During your consultation, we take a structured look beyond
                sugar, diet &amp; exercise to understand:
              </p>

              <ul className="space-y-3 mb-6">
                {[
                  "Your recent lab reports, HbA1c, and blood sugar patterns",
                  "Insulin resistance, stress-driven dysregulation & sleep quality",
                  "Gut health, digestion, afternoon energy crashes & cravings",
                  "Your work schedule, travel, and everyday meal routines",
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-start gap-3 text-sm sm:text-base text-foreground/85 font-medium"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>

              <p className="text-secondary text-sm font-medium italic bg-white/85 p-4 rounded-xl border border-blue-950/10">
                Reminder: Never discontinue or change any prescribed diabetes
                medication without your treating doctor&apos;s advice.
              </p>
            </div>

            <div className="mb-10">
              <h3 className="text-xs sm:text-sm font-bold tracking-widest text-primary uppercase mb-4">
                The 4 Phases of ROOTED – The Metabolic Reset Method
              </h3>
              <div className="flex flex-wrap justify-center gap-3 text-xs sm:text-sm font-semibold text-secondary">
                <span className="bg-white px-4 py-2 rounded-full shadow-xs border border-blue-950/10 flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-primary" /> 1. Root Cause
                </span>
                <span className="bg-white px-4 py-2 rounded-full shadow-xs border border-blue-950/10 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" /> 2. Stabilise
                </span>
                <span className="bg-white px-4 py-2 rounded-full shadow-xs border border-blue-950/10 flex items-center gap-2">
                  <Moon className="w-4 h-4 text-primary" /> 3. Restore
                </span>
                <span className="bg-white px-4 py-2 rounded-full shadow-xs border border-blue-950/10 flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-primary" /> 4. Sustain
                </span>
              </div>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-secondary/20 transition-all hover:bg-secondary/90 hover:-translate-y-0.5"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Landing Page
            </Link>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

