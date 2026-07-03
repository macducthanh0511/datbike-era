"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowRight } from "lucide-react";

const steps = [
  { step: "01", emoji: "💳", title: "Trả trước 10%", desc: "Chỉ cần đặt cọc tối thiểu 10% giá trị xe để giữ xe" },
  { step: "02", emoji: "⚡", title: "Duyệt online 30 phút", desc: "Hồ sơ vay đơn giản, duyệt nhanh trong 30 phút" },
  { step: "03", emoji: "🏍️", title: "Nhận xe ngay", desc: "Ký hợp đồng và nhận xe trong ngày làm việc" },
  { step: "04", emoji: "📅", title: "Trả góp hằng tháng", desc: "Trả hàng tháng thoải mái, lãi suất ưu đãi" },
];

export function Installment() {
  return (
    <section className="py-20 md:py-28 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <SectionLabel>Trả góp dễ dàng</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Sở hữu ERA chỉ từ{" "}
            <span className="text-orange-500">1.200.000đ/tháng</span>
          </h2>
          <p className="text-zinc-500 text-lg mt-4">
            Quy trình trả góp đơn giản, nhanh chóng — 4 bước là xong
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {steps.map((s, i) => (
            <div key={s.step} className="flex flex-col items-center lg:items-start gap-4 relative">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="bg-zinc-900 border border-white/8 rounded-2xl p-6 w-full text-center lg:text-left"
              >
                <div className="flex items-center gap-2 mb-3 justify-center lg:justify-start">
                  <span className="text-zinc-700 font-extrabold text-xs tracking-widest">
                    BƯỚC {s.step}
                  </span>
                </div>
                <div className="text-4xl mb-3">{s.emoji}</div>
                <h3 className="text-white font-bold text-base mb-2">{s.title}</h3>
                <p className="text-zinc-500 text-sm leading-snug">{s.desc}</p>
              </motion.div>

              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -right-3 z-10">
                  <ArrowRight size={16} className="text-orange-500" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mini calc */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-zinc-900 border border-orange-500/20 rounded-3xl p-8 max-w-xl mx-auto text-center"
        >
          <p className="text-zinc-400 text-sm mb-4">Ví dụ: ERA Pro 49.900.000đ</p>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[
              { label: "Trả trước 10%", value: "~5.000.000đ" },
              { label: "12 tháng", value: "~4.100.000đ/tháng" },
              { label: "36 tháng", value: "~1.500.000đ/tháng" },
            ].map((item) => (
              <div key={item.label} className="bg-zinc-950 rounded-xl p-3">
                <div className="text-orange-500 font-bold text-sm leading-tight">
                  {item.value}
                </div>
                <div className="text-zinc-600 text-xs mt-1">{item.label}</div>
              </div>
            ))}
          </div>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="inline-block bg-orange-500 text-white px-7 py-3 rounded-xl font-bold text-sm hover:bg-orange-600 transition-colors"
          >
            Tư vấn trả góp miễn phí
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
