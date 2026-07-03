"use client";

import { motion } from "framer-motion";
import { CheckSquare } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";

const problems = [
  "Đổ xăng gần như mỗi tuần, tốn thời gian xếp hàng?",
  "Tốn hàng triệu đồng mỗi năm cho thay nhớt, bảo dưỡng?",
  "Muốn xe mạnh, đi được xa nhưng vẫn tiết kiệm chi phí?",
  "Muốn xe đẹp, thực dụng nhưng cốp phải đủ lớn để đồ?",
  "Muốn dùng xe điện nhưng lo pin hết giữa đường không đủ xa?",
];

export function PainPoints() {
  return (
    <section
      id="pain"
      className="py-20 md:py-28 bg-zinc-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-[-10%] w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <SectionLabel>Nhận diện vấn đề</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Bạn có đang gặp phải{" "}
            <span className="text-orange-500">những điều này</span>?
          </h2>
        </motion.div>

        <div className="space-y-4">
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ x: 4 }}
              className="flex items-start gap-4 bg-zinc-900 border border-white/8 rounded-2xl p-5 cursor-default"
            >
              <CheckSquare
                size={22}
                className="text-orange-500 shrink-0 mt-0.5"
                fill="rgba(249,115,22,0.15)"
              />
              <p className="text-zinc-200 text-base font-medium leading-snug">
                {problem}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-orange-500/10 border border-orange-500/30 rounded-2xl px-8 py-5">
            <p className="text-orange-400 text-lg font-semibold">
              👇 Dat Bike ERA giải quyết TẤT CẢ những vấn đề này
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
