"use client";

import { motion } from "framer-motion";
import { ChevronDown, Zap, Package, Home, CreditCard } from "lucide-react";

const stats = [
  { icon: Zap, label: "Phạm vi", value: "200km" },
  { icon: Package, label: "Cốp xe", value: "50L" },
  { icon: Home, label: "Sạc tại", value: "Nhà" },
  { icon: CreditCard, label: "Trả góp từ", value: "1.2tr/tháng" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0A0A]"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-[-10%] w-[700px] h-[700px] bg-orange-500/8 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[300px] bg-orange-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-500 mb-5">
                <span className="w-6 h-px bg-orange-500" />
                Xe máy điện thế hệ mới
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-extrabold text-white leading-[1.04] tracking-tight mb-3"
              style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}
            >
              Dat Bike ERA
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mb-6"
            >
              <span
                className="font-extrabold text-orange-500 leading-tight"
                style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
              >
                Đi 200km
              </span>
              <span
                className="font-bold text-zinc-300 leading-tight"
                style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)" }}
              >
                {" "}
                1 lần sạc
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="text-zinc-400 text-lg leading-relaxed mb-9 max-w-md"
            >
              Tiết kiệm hàng chục triệu tiền xăng mỗi năm. Cốp siêu rộng 50L.
              Sạc ngay tại nhà. Mạnh như xe xăng 150cc.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="bg-orange-500 text-white text-center px-8 py-4 rounded-xl font-bold text-base hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/25"
              >
                🚀 ĐĂNG KÝ LÁI THỬ NGAY
              </motion.a>
              <motion.a
                href="#solutions"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="border border-white/20 text-white text-center px-8 py-4 rounded-xl font-semibold text-base hover:bg-white/5 transition-colors"
              >
                Xem tính năng ↓
              </motion.a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.42 + i * 0.06 }}
                  className="bg-zinc-900 border border-white/8 rounded-xl p-3.5 text-center"
                >
                  <stat.icon
                    size={18}
                    className="text-orange-500 mx-auto mb-1.5"
                  />
                  <div className="text-white font-bold text-base leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-zinc-500 text-xs mt-0.5">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: bike visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full">
              {/* Glow under bike */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-16 bg-orange-500/20 blur-3xl rounded-full" />
              {/* Bike card */}
              <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-zinc-900 via-zinc-950 to-black rounded-3xl border border-white/8 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/8 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 px-3 py-1 bg-orange-500/20 border border-orange-500/30 rounded-full text-orange-400 text-xs font-semibold">
                  🔥 HOT 2026
                </div>
                <div className="text-center relative z-10">
                  <div className="text-9xl mb-5" role="img" aria-label="Dat Bike ERA">
                    🏍️
                  </div>
                  <div className="text-white font-bold text-2xl tracking-wide">
                    DAT BIKE ERA
                  </div>
                  <div className="text-zinc-500 text-sm mt-2">
                    Hình ảnh thực tế · Coming soon
                  </div>
                  <div className="flex items-center justify-center gap-4 mt-5">
                    <div className="text-center">
                      <div className="text-orange-500 font-extrabold text-xl">200km</div>
                      <div className="text-zinc-600 text-xs">Phạm vi</div>
                    </div>
                    <div className="w-px h-8 bg-zinc-800" />
                    <div className="text-center">
                      <div className="text-orange-500 font-extrabold text-xl">50L</div>
                      <div className="text-zinc-600 text-xs">Cốp xe</div>
                    </div>
                    <div className="w-px h-8 bg-zinc-800" />
                    <div className="text-center">
                      <div className="text-orange-500 font-extrabold text-xl">150cc</div>
                      <div className="text-zinc-600 text-xs">Tương đương</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-700"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
