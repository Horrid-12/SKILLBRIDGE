"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { COURSES_CATALOG, CourseData } from "@/lib/intelligenceData";
import ScoreExplainerModal from "@/components/ScoreExplainerModal";
import CourseModal from "@/components/CourseModal";
import { Button } from "@/components/ui";
import { Search, AlertTriangle, Info, ArrowRight } from "lucide-react";

type Lens = "student" | "admin";

export default function CoursesPage() {
  const [courses, setCourses] = useState<CourseData[]>(COURSES_CATALOG);
  const [lens, setLens] = useState<Lens>("student");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [explainingCourse, setExplainingCourse] = useState<CourseData | null>(null);
  const [inspectingCourse, setInspectingCourse] = useState<CourseData | null>(null);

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

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.activeSkills ?? []).some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (c.missingSkills ?? []).some((m) => m.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus =
      selectedStatus === "All" ||
      (selectedStatus === "Aligned" && c.decisionStatus === "ALIGNED") ||
      (selectedStatus === "Update Needed" && c.decisionStatus === "UPDATE REQUIRED") ||
      (selectedStatus === "Oversupplied" && c.decisionStatus === "OBSOLETE / OVERSUPPLIED") ||
      (selectedStatus === "Emerging" && c.decisionStatus === "EMERGING / HIGH PRIORITY");

    return matchesSearch && matchesStatus;
  });

  const alignedCount = courses.filter((c) => c.decisionStatus === "ALIGNED").length;
  const updateCount = courses.filter((c) => c.decisionStatus === "UPDATE REQUIRED").length;
  const oversuppliedCount = courses.filter((c) => c.decisionStatus === "OBSOLETE / OVERSUPPLIED").length;
  const emergingCount = courses.filter((c) => c.decisionStatus === "EMERGING / HIGH PRIORITY").length;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            {lens === "student" ? "Accredited Courses" : "Course Modernization Tracker"}
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            {lens === "student"
              ? `${courses.length} accredited programs — skills covered, duration, and graduate placement rates.`
              : "6-factor Course Modernization Scores (0–100), missing industry modules, and syllabus actions."}
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-2">
          <div
            className="inline-flex p-1 rounded-lg bg-surface border border-line"
            role="tablist"
            aria-label="Catalog view"
          >
            {([
              { key: "student", label: "Student" },
              { key: "admin", label: "Administrator" },
            ] as const).map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={lens === opt.key}
                onClick={() => setLens(opt.key)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors ${
                  lens === opt.key
                    ? "bg-brand-500 text-brand-50"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {lens === "admin" && (
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="badge-aligned px-2.5 py-0.5 rounded-full font-semibold">
                {alignedCount} Aligned
              </span>
              <span className="badge-update px-2.5 py-0.5 rounded-full font-semibold">
                {updateCount} Update Needed
              </span>
              <span className="badge-critical px-2.5 py-0.5 rounded-full font-semibold">
                {oversuppliedCount} Oversupplied
              </span>
              <span className="bg-info-tint text-info border border-info px-2.5 py-0.5 rounded-full font-semibold">
                {emergingCount} Emerging
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="w-full md:w-96">
          <label htmlFor="course-search" className="block text-xs font-medium text-ink-muted mb-1">
            Search courses
          </label>
          <div className="relative">
            <input
              id="course-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by course name, code, or skill..."
              className="w-full bg-surface border border-line rounded-lg pl-9 pr-4 py-2 text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-info"
            />
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-ink-faint" />
          </div>
        </div>

        {lens === "admin" && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {["All", "Aligned", "Update Needed", "Oversupplied", "Emerging"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap border ${
                  selectedStatus === st
                    ? "bg-brand-500 text-brand-50 border-brand-500"
                    : "bg-surface text-ink-muted border-line hover:text-ink"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Hairline Course Catalog List */}
      <div className="glass-card overflow-hidden">
        {filteredCourses.length === 0 ? (
          <div className="p-12 text-center text-ink-muted">
            <p className="text-base font-bold text-ink mb-1">No matching courses found</p>
            <p className="text-xs">
              {lens === "student"
                ? "Try adjusting your search terms."
                : "Try adjusting your search terms or filter selection."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-line">
            {filteredCourses.map((c) => {
              const isAligned = c.decisionStatus === "ALIGNED";
              const isUpdateNeeded = c.decisionStatus === "UPDATE REQUIRED";
              const isEmerging = c.decisionStatus === "EMERGING / HIGH PRIORITY";

              if (lens === "student") {
                return (
                  <div key={c.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-raised/40 transition-colors">
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h2 className="text-base font-bold text-ink">{c.name}</h2>
                        <span className="text-xs text-ink-faint font-mono">
                          {c.code} · {c.duration}
                        </span>
                      </div>

                      <p className="text-xs text-ink-muted">
                        Graduates placed: <strong className="text-ink font-mono">{c.placed}/{c.enrolled}</strong> ({c.placementRate}%) · Annual intake:{" "}
                        <strong className="text-ink font-mono">{c.annualIntake}</strong> seats
                      </p>

                      <p className="text-xs text-ink-muted">
                        <span className="text-ink-faint">Skills: </span>
                        {c.activeSkills.join(" · ")}
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <div className="sm:text-right">
                        <span className="text-xl font-bold font-mono tabular-nums text-positive block leading-none">
                          {c.placementRate}%
                        </span>
                        <span className="text-[11px] text-ink-faint">placement rate</span>
                      </div>
                      <Button variant="default" size="sm" href="/career-readiness">
                        Check Readiness
                      </Button>
                    </div>
                  </div>
                );
              }

              return (
                <div key={c.id} className="p-5 space-y-3 hover:bg-raised/40 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h2 className="text-base font-bold text-ink">{c.name}</h2>
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                            isAligned
                              ? "badge-aligned"
                              : isUpdateNeeded
                              ? "badge-update"
                              : isEmerging
                              ? "bg-info-tint text-info border-info"
                              : "badge-critical"
                          }`}
                        >
                          {c.decisionStatus}
                        </span>
                        <span className="text-xs text-ink-faint font-mono">
                          {c.code} · {c.duration}
                        </span>
                      </div>

                      <p className="text-xs text-ink-muted">
                        Enrolled: <strong className="text-ink font-mono">{c.enrolled}</strong> · Placed:{" "}
                        <strong className="text-positive font-mono">{c.placed}</strong> ({c.placementRate}%) · Intake:{" "}
                        <span className="font-mono">{c.annualIntake} seats</span>
                      </p>

                      <p className="text-xs text-ink-muted">
                        <span className="text-ink-faint">Syllabus: </span>
                        {c.activeSkills.slice(0, 5).join(" · ")}
                      </p>

                      {c.missingSkills && c.missingSkills.length > 0 && (
                        <p className="text-xs text-critical font-medium inline-flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          Missing modules: {c.missingSkills.join(", ")}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                      <div className="text-right">
                        <button
                          type="button"
                          onClick={() => setExplainingCourse(c)}
                          className="text-left group"
                        >
                          <span
                            className={`font-mono font-bold text-lg tabular-nums ${
                              c.alignmentScore >= 85
                                ? "text-positive"
                                : c.alignmentScore >= 60
                                ? "text-warning"
                                : "text-critical"
                            }`}
                          >
                            {c.alignmentScore}/100
                          </span>
                          <span className="block text-[11px] text-info group-hover:underline inline-flex items-center gap-1">
                            Explain score <Info className="w-3 h-3" />
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setInspectingCourse(c)}
                          className="btn-secondary text-xs py-1.5 px-3"
                        >
                          Inspect
                        </button>
                        <Link
                          href="/curriculum-advisor"
                          className="btn-glow text-xs py-1.5 px-3"
                        >
                          AI Upgrade <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-ink-muted border-t border-line pt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span>
                      <strong className="font-mono text-ink mr-1.5">{c.recommendedAction}:</strong>
                      {c.policyActionDetails}
                    </span>
                    <span className="text-[11px] font-mono text-ink-faint">Reviewed {c.lastReviewed}</span>
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ScoreExplainerModal
        course={explainingCourse}
        onClose={() => setExplainingCourse(null)}
      />

      <CourseModal
        course={
          inspectingCourse
            ? {
                id: inspectingCourse.id,
                name: inspectingCourse.name,
                provider: inspectingCourse.provider,
                duration: inspectingCourse.duration,
                enrolled: inspectingCourse.enrolled,
                placement: inspectingCourse.placementRate,
                alignment: inspectingCourse.alignmentScore,
                status:
                  inspectingCourse.decisionStatus === "ALIGNED"
                    ? "Aligned"
                    : inspectingCourse.decisionStatus === "UPDATE REQUIRED"
                    ? "Update Needed"
                    : inspectingCourse.decisionStatus === "EMERGING / HIGH PRIORITY"
                    ? "Emerging"
                    : "Oversupplied",
                skills: inspectingCourse.activeSkills,
                curriculum_summary: inspectingCourse.scoreExplanation,
                missing_skills: inspectingCourse.missingSkills,
                last_reviewed: inspectingCourse.lastReviewed,
              }
            : null
        }
        onClose={() => setInspectingCourse(null)}
        onCourseUpdated={(updated) => {
          setCourses((prev) =>
            prev.map((c) =>
              c.id === updated.id
                ? {
                    ...c,
                    alignmentScore: updated.alignment,
                    activeSkills: updated.skills,
                    missingSkills: updated.missing_skills ?? [],
                    decisionStatus: updated.status === "Aligned" ? "ALIGNED" : c.decisionStatus,
                  }
                : c
            )
          );
        }}
      />
    </main>
  );
}
