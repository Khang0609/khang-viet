import Image from "next/image";
import { ArrowDownRight, MessageCircle, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";

const HEXAGON_CLIP =
  "[clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-12 sm:py-16 lg:py-20">
      {/* Mảng khối Cam nhận diện tạo điểm nhấn góc phải */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-primary/15 blur-3xl lg:size-128"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-1/3 bg-linear-to-l from-primary/10 to-transparent lg:block"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Cột trái: Headline + 2 CTA */}
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-3.5 py-1.5 text-xs font-bold tracking-wider text-primary uppercase shadow-xs">
            <span className="size-2 rounded-full bg-primary" />
            <span>Từ năm 2009 • Xưởng gốc Bình Tân</span>
          </div> */}

          <h1 className="text-3xl/tight font-black tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Thiết kế &amp; Thi công{" "}
            <span className="text-primary">Bảng hiệu – Nội thất</span> trọn gói
            cho Chuỗi &amp; Doanh nghiệp
          </h1>

          <p className="max-w-xl text-base/relaxed text-secondary-text sm:text-lg">
            Sản xuất trực tiếp tại xưởng với 4 tổ thợ chuyên biệt và đội ngũ kỹ
            sư kết cấu. Cam kết chuẩn kỹ thuật trung tâm thương mại, đúng tiến
            độ và giá gốc tận xưởng.
          </p>

          <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center">
            <a
              href={COMPANY_INFO.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-cta px-6 py-3.5 text-base font-bold text-cta-foreground shadow-md transition-all hover:bg-cta-hover hover:shadow-lg"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span>Gọi / Zalo {COMPANY_INFO.hotlineDisplay}</span>
              <MessageCircle className="size-4 opacity-90" aria-hidden="true" />
            </a>

            <a
              href="#cong-trinh"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-foreground/20 bg-background px-6 py-3.5 text-base font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <span>Xem công trình</span>
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Cột phải: Khung lục giác lớn trưng bày ảnh bảng hiệu LED ban đêm */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-sm sm:max-w-md">
            {/* Lục giác nền Cam lệch tạo chiều sâu */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 translate-3 bg-primary ${HEXAGON_CLIP}`}
            />

            {/* Khung lục giác chứa ảnh thực tế */}
            <div
              className={`relative aspect-square w-full overflow-hidden bg-charcoal shadow-2xl ${HEXAGON_CLIP}`}
            >
              <Image
                src="/images/projects/hop-den-california.jpg"
                alt="Bảng hiệu hộp đèn LED ban đêm do Khang Việt Design thi công"
                fill
                preload
                sizes="(max-width: 768px) 90vw, 448px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-charcoal/50 via-transparent to-transparent"
              />
            </div>

            {/* Badge nổi góc dưới */}
            <div className="absolute -bottom-3 left-4 rounded-xl border border-border bg-background px-4 py-2.5 shadow-lg sm:left-6">
              <p className="text-xs font-semibold text-muted">
                Công trình tiêu biểu
              </p>
              <p className="text-sm font-bold text-foreground">
                Bảng hiệu LED &amp; Mặt dựng Alu
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
