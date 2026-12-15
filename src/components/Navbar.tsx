"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HeartPulse } from "lucide-react";
import { useConsultation } from "@/components/ConsultationModal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { openConsultation } = useConsultation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-md shadow-sm py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-2 cursor-pointer flex-shrink-0"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-primary rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-sm">
            <HeartPulse className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="flex flex-col flex-shrink items-start justify-center">
            <span className="font-signature font-normal text-2xl sm:text-3xl text-secondary leading-none truncate pt-1">
              Mahima Setia
            </span>
            <span className="text-[7px] sm:text-[9px] text-foreground/70 tracking-[0.14em] sm:tracking-[0.18em] font-semibold uppercase mt-0.5 truncate">
              Metabolic Reset Specialist
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-foreground/80">
          <a href="#challenges" className="hover:text-primary transition-colors">
            Why Fluctuations Happen
          </a>
          <a href="#method" className="hover:text-primary transition-colors">
            The Method
          </a>
          <a href="#reviews" className="hover:text-primary transition-colors">
            Reviews
          </a>
          <a href="#story" className="hover:text-primary transition-colors">
            Meet Mahima
          </a>
          <a href="#faq" className="hover:text-primary transition-colors">
            FAQ
          </a>
        </div>

        <div className="flex-shrink-0 ml-2 sm:ml-0">
          <button
            type="button"
            onClick={openConsultation}
            className="inline-flex items-center justify-center rounded-full bg-secondary px-3 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs font-semibold text-white shadow-sm hover:bg-secondary/90 transition-colors whitespace-nowrap cursor-pointer"
          >
            Book Your Consultation
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

