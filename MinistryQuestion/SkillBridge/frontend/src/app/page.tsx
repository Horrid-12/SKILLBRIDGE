"use client";

import React, { useState } from "react";
import Link from "next/link";
import SihDemoModal from "@/components/SihDemoModal";
import { Button } from "@/components/ui";
import { EMPLOYER_PARTNERS_DATA, SKILL_INTELLIGENCE_DATA } from "@/lib/intelligenceData";
import {
  Rocket,
  ArrowRight,
  ChevronDown,
  Radio,
  Microscope,
  Scale,
  Map,
  Bot,
  RefreshCw,
} from "lucide-react";

export default function Home() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [showLoop, setShowLoop] = useState(false);

  const topSkills = SKILL_INTELLIGENCE_DATA.slice(0, 5);
  const totalOpenRoles = EMPLOYER_PARTNERS_DATA.reduce((sum, e) => sum + e.openings, 0);
  const avgSatisfaction = Math.round(
    EMPLOYER_PARTNERS_DATA.reduce((sum, e) => sum + e.satisfactionRate, 0) /
      EMPLOYER_PARTNERS_DATA.length
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Split Product-First Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5 pt-2">
          <p className="text-xs font-medium text-info">
            Vocational Training &amp; Labour-Market Intelligence · Demo dataset (SIH 2026)
          </p>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-ink leading-[1.12]">
            Know how your skills match real hiring demand.
          </h1>

          <p className="text-sm sm:text-base text-ink-muted max-w-xl leading-relaxed">
            Students check job readiness and find aligned courses. Training administrators track skill deficits, simulate seat reallocations, and audit curricula against employer demand.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button variant="primary" size="lg" href="/career-readiness">
              Check My Readiness
            </Button>
            <Button variant="default" size="lg" onClick={() => setIsDemoModalOpen(true)}>
              <Rocket className="w-4 h-4 text-info" /> Watch Walkthrough
            </Button>
          </div>

          {/* Inline factual summary */}
          <dl className="grid grid-cols-3 gap-4 pt-4 border-t border-line max-w-lg">
            <div>
              <dt className="text-xs text-ink-faint">Courses tracked</dt>
              <dd className="text-xl font-bold font-mono tabular-nums text-ink mt-0.5">1,247</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Placement rate</dt>
              <dd className="text-xl font-bold font-mono tabular-nums text-positive mt-0.5">67.4%</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-faint">Hiring partners</dt>
              <dd className="text-xl font-bold font-mono tabular-nums text-ink mt-0.5">856</dd>
            </div>
          </dl>
        </div>

        {/* Live Market Snapshot Preview */}
        <div className="lg:col-span-6 glass-card overflow-hidden">
          <div className="px-5 py-3.5 border-b border-line flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-ink">Current Skill Demand vs Trained Supply</h2>
              <p className="text-xs text-ink-faint">Highest hiring gaps across Maharashtra clusters</p>
            </div>
            <Link href="/skill-matrix" className="text-xs font-semibold text-info hover:underline inline-flex items-center gap-1">
              Full matrix <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-line">
            {topSkills.map((s) => (
              <div key={s.id} className="px-5 py-3 flex items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-ink truncate">{s.skill}</span>
                    <span className="text-xs font-mono text-ink-faint shrink-0">{s.openings} openings</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-raised rounded-sm overflow-hidden">
                      <div className="h-full bg-cta" style={{ width: `${s.demandScore}%` }} />
                    </div>
                    <span className="text-[11px] font-mono tabular-nums text-ink-muted w-12 text-right">
                      {s.demandScore}/{s.supplyScore}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold tabular-nums text-critical w-10 text-right shrink-0">
                  +{s.gap}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Partners Strip */}
      <section className="border-y border-line py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <span className="text-xs font-semibold text-ink-faint">Hiring partners</span>
          {EMPLOYER_PARTNERS_DATA.map((e) => (
            <span key={e.id} className="text-xs font-medium text-ink">
              {e.name}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-6 shrink-0 text-xs">
          <span>
            <strong className="font-mono text-ink">{totalOpenRoles.toLocaleString()}</strong>{" "}
            <span className="text-ink-faint">open roles</span>
          </span>
          <span>
            <strong className="font-mono text-positive">{avgSatisfaction}%</strong>{" "}
            <span className="text-ink-faint">avg satisfaction</span>
          </span>
        </div>
      </section>

      {/* 3-Audience Workspace Directory (replaces duplicated 10-card grids) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-5 space-y-3">
          <h2 className="text-sm font-bold text-ink">For Students</h2>
          <p className="text-xs text-ink-muted">Benchmark your skills against target employers and inspect aligned training tracks.</p>
          <ul className="divide-y divide-line border-t border-line text-xs">
            <li>
              <Link href="/career-readiness" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>Check Job Readiness</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
            <li>
              <Link href="/courses" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>Explore Accredited Courses</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
            <li>
              <Link href="/career-pathways" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>8-Stage Career Pathways</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
            <li>
              <Link href="/my-dashboard" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>My Progress &amp; Wishlist</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="glass-card p-5 space-y-3">
          <h2 className="text-sm font-bold text-ink">For Policy &amp; Training Teams</h2>
          <p className="text-xs text-ink-muted">Monitor state skill deficits, run budget simulations, and modernize syllabi.</p>
          <ul className="divide-y divide-line border-t border-line text-xs">
            <li>
              <Link href="/dashboard" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>Executive Cockpit</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
            <li>
              <Link href="/skill-gaps" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>What-If Policy Simulator</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
            <li>
              <Link href="/curriculum-advisor" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>AI Curriculum Advisor</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
            <li>
              <Link href="/district-plans" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>District Training Plans &amp; Policy</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="glass-card p-5 space-y-3">
          <h2 className="text-sm font-bold text-ink">For Employers &amp; Placement</h2>
          <p className="text-xs text-ink-muted">Validate curriculum relevance, submit skill demand, and audit graduate hiring rates.</p>
          <ul className="divide-y divide-line border-t border-line text-xs">
            <li>
              <Link href="/employers" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>Employer Validation Network</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
            <li>
              <Link href="/placement-analytics" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>Placement Outcome Analytics</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
            <li>
              <Link href="/capacity-planner" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>Trainer &amp; Lab Capacity Planner</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
            <li>
              <Link href="/policy-decisions" className="py-2.5 flex items-center justify-between text-ink hover:text-info transition-colors">
                <span>Policy Decision Center</span>
                <ArrowRight className="w-3.5 h-3.5 text-ink-faint" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* How It Works (quiet disclosure) */}
      <section className="border-t border-line pt-6">
        <button
          type="button"
          onClick={() => setShowLoop(!showLoop)}
          aria-expanded={showLoop}
          className="w-full flex items-center justify-between py-2 text-left hover:text-info transition-colors"
        >
          <div>
            <span className="text-sm font-bold text-ink">How SkillBridge Works</span>
            <span className="text-xs text-ink-faint ml-2">12-stage labour-to-curriculum loop</span>
          </div>
          <ChevronDown className={`w-4 h-4 text-ink-faint transition-transform ${showLoop ? "rotate-180" : ""}`} />
        </button>
        {showLoop && (
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { n: "01", t: "Demand Detection", i: Radio },
              { n: "02", t: "Skill Extraction", i: Microscope },
              { n: "03", t: "Gap Analysis", i: Scale },
              { n: "04", t: "Course Mapping", i: Map },
              { n: "05", t: "AI Recommendations", i: Bot },
              { n: "06", t: "Continuous Updates", i: RefreshCw },
            ].map((s) => (
              <div key={s.n} className="p-3 rounded-lg bg-surface border border-line">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-mono text-info">{s.n}</span>
                  <s.i className="w-4 h-4 text-ink-muted" />
                </div>
                <p className="text-xs font-semibold text-ink">{s.t}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <SihDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </main>
  );
}
