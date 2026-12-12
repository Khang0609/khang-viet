import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <Image
      src="/images/logo.png"
      alt="Khang Việt Design — Thiết kế & Thi công Quảng cáo - Nội thất"
      width={2072}
      height={608}
      preload={priority}
      className={className}
    />
  );
}
