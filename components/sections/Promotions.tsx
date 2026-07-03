"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

const benefits = [
  { emoji: "🪖", title: "Tặng nón bảo hiểm", desc: "Nón cao cấp chính hãng Dat Bike trị giá 500.000đ" },
  { emoji: "🚚", title: "Miễn phí giao xe", desc: "Giao tận nhà trong nội thành TP.HCM và Hà Nội" },
  { emoji: "📋", title: "Hỗ trợ đăng ký biển số", desc: "Đội ngũ hỗ trợ toàn bộ thủ tục đăng ký" },
  { emoji: "🔧", title: "Voucher bảo dưỡng 1 năm", desc: "Gói bảo dưỡng miễn phí tại tất cả trung tâm Dat Bike" },
  { emoji: "💳", title: "Trả góp 0% lãi suất", desc: "Hỗ trợ vay ngân hàng với lãi suất ưu đãi nhất" },
];

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

export function Promotions() {
  const deadline = new Date();
  deadline.setDate(deadline.getDate() + 7);
  const { days, hours, minutes, seconds } = useCountdown(deadline);

  return (
    <section className="py-20 md:py-28 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-950/10 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-4"
        >
          <SectionLabel>Ưu đãi đặc biệt</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Ưu đãi hấp dẫn khi{" "}
            <span className="text-orange-500">đặt cọc hôm nay</span>
          </h2>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex items-center justify-center gap-3 mb-12"
        >
          <span className="text-zinc-500 text-sm">Ưu đãi còn</span>
          {[
            { value: days, label: "ngày" },
            { value: hours, label: "giờ" },
            { value: minutes, label: "phút" },
            { value: seconds, label: "giây" },
          ].map((unit, i) => (
            <div key={unit.label} className="flex items-center gap-1">
              {i > 0 && <span className="text-orange-500 font-bold">:</span>}
              <div className="bg-zinc-900 border border-orange-500/30 rounded-lg px-3 py-1.5 text-center min-w-[48px]">
                <div className="text-orange-500 font-extrabold text-lg leading-none">
                  {String(unit.value).padStart(2, "0")}
                </div>
                <div className="text-zinc-600 text-[10px] mt-0.5">{unit.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4, borderColor: "rgba(249,115,22,0.35)" }}
              className="bg-zinc-900 border border-white/8 rounded-2xl p-5 flex gap-4 items-start transition-colors duration-200"
            >
              <span className="text-3xl shrink-0">{b.emoji}</span>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">{b.title}</h3>
                <p className="text-zinc-500 text-xs leading-snug">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.35 }}
          className="text-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="inline-block bg-orange-500 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors shadow-xl shadow-orange-500/25"
          >
            🎁 Nhận ưu đãi ngay hôm nay
          </motion.a>
          <p className="text-zinc-600 text-sm mt-3">
            Số lượng suất ưu đãi có hạn · Hết hạn sau{" "}
            <span className="text-orange-500">{days} ngày</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
