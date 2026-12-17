"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  MessageSquareHeart,
  Video,
  ZoomIn,
  X,
  CalendarCheck,
  CheckCheck,
} from "lucide-react";
import { useConsultation } from "@/components/ConsultationModal";

const screenshotTestimonials = [
  {
    src: "/WhatsApp%20Image%202026-04-09%20at%2011.37.24%20AM.jpeg",
    client: "Neelima Bhatnagar",
    highlight: "HbA1c Improved • Diabetic to Pre-Diabetic Range",
  },
  {
    src: "/WhatsApp%20Image%202026-04-09%20at%2011.37.24%20AM%20(1).jpeg",
    client: "Aditi Phuja",
    highlight: "Lost ~8 kg • Liver Panel & Fasting Glucose Improved",
  },
  {
    src: "/WhatsApp%20Image%202026-04-09%20at%2011.37.24%20AM%20(2).jpeg",
    client: "Akshat Varma",
    highlight: "Steady Energy • No Afternoon Crashes or Night Cravings",
  },
];

const videoTestimonials = [
  {
    src: "/WhatsApp%20Video%202026-04-04%20at%2012.18.57%20PM.mp4",
    title: "Client Journey Story 1",
    subtitle: "Metabolic Reset Experience",
  },
  {
    src: "/WhatsApp%20Video%202026-04-04%20at%206.24.09%20PM.mp4",
    title: "Client Journey Story 2",
    subtitle: "Sustainable Nutrition & Energy",
  },
  {
    src: "/WhatsApp%20Video%202026-04-04%20at%206.24.10%20PM.mp4",
    title: "Client Journey Story 3",
    subtitle: "Blood Sugar & Habit Shift",
  },
  {
    src: "/WhatsApp%20Video%202026-04-05%20at%207.48.00%20PM.mp4",
    title: "Client Journey Story 4",
    subtitle: "Real Routine Transformation",
  },
];

export default function TestimonialSection() {
  const { openConsultation } = useConsultation();
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    client: string;
    highlight: string;
  } | null>(null);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const handlePlayVideo = (index: number) => {
    videoRefs.current.forEach((vid, i) => {
      if (vid && i !== index) {
        vid.pause();
      }
    });
    const target = videoRefs.current[index];
    if (target) {
      target.play().catch(() => {
        // Native controls remain visible if autoplay is blocked.
      });
    }
    setPlayingIndex(index);
  };

  return (
    <section id="testimonials" className="py-12 md:py-20 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-blue-50 border border-blue-200 text-secondary font-semibold text-xs sm:text-sm mb-4">
            Real Screenshots &amp; Video Stories
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-secondary sm:text-4xl">
            Verified Client Testimonials
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto mt-5 mb-5" />
          <p className="text-base sm:text-lg text-foreground/75">
            Direct messages and video reflections from clients experiencing
            better blood sugar balance, steady energy, and lasting lifestyle
            changes.
          </p>
        </motion.div>

        {/* Part 1: Image Testimonials (Screenshots First) */}
        <div className="mb-14 max-w-5xl mx-auto">
          <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200/80 text-primary flex items-center justify-center">
              <MessageSquareHeart className="w-5 h-5" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-secondary">
              Client WhatsApp Feedback
            </h3>
          </div>

          <div className="flex sm:grid sm:grid-cols-3 gap-5 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-3 sm:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {screenshotTestimonials.map((item, index) => (
              <motion.div
                key={item.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                className="flex-none w-[260px] sm:w-full sm:max-w-[300px] mx-auto snap-center group rounded-3xl bg-[#f4f8fc] border border-blue-950/10 p-3 sm:p-3.5 shadow-md hover:shadow-xl hover:shadow-blue-950/5 transition-all flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(item)}
                  aria-label={`View full testimonial screenshot from ${item.client}`}
                  className="relative w-full h-[390px] sm:h-[440px] rounded-2xl overflow-hidden bg-[#0b141a] border border-blue-950/10 cursor-zoom-in"
                >
                  <Image
                    src={item.src}
                    alt={`WhatsApp testimonial from ${item.client}`}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 640px) 260px, 300px"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-secondary/85 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-white opacity-90 group-hover:opacity-100 transition-opacity shadow-sm">
                    <ZoomIn className="w-3.5 h-3.5" />
                    Tap to read
                  </span>
                </button>

                <div className="mt-3 px-1 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-secondary text-sm flex items-center gap-1.5">
                      {item.client}
                      <CheckCheck className="w-4 h-4 text-primary shrink-0" />
                    </p>
                    <p className="text-xs text-foreground/75 mt-0.5 leading-snug">
                      {item.highlight}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: Video Testimonials */}
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200/80 text-primary flex items-center justify-center">
              <Video className="w-5 h-5" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-secondary">
              Client Video Stories
            </h3>
          </div>

          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-3 sm:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {videoTestimonials.map((video, index) => {
              const isPlaying = playingIndex === index;
              return (
                <motion.div
                  key={video.src}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.45 }}
                  className="flex-none w-[255px] sm:w-full sm:max-w-[270px] mx-auto snap-center rounded-3xl bg-[#f4f8fc] border border-blue-950/10 p-3 shadow-md hover:shadow-xl hover:shadow-blue-950/5 transition-all flex flex-col"
                >
                  <div className="relative w-full h-[390px] sm:h-[420px] rounded-2xl overflow-hidden bg-[#0f2942] border border-blue-950/15 group">
                    <video
                      ref={(el) => {
                        videoRefs.current[index] = el;
                      }}
                      src={`${video.src}#t=0.5`}
                      preload="metadata"
                      playsInline
                      controls={isPlaying}
                      onPlay={() => {
                        videoRefs.current.forEach((vid, i) => {
                          if (vid && i !== index) vid.pause();
                        });
                        setPlayingIndex(index);
                      }}
                      className="w-full h-full object-cover"
                    />

                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={() => handlePlayVideo(index)}
                        aria-label={`Play ${video.title}`}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-[#08192b]/80 via-[#0f2942]/25 to-transparent cursor-pointer transition-opacity"
                      >
                        <div className="w-12 h-12 rounded-full bg-primary/95 hover:bg-primary text-white flex items-center justify-center shadow-xl ring-4 ring-white/25 transition-transform group-hover:scale-110">
                          <Play className="w-5 h-5 ml-0.5 fill-white" />
                        </div>
                        <span className="mt-2.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 px-2.5 py-1 text-[10px] font-semibold text-white">
                          Watch Story
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="mt-2.5 px-1 pb-0.5">
                    <p className="font-bold text-secondary text-xs sm:text-sm">
                      {video.title}
                    </p>
                    <p className="text-[11px] text-foreground/70 mt-0.5">
                      {video.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Section CTA */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={openConsultation}
            className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-xl shadow-primary/25 transition-all hover:bg-teal-700 hover:-translate-y-1 cursor-pointer"
          >
            <CalendarCheck className="w-5 h-5" />
            Book Your Consultation
          </button>
        </div>
      </div>

      {/* Screenshot Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-secondary/80 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl bg-[#f4f8fc] p-4 shadow-2xl border border-blue-950/15"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close screenshot preview"
                className="absolute -top-3 -right-3 z-20 w-9 h-9 rounded-full bg-secondary text-white flex items-center justify-center shadow-lg hover:bg-primary transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative w-full aspect-[9/17] rounded-2xl overflow-hidden bg-[#0b141a]">
                <Image
                  src={selectedImage.src}
                  alt={`WhatsApp testimonial from ${selectedImage.client}`}
                  fill
                  className="object-contain"
                  sizes="448px"
                />
              </div>
              <div className="mt-3 px-1 text-center">
                <p className="font-bold text-secondary text-sm">
                  {selectedImage.client}
                </p>
                <p className="text-xs text-foreground/75">
                  {selectedImage.highlight}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
