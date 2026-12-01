"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import FitonistKpiCard from "@/components/FitonistKpiCard";
import AreaChart from "@/components/AreaChart";
import SkillGapBar from "@/components/SkillGapBar";
import { Landmark, Flame, GraduationCap, Map } from "lucide-react";
import {
  SKILL_INTELLIGENCE_DATA,
  COURSES_CATALOG,
  EARLY_WARNING_ALERTS,
  DISTRICT_INTELLIGENCE_DATA,
  EarlyWarningAlert,
  SkillItem,
  CourseData,
  DistrictIntelligence
} from "@/lib/intelligenceData";
import EvidenceReasoningModal, { ReasoningChainData } from "@/components/EvidenceReasoningModal";
import ScoreExplainerModal from "@/components/ScoreExplainerModal";

const PERIOD_BUMPS: Record<string, number> = {
  "Q1 2026": -4,
  "Q2 2026": -2,
  "Q3 2026": 0,
  "Full Year": 3,
};

function shortName(skill: string) {
  return skill.split(" & ")[0].split(" (")[0];
}

export default function Dashboard() {
  const [skills, setSkills] = useState<SkillItem[]>(SKILL_INTELLIGENCE_DATA);
  const [courses, setCourses] = useState<CourseData[]>(COURSES_CATALOG);
  const [alerts, setAlerts] = useState<EarlyWarningAlert[]>(EARLY_WARNING_ALERTS);
  const [districts, setDistricts] = useState<DistrictIntelligence[]>(DISTRICT_INTELLIGENCE_DATA);
  const [timePeriod, setTimePeriod] = useState("Q3 2026");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/dashboard")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((json) => {
        if (cancelled) return;
        setSkills(json.skills ?? SKILL_INTELLIGENCE_DATA);
        setCourses(json.courses ?? COURSES_CATALOG);
        setAlerts(json.alerts ?? EARLY_WARNING_ALERTS);
        setDistricts(json.districts ?? DISTRICT_INTELLIGENCE_DATA);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Evidence Modal & Score Explainer Modal
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  const [activeReasoningData, setActiveReasoningData] = useState<ReasoningChainData | undefined>(undefined);
  const [explainingCourse, setExplainingCourse] = useState<CourseData | null>(null);

  const totalCoursesTracked = 1247;
  const activeDeficitsCount = 389;
  const criticalDeficitsCount = skills.filter((s) => s.priority === "CRITICAL").length;
  const totalOpenings = skills.reduce((acc, s) => acc + s.openings, 0);

  const bump = PERIOD_BUMPS[timePeriod] ?? 0;
  const chartBars = skills
    .slice()
    .filter((s) => s.priority !== "OVERSUPPLIED")
    .sort((a, b) => b.demandScore - a.demandScore)
    .slice(0, 6)
    .map((s) => {
      const demand = Math.min(99, Math.max(30, s.demandScore + bump));
      const supply = Math.min(99, Math.max(25, s.supplyScore));
      return { label: shortName(s.skill), demand, supply, skill: s.skill };
    });

  const handleOpenAlertEvidence = (alert: EarlyWarningAlert) => {
    setActiveReasoningData({
      evidence: alert.evidence,
      skillRequirement: "Cross-checked with multi-source recruitment feeds and verified employer surveys.",
      currentCourse: "State Vocational Catalog",
      detectedGap: alert.issue,
      recommendation: alert.recommendedAction,
      trainingImpact: `Affects ${alert.affectedDistricts.join(", ")} training centers.`,
      expectedOutcome: alert.expectedBenefit,
      confidenceScore: alert.level === "CRITICAL" ? 95 : 88
    });
    setIsEvidenceModalOpen(true);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-info-tint text-info border border-info">
              EXECUTIVE COCKPIT
            </span>
            <span className="text-xs text-ink-faint">•</span>
            <span className="text-xs text-positive font-mono flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-positive" aria-hidden="true"></span>
              Live Telemetry Active
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black mt-1">
            <span className="text-info">SkillBridge</span>{" "}
            <span className="text-ink">Labour-Market Intelligence</span>
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Real-time state skill health, regional demand-supply differential radar, and early warning action alerts.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <Link
            href="/policy-decisions"
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-ink-muted bg-canvas border border-line hover:border-info hover:text-ink transition-colors flex items-center gap-1.5"
          >
            <span className="inline-flex items-center gap-1.5"><Landmark className="w-3.5 h-3.5" /> Policy Decision Center</span>
          </Link>

          <Link href="/curriculum-advisor" className="btn-glow text-xs">
            <span>+ AI Syllabus Audit</span>
          </Link>
        </div>
      </div>

      {/* Top Status Bar with Time Period Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-raised border border-line rounded-2xl px-5 py-3 text-xs">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-full bg-info-tint text-info font-mono font-semibold border border-info flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-info"></span>
            State Coverage: Maharashtra (All 36 Districts)
          </span>
          <span className="text-ink-faint hidden sm:inline">•</span>
          <span className="text-ink-muted font-medium">
            Active Cohort: <strong className="text-ink font-mono">12,400</strong> Trainees
          </span>
          <span className="text-ink-faint hidden sm:inline">•</span>
          <span className="text-ink-muted font-medium">
            Average Modernized Placement: <strong className="text-positive font-mono">79.0%</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {["Q1 2026", "Q2 2026", "Q3 2026", "Full Year"].map((period) => (
            <button
              key={period}
              onClick={() => setTimePeriod(period)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                timePeriod === period
                  ? "bg-brand-500 text-brand-50 shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Fitonist KPI Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <FitonistKpiCard
          label="Courses Tracked"
          value={totalCoursesTracked.toLocaleString()}
          change="+14% MoM"
          positive
          subtitle="Accredited vocational programs"
          marker="book"
        />
        <FitonistKpiCard
          label="Active Deficits Detected"
          value={activeDeficitsCount}
          change={`${criticalDeficitsCount} critical`}
          positive={false}
          subtitle="Identified competency shortages"
          marker="zap"
        />
        <FitonistKpiCard
          label="Verified Placement Rate"
          value="67.4%"
          change="+15% Post-Modernization"
          positive
          subtitle="Graduate employment rate"
          marker="target"
        />
        <FitonistKpiCard
          label="Corporate Openings"
          value={totalOpenings.toLocaleString()}
          change="48 partners"
          positive
          subtitle="Active recruitment vacancies"
          marker="building"
        />
      </section>

      {/* Market Pulse: gradient area chart */}
      <section className="glass-card p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-mesh pointer-events-none" />
        <div className="relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <div>
              <h2 className="text-lg font-bold text-ink">
                Market Demand &middot; Supply Radar{" "}
                <span className="text-xs font-mono text-ink-faint ml-1">/ {timePeriod}</span>
              </h2>
              <p className="text-xs text-ink-muted">
                Signature gradient tracks demand momentum versus trained supply capacity across deficit skill clusters.
              </p>
            </div>
            <Link
              href="/skill-matrix"
              className="text-xs text-positive hover:text-info font-semibold flex items-center gap-1"
            >
              Skill Matrix →
            </Link>
          </div>
          <AreaChart
            labels={chartBars.map((b) => b.label)}
            demand={chartBars.map((b) => b.demand)}
            supply={chartBars.map((b) => b.supply)}
          />
        </div>
      </section>

      {/* Main Grid: Top Skill Deficits vs Early Warning Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Top Skill Deficits (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-ink flex items-center gap-2">
                <Flame className="w-4 h-4 text-critical" /> Top Competency Deficits Radar
              </h2>
              <p className="text-xs text-ink-muted">
                Demand score vs trained supply capacity across core technological and manufacturing disciplines.
              </p>
            </div>
            <Link
              href="/skill-matrix"
              className="text-xs text-positive hover:text-info font-semibold flex items-center gap-1"
            >
              Skill Matrix →
            </Link>
          </div>

          <div className="space-y-3">
            {skills.slice(0, 5).map((gap) => (
              <SkillGapBar
                key={gap.id}
                item={{
                  id: gap.id,
                  skill: gap.skill,
                  demand: gap.demandScore,
                  supply: gap.supplyScore,
                  gap: gap.gap,
                  severity: gap.priority === "CRITICAL" ? "Critical" : gap.priority === "HIGH" ? "High" : "Medium",
                  growth_rate: gap.growthRate,
                  target_roles: gap.targetRoles
                }}
                showRecommendation={false}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Early Warning System Alerts (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-card p-5 border-critical">
            <div className="flex items-center justify-between mb-3 border-b border-line pb-2">
              <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-critical" aria-hidden="true"></span>
                <span>Early Warning Alert Engine</span>
              </h3>
              <span className="text-[10px] font-mono text-ink-faint">Autonomous Radar</span>
            </div>

            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {alerts.map((alert) => {
                const isCrit = alert.level === "CRITICAL";
                const isWarn = alert.level === "WARNING";
                const isCurr = alert.level === "CURRICULUM ALERT";

                return (
                  <button
                    key={alert.id}
                    type="button"
                    onClick={() => handleOpenAlertEvidence(alert)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs transition-colors ${
                      isCrit
                        ? "bg-critical-tint border-critical text-ink hover:border-critical"
                        : isWarn
                        ? "bg-warning-tint border-warning text-ink hover:border-warning"
                        : isCurr
                        ? "bg-warning-tint border-warning text-ink hover:border-warning"
                        : "bg-canvas border-line text-ink hover:border-info"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-[11px] mb-1">
                      <span className="uppercase font-mono tracking-wider text-ink-muted">{alert.level}</span>
                      <span className="font-mono text-[10px] text-ink-faint">{alert.timestamp}</span>
                    </div>
                    <p className="text-xs font-bold text-ink mb-1">{alert.issue}</p>
                    <p className="text-[11px] text-ink-muted line-clamp-2 leading-relaxed">{alert.recommendedAction}</p>
                    <div className="mt-2 pt-1 border-t border-line flex items-center justify-between text-[10px] font-mono">
                      <span className="text-ink-muted">{alert.affectedDistricts.join(", ")}</span>
                      <span className="underline text-info">View Evidence →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Course Alignment Status Overview */}
      <section className="glass-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-line pb-3">
          <div>
            <h2 className="text-base font-bold text-ink flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Course Modernization & Alignment Overview
            </h2>
            <p className="text-xs text-ink-muted">
              State vocational tracks evaluated against 6-factor industry criteria.
            </p>
          </div>
          <Link href="/courses" className="text-xs text-positive hover:text-info font-semibold">
            View All 10 Courses →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {courses.slice(0, 6).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setExplainingCourse(c)}
              className="text-left bg-raised border border-line rounded-xl p-4 hover:border-info transition-colors space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-ink-faint">{c.code}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    c.decisionStatus === "ALIGNED"
                      ? "badge-aligned"
                      : c.decisionStatus === "UPDATE REQUIRED"
                      ? "badge-update"
                      : c.decisionStatus === "EMERGING / HIGH PRIORITY"
                      ? "bg-info-tint text-info border-info"
                      : "badge-critical"
                  }`}
                >
                  {c.decisionStatus.split(" / ")[0]}
                </span>
              </div>
              <h4 className="text-xs font-bold text-ink line-clamp-1">{c.name}</h4>
              <div className="flex items-center justify-between text-[11px] font-mono border-t border-line pt-2 text-ink-muted">
                <span>
                  Score: <strong className="text-positive">{c.alignmentScore}%</strong>
                </span>
                <span className="text-ink-muted">Placement: {c.placementRate}%</span>
              </div>
              <div className="h-1 w-full rounded-full bg-canvas overflow-hidden">
                <div className="bg-brand-500 h-full rounded-full" style={{ width: `${c.alignmentScore}%` }} />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Regional District Training Matrix Preview */}
      <section className="glass-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-bold text-ink flex items-center gap-2">
              <Map className="w-4 h-4" /> Regional District Training & Quota Matrix
            </h2>
            <p className="text-xs text-ink-muted">
              Decentralized quotas across 8 core Maharashtra industrial corridors.
            </p>
          </div>
          <Link href="/district-plans" className="text-xs text-positive hover:text-info font-semibold">
            Explore District Strategy →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-line text-ink-faint uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">District Hub</th>
                <th className="pb-3 font-bold">Anchor Sectors</th>
                <th className="pb-3 font-bold text-center">Vacancies</th>
                <th className="pb-3 font-bold text-center">Trainees</th>
                <th className="pb-3 font-bold text-center">Placement</th>
                <th className="pb-3 font-bold">Recommended Seat Intervention</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {districts.slice(0, 5).map((d) => (
                <tr key={d.id} className="hover:bg-raised transition-colors">
                  <td className="py-3 font-bold text-ink">{d.district}</td>
                  <td className="py-3 text-ink-muted text-[11px]">{d.majorIndustries.slice(0, 2).join(", ")}</td>
                  <td className="py-3 text-center font-mono font-bold text-info">{d.totalVacancies.toLocaleString()}</td>
                  <td className="py-3 text-center font-mono text-ink-muted">{d.activeTrainees.toLocaleString()}</td>
                  <td className="py-3 text-center font-mono font-bold text-positive">{d.placementRate}</td>
                  <td className="py-3 text-ink-muted text-[11px]">{d.recommendedSeatAdjustment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Evidence Reasoning Modal */}
      <EvidenceReasoningModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        data={activeReasoningData}
      />

      {/* Score Explainer Modal */}
      <ScoreExplainerModal
        course={explainingCourse}
        onClose={() => setExplainingCourse(null)}
      />
    </main>
  );
}