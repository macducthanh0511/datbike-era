"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { faqItems } from "@/data/faq";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-20 md:py-28 bg-[#0A0A0A] relative overflow-hidden"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <SectionLabel>Câu hỏi thường gặp</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Giải đáp mọi{" "}
            <span className="text-orange-500">thắc mắc</span>
          </h2>
          <p className="text-zinc-500 text-lg mt-4">
            Còn câu hỏi khác? Nhắn tin Zalo để được tư vấn ngay
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`bg-zinc-900 border rounded-2xl overflow-hidden transition-colors duration-200 ${
                open === i ? "border-orange-500/40" : "border-white/8"
              }`}
            >
              <motion.button
                whileTap={{ scale: 0.99 }}
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={open === i}
              >
                <span
                  className={`font-medium text-sm leading-snug ${
                    open === i ? "text-orange-400" : "text-zinc-200"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  className={`shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                    open === i
                      ? "border-orange-500/50 bg-orange-500/10 text-orange-500"
                      : "border-white/15 text-zinc-500"
                  }`}
                >
                  {open === i ? <Minus size={14} /> : <Plus size={14} />}
                </span>
              </motion.button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-zinc-400 text-sm leading-relaxed border-t border-white/6 pt-3">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
