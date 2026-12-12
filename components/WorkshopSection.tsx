import { ShieldCheck } from "lucide-react";
import { WORKSHOP_ADVANTAGES } from "@/data/landing";

export function WorkshopSection() {
  return (
    <section className="bg-primary py-16 text-primary-foreground sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-primary-foreground/85 uppercase">
            Lợi thế sản xuất trực tiếp
          </p>
          <h2 className="mt-2 text-2xl/tight font-black tracking-tight sm:text-3xl lg:text-4xl">
            Xưởng gốc Bình Tân và đội ngũ kỹ sư kết cấu
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WORKSHOP_ADVANTAGES.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xs"
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-white text-primary">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm/relaxed text-primary-foreground/90">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
