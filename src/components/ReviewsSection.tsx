"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote, CheckCheck, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Prakriti Dwesar",
    initials: "PD",
    tag: "Healthy Boots Program • ~8 kg Lost",
    source: "Verified Client Feedback",
    quote:
      "Her diet plans are awesome. I had joined Healthy Boots program and I must say it's the best. I had lost around 8 kg. Highly recommended.",
  },
  {
    name: "Pratichi Gaur",
    initials: "PG",
    tag: "Wellness Journey • Easy-to-Follow Plans",
    source: "Verified Client Feedback",
    quote:
      "Meal plans shared by her are really helpful and easy to follow. I am now on a journey of wellness, kick-started by Mahima.",
  },
  {
    name: "Pooja Mehrotra",
    initials: "PM",
    tag: "Healthy Boots Plan • 2 Months Progress",
    source: "Verified Client Feedback",
    quote:
      "I have been associated with Mahima Setia's Healthy Boots plan for 2 months now and feel a lot has changed in my eating habits. The programme has helped me in ways I cannot explain. Thank you Mahima ji for your constant guidance, dedication and concern.",
  },
  {
    name: "Padma Rao",
    initials: "PR",
    tag: "Healthy Weight Loss & Habit Shift",
    source: "Verified Client Feedback",
    quote:
      "Mahima's meal plans were very useful and I not only lost weight satisfactorily, but also learned to eat better and healthier. She is a good, friendly and experienced dietician/nutritionist.",
  },
];

export default function ReviewsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth < 768 ? window.innerWidth * 0.85 : 420;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="reviews"
      className="py-12 md:py-20 bg-[#f4f8fc] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-secondary font-semibold text-xs sm:text-sm mb-4">
            Real Client Stories
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-secondary sm:text-4xl">
            Client Reviews &amp; Transformation Stories
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto mt-5 mb-5" />
          <p className="text-base sm:text-lg text-foreground/75">
            Real experiences from clients who transformed their eating habits,
            energy, and metabolic health with Mahima&apos;s guidance.
          </p>
        </motion.div>

        {/* Mobile Carousel / Desktop 2x2 Grid */}
        <div
          ref={scrollRef}
          className="flex md:grid md:grid-cols-2 gap-5 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {reviews.map((review, index) => (
            <motion.article
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex-none w-[86vw] sm:w-[420px] md:w-auto snap-center rounded-3xl bg-white border border-blue-950/10 shadow-lg shadow-blue-950/5 overflow-hidden flex flex-col justify-between"
            >
              {/* Screenshot-Style Chat / Feedback Header */}
              <div className="bg-blue-50/75 border-b border-blue-950/10 px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {review.initials}
                  </div>
                  <div>
                    <h3 className="font-bold text-secondary text-sm sm:text-base leading-tight">
                      {review.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-primary font-medium flex items-center gap-1 mt-0.5">
                      <CheckCheck className="w-3.5 h-3.5" />
                      {review.source}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>

              {/* Message Screenshot Body */}
              <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between relative">
                <Quote className="w-8 h-8 text-blue-100 absolute top-4 right-5 pointer-events-none" />
                <p className="text-foreground/85 text-sm sm:text-base leading-relaxed relative z-10 italic">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <div className="mt-5 pt-4 border-t border-blue-950/10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-secondary">
                    {review.tag}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile Scroll Buttons */}
        <div className="flex justify-center gap-5 mt-4 md:hidden">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md border border-blue-950/10 text-secondary active:scale-95 transition-all"
            aria-label="Previous review"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md border border-blue-950/10 text-secondary active:scale-95 transition-all"
            aria-label="Next review"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

