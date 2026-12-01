import React from "react";
import { BookOpen, Zap, Target, Building2, type LucideIcon } from "lucide-react";

type MarkerKey = "book" | "zap" | "target" | "building";

interface FitonistKpiCardProps {
  label: string;
  value: string | number;
  change: string;
  positive?: boolean;
  subtitle: string;
  marker: MarkerKey;
}

const markerStyles: Record<MarkerKey, { icon: LucideIcon; badgeClass: string }> = {
  book: { icon: BookOpen, badgeClass: "bg-info-tint text-info border-info" },
  zap: { icon: Zap, badgeClass: "bg-critical-tint text-critical border-critical" },
  target: { icon: Target, badgeClass: "bg-positive-tint text-positive border-positive" },
  building: { icon: Building2, badgeClass: "bg-brand-50 text-brand-700 border-line" },
};

export default function FitonistKpiCard({
  label,
  value,
  change,
  positive = true,
  subtitle,
  marker,
}: FitonistKpiCardProps) {
  const { icon: MarkerIcon, badgeClass } = markerStyles[marker];

  return (
    <div className="glass-card p-5 flex flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
          {label}
        </span>
        <span className={`w-8 h-8 grid place-items-center rounded-lg border shrink-0 ${badgeClass}`}>
          <MarkerIcon className="w-4 h-4" />
        </span>
      </div>

      <div className="flex items-baseline justify-between gap-2 flex-wrap">
        <span className="text-3xl leading-none font-extrabold text-ink tabular-nums tracking-tight font-mono">
          {value}
        </span>
        <span
          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap ${
            positive
              ? "bg-positive-tint text-positive border-positive"
              : "bg-critical-tint text-critical border-critical"
          }`}
        >
          {positive ? "▲" : "▼"} {change}
        </span>
      </div>

      <p className="text-xs text-ink-muted">{subtitle}</p>
    </div>
  );
}
