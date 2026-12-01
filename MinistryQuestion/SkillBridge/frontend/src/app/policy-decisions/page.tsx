"use client";

import React, { useState } from "react";
import { POLICY_DECISIONS_DATA, GovernmentPolicyAction } from "@/lib/intelligenceData";
import EvidenceReasoningModal, { ReasoningChainData } from "@/components/EvidenceReasoningModal";
import { Bot, Building2, Landmark, Zap, Search, Check, X } from "lucide-react";

export default function PolicyDecisionsPage() {
  const [actions, setActions] = useState<GovernmentPolicyAction[]>(POLICY_DECISIONS_DATA);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  const [activeReasoningData, setActiveReasoningData] = useState<ReasoningChainData | undefined>(undefined);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const approvedCount = actions.filter((a) => a.approved).length;
  const pendingCount = actions.filter((a) => !a.approved).length;

  const handleToggleApprove = (actionId: number) => {
    setActions((prev) =>
      prev.map((a) => {
        if (a.id === actionId) {
          const newStatus = !a.approved;
          if (newStatus) {
            setSuccessToast(`Policy Action "${a.title}" authorized.`);
            setTimeout(() => setSuccessToast(null), 3500);
          }
          return { ...a, approved: newStatus };
        }
        return a;
      })
    );
  };

  const handleViewEvidence = (action: GovernmentPolicyAction) => {
    setActiveReasoningData({
      evidence: action.evidenceSummary,
      skillRequirement: "Cross-checked with enterprise employers and regional job vacancies.",
      currentCourse: action.affectedCourseOrSector,
      detectedGap: action.description,
      recommendation: action.title,
      trainingImpact: action.targetMetric,
      expectedOutcome: action.projectedROI,
      confidenceScore: 94,
    });
    setIsEvidenceModalOpen(true);
  };

  const filteredActions = actions.filter((a) =>
    selectedCategory === "All" ? true : a.category === selectedCategory
  );

  const categories = [
    "All",
    "Curriculum Modernization",
    "Capacity Expansion",
    "Seat Reduction",
    "Trainer Upskilling",
    "Lab Infrastructure",
    "Employer Validation",
  ];

  const workflowStages = [
    { step: "01", title: "AI Recommendation", desc: "Automated deficit & gap analysis", icon: Bot },
    { step: "02", title: "Employer Validation", desc: "Industry review & consensus", icon: Building2 },
    { step: "03", title: "Administrator Approval", desc: "Human-in-the-loop sign-off", icon: Landmark },
    { step: "04", title: "Implementation", desc: "Seat quotas & lab rollout", icon: Zap },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Policy Decision Center
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Review supporting evidence, authorize curriculum revisions, and approve district capacity quotas.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="badge-aligned px-3 py-1 rounded-full font-semibold">
            {approvedCount} Authorized
          </span>
          <span className="badge-update px-3 py-1 rounded-full font-semibold">
            {pendingCount} Pending Review
          </span>
        </div>
      </div>

      {/* 4-Stage Governance Stepper (single hairline strip) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line border border-line rounded-xl overflow-hidden bg-surface">
        {workflowStages.map((wf) => (
          <div key={wf.step} className={`p-4 text-xs ${wf.step === "03" ? "bg-info-tint" : ""}`}>
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-[11px] font-bold text-info">Step {wf.step}</span>
              <wf.icon className="w-4 h-4 text-ink-muted" />
            </div>
            <p className="font-bold text-ink">{wf.title}</p>
            <p className="text-ink-muted mt-0.5">{wf.desc}</p>
          </div>
        ))}
      </div>

      {successToast && (
        <div role="status" className="p-3.5 rounded-lg bg-positive-tint border border-positive text-ink text-xs font-semibold flex items-center justify-between">
          <span className="inline-flex items-center gap-2">
            <Landmark className="w-4 h-4 text-positive" /> {successToast}
          </span>
          <button
            type="button"
            onClick={() => setSuccessToast(null)}
            aria-label="Dismiss notification"
            className="text-ink-muted hover:text-ink p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Category Filters */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            aria-pressed={selectedCategory === cat}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
              selectedCategory === cat
                ? "bg-brand-500 text-brand-50 border-brand-500"
                : "bg-surface text-ink-muted border-line hover:text-ink"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Policy Action List */}
      <div className="glass-card divide-y divide-line overflow-hidden">
        {filteredActions.map((action) => (
          <div key={action.id} className="p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap text-xs">
                  <span className="font-mono font-semibold text-info">ACT-2026-0{action.id}</span>
                  <span className="text-ink-faint">·</span>
                  <span className="text-ink-muted">{action.category}</span>
                  <span className="text-ink-faint">·</span>
                  <span className="font-mono text-warning font-medium">{action.urgency}</span>
                </div>
                <h2 className="text-lg font-bold text-ink">{action.title}</h2>
                <p className="text-xs text-ink-muted">
                  Target: <strong className="text-ink">{action.affectedCourseOrSector}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2.5 self-start shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={() => handleViewEvidence(action)}
                  className="btn-secondary text-xs py-1.5 px-3"
                >
                  <Search className="w-3.5 h-3.5" /> Evidence
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleApprove(action.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 border ${
                    action.approved
                      ? "bg-positive-tint text-positive border-positive"
                      : "bg-brand-500 hover:bg-brand-600 text-brand-50 border-brand-500"
                  }`}
                >
                  {action.approved ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Authorized
                    </>
                  ) : (
                    <>
                      <Zap className="w-3.5 h-3.5" /> Authorize Action
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs pt-3 border-t border-line">
              <div className="md:col-span-8 space-y-1.5">
                <p className="text-ink-muted leading-relaxed">{action.description}</p>
                <p className="text-ink-muted">
                  <strong className="text-ink">Evidence: </strong>
                  {action.evidenceSummary}
                </p>
              </div>

              <div className="md:col-span-4 space-y-1.5 md:border-l md:border-line md:pl-4">
                <div>
                  <span className="text-ink-faint block">Target metric</span>
                  <span className="font-mono font-semibold text-info">{action.targetMetric}</span>
                </div>
                <div>
                  <span className="text-ink-faint block">Projected ROI</span>
                  <span className="font-mono font-semibold text-positive">{action.projectedROI}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <EvidenceReasoningModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        data={activeReasoningData}
      />
    </main>
  );
}
