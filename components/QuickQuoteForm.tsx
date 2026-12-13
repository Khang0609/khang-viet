"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";

export function QuickQuoteForm() {
  const [phone, setPhone] = useState("");
  const [scope, setScope] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!phone.trim() || !scope.trim() || status === "submitting") return;

    setStatus("submitting");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, scope, website }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setErrorMessage(
          data?.error ??
            `Gửi chưa thành công. Bạn vui lòng gọi trực tiếp ${COMPANY_INFO.hotlineDisplay}.`,
        );
        setStatus("idle");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMessage(
        `Lỗi kết nối. Bạn vui lòng gọi trực tiếp ${COMPANY_INFO.hotlineDisplay}.`,
      );
      setStatus("idle");
    }
  }

  if (status === "success") {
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

      {/* Trường ẩn chống spam (honeypot) */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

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

      {errorMessage ? (
        <p role="alert" className="text-xs font-medium text-cta">
          {errorMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-cta px-5 py-3 text-sm font-bold text-cta-foreground transition-colors hover:bg-cta-hover disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        <span>
          {status === "submitting" ? "Đang gửi..." : "Gửi yêu cầu báo giá"}
        </span>
      </button>
    </form>
  );
}
