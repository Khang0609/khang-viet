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
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex shrink-0 items-center focus:outline-none"
          aria-label={COMPANY_INFO.shortName}
        >
          <BrandLogo className="h-10 w-auto sm:h-11" priority />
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

        <div className="flex items-center gap-3">
          <a
            href={COMPANY_INFO.hotlineHref}
            className="inline-flex items-center gap-2 rounded-full bg-cta px-4 py-2 text-sm font-bold text-cta-foreground shadow-sm transition-colors hover:bg-cta-hover"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span>{COMPANY_INFO.hotlineDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
