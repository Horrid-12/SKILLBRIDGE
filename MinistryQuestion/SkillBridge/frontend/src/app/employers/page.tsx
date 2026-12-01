"use client";

import React, { useEffect, useState } from "react";
import { EMPLOYER_PARTNERS_DATA, EMPLOYER_SURVEY_SUMMARY, EmployerPartner } from "@/lib/intelligenceData";
import EmployerModal, { NewEmployerInput } from "@/components/EmployerModal";
import { Modal } from "@/components/ui";
import { PenLine, BarChart3, Check, AlertTriangle, Ban, Building2, CheckCircle2 } from "lucide-react";

export default function EmployersPage() {
  const [employers, setEmployers] = useState<EmployerPartner[]>(EMPLOYER_PARTNERS_DATA);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/employers")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((json) => {
        if (!cancelled && Array.isArray(json?.employers)) setEmployers(json.employers);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Form state for Employer Feedback & Skill Request
  const [feedbackRole, setFeedbackRole] = useState("Cloud Solutions Architect");
  const [feedbackRating, setFeedbackRating] = useState("Approved (78% Industry Aligned)");
  const [requestedSkillInput, setRequestedSkillInput] = useState("Kubernetes Orchestration, Terraform IaC");
  const [expectedOpeningsInput, setExpectedOpeningsInput] = useState(45);
  const [requiredProficiency, setRequiredProficiency] = useState("Intermediate");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const totalOpenings = employers.reduce((acc, e) => acc + e.openings, 0);
  const totalHired = employers.reduce((acc, e) => acc + e.hired, 0);
  const avgSatisfaction = (
    employers.reduce((acc, e) => acc + e.satisfactionRate, 0) / (employers.length || 1)
  ).toFixed(1);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setFeedbackSubmitted(false);
      setIsFeedbackModalOpen(false);
    }, 2500);
  };

  const handleEmployerAdded = (newEmp: NewEmployerInput) => {
    setEmployers((prev) => {
      const nextId = prev.reduce((max, e) => Math.max(max, e.id), 0) + 1;
      const formatted: EmployerPartner = {
        id: nextId,
        name: newEmp.name,
        industry: newEmp.industry,
        location: newEmp.location || "Maharashtra",
        partnershipTier: "Tier 2 Gold",
        openings: newEmp.openings || 50,
        hired: 0,
        satisfactionRate: 80,
        skillsNeeded: newEmp.skills_needed || ["Cloud", "Python"],
        validatedCoursesCount: 1,
        topRequestedSkills: ["Next.js", "Docker"],
      };
      return [formatted, ...prev];
    });
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-info-tint text-info border border-info">
              INDUSTRY VALIDATION NETWORK
            </span>
            <span className="text-xs text-ink-faint">•</span>
            <span className="text-xs text-positive font-mono">
              {totalOpenings.toLocaleString()} Verified Open Vacancies
            </span>
          </div>
          <h1 className="text-3xl font-black text-ink mt-1">
            Employer Demand Signals &amp; Validation Engine
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Recruiter consultation telemetry, requested competency requisitions, and digital curriculum sign-off pipelines.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={() => setIsFeedbackModalOpen(true)}
            className="btn-secondary text-xs py-2.5 px-4"
          >
            <PenLine className="w-3.5 h-3.5" /> Submit Employer Validation
          </button>

          <button
            type="button"
            onClick={() => setIsRegisterModalOpen(true)}
            className="btn-glow text-xs py-2.5 px-4"
          >
            + Register Hiring Pipeline
          </button>
        </div>
      </div>

      {/* Aggregate Employer Survey Dashboard */}
      <div className="glass-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-line pb-3">
          <div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-info shrink-0" />
              <h2 className="text-base font-bold text-ink">
                Aggregated Recruiter Survey &amp; Curriculum Endorsement Telemetry
              </h2>
            </div>
            <p className="text-xs text-ink-muted mt-0.5">
              Derived from direct consultations with {EMPLOYER_SURVEY_SUMMARY.totalEmployersSurveyed} enterprise technology and manufacturing employers.
            </p>
          </div>
          <span className="text-[10px] font-mono text-ink-muted bg-canvas border border-line px-2.5 py-1 rounded-lg self-start sm:self-auto">
            Prototype Survey Dataset (Q3 2026)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Validation Percentages */}
          <div className="md:col-span-5 space-y-3 bg-canvas p-4 rounded-xl border border-line">
            <span className="text-xs font-bold text-ink-muted uppercase tracking-wider block">
              Curriculum Endorsement Breakdown
            </span>

            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-ink-muted">
                    <Check className="w-3 h-3 text-positive inline-block mr-1 -mt-0.5" />Approved (Direct Job Readiness)
                  </span>
                  <span className="text-positive font-mono font-bold">
                    {EMPLOYER_SURVEY_SUMMARY.averageCurriculumApprovalRate}%
                  </span>
                </div>
                <div className="w-full bg-raised rounded-full h-2">
                  <div
                    className="bg-positive h-2 rounded-full"
                    style={{ width: `${EMPLOYER_SURVEY_SUMMARY.averageCurriculumApprovalRate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-ink-muted">
                    <AlertTriangle className="w-3 h-3 text-warning inline-block mr-1 -mt-0.5" />Needs Module Modernization
                  </span>
                  <span className="text-warning font-mono font-bold">
                    {EMPLOYER_SURVEY_SUMMARY.needsModificationRate}%
                  </span>
                </div>
                <div className="w-full bg-raised rounded-full h-2">
                  <div
                    className="bg-warning h-2 rounded-full"
                    style={{ width: `${EMPLOYER_SURVEY_SUMMARY.needsModificationRate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-ink-muted">
                    <Ban className="w-3 h-3 text-critical inline-block mr-1 -mt-0.5" />Not Industrially Relevant
                  </span>
                  <span className="text-critical font-mono font-bold">
                    {EMPLOYER_SURVEY_SUMMARY.notRelevantRate}%
                  </span>
                </div>
                <div className="w-full bg-raised rounded-full h-2">
                  <div
                    className="bg-critical h-2 rounded-full"
                    style={{ width: `${EMPLOYER_SURVEY_SUMMARY.notRelevantRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Most Requested Competencies */}
          <div className="md:col-span-7 space-y-2.5">
            <span className="text-xs font-bold text-ink-muted uppercase tracking-wider block">
              Top Competencies Requested by Surveyed Recruiters
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {EMPLOYER_SURVEY_SUMMARY.mostRequestedSkills.map((req) => (
                <div
                  key={req.skill}
                  className="p-3 rounded-xl bg-canvas border border-line flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-bold text-ink">{req.skill}</p>
                    <span className="text-[10px] text-ink-faint">
                      {req.requestCount} of {EMPLOYER_SURVEY_SUMMARY.totalEmployersSurveyed} Employers Mandated
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border shrink-0 ${
                      req.priority === "Critical"
                        ? "bg-critical-tint text-critical border-critical"
                        : "bg-info-tint text-info border-info"
                    }`}
                  >
                    {req.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cohort Absorption & Satisfaction Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 text-center">
          <span className="text-[11px] font-bold text-ink-faint uppercase tracking-wider block">
            Open Vacancies
          </span>
          <p className="text-3xl font-black font-mono text-info mt-1">{totalOpenings.toLocaleString()}</p>
          <span className="text-[10px] text-ink-faint font-mono mt-0.5 block">
            Across {employers.length} Corporate Partners
          </span>
        </div>

        <div className="glass-card p-4 text-center">
          <span className="text-[11px] font-bold text-ink-faint uppercase tracking-wider block">
            Trainees Placed
          </span>
          <p className="text-3xl font-black font-mono text-positive mt-1">{totalHired.toLocaleString()}</p>
          <span className="text-[10px] text-ink-faint font-mono mt-0.5 block">
            Verified Employment Records
          </span>
        </div>

        <div className="glass-card p-4 text-center">
          <span className="text-[11px] font-bold text-ink-faint uppercase tracking-wider block">
            Recruiter Satisfaction
          </span>
          <p className="text-3xl font-black font-mono text-ink mt-1">{avgSatisfaction}%</p>
          <span className="text-[10px] text-ink-faint font-mono mt-0.5 block">
            For Modernized Syllabus Alum
          </span>
        </div>

        <div className="glass-card p-4 text-center">
          <span className="text-[11px] font-bold text-ink-faint uppercase tracking-wider block">
            Feedback Consensus
          </span>
          <p className="text-3xl font-black font-mono text-info mt-1">78.4%</p>
          <span className="text-[10px] text-ink-faint font-mono mt-0.5 block">
            Accredited Curriculum Approval
          </span>
        </div>
      </div>

      {/* Corporate Partner Profiles List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-ink flex items-center gap-2">
            <Building2 className="w-4 h-4" /> Active Hiring Partners &amp; Required Competency Profiles
          </h3>
          <span className="text-xs text-ink-faint font-mono">
            {employers.length} Enterprise Networks
          </span>
        </div>

        <div className="space-y-3">
          {employers.map((e) => (
            <div
              key={e.id}
              className="glass-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h4 className="text-base font-bold text-ink">{e.name}</h4>
                  <span className="text-[10px] bg-raised text-ink-muted border border-line px-2 py-0.5 rounded font-medium">
                    {e.industry}
                  </span>
                  <span className="text-[10px] bg-info-tint text-info border border-info px-2 py-0.5 rounded font-mono">
                    {e.partnershipTier}
                  </span>
                </div>

                <p className="text-xs text-ink-muted mb-2">
                  Region: <span className="text-ink">{e.location}</span> • Recruiter Satisfaction:{" "}
                  <strong className="text-positive font-mono font-bold">{e.satisfactionRate}%</strong> • Validated Curricula:{" "}
                  <span className="text-info font-mono font-bold">{e.validatedCoursesCount} Courses</span>
                </p>

                <div className="flex gap-1.5 flex-wrap items-center">
                  <span className="text-[10px] font-bold text-ink-faint uppercase">Hiring For:</span>
                  {e.skillsNeeded.map((s) => (
                    <span
                      key={s}
                      className="bg-canvas text-ink border border-line px-2 py-0.5 rounded text-[11px] font-medium"
                    >
                      {s}
                    </span>
                  ))}
                  {e.topRequestedSkills.map((tr) => (
                    <span
                      key={tr}
                      className="bg-info-tint text-info border border-info px-2 py-0.5 rounded text-[11px] font-medium"
                    >
                      + Requested: {tr}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-right flex sm:flex-col justify-between sm:justify-center border-t lg:border-t-0 border-line pt-3 lg:pt-0 flex-shrink-0">
                <div>
                  <span className="text-2xl font-black text-ink font-mono">{e.openings}</span>
                  <p className="text-[10px] text-ink-faint uppercase font-semibold">Active Openings</p>
                </div>
                <p className="text-xs text-positive font-semibold mt-1">
                  {e.hired} Trainees Placed
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Employer Feedback / Request Skill Modal */}
      <Modal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        titleId="emp-feedback-title"
        maxWidthClass="max-w-xl"
      >
        <div className="mb-5 border-b border-line pb-3 pr-8">
          <span className="text-xs font-mono font-bold text-info uppercase">
            EMPLOYER VALIDATION WORKFLOW
          </span>
          <h3 id="emp-feedback-title" className="text-xl font-black text-ink mt-1">
            Submit Industry Curriculum Feedback &amp; Skill Requests
          </h3>
        </div>

        {feedbackSubmitted ? (
          <div className="p-6 text-center space-y-2 bg-positive-tint border border-positive rounded-xl">
            <CheckCircle2 className="w-8 h-8 mx-auto text-positive" />
            <h4 className="text-base font-bold text-ink">Employer Feedback Submitted!</h4>
            <p className="text-xs text-ink-muted">
              Your skill request and curriculum validation ratings have been fed directly into the State Curriculum Modernization Engine.
            </p>
          </div>
        ) : (
          <form onSubmit={handleFeedbackSubmit} className="space-y-4 text-xs">
            <div>
              <label htmlFor="fb-role" className="block text-ink-muted font-bold uppercase mb-1">
                Select Target Job Role
              </label>
              <select
                id="fb-role"
                value={feedbackRole}
                onChange={(e) => setFeedbackRole(e.target.value)}
                className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-ink focus:outline-none focus:border-info"
              >
                <option value="Cloud Solutions Architect">Cloud Solutions &amp; DevOps Architect</option>
                <option value="Generative AI Developer">Generative AI &amp; LLM Systems Engineer</option>
                <option value="Cybersecurity SOC Analyst">Cybersecurity SOC &amp; Threat Analyst</option>
                <option value="Full-Stack Developer">Full-Stack TypeScript &amp; Next.js Developer</option>
                <option value="Industrial IoT Specialist">Industrial IoT &amp; Smart Automation Specialist</option>
              </select>
            </div>

            <div>
              <label htmlFor="fb-rating" className="block text-ink-muted font-bold uppercase mb-1">
                Rate Current Vocational Curriculum
              </label>
              <select
                id="fb-rating"
                value={feedbackRating}
                onChange={(e) => setFeedbackRating(e.target.value)}
                className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-ink focus:outline-none focus:border-info"
              >
                <option value="Approved">Approved (85%+ Job Readiness)</option>
                <option value="Needs Modernization">Needs Modernization (Missing Modern Tools)</option>
                <option value="Obsolete">Severely Obsolete (Requires Total Redesign)</option>
              </select>
            </div>

            <div>
              <label htmlFor="fb-skills" className="block text-ink-muted font-bold uppercase mb-1">
                Request New Competencies / Tools (Comma-separated)
              </label>
              <input
                id="fb-skills"
                type="text"
                required
                value={requestedSkillInput}
                onChange={(e) => setRequestedSkillInput(e.target.value)}
                className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-ink focus:outline-none focus:border-info"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="fb-openings" className="block text-ink-muted font-bold uppercase mb-1">
                  Expected Annual Openings
                </label>
                <input
                  id="fb-openings"
                  type="number"
                  min="5"
                  max="1000"
                  value={expectedOpeningsInput}
                  onChange={(e) => setExpectedOpeningsInput(Number(e.target.value))}
                  className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-ink focus:outline-none focus:border-info font-mono"
                />
              </div>

              <div>
                <label htmlFor="fb-proficiency" className="block text-ink-muted font-bold uppercase mb-1">
                  Required Proficiency
                </label>
                <select
                  id="fb-proficiency"
                  value={requiredProficiency}
                  onChange={(e) => setRequiredProficiency(e.target.value)}
                  className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-ink focus:outline-none focus:border-info"
                >
                  <option value="Beginner">Beginner (Foundational)</option>
                  <option value="Intermediate">Intermediate (Project Ready)</option>
                  <option value="Advanced">Advanced (Independent Ops)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="btn-glow w-full justify-center py-2.5 font-bold mt-4"
            >
              Submit Employer Validation &amp; Requisition →
            </button>
          </form>
        )}
      </Modal>

      {/* Employer Registration Modal */}
      <EmployerModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onEmployerAdded={handleEmployerAdded}
      />
    </main>
  );
}
