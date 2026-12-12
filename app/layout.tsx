import type { Metadata } from "next";
import { Be_Vietnam_Pro, Geist_Mono } from "next/font/google";
import { FloatingActionBar } from "@/components/FloatingActionBar";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Khang Việt Design — Thiết Kế, Thi Công Bảng Hiệu & Nội Thất",
  description:
    "Nhà thầu trực tiếp sản xuất và thi công bảng hiệu quảng cáo, mặt dựng LED, quầy kệ và nội thất thương mại cho ngân hàng, TTTM và chuỗi bán lẻ từ năm 2009.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <FloatingActionBar />
      </body>
    </html>
  );
}
