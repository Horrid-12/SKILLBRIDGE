import React from "react";
import { Info } from "lucide-react";

interface SkillGapItem {
  id: number;
  skill: string;
  demand: number;
  supply: number;
  gap: number;
  severity: string;
  courses_count?: number;
  recommendation?: string;
  growth_rate?: string;
  target_roles?: string[];
}

interface SkillGapBarProps {
  item: SkillGapItem;
  showRecommendation?: boolean;
  onSimulateClick?: (skillId: number) => void;
}

export default function SkillGapBar({
  item,
  showRecommendation = false,
  onSimulateClick,
}: SkillGapBarProps) {
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "Critical":
        return "badge-critical";
      case "High":
        return "badge-update";
      case "Medium":
        return "bg-warning-tint text-warning border-warning";
      case "Low":
        return "bg-info-tint text-info border-info";
      default:
        return "badge-oversupplied";
    }
  };

  return (
    <div className="glass-card p-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h4 className="text-sm font-bold text-ink tracking-tight">
              {item.skill}
            </h4>
            <span
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${getSeverityBadge(
                item.severity
              )}`}
            >
              {item.severity}
            </span>
            {item.growth_rate && (
              <span className="text-[11px] text-positive font-mono font-medium">
                {item.growth_rate} demand
              </span>
            )}
          </div>
          {item.target_roles && item.target_roles.length > 0 && (
            <p className="text-[11px] text-ink-muted mt-0.5">
              Target roles: {item.target_roles.join(" • ")}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 self-end sm:self-center">
          <div className="text-right">
            <div
              className={`text-lg font-black font-mono ${
                item.gap > 0 ? "text-critical" : "text-info"
              }`}
            >
              {item.gap > 0 ? `+${item.gap}%` : `${item.gap}%`}
            </div>
            <span className="text-[10px] text-ink-faint uppercase tracking-wider font-semibold">
              {item.gap > 0 ? "Talent Deficit" : "Surplus"}
            </span>
          </div>

          {onSimulateClick && (
            <button
              type="button"
              onClick={() => onSimulateClick(item.id)}
              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-info-tint text-info hover:bg-brand-500 hover:text-brand-50 border border-info transition-colors"
            >
              Simulate
            </button>
          )}
        </div>
      </div>

      {/* Comparative Progress Bars */}
      <div className="space-y-2 mb-2">
        <div>
          <div className="flex justify-between text-[11px] text-ink-muted mb-1">
            <span className="font-medium">Industry Demand Signal</span>
            <span className="font-mono font-semibold text-info">
              {item.demand}%
            </span>
          </div>
          <div className="w-full bg-canvas rounded-full h-2 overflow-hidden border border-line">
            <div
              className="bg-cta h-full rounded-full transition-[width] duration-500"
              style={{ width: `${Math.min(100, item.demand)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-ink-muted mb-1">
            <span className="font-medium">Current Trained Supply</span>
            <span className="font-mono font-semibold text-warning">
              {item.supply}%
            </span>
          </div>
          <div className="w-full bg-canvas rounded-full h-2 overflow-hidden border border-line">
            <div
              className="bg-warning h-full rounded-full transition-[width] duration-500"
              style={{ width: `${Math.min(100, item.supply)}%` }}
            />
          </div>
        </div>
      </div>

      {showRecommendation && item.recommendation && (
        <div className="mt-3 p-2.5 rounded-lg bg-info-tint border border-info flex items-start gap-2">
          <Info className="w-4 h-4 text-info flex-shrink-0 mt-0.5" />
          <p className="text-xs text-ink-muted leading-relaxed">
            <strong className="text-ink">Action Plan: </strong>
            {item.recommendation}
          </p>
        </div>
      )}
    </div>
  );
}
