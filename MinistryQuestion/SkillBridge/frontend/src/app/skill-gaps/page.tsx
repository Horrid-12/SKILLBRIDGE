"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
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
    target_roles: s.targetRoles
  }));

  const filteredGaps = skillGaps.filter(
    (g) => selectedSeverity === "All" || g.severity === selectedSeverity
  );

  const criticalCount = skillGaps.filter((g) => g.severity === "Critical").length;
  const highCount = skillGaps.filter((g) => g.severity === "High").length;
  const mediumCount = skillGaps.filter((g) => g.severity === "Medium").length;
  const oversuppliedCount = skillGaps.filter((g) => g.severity === "Oversupplied").length;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-critical-tint text-critical border border-critical">
              POLICY SIMULATION RADAR
            </span>
            <span className="text-xs text-ink-faint">•</span>
            <span className="text-xs text-ink-muted">8 Core Competency Domains</span>
          </div>
          <h1 className="text-3xl font-black text-ink mt-1">
            Skill Gap Radar & Policy Simulator
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Model the systemic outcome of expanding seats, certifying trainers, and cutting oversupplied tracks.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="bg-canvas border border-line rounded-xl p-1 flex items-center text-xs self-start sm:self-auto">
          <button
            onClick={() => setActiveTab("simulator")}
            className={`px-4 py-2 rounded-lg font-bold transition-colors ${
              activeTab === "simulator"
                ? "bg-brand-500 text-brand-50 shadow-sm"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <span className="inline-flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> What-If Policy Simulator</span>
          </button>
          <button
            onClick={() => setActiveTab("radar")}
            className={`px-4 py-2 rounded-lg font-bold transition-colors ${
              activeTab === "radar"
                ? "bg-brand-500 text-brand-50 shadow-sm"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <span className="inline-flex items-center gap-1.5"><Target className="w-3.5 h-3.5" /> Deficit Radar List</span>
          </button>
        </div>
      </div>

      {/* Severity Metric Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 border-critical text-center">
          <p className="text-2xl font-black text-critical">{criticalCount}</p>
          <p className="text-xs font-bold text-ink-muted mt-0.5">Critical Deficits</p>
          <p className="text-[10px] text-ink-faint">&gt;50% talent shortage</p>
        </div>

        <div className="glass-card p-4 border-warning text-center">
          <p className="text-2xl font-black text-warning">{highCount}</p>
          <p className="text-xs font-bold text-ink-muted mt-0.5">High Gaps</p>
          <p className="text-[10px] text-ink-faint">30% - 50% shortage</p>
        </div>

        <div className="glass-card p-4 border-warning text-center">
          <p className="text-2xl font-black text-warning">{mediumCount}</p>
          <p className="text-xs font-bold text-ink-muted mt-0.5">Moderate Gaps</p>
          <p className="text-[10px] text-ink-faint">15% - 30% shortage</p>
        </div>

        <div className="glass-card p-4 border-info text-center">
          <p className="text-2xl font-black text-info">{oversuppliedCount}</p>
          <p className="text-xs font-bold text-ink-muted mt-0.5">Oversupplied</p>
          <p className="text-[10px] text-ink-faint">Seat cut candidates</p>
        </div>
      </div>

      {/* Simulator or Radar View */}
      {activeTab === "simulator" ? (
        <div className="space-y-6">
          <CurriculumSimulator skillGaps={skills} defaultSkillId={simulateSkillId ?? undefined} />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Severity Filter Pills */}
          <div className="glass-card p-4 flex items-center justify-between gap-4 flex-wrap">
            <span className="text-xs font-bold text-ink-muted uppercase tracking-wider">
              Filter by Deficit Severity:
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {["All", "Critical", "High", "Medium", "Oversupplied"].map((sev) => (
                <button
                  key={sev}
                  onClick={() => setSelectedSeverity(sev)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    selectedSeverity === sev
                      ? "bg-brand-500 text-brand-50 shadow-sm"
                      : "bg-canvas text-ink-muted border border-line hover:text-ink"
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          {/* Skill Gap Cards List */}
          <div className="space-y-4">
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
