import { MessageCircle, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";

export function FloatingActionBar() {
  return (
    <aside
      aria-label="Liên hệ nhanh"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface/95 p-3 backdrop-blur-md md:inset-x-auto md:right-6 md:bottom-6 md:border-none md:bg-transparent md:p-0 md:backdrop-blur-none"
    >
      <div className="mx-auto flex max-w-md items-center gap-2 md:flex-col md:items-end">
        <a
          href={COMPANY_INFO.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-primary bg-background px-3 py-2.5 text-xs font-semibold whitespace-nowrap text-foreground shadow-lg transition-transform hover:scale-105 sm:gap-2 sm:px-4 sm:text-sm md:flex-none"
        >
          <MessageCircle className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>Chat Zalo</span>
        </a>
        <a
          href={COMPANY_INFO.hotlineHref}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-cta px-3.5 py-2.5 text-xs font-bold whitespace-nowrap text-cta-foreground shadow-lg transition-colors hover:bg-cta-hover sm:gap-2 sm:px-5 sm:text-sm md:flex-none"
        >
          <Phone className="size-4 shrink-0" aria-hidden="true" />
          <span>Gọi {COMPANY_INFO.hotlineDisplay}</span>
        </a>
      </div>
    </aside>
  );
}
