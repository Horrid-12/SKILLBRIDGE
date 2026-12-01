import React from "react";
import Link from "next/link";
import { Zap } from "lucide-react";

interface BrandMarkProps {
  href?: string;
  size?: "sm" | "md";
  suffix?: string;
  className?: string;
}

export default function BrandMark({
  href = "/",
  size = "sm",
  suffix,
  className,
}: BrandMarkProps) {
  const boxSize = size === "md" ? "w-10 h-10 rounded-xl" : "w-9 h-9 rounded-xl";
  const iconSize = size === "md" ? "w-5 h-5" : "w-4 h-4";
  const textSize = size === "md" ? "text-xl" : "text-base";

  const content = (
    <span className={`inline-flex items-center gap-2.5 group ${className ?? ""}`}>
      <span className={`${boxSize} bg-brand-500 flex items-center justify-center shrink-0 shadow-sm`}>
        <Zap className={`${iconSize} text-cta`} strokeWidth={2.25} />
      </span>
      <span className={`${textSize} font-black tracking-tight text-ink`}>
        Skill<span className="text-info">Bridge</span>
        {suffix && <span className="font-bold text-ink-muted ml-1.5 text-sm">{suffix}</span>}
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} aria-label="SkillBridge home" className="inline-flex items-center flex-shrink-0">
        {content}
      </Link>
    );
  }

  return content;
}
