import { FileCheck2 } from "lucide-react";
import { PROCESS_STEPS } from "@/data/landing";
import { COMPANY_INFO } from "@/lib/constants";

export function ProcessLegalSection() {
  return (
    <section id="quy-trinh" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Minh bạch &amp; Chuyên nghiệp
          </p>
          <h2 className="mt-2 text-2xl/tight font-black tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            Quy trình 4 bước
          </h2>
        </div>

        {/* Quy trình ngang 4 bước */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.stepNumber}
              className="relative rounded-2xl border border-border bg-surface p-6"
            >
              <span className="font-mono text-3xl font-black text-primary/35">
                {step.stepNumber}
              </span>
              <h3 className="mt-3 text-lg font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm/relaxed text-secondary-text">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Khung pháp lý gọn cho khách hàng doanh nghiệp */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-primary/30 bg-surface p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <FileCheck2 className="size-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">
                Hồ sơ pháp lý doanh nghiệp đầy đủ
              </h3>
              <p className="mt-1 text-sm text-secondary-text">
                {COMPANY_INFO.name} • Thành lập{" "}
                <strong>{COMPANY_INFO.foundedYear}</strong> • MST:{" "}
                <strong className="font-mono">{COMPANY_INFO.taxCode}</strong>
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-primary/15 px-4 py-1.5 text-xs font-bold text-primary">
            Hợp đồng &amp; Hóa đơn VAT đầy đủ
          </span>
        </div>
      </div>
    </section>
  );
}
