"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";

const items = [
  { emoji: "🤝", label: "Khách nhận xe", bg: "from-orange-950 to-zinc-900" },
  { emoji: "☕", label: "Đi cà phê", bg: "from-amber-950 to-zinc-900" },
  { emoji: "💼", label: "Đi làm", bg: "from-blue-950 to-zinc-900" },
  { emoji: "🛒", label: "Đi chợ", bg: "from-green-950 to-zinc-900" },
  { emoji: "🏖️", label: "Đi du lịch", bg: "from-teal-950 to-zinc-900" },
  { emoji: "🎒", label: "Cốp siêu rộng", bg: "from-purple-950 to-zinc-900" },
  { emoji: "🔋", label: "Hệ thống pin", bg: "from-yellow-950 to-zinc-900" },
  { emoji: "📱", label: "Màn hình thông minh", bg: "from-indigo-950 to-zinc-900" },
];

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <SectionLabel>Hình ảnh thực tế</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            ERA trong{" "}
            <span className="text-orange-500">cuộc sống hằng ngày</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.93 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setLightbox(i)}
              className={`relative aspect-square bg-gradient-to-br ${item.bg} rounded-2xl border border-white/8 flex flex-col items-center justify-center gap-3 cursor-pointer overflow-hidden group`}
            >
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200" />
              <span className="text-5xl relative z-10">{item.emoji}</span>
              <span className="text-zinc-300 text-xs font-medium relative z-10 text-center px-2">
                {item.label}
              </span>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="text-white text-xs bg-black/50 px-2 py-1 rounded-full">
                  Xem ảnh
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-zinc-700 text-xs text-center mt-6">
          * Hình ảnh minh hoạ · Ảnh thực tế sẽ được cập nhật sớm
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-lg aspect-square bg-gradient-to-br ${items[lightbox].bg} rounded-3xl border border-white/10 flex flex-col items-center justify-center gap-4`}
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white p-2 transition-colors"
                aria-label="Đóng"
              >
                <X size={22} />
              </button>
              <span className="text-8xl">{items[lightbox].emoji}</span>
              <span className="text-white font-semibold text-lg">
                {items[lightbox].label}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
