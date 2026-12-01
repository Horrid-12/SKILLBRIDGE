import React from "react";

interface AreaChartProps {
  labels: string[];
  demand: number[];
  supply: number[];
}

export default function AreaChart({ labels, demand, supply }: AreaChartProps) {
  return (
    <div className="w-full space-y-3" role="img" aria-label="Demand vs trained supply comparison chart">
      <div className="flex items-center justify-between text-xs text-ink-muted pb-1">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="h-2.5 w-2.5 rounded-sm bg-cta" aria-hidden="true" />
            Industry Demand
          </span>
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="h-2.5 w-2.5 rounded-sm bg-warning" aria-hidden="true" />
            Trained Supply
          </span>
        </div>
        <span className="text-[11px] font-mono text-ink-faint">Index (0–100)</span>
      </div>

      <div className="divide-y divide-line border-t border-b border-line">
        {labels.map((label, i) => {
          const d = Math.max(0, Math.min(100, demand[i] ?? 0));
          const s = Math.max(0, Math.min(100, supply[i] ?? 0));
          const gap = d - s;
          return (
            <div key={label} className="py-2.5 grid grid-cols-12 items-center gap-3">
              <div className="col-span-4 sm:col-span-3 text-xs font-medium text-ink truncate" title={label}>
                {label}
              </div>

              <div className="col-span-6 sm:col-span-7 space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-raised rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-cta rounded-sm transition-[width] duration-300"
                      style={{ width: `${d}%` }}
                    />
                  </div>
                  <span className="w-7 text-right text-[11px] font-mono tabular-nums text-ink font-semibold">
                    {d}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-raised rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-warning rounded-sm transition-[width] duration-300"
                      style={{ width: `${s}%` }}
                    />
                  </div>
                  <span className="w-7 text-right text-[11px] font-mono tabular-nums text-ink-muted">
                    {s}
                  </span>
                </div>
              </div>

              <div className="col-span-2 text-right">
                <span
                  className={`text-xs font-mono font-bold tabular-nums ${
                    gap >= 30 ? "text-critical" : gap > 0 ? "text-warning" : "text-positive"
                  }`}
                >
                  {gap > 0 ? `+${gap}` : gap}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
