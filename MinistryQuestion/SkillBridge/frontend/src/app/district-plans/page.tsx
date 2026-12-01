"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { DISTRICT_INTELLIGENCE_DATA, DistrictIntelligence } from "@/lib/intelligenceData";
import { Check, Printer } from "lucide-react";

export default function DistrictPlansPage() {
  const [districts, setDistricts] = useState<DistrictIntelligence[]>(DISTRICT_INTELLIGENCE_DATA);
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictIntelligence>(DISTRICT_INTELLIGENCE_DATA[0]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/districts")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((json) => {
        if (!cancelled) {
          if (Array.isArray(json?.districts) && json.districts.length > 0) {
            setDistricts(json.districts);
            setSelectedDistrict((prev) =>
              json.districts.some((d: DistrictIntelligence) => d.id === prev.id)
                ? json.districts.find((d: DistrictIntelligence) => d.id === prev.id)!
                : json.districts[0]
            );
          }
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handlePrintBriefing = () => {
    window.print();
  };

  const handleCopyReport = async () => {
    const reportText = `REGIONAL DISTRICT STRATEGIC TRAINING REPORT (2026)\nDistrict: ${selectedDistrict.district} (${selectedDistrict.regionCode})\nMajor Industries: ${selectedDistrict.majorIndustries.join(", ")}\nTotal Open Vacancies: ${selectedDistrict.totalVacancies.toLocaleString()}\nTop Roles: ${selectedDistrict.topRoles.join(", ")}\nTop Skills Demanded: ${selectedDistrict.topSkillsDemanded.join(", ")}\nCritical Skill Gap: ${selectedDistrict.criticalSkillGap}\nRecommended Seat Action: ${selectedDistrict.recommendedSeatAdjustment}\nTrainer Upskilling Quota: ${selectedDistrict.trainerUpskillQuota} Faculty\nLab Sandboxes to Upgrade: ${selectedDistrict.labUpgradesRequired} Labs\nVerified Placement Rate: ${selectedDistrict.placementRate}\nActive Trainees: ${selectedDistrict.activeTrainees.toLocaleString()}\nGenerated via SkillBridge AI Decision Intelligence Suite.`;
    let copiedOk = false;
    try {
      await navigator.clipboard.writeText(reportText);
      copiedOk = true;
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = reportText;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        copiedOk = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch { /* clipboard unavailable */ }
    }
    if (copiedOk) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-positive-tint text-positive border border-positive">
              DECENTRALIZED CAPACITY ROADMAP
            </span>
            <span className="text-xs text-ink-faint">•</span>
            <span className="text-xs text-ink-muted">8 Core Industrial Clusters</span>
          </div>
          <h1 className="text-3xl font-black text-ink mt-1">
            District Strategic Training Plans
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Localized vocational seat quotas, faculty upskilling quotas, and lab infrastructure grants tailored to regional industrial corridors.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={handleCopyReport}
            className="btn-secondary text-xs py-2 px-3.5"
          >
            {copied ? (
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" /> Copied Briefing
              </span>
            ) : (
              "Copy Briefing Text"
            )}
          </button>
          <button
            onClick={handlePrintBriefing}
            className="btn-glow text-xs py-2 px-4"
          >
            <Printer className="w-3.5 h-3.5" /> Export PDF Briefing
          </button>
        </div>
      </div>

      {/* Main Grid: District List (Left 5 cols) vs District Deep Dive Dossier (Right 7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: District Corridor Selector */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-ink-faint uppercase tracking-wider">
              Select Regional Corridor
            </h3>
            <span className="text-[10px] font-mono text-ink-faint">
              Click to inspect dossier
            </span>
          </div>

          <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
            {districts.map((d) => {
              const isSelected = selectedDistrict.id === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDistrict(d)}
                  aria-pressed={isSelected}
                  className={`w-full text-left p-4 rounded-xl border transition-colors ${
                    isSelected
                      ? "bg-info-tint border-info shadow-sm"
                      : "bg-canvas border-line hover:border-info hover:bg-raised"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-ink">{d.district}</h4>
                      <span className="text-[10px] font-mono text-ink-muted bg-raised px-1.5 py-0.5 rounded border border-line">
                        {d.regionCode}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold text-positive">
                      {d.placementRate}
                    </span>
                  </div>

                  <p className="text-xs text-ink-muted mb-2 truncate">
                    {d.majorIndustries.slice(0, 2).join(" • ")}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-ink-faint font-mono border-t border-line pt-2">
                    <span className="text-info font-semibold">{d.totalVacancies.toLocaleString()} Vacancies</span>
                    <span className="text-ink-muted">{d.activeTrainees.toLocaleString()} Trainees</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Strategic Action Plan Dossier */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-card p-6 border-info space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase bg-info-tint text-info px-2 py-0.5 rounded border border-info">
                  DISTRICT DOSSIER • {selectedDistrict.regionCode}
                </span>
                <h2 className="text-2xl font-black text-ink mt-1">
                  {selectedDistrict.district} Strategic Training Roadmap
                </h2>
                <p className="text-xs text-ink-muted mt-0.5">
                  Priority: <strong className="text-warning">{selectedDistrict.priorityLevel}</strong>
                </p>
              </div>

              <div className="text-right bg-canvas px-4 py-2.5 rounded-xl border border-line flex-shrink-0">
                <span className="text-2xl font-black text-positive font-mono">
                  {selectedDistrict.placementRate}
                </span>
                <p className="text-[10px] text-ink-faint uppercase font-semibold">Placement Rate</p>
              </div>
            </div>

            {/* Metrics Breakdown Grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-canvas p-3.5 rounded-xl border border-line text-center">
                <span className="text-[10px] text-ink-faint uppercase font-medium">Open Vacancies</span>
                <p className="text-xl font-black text-info mt-0.5">
                  {selectedDistrict.totalVacancies.toLocaleString()}
                </p>
              </div>

              <div className="bg-canvas p-3.5 rounded-xl border border-line text-center">
                <span className="text-[10px] text-ink-faint uppercase font-medium">Active Trainees</span>
                <p className="text-xl font-black text-ink mt-0.5">
                  {selectedDistrict.activeTrainees.toLocaleString()}
                </p>
              </div>

              <div className="bg-canvas p-3.5 rounded-xl border border-line text-center">
                <span className="text-[10px] text-ink-faint uppercase font-medium">Placements Recorded</span>
                <p className="text-xl font-black text-positive mt-0.5">
                  {selectedDistrict.placedTrainees.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Anchor Sectors & Demanded Competencies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-canvas border border-line space-y-2">
                <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider">
                  Major Anchor Sectors
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedDistrict.majorIndustries.map((ind) => (
                    <span
                      key={ind}
                      className="bg-raised text-ink-muted border border-line px-2 py-0.5 rounded text-[11px]"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-canvas border border-line space-y-2">
                <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider">
                  Top Demanded Competencies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedDistrict.topSkillsDemanded.map((skill) => (
                    <span
                      key={skill}
                      className="bg-info-tint text-info border border-info px-2 py-0.5 rounded text-[11px]"
                    >
                      <Check className="w-3 h-3 inline-block mr-1 -mt-0.5" />{skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Strategic Quota & Capacity Interventions */}
            <div className="p-4 rounded-xl bg-info-tint border border-info space-y-3">
              <h4 className="text-xs font-bold text-info uppercase tracking-wider">
                Mandated District Policy Interventions
              </h4>

              <div className="space-y-2 text-xs text-ink-muted">
                <div className="p-3 rounded-lg bg-canvas border border-line flex items-start gap-2.5">
                  <span className="text-info font-bold">1.</span>
                  <div>
                    <strong className="text-ink">Seat Quota Adjustment: </strong>
                    <span>{selectedDistrict.recommendedSeatAdjustment}</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-canvas border border-line flex items-start gap-2.5">
                  <span className="text-info font-bold">2.</span>
                  <div>
                    <strong className="text-ink">Faculty Upskilling Quota: </strong>
                    <span>Schedule industry certification for <strong className="text-warning">{selectedDistrict.trainerUpskillQuota} instructors</strong>.</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-canvas border border-line flex items-start gap-2.5">
                  <span className="text-info font-bold">3.</span>
                  <div>
                    <strong className="text-ink">Lab Infrastructure Grants: </strong>
                    <span>Upgrade <strong className="text-info">{selectedDistrict.labUpgradesRequired} vocational institute labs</strong> with virtual sandboxes.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended New Programs */}
            <div>
              <span className="text-xs font-bold text-ink-faint uppercase tracking-wider block mb-2">
                Recommended New Program Launches for {selectedDistrict.district}:
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedDistrict.recommendedNewCourses.map((crs) => (
                  <span
                    key={crs}
                    className="bg-positive-tint text-positive border border-positive px-3 py-1 rounded-lg text-xs font-semibold"
                  >
                    + {crs}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
