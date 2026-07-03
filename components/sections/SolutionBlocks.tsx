"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

const solutions = [
  {
    emoji: "🔋",
    title: "Đi xa 200km",
    sub: "Một lần sạc",
    description:
      "Phạm vi 200km đủ để đi làm cả tuần không cần sạc. Không lo hết pin giữa đường.",
    highlight: "200km",
  },
  {
    emoji: "⚡",
    title: "Tiết kiệm 80%",
    sub: "Chi phí nhiên liệu",
    description:
      "Chi phí điện chỉ khoảng 5.000đ cho 200km. Tiết kiệm 8–10 triệu đồng mỗi năm so với xe xăng.",
    highlight: "80%",
  },
  {
    emoji: "🎒",
    title: "Cốp 50 Lít",
    sub: "Siêu rộng",
    description:
      "Chứa được 2 mũ bảo hiểm, laptop, túi đi chợ và đồ đi làm. Không cần ba lô thêm.",
    highlight: "50L",
  },
  {
    emoji: "💪",
    title: "Mạnh 150cc",
    sub: "Tăng tốc mạnh mẽ",
    description:
      "Motor điện mạnh, leo dốc dễ dàng, tăng tốc nhanh. Không thua bất kỳ xe xăng 150cc nào.",
    highlight: "150cc",
  },
  {
    emoji: "🔌",
    title: "Sạc tại nhà",
    sub: "Không cần cây xăng",
    description:
      "Cắm điện 220V như sạc điện thoại. Sạc qua đêm, sáng hôm sau đầy pin. Tiện lợi tuyệt đối.",
    highlight: "Tại nhà",
  },
  {
    emoji: "🔧",
    title: "Ít bảo dưỡng",
    sub: "Không thay nhớt",
    description:
      "Động cơ điện ít chi tiết hơn xe xăng. Không thay nhớt, ít bảo dưỡng, tiết kiệm thêm hàng triệu mỗi năm.",
    highlight: "Không nhớt",
  },
];

export function SolutionBlocks() {
  return (
    <section
      id="solutions"
      className="py-20 md:py-28 bg-[#0A0A0A] relative overflow-hidden"
    >
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <SectionLabel>Giải pháp toàn diện</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            ERA giải quyết{" "}
            <span className="text-orange-500">tất cả</span>
          </h2>
          <p className="text-zinc-500 text-lg mt-4 max-w-xl mx-auto">
            Sáu lý do khiến hàng ngàn người Việt chọn Dat Bike ERA
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((sol, i) => (
            <motion.div
              key={sol.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -6, borderColor: "rgba(249,115,22,0.35)" }}
              whileTap={{ scale: 0.97 }}
              className="bg-zinc-900 border border-white/8 rounded-2xl p-6 cursor-default flex flex-col transition-colors duration-200"
            >
              <div className="text-4xl mb-4">{sol.emoji}</div>
              <div className="flex items-baseline gap-2 mb-1">
                <h3 className="text-white font-bold text-xl">{sol.title}</h3>
              </div>
              <p className="text-orange-500 text-xs font-semibold uppercase tracking-wider mb-3">
                {sol.sub}
              </p>
              <p className="text-zinc-400 text-sm leading-relaxed flex-1">
                {sol.description}
              </p>
              <div className="mt-4 pt-4 border-t border-white/8">
                <span className="text-2xl font-extrabold text-orange-500">
                  {sol.highlight}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
