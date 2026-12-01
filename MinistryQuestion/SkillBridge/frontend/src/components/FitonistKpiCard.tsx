import React from "react";

type MarkerKey = "book" | "zap" | "target" | "building";

interface FitonistKpiCardProps {
  label: string;
  value: string | number;
  change: string;
  positive?: boolean;
  subtitle: string;
  marker: MarkerKey;
}

export default function FitonistKpiCard({
  label,
  value,
  change,
  positive = true,
  subtitle,
}: FitonistKpiCardProps) {
  return (
    <div className="py-4 px-5 flex flex-col justify-between gap-1.5 bg-surface">
      <span className="text-xs font-medium text-ink-muted">{label}</span>
      <div className="flex items-baseline gap-2.5 flex-wrap">
        <span className="text-2xl font-bold text-ink tabular-nums tracking-tight font-mono">
          {value}
        </span>
        <span
          className={`text-xs font-medium tabular-nums ${
            positive ? "text-positive" : "text-critical"
          }`}
        >
          {change}
        </span>
      </div>
      <p className="text-xs text-ink-faint">{subtitle}</p>
    </div>
  );
}
