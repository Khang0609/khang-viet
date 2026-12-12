"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";

export function QuickQuoteForm() {
  const [phone, setPhone] = useState("");
  const [scope, setScope] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!phone.trim() || !scope.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-6 text-center text-foreground shadow-lg">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <p className="mt-3 text-base font-bold">
          Đã ghi nhận yêu cầu báo giá!
        </p>
        <p className="mt-1 text-sm text-secondary-text">
          Khang Việt sẽ liên hệ lại qua số <strong>{phone}</strong> hoặc gọi
          trực tiếp{" "}
          <a
            href={COMPANY_INFO.hotlineHref}
            className="font-bold text-cta underline"
          >
            {COMPANY_INFO.hotlineDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl bg-white p-5 text-foreground shadow-lg sm:p-6"
    >
      <p className="text-sm font-bold text-foreground">
        Nhận báo giá nhanh trong 15 phút
      </p>
      <input
        type="tel"
        required
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Số điện thoại / Zalo của bạn *"
        aria-label="Số điện thoại hoặc Zalo"
        className="w-full rounded-xl border border-border-strong bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
      />
      <input
        type="text"
        required
        value={scope}
        onChange={(e) => setScope(e.target.value)}
        placeholder="Hạng mục cần làm (VD: Bảng hiệu LED, Nội thất...)"
        aria-label="Hạng mục cần làm"
        className="w-full rounded-xl border border-border-strong bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none"
      />
      <button
        type="submit"
        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-cta px-5 py-3 text-sm font-bold text-cta-foreground transition-colors hover:bg-cta-hover"
      >
        <Send className="size-4" aria-hidden="true" />
        <span>Gửi yêu cầu báo giá</span>
      </button>
    </form>
  );
}
