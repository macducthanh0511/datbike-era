import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: "Dat Bike ERA – Xe Máy Điện Đi 200km 1 Lần Sạc",
  description:
    "Dat Bike ERA – xe máy điện mạnh mẽ, đi 200km mỗi lần sạc. Tiết kiệm hàng chục triệu so với xe xăng. Cốp 50L, sạc tại nhà. Đăng ký lái thử miễn phí.",
  keywords: "dat bike era, xe máy điện, electric motorcycle vietnam, dat bike 2024",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="h-full">
      <body className={`${inter.className} h-full antialiased bg-[#0A0A0A] text-white`}>
        {children}
      </body>
    </html>
  );
}
