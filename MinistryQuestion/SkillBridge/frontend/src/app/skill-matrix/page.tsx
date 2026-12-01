"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SKILL_INTELLIGENCE_DATA, SkillItem } from "@/lib/intelligenceData";
import EvidenceReasoningModal, { ReasoningChainData } from "@/components/EvidenceReasoningModal";
import DataSourcesModal from "@/components/DataSourcesModal";
import { Zap, BarChart3, Search, ClipboardList, Flame, Info } from "lucide-react";

export default function SkillMatrixPage() {
  const [skills, setSkills] = useState<SkillItem[]>(SKILL_INTELLIGENCE_DATA);
  const [selectedSector, setSelectedSector] = useState("All");
  const [selectedDistrict, setSelectedDistrict] = useState("All");
  const [selectedProficiency, setSelectedProficiency] = useState("All");
  const [selectedPriority, setSelectedPriority] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [timePeriod, setTimePeriod] = useState("Q3 2026");
  const [viewMode, setViewMode] = useState<"table" | "heatmap">("table");

  // Evidence modal state
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  const [activeReasoningData, setActiveReasoningData] = useState<ReasoningChainData | undefined>(undefined);
  const [isSourcesModalOpen, setIsSourcesModalOpen] = useState(false);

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

  // Filter skills
  const filteredSkills = skills.filter((item) => {
    const matchesSearch =
      item.skill.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.targetRoles.some((r) => r.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.keyMissingSubskills.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesSector = selectedSector === "All" || item.sector === selectedSector;
    const matchesDistrict =
      selectedDistrict === "All" ||
      item.districtDemand.includes("All Districts") ||
      item.districtDemand.includes(selectedDistrict);
    const matchesProficiency =
      selectedProficiency === "All" || item.requiredProficiency === selectedProficiency;
    const matchesPriority = selectedPriority === "All" || item.priority === selectedPriority;

    return matchesSearch && matchesSector && matchesDistrict && matchesProficiency && matchesPriority;
  });

  const sectors = ["All", ...Array.from(new Set(skills.map((s) => s.sector)))];
  const districts = ["All", "Pune", "Mumbai Metropolitan", "Nagpur", "Nashik", "Chhatrapati Sambhajinagar", "Kolhapur"];

  const handleOpenReasoning = (item: SkillItem) => {
    setActiveReasoningData({
      evidence: item.evidenceText,
      skillRequirement: item.keyMissingSubskills.join(", "),
      currentCourse: item.mappedCourses[0] || "State Vocational Catalog",
      detectedGap: `${item.skill} shows a +${item.gap} demand-supply deficit with ${item.openings} open vacancies.`,
      recommendation: `Launch dedicated modernization track with ${item.requiredProficiency} certification vouchers.`,
      trainingImpact: `Projected +40 lab hours and seat expansion in ${item.districtDemand.slice(0, 2).join(", ")}.`,
      expectedOutcome: `Average salary absorption: ${item.avgSalary} with +${item.growthNum}% YoY growth velocity.`,
      confidenceScore: item.priority === "CRITICAL" ? 94 : item.priority === "HIGH" ? 89 : 82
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
              LABOUR-MARKET DEFICIT MATRIX
            </span>
            <span className="text-xs text-ink-faint">•</span>
            <span className="text-xs text-positive font-mono">
              Simulated / Prototype Data
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-ink mt-1">
            Skill Intelligence Matrix
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Granular demand-supply differential index mapping emerging tech requirements, salary benchmarks, and district deficits.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => setIsSourcesModalOpen(true)}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-ink-muted bg-canvas border border-line hover:text-ink transition-colors flex items-center gap-1.5"
          >
            <span className="inline-flex items-center"><Info className="w-3.5 h-3.5" /></span>
            <span>Data Transparency</span>
          </button>

          <Link href="/skill-gaps" className="btn-glow text-xs py-2 px-3.5">
            <Zap className="w-3.5 h-3.5" /> What-If Policy Simulator
          </Link>
        </div>
      </div>

      {/* Simulated Prototype Banner */}
      <div className="p-3.5 rounded-2xl bg-info-tint border border-info flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-ink-muted">
          <BarChart3 className="w-4 h-4 shrink-0" />
          <span>
            <strong className="text-ink">Prototype Intelligence Engine:</strong> Metrics reflect synthesized regional job postings and employer survey forecasts for {timePeriod}.
          </span>
        </div>
        <div className="flex items-center gap-2">
          {["Q1 2026", "Q2 2026", "Q3 2026", "Annual Forecast"].map((period) => (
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

      {/* Multi-Dimensional Filter Suite */}
      <div className="glass-card p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search input */}
          <div className="flex-1 max-w-md">
            <label htmlFor="skill-matrix-search" className="block text-[11px] font-semibold text-ink-muted uppercase tracking-wider mb-1.5">
              Search Skills
            </label>
            <div className="relative">
              <input
                id="skill-matrix-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by skill name, tag, or cluster..."
                className="w-full bg-canvas border border-line rounded-xl pl-9 pr-4 py-2.5 text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-info"
              />
              <span className="absolute left-3 top-2.5 text-ink-faint"><Search className="w-3.5 h-3.5" /></span>
            </div>
          </div>

          {/* View mode toggle */}
          <div className="bg-canvas border border-line rounded-xl p-1 flex items-center text-xs self-start lg:self-auto">
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                viewMode === "table" ? "bg-brand-500 text-brand-50" : "text-ink-muted hover:text-ink"
              }`}
            >
              <span className="inline-flex items-center gap-1.5"><ClipboardList className="w-3.5 h-3.5" /> Intelligence Table</span>
            </button>
            <button
              onClick={() => setViewMode("heatmap")}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                viewMode === "heatmap" ? "bg-brand-500 text-brand-50" : "text-ink-muted hover:text-ink"
              }`}
            >
              <span className="inline-flex items-center gap-1.5"><Flame className="w-3.5 h-3.5" /> Deficit Heatmap</span>
            </button>
          </div>
        </div>

        {/* Dropdowns row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-line">
          <div>
            <label htmlFor="sm-sector" className="block text-[11px] font-bold text-ink-faint uppercase tracking-wider mb-1">
              Sector
            </label>
            <select
              id="sm-sector"
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full bg-canvas border border-line rounded-lg px-3 py-1.5 text-xs text-ink focus:outline-none focus:border-info"
            >
              {sectors.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sm-district" className="block text-[11px] font-bold text-ink-faint uppercase tracking-wider mb-1">
              District
            </label>
            <select
              id="sm-district"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-canvas border border-line rounded-lg px-3 py-1.5 text-xs text-ink focus:outline-none focus:border-info"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sm-proficiency" className="block text-[11px] font-bold text-ink-faint uppercase tracking-wider mb-1">
              Proficiency
            </label>
            <select
              id="sm-proficiency"
              value={selectedProficiency}
              onChange={(e) => setSelectedProficiency(e.target.value)}
              className="w-full bg-canvas border border-line rounded-lg px-3 py-1.5 text-xs text-ink focus:outline-none focus:border-info"
            >
              <option value="All">All Proficiencies</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div>
            <label htmlFor="sm-priority" className="block text-[11px] font-bold text-ink-faint uppercase tracking-wider mb-1">
              Deficit Priority
            </label>
            <select
              id="sm-priority"
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full bg-canvas border border-line rounded-lg px-3 py-1.5 text-xs text-ink focus:outline-none focus:border-info"
            >
              <option value="All">All Priorities</option>
              <option value="CRITICAL">CRITICAL</option>
              <option value="HIGH">HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="OVERSUPPLIED">OVERSUPPLIED</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Display: Heatmap or Table */}
      {viewMode === "heatmap" ? (
        /* Heatmap Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSkills.map((item) => {
            const isCritical = item.priority === "CRITICAL";
            const isHigh = item.priority === "HIGH";
            const isOversupplied = item.priority === "OVERSUPPLIED";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenReasoning(item)}
                className={`w-full text-left glass-card p-5 transition-colors relative group ${
                  isCritical
                    ? "border-critical bg-critical-tint"
                    : isHigh
                    ? "border-warning bg-warning-tint"
                    : isOversupplied
                    ? "border-info bg-info-tint"
                    : "border-line bg-canvas"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      isCritical
                        ? "bg-critical-tint text-critical border-critical"
                        : isHigh
                        ? "bg-warning-tint text-warning border-warning"
                        : isOversupplied
                        ? "bg-info-tint text-info border-info"
                        : "bg-info-tint text-info border-info"
                    }`}
                  >
                    {item.priority}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-positive">
                    {item.growthRate}
                  </span>
                </div>

                <h3 className="text-base font-bold text-ink mb-1 group-hover:text-info transition-colors">
                  {item.skill}
                </h3>
                <p className="text-[11px] text-ink-faint mb-3">{item.sector}</p>

                {/* Demand vs Supply Gauge */}
                <div className="space-y-1.5 mb-3 bg-canvas p-2.5 rounded-xl border border-line">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-ink-muted">Demand: <strong className="text-ink font-mono">{item.demandScore}</strong></span>
                    <span className="text-ink-muted">Supply: <strong className="text-ink-muted font-mono">{item.supplyScore}</strong></span>
                    <span className={`font-bold font-mono ${item.gap > 0 ? "text-critical" : "text-info"}`}>
                      {item.gap > 0 ? `+${item.gap} Gap` : `${item.gap} Surplus`}
                    </span>
                  </div>
                  <div className="w-full bg-raised rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.gap > 45 ? "bg-critical" : item.gap > 25 ? "bg-warning" : "bg-info"
                      }`}
                      style={{ width: `${Math.min(100, (item.demandScore / 100) * 100)}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-ink-faint pt-1 border-t border-line">
                  <span>{item.openings} Openings</span>
                  <span className="font-mono text-positive font-bold">{item.avgSalary}</span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        /* Full Intelligence Table View */
        <div className="glass-card p-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-line text-ink-faint uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Skill Competency</th>
                <th className="pb-3 font-bold text-center">Industry Demand</th>
                <th className="pb-3 font-bold text-center">Trained Supply</th>
                <th className="pb-3 font-bold text-center">Deficit Gap</th>
                <th className="pb-3 font-bold text-center">YoY Growth</th>
                <th className="pb-3 font-bold text-center">Openings</th>
                <th className="pb-3 font-bold text-right">Avg Salary</th>
                <th className="pb-3 font-bold">District Demand</th>
                <th className="pb-3 font-bold text-center">Proficiency</th>
                <th className="pb-3 font-bold text-center">Priority</th>
                <th className="pb-3 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredSkills.map((item) => (
                <tr key={item.id} className="hover:bg-raised transition-colors group">
                  {/* Skill Name */}
                  <td className="py-3.5 pr-3">
                    <p className="font-bold text-ink text-xs">{item.skill}</p>
                    <span className="text-[10px] text-ink-muted">{item.sector}</span>
                  </td>

                  {/* Demand Score */}
                  <td className="py-3.5 px-2 text-center font-mono font-bold text-ink">
                    <span className="bg-canvas px-2 py-1 rounded border border-line">
                      {item.demandScore}
                    </span>
                  </td>

                  {/* Supply Score */}
                  <td className="py-3.5 px-2 text-center font-mono text-ink-muted">
                    <span className="bg-canvas px-2 py-1 rounded border border-line">
                      {item.supplyScore}
                    </span>
                  </td>

                  {/* Gap */}
                  <td className="py-3.5 px-2 text-center">
                    <span
                      className={`font-mono font-black px-2 py-0.5 rounded text-[11px] ${
                        item.gap > 45
                          ? "bg-critical-tint text-critical border border-critical"
                          : item.gap > 25
                          ? "bg-warning-tint text-warning border border-warning"
                          : item.gap < 0
                          ? "bg-info-tint text-info border border-info"
                          : "bg-info-tint text-info border border-info"
                      }`}
                    >
                      {item.gap > 0 ? `+${item.gap}` : item.gap}
                    </span>
                  </td>

                  {/* Growth Rate */}
                  <td className="py-3.5 px-2 text-center font-mono font-bold text-positive">
                    {item.growthRate}
                  </td>

                  {/* Openings */}
                  <td className="py-3.5 px-2 text-center font-mono font-bold text-ink-muted">
                    {item.openings.toLocaleString()}
                  </td>

                  {/* Avg Salary */}
                  <td className="py-3.5 px-2 text-right font-mono font-bold text-positive">
                    {item.avgSalary}
                  </td>

                  {/* Districts */}
                  <td className="py-3.5 px-2 text-ink-muted text-[11px]">
                    {item.districtDemand.join(", ")}
                  </td>

                  {/* Proficiency */}
                  <td className="py-3.5 px-2 text-center">
                    <span className="text-[10px] font-mono text-ink-muted bg-raised px-2 py-0.5 rounded border border-line">
                      {item.requiredProficiency}
                    </span>
                  </td>

                  {/* Priority */}
                  <td className="py-3.5 px-2 text-center">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        item.priority === "CRITICAL"
                          ? "badge-critical"
                          : item.priority === "HIGH"
                          ? "badge-update"
                          : item.priority === "OVERSUPPLIED"
                          ? "bg-info-tint text-info border-info"
                          : "badge-aligned"
                      }`}
                    >
                      {item.priority}
                    </span>
                  </td>

                  {/* Evidence Trigger */}
                  <td className="py-3.5 pl-2 text-right">
                    <button
                      onClick={() => handleOpenReasoning(item)}
                      className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-info-tint text-info hover:bg-brand-500 hover:text-brand-50 border border-info transition-all"
                    >
                      Explain →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Evidence Reasoning Modal */}
      <EvidenceReasoningModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        data={activeReasoningData}
      />

      {/* Data Sources Modal */}
      <DataSourcesModal
        isOpen={isSourcesModalOpen}
        onClose={() => setIsSourcesModalOpen(false)}
      />
    </main>
  );
}
