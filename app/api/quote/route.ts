import { NextResponse } from "next/server";

interface QuotePayload {
  phone?: unknown;
  scope?: unknown;
  website?: unknown;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function POST(request: Request) {
  let body: QuotePayload;
  try {
    body = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json(
      { error: "Dữ liệu gửi lên không hợp lệ." },
      { status: 400 },
    );
  }

  // Honeypot field: nếu bot tự điền vào trường ẩn thì trả về thành công giả
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const scope = typeof body.scope === "string" ? body.scope.trim() : "";

  if (phone.length < 8 || phone.length > 20 || scope.length < 2) {
    return NextResponse.json(
      { error: "Vui lòng nhập đúng số điện thoại và hạng mục cần làm." },
      { status: 400 },
    );
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return NextResponse.json(
      { error: "Hệ thống chưa cấu hình Telegram Bot." },
      { status: 500 },
    );
  }

  const safePhone = escapeHtml(phone);
  const safeScope = escapeHtml(scope);
  const dialPhone = phone.replace(/[^\d+]/g, "");

  const text = [
    "📩 <b>YÊU CẦU BÁO GIÁ MỚI — KHANG VIỆT</b>",
    `• SĐT / Zalo: <a href="tel:${dialPhone}"><b>${safePhone}</b></a>`,
    `• Copy nhanh: <code>${safePhone}</code>`,
    `• Hạng mục: ${safeScope}`,
    `• Thời gian: ${new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}`,
  ].join("\n");

  const telegramResponse = await fetch(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
      }),
    },
  );

  if (!telegramResponse.ok) {
    const tgError = (await telegramResponse.json().catch(() => null)) as {
      description?: string;
    } | null;
    return NextResponse.json(
      {
        error:
          tgError?.description ??
          "Không thể gửi thông báo lúc này. Vui lòng gọi trực tiếp.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
