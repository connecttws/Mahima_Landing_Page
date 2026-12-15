"use client";

import { motion } from "framer-motion";
import {
  Activity,
  BatteryLow,
  Moon,
  Scale,
  BedDouble,
  Briefcase,
  AlertCircle,
} from "lucide-react";

const challenges = [
  {
    title: "Sugar Spikes Despite Healthy Eating",
    description:
      "You eat normally, avoid sweets and still notice unexpected blood sugar fluctuations.",
    icon: Activity,
  },
  {
    title: "Afternoon Energy Crashes",
    description:
      "You start your day well, but by afternoon your energy drops and you feel completely drained.",
    icon: BatteryLow,
  },
  {
    title: "Late-Night Cravings",
    description:
      "You manage your eating throughout the day, but cravings show up when you finally get time for yourself.",
    icon: Moon,
  },
  {
    title: "Stubborn Weight & Belly Fat",
    description:
      "Despite following diet plans and exercising, weight management remains a challenge.",
    icon: Scale,
  },
  {
    title: "Poor Sleep & Body Discomfort",
    description:
      "Body pains, irregular sleep and digestive issues leave you feeling tired.",
    icon: BedDouble,
  },
  {
    title: "Work Pressure & Unhealthy Routines",
    description:
      "Long working hours, travel, stress and irregular meals make it difficult to maintain consistency.",
    icon: Briefcase,
  },
];

export default function BloodSugarChallengesSection() {
  return (
    <section
      id="challenges"
      className="py-12 md:py-20 bg-white relative overflow-hidden"
    >
      {/* Subtle Background Decor */}
      <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full bg-blue-50/60 rounded-l-[100px] -z-10 transform translate-x-1/4 lg:translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-100/60 rounded-full blur-3xl -z-10 opacity-70 transform -translate-x-1/2 translate-y-1/2" />

      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center mb-12"
        >
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-secondary leading-snug">
            You Are Doing Everything Right.{" "}
            <span className="text-primary block sm:inline">
              So Why Are Your Blood Sugar Levels Still Fluctuating?
            </span>
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto mt-5 mb-5" />
          <p className="text-base sm:text-lg text-foreground/75 leading-relaxed">
            You cut down on sweets. You try to eat healthy. You walk regularly.
            But your blood sugar numbers still don&apos;t reflect your efforts.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {challenges.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="group rounded-3xl bg-[#f4f8fc] p-6 sm:p-7 border border-blue-950/10 shadow-sm hover:shadow-xl hover:shadow-blue-950/5 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-secondary mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Closing Clinical Reassurance */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 sm:mt-12 mx-auto max-w-3xl rounded-2xl bg-blue-50/85 border border-blue-200/80 px-6 py-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left shadow-sm"
        >
          <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <p className="text-base sm:text-lg font-semibold text-secondary">
            The problem may not simply be a lack of discipline.{" "}
            <span className="text-primary">
              Your metabolic health deserves a closer look.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

