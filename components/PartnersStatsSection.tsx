import Image from "next/image";
import { KEY_STATS, PARTNER_LOGOS } from "@/data/landing";

const DEMO_BRAND_IMAGES = [
  { src: "/images/brands/logo-ngan-hang-vietinbank.jpg", alt: "VietinBank" },
  { src: "/images/brands/client_1.jpg", alt: "Đối tác Khang Việt 1" },
  { src: "/images/brands/client_2.jpg", alt: "Đối tác Khang Việt 2" },
  { src: "/images/brands/client_3.jpg", alt: "Đối tác Khang Việt 3" },
  { src: "/images/brands/client_4.jpg", alt: "Đối tác Khang Việt 4" },
  { src: "/images/brands/client_5.jpg", alt: "Đối tác Khang Việt 5" },
  { src: "/images/brands/client_6.jpg", alt: "Đối tác Khang Việt 6" },
  { src: "/images/brands/TBSL_footer.jpg", alt: "TBS Land" },
] as const;

export function PartnersStatsSection() {
  return (
    <section aria-label="Đối tác tiêu biểu và thành tựu">
      {/* Tầng 1: Dải trắng logo đối tác */}
      <div className="border-y border-border bg-background py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold tracking-widest text-muted uppercase">
            Đồng hành cùng các thương hiệu &amp; chuỗi bán lẻ hàng đầu
          </p>

          {/* Tên các đối tác lớn */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {PARTNER_LOGOS.map((brand) => (
              <span
                key={brand}
                className="text-sm font-extrabold tracking-tight text-foreground/80 transition-colors hover:text-primary sm:text-base"
              >
                {brand}
              </span>
            ))}
          </div>

          {/* Lưới logo ảnh thực tế từ hồ sơ */}
          <div className="mt-7 grid grid-cols-4 items-center gap-4 sm:grid-cols-8">
            {DEMO_BRAND_IMAGES.map((logo) => (
              <div
                key={logo.src}
                className="flex h-14 items-center justify-center rounded-lg border border-border-faint bg-surface p-2 transition-transform hover:scale-105"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={48}
                  className="max-h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tầng 2: Thanh ngang Cam rực rỡ toàn màn hình với 4 chỉ số */}
      <div className="bg-primary py-10 text-primary-foreground sm:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {KEY_STATS.map((stat) => {
            const spaceIndex = stat.value.indexOf(" ");
            const lead =
              spaceIndex > 0 ? stat.value.slice(0, spaceIndex) : stat.value;
            const tail =
              spaceIndex > 0 ? stat.value.slice(spaceIndex + 1) : null;

            return (
              <div
                key={stat.value}
                className="flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                <span className="text-3xl font-black tracking-tight sm:text-4xl">
                  {lead}
                  {tail ? (
                    <span className="block sm:inline"> {tail}</span>
                  ) : null}
                </span>
                <span className="mt-1 text-base font-bold">{stat.label}</span>
                <span className="mt-0.5 text-xs text-primary-foreground/85">
                  {stat.sublabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
