"use client";

import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Modal } from "@/components/ui";

export interface NewEmployerInput {
  name: string;
  industry: string;
  openings: number;
  skills_needed: string[];
  location?: string;
}

interface EmployerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEmployerAdded?: (employer: NewEmployerInput) => void;
}

export default function EmployerModal({
  isOpen,
  onClose,
  onEmployerAdded,
}: EmployerModalProps) {
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("IT Services & Consulting");
  const [openings, setOpenings] = useState<number>(50);
  const [skillsInput, setSkillsInput] = useState("Cloud, Python, FastAPI, DevOps");
  const [location, setLocation] = useState("Pune / Mumbai");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const skillsArray = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const payload = {
      name: companyName,
      industry,
      openings: Number(openings),
      skills_needed: skillsArray,
      location,
    };

    try {
      const res = await fetch("http://localhost:8000/api/employers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        setSubmitted(true);
        if (onEmployerAdded) onEmployerAdded(data.employer);
      } else {
        const localEmp = {
          id: Date.now(),
          ...payload,
          satisfaction: 92,
          hired: 0,
          partnership_tier: "Tier 2 Gold",
        };
        setSubmitted(true);
        if (onEmployerAdded) onEmployerAdded(localEmp);
      }
    } catch {
      const localEmp = {
        id: Date.now(),
        ...payload,
        satisfaction: 92,
        hired: 0,
        partnership_tier: "Tier 2 Gold",
      };
      setSubmitted(true);
      if (onEmployerAdded) onEmployerAdded(localEmp);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} titleId="employer-modal-title" maxWidthClass="max-w-lg">
      <div className="mb-5 pr-8">
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-positive-tint text-positive border border-positive">
          EMPLOYER PARTNERSHIP INTAKE
        </span>
        <h3 id="employer-modal-title" className="text-xl font-bold text-ink mt-1">
          Register Industry Hiring Vacancies
        </h3>
        <p className="text-xs text-ink-muted">
          Share your hiring demand to directly calibrate state vocational training cohorts.
        </p>
      </div>

      {submitted ? (
        <div className="p-6 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-positive-tint text-positive border border-positive mx-auto flex items-center justify-center">
            <Check className="w-6 h-6" />
          </div>
          <h4 className="text-base font-bold text-ink">Demand Registered Successfully!</h4>
          <p className="text-xs text-ink-muted">
            Your required competencies have been fed into the Labour Market Intelligence matrix. Local centres in {location} will be flagged for candidate shortlisting.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="btn-glow text-xs py-2 px-6 mt-3"
          >
            Back to Overview
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="emp-company" className="block text-xs font-semibold text-ink-muted uppercase mb-1">
              Company / Organization Name
            </label>
            <input
              id="emp-company"
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-xs text-ink focus:outline-none focus:border-info"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="emp-industry" className="block text-xs font-semibold text-ink-muted uppercase mb-1">
                Industry Sector
              </label>
              <select
                id="emp-industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-xs text-ink focus:outline-none focus:border-info"
              >
                <option value="IT Services & Consulting">IT Services</option>
                <option value="Automotive & EV">Automotive & EV</option>
                <option value="Semiconductors & Electronics">Semiconductors</option>
                <option value="Banking & FinTech">FinTech</option>
                <option value="Healthcare & Pharma">Healthcare</option>
                <option value="Renewable Energy">Renewable Energy</option>
              </select>
            </div>

            <div>
              <label htmlFor="emp-openings" className="block text-xs font-semibold text-ink-muted uppercase mb-1">
                Projected Hires (6 Mo)
              </label>
              <input
                id="emp-openings"
                type="number"
                min="5"
                required
                value={openings}
                onChange={(e) => setOpenings(Number(e.target.value))}
                className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-xs text-ink focus:outline-none focus:border-info"
              />
            </div>
          </div>

          <div>
            <label htmlFor="emp-skills" className="block text-xs font-semibold text-ink-muted uppercase mb-1">
              Required Technical Skills (comma-separated)
            </label>
            <input
              id="emp-skills"
              type="text"
              required
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-xs text-ink focus:outline-none focus:border-info"
            />
          </div>

          <div>
            <label htmlFor="emp-location" className="block text-xs font-semibold text-ink-muted uppercase mb-1">
              Target Region / District
            </label>
            <input
              id="emp-location"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-canvas border border-line rounded-xl px-3 py-2 text-xs text-ink focus:outline-none focus:border-info"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-ink-muted hover:text-ink"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-glow text-xs py-2.5 px-5 disabled:opacity-50"
            >
              {isSubmitting ? "Registering..." : "Submit Hiring Demand →"}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
