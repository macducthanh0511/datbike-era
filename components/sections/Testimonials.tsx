"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section className="py-20 md:py-28 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-orange-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <SectionLabel>Khách hàng nói gì</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Người dùng thực tế{" "}
            <span className="text-orange-500">chia sẻ</span>
          </h2>
        </motion.div>

        {/* Cards grid — desktop */}
        <div className="hidden md:grid grid-cols-3 gap-5 mb-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ y: -4, borderColor: "rgba(249,115,22,0.35)" }}
              className="bg-zinc-900 border border-white/8 rounded-2xl p-6 flex flex-col gap-4 transition-colors duration-200"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-orange-500" fill="#F97316" />
                ))}
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-white/8">
                <div className="w-9 h-9 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-zinc-600 text-xs">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Carousel — mobile */}
        <div className="md:hidden relative mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-900 border border-white/8 rounded-2xl p-6 flex flex-col gap-4"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: testimonials[current].rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-orange-500" fill="#F97316" />
                ))}
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-white/8">
                <div className="w-9 h-9 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm">
                  {testimonials[current].name[0]}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{testimonials[current].name}</p>
                  <p className="text-zinc-600 text-xs">{testimonials[current].location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-5">
            <motion.button
              whileTap={{ scale: 0.85, rotate: -10 }}
              onClick={prev}
              className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-white hover:bg-zinc-700 transition-colors"
              aria-label="Trước"
            >
              <ChevronLeft size={18} />
            </motion.button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === current ? "bg-orange-500" : "bg-zinc-700"
                  }`}
                />
              ))}
            </div>
            <motion.button
              whileTap={{ scale: 0.85, rotate: 10 }}
              onClick={next}
              className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-white hover:bg-zinc-700 transition-colors"
              aria-label="Tiếp"
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="grid grid-cols-3 gap-4 bg-zinc-900 border border-white/8 rounded-2xl p-6"
        >
          {[
            { value: "4.9/5", label: "Điểm đánh giá" },
            { value: "98%", label: "Hài lòng sau 3 tháng" },
            { value: "10,000+", label: "Khách hàng đang sử dụng" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-extrabold text-orange-500">{stat.value}</div>
              <div className="text-zinc-500 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
