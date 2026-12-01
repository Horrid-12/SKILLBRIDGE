"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SKILL_INTELLIGENCE_DATA, SkillItem } from "@/lib/intelligenceData";
import { Zap, ArrowRight } from "lucide-react";

const DISTRICT_FACTORS: Record<string, { seatEfficiency: number; placementDelta: number }> = {
  "Pune Hub": { seatEfficiency: 1, placementDelta: 0 },
  "Mumbai Metropolitan": { seatEfficiency: 1.1, placementDelta: 2 },
  "Nagpur MIHAN": { seatEfficiency: 0.85, placementDelta: -2 },
  "Nashik Industrial": { seatEfficiency: 0.95, placementDelta: -1 },
};

interface CurriculumSimulatorProps {
  skillGaps?: SkillItem[];
  defaultSkillId?: number;
}

export default function CurriculumSimulator({
  skillGaps,
  defaultSkillId,
}: CurriculumSimulatorProps) {
  const skillsList: SkillItem[] =
    skillGaps && skillGaps.length > 0 ? skillGaps : SKILL_INTELLIGENCE_DATA;

  // 9 Policy Parameters
  const [selectedSkillId, setSelectedSkillId] = useState<number>(defaultSkillId || skillsList[0].id);
  const [trainingSeats, setTrainingSeats] = useState<number>(300);
  const [courseDurationMonths, setCourseDurationMonths] = useState<number>(6);
  const [additionalTrainers, setAdditionalTrainers] = useState<number>(12);
  const [trainerSkillLevel, setTrainerSkillLevel] = useState<"Certified Faculty" | "Master Industry Practitioner">("Certified Faculty");
  const [equipmentInvestmentLakhs, setEquipmentInvestmentLakhs] = useState<number>(15);
  const [mandateModernCurriculum, setMandateModernCurriculum] = useState<boolean>(true);
  const [launchNewCourse, setLaunchNewCourse] = useState<boolean>(true);
  const [retireOversuppliedSeats, setRetireOversuppliedSeats] = useState<number>(250);
  const [selectedDistrict, setSelectedDistrict] = useState<string>("Pune Hub");

  const currentSkill = skillsList.find((s) => s.id === selectedSkillId) || skillsList[0];

  // Computational Math Model
  const districtFactor = DISTRICT_FACTORS[selectedDistrict] ?? DISTRICT_FACTORS["Pune Hub"];
  const baseDeficit = currentSkill.gap;
  const seatImpact = (trainingSeats / 50) * 4.2 * districtFactor.seatEfficiency;
  const trainerBonus = additionalTrainers * 0.9;
  const equipmentBonus = (equipmentInvestmentLakhs / 5) * 1.8;
  const modernBonus = mandateModernCurriculum ? 8.5 : 0;
  const newCourseBonus = launchNewCourse ? 5.0 : 0;
  const durationBoost = Math.round((courseDurationMonths - 6) * 0.8);
  const totalSupplyBoost = Math.round(seatImpact + trainerBonus + equipmentBonus + modernBonus + newCourseBonus + durationBoost);

  const projectedGap = Math.max(4, Math.round(baseDeficit - totalSupplyBoost * 0.7));
  const gapReductionPercent = Math.min(92, Math.round(((baseDeficit - projectedGap) / (Math.abs(baseDeficit) || 1)) * 100));

  // Placement calculation
  const baselinePlacement = 67;
  const durationPlacementPenalty = courseDurationMonths >= 12 ? 3 : 0;
  const placementSurge = Math.max(
    0,
    Math.min(
      28,
      Math.round((trainingSeats / 100) * 2.5 + (mandateModernCurriculum ? 9 : 2) + (equipmentInvestmentLakhs > 10 ? 4 : 1) + districtFactor.placementDelta - durationPlacementPenalty)
    )
  );
  const projectedPlacementRate = Math.min(95, baselinePlacement + placementSurge);

  // Employer satisfaction calculation
  const baselineSatisfaction = 68;
  const projectedSatisfaction = Math.min(
    92,
    baselineSatisfaction + (mandateModernCurriculum ? 12 : 2) + (trainerSkillLevel === "Master Industry Practitioner" ? 6 : 3)
  );

  // Financials & ROI
  const grossCostLakhs = equipmentInvestmentLakhs + Math.round(additionalTrainers * 0.6) + Math.round((trainingSeats / 100) * 2.5);
  const savingsFromSeatCutsLakhs = Math.round((retireOversuppliedSeats / 100) * 4.2);
  const netStateCostLakhs = Math.max(1, grossCostLakhs - savingsFromSeatCutsLakhs);
  const estimatedPlacedCandidates = Math.round((trainingSeats * projectedPlacementRate) / 100);
  const annualGraduateIncomeGeneratedCr = ((estimatedPlacedCandidates * currentSkill.salaryNum) / 100).toFixed(2);
  const calculatedROI = ((parseFloat(annualGraduateIncomeGeneratedCr) * 100) / (netStateCostLakhs || 1)).toFixed(1);

  const formatSignedPercent = (val: number) => `${val > 0 ? "+" : ""}${val}%`;

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-info-tint text-info border border-info">
              <Zap className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-bold text-info uppercase tracking-widest">
              WHAT-IF POLICY SIMULATOR v2.4
            </span>
          </div>
          <h3 className="text-xl font-black text-ink mt-1">
            Multi-Parameter Policy Forecasting &amp; Budget Rebalancing Engine
          </h3>
          <p className="text-xs text-ink-muted">
            Dynamically adjust 9 policy levers to model deficit reduction, placement rates, employer satisfaction, and economic ROI.
          </p>
        </div>

        <span className="text-[10px] font-mono text-positive bg-positive-tint border border-positive px-3 py-1 rounded-lg self-start sm:self-auto">
          Projected / Simulated Outcomes
        </span>
      </div>

      {/* Grid: 9 Policy Levers (Left 6 cols) vs Projected Outcomes Matrix (Right 6 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: 9 Policy Levers */}
        <div className="lg:col-span-6 space-y-4">
          <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider">
            1. Configure Policy Levers &amp; Investment Inputs
          </h4>

          <div>
            <label htmlFor="sim-skill" className="block text-[11px] font-bold text-ink-faint uppercase mb-1">
              Target Competency Deficit
            </label>
            <select
              id="sim-skill"
              value={selectedSkillId}
              onChange={(e) => setSelectedSkillId(Number(e.target.value))}
              className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-xs text-ink focus:outline-none focus:border-info font-medium"
            >
              {skillsList.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.skill} (Current Gap: {formatSignedPercent(s.gap)} | Demand: {s.demandScore})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sim-district" className="block text-[11px] font-bold text-ink-faint uppercase mb-1">
              Target District / Regional Corridor
            </label>
            <select
              id="sim-district"
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-xs text-ink focus:outline-none focus:border-info font-medium"
            >
              <option value="Pune Hub">Pune Technology &amp; Auto Corridor</option>
              <option value="Mumbai Metropolitan">Mumbai BFSI &amp; Cloud Corridor</option>
              <option value="Nagpur MIHAN">Nagpur MIHAN &amp; Logistics Hub</option>
              <option value="Nashik Industrial">Nashik Smart Manufacturing Zone</option>
            </select>
          </div>

          <div>
            <label htmlFor="sim-duration" className="block text-[11px] font-bold text-ink-faint uppercase mb-1">
              Program Duration / Time-to-Market
            </label>
            <select
              id="sim-duration"
              value={courseDurationMonths}
              onChange={(e) => setCourseDurationMonths(Number(e.target.value))}
              className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-xs text-ink focus:outline-none focus:border-info font-medium"
            >
              <option value={6}>6 Months — Accelerated Rapid Upskilling</option>
              <option value={9}>9 Months — Standard Industry-Drive Cohort</option>
              <option value={12}>12 Months — Deep Skilled Mastery Program</option>
            </select>
          </div>

          <div>
            <label htmlFor="sim-trainer-level" className="block text-[11px] font-bold text-ink-faint uppercase mb-1">
              Instructor Qualification Tier
            </label>
            <select
              id="sim-trainer-level"
              value={trainerSkillLevel}
              onChange={(e) => setTrainerSkillLevel(e.target.value as "Certified Faculty" | "Master Industry Practitioner")}
              className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-xs text-ink focus:outline-none focus:border-info font-medium"
            >
              <option value="Certified Faculty">Certified Polytechnic Faculty</option>
              <option value="Master Industry Practitioner">Master Industry Practitioner</option>
            </select>
          </div>

          {/* Sliders: Seats & Trainers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-canvas p-3 rounded-xl border border-line space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="sim-seats" className="text-ink-muted font-medium">Training Intake</label>
                <strong className="text-info font-mono">+{trainingSeats} Seats</strong>
              </div>
              <input
                id="sim-seats"
                type="range"
                min="50"
                max="800"
                step="50"
                value={trainingSeats}
                onChange={(e) => setTrainingSeats(Number(e.target.value))}
                className="w-full accent-[var(--sb-cta)] h-1.5 bg-raised rounded-lg cursor-pointer"
              />
            </div>

            <div className="bg-canvas p-3 rounded-xl border border-line space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="sim-trainers" className="text-ink-muted font-medium">Faculty Upskilling</label>
                <strong className="text-positive font-mono">+{additionalTrainers} Trainers</strong>
              </div>
              <input
                id="sim-trainers"
                type="range"
                min="2"
                max="30"
                step="2"
                value={additionalTrainers}
                onChange={(e) => setAdditionalTrainers(Number(e.target.value))}
                className="w-full accent-[var(--sb-positive)] h-1.5 bg-raised rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Sliders: Lab Capex & Seat Cuts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-canvas p-3 rounded-xl border border-line space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="sim-capex" className="text-ink-muted font-medium">Lab Sandbox Capex</label>
                <strong className="text-info font-mono">₹{equipmentInvestmentLakhs} Lakhs</strong>
              </div>
              <input
                id="sim-capex"
                type="range"
                min="0"
                max="40"
                step="5"
                value={equipmentInvestmentLakhs}
                onChange={(e) => setEquipmentInvestmentLakhs(Number(e.target.value))}
                className="w-full accent-[var(--sb-brand)] h-1.5 bg-raised rounded-lg cursor-pointer"
              />
            </div>

            <div className="bg-canvas p-3 rounded-xl border border-line space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="sim-cut" className="text-ink-muted font-medium">Cut Legacy Seats</label>
                <strong className="text-critical font-mono">-{retireOversuppliedSeats} Seats</strong>
              </div>
              <input
                id="sim-cut"
                type="range"
                min="0"
                max="600"
                step="50"
                value={retireOversuppliedSeats}
                onChange={(e) => setRetireOversuppliedSeats(Number(e.target.value))}
                className="w-full accent-[var(--sb-critical)] h-1.5 bg-raised rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Toggles: Modernize & New Course */}
          <div className="space-y-2 pt-1">
            <label htmlFor="sim-modernize" className="p-3 bg-canvas border border-line rounded-xl flex items-center justify-between cursor-pointer hover:border-info transition-colors">
              <div>
                <p className="text-xs font-bold text-ink">Mandate AI Modernized Curriculum</p>
                <p className="text-[11px] text-ink-muted">Adds practical cloud sandboxes &amp; CKA/AWS credentials</p>
              </div>
              <input
                id="sim-modernize"
                type="checkbox"
                checked={mandateModernCurriculum}
                onChange={(e) => setMandateModernCurriculum(e.target.checked)}
                className="w-4 h-4 accent-[var(--sb-cta)] rounded cursor-pointer"
              />
            </label>

            <label htmlFor="sim-bootcamp" className="p-3 bg-canvas border border-line rounded-xl flex items-center justify-between cursor-pointer hover:border-info transition-colors">
              <div>
                <p className="text-xs font-bold text-ink">Authorize Accelerated Certification Bootcamps</p>
                <p className="text-[11px] text-ink-muted">Launch 8-week intensive enterprise hiring cohort</p>
              </div>
              <input
                id="sim-bootcamp"
                type="checkbox"
                checked={launchNewCourse}
                onChange={(e) => setLaunchNewCourse(e.target.checked)}
                className="w-4 h-4 accent-[var(--sb-cta)] rounded cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Right Column: Projected Outcomes & Before vs After Matrix */}
        <div className="lg:col-span-6 space-y-4">
          <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider flex items-center justify-between">
            <span>2. Dynamic Projected Outcomes Matrix</span>
            <span className="text-positive font-mono">Live Recalculation</span>
          </h4>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-canvas border border-line text-center space-y-1">
              <span className="text-[10px] font-bold text-ink-faint uppercase">Skill Gap Deficit</span>
              <p className="text-xl font-black text-ink">
                <span className="line-through text-ink-faint text-sm">{formatSignedPercent(baseDeficit)}</span> →{" "}
                <span className="text-positive font-mono">{formatSignedPercent(projectedGap)}</span>
              </p>
              <span className="text-[11px] font-mono font-bold text-positive block">
                {gapReductionPercent >= 0 ? `-${gapReductionPercent}%` : `+${Math.abs(gapReductionPercent)}%`} Deficit Change
              </span>
            </div>

            <div className="p-4 rounded-xl bg-canvas border border-line text-center space-y-1">
              <span className="text-[10px] font-bold text-ink-faint uppercase">Placement Rate</span>
              <p className="text-xl font-black text-ink">
                <span className="line-through text-ink-faint text-sm">{baselinePlacement}%</span> →{" "}
                <span className="text-positive font-mono">{projectedPlacementRate}%</span>
              </p>
              <span className="text-[11px] font-mono font-bold text-positive block">
                +{placementSurge}% Placement Surge
              </span>
            </div>

            <div className="p-4 rounded-xl bg-canvas border border-line text-center space-y-1">
              <span className="text-[10px] font-bold text-ink-faint uppercase">Recruiter Satisfaction</span>
              <p className="text-xl font-black text-ink">
                <span className="line-through text-ink-faint text-sm">{baselineSatisfaction}%</span> →{" "}
                <span className="text-info font-mono">{projectedSatisfaction}%</span>
              </p>
              <span className="text-[11px] font-mono text-info block">
                +{(projectedSatisfaction - baselineSatisfaction)}% Endorsement
              </span>
            </div>

            <div className="p-4 rounded-xl bg-canvas border border-line text-center space-y-1">
              <span className="text-[10px] font-bold text-ink-faint uppercase">State Economic ROI</span>
              <p className="text-2xl font-black font-mono text-info">
                {calculatedROI}×
              </p>
              <span className="text-[10px] text-ink-faint font-mono block">
                Annual Wage Multiple
              </span>
            </div>
          </div>

          {/* Financials & Budget Offsetting Dossier */}
          <div className="p-4 rounded-xl bg-info-tint border border-info space-y-2 text-xs">
            <div className="flex justify-between border-b border-line pb-2">
              <span className="text-ink-muted">Gross Modernization Investment:</span>
              <span className="font-mono text-ink font-bold">₹{grossCostLakhs} Lakhs</span>
            </div>
            <div className="flex justify-between border-b border-line pb-2">
              <span className="text-ink-muted">Savings Recovered (Cut {retireOversuppliedSeats} typing seats):</span>
              <span className="font-mono text-positive font-bold">-₹{savingsFromSeatCutsLakhs} Lakhs</span>
            </div>
            <div className="flex justify-between pt-1 font-bold">
              <span className="text-ink">Net State Budget Impact:</span>
              <span className="font-mono text-info">₹{netStateCostLakhs} Lakhs</span>
            </div>
            <div className="pt-2 text-[11px] text-ink-muted">
              Generated annual graduate earning capacity:{" "}
              <strong className="text-positive font-mono">₹{annualGraduateIncomeGeneratedCr} Crores</strong> for {estimatedPlacedCandidates} placed candidates.
            </div>
          </div>

          <Link
            href="/policy-decisions"
            className="btn-glow w-full justify-center text-xs py-3 font-bold flex items-center gap-2"
          >
            <span>Authorize Policy Intervention in Decision Center</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
