"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { pricingTiers } from "@/data/pricing";

export function Pricing() {
  return (
    <section
      id="pricing"
      className="py-20 md:py-28 bg-zinc-950 relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <SectionLabel>Bảng giá</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Chọn phiên bản{" "}
            <span className="text-orange-500">phù hợp</span>
          </h2>
          <p className="text-zinc-500 text-lg mt-4">
            Cả hai phiên bản đều có cốp 50L và chống nước IP67
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pricingTiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`relative rounded-3xl border p-7 flex flex-col ${
                tier.highlighted
                  ? "bg-zinc-900 border-orange-500/50 shadow-2xl shadow-orange-500/10"
                  : "bg-zinc-900/60 border-white/10"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                    ⭐ Phổ biến nhất
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-extrabold text-2xl mb-3">{tier.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span
                    className={`font-extrabold text-4xl ${
                      tier.highlighted ? "text-orange-500" : "text-white"
                    }`}
                  >
                    {tier.price}đ
                  </span>
                </div>
                <p className="text-zinc-500 text-sm mt-1">{tier.priceNote}</p>
              </div>

              <div className="flex-1 space-y-3 mb-7">
                {tier.features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <Check
                      size={16}
                      className="text-green-400 shrink-0 mt-0.5"
                    />
                    <span className="text-zinc-300 text-sm">{f}</span>
                  </div>
                ))}
                {tier.notIncluded?.map((f) => (
                  <div key={f} className="flex items-start gap-3 opacity-40">
                    <X size={16} className="text-zinc-500 shrink-0 mt-0.5" />
                    <span className="text-zinc-500 text-sm">{f}</span>
                  </div>
                ))}
              </div>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className={`block text-center py-4 rounded-xl font-bold text-base transition-colors ${
                  tier.highlighted
                    ? "bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/25"
                    : "border border-white/20 text-white hover:bg-white/5"
                }`}
              >
                👉 Nhận báo giá
              </motion.a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-zinc-600 text-sm mt-8"
        >
          Giá chưa bao gồm phí đăng ký. Liên hệ để nhận ưu đãi tốt nhất.
        </motion.p>
      </div>
    </section>
  );
}
