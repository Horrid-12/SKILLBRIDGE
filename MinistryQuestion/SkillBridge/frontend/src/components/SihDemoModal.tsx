"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Rocket, Check, Zap, Search, ArrowRight } from "lucide-react";
import { Modal } from "@/components/ui";

interface SihDemoStep {
  stepNumber: number;
  title: string;
  badge: string;
  category: string;
  headline: string;
  narrative: string;
  visualData: {
    label: string;
    value: string;
    subtext: string;
    color?: string;
  }[];
  systemActionTaken: string;
  evidenceQuote: string;
  targetModuleRoute: string;
  targetModuleLabel: string;
}

const SIH_DEMO_STEPS: SihDemoStep[] = [
  {
    stepNumber: 1,
    title: "1. Demand Detected",
    badge: "Pune IT Hub • Q3 2026",
    category: "Macro Labour Demand",
    headline: "Surge in Cloud & AI Hiring in Pune Industrial Corridor",
    narrative: "SkillBridge telemetry crawlers detected 1,850 open tech vacancies across Pune (Hinjawadi, Magarpatta, Chakan). Hiring demand for Cloud Solutions and Generative AI specialists increased +42% YoY.",
    visualData: [
      { label: "Pune Vacancies", value: "1,850 Roles", subtext: "IT, Cloud & Auto Telemetry", color: "text-info" },
      { label: "Cloud/AI Growth", value: "+42% YoY", subtext: "Highest in Maharashtra", color: "text-info" },
      { label: "Average Salary", value: "₹7.8 – ₹8.5 LPA", subtext: "Verified Recruiter Benchmark", color: "text-positive" },
    ],
    systemActionTaken: "Aggregated vacancy feeds from TCS, Infosys, Wipro, and Persistent Systems.",
    evidenceQuote: "1,250 postings mandate LLM fine-tuning and 980 postings require Kubernetes containerization.",
    targetModuleRoute: "/dashboard",
    targetModuleLabel: "View Executive Cockpit",
  },
  {
    stepNumber: 2,
    title: "2. Skill Gap Identified",
    badge: "Differential Radar",
    category: "Deficit Computation",
    headline: "Severe 54-Point Deficit in Cloud & GenAI Trained Talent",
    narrative: "Comparing corporate vacancy demand (Score 92) against existing state vocational supply (Score 38) reveals a massive 54-point talent shortage. Traditional colleges are producing generalists with no containerization or vector search skills.",
    visualData: [
      { label: "Industry Demand", value: "92 / 100", subtext: "High Employer Urgency", color: "text-critical" },
      { label: "State Supply", value: "38 / 100", subtext: "Trained Graduate Capacity", color: "text-warning" },
      { label: "Net Talent Gap", value: "+54 Deficit", subtext: "Critical Bottleneck", color: "text-critical" },
    ],
    systemActionTaken: "Flagged 'Cloud Computing' and 'Generative AI' as CRITICAL deficit priorities on state radar.",
    evidenceQuote: "Recruiters report rejecting 72% of applicants due to lack of practical cloud sandbox experience.",
    targetModuleRoute: "/skill-matrix",
    targetModuleLabel: "Explore Skill Intelligence Matrix",
  },
  {
    stepNumber: 3,
    title: "3. Courses Affected",
    badge: "Course Alignment Audit",
    category: "Curriculum Screening",
    headline: "Two Major Vocational Programs Scored with Urgent Alignment Deficits",
    narrative: "SkillBridge scanned the active course catalog and flagged 'Cloud Infrastructure & DevOps' (CRS-003, Alignment: 64/100) and 'Full-Stack Web Development' (CRS-002, Alignment: 78/100) for missing critical industry modules.",
    visualData: [
      { label: "CRS-003 Alignment", value: "64 / 100", subtext: "Update Required", color: "text-warning" },
      { label: "CRS-002 Alignment", value: "78 / 100", subtext: "Modernization Candidate", color: "text-warning" },
      { label: "Legacy Office Typing", value: "28 / 100", subtext: "Oversupplied (-51% Gap)", color: "text-critical" },
    ],
    systemActionTaken: "Triggered the automated Course Decision Engine: MODERNIZE CRS-003 and REDUCE SEATS in CRS-010.",
    evidenceQuote: "CRS-003 syllabus still taught manual FTP deployment and lacked Docker/Kubernetes entirely.",
    targetModuleRoute: "/courses",
    targetModuleLabel: "Inspect Course Alignment Tracker",
  },
  {
    stepNumber: 4,
    title: "4. Employer Requirements",
    badge: "Industry Consultation",
    category: "Employer Validation",
    headline: "48 Recruiters Validate Missing Competencies",
    narrative: "Direct survey telemetry from TCS, Infosys, Wipro, and L&T confirmed exact employer needs: 38 employers requested Kubernetes, 34 requested RAG pipelines, and 27 requested Terraform IaC.",
    visualData: [
      { label: "Surveyed Employers", value: "48 Enterprises", subtext: "Maharashtra Hiring Network", color: "text-info" },
      { label: "Kubernetes Requests", value: "38 Employers", subtext: "79.1% Recruiter Consensus", color: "text-positive" },
      { label: "Curriculum Approval", value: "78.4% Endorsed", subtext: "Proposed Upgrade Draft", color: "text-info" },
    ],
    systemActionTaken: "Incorporate employer validation feedback directly into syllabus modernization prompts.",
    evidenceQuote: "'Candidates need hands-on cluster debugging skills, not theoretical cloud slides.' — Infosys Lead Recruiter",
    targetModuleRoute: "/employers",
    targetModuleLabel: "View Employer Validation Network",
  },
  {
    stepNumber: 5,
    title: "5. AI Curriculum Recommendations",
    badge: "AI Syllabus Auditor",
    category: "Generative Modernization",
    headline: "Instant Module-by-Module Upgrade Plan Generated",
    narrative: "The AI Curriculum Advisor generated an upgraded syllabus for CRS-003 in 3 seconds: Add 24-hr Kubernetes Lab, Add 18-hr Terraform IaC Unit, Keep Cloud Fundamentals, and Remove 20 hours of manual server configs.",
    visualData: [
      { label: "Updated Alignment", value: "92 / 100", subtext: "Up from 64/100 (+28 pts)", color: "text-positive" },
      { label: "Lab Hours Added", value: "+42 Practical Hrs", subtext: "Virtual Cloud Sandbox", color: "text-info" },
      { label: "Recommended Credential", value: "CKA & AWS Arch", subtext: "Industry-recognized", color: "text-info" },
    ],
    systemActionTaken: "Exported accredited syllabus module specifications ready for State Board authorization.",
    evidenceQuote: "Estimated placement rate jump from 82% to 94% with upgraded Kubernetes coursework.",
    targetModuleRoute: "/curriculum-advisor",
    targetModuleLabel: "Run AI Curriculum Advisor",
  },
  {
    stepNumber: 6,
    title: "6. Seat Allocation Recommendation",
    badge: "What-If Simulator",
    category: "Capacity Optimization",
    headline: "Simulating +300 Modern Seats & -65% Legacy Typing Cut",
    narrative: "The Policy Simulator modeled a reallocation strategy: Expand Cloud (+150 seats) and GenAI (+150 seats) in Pune while reducing oversupplied Basic Typing by -450 seats. Deficit drops by 48% with net-zero state budget increase.",
    visualData: [
      { label: "Cloud & AI Seats", value: "+300 Seats", subtext: "Pune & Mumbai Centers", color: "text-positive" },
      { label: "Legacy Typing Seats", value: "-450 Seats", subtext: "Reallocate ₹28L Subsidy", color: "text-critical" },
      { label: "Projected Deficit", value: "Drops to 18%", subtext: "Down from 54% shortage", color: "text-info" },
    ],
    systemActionTaken: "Generated balanced district seat quota schedule.",
    evidenceQuote: "Reallocating redundant typing budgets covers 100% of the new cloud compute credits.",
    targetModuleRoute: "/skill-gaps",
    targetModuleLabel: "Test Policy Simulator",
  },
  {
    stepNumber: 7,
    title: "7. Trainer Requirement",
    badge: "Faculty Capacity",
    category: "Trainer Planning",
    headline: "27 State Instructors Scheduled for Industry Upskilling",
    narrative: "Identified a 7-instructor deficit for Pune Cloud courses and 4 for GenAI. Generated a 4-week industry-sponsored bootcamp blueprint with AWS and Google Cloud to certify existing polytechnic faculty.",
    visualData: [
      { label: "Trainers Required", value: "18 Instructors", subtext: "For Expanded Pune Cohort", color: "text-info" },
      { label: "Faculty Deficit", value: "7 Instructors", subtext: "Certified in Kubernetes/IaC", color: "text-warning" },
      { label: "Bootcamp Duration", value: "4 Weeks", subtext: "AWS & CKA Certified", color: "text-positive" },
    ],
    systemActionTaken: "Created Trainer Capacity Planner schedule with institutional quotas.",
    evidenceQuote: "Partnering with AWS Academy provides free instructor training vouchers for state educators.",
    targetModuleRoute: "/capacity-planner",
    targetModuleLabel: "Open Trainer Capacity Planner",
  },
  {
    stepNumber: 8,
    title: "8. Equipment & Lab Requirement",
    badge: "Infrastructure Planning",
    category: "Lab Upgrades",
    headline: "Deploying 4 Containerized Virtual Cloud Sandboxes in Pune",
    narrative: "Calculated exact infrastructure capex: ₹12.0 Lakhs for virtual Kubernetes cluster nodes and high-memory Linux workstations across 4 Pune government vocational institutes.",
    visualData: [
      { label: "Labs Upgraded", value: "4 Pune Centers", subtext: "Government ITIs", color: "text-info" },
      { label: "Estimated Capex", value: "₹12.0 Lakhs", subtext: "Funded via Seat Rebalancing", color: "text-positive" },
      { label: "Lab Readiness", value: "9 / 10 Score", subtext: "Up from 5/10", color: "text-info" },
    ],
    systemActionTaken: "Provisioned hardware and cloud credit budget breakdown.",
    evidenceQuote: "Cloud credits pool allows 500+ trainees to provision real AWS/K8s clusters simultaneously.",
    targetModuleRoute: "/capacity-planner",
    targetModuleLabel: "Inspect Equipment Planner",
  },
  {
    stepNumber: 9,
    title: "9. Projected Placement Improvement",
    badge: "Outcome Modeling",
    category: "Placement ROI",
    headline: "Projected 94% Placement & +₹2.2 LPA Graduate Salary Bump",
    narrative: "The mathematical forecasting engine projects Pune tech graduate placements will rise from 69% to 88.5%, with average starting salaries climbing from ₹4.8 LPA to ₹7.8 LPA.",
    visualData: [
      { label: "Baseline Placement", value: "69.0%", subtext: "Current Pune Average", color: "text-ink-muted" },
      { label: "Projected Placement", value: "88.5%", subtext: "+19.5% Improvement", color: "text-positive" },
      { label: "Recruiter Satisfaction", value: "89.0%", subtext: "Up from 74%", color: "text-info" },
    ],
    systemActionTaken: "Fed projected cohort outcomes into the Policy Decision Center.",
    evidenceQuote: "Verified historical data from CRS-001 showed an 89% placement rate following similar API modernizations.",
    targetModuleRoute: "/placement-analytics",
    targetModuleLabel: "View Placement Analytics",
  },
  {
    stepNumber: 10,
    title: "10. District Action Plan",
    badge: "Policy Decision Center",
    category: "Executive Governance",
    headline: "Pune District Strategic Training Dossier Approved",
    narrative: "SkillBridge summarizes all findings into a unified executive action plan ready for the Director of Vocational Training to sign off. The entire 10-step intelligence loop is complete and repeatable.",
    visualData: [
      { label: "Immediate Actions", value: "6 Interventions", subtext: "Fully Costed & Scheduled", color: "text-info" },
      { label: "District Dossier", value: "Pune Approved", subtext: "Exportable PDF Briefing", color: "text-positive" },
      { label: "Confidence Score", value: "94.2% AI Model", subtext: "High Evidence Backing", color: "text-info" },
    ],
    systemActionTaken: "Ready for one-click ministerial approval and district execution.",
    evidenceQuote: "A complete evidence-based decision pipeline delivered in under 3 minutes.",
    targetModuleRoute: "/policy-decisions",
    targetModuleLabel: "Go to Policy Decision Center",
  },
];

interface SihDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SihDemoModal({ isOpen, onClose }: SihDemoModalProps) {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const currentStep = SIH_DEMO_STEPS[activeStepIndex];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      titleId="demo-modal-title"
      maxWidthClass="max-w-4xl"
      className="!p-0 overflow-hidden flex flex-col justify-between"
    >
      {/* Top Header Bar */}
      <div className="bg-raised p-5 pr-14 border-b border-line flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-info-tint border border-info flex items-center justify-center shrink-0">
            <Rocket className="w-4 h-4 text-info" />
          </span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-info-tint text-info border border-info">
                SIH 2026 EVALUATION DEMO MODE
              </span>
              <span className="text-xs text-ink-faint">•</span>
              <span className="text-xs font-mono text-positive">Realistic Pune Scenario</span>
            </div>
            <h2 id="demo-modal-title" className="text-lg sm:text-xl font-black text-ink mt-0.5">
              SkillBridge AI — End-to-End Decision Walkthrough
            </h2>
          </div>
        </div>
      </div>

      {/* Step Indicator Timeline */}
      <div className="px-6 pt-4 pb-2 border-b border-line bg-canvas overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max pb-2">
          {SIH_DEMO_STEPS.map((s, idx) => {
            const isCurrent = idx === activeStepIndex;
            const isPast = idx < activeStepIndex;
            return (
              <button
                key={s.stepNumber}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 border ${
                  isCurrent
                    ? "bg-brand-500 text-brand-50 border-brand-500"
                    : isPast
                    ? "bg-positive-tint text-positive border-positive"
                    : "bg-surface text-ink-muted border-line hover:text-ink"
                }`}
              >
                <span className="inline-flex items-center">
                  {isPast ? <Check className="w-3.5 h-3.5" /> : s.stepNumber}
                </span>
                <span className="truncate max-w-[120px]">{s.title.split(". ")[1]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6 space-y-6 flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-bold text-info uppercase tracking-widest">
                STAGE {currentStep.stepNumber} OF 10
              </span>
              <span className="text-xs text-ink-faint">•</span>
              <span className="text-[11px] font-semibold bg-info-tint text-info border border-info px-2.5 py-0.5 rounded-full">
                {currentStep.badge}
              </span>
            </div>
            <h3 className="text-2xl font-black text-ink mt-1">
              {currentStep.headline}
            </h3>
          </div>
          <span className="text-xs font-mono text-ink-muted bg-canvas border border-line px-3 py-1 rounded-lg self-start sm:self-auto">
            Category: <strong className="text-ink">{currentStep.category}</strong>
          </span>
        </div>

        {/* Narrative Text */}
        <div className="p-4 rounded-2xl bg-canvas border border-line">
          <p className="text-sm text-ink-muted leading-relaxed font-normal">
            {currentStep.narrative}
          </p>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {currentStep.visualData.map((v, i) => (
            <div key={i} className="bg-canvas p-4 rounded-xl border border-line text-center">
              <span className="text-[11px] font-semibold text-ink-faint uppercase tracking-wider block">
                {v.label}
              </span>
              <p className={`text-2xl font-black font-mono mt-1 ${v.color || "text-ink"}`}>
                {v.value}
              </p>
              <span className="text-[11px] text-ink-faint font-mono mt-0.5 block">{v.subtext}</span>
            </div>
          ))}
        </div>

        {/* System Action & Evidence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-info-tint border border-info space-y-1">
            <span className="text-[11px] font-bold text-info uppercase tracking-wider block">
              <Zap className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" />SkillBridge Automated Action:
            </span>
            <p className="text-xs text-ink-muted leading-relaxed">
              {currentStep.systemActionTaken}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-positive-tint border border-positive space-y-1">
            <span className="text-[11px] font-bold text-positive uppercase tracking-wider block">
              <Search className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" />Verified Telemetry Evidence:
            </span>
            <p className="text-xs text-ink-muted leading-relaxed italic">
              &ldquo;{currentStep.evidenceQuote}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Footer Navigation Bar */}
      <div className="p-5 bg-canvas border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Link
            href={currentStep.targetModuleRoute}
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-info bg-info-tint border border-info hover:bg-brand-500 hover:text-brand-50 transition-colors flex items-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5" /> Open {currentStep.targetModuleLabel}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            type="button"
            disabled={activeStepIndex === 0}
            onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-ink-muted hover:text-ink border border-line hover:bg-raised disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            ← Previous Step
          </button>

          {activeStepIndex < SIH_DEMO_STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setActiveStepIndex((prev) => Math.min(SIH_DEMO_STEPS.length - 1, prev + 1))}
              className="btn-glow text-xs py-2.5 px-6 font-bold flex items-center gap-2"
            >
              <span>Next Step ({activeStepIndex + 2}/10)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="btn-glow text-xs py-2.5 px-6 font-bold flex items-center gap-2"
            >
              <Check className="w-3.5 h-3.5" /> Complete Demo Walkthrough
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
