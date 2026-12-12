<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Dự án Website Khang Việt (`khang-viet`)

## 1. Tổng quan dự án

- **Đơn vị:** Công ty TNHH Thiết Kế Quảng Cáo Trang Trí Nội Thất Khang Việt (`KHANGVIETDESIGN CO., LTD`)
- **Mục tiêu:** Website giới thiệu doanh nghiệp (Landing Page + Blog/Tin tức) hướng tới đối tác B2B — rực rỡ về thị giác, ấn tượng về quy mô, nhanh gọn để ra quyết định liên hệ ngay (Zalo / Hotline).
- **Ngôn ngữ hiển thị:** Chỉ Tiếng Việt (tối ưu SEO tiếng Việt).
- **Kịch bản nội dung & UI/UX chi tiết:** Xem tại `docs/kich-ban-web.md` trước khi thiết kế hoặc viết nội dung cho bất kỳ khối/trang nào.

## 2. Tech Stack & Công cụ

- **Framework:** Next.js (App Router) + TypeScript (strict)
- **Styling & UI:** Tailwind CSS + `shadcn/ui` + `lucide-react`
- **Package Manager:** `pnpm`
- **Dữ liệu / Nội dung:** Tạm dùng mock data / JSON (chưa chốt CMS)
- **Deploy:** Vercel

## 3. Định hướng Giao diện & Thương hiệu

- **Tông màu chủ đạo (theo Figma):**
  - Nền chính (`--background`): `#070b14` (Midnight Navy-Black)
  - Nền khối xen kẽ / Card (`--surface`): `#0c1424` (Dark Slate Navy)
  - Màu nhấn thương hiệu (`--primary`): `#f5a524` → `#ffc861` (Vàng hổ phách / Amber Gold)
  - Các biến màu được khai báo tập trung tại `app/globals.css` (`:root` + `@theme inline`).
- **Font chữ:** `Be Vietnam Pro` (tối ưu hiển thị tiếng Việt).
- **Cấu trúc Landing Page:** Gói gọn trong **5 khối thông tin** (Hero, Đối tác tiêu biểu, Năng lực & Xưởng, Công trình thực tế, Cam kết & Liên hệ), nhịp đọc nhanh.
- **Tỷ lệ ảnh chuẩn:** Hero (`16:9` / `21:9`), Lưới công trình (`4:3` / `3:2`), Mặt dựng cao tầng (`3:4` / `4:5`), Thẻ năng lực xưởng (`1:1`).

## 4. Quy tắc Kỹ thuật & Chất lượng

- **SEO & Core Web Vitals:**
  - Ưu tiên **Server Components**; chỉ dùng `'use client'` khi thực sự cần tương tác (bộ lọc dự án, menu mobile, v.v.).
  - Dùng `next/image` với `sizes`, `preload` cho ảnh Hero (LCP — thay cho `priority` đã deprecated ở Next.js 16), và giữ đúng tỷ lệ khung hình để tránh CLS.
  - Cấu hình đầy đủ `metadata`, OpenGraph, `sitemap.ts`, `robots.ts` và Semantic HTML (`h1` duy nhất cho tiêu đề chính).
- **Code Conventions:**
  - Tách dữ liệu mock/JSON ra thư mục `data/` hoặc `lib/data/` để dễ thay thế bằng CMS sau này.
  - Không hardcode thông tin liên hệ rải rác; gom vào một file cấu hình chung (ví dụ `lib/constants.ts`).

## 5. Bảng Quy tắc & Công cụ Cưỡng chế (Trust Pyramid)

Mọi thay đổi trước khi báo hoàn thành phải vượt qua `pnpm check` (`tsc --noEmit` + `eslint`).

| Quy tắc / Chuẩn chất lượng                                    | Công cụ cưỡng chế                                          |
| :------------------------------------------------------------ | :--------------------------------------------------------- |
| TypeScript strict, kiểm tra `undefined` khi index mảng/object | `tsconfig.json` (`strict`, `noUncheckedIndexedAccess`)     |
| Cấm `any`, API deprecated, `console.log`, ép `import type`    | `eslint.config.mjs` (`@typescript-eslint/*`, `no-console`) |
| Class Tailwind hợp lệ, không dùng class deprecated/sai tên    | `eslint.config.mjs` (`better-tailwindcss/*`)               |
| Bắt buộc dùng `next/image` thay cho thẻ `<img>`               | `eslint.config.mjs` (`@next/next/no-img-element`)          |
| Tránh lạm dụng `useEffect` trong product code                 | `eslint.config.mjs` (`no-restricted-syntax`)               |
| Hiển thị thực tế, LCP/CLS và responsive                       | Kiểm chứng trực tiếp trên trình duyệt / Chrome DevTools    |
