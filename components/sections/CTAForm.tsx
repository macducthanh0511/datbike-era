"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Loader2 } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";

const schema = z.object({
  name: z.string().min(2, "Vui lòng nhập họ tên (ít nhất 2 ký tự)"),
  phone: z
    .string()
    .min(10, "Số điện thoại không hợp lệ")
    .max(11, "Số điện thoại không hợp lệ")
    .regex(/^[0-9]+$/, "Số điện thoại chỉ gồm chữ số"),
  area: z.string().min(1, "Vui lòng chọn khu vực"),
});

type FormData = z.infer<typeof schema>;

const areas = [
  "TP. Hồ Chí Minh",
  "Hà Nội",
  "Đà Nẵng",
  "Cần Thơ",
  "Tỉnh thành khác",
];

export function CTAForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-zinc-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-orange-950/15 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-orange-500/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <SectionLabel>Bắt đầu ngay</SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Sẵn sàng thay đổi{" "}
            <span className="text-orange-500">cách di chuyển</span>?
          </h2>
          <p className="text-zinc-500 text-base">
            Đăng ký lái thử miễn phí — không mất tiền, không áp lực mua hàng
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="bg-zinc-900 border border-white/8 rounded-3xl p-7 md:p-10"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                  className="w-20 h-20 bg-green-500/15 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-5"
                >
                  <CheckCircle size={40} className="text-green-400" />
                </motion.div>
                <h3 className="text-white font-bold text-2xl mb-2">
                  Đăng ký thành công! 🎉
                </h3>
                <p className="text-zinc-400 text-base leading-relaxed">
                  Cảm ơn bạn! Đội ngũ Dat Bike sẽ liên hệ trong vòng{" "}
                  <span className="text-orange-400 font-semibold">2 giờ</span>{" "}
                  để sắp xếp lịch lái thử.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-5"
              >
                {/* Name */}
                <div>
                  <label className="block text-zinc-300 text-sm font-medium mb-2">
                    Họ và tên <span className="text-orange-500">*</span>
                  </label>
                  <motion.input
                    {...register("name")}
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.15 }}
                    type="text"
                    placeholder="Nguyễn Văn A"
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 h-12 text-white placeholder-zinc-600 text-base outline-none focus:border-orange-500/60 transition-colors"
                    style={{ fontSize: "16px" }}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1.5">{errors.name.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-zinc-300 text-sm font-medium mb-2">
                    Số điện thoại <span className="text-orange-500">*</span>
                  </label>
                  <motion.input
                    {...register("phone")}
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.15 }}
                    type="tel"
                    placeholder="0901 234 567"
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 h-12 text-white placeholder-zinc-600 text-base outline-none focus:border-orange-500/60 transition-colors"
                    style={{ fontSize: "16px" }}
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-xs mt-1.5">{errors.phone.message}</p>
                  )}
                </div>

                {/* Area */}
                <div>
                  <label className="block text-zinc-300 text-sm font-medium mb-2">
                    Khu vực <span className="text-orange-500">*</span>
                  </label>
                  <motion.select
                    {...register("area")}
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.15 }}
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 h-12 text-white text-base outline-none focus:border-orange-500/60 transition-colors appearance-none cursor-pointer"
                    style={{ fontSize: "16px" }}
                    defaultValue=""
                  >
                    <option value="" disabled className="text-zinc-600">
                      Chọn khu vực của bạn
                    </option>
                    {areas.map((a) => (
                      <option key={a} value={a} className="bg-zinc-800">
                        {a}
                      </option>
                    ))}
                  </motion.select>
                  {errors.area && (
                    <p className="text-red-400 text-xs mt-1.5">{errors.area.message}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold text-base hover:bg-orange-600 transition-colors disabled:opacity-70 flex items-center justify-center gap-2 mt-1 shadow-lg shadow-orange-500/25"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Đang gửi...
                    </>
                  ) : (
                    "🚀 Đăng ký lái thử miễn phí"
                  )}
                </motion.button>

                <p className="text-zinc-600 text-xs text-center">
                  Chúng tôi sẽ liên hệ trong vòng 2 giờ · Hoàn toàn miễn phí · Không áp lực
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
