"use client";

import React from "react";
import { CourseData } from "@/lib/intelligenceData";
import { Modal } from "@/components/ui";

interface ScoreExplainerModalProps {
  course: CourseData | null;
  onClose: () => void;
}

export default function ScoreExplainerModal({ course, onClose }: ScoreExplainerModalProps) {
  if (!course) return null;

  const factors = [
    {
      name: "Skill Relevance",
      weight: "25% Weight",
      earned: course.scoreBreakdown.skillRelevance,
      max: 25,
      desc: "Measures whether active curriculum competencies match currently demanded industrial tools and frameworks.",
      barColor: "bg-cta",
      textColor: "text-info",
    },
    {
      name: "Job-Market Demand",
      weight: "20% Weight",
      earned: course.scoreBreakdown.jobMarketDemand,
      max: 20,
      desc: "Derived from regional hiring volume, vacancy growth velocity, and recruitment advertisements in target districts.",
      barColor: "bg-brand-500",
      textColor: "text-info",
    },
    {
      name: "Emerging Tech Coverage",
      weight: "15% Weight",
      earned: course.scoreBreakdown.emergingTechCoverage,
      max: 15,
      desc: "Evaluates inclusion of modern paradigms (e.g. LLMs, Kubernetes, Cloud Security, IIoT) over deprecated tools.",
      barColor: "bg-info",
      textColor: "text-info",
    },
    {
      name: "Employer Validation",
      weight: "15% Weight",
      earned: course.scoreBreakdown.employerValidation,
      max: 15,
      desc: "Aggregated approval ratings from corporate recruiter surveys and hiring partner curriculum reviews.",
      barColor: "bg-positive",
      textColor: "text-positive",
    },
    {
      name: "Placement Outcomes",
      weight: "15% Weight",
      earned: course.scoreBreakdown.placementOutcome,
      max: 15,
      desc: "Historical conversion of course graduates into full-time employment within 180 days of course completion.",
      barColor: "bg-positive",
      textColor: "text-positive",
    },
    {
      name: "Practical / Lab Readiness",
      weight: "10% Weight",
      earned: course.scoreBreakdown.practicalLabReadiness,
      max: 10,
      desc: "Ratio of hands-on virtual sandbox, simulator, or hardware workshop hours relative to theoretical lecture hours.",
      barColor: "bg-warning",
      textColor: "text-warning",
    },
  ];

  return (
    <Modal isOpen={Boolean(course)} onClose={onClose} titleId="score-explainer-title" maxWidthClass="max-w-2xl">
      {/* Header */}
      <div className="mb-6 border-b border-line pb-4 pr-8">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-info-tint text-info border border-info">
            ALGORITHM EXPLAINER: {course.code}
          </span>
          <span
            className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
              course.alignmentScore >= 85
                ? "badge-aligned"
                : course.alignmentScore >= 60
                ? "badge-update"
                : "badge-critical"
            }`}
          >
            {course.decisionStatus}
          </span>
        </div>

        <h2 id="score-explainer-title" className="text-2xl font-black text-ink">
          {course.name}
        </h2>
        <p className="text-xs text-ink-muted mt-1">
          Industry Alignment Score Audit: <strong className="text-ink font-mono">{course.alignmentScore} / 100</strong>
        </p>
      </div>

      {/* Summary Score Card */}
      <div className="bg-canvas p-4 rounded-2xl border border-line mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-ink-faint uppercase tracking-wider block">
            Automated Score Rationale:
          </span>
          <p className="text-xs text-ink-muted mt-1 leading-relaxed">
            {course.scoreExplanation}
          </p>
        </div>

        <div className="text-center sm:text-right flex-shrink-0 bg-raised px-5 py-3 rounded-xl border border-line">
          <span className="text-3xl font-black font-mono text-positive">
            {course.alignmentScore}
          </span>
          <span className="text-xs text-ink-faint font-mono"> / 100</span>
          <p className="text-[10px] text-ink-faint uppercase font-semibold">Total Composite Score</p>
        </div>
      </div>

      {/* 6-Factor Weighted Breakdown */}
      <div className="space-y-4 mb-6">
        <h3 className="text-xs font-bold text-ink-muted uppercase tracking-wider">
          Weighted Component Matrix (100% Total)
        </h3>

        <div className="space-y-3">
          {factors.map((f) => (
            <div key={f.name} className="p-3.5 rounded-xl bg-canvas border border-line space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-ink">{f.name}</span>
                  <span className="text-[10px] font-mono text-ink-muted bg-raised px-2 py-0.5 rounded border border-line">
                    {f.weight}
                  </span>
                </div>
                <span className={`text-xs font-mono font-bold ${f.textColor}`}>
                  {f.earned} / {f.max} pts
                </span>
              </div>

              <div className="w-full bg-raised rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full ${f.barColor} rounded-full`}
                  style={{ width: `${(f.earned / f.max) * 100}%` }}
                />
              </div>

              <p className="text-[11px] text-ink-muted leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Policy Decision Recommendation */}
      <div className="p-4 rounded-2xl bg-info-tint border border-info mb-6 space-y-1.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs font-bold text-info uppercase tracking-wider">
            Course Decision Engine Verdict:
          </span>
          <span className="text-xs font-mono font-black text-brand-50 bg-brand-500 px-2.5 py-0.5 rounded">
            ACTION: {course.recommendedAction}
          </span>
        </div>
        <p className="text-xs text-ink-muted leading-relaxed">
          {course.policyActionDetails}
        </p>
      </div>

      {/* Action Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onClose}
          className="btn-glow text-xs py-2.5 px-6 font-bold"
        >
          Close Audit Breakdown
        </button>
      </div>
    </Modal>
  );
}
