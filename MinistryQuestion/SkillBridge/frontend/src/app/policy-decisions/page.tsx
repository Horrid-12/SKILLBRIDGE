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
            setSuccessToast(`Policy Action "${a.title}" authorized in Decision Support Suite!`);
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
    { step: "02", title: "Employer Validation", desc: "Industry review & competency consensus", icon: Building2 },
    { step: "03", title: "Administrator Approval", desc: "Human-in-the-loop policy sign-off", icon: Landmark },
    { step: "04", title: "Implementation", desc: "Seat quotas, syllabus & lab deployment", icon: Zap },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-info-tint text-info border border-info">
              DECISION-SUPPORT &amp; GOVERNANCE COCKPIT
            </span>
            <span className="text-xs text-ink-faint">•</span>
            <span className="text-xs text-positive font-mono">
              Human-in-the-Loop Policy Approvals
            </span>
          </div>
          <h1 className="text-3xl font-black text-ink mt-1">
            Policy Decision Center
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Executive control panel for educational planners and training administrators to review evidence, authorize curriculum revisions, and approve capacity quotas.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="badge-aligned px-3 py-1 rounded-full text-xs font-bold">
            {approvedCount} Authorized Actions
          </span>
          <span className="badge-update px-3 py-1 rounded-full text-xs font-bold">
            {pendingCount} Pending Review
          </span>
        </div>
      </div>

      {/* Human Validation Workflow */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3 border-b border-line pb-2">
          <span className="text-xs font-bold text-ink-muted uppercase tracking-wider">
            Human-in-the-Loop Governance &amp; Authorization Pipeline
          </span>
          <span className="text-[10px] font-mono text-positive">
            Decision-Support System
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {workflowStages.map((wf) => (
            <div
              key={wf.step}
              className={`p-3 rounded-xl border text-xs ${
                wf.step === "03"
                  ? "bg-info-tint border-info"
                  : "bg-canvas border-line"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-info font-bold">Step {wf.step}</span>
                <wf.icon className="w-4 h-4 text-ink-muted" />
              </div>
              <p className="font-bold text-ink text-xs">{wf.title}</p>
              <p className="text-[11px] text-ink-muted mt-0.5">{wf.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Success Toast */}
      {successToast && (
        <div role="status" className="p-4 rounded-2xl bg-positive-tint border border-positive text-ink text-xs font-bold flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5">
            <Landmark className="w-5 h-5 text-positive" />
            <span>{successToast}</span>
          </div>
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

      {/* Category Filter Bar */}
      <div className="glass-card p-4 flex items-center justify-between gap-4 flex-wrap">
        <span className="text-xs font-bold text-ink-muted uppercase tracking-wider">
          Filter Interventions by Action Category:
        </span>
        <div className="flex items-center gap-1.5 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors border ${
                selectedCategory === cat
                  ? "bg-brand-500 text-brand-50 border-brand-500"
                  : "bg-canvas text-ink-muted border-line hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Policy Action Cards Grid */}
      <div className="space-y-4">
        {filteredActions.map((action) => (
          <div
            key={action.id}
            className={`glass-card p-6 border transition-colors ${
              action.approved ? "border-positive" : "border-line"
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-line pb-4 mb-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-xs font-mono font-bold text-info">ACT-2026-0{action.id}</span>
                  <span className="text-xs text-ink-faint">•</span>
                  <span className="text-[11px] font-semibold bg-raised text-ink-muted px-2 py-0.5 rounded border border-line">
                    {action.category}
                  </span>
                  <span className="text-[11px] font-mono text-warning bg-warning-tint border border-warning px-2 py-0.5 rounded">
                    {action.urgency}
                  </span>
                </div>
                <h3 className="text-xl font-black text-ink">{action.title}</h3>
                <p className="text-xs text-ink-muted mt-0.5">
                  Sector/Course: <strong className="text-ink">{action.affectedCourseOrSector}</strong>
                </p>
              </div>

              {/* Status Badge & Primary Action */}
              <div className="flex items-center gap-3 self-start lg:self-auto flex-wrap">
                <button
                  type="button"
                  onClick={() => handleViewEvidence(action)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold text-ink-muted bg-canvas border border-line hover:text-ink transition-colors flex items-center gap-1.5"
                >
                  <Search className="w-3.5 h-3.5" /> View Evidence
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleApprove(action.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 border ${
                    action.approved
                      ? "bg-positive-tint text-positive border-positive hover:opacity-90"
                      : "bg-brand-500 hover:bg-brand-600 text-brand-50 border-brand-500"
                  }`}
                >
                  {action.approved ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Authorized
                    </>
                  ) : (
                    <>
                      <Zap className="w-3.5 h-3.5" /> Authorize Policy Action
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Description & Impact Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
              <div className="md:col-span-8 space-y-2">
                <p className="text-ink-muted leading-relaxed font-normal">
                  {action.description}
                </p>
                <div className="p-3 rounded-xl bg-canvas border border-line text-ink-muted">
                  <span className="font-bold text-ink uppercase tracking-wider block text-[10px] mb-0.5">
                    Verified Evidence Base:
                  </span>
                  <p>{action.evidenceSummary}</p>
                </div>
              </div>

              <div className="md:col-span-4 space-y-2.5 bg-canvas p-4 rounded-xl border border-line">
                <div>
                  <span className="text-[10px] font-bold text-ink-faint uppercase tracking-wider block">
                    Target Policy Metric:
                  </span>
                  <p className="text-xs font-mono font-bold text-info mt-0.5">
                    {action.targetMetric}
                  </p>
                </div>
                <div className="border-t border-line pt-2">
                  <span className="text-[10px] font-bold text-ink-faint uppercase tracking-wider block">
                    Projected Outcome / ROI:
                  </span>
                  <p className="text-xs font-mono font-bold text-positive mt-0.5">
                    {action.projectedROI}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Evidence Reasoning Modal */}
      <EvidenceReasoningModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        data={activeReasoningData}
      />
    </main>
  );
}
