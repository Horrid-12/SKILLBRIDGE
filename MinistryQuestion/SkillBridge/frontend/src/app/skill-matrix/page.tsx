"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SKILL_INTELLIGENCE_DATA, SkillItem } from "@/lib/intelligenceData";
import EvidenceReasoningModal, { ReasoningChainData } from "@/components/EvidenceReasoningModal";
import DataSourcesModal from "@/components/DataSourcesModal";
import { Zap, Search, ClipboardList, Flame, Info } from "lucide-react";

export default function SkillMatrixPage() {
  const [skills, setSkills] = useState<SkillItem[]>(SKILL_INTELLIGENCE_DATA);
  const [selectedSector, setSelectedSector] = useState("All");
  const [selectedDistrict, setSelectedDistrict] = useState("All");
  const [selectedProficiency, setSelectedProficiency] = useState("All");
  const [selectedPriority, setSelectedPriority] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [timePeriod, setTimePeriod] = useState("Q3 2026");
  const [viewMode, setViewMode] = useState<"table" | "heatmap">("table");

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
      detectedGap: `${item.skill} shows a ${item.gap > 0 ? `+${item.gap}` : item.gap} demand-supply differential with ${item.openings} open vacancies.`,
      recommendation: `Launch dedicated modernization track with ${item.requiredProficiency} certification vouchers.`,
      trainingImpact: `Projected +40 lab hours and seat expansion in ${item.districtDemand.slice(0, 2).join(", ")}.`,
      expectedOutcome: `Average salary absorption: ${item.avgSalary} with +${item.growthNum}% YoY growth velocity.`,
      confidenceScore: item.priority === "CRITICAL" ? 94 : item.priority === "HIGH" ? 89 : 82,
    });
    setIsEvidenceModalOpen(true);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Skill Intelligence Matrix
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Demand-supply differential index mapping emerging technical requirements, salary benchmarks, and district deficits ({timePeriod}).
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => setIsSourcesModalOpen(true)}
            className="btn-secondary text-xs"
          >
            <Info className="w-3.5 h-3.5" /> Data Methodology
          </button>

          <Link href="/skill-gaps" className="btn-glow text-xs">
            <Zap className="w-3.5 h-3.5" /> Policy Simulator
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="glass-card p-4 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex-1 max-w-md">
            <label htmlFor="skill-matrix-search" className="block text-xs font-medium text-ink-muted mb-1">
              Search skills or target roles
            </label>
            <div className="relative">
              <input
                id="skill-matrix-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Skill name, role, or module..."
                className="w-full bg-canvas border border-line rounded-lg pl-9 pr-4 py-2 text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-info"
              />
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-ink-faint" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-canvas border border-line text-xs">
              {["Q1 2026", "Q2 2026", "Q3 2026", "Annual"].map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setTimePeriod(period)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    timePeriod === period ? "bg-raised text-ink border border-line" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>

            <div className="bg-canvas border border-line rounded-lg p-1 inline-flex items-center text-xs">
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`px-3 py-1 rounded-md font-semibold transition-colors inline-flex items-center gap-1.5 ${
                  viewMode === "table" ? "bg-brand-500 text-brand-50" : "text-ink-muted hover:text-ink"
                }`}
              >
                <ClipboardList className="w-3.5 h-3.5" /> Table
              </button>
              <button
                type="button"
                onClick={() => setViewMode("heatmap")}
                className={`px-3 py-1 rounded-md font-semibold transition-colors inline-flex items-center gap-1.5 ${
                  viewMode === "heatmap" ? "bg-brand-500 text-brand-50" : "text-ink-muted hover:text-ink"
                }`}
              >
                <Flame className="w-3.5 h-3.5" /> Grid
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-line">
          <div>
            <label htmlFor="sm-sector" className="block text-xs font-medium text-ink-faint mb-1">
              Sector
            </label>
            <select
              id="sm-sector"
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="w-full bg-canvas border border-line rounded-lg px-3 py-1.5 text-xs text-ink focus:outline-none focus:border-info"
            >
              {sectors.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sm-district" className="block text-xs font-medium text-ink-faint mb-1">
              District
            </label>
            <select
              id="sm-district"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-canvas border border-line rounded-lg px-3 py-1.5 text-xs text-ink focus:outline-none focus:border-info"
            >
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sm-proficiency" className="block text-xs font-medium text-ink-faint mb-1">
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
            <label htmlFor="sm-priority" className="block text-xs font-medium text-ink-faint mb-1">
              Priority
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

      {/* Main Display: Heatmap or Clean Table */}
      {viewMode === "heatmap" ? (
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
                className="w-full text-left glass-card glass-card-interactive p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      isCritical
                        ? "badge-critical"
                        : isHigh
                        ? "badge-update"
                        : isOversupplied
                        ? "badge-oversupplied"
                        : "badge-aligned"
                    }`}
                  >
                    {item.priority}
                  </span>
                  <span className="text-xs font-mono font-semibold text-positive">
                    {item.growthRate}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-ink">{item.skill}</h3>
                  <p className="text-xs text-ink-faint">{item.sector}</p>
                </div>

                <div className="flex justify-between text-xs pt-2 border-t border-line font-mono tabular-nums">
                  <span className="text-ink-muted">Dem {item.demandScore}</span>
                  <span className="text-ink-muted">Sup {item.supplyScore}</span>
                  <span className={`font-bold ${item.gap > 0 ? "text-critical" : "text-info"}`}>
                    {item.gap > 0 ? `+${item.gap}` : item.gap}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-ink-faint">
                  <span>{item.openings} openings</span>
                  <span className="font-mono text-positive font-semibold">{item.avgSalary}</span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="glass-card overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-line text-ink-faint text-[11px]">
                <th className="py-3 px-4 font-medium">Skill Competency</th>
                <th className="py-3 px-3 font-medium text-right">Demand</th>
                <th className="py-3 px-3 font-medium text-right">Supply</th>
                <th className="py-3 px-3 font-medium text-right">Gap</th>
                <th className="py-3 px-3 font-medium text-right">YoY</th>
                <th className="py-3 px-3 font-medium text-right">Openings</th>
                <th className="py-3 px-3 font-medium text-right">Avg Salary</th>
                <th className="py-3 px-3 font-medium">Districts</th>
                <th className="py-3 px-3 font-medium">Level</th>
                <th className="py-3 px-3 font-medium">Priority</th>
                <th className="py-3 px-4 font-medium text-right">Evidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredSkills.map((item) => (
                <tr key={item.id} className="hover:bg-raised transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-semibold text-ink">{item.skill}</p>
                    <span className="text-[11px] text-ink-faint">{item.sector}</span>
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-ink">
                    {item.demandScore}
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums text-ink-muted">
                    {item.supplyScore}
                  </td>

                  <td
                    className={`py-3 px-3 text-right font-mono tabular-nums font-bold ${
                      item.gap > 45
                        ? "text-critical"
                        : item.gap > 25
                        ? "text-warning"
                        : "text-info"
                    }`}
                  >
                    {item.gap > 0 ? `+${item.gap}` : item.gap}
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums text-positive font-medium">
                    {item.growthRate}
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums text-ink-muted">
                    {item.openings.toLocaleString()}
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-positive whitespace-nowrap">
                    {item.avgSalary}
                  </td>

                  <td className="py-3 px-3 text-ink-muted text-[11px] max-w-[180px] truncate" title={item.districtDemand.join(", ")}>
                    {item.districtDemand.join(", ")}
                  </td>

                  <td className="py-3 px-3 text-ink-muted text-[11px]">
                    {item.requiredProficiency}
                  </td>

                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap ${
                        item.priority === "CRITICAL"
                          ? "badge-critical"
                          : item.priority === "HIGH"
                          ? "badge-update"
                          : item.priority === "OVERSUPPLIED"
                          ? "badge-oversupplied"
                          : "badge-aligned"
                      }`}
                    >
                      {item.priority}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleOpenReasoning(item)}
                      className="text-xs font-semibold text-info hover:underline whitespace-nowrap"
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

      <EvidenceReasoningModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        data={activeReasoningData}
      />

      <DataSourcesModal
        isOpen={isSourcesModalOpen}
        onClose={() => setIsSourcesModalOpen(false)}
      />
    </main>
  );
}
