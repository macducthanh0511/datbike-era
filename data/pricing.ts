import type { PricingTier } from "@/types";

export const pricingTiers: PricingTier[] = [
  {
    id: "lite",
    name: "ERA Lite",
    price: "39.900.000",
    priceNote: "Hoặc từ 1.200.000đ/tháng",
    highlighted: false,
    features: [
      "Phạm vi 150km/lần sạc",
      "Cốp 50L siêu rộng",
      "Màn hình LCD",
      "Sạc chuẩn (6–8 giờ)",
      "Bảo hành 2 năm toàn xe",
      "Kết nối Bluetooth",
      "Chống nước IP67",
    ],
    notIncluded: ["Màn hình TFT màu", "Sạc nhanh", "GPS định vị", "Chế độ Sport"],
  },
  {
    id: "pro",
    name: "ERA Pro",
    price: "49.900.000",
    priceNote: "Hoặc từ 1.500.000đ/tháng",
    highlighted: true,
    features: [
      "Phạm vi 200km/lần sạc",
      "Cốp 50L siêu rộng",
      "Màn hình TFT màu Full HD",
      "Sạc nhanh (3–4 giờ)",
      "Bảo hành 3 năm toàn xe",
      "Kết nối Bluetooth & App",
      "GPS định vị xe",
      "Chế độ Sport / Eco",
      "Chống nước IP67",
    ],
  },
];
