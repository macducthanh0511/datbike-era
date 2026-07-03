"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

const PETROL_VND_PER_KM = 600;
const ELECTRIC_VND_PER_KM = 60;
const DAYS_PER_MONTH = 30;

function formatVND(n: number) {
  if (n >= 1_000_000) {
    return `${(n / 1_000_000).toFixed(1).replace(".0", "")} triệu đồng`;
  }
  return `${n.toLocaleString("vi-VN")} đồng`;
}

export function SavingsCalculator() {
  const [km, setKm] = useState(30);

  const monthlyPetrol = km * DAYS_PER_MONTH * PETROL_VND_PER_KM;
  const monthlyElectric = km * DAYS_PER_MONTH * ELECTRIC_VND_PER_KM;
  const monthlySavings = monthlyPetrol - monthlyElectric;
  const yearlySavings = monthlySavings * 12;

  return (
    <section
      id="savings"
      className="py-20 md:py-28 bg-zinc-950 relative overflow-hidden"
    >
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-orange-500/6 rounded-full blur-[140px] pointer-events-none -translate-y-1/2 translate-x-1/3" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <SectionLabel>Tính toán tiết kiệm</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Bạn tiết kiệm được{" "}
            <span className="text-orange-500">bao nhiêu?</span>
          </h2>
          <p className="text-zinc-500 text-lg mt-4">
            Kéo thanh trượt để tính theo quãng đường thực tế của bạn
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="bg-zinc-900 border border-white/8 rounded-3xl p-8 md:p-10"
        >
          {/* Slider */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <label className="text-zinc-400 text-sm font-medium">
                Số km bạn đi mỗi ngày
              </label>
              <span className="text-orange-500 font-extrabold text-2xl">
                {km} km
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              step={5}
              value={km}
              onChange={(e) => setKm(Number(e.target.value))}
              className="w-full cursor-pointer"
              style={{
                background: `linear-gradient(to right, #F97316 0%, #F97316 ${((km - 5) / 95) * 100}%, #27272a ${((km - 5) / 95) * 100}%, #27272a 100%)`,
              }}
            />
            <div className="flex justify-between text-zinc-600 text-xs mt-2">
              <span>5 km</span>
              <span>100 km</span>
            </div>
          </div>

          {/* Result rows */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between py-4 border-b border-white/8">
              <div className="flex items-center gap-3">
                <span className="text-xl">📅</span>
                <div>
                  <p className="text-zinc-400 text-sm">Số km mỗi tháng</p>
                </div>
              </div>
              <span className="text-white font-bold text-lg">
                {(km * DAYS_PER_MONTH).toLocaleString("vi-VN")} km
              </span>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-white/8">
              <div className="flex items-center gap-3">
                <span className="text-xl">⛽</span>
                <div>
                  <p className="text-zinc-400 text-sm">Xe xăng tốn mỗi tháng</p>
                </div>
              </div>
              <span className="text-red-400 font-bold text-lg">
                ≈ {formatVND(monthlyPetrol)}
              </span>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-white/8">
              <div className="flex items-center gap-3">
                <span className="text-xl">⚡</span>
                <div>
                  <p className="text-zinc-400 text-sm">ERA tốn tiền điện mỗi tháng</p>
                </div>
              </div>
              <span className="text-green-400 font-bold text-lg">
                ≈ {formatVND(monthlyElectric)}
              </span>
            </div>
          </div>

          {/* Big savings */}
          <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-6 text-center">
            <p className="text-zinc-400 text-sm mb-2">Bạn tiết kiệm mỗi tháng</p>
            <motion.div
              key={monthlySavings}
              initial={{ scale: 0.9, opacity: 0.6 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25, type: "spring", stiffness: 300 }}
              className="text-4xl md:text-5xl font-extrabold text-orange-500 mb-1"
            >
              ≈ {formatVND(monthlySavings)}
            </motion.div>
            <p className="text-zinc-500 text-sm">
              Một năm tiết kiệm{" "}
              <span className="text-orange-400 font-bold">
                ≈ {formatVND(yearlySavings)}
              </span>
              {yearlySavings >= 10_000_000 && (
                <span className="ml-2 text-green-400">🎉 Hơn 10 triệu/năm!</span>
              )}
            </p>
          </div>

          <p className="text-zinc-700 text-xs text-center mt-4">
            * Ước tính: xăng ~600đ/km, điện ~60đ/km · Thực tế có thể thay đổi tuỳ thói quen lái
          </p>
        </motion.div>
      </div>
    </section>
  );
}
