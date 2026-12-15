export default function Footer() {
  return (
    <footer className="bg-secondary text-white/75 py-12 md:py-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center">
        <div className="flex flex-col items-center justify-center mb-5">
          <span className="font-signature font-normal text-4xl text-white leading-none pt-2">
            Mahima Setia
          </span>
          <span className="text-[10px] text-teal-300 tracking-[0.2em] font-semibold uppercase mt-1 text-center">
            Metabolic Reset Specialist • Certified Diabetes Educator
          </span>
        </div>

        <p className="max-w-xl mx-auto mb-6 text-sm sm:text-base text-white/80">
          Doctor-guided and nutritionist-led Metabolic Reset Method designed to
          support blood sugar balance, insulin sensitivity, and sustainable
          everyday habits.
        </p>

        <p className="max-w-2xl mx-auto mb-8 text-xs text-white/55 leading-relaxed border-t border-white/10 pt-6">
          Health Note: Individual health situations are assessed prior to
          guidance. No specific HbA1c reduction or reversal outcome is
          guaranteed. Never discontinue or change prescribed diabetes medication
          without your treating doctor&apos;s advice.
        </p>

        <p className="text-xs sm:text-sm text-white/60">
          &copy; {new Date().getFullYear()} Mahima Setia Metabolic Reset Method.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}

