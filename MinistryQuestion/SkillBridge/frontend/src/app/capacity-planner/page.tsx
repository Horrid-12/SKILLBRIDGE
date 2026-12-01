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
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Trainer &amp; Equipment Capacity Planner
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Instructor readiness, specialized sandbox requirements, and Capex quotas before launching courses.
          </p>
        </div>

        <Link href="/policy-decisions" className="btn-glow text-xs self-start sm:self-auto">
          <ClipboardList className="w-3.5 h-3.5" /> Policy Decision Center
        </Link>
      </div>

      {/* Unified Hairline KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-line border border-line rounded-xl overflow-hidden bg-surface">
        <div className="p-4">
          <span className="text-xs text-ink-faint">State trainer deficit</span>
          <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-warning mt-1">
            {netTrainerGap} instructors
          </p>
          <span className="text-[11px] text-ink-muted">Across {coursesWithTrainerGap} technical tracks</span>
        </div>

        <div className="p-4">
          <span className="text-xs text-ink-faint">Lab upgrades required</span>
          <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-info mt-1">
            {coursesWithLabGap} labs
          </p>
          <span className="text-[11px] text-ink-muted">Virtual Cloud &amp; IIoT sandboxes</span>
        </div>

        <div className="p-4">
          <span className="text-xs text-ink-faint">Active technical faculty</span>
          <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-positive mt-1">
            {totalAvailableTrainers} certified
          </p>
          <span className="text-[11px] text-ink-muted">Target: {totalRequiredTrainers} instructors</span>
        </div>

        <div className="p-4">
          <span className="text-xs text-ink-faint">Estimated Capex required</span>
          <p className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-ink mt-1">
            ₹48.5 Lakhs
          </p>
          <span className="text-[11px] text-ink-muted">Offset by typing seat cuts</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <span className="text-xs font-medium text-ink-muted">
          Showing {filteredCourses.length} of {courses.length} vocational tracks
        </span>
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-surface border border-line">
          {(["All", "Trainer Deficit", "Lab Gap"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              aria-pressed={filterType === t}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                filterType === t
                  ? "bg-brand-500 text-brand-50"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Hairline Course Capacity Rows */}
      <div className="glass-card divide-y divide-line overflow-hidden">
        {filteredCourses.map((c) => {
          const hasTrainerGap = c.trainerRequirement.gap > 0;
          const hasTrainerSurplus = c.trainerRequirement.gap < 0;
          const hasLabGap = c.equipmentRequirement.labGap.length > 0;

          return (
            <div key={c.id} className="p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-info">{c.code}</span>
                    <span className="text-ink-faint">·</span>
                    <span className="text-ink-faint">{c.duration}</span>
                  </div>
                  <h2 className="text-base font-bold text-ink mt-0.5">{c.name}</h2>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto flex-wrap">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      hasTrainerGap || hasLabGap ? "badge-update" : "badge-aligned"
                    }`}
                  >
                    {hasTrainerGap ? `Trainer Gap: -${c.trainerRequirement.gap}` : "Faculty Aligned"}
                  </span>
                  <span className="text-xs font-mono font-semibold text-positive">
                    Capex: {c.equipmentRequirement.estimatedCapex}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 border-t border-line text-xs">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-ink-muted">
                    <span className="font-semibold text-ink inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> Instructor Capacity
                    </span>
                    <span className="font-mono tabular-nums">
                      Req <strong className="text-ink">{c.trainerRequirement.required}</strong> / Avail{" "}
                      <strong className="text-ink">{c.trainerRequirement.available}</strong>
                    </span>
                  </div>

                  {hasTrainerGap && (
                    <p className="text-warning font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" />
                      {c.trainerRequirement.gap} certified{" "}
                      {c.trainerRequirement.gap === 1 ? "trainer" : "trainers"} needed ({c.trainerRequirement.skillsNeeded.join(", ")}).
                    </p>
                  )}
                  {hasTrainerSurplus && (
                    <p className="text-info">
                      <Info className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" />
                      {Math.abs(c.trainerRequirement.gap)} instructors available for digital upskilling.
                    </p>
                  )}
                  {!hasTrainerGap && !hasTrainerSurplus && (
                    <p className="text-positive">
                      <Check className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" />
                      Faculty capacity fully staffed for active cohort.
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-ink-muted">
                    <span className="font-semibold text-ink inline-flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5" /> Equipment &amp; Lab Sandbox
                    </span>
                    <span className="font-mono tabular-nums">
                      Readiness <strong className="text-ink">{c.scoreBreakdown.practicalLabReadiness}/10</strong>
                    </span>
                  </div>
                  <p className="text-ink-muted">
                    Required: <span className="text-ink">{c.equipmentRequirement.requiredLabs.join(", ")}</span>
                  </p>
                  {hasLabGap ? (
                    <p className="text-critical font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" />
                      Missing: {c.equipmentRequirement.labGap.join(", ")}
                    </p>
                  ) : (
                    <p className="text-positive">
                      <Check className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" />
                      All required virtual and physical lab sandboxes available.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2.5 border-t border-line text-xs">
                <p className="text-ink-muted">
                  <strong className="text-ink">Action: </strong>
                  {c.policyActionDetails}
                </p>
                <Link href="/curriculum-advisor" className="text-xs font-semibold text-info hover:underline shrink-0">
                  Audit syllabus →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
