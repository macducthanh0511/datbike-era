import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="font-extrabold text-2xl mb-4">
              <span className="text-orange-500">DAT</span>
              <span className="text-white"> BIKE ERA</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Xe máy điện Việt Nam. Đi xa hơn, tiết kiệm hơn, sống xanh hơn.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 bg-zinc-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors text-white text-xs font-bold"
              >
                f
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="w-9 h-9 bg-zinc-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors text-white text-xs font-bold"
              >
                ▶
              </a>
              <a
                href="#"
                aria-label="Zalo"
                className="w-9 h-9 bg-zinc-800 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors text-white text-xs font-bold"
              >
                Z
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Sản phẩm
            </h3>
            <ul className="space-y-3 text-zinc-500 text-sm">
              {["ERA Lite", "ERA Pro", "Phụ kiện", "Trạm sạc", "Ứng dụng"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-orange-500 transition-colors">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              Liên hệ
            </h3>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <a
                    href="tel:0901234567"
                    className="text-white hover:text-orange-500 transition-colors font-medium"
                  >
                    0901 234 567
                  </a>
                  <p className="text-xs mt-0.5">Thứ 2 – Chủ nhật, 8:00–18:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <a href="mailto:hello@datbike.vn" className="hover:text-orange-500 transition-colors">
                  hello@datbike.vn
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <span>TP. Hồ Chí Minh & Hà Nội</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-600 text-xs">
          <p>© 2026 Dat Bike. Tất cả quyền được bảo lưu.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors">
              Chính sách bảo mật
            </a>
            <a href="#" className="hover:text-zinc-400 transition-colors">
              Điều khoản sử dụng
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
