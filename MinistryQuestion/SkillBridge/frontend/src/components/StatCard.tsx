import React from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  subtitle?: string;
  icon?: string;
  accentColor?: "blue" | "emerald" | "amber" | "rose" | "indigo";
}

export default function StatCard({
  label,
  value,
  change,
  isPositive = true,
  subtitle,
  icon,
}: StatCardProps) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-ink-faint tracking-wide uppercase">
          {label}
        </span>
        {icon && (
          <span className="text-sm bg-raised px-2 py-1 rounded-lg border border-line text-ink-muted">
            {icon}
          </span>
        )}
      </div>

      <div className="flex items-baseline gap-2 mb-1.5 flex-wrap">
        <span className="text-3xl font-black text-ink tracking-tight font-mono tabular-nums">
          {value}
        </span>
        {change && (
          <span
            className={`text-xs font-bold px-2 py-0.5 rounded-full border inline-flex items-center gap-0.5 ${
              isPositive
                ? "bg-positive-tint text-positive border-positive"
                : "bg-critical-tint text-critical border-critical"
            }`}
          >
            {isPositive ? "↑" : "↓"} {change}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="text-xs text-ink-muted leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
