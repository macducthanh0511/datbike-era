"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#pain", label: "Vấn đề" },
  { href: "#solutions", label: "Tính năng" },
  { href: "#comparison", label: "So sánh" },
  { href: "#savings", label: "Tiết kiệm" },
  { href: "#pricing", label: "Giá xe" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-black/85 backdrop-blur-md border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.a
              href="#hero"
              whileTap={{ scale: 0.95 }}
              className="font-extrabold text-xl tracking-tight"
            >
              <span className="text-orange-500">DAT</span>
              <span className="text-white"> BIKE</span>
              <span className="text-zinc-400"> ERA</span>
            </motion.a>

            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  whileTap={{ scale: 0.95 }}
                  className="text-zinc-400 hover:text-white text-sm font-medium transition-colors duration-200"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="hidden lg:flex">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="bg-orange-500 text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-orange-600 transition-colors"
              >
                Đăng ký lái thử
              </motion.a>
            </div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-white p-2 -mr-2"
              aria-label="Mở menu"
            >
              <Menu size={24} />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/70 z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 w-[85%] max-w-sm bg-zinc-950 border-l border-white/10 z-50 flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <span className="font-extrabold text-lg">
                  <span className="text-orange-500">DAT</span>
                  <span className="text-white"> BIKE ERA</span>
                </span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMobileOpen(false)}
                  className="text-zinc-400 hover:text-white p-2 -mr-2"
                  aria-label="Đóng menu"
                >
                  <X size={22} />
                </motion.button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setMobileOpen(false)}
                    className="text-zinc-300 hover:text-white py-3.5 px-4 text-base font-medium rounded-xl hover:bg-white/5 transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              <div className="p-5 border-t border-white/10">
                <motion.a
                  href="#contact"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setMobileOpen(false)}
                  className="block bg-orange-500 text-white text-center py-4 rounded-xl font-bold text-base hover:bg-orange-600 transition-colors"
                >
                  🚀 Đăng ký lái thử miễn phí
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
