"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { COURSES_CATALOG, CourseData } from "@/lib/intelligenceData";
import { ClipboardList, Users, AlertTriangle, Info, Check, Monitor } from "lucide-react";

export default function CapacityPlannerPage() {
  const [courses, setCourses] = useState<CourseData[]>(COURSES_CATALOG);
  const [filterType, setFilterType] = useState<"All" | "Trainer Deficit" | "Lab Gap">("All");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/courses")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((json) => {
        if (!cancelled && Array.isArray(json?.courses)) setCourses(json.courses);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const totalRequiredTrainers = courses.reduce((acc, c) => acc + c.trainerRequirement.required, 0);
  const totalAvailableTrainers = courses.reduce((acc, c) => acc + c.trainerRequirement.available, 0);
  const netTrainerGap = totalRequiredTrainers - totalAvailableTrainers;
  const coursesWithTrainerGap = courses.filter((c) => c.trainerRequirement.gap > 0).length;
  const coursesWithLabGap = courses.filter((c) => c.equipmentRequirement.labGap.length > 0).length;

  const filteredCourses = courses.filter((c) => {
    if (filterType === "Trainer Deficit") return c.trainerRequirement.gap > 0;
    if (filterType === "Lab Gap") return c.equipmentRequirement.labGap.length > 0;
    return true;
  });

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-warning-tint text-warning border border-warning">
              FACULTY &amp; INFRASTRUCTURE READINESS
            </span>
            <span className="text-xs text-ink-faint">•</span>
            <span className="text-xs text-positive font-mono">
              State Vocational Capacity Mapping
            </span>
          </div>
          <h1 className="text-3xl font-black text-ink mt-1">
            Trainer &amp; Equipment Capacity Planner
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Evaluate instructor certified capacity, specialized virtual lab equipment, and Capex investment quotas before launching courses.
          </p>
        </div>

        <Link
          href="/policy-decisions"
          className="btn-glow text-xs py-2.5 px-4 self-start sm:self-auto"
        >
          <span className="inline-flex items-center gap-1.5">
            <ClipboardList className="w-3.5 h-3.5" /> View Policy Decision Center
          </span>
        </Link>
      </div>

      {/* Summary KPI Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 border-warning text-center">
          <span className="text-[11px] font-bold text-ink-faint uppercase tracking-wider block">
            State Trainer Deficit
          </span>
          <p className="text-2xl font-black font-mono text-warning mt-1 whitespace-nowrap">
            {netTrainerGap} Instructors
          </p>
          <span className="text-[10px] text-ink-muted font-mono mt-0.5 block">
            Across {coursesWithTrainerGap} technical tracks
          </span>
        </div>

        <div className="glass-card p-5 border-info text-center">
          <span className="text-[11px] font-bold text-ink-faint uppercase tracking-wider block">
            Lab Upgrades Required
          </span>
          <p className="text-2xl font-black font-mono text-info mt-1 whitespace-nowrap">
            {coursesWithLabGap} Labs
          </p>
          <span className="text-[10px] text-ink-muted font-mono mt-0.5 block">
            Virtual Cloud &amp; IIoT Sandboxes
          </span>
        </div>

        <div className="glass-card p-5 border-positive text-center">
          <span className="text-[11px] font-bold text-ink-faint uppercase tracking-wider block">
            Active Technical Faculty
          </span>
          <p className="text-2xl font-black font-mono text-positive mt-1 whitespace-nowrap">
            {totalAvailableTrainers} Certified
          </p>
          <span className="text-[10px] text-ink-muted font-mono mt-0.5 block">
            Target: {totalRequiredTrainers} Instructors
          </span>
        </div>

        <div className="glass-card p-5 text-center">
          <span className="text-[11px] font-bold text-ink-faint uppercase tracking-wider block">
            Estimated Capex Required
          </span>
          <p className="text-2xl font-black font-mono text-ink mt-1 whitespace-nowrap">
            ₹48.5 Lakhs
          </p>
          <span className="text-[10px] text-ink-muted font-mono mt-0.5 block">
            Offset by Typing Seat Reallocations
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 glass-card p-4">
        <span className="text-xs font-bold text-ink-muted uppercase tracking-wider">
          Filter Capacity Readiness:
        </span>
        <div className="flex items-center gap-2 flex-wrap">
          {(["All", "Trainer Deficit", "Lab Gap"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              aria-pressed={filterType === t}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                filterType === t
                  ? "bg-brand-500 text-brand-50 border-brand-500"
                  : "bg-canvas text-ink-muted border-line hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Main Course Capacity List */}
      <div className="space-y-4">
        {filteredCourses.map((c) => {
          const hasTrainerGap = c.trainerRequirement.gap > 0;
          const hasTrainerSurplus = c.trainerRequirement.gap < 0;
          const hasLabGap = c.equipmentRequirement.labGap.length > 0;

          return (
            <div key={c.id} className="glass-card p-5 space-y-4">
              {/* Row Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-info">{c.code}</span>
                    <span className="text-xs text-ink-faint">•</span>
                    <span className="text-xs text-ink-muted">{c.duration}</span>
                  </div>
                  <h3 className="text-base font-bold text-ink mt-0.5">{c.name}</h3>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto flex-wrap">
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                      hasTrainerGap || hasLabGap ? "badge-update" : "badge-aligned"
                    }`}
                  >
                    {hasTrainerGap ? `Trainer Gap: -${c.trainerRequirement.gap}` : "Faculty Aligned"}
                  </span>
                  <span className="text-xs font-mono text-positive font-bold bg-canvas border border-line px-2.5 py-1 rounded-lg">
                    Capex: {c.equipmentRequirement.estimatedCapex}
                  </span>
                </div>
              </div>

              {/* Grid: Trainer Capacity vs Equipment Requirements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Trainer Capacity Box */}
                <div className="p-4 rounded-xl bg-canvas border border-line space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-ink-muted uppercase tracking-wider flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> Instructor Capacity
                    </span>
                    <span className="text-xs font-mono text-ink-muted">
                      Req: <strong className="text-ink">{c.trainerRequirement.required}</strong> | Avail:{" "}
                      <strong className="text-ink">{c.trainerRequirement.available}</strong>
                    </span>
                  </div>

                  {hasTrainerGap && (
                    <div className="p-2.5 rounded-lg bg-warning-tint border border-warning text-[11px] text-ink">
                      <AlertTriangle className="w-3 h-3 text-warning inline-block mr-1 -mt-0.5" />
                      <strong>
                        Faculty Shortage: {c.trainerRequirement.gap} Certified{" "}
                        {c.trainerRequirement.gap === 1 ? "Trainer" : "Trainers"} needed.
                      </strong>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {c.trainerRequirement.skillsNeeded.map((sn) => (
                          <span key={sn} className="bg-surface text-warning border border-warning px-1.5 py-0.5 rounded font-mono text-[10px]">
                            {sn}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {hasTrainerSurplus && (
                    <div className="p-2.5 rounded-lg bg-info-tint border border-info text-[11px] text-ink">
                      <Info className="w-3 h-3 text-info inline-block mr-1 -mt-0.5" />
                      <strong>Faculty Surplus: {Math.abs(c.trainerRequirement.gap)} traditional typing instructors available for digital upskilling.</strong>
                    </div>
                  )}

                  {!hasTrainerGap && !hasTrainerSurplus && (
                    <div className="p-2.5 rounded-lg bg-positive-tint border border-positive text-[11px] text-ink">
                      <Check className="w-3 h-3 text-positive inline-block mr-1 -mt-0.5" />
                      Faculty capacity fully staffed for active cohort.
                    </div>
                  )}
                </div>

                {/* Equipment & Virtual Labs Box */}
                <div className="p-4 rounded-xl bg-canvas border border-line space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-ink-muted uppercase tracking-wider flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5" /> Equipment &amp; Lab Sandbox
                    </span>
                    <span className="text-xs font-mono text-ink-muted">
                      Readiness Score: <strong className="text-ink">{c.scoreBreakdown.practicalLabReadiness}/10</strong>
                    </span>
                  </div>

                  <div className="text-xs text-ink-muted space-y-1.5">
                    <p className="text-[11px] text-ink-muted">
                      Required Labs: <span className="text-ink font-medium">{c.equipmentRequirement.requiredLabs.join(", ")}</span>
                    </p>
                    {hasLabGap ? (
                      <div className="p-2.5 rounded-lg bg-critical-tint border border-critical text-[11px] text-ink">
                        <AlertTriangle className="w-3 h-3 text-critical inline-block mr-1 -mt-0.5" />
                        <strong>Missing Hardware / Sandboxes:</strong> {c.equipmentRequirement.labGap.join(", ")}
                      </div>
                    ) : (
                      <div className="p-2.5 rounded-lg bg-positive-tint border border-positive text-[11px] text-ink">
                        <Check className="w-3 h-3 text-positive inline-block mr-1 -mt-0.5" />
                        All required virtual and physical lab sandboxes available.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Recommended Policy Action Bar */}
              <div className="p-3.5 rounded-xl bg-info-tint border border-info flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-bold text-info uppercase font-mono text-[11px]">
                    Recommended Capacity Action:
                  </span>
                  <p className="text-ink mt-0.5">{c.policyActionDetails}</p>
                </div>
                <Link
                  href="/curriculum-advisor"
                  className="px-3 py-1.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-brand-50 font-semibold text-xs transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  Audit Syllabus →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
