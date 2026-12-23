"use client";

import { createContext, useContext, useState, ReactNode, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarCheck, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface ConsultationContextType {
  openConsultation: () => void;
}

const ConsultationContext = createContext<ConsultationContextType>({
  openConsultation: () => {},
});

export function useConsultation() {
  return useContext(ConsultationContext);
}

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [city, setCity] = useState("");
  const [hba1c, setHba1c] = useState("");
  const [focus, setFocus] = useState("Blood Sugar & HbA1c Management");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  const openConsultation = () => {
    if (SITE_CONFIG.bookingUrl) {
      window.open(SITE_CONFIG.bookingUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setErrorMessage("");
    setIsOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          gender,
          city,
          focus,
          hba1c,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data.error || "Unable to submit request. Please try again.");
        setIsSubmitting(false);
        return;
      }

      setName("");
      setPhone("");
      setGender("");
      setCity("");
      setHba1c("");
      setIsOpen(false);
      router.push("/thank-you");
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ConsultationContext.Provider value={{ openConsultation }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-secondary/70 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="consultation-modal-title"
              className="relative z-10 w-full max-w-lg rounded-3xl bg-[#f4f8fc] p-6 sm:p-8 shadow-2xl border border-blue-950/10"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close booking dialog"
                className="absolute right-4 top-4 rounded-full p-2 text-foreground/60 hover:bg-black/5 hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <CalendarCheck className="w-6 h-6" />
                </div>
                <div>
                  <h2
                    id="consultation-modal-title"
                    className="text-xl sm:text-2xl font-bold text-secondary"
                  >
                    Book Your Metabolic Consultation
                  </h2>
                  <p className="text-xs sm:text-sm text-foreground/70">
                    With Mahima Setia &amp; Medical Guidance Team
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 mt-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-secondary/80 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-blue-950/15 bg-white px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-secondary/80 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-blue-950/15 bg-white px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-secondary/80 mb-1.5">
                      Gender *
                    </label>
                    <select
                      required
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full rounded-xl border border-blue-950/15 bg-white px-3 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="" disabled>
                        Select gender
                      </option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-secondary/80 mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Mumbai, Delhi, Bengaluru"
                    className="w-full rounded-xl border border-blue-950/15 bg-white px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-secondary/80 mb-1.5">
                      Primary Health Focus
                    </label>
                    <select
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                      className="w-full rounded-xl border border-blue-950/15 bg-white px-3 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option>Blood Sugar &amp; HbA1c Management</option>
                      <option>Insulin Resistance &amp; Energy Crashes</option>
                      <option>Stubborn Weight &amp; Belly Fat</option>
                      <option>Sleep, Stress &amp; Digestive Health</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-secondary/80 mb-1.5">
                      Recent HbA1c (Optional)
                    </label>
                    <input
                      type="text"
                      value={hba1c}
                      onChange={(e) => setHba1c(e.target.value)}
                      placeholder="e.g. 7.4% or Not Sure"
                      className="w-full rounded-xl border border-blue-950/15 bg-white px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 hover:bg-teal-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      Confirm Consultation Request
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-xs text-foreground/60 pt-1">
                  <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                  Your health details are kept strictly confidential.
                </p>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ConsultationContext.Provider>
  );
}

