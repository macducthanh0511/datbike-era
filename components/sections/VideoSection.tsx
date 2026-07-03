"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";

const videos = [
  { id: "review", label: "Review thực tế", emoji: "🎬" },
  { id: "hill", label: "Leo dốc", emoji: "⛰️" },
  { id: "speed", label: "Tăng tốc", emoji: "💨" },
  { id: "rain", label: "Đi mưa", emoji: "🌧️" },
  { id: "long", label: "Đường dài", emoji: "🛣️" },
];

export function VideoSection() {
  const [active, setActive] = useState("review");

  return (
    <section className="py-20 md:py-28 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-orange-500/4 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <SectionLabel>Trải nghiệm thực tế</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Xem ERA{" "}
            <span className="text-orange-500">hoạt động thực tế</span>
          </h2>
          <p className="text-zinc-500 text-lg mt-4">
            Không phải quảng cáo — đây là trải nghiệm thực tế từ người dùng
          </p>
        </motion.div>

        {/* Main video */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative w-full aspect-video bg-zinc-900 rounded-3xl border border-white/8 overflow-hidden mb-5 group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-zinc-950 flex items-center justify-center">
            <div className="text-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-orange-500/40"
              >
                <Play size={30} className="text-white ml-1" fill="white" />
              </motion.div>
              <p className="text-white font-bold text-lg">
                {videos.find((v) => v.id === active)?.emoji}{" "}
                {videos.find((v) => v.id === active)?.label}
              </p>
              <p className="text-zinc-500 text-sm mt-1">
                Nhấn để phát video · YouTube
              </p>
            </div>
          </div>
          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs text-zinc-300 font-medium">
            📺 Video thực tế
          </div>
        </motion.div>

        {/* Thumbnail strip */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {videos.map((vid, i) => (
            <motion.button
              key={vid.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setActive(vid.id)}
              className={`shrink-0 flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-200 min-w-[100px] ${
                active === vid.id
                  ? "bg-orange-500/15 border-orange-500/50 text-orange-400"
                  : "bg-zinc-900 border-white/8 text-zinc-400 hover:border-white/20"
              }`}
            >
              <span className="text-2xl">{vid.emoji}</span>
              <span className="text-xs font-medium text-center leading-tight">
                {vid.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
