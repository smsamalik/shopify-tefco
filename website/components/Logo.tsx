import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";

const ICON_SRC = {
  color: "/brand/icon-color.png",
  navy: "/brand/icon-navy.png",
  white: "/brand/icon-white.png",
} as const;

export function LogoIcon({
  variant = "color",
  size = 36,
  className = "",
}: {
  variant?: keyof typeof ICON_SRC;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={ICON_SRC[variant]}
      alt=""
      width={size}
      height={Math.round(size / 1.0555)}
      className={className}
      priority
    />
  );
}

export function Wordmark({
  color = "navy",
  size = "md",
}: {
  color?: "navy" | "white";
  size?: "sm" | "md" | "lg";
}) {
  const navy = color === "white" ? "text-white" : "text-navy";
  const blue = color === "white" ? "text-white/85" : "text-route-blue";
  const line = color === "white" ? "bg-white" : "bg-navy";
  const sizes = {
    sm: { top: "text-sm", sub: "text-[7px] tracking-[3px]", rule: "w-2.5" },
    md: { top: "text-xl", sub: "text-[9px] tracking-[4px]", rule: "w-4" },
    lg: { top: "text-3xl", sub: "text-xs tracking-[6px]", rule: "w-6" },
  }[size];
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-extrabold ${sizes.top} ${navy}`}>PENTACORE</span>
      <span className="mt-1 flex items-center gap-1.5">
        <span className={`h-[1.5px] ${sizes.rule} ${line}`} />
        <span className={`font-semibold ${sizes.sub} ${blue}`}>LOGISTICS</span>
        <span className={`h-[1.5px] ${sizes.rule} ${line}`} />
      </span>
    </span>
  );
}

export function Lockup({
  locale,
  color = "navy",
  iconSize = 36,
  wordmarkSize = "md",
}: {
  locale: Locale;
  color?: "navy" | "white";
  iconSize?: number;
  wordmarkSize?: "sm" | "md" | "lg";
}) {
  return (
    <Link href={`/${locale}`} className="flex items-center gap-3 shrink-0" aria-label="Pentacore Logistics">
      <LogoIcon variant={color === "white" ? "white" : "color"} size={iconSize} />
      <Wordmark color={color} size={wordmarkSize} />
    </Link>
  );
}
