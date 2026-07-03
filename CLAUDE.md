# Dat Bike ERA — Landing Page Project Guide

## Project Overview

A high-converting, Vietnamese-language landing page for **Dat Bike ERA** — an electric motorbike designed for everyday Vietnamese riders. The page goal is to drive test-drive sign-ups, generate leads, and showcase the ERA's advantages over petrol bikes.

**Language**: Vietnamese (primary), all UI copy in Vietnamese  
**Target audience**: Vietnamese urban commuters — students, office workers, delivery riders, families  
**Goal**: Test-drive registrations, quote requests, educate on EV savings

---

## Product Information

**Sản phẩm**: Dat Bike ERA (xe máy điện)  
**Thương hiệu**: Dat Bike — thương hiệu xe điện Việt Nam  
**Điểm bán chính**:
- Phạm vi 200km/lần sạc
- Cốp 50L (2 mũ bảo hiểm + đồ đi làm)
- Sạc tại nhà, không cần cây xăng
- Chi phí điện tiết kiệm hơn 80% so với xe xăng
- Ít bảo dưỡng, không thay nhớt
- Mạnh tương đương xe xăng 150cc

**Phân khúc**:
- ERA Lite — phổ thông
- ERA Pro — cao cấp

**CTA chính**: "Đăng ký lái thử miễn phí"  
**CTA phụ**: "Nhận báo giá"

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + CSS custom properties
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **Language**: TypeScript
- **Package manager**: npm

---

## Design System

### Theme

Tối giản, hiện đại, chuyên nghiệp — dark premium automotive với orange accent. Lấy cảm hứng từ phong cách tối giản của xe điện cao cấp (Tesla, NIU). Không flashy, không rườm rà.

> **Reference image**: `71ffd6d8c290ac1976656d5b86618c02.jpg` — clean product layout, bold typography, structured info blocks, color selector, spec highlights.

### Color Palette

```
--color-bg-primary:    #0A0A0A   /* near-black — page background */
--color-bg-surface:    #141414   /* card/section backgrounds */
--color-bg-elevated:   #1C1C1C   /* elevated cards, nav */
--color-accent:        #F97316   /* Dat Bike orange — CTAs, highlights */
--color-accent-hover:  #EA6D0A   /* button hover */
--color-accent-glow:   rgba(249,115,22,0.20)  /* glow effects */
--color-accent-light:  #FFF7ED   /* light tint for badges */
--color-text-primary:  #FFFFFF
--color-text-secondary:#A1A1AA   /* muted subtitles */
--color-text-muted:    #52525B   /* placeholders, captions */
--color-border:        rgba(255,255,255,0.08)
--color-border-accent: rgba(249,115,22,0.35)
--color-success:       #22C55E
```

### Typography

- **Font**: Inter (primary) — `font-family: 'Inter', sans-serif`
- **Display**: 700–800 weight, large, tight tracking
- **Body**: 400 weight, 16px, line-height 1.65
- **Labels**: 500 weight, uppercase, letter-spacing 0.08em

```
Display:    64–80px / 800 / line-height 1.05
Heading 1:  48–56px / 700 / line-height 1.1
Heading 2:  32–40px / 700 / line-height 1.2
Heading 3:  22–28px / 600
Body:       16px / 400
Small:      14px / 400
Caption:    11–12px / 500 / uppercase / tracking-widest
```

### Spacing

Tailwind default scale. Section padding: `py-20 md:py-28`. Gap: `gap-6` to `gap-12`.

### Buttons

```
Primary (orange):   bg-accent text-white px-8 py-4 rounded-lg font-bold tracking-wide hover:bg-accent-hover
Outline (white):    border border-white/30 text-white px-8 py-4 rounded-lg hover:bg-white/5
Ghost:              text-accent underline-offset-4 hover:underline font-medium
```

### Cards

```
Default:  bg-surface border border-border rounded-2xl p-6
Elevated: bg-elevated border border-border rounded-2xl p-6
Hover:    hover:border-accent/30 transition-colors duration-200
```

---

## Section Structure (14 sections, theo thứ tự)

### 1. Hero Banner
- Full-viewport, xe ERA nghiêng góc 3/4, màn hình tối
- **Headline lớn**: "Dat Bike ERA – Đi 200km 1 lần sạc. Tiết kiệm hàng chục triệu mỗi năm."
- **Sub**: "Trả góp từ xxx.xxxđ/tháng · Cốp siêu rộng · Sạc nhanh"
- **CTAs**: Nút cam lớn "🚀 ĐĂNG KÝ LÁI THỬ NGAY" + nút outline "Xem thông số"
- **4 badge icons** ngang phía dưới: 200km phạm vi | Cốp 50L | Sạc tại nhà | Trả góp từ X
- Scroll indicator arrow
- Dot nav (right side, desktop only)

### 2. Pain Point Section — "Bạn có đang…"
- Tiêu đề: "Bạn có đang mắc phải những vấn đề này?"
- 5 checklist items với animated checkmark:
  - ☑ Đổ xăng gần như mỗi tuần?
  - ☑ Tốn hàng triệu đồng/năm cho nhớt, bảo dưỡng?
  - ☑ Muốn xe mạnh nhưng vẫn tiết kiệm?
  - ☑ Muốn xe đẹp nhưng cốp phải đủ lớn?
  - ☑ Muốn xe điện nhưng lo đi không đủ xa?
- Dark bg, text trắng, checkmark màu cam

### 3. Solution Blocks — "ERA giải quyết như thế nào?"
- Tiêu đề: "Dat Bike ERA giải quyết tất cả"
- 6 cards lớn, 2×3 grid (desktop), 1 col (mobile)
- Mỗi card: icon lớn + tiêu đề + mô tả ngắn
  - 🔋 Đi xa 200km | ⚡ Tiết kiệm 80% | 🎒 Cốp 50L | 💪 Mạnh 150cc | 🔌 Sạc tại nhà | 🔧 Ít bảo dưỡng

### 4. Video Trải Nghiệm
- Video lớn + 5 thumbnail categories: Review | Leo dốc | Tăng tốc | Đi mưa | Đường dài
- Click thumbnail → swap main video

### 5. So Sánh Xe Xăng vs ERA
- Bảng 2 cột với icon tick/cross

### 6. Máy Tính Tiết Kiệm (Interactive)
- Slider số km/ngày → hiện số tiền tiết kiệm/tháng và /năm (real-time animate)
- Công thức: xăng ≈ km × 60 VND/km; điện ≈ km × 7 VND/km

### 7. Phù Hợp Với Ai
- 6 icon cards: Sinh viên | Nhân viên VP | Gia đình | Người đi làm | Chạy ship | Chủ cửa hàng

### 8. Hình Ảnh Thực Tế
- Grid/masonry ảnh lifestyle + lightbox khi click

### 9. Đánh Giá Khách Hàng
- 3 text testimonials + 2 video thumbnails + swipe mobile

### 10. Giá Bán & Phiên Bản
- ERA Lite vs ERA Pro (2 card, Pro có badge Recommended)

### 11. Trả Góp
- Flow 4 bước + mini calculator

### 12. Ưu Đãi Hiện Hành
- 5 benefit cards + countdown timer

### 13. FAQ
- Accordion AnimatePresence, 8 câu hỏi

### 14. CTA Cuối Trang + Form
- Form 3 fields (Tên, SĐT, Khu vực) + success state

---

## Animations & Interactions

### Scroll Animations
- `whileInView={{ opacity: 1, y: 0 }}` `initial={{ opacity: 0, y: 30 }}` `once: true`
- Stagger 0.1s per item in lists

### Click Animations — BẮT BUỘC

```
Buttons:   whileTap={{ scale: 0.95 }}  whileHover={{ scale: 1.02 }}
           transition={{ type: "spring", stiffness: 400, damping: 17 }}
Cards:     whileTap={{ scale: 0.97 }}  whileHover={{ y: -4 }}
FAQ rows:  AnimatePresence + height collapse
Floating:  animate={{ y: [0, -5, 0] }} repeat Infinity 2s
```

**Rule**: `motion.button`, `motion.div`, `motion.a` — KHÔNG dùng `<button>` plain.

---

## Mobile Optimization — BẮT BUỘC

Mobile-first. Test: 375px, 390px, 360px.

- Nav: hamburger drawer phải 85% width
- Floating CTA button cam cố định bottom-center mobile
- Hero: 36–40px headline, 2 nút stacked full-width
- Grid sections: 1 col stacked
- Comparison: `overflow-x: auto` sticky cột đầu
- Form inputs: height 48px, font-size 16px (tránh iOS zoom)
- Touch targets: min 44×44px, gap ≥ 8px

---

## Performance

- Lighthouse ≥ 90
- Next.js `<Image>` cho tất cả ảnh
- Lazy load video (click to load)
- `prefers-reduced-motion`: skip animations

---

## File Structure

```
f:\datbike-era\
├── CLAUDE.md
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── api/register/route.ts
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── PainPoints.tsx
│   │   ├── SolutionBlocks.tsx
│   │   ├── VideoSection.tsx
│   │   ├── Comparison.tsx
│   │   ├── SavingsCalculator.tsx
│   │   ├── WhoIsItFor.tsx
│   │   ├── Gallery.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Pricing.tsx
│   │   ├── Installment.tsx
│   │   ├── Promotions.tsx
│   │   ├── FAQ.tsx
│   │   └── CTAForm.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── SectionLabel.tsx
│       ├── AnimatedCounter.tsx
│       └── FloatingCTA.tsx
├── data/
│   ├── faq.ts
│   ├── testimonials.ts
│   └── pricing.ts
├── public/images/
│   ├── bikes/
│   └── gallery/
└── types/index.ts
```

---

## Development Workflow

```bash
npm run dev          # localhost:3000
npm run build
npm run lint
npm run type-check
```

### Screenshot Workflow — BẮT BUỘC sau mỗi section lớn
1. `npm run dev`
2. Screenshot desktop (1440px) + mobile (375px)
3. So sánh với `71ffd6d8c290ac1976656d5b86618c02.jpg`
4. Fix discrepancies trước khi qua section tiếp theo

**Build order**: Hero → Navbar → PainPoints → SolutionBlocks → (screenshot) → Video → Comparison → SavingsCalc → (screenshot) → WhoIsItFor → Gallery → Testimonials → (screenshot) → Pricing → Installment → Promotions → FAQ → CTAForm → Footer → (final screenshot)

---

## Do Not

- Không dùng white theme / light background
- Không dùng `<button>` plain — luôn `motion.button`
- Không skip mobile test mỗi section
- Không hard-code màu ngoài CSS variables
- Không thêm backend phức tạp — chỉ API route form
- Không skip click animation trên bất kỳ element tương tác nào
- Không thêm tính năng ngoài 14 sections đã định
