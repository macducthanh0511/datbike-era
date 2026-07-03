"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

export function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3 items-end">
      <motion.a
        href="tel:0901234567"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ y: [0, -5, 0] }}
        transition={{
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30"
        aria-label="Gọi điện"
      >
        <Phone size={20} className="text-white" />
      </motion.a>

      <motion.a
        href="https://zalo.me/0901234567"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30"
        aria-label="Chat Zalo"
      >
        <MessageCircle size={20} className="text-white" />
      </motion.a>
    </div>
  );
}
