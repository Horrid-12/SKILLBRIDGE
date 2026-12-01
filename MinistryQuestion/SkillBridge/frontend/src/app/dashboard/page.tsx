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
  DistrictIntelligence,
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
      confidenceScore: alert.level === "CRITICAL" ? 95 : 88,
    });
    setIsEvidenceModalOpen(true);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Labour-Market Executive Cockpit
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            State skill health, regional demand-supply radar, and early warning alerts across 36 districts.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Link href="/policy-decisions" className="btn-secondary text-xs">
            <Landmark className="w-3.5 h-3.5" /> Policy Decision Center
          </Link>
          <Link href="/curriculum-advisor" className="btn-glow text-xs">
            + AI Syllabus Audit
          </Link>
        </div>
      </div>

      {/* Period & Coverage Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>Coverage: <strong className="text-ink">All 36 Districts</strong></span>
          <span>Active cohort: <strong className="text-ink font-mono">12,400</strong> trainees</span>
          <span>Modernized placement: <strong className="text-positive font-mono">79.0%</strong></span>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface border border-line">
          {["Q1 2026", "Q2 2026", "Q3 2026", "Full Year"].map((period) => (
            <button
              key={period}
              type="button"
              onClick={() => setTimePeriod(period)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                timePeriod === period
                  ? "bg-brand-500 text-brand-50"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Unified Hairline KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line border border-line rounded-xl overflow-hidden bg-surface">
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
          change="+15% post-revision"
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

      {/* Demand vs Supply Comparison */}
      <section className="glass-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-ink">
              Demand vs Trained Supply ({timePeriod})
            </h2>
            <p className="text-xs text-ink-muted">
              Top competency clusters ordered by market demand score and net deficit.
            </p>
          </div>
          <Link href="/skill-matrix" className="text-xs text-info hover:underline font-semibold">
            Full Skill Matrix →
          </Link>
        </div>
        <AreaChart
          labels={chartBars.map((b) => b.label)}
          demand={chartBars.map((b) => b.demand)}
          supply={chartBars.map((b) => b.supply)}
        />
      </section>

      {/* Main Grid: Top Skill Deficits vs Early Warning Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink flex items-center gap-2">
              <Flame className="w-4 h-4 text-critical" /> Top Competency Deficits
            </h2>
            <Link href="/skill-matrix" className="text-xs text-info hover:underline font-semibold">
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
                  target_roles: gap.targetRoles,
                }}
                showRecommendation={false}
              />
            ))}
          </div>
        </div>

        {/* Early Warning System Alerts (flat hairline list inside single panel) */}
        <div className="lg:col-span-5">
          <div className="glass-card overflow-hidden">
            <div className="px-5 py-3.5 border-b border-line flex items-center justify-between">
              <h2 className="text-sm font-bold text-ink">Early Warning Alerts</h2>
              <span className="text-xs font-mono text-ink-faint">{alerts.length} active</span>
            </div>

            <div className="divide-y divide-line max-h-[500px] overflow-y-auto">
              {alerts.map((alert) => {
                const badgeCls =
                  alert.level === "CRITICAL"
                    ? "badge-critical"
                    : alert.level === "WARNING" || alert.level === "CURRICULUM ALERT"
                    ? "badge-update"
                    : "badge-aligned";
                return (
                  <button
                    key={alert.id}
                    type="button"
                    onClick={() => handleOpenAlertEvidence(alert)}
                    className="w-full text-left px-5 py-3.5 hover:bg-raised transition-colors block space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeCls}`}>
                        {alert.level}
                      </span>
                      <span className="font-mono text-[10px] text-ink-faint">{alert.timestamp}</span>
                    </div>
                    <p className="text-xs font-bold text-ink">{alert.issue}</p>
                    <p className="text-xs text-ink-muted line-clamp-2">{alert.recommendedAction}</p>
                    <div className="flex items-center justify-between text-[11px] text-ink-faint pt-0.5">
                      <span>{alert.affectedDistricts.join(", ")}</span>
                      <span className="text-info font-medium">View evidence →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Course Alignment Table (replaces 6 clickable mini-cards) */}
      <section className="glass-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-ink flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Course Modernization Overview
            </h2>
            <p className="text-xs text-ink-muted">Click any row to inspect the 6-factor score breakdown.</p>
          </div>
          <Link href="/courses" className="text-xs text-info hover:underline font-semibold">
            View All 10 Courses →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-line text-ink-faint text-[11px]">
                <th className="py-2.5 px-5 font-medium">Course</th>
                <th className="py-2.5 px-3 font-medium text-right">Alignment</th>
                <th className="py-2.5 px-3 font-medium text-right">Placement</th>
                <th className="py-2.5 px-3 font-medium">Status</th>
                <th className="py-2.5 px-5 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {courses.slice(0, 6).map((c) => (
                <tr key={c.id} className="hover:bg-raised transition-colors">
                  <td className="py-3 px-5">
                    <span className="font-semibold text-ink">{c.name}</span>
                    <span className="text-[11px] font-mono text-ink-faint ml-2">{c.code}</span>
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums font-bold text-ink">
                    {c.alignmentScore}%
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-ink-muted">
                    {c.placementRate}%
                  </td>
                  <td className="py-3 px-3">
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
                  </td>
                  <td className="py-3 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => setExplainingCourse(c)}
                      className="text-xs font-semibold text-info hover:underline"
                    >
                      Score breakdown
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Regional District Training Matrix Preview */}
      <section className="glass-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-ink flex items-center gap-2">
              <Map className="w-4 h-4" /> Regional District Quota Matrix
            </h2>
            <p className="text-xs text-ink-muted">Decentralized quotas across Maharashtra industrial corridors.</p>
          </div>
          <Link href="/district-plans" className="text-xs text-info hover:underline font-semibold">
            Explore District Strategy →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-line text-ink-faint text-[11px]">
                <th className="py-2.5 px-5 font-medium">District Hub</th>
                <th className="py-2.5 px-3 font-medium">Anchor Sectors</th>
                <th className="py-2.5 px-3 font-medium text-right">Vacancies</th>
                <th className="py-2.5 px-3 font-medium text-right">Trainees</th>
                <th className="py-2.5 px-3 font-medium text-right">Placement</th>
                <th className="py-2.5 px-5 font-medium">Recommended Intervention</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {districts.slice(0, 4).map((d) => (
                <tr key={d.id} className="hover:bg-raised transition-colors">
                  <td className="py-3 px-5 font-semibold text-ink">{d.district}</td>
                  <td className="py-3 px-3 text-ink-muted">{d.majorIndustries.slice(0, 2).join(", ")}</td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-info font-semibold">
                    {d.totalVacancies.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-ink-muted">
                    {d.activeTrainees.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-positive">
                    {d.placementRate}
                  </td>
                  <td className="py-3 px-5 text-ink-muted">{d.recommendedSeatAdjustment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <EvidenceReasoningModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        data={activeReasoningData}
      />
      <ScoreExplainerModal
        course={explainingCourse}
        onClose={() => setExplainingCourse(null)}
      />
    </main>
  );
}
