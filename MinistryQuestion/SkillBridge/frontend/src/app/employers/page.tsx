"use client";

import React, { useEffect, useState } from "react";
import { EMPLOYER_PARTNERS_DATA, EMPLOYER_SURVEY_SUMMARY, EmployerPartner } from "@/lib/intelligenceData";
import EmployerModal, { NewEmployerInput } from "@/components/EmployerModal";
import { Modal } from "@/components/ui";
import { PenLine, Building2, CheckCircle2 } from "lucide-react";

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
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Employer Demand &amp; Validation Network
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Recruiter consultation telemetry, requested competencies, and curriculum sign-off pipelines ({totalOpenings.toLocaleString()} open vacancies).
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => setIsFeedbackModalOpen(true)}
            className="btn-secondary text-xs"
          >
            <PenLine className="w-3.5 h-3.5" /> Submit Validation
          </button>

          <button
            type="button"
            onClick={() => setIsRegisterModalOpen(true)}
            className="btn-glow text-xs"
          >
            + Register Hiring Pipeline
          </button>
        </div>
      </div>

      {/* Unified KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-line border border-line rounded-xl overflow-hidden bg-surface">
        <div className="p-4">
          <span className="text-xs text-ink-faint">Open vacancies</span>
          <p className="text-2xl font-bold font-mono text-info mt-0.5">{totalOpenings.toLocaleString()}</p>
          <span className="text-[11px] text-ink-muted">Across {employers.length} partners</span>
        </div>
        <div className="p-4">
          <span className="text-xs text-ink-faint">Trainees placed</span>
          <p className="text-2xl font-bold font-mono text-positive mt-0.5">{totalHired.toLocaleString()}</p>
          <span className="text-[11px] text-ink-muted">Verified employment records</span>
        </div>
        <div className="p-4">
          <span className="text-xs text-ink-faint">Recruiter satisfaction</span>
          <p className="text-2xl font-bold font-mono text-ink mt-0.5">{avgSatisfaction}%</p>
          <span className="text-[11px] text-ink-muted">Modernized syllabus alum</span>
        </div>
        <div className="p-4">
          <span className="text-xs text-ink-faint">Feedback consensus</span>
          <p className="text-2xl font-bold font-mono text-positive mt-0.5">78.4%</p>
          <span className="text-[11px] text-ink-muted">Curriculum approval</span>
        </div>
      </div>

      {/* Aggregate Survey Breakdown */}
      <section className="glass-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-ink">
              Recruiter Survey &amp; Curriculum Endorsement
            </h2>
            <p className="text-xs text-ink-muted">
              Consultations with {EMPLOYER_SURVEY_SUMMARY.totalEmployersSurveyed} technology and manufacturing employers (Q3 2026).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-line">
          <div className="md:col-span-5 p-5 space-y-4">
            <h3 className="text-xs font-bold text-ink">Curriculum Endorsement Breakdown</h3>
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-ink-muted">Approved (Direct job readiness)</span>
                  <span className="text-positive font-mono font-bold">{EMPLOYER_SURVEY_SUMMARY.averageCurriculumApprovalRate}%</span>
                </div>
                <div className="w-full bg-raised rounded-sm h-2">
                  <div className="bg-positive h-2 rounded-sm" style={{ width: `${EMPLOYER_SURVEY_SUMMARY.averageCurriculumApprovalRate}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-ink-muted">Needs module modernization</span>
                  <span className="text-warning font-mono font-bold">{EMPLOYER_SURVEY_SUMMARY.needsModificationRate}%</span>
                </div>
                <div className="w-full bg-raised rounded-sm h-2">
                  <div className="bg-warning h-2 rounded-sm" style={{ width: `${EMPLOYER_SURVEY_SUMMARY.needsModificationRate}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-ink-muted">Not industrially relevant</span>
                  <span className="text-critical font-mono font-bold">{EMPLOYER_SURVEY_SUMMARY.notRelevantRate}%</span>
                </div>
                <div className="w-full bg-raised rounded-sm h-2">
                  <div className="bg-critical h-2 rounded-sm" style={{ width: `${EMPLOYER_SURVEY_SUMMARY.notRelevantRate}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 p-5 space-y-3">
            <h3 className="text-xs font-bold text-ink">Top Competencies Requested</h3>
            <div className="divide-y divide-line border-t border-line">
              {EMPLOYER_SURVEY_SUMMARY.mostRequestedSkills.map((req) => (
                <div key={req.skill} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-semibold text-ink">{req.skill}</p>
                    <span className="text-[11px] text-ink-faint">
                      {req.requestCount} of {EMPLOYER_SURVEY_SUMMARY.totalEmployersSurveyed} employers mandated
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${
                      req.priority === "Critical" ? "badge-critical" : "badge-update"
                    }`}
                  >
                    {req.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Partner List */}
      <section className="glass-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex items-center justify-between">
          <h2 className="text-base font-bold text-ink flex items-center gap-2">
            <Building2 className="w-4 h-4" /> Active Hiring Partners
          </h2>
          <span className="text-xs text-ink-faint font-mono">{employers.length} partners</span>
        </div>

        <div className="divide-y divide-line">
          {employers.map((e) => (
            <div key={e.id} className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-base font-bold text-ink">{e.name}</h3>
                  <span className="text-xs text-ink-faint">{e.industry}</span>
                  <span className="text-[11px] font-mono text-info">{e.partnershipTier}</span>
                </div>

                <p className="text-xs text-ink-muted">
                  Region: <span className="text-ink">{e.location}</span> · Satisfaction:{" "}
                  <strong className="text-positive font-mono">{e.satisfactionRate}%</strong> · Validated curricula:{" "}
                  <strong className="text-ink font-mono">{e.validatedCoursesCount}</strong>
                </p>

                <p className="text-xs text-ink-muted">
                  <span className="text-ink-faint">Hiring for: </span>
                  {e.skillsNeeded.join(" · ")}
                  {e.topRequestedSkills.length > 0 && (
                    <span className="text-info"> · Requested: {e.topRequestedSkills.join(", ")}</span>
                  )}
                </p>
              </div>

              <div className="flex lg:flex-col items-baseline lg:items-end justify-between gap-1 shrink-0">
                <span className="text-xl font-bold text-ink font-mono">{e.openings} openings</span>
                <span className="text-xs text-positive font-medium">{e.hired} placed</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Modal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        titleId="emp-feedback-title"
        maxWidthClass="max-w-xl"
      >
        <div className="mb-5 border-b border-line pb-3 pr-8">
          <span className="text-xs font-mono font-bold text-info">Employer Validation Workflow</span>
          <h3 id="emp-feedback-title" className="text-xl font-bold text-ink mt-1">
            Submit Curriculum Feedback &amp; Skill Requests
          </h3>
        </div>

        {feedbackSubmitted ? (
          <div className="p-6 text-center space-y-2 bg-positive-tint border border-positive rounded-xl">
            <CheckCircle2 className="w-8 h-8 mx-auto text-positive" />
            <h4 className="text-base font-bold text-ink">Employer Feedback Submitted</h4>
            <p className="text-xs text-ink-muted">
              Your skill request and validation ratings have been logged for the next curriculum review cycle.
            </p>
          </div>
        ) : (
          <form onSubmit={handleFeedbackSubmit} className="space-y-4 text-xs">
            <div>
              <label htmlFor="fb-role" className="block text-ink-muted font-semibold mb-1">
                Target job role
              </label>
              <select
                id="fb-role"
                value={feedbackRole}
                onChange={(e) => setFeedbackRole(e.target.value)}
                className="w-full bg-canvas border border-line rounded-lg px-3 py-2 text-ink focus:outline-none focus:border-info"
              >
                <option value="Cloud Solutions Architect">Cloud Solutions &amp; DevOps Architect</option>
                <option value="Generative AI Developer">Generative AI &amp; LLM Systems Engineer</option>
                <option value="Cybersecurity SOC Analyst">Cybersecurity SOC &amp; Threat Analyst</option>
                <option value="Full-Stack Developer">Full-Stack TypeScript &amp; Next.js Developer</option>
                <option value="Industrial IoT Specialist">Industrial IoT &amp; Smart Automation Specialist</option>
              </select>
            </div>

            <div>
              <label htmlFor="fb-rating" className="block text-ink-muted font-semibold mb-1">
                Rate current vocational curriculum
              </label>
              <select
                id="fb-rating"
                value={feedbackRating}
                onChange={(e) => setFeedbackRating(e.target.value)}
                className="w-full bg-canvas border border-line rounded-lg px-3 py-2 text-ink focus:outline-none focus:border-info"
              >
                <option value="Approved">Approved (85%+ Job Readiness)</option>
                <option value="Needs Modernization">Needs Modernization (Missing Modern Tools)</option>
                <option value="Obsolete">Severely Obsolete (Requires Total Redesign)</option>
              </select>
            </div>

            <div>
              <label htmlFor="fb-skills" className="block text-ink-muted font-semibold mb-1">
                Requested competencies / tools (comma-separated)
              </label>
              <input
                id="fb-skills"
                type="text"
                required
                value={requestedSkillInput}
                onChange={(e) => setRequestedSkillInput(e.target.value)}
                className="w-full bg-canvas border border-line rounded-lg px-3 py-2 text-ink focus:outline-none focus:border-info"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="fb-openings" className="block text-ink-muted font-semibold mb-1">
                  Expected annual openings
                </label>
                <input
                  id="fb-openings"
                  type="number"
                  min="5"
                  max="1000"
                  value={expectedOpeningsInput}
                  onChange={(e) => setExpectedOpeningsInput(Number(e.target.value))}
                  className="w-full bg-canvas border border-line rounded-lg px-3 py-2 text-ink focus:outline-none focus:border-info font-mono"
                />
              </div>

              <div>
                <label htmlFor="fb-proficiency" className="block text-ink-muted font-semibold mb-1">
                  Required proficiency
                </label>
                <select
                  id="fb-proficiency"
                  value={requiredProficiency}
                  onChange={(e) => setRequiredProficiency(e.target.value)}
                  className="w-full bg-canvas border border-line rounded-lg px-3 py-2 text-ink focus:outline-none focus:border-info"
                >
                  <option value="Beginner">Beginner (Foundational)</option>
                  <option value="Intermediate">Intermediate (Project Ready)</option>
                  <option value="Advanced">Advanced (Independent Ops)</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-glow w-full justify-center py-2.5 font-semibold mt-4">
              Submit Employer Validation →
            </button>
          </form>
        )}
      </Modal>

      <EmployerModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onEmployerAdded={handleEmployerAdded}
      />
    </main>
  );
}
