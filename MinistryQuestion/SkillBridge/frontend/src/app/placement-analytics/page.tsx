"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { COURSES_CATALOG, CourseData } from "@/lib/intelligenceData";
import { ClipboardList, Check, GraduationCap } from "lucide-react";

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
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Placement Outcome Analytics
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Graduate hiring conversion, starting salary benchmarks, and time-to-hire across accredited programs.
          </p>
        </div>

        <Link href="/policy-decisions" className="btn-glow text-xs self-start sm:self-auto">
          <ClipboardList className="w-3.5 h-3.5" /> Policy Decision Center
        </Link>
      </div>

      {/* Before vs After Impact Model (single hairline-divided panel) */}
      <section className="glass-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-ink">Before → After Policy Impact Model</h2>
            <p className="text-xs text-ink-muted">
              Macro-level state vocational outcomes through targeted modernization and seat rebalancing.
            </p>
          </div>
          <span className="text-xs font-mono text-ink-faint">Simulated prototype model</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-line">
          <div className="p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-critical">1. Current Baseline</span>
              <span className="text-ink-faint font-mono">Unreformed</span>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-ink-faint">Skill alignment</dt>
                <dd className="text-lg font-bold font-mono tabular-nums text-critical">58%</dd>
              </div>
              <div>
                <dt className="text-ink-faint">Placement rate</dt>
                <dd className="text-lg font-bold font-mono tabular-nums text-warning">67%</dd>
              </div>
              <div>
                <dt className="text-ink-faint">Employer satisfaction</dt>
                <dd className="text-lg font-bold font-mono tabular-nums text-warning">64%</dd>
              </div>
              <div>
                <dt className="text-ink-faint">State skill gap</dt>
                <dd className="text-lg font-bold font-mono tabular-nums text-critical">42%</dd>
              </div>
            </dl>
          </div>

          <div className="p-5 space-y-3 bg-info-tint/50">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-info">2. Mandated Interventions</span>
              <span className="text-info font-mono">Blueprint</span>
            </div>
            <ul className="space-y-1.5 text-xs text-ink">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-info shrink-0" /> Modernize 8 vocational curricula</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-info shrink-0" /> Launch 3 emerging technology tracks</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-info shrink-0" /> Upskill 27 certified trainers</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-info shrink-0" /> Upgrade 14 virtual sandbox labs</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-info shrink-0" /> Reallocate 650 oversupplied seats</li>
            </ul>
          </div>

          <div className="p-5 space-y-3 bg-positive-tint/50">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-positive">3. Projected Scenario</span>
              <span className="text-positive font-mono">Target</span>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-ink-faint">Skill alignment</dt>
                <dd className="text-lg font-bold font-mono tabular-nums text-positive">87%</dd>
              </div>
              <div>
                <dt className="text-ink-faint">Placement rate</dt>
                <dd className="text-lg font-bold font-mono tabular-nums text-positive">79%</dd>
              </div>
              <div>
                <dt className="text-ink-faint">Employer satisfaction</dt>
                <dd className="text-lg font-bold font-mono tabular-nums text-positive">82%</dd>
              </div>
              <div>
                <dt className="text-ink-faint">State skill gap</dt>
                <dd className="text-lg font-bold font-mono tabular-nums text-positive">19%</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Main Placement Table */}
      <section className="glass-card overflow-hidden">
        <div className="px-5 py-4 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-ink flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Course Placement Register
            </h2>
            <p className="text-xs text-ink-muted">
              Correlating curriculum alignment scores with graduate hiring velocity.
            </p>
          </div>
          <span className="text-xs font-mono text-ink-muted">
            Overall: <strong className="text-positive">{overallPlacementRate}%</strong> ({totalPlaced.toLocaleString()} / {totalEnrolled.toLocaleString()})
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-line text-ink-faint text-[11px]">
                <th className="py-3 px-5 font-medium">Course</th>
                <th className="py-3 px-3 font-medium text-right">Alignment</th>
                <th className="py-3 px-3 font-medium text-right">Enrolled</th>
                <th className="py-3 px-3 font-medium text-right">Placed</th>
                <th className="py-3 px-3 font-medium text-right">Rate</th>
                <th className="py-3 px-3 font-medium text-right">Avg Package</th>
                <th className="py-3 px-3 font-medium text-right">Time to Hire</th>
                <th className="py-3 px-3 font-medium">Status</th>
                <th className="py-3 px-5 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {courses.map((c) => (
                <tr key={c.id} className="hover:bg-raised transition-colors">
                  <td className="py-3 px-5">
                    <p className="font-semibold text-ink">{c.name}</p>
                    <span className="text-[11px] font-mono text-ink-faint">{c.code} · {c.duration}</span>
                  </td>

                  <td
                    className={`py-3 px-3 text-right font-mono tabular-nums font-bold ${
                      c.alignmentScore >= 85
                        ? "text-positive"
                        : c.alignmentScore >= 60
                        ? "text-warning"
                        : "text-critical"
                    }`}
                  >
                    {c.alignmentScore}%
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums text-ink-muted">
                    {c.enrolled}
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-positive">
                    {c.placed}
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums font-bold text-ink">
                    {c.placementRate}%
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-positive whitespace-nowrap">
                    {c.alignmentScore > 80 ? "₹7.8 LPA" : c.alignmentScore > 60 ? "₹5.6 LPA" : "₹3.1 LPA"}
                  </td>

                  <td className="py-3 px-3 text-right font-mono tabular-nums text-ink-muted whitespace-nowrap">
                    {c.alignmentScore > 80 ? "42 days" : c.alignmentScore > 60 ? "75 days" : "130+ days"}
                  </td>

                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap ${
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
                    <Link href="/courses" className="text-xs font-semibold text-info hover:underline whitespace-nowrap">
                      Audit →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
