"use client";

import React, { useEffect, useState } from "react";
import SkillGapBar from "@/components/SkillGapBar";
import CurriculumSimulator from "@/components/CurriculumSimulator";
import { SKILL_INTELLIGENCE_DATA, type SkillItem } from "@/lib/intelligenceData";
import { Zap, Target } from "lucide-react";

export default function SkillGapsPage() {
  const [skills, setSkills] = useState<SkillItem[]>(SKILL_INTELLIGENCE_DATA);
  const [activeTab, setActiveTab] = useState<"simulator" | "radar">("simulator");
  const [selectedSeverity, setSelectedSeverity] = useState("All");
  const [simulateSkillId, setSimulateSkillId] = useState<number | null>(null);

  const openSimulator = (skillId: number) => {
    setSimulateSkillId(skillId);
    setActiveTab("simulator");
  };

  useEffect(() => {
    let cancelled = false;
    fetch("/api/skill-gaps")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((json) => {
        if (!cancelled && Array.isArray(json?.skill_gaps)) setSkills(json.skill_gaps);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const skillGaps = skills.map((s) => ({
    id: s.id,
    skill: s.skill,
    demand: s.demandScore,
    supply: s.supplyScore,
    gap: s.gap,
    severity: s.priority === "CRITICAL" ? "Critical" : s.priority === "HIGH" ? "High" : s.priority === "MEDIUM" ? "Medium" : "Oversupplied",
    courses_count: s.mappedCourses.length,
    recommendation: s.evidenceText,
    growth_rate: s.growthRate,
    target_roles: s.targetRoles,
  }));

  const filteredGaps = skillGaps.filter(
    (g) => selectedSeverity === "All" || g.severity === selectedSeverity
  );

  const criticalCount = skillGaps.filter((g) => g.severity === "Critical").length;
  const highCount = skillGaps.filter((g) => g.severity === "High").length;
  const mediumCount = skillGaps.filter((g) => g.severity === "Medium").length;
  const oversuppliedCount = skillGaps.filter((g) => g.severity === "Oversupplied").length;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Skill Gap Radar &amp; Policy Simulator
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Model the systemic outcome of expanding seats, certifying trainers, and cutting oversupplied tracks.
          </p>
        </div>

        <div className="bg-surface border border-line rounded-lg p-1 inline-flex items-center text-xs self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab("simulator")}
            className={`px-3.5 py-1.5 rounded-md font-semibold transition-colors inline-flex items-center gap-1.5 ${
              activeTab === "simulator"
                ? "bg-brand-500 text-brand-50"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <Zap className="w-3.5 h-3.5" /> What-If Simulator
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("radar")}
            className={`px-3.5 py-1.5 rounded-md font-semibold transition-colors inline-flex items-center gap-1.5 ${
              activeTab === "radar"
                ? "bg-brand-500 text-brand-50"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <Target className="w-3.5 h-3.5" /> Deficit List
          </button>
        </div>
      </div>

      {/* Unified Severity Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-line border border-line rounded-xl overflow-hidden bg-surface">
        <div className="p-4">
          <span className="text-xs text-ink-faint">Critical deficits (&gt;50%)</span>
          <p className="text-2xl font-bold font-mono text-critical mt-0.5">{criticalCount}</p>
        </div>
        <div className="p-4">
          <span className="text-xs text-ink-faint">High gaps (30%–50%)</span>
          <p className="text-2xl font-bold font-mono text-warning mt-0.5">{highCount}</p>
        </div>
        <div className="p-4">
          <span className="text-xs text-ink-faint">Moderate gaps (15%–30%)</span>
          <p className="text-2xl font-bold font-mono text-ink mt-0.5">{mediumCount}</p>
        </div>
        <div className="p-4">
          <span className="text-xs text-ink-faint">Oversupplied tracks</span>
          <p className="text-2xl font-bold font-mono text-info mt-0.5">{oversuppliedCount}</p>
        </div>
      </div>

      {activeTab === "simulator" ? (
        <CurriculumSimulator skillGaps={skills} defaultSkillId={simulateSkillId ?? undefined} />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <span className="text-xs font-medium text-ink-muted">Filter by deficit severity</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {["All", "Critical", "High", "Medium", "Oversupplied"].map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setSelectedSeverity(sev)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors border ${
                    selectedSeverity === sev
                      ? "bg-brand-500 text-brand-50 border-brand-500"
                      : "bg-surface text-ink-muted border-line hover:text-ink"
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredGaps.map((gap) => (
              <SkillGapBar
                key={gap.id}
                item={gap}
                showRecommendation={true}
                onSimulateClick={openSimulator}
              />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
