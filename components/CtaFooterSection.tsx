import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { QuickQuoteForm } from "@/components/QuickQuoteForm";
import { COMPANY_INFO } from "@/lib/constants";

export function CtaFooterSection() {
  return (
    <div id="lien-he">
      {/* Banner Chốt Đơn nền Cam */}
      <section className="bg-primary py-14 text-primary-foreground sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-widest text-primary-foreground/85 uppercase">
              Sẵn sàng triển khai dự án
            </p>
            <h2 className="mt-2 text-2xl/tight font-black tracking-tight sm:text-3xl lg:text-4xl">
              Cần khảo sát và báo giá tận xưởng?
            </h2>
            <p className="mt-3 max-w-xl text-base/relaxed text-primary-foreground/90">
              Liên hệ Ban Giám Đốc để nhận phương án kết cấu, vật liệu và báo
              giá trực tiếp từ xưởng.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={COMPANY_INFO.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cta px-6 py-3.5 text-sm font-bold text-cta-foreground shadow-md transition-colors hover:bg-cta-hover"
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>Gọi / Zalo {COMPANY_INFO.hotlineDisplay}</span>
                <MessageCircle className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuickQuoteForm />
          </div>
        </div>
      </section>

      {/* Footer Than chì */}
      <footer className="bg-charcoal py-10 text-white/90">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center md:pr-52 lg:px-8 lg:pr-56">
          <div>
            <p className="text-base font-bold text-white">
              {COMPANY_INFO.name}
            </p>
            <p className="mt-1 text-xs text-white/65">
              {COMPANY_INFO.brandEn} • MST: {COMPANY_INFO.taxCode}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm text-white/80">
            <p className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{COMPANY_INFO.address}</span>
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={COMPANY_INFO.hotlineHref}
                className="flex items-center gap-2 hover:text-primary"
              >
                <Phone className="size-4 text-primary" aria-hidden="true" />
                <span>{COMPANY_INFO.hotlineDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 hover:text-primary"
              >
                <Mail className="size-4 text-primary" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
