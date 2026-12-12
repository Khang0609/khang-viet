import { Building2, Check, Lightbulb, Palette, Store } from "lucide-react";
import { SERVICE_PILLARS, type ServicePillar } from "@/data/landing";

const ICON_MAP: Record<
  ServicePillar["iconName"],
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  Lightbulb,
  Building2,
  Store,
  Palette,
};

export function ServicesSection() {
  return (
    <section id="nang-luc" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Năng lực thi công trọn gói
          </p>
          <h2 className="mt-2 text-2xl/tight font-black tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            4 Mũi Nhọn Chuyên Môn Tại Xưởng
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <article
                key={pillar.id}
                className="flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-md"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-6" aria-hidden />
                </div>

                <h3 className="mt-5 text-lg/snug font-bold text-foreground">
                  {pillar.title}
                </h3>

                <ul className="mt-4 flex flex-col gap-2.5 text-sm text-secondary-text">
                  {pillar.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
