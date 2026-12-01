"use client";

import React from "react";
import { Radio, Target, BookOpen, AlertTriangle, Zap, Users, TrendingUp } from "lucide-react";
import { Modal } from "@/components/ui";

export interface ReasoningChainData {
  evidence: string;
  skillRequirement: string;
  currentCourse: string;
  detectedGap: string;
  recommendation: string;
  trainingImpact: string;
  expectedOutcome: string;
  confidenceScore: number;
}

interface EvidenceReasoningModalProps {
  isOpen: boolean;
  onClose: () => void;
  data?: ReasoningChainData;
}

const DEFAULT_REASONING: ReasoningChainData = {
  evidence: "+42% YoY verified demand surge for Generative AI & LLM roles (1,250 vacancies across Pune and Mumbai).",
  skillRequirement: "LLM Fine-Tuning, RAG Pipelines, Vector Databases (ChromaDB/Pinecone), Autonomous AI Agents.",
  currentCourse: "Applied Generative AI & Deep Learning (CRS-004)",
  detectedGap: "Autonomous AI Agents and Local LLM Quantization missing from practical lab units.",
  recommendation: "Inject 28-hour Multi-Agent Development module (CrewAI/LangGraph) + allocate GPU compute credits.",
  trainingImpact: "+40 practical lab sandbox hours with virtual GPU cluster access.",
  expectedOutcome: "Course alignment jumps to 95/100; projected starting package increases to ₹8.5 LPA with 91% placement.",
  confidenceScore: 94,
};

export default function EvidenceReasoningModal({
  isOpen,
  onClose,
  data = DEFAULT_REASONING,
}: EvidenceReasoningModalProps) {
  const chain = [
    {
      step: "01",
      title: "1. Verified Market Evidence",
      content: data.evidence,
      badge: "Labour Ingestion",
      color: "border-info bg-info-tint",
      badgeColor: "text-info",
      icon: Radio,
    },
    {
      step: "02",
      title: "2. Industry Skill Requirement",
      content: data.skillRequirement,
      badge: "Competency Spec",
      color: "border-line bg-canvas",
      badgeColor: "text-info",
      icon: Target,
    },
    {
      step: "03",
      title: "3. Target Course Mapped",
      content: data.currentCourse,
      badge: "Catalog Link",
      color: "border-line bg-canvas",
      badgeColor: "text-info",
      icon: BookOpen,
    },
    {
      step: "04",
      title: "4. Curriculum Gap Detected",
      content: data.detectedGap,
      badge: "Deficit Alert",
      color: "border-critical bg-critical-tint",
      badgeColor: "text-critical",
      icon: AlertTriangle,
    },
    {
      step: "05",
      title: "5. Actionable AI Recommendation",
      content: data.recommendation,
      badge: "AI Syllabus Plan",
      color: "border-positive bg-positive-tint",
      badgeColor: "text-positive",
      icon: Zap,
    },
    {
      step: "06",
      title: "6. Institutional Training Impact",
      content: data.trainingImpact,
      badge: "Resource Planning",
      color: "border-info bg-info-tint",
      badgeColor: "text-info",
      icon: Users,
    },
    {
      step: "07",
      title: "7. Projected Employment Outcome",
      content: data.expectedOutcome,
      badge: "ROI Projection",
      color: "border-warning bg-warning-tint",
      badgeColor: "text-warning",
      icon: TrendingUp,
    },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} titleId="evidence-modal-title" maxWidthClass="max-w-3xl">
      {/* Header */}
      <div className="mb-6 border-b border-line pb-4 pr-8">
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-info-tint text-info border border-info">
            EXPLAINABLE AI • REASONING CHAIN
          </span>
          <span className="text-xs text-ink-faint">•</span>
          <span className="text-xs font-mono text-positive font-bold">
            Confidence Score: {data.confidenceScore}%
          </span>
        </div>
        <h2 id="evidence-modal-title" className="text-2xl font-black text-ink">
          Evidence → Recommendation Reasoning Pipeline
        </h2>
        <p className="text-xs text-ink-muted mt-1">
          Visual breakdown demonstrating how raw labor signals translate through every layer into policy recommendations.
        </p>
      </div>

      {/* Vertical Chain Flow */}
      <div className="space-y-3 relative before:absolute before:left-5 before:top-4 before:bottom-4 before:w-0.5 before:bg-line">
        {chain.map((c, idx) => (
          <div key={idx} className="relative flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-canvas border border-line flex items-center justify-center flex-shrink-0 z-10 shadow-sm text-ink-muted">
              <c.icon className="w-5 h-5" />
            </div>

            <div className={`flex-1 p-3.5 rounded-xl border ${c.color} space-y-1`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-ink">{c.title}</span>
                <span className={`text-[10px] font-mono font-bold uppercase ${c.badgeColor}`}>
                  {c.badge}
                </span>
              </div>
              <p className="text-xs text-ink-muted leading-relaxed font-normal">
                {c.content}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer info & CTA */}
      <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-3 flex-wrap">
        <p className="text-[11px] text-ink-faint">
          Model Validation: Multi-source verified (Recruiters, Job Feeds, Placement Records).
        </p>
        <button
          type="button"
          onClick={onClose}
          className="btn-glow text-xs py-2 px-5 font-bold"
        >
          Close Explanation
        </button>
      </div>
    </Modal>
  );
}
