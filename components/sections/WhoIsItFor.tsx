"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

const personas = [
  { emoji: "🎓", label: "Sinh viên", desc: "Tiết kiệm chi phí đi học mỗi ngày" },
  { emoji: "👔", label: "Nhân viên VP", desc: "Đi làm thoải mái, gửi xe tiện lợi" },
  { emoji: "👨‍👩‍👧", label: "Gia đình", desc: "Cốp rộng chở đồ đi chợ, đón con" },
  { emoji: "🚴", label: "Người đi làm", desc: "Không lo kẹt xe, sạc qua đêm" },
  { emoji: "📦", label: "Chạy ship", desc: "Cốp 50L, tiết kiệm chi phí nhiên liệu" },
  { emoji: "🏪", label: "Chủ cửa hàng", desc: "Đi giao hàng, nhập hàng tiết kiệm" },
];

export function WhoIsItFor() {
  return (
    <section className="py-20 md:py-28 bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <SectionLabel>Phù hợp với ai</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            ERA{" "}
            <span className="text-orange-500">phù hợp với bạn</span>?
          </h2>
          <p className="text-zinc-500 text-lg mt-4">
            Từ sinh viên đến chủ doanh nghiệp — ERA phục vụ mọi nhu cầu
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
          {personas.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -6, borderColor: "rgba(249,115,22,0.4)" }}
              whileTap={{ scale: 0.96 }}
              className="bg-zinc-900 border border-white/8 rounded-2xl p-5 sm:p-6 text-center flex flex-col items-center gap-3 cursor-default transition-colors duration-200"
            >
              <span className="text-4xl">{p.emoji}</span>
              <h3 className="text-white font-bold text-base">{p.label}</h3>
              <p className="text-zinc-500 text-sm leading-snug">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
