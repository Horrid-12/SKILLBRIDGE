"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { COURSES_CATALOG, CourseData } from "@/lib/intelligenceData";
import { ClipboardList, Zap, Check, GraduationCap } from "lucide-react";

export default function PlacementAnalyticsPage() {
  const [courses, setCourses] = useState<CourseData[]>(COURSES_CATALOG);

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

  const totalEnrolled = courses.reduce((acc, c) => acc + c.enrolled, 0);
  const totalPlaced = courses.reduce((acc, c) => acc + c.placed, 0);
  const overallPlacementRate = Math.round((totalPlaced / (totalEnrolled || 1)) * 100);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-positive-tint text-positive border border-positive">
              OUTCOME VERIFICATION RADAR
            </span>
            <span className="text-xs text-ink-faint">•</span>
            <span className="text-xs text-positive font-mono">
              Training → Placement Feedback Loop
            </span>
          </div>
          <h1 className="text-3xl font-black text-ink mt-1">
            Placement Outcome Analytics
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
            Telemetry tracking graduate hiring conversion, salary benchmarks, and employer satisfaction to feed continuous curriculum alignment.
          </p>
        </div>

        <Link
          href="/policy-decisions"
          className="btn-glow text-xs py-2.5 px-4 self-start sm:self-auto"
        >
          <span className="inline-flex items-center gap-1.5">
            <ClipboardList className="w-3.5 h-3.5" /> Policy Decision Center
          </span>
        </Link>
      </div>

      {/* Before vs After Impact Simulator */}
      <div className="glass-card p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-info shrink-0" />
            <div>
              <h2 className="text-lg font-black text-ink">
                Before → After Policy Impact Model
              </h2>
              <p className="text-xs text-ink-muted">
                Macro-level state vocational health transformation through targeted course modernization and seat rebalancing.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono text-positive bg-positive-tint border border-positive px-3 py-1 rounded-lg self-start sm:self-auto">
            Simulated / Prototype Model
          </span>
        </div>

        {/* 3-Stage Transformation Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Col 1: Current State */}
          <div className="lg:col-span-4 bg-canvas p-4 rounded-xl border border-critical space-y-3">
            <div className="flex items-center justify-between border-b border-line pb-2">
              <span className="text-xs font-bold text-critical uppercase tracking-wider">
                1. Current Baseline State
              </span>
              <span className="text-[10px] font-mono text-ink-faint">Unreformed</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-surface border border-line">
                <span className="text-[10px] text-ink-faint">Skill Alignment</span>
                <p className="text-lg font-black font-mono text-critical mt-0.5">58%</p>
              </div>
              <div className="p-2.5 rounded-lg bg-surface border border-line">
                <span className="text-[10px] text-ink-faint">Placement Rate</span>
                <p className="text-lg font-black font-mono text-warning mt-0.5">67%</p>
              </div>
              <div className="p-2.5 rounded-lg bg-surface border border-line">
                <span className="text-[10px] text-ink-faint">Employer Satisfaction</span>
                <p className="text-lg font-black font-mono text-warning mt-0.5">64%</p>
              </div>
              <div className="p-2.5 rounded-lg bg-surface border border-line">
                <span className="text-[10px] text-ink-faint">State Skill Gap</span>
                <p className="text-lg font-black font-mono text-critical mt-0.5">42%</p>
              </div>
            </div>
          </div>

          {/* Col 2: Recommended Interventions */}
          <div className="lg:col-span-4 bg-info-tint p-4 rounded-xl border border-info space-y-2.5 text-xs">
            <div className="flex items-center justify-between border-b border-line pb-2">
              <span className="text-xs font-bold text-info uppercase tracking-wider">
                2. Mandated Interventions
              </span>
              <span className="text-[10px] font-mono text-info">AI Blueprint</span>
            </div>

            <ul className="space-y-1.5 text-ink">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-info shrink-0" />
                <span>Modernize <strong>8 vocational curricula</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-info shrink-0" />
                <span>Launch <strong>3 emerging technology tracks</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-info shrink-0" />
                <span>Upskill <strong>27 certified trainers</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-info shrink-0" />
                <span>Upgrade <strong>14 virtual sandbox labs</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-info shrink-0" />
                <span>Reallocate <strong>650 oversupplied seats</strong></span>
              </li>
            </ul>
          </div>

          {/* Col 3: Projected Scenario */}
          <div className="lg:col-span-4 bg-positive-tint p-4 rounded-xl border border-positive space-y-3">
            <div className="flex items-center justify-between border-b border-line pb-2">
              <span className="text-xs font-bold text-positive uppercase tracking-wider">
                3. Projected Scenario
              </span>
              <span className="text-[10px] font-mono text-positive">Simulated Target</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-surface border border-line">
                <span className="text-[10px] text-ink-faint">Skill Alignment</span>
                <p className="text-lg font-black font-mono text-positive mt-0.5">87%</p>
              </div>
              <div className="p-2.5 rounded-lg bg-surface border border-line">
                <span className="text-[10px] text-ink-faint">Placement Rate</span>
                <p className="text-lg font-black font-mono text-positive mt-0.5">79%</p>
              </div>
              <div className="p-2.5 rounded-lg bg-surface border border-line">
                <span className="text-[10px] text-ink-faint">Employer Satisfaction</span>
                <p className="text-lg font-black font-mono text-positive mt-0.5">82%</p>
              </div>
              <div className="p-2.5 rounded-lg bg-surface border border-line">
                <span className="text-[10px] text-ink-faint">State Skill Gap</span>
                <p className="text-lg font-black font-mono text-positive mt-0.5">19%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Placement Table */}
      <div className="glass-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-line pb-3">
          <div>
            <h3 className="text-base font-bold text-ink flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Course-by-Course Placement Outcome Register
            </h3>
            <p className="text-xs text-ink-muted">
              Correlating curriculum modernization score directly against verified hiring velocity.
            </p>
          </div>
          <span className="text-xs font-mono text-ink-muted bg-canvas px-3 py-1 rounded-lg border border-line self-start sm:self-auto">
            Overall Placement: <strong className="text-positive">{overallPlacementRate}%</strong> ({totalPlaced.toLocaleString()} / {totalEnrolled.toLocaleString()})
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-line text-ink-faint uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-bold">Course Title &amp; ID</th>
                <th className="pb-3 font-bold text-center">Alignment</th>
                <th className="pb-3 font-bold text-center">Enrolled</th>
                <th className="pb-3 font-bold text-center">Placed</th>
                <th className="pb-3 font-bold text-center">Placement Rate</th>
                <th className="pb-3 font-bold text-center">Avg Package</th>
                <th className="pb-3 font-bold text-center">Time to Hire</th>
                <th className="pb-3 font-bold text-center">Status</th>
                <th className="pb-3 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {courses.map((c) => (
                <tr key={c.id} className="hover:bg-raised transition-colors">
                  <td className="py-3.5 pr-3">
                    <p className="font-bold text-ink text-xs">{c.name}</p>
                    <span className="text-[10px] font-mono text-ink-faint">{c.code} • {c.duration}</span>
                  </td>

                  <td className="py-3.5 px-2 text-center font-mono font-bold">
                    <span
                      className={`px-2 py-1 rounded border ${
                        c.alignmentScore >= 85
                          ? "bg-positive-tint text-positive border-positive"
                          : c.alignmentScore >= 60
                          ? "bg-warning-tint text-warning border-warning"
                          : "bg-critical-tint text-critical border-critical"
                      }`}
                    >
                      {c.alignmentScore}%
                    </span>
                  </td>

                  <td className="py-3.5 px-2 text-center font-mono text-ink-muted">
                    {c.enrolled}
                  </td>

                  <td className="py-3.5 px-2 text-center font-mono font-bold text-positive">
                    {c.placed}
                  </td>

                  <td className="py-3.5 px-2 text-center">
                    <span className="text-xs font-mono font-black text-ink">
                      {c.placementRate}%
                    </span>
                  </td>

                  <td className="py-3.5 px-2 text-center font-mono font-bold text-positive">
                    {c.alignmentScore > 80 ? "₹7.8 LPA" : c.alignmentScore > 60 ? "₹5.6 LPA" : "₹3.1 LPA"}
                  </td>

                  <td className="py-3.5 px-2 text-center font-mono text-ink-muted">
                    {c.alignmentScore > 80 ? "42 Days" : c.alignmentScore > 60 ? "75 Days" : "130+ Days"}
                  </td>

                  <td className="py-3.5 px-2 text-center">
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

                  <td className="py-3.5 pl-2 text-right">
                    <Link
                      href="/courses"
                      className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-info-tint text-info hover:bg-brand-500 hover:text-brand-50 border border-info transition-colors whitespace-nowrap"
                    >
                      Audit →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
