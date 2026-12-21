"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CalendarCheck, Clock, Coffee, Activity, Brain, Droplets, Flame } from "lucide-react";
import { useConsultation } from "@/components/ConsultationModal";

const personalStruggles = [
  { text: "Long hospital shifts.", icon: Clock },
  { text: "Five-minute lunch breaks.", icon: Activity },
  { text: "Too much caffeine.", icon: Coffee },
  { text: "Almost no movement.", icon: Flame },
  { text: "Constant stress.", icon: Brain },
  { text: "Not drinking enough water to avoid washroom breaks.", icon: Droplets },
];

export default function MeetMahimaSection() {
  const { openConsultation } = useConsultation();

  return (
    <section
      id="story"
      className="py-12 md:py-20 bg-[#072e2f] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-700/25 via-transparent to-transparent opacity-80 z-0 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          {/* Coach Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-5/12 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] bg-[#0f2942] border border-sky-300/20 overflow-hidden shadow-2xl group">
              <Image
                src="/images/mahima%20maam%20image.png"
                alt="Mahima Setia - Metabolic Reset Specialist & Certified Diabetes Educator"
                fill
                priority
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 90vw, 448px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08192b]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 z-10 rounded-2xl bg-[#0b253c]/80 backdrop-blur-md border border-sky-200/20 px-4 py-3 text-white flex items-center justify-between gap-3">
                <div>
                  <p className="font-signature text-2xl sm:text-3xl leading-none pt-1">
                    Mahima Setia
                  </p>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-teal-300 font-semibold mt-1">
                    Certified Diabetes Educator
                  </p>
                </div>
                <span className="inline-flex items-center rounded-full bg-amber-400/15 border border-amber-300/30 px-3 py-1 text-[11px] font-semibold text-amber-300 shrink-0">
                  10+ Yrs • 1,000+ Clients
                </span>
              </div>
            </div>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="w-full lg:w-7/12 text-white"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2 text-center lg:text-left">
              Meet{" "}
              <span className="font-signature font-normal text-5xl sm:text-6xl text-white block mt-2 lg:inline lg:mt-0 lg:ml-2">
                Mahima Setia
              </span>
            </h2>

            <h3 className="text-xs sm:text-base font-semibold text-teal-300 tracking-wide uppercase mb-6 mt-3 text-center lg:text-left">
              Metabolic Reset Specialist <span className="mx-1.5 opacity-50">|</span> Certified Diabetes Educator
            </h3>

            <div className="space-y-4 text-white/85 text-sm sm:text-base leading-relaxed">
              <p>
                Hi, I&apos;m <strong className="text-white">Mahima Setia</strong> – Metabolic Reset Specialist &amp; Certified Diabetes Educator.
              </p>
              <p>
                With <strong className="text-amber-300">10+ years of experience</strong> and{" "}
                <strong className="text-amber-300">1,000+ clients worldwide</strong>, I specialise in metabolic dysfunction, insulin resistance and Type 2 Diabetes.
              </p>
              <p>
                But my understanding of metabolic health didn&apos;t come only from professional experience. During my diabetes educator training, I was working in a hospital and teaching patients about blood sugar control. At the same time, my own lifestyle was taking a toll on my health.
              </p>
            </div>

            {/* Hospital / Lifestyle Reality Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
              {personalStruggles.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 rounded-xl bg-white/[0.06] border border-sky-200/15 px-4 py-3 text-sm text-sky-100"
                  >
                    <Icon className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-4 text-white/85 text-sm sm:text-base leading-relaxed">
              <p>
                I was performing well professionally, but my body wasn&apos;t keeping up. I started experiencing{" "}
                <strong className="text-white">bloating, fatigue, weight gain and brain fog</strong>.
              </p>
              <p>
                Then I noticed that many doctors and working professionals around me were facing similar challenges.
              </p>
              <p>
                Knowing what to eat and actually being able to follow it in everyday life are two very different things.
              </p>
              <p className="text-amber-300 font-medium">
                That understanding shapes the way I work today.
              </p>
              <p>
                I don&apos;t believe in handing everyone the same diet chart. I believe in understanding the individual, identifying what is affecting their metabolic health and building a plan they can realistically follow.
              </p>
            </div>

            <div className="mt-8 pt-7 border-t border-teal-800/70 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 text-xs sm:text-sm font-medium text-teal-300">
                <span>10+ Years Experience</span>
                <span className="opacity-50">•</span>
                <span>1,000+ Clients Worldwide</span>
                <span className="opacity-50">•</span>
                <span>Doctor-Guided</span>
              </div>

              <button
                type="button"
                onClick={openConsultation}
                className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-black/20 transition-all hover:bg-teal-500 hover:-translate-y-0.5 shrink-0 cursor-pointer"
              >
                <CalendarCheck className="w-5 h-5" />
                Book Your Consultation
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

