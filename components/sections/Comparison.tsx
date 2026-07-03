"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";

const rows = [
  { label: "Chi phí nhiên liệu", petrol: "Cao (2–4 triệu/tháng)", era: "Thấp (~50–100k/tháng)" },
  { label: "Thay nhớt định kỳ", petrol: "Có (3 tháng/lần)", era: "Không cần" },
  { label: "Tiếng ồn", petrol: "Ồn, rung", era: "Êm ái, mượt mà" },
  { label: "Khói thải", petrol: "Có, gây ô nhiễm", era: "Không có" },
  { label: "Chi phí bảo dưỡng/năm", petrol: "1–3 triệu đồng", era: "Gần như bằng 0" },
  { label: "Đổ nhiên liệu", petrol: "Phải ra cây xăng", era: "Cắm điện tại nhà" },
  { label: "Cốp chứa đồ", petrol: "Nhỏ (~15–25L)", era: "Siêu rộng (50L)" },
];

export function Comparison() {
  return (
    <section
      id="comparison"
      className="py-20 md:py-28 bg-[#0A0A0A] relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[300px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <SectionLabel>So sánh</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            ERA vs{" "}
            <span className="text-zinc-500">Xe xăng</span>
          </h2>
          <p className="text-zinc-500 text-lg mt-4">
            Con số thực tế, không phóng đại
          </p>
        </motion.div>

        {/* Table header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[480px]">
            <thead>
              <tr>
                <th className="text-left py-4 px-5 text-zinc-500 font-medium text-sm w-[40%]">
                  Tiêu chí
                </th>
                <th className="py-4 px-5 text-center">
                  <span className="inline-block bg-zinc-800 text-zinc-300 text-sm font-semibold px-4 py-1.5 rounded-full">
                    ⛽ Xe xăng
                  </span>
                </th>
                <th className="py-4 px-5 text-center">
                  <span className="inline-block bg-orange-500/20 text-orange-400 text-sm font-bold px-4 py-1.5 rounded-full border border-orange-500/30">
                    ⚡ Dat Bike ERA
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <motion.tr
                  key={row.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className={`border-t border-white/6 group hover:bg-white/[0.02] transition-colors ${
                    i % 2 === 0 ? "" : "bg-white/[0.01]"
                  }`}
                >
                  <td className="py-4 px-5 text-zinc-300 text-sm font-medium">
                    {row.label}
                  </td>
                  <td className="py-4 px-5 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <X size={15} className="text-red-400 shrink-0" />
                      <span className="text-zinc-500 text-sm">{row.petrol}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Check size={15} className="text-green-400 shrink-0" />
                      <span className="text-green-300 text-sm font-medium">
                        {row.era}
                      </span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="inline-block bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/25"
          >
            Đăng ký lái thử để tự cảm nhận
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
