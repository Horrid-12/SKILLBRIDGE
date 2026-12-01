"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CAREER_PATHWAYS_DATA, CareerPathway } from "@/lib/intelligenceData";
import { Bot, Check, AlertTriangle, Map, FlaskConical } from "lucide-react";

export default function CareerPathwaysPage() {
  const [selectedPathway, setSelectedPathway] = useState<CareerPathway>(CAREER_PATHWAYS_DATA[0]);
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-info-tint text-info border border-info">
              CAREER INTELLIGENCE PIPELINE
            </span>
            <span className="text-xs text-ink-faint">•</span>
            <span className="text-xs text-positive font-mono">
              Job Role → Skill → Course Mapping
            </span>
          </div>
          <h1 className="text-3xl font-black text-ink mt-1">
            Career Pathways & Learning Roadmap
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Transparent industry progression maps connecting high-growth corporate roles to verified state courses and structured 8-stage curricula.
          </p>
        </div>

        <Link
          href="/curriculum-advisor"
          className="btn-glow text-xs py-2.5 px-4 self-start sm:self-auto"
        >
          <span className="inline-flex items-center gap-1.5"><Bot className="w-3.5 h-3.5" /> AI Syllabus Auditor</span>
        </Link>
      </div>

      {/* Target Job Role Selector */}
      <div className="glass-card p-4 space-y-2">
        <span className="text-xs font-bold text-ink-faint uppercase tracking-wider block">
          Select Target Industrial Career Pathway:
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {CAREER_PATHWAYS_DATA.map((p) => {
            const isSelected = selectedPathway.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedPathway(p);
                  setActiveStep(1);
                }}
                className={`text-left p-4 rounded-xl border transition-colors ${
                  isSelected
                    ? "bg-info-tint border-info shadow-lg"
                    : "bg-canvas border-line hover:border-info hover:bg-raised"
                }`}
              >
                <span className="text-[10px] font-mono text-info font-semibold uppercase">
                  {p.industrySector}
                </span>
                <h3 className="text-sm font-bold text-ink mt-1 mb-2">{p.roleTitle}</h3>
                <div className="flex items-center justify-between text-[11px] font-mono border-t border-line pt-2 text-ink-muted">
                  <span className="text-positive font-bold">{p.averageSalary}</span>
                  <span className="text-info font-semibold">{p.growthVelocity}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Required Skills + Mapped Courses (Left 5 cols) vs 8-Stage Learning Path (Right 7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Skills & Course Alignment */}
        <div className="lg:col-span-5 space-y-6">
          {/* Role Summary Card */}
          <div className="glass-card p-5 border-info">
            <div className="flex items-center justify-between border-b border-line pb-3 mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase bg-info-tint text-info px-2 py-0.5 rounded border border-info">
                  ROLE PROFILE
                </span>
                <h2 className="text-xl font-black text-ink mt-1">
                  {selectedPathway.roleTitle}
                </h2>
              </div>
              <div className="text-right">
                <span className="text-lg font-black text-positive">{selectedPathway.averageSalary}</span>
                <p className="text-[10px] text-ink-faint">Avg Benchmark</p>
              </div>
            </div>

            {/* Required Skills Matrix */}
            <div className="space-y-3 mb-5">
              <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider">
                Mandatory Industry Competencies
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedPathway.requiredSkills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-canvas text-ink-muted border border-line px-2.5 py-1 rounded-lg text-xs font-medium"
                  >
                    <Check className="w-3 h-3 inline-block mr-1 -mt-0.5" />{skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Mapped State Courses */}
            <div className="space-y-3 mb-5">
              <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider">
                Mapped State Vocational Curricula
              </h4>
              <div className="space-y-2">
                {selectedPathway.mappedCourses.map((mc) => (
                  <div
                    key={mc.courseCode}
                    className="p-3 rounded-xl bg-canvas border border-line flex items-center justify-between"
                  >
                    <div>
                      <p className="text-xs font-bold text-ink">{mc.courseName}</p>
                      <span className="text-[10px] font-mono text-ink-faint">{mc.courseCode}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-info">
                        {mc.coveragePercent}%
                      </span>
                      <p className="text-[10px] text-ink-faint">Coverage</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detected Skill Deficits */}
            <div className="p-4 rounded-xl bg-critical-tint border border-critical space-y-2">
              <h4 className="text-xs font-bold text-critical uppercase tracking-wider">
                <AlertTriangle className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" />Critical Mismatch Deficits
              </h4>
              <div className="space-y-2 text-xs">
                {selectedPathway.skillGaps.map((sg) => (
                  <div key={sg.skill} className="border-b border-critical/30 pb-1.5 last:border-b-0">
                    <div className="flex items-center justify-between">
                      <strong className="text-ink">{sg.skill}</strong>
                      <span className="text-[10px] font-mono bg-critical-tint text-critical px-1.5 py-0.5 rounded border border-critical">
                        {sg.severity}
                      </span>
                    </div>
                    <p className="text-[11px] text-ink-muted mt-0.5">{sg.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 8-Stage Step-by-Step Learning Path */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4 border-b border-line pb-3">
              <div>
                <h3 className="text-base font-bold text-ink flex items-center gap-2">
                  <Map className="w-4 h-4" /> Recommended 8-Stage Progressive Learning Path
                </h3>
                <p className="text-xs text-ink-muted">
                  Step-by-step modular progression from fundamentals to enterprise capstone.
                </p>
              </div>
              <span className="text-[11px] font-mono text-ink-muted bg-canvas px-3 py-1 rounded-lg border border-line">
                Total Duration: ~28 Weeks
              </span>
            </div>

            {/* Steps Vertical Timeline */}
            <div className="space-y-3">
              {selectedPathway.learningPathStages.map((stage) => {
                const isCurrent = stage.step === activeStep;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStep(stage.step)}
                    aria-pressed={isCurrent}
                    className={`w-full text-left p-4 rounded-xl border transition-colors ${
                      isCurrent
                        ? "bg-info-tint border-info"
                        : "bg-canvas border-line hover:border-info"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-6 h-6 rounded-full text-xs font-mono font-bold flex items-center justify-center ${
                            isCurrent ? "bg-brand-500 text-brand-50" : "bg-raised text-ink-muted border border-line"
                          }`}
                        >
                          {stage.step}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-ink">
                          {stage.title}
                        </h4>
                      </div>
                      <span className="text-[10px] font-mono text-ink-muted bg-raised px-2 py-0.5 rounded border border-line">
                        {stage.durationWeeks} Weeks
                      </span>
                    </div>

                    <div className="pl-8 space-y-1.5">
                      <div className="flex flex-wrap gap-1">
                        {stage.skillsCovered.map((sc) => (
                          <span
                            key={sc}
                            className="bg-raised text-ink-muted text-[10px] font-mono px-2 py-0.5 rounded border border-line"
                          >
                            {sc}
                          </span>
                        ))}
                      </div>

                      <div className="text-[11px] text-positive font-medium pt-1 flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1"><FlaskConical className="w-3.5 h-3.5" /> Practical Project:</span>
                        <span className="text-ink-muted">{stage.practicalProject}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
