"use client";

import React, { useEffect, useState } from "react";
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
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            District Strategic Training Plans
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Vocational seat quotas, faculty upskilling targets, and lab infrastructure grants across 8 industrial corridors.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button type="button" onClick={handleCopyReport} className="btn-secondary text-xs">
            {copied ? (
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" /> Copied Briefing
              </span>
            ) : (
              "Copy Briefing Text"
            )}
          </button>
          <button type="button" onClick={handlePrintBriefing} className="btn-glow text-xs">
            <Printer className="w-3.5 h-3.5" /> Export PDF Briefing
          </button>
        </div>
      </div>

      {/* Main Master-Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Corridor Selector */}
        <div className="lg:col-span-5 glass-card overflow-hidden">
          <div className="px-4 py-3 border-b border-line flex items-center justify-between text-xs">
            <span className="font-bold text-ink">Regional Corridors</span>
            <span className="text-ink-faint">{districts.length} clusters</span>
          </div>

          <div className="divide-y divide-line max-h-[640px] overflow-y-auto">
            {districts.map((d) => {
              const isSelected = selectedDistrict.id === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDistrict(d)}
                  aria-pressed={isSelected}
                  className={`w-full text-left px-4 py-3.5 transition-colors block space-y-1 border-l-2 ${
                    isSelected
                      ? "bg-info-tint border-l-[var(--sb-cta)]"
                      : "border-l-transparent hover:bg-raised"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-ink">{d.district}</span>
                      <span className="text-[10px] font-mono text-ink-faint">{d.regionCode}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-positive">{d.placementRate}</span>
                  </div>

                  <p className="text-xs text-ink-muted truncate">
                    {d.majorIndustries.slice(0, 2).join(" · ")}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-ink-faint font-mono">
                    <span className="text-info">{d.totalVacancies.toLocaleString()} vacancies</span>
                    <span>{d.activeTrainees.toLocaleString()} trainees</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Clean Hairline Dossier */}
        <div className="lg:col-span-7 glass-card divide-y divide-line overflow-hidden">
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-info font-semibold">
                {selectedDistrict.regionCode} · {selectedDistrict.priorityLevel}
              </span>
              <h2 className="text-2xl font-bold text-ink mt-0.5">
                {selectedDistrict.district} Training Roadmap
              </h2>
            </div>

            <div className="sm:text-right shrink-0">
              <span className="text-2xl font-black text-positive font-mono">
                {selectedDistrict.placementRate}
              </span>
              <p className="text-xs text-ink-faint">Placement rate</p>
            </div>
          </div>

          <dl className="grid grid-cols-3 divide-x divide-line text-center">
            <div className="p-4">
              <dt className="text-xs text-ink-faint">Open vacancies</dt>
              <dd className="text-xl font-bold font-mono text-info mt-0.5">
                {selectedDistrict.totalVacancies.toLocaleString()}
              </dd>
            </div>
            <div className="p-4">
              <dt className="text-xs text-ink-faint">Active trainees</dt>
              <dd className="text-xl font-bold font-mono text-ink mt-0.5">
                {selectedDistrict.activeTrainees.toLocaleString()}
              </dd>
            </div>
            <div className="p-4">
              <dt className="text-xs text-ink-faint">Placements</dt>
              <dd className="text-xl font-bold font-mono text-positive mt-0.5">
                {selectedDistrict.placedTrainees.toLocaleString()}
              </dd>
            </div>
          </dl>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-2">
              <h3 className="font-bold text-ink">Major Anchor Sectors</h3>
              <p className="text-ink-muted leading-relaxed">
                {selectedDistrict.majorIndustries.join(" · ")}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-ink">Top Demanded Competencies</h3>
              <div className="flex flex-wrap gap-1.5">
                {selectedDistrict.topSkillsDemanded.map((skill) => (
                  <span
                    key={skill}
                    className="bg-info-tint text-info border border-info px-2 py-0.5 rounded text-[11px] font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 space-y-3 text-xs">
            <h3 className="font-bold text-ink">Mandated Policy Interventions</h3>
            <ol className="space-y-2 text-ink-muted list-decimal list-inside">
              <li>
                <strong className="text-ink">Seat quota adjustment: </strong>
                {selectedDistrict.recommendedSeatAdjustment}
              </li>
              <li>
                <strong className="text-ink">Faculty upskilling quota: </strong>
                Schedule industry certification for <strong className="text-warning">{selectedDistrict.trainerUpskillQuota} instructors</strong>.
              </li>
              <li>
                <strong className="text-ink">Lab infrastructure grants: </strong>
                Upgrade <strong className="text-info">{selectedDistrict.labUpgradesRequired} vocational institute labs</strong> with virtual sandboxes.
              </li>
            </ol>
          </div>

          <div className="p-6 space-y-2 text-xs">
            <h3 className="font-bold text-ink">Recommended New Programs</h3>
            <div className="flex flex-wrap gap-2">
              {selectedDistrict.recommendedNewCourses.map((crs) => (
                <span
                  key={crs}
                  className="bg-positive-tint text-positive border border-positive px-2.5 py-1 rounded-md font-medium"
                >
                  + {crs}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
