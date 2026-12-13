import { Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { COMPANY_INFO } from "@/lib/constants";

const NAV_LINKS = [
  { href: "#nang-luc", label: "Năng lực" },
  { href: "#cong-trinh", label: "Công trình" },
  { href: "#quy-trinh", label: "Quy trình" },
  { href: "#lien-he", label: "Báo giá" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-center gap-4 px-4 sm:px-6 md:h-18 md:justify-between lg:px-8">
        <a
          href="#"
          className="flex shrink-0 items-center focus:outline-none"
          aria-label={COMPANY_INFO.shortName}
        >
          <BrandLogo className="h-12 w-auto sm:h-14 md:h-11" priority />
        </a>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={COMPANY_INFO.hotlineHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-cta px-3 py-2 text-xs font-bold whitespace-nowrap text-cta-foreground shadow-sm transition-colors hover:bg-cta-hover sm:gap-2 sm:px-4 sm:text-sm"
          >
            <Phone className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
            <span>{COMPANY_INFO.hotlineDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
