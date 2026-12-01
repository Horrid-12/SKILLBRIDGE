"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import { DATA_SOURCES_LIST, PROTOTYPE_DISCLAIMER_TEXT } from "@/lib/intelligenceData";
import { Modal } from "@/components/ui";

interface DataSourcesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DataSourcesModal({ isOpen, onClose }: DataSourcesModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} titleId="data-sources-title" maxWidthClass="max-w-3xl">
      {/* Header */}
      <div className="mb-6 border-b border-line pb-4 pr-8">
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-positive-tint text-positive border border-positive">
            AUDIT & TRANSPARENCY
          </span>
          <span className="text-xs text-ink-faint">•</span>
          <span className="text-xs font-mono text-info">Methodology & Confidence</span>
        </div>
        <h2 id="data-sources-title" className="text-2xl font-black text-ink">
          Data Sources & Intelligence Methodology
        </h2>
        <p className="text-xs text-ink-muted mt-1">
          SkillBridge combines multi-source signals to ensure explainability and eliminate algorithmic hallucination.
        </p>
      </div>

      {/* Simulation Notice Alert */}
      <div className="p-4 rounded-2xl bg-warning-tint border border-warning mb-6 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-warning uppercase tracking-wider">
            Prototype Evaluation Dataset Notice
          </h4>
          <p className="text-xs text-ink-muted mt-1 leading-relaxed">
            {PROTOTYPE_DISCLAIMER_TEXT} The intelligence engine models live data pipelines using representative regional industry datasets.
          </p>
        </div>
      </div>

      {/* Sources Table */}
      <div className="space-y-3 mb-6">
        <h3 className="text-xs font-bold text-ink-muted uppercase tracking-wider">
          Telemetry Ingestion Channels
        </h3>

        <div className="space-y-3">
          {DATA_SOURCES_LIST.map((src, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-canvas border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h4 className="text-xs font-bold text-ink">{src.name}</h4>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                      src.confidence === "High Confidence"
                        ? "bg-positive-tint text-positive border-positive"
                        : "bg-info-tint text-info border-info"
                    }`}
                  >
                    {src.confidence}
                  </span>
                  <span className="text-[10px] font-mono text-ink-faint bg-raised px-2 py-0.5 rounded border border-line">
                    Sample: {src.recordsSampled}
                  </span>
                </div>
                <p className="text-[11px] text-ink-muted">{src.source}</p>
                <p className="text-[10px] text-ink-faint mt-1">
                  Data Type: <span className="text-ink font-mono">{src.dataType}</span>
                </p>
              </div>

              <div className="text-right flex-shrink-0 text-[11px] font-mono text-ink-muted border-t sm:border-t-0 border-line pt-2 sm:pt-0">
                <span>Updated: {src.lastUpdated}</span>
                <p className="text-[10px] text-positive mt-0.5">Prototype Simulation Model</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Methodology Flow */}
      <div className="p-4 rounded-2xl bg-canvas border border-line mb-6 space-y-2 text-xs text-ink-muted">
        <h4 className="text-xs font-bold text-ink uppercase tracking-wider">
          Scoring & Recommendation Formula
        </h4>
        <p className="leading-relaxed">
          Every curriculum recommendation undergoes a 3-tier validation:
          <strong className="text-ink"> (1) Statistical demand differential</strong> (&gt;20% gap threshold),
          <strong className="text-ink"> (2) Recruiter survey consensus</strong> (&gt;70% employer endorsement), and
          <strong className="text-ink"> (3) Faculty & lab capacity feasibility modeling</strong>.
        </p>
      </div>

      {/* Footer */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="btn-glow text-xs py-2.5 px-6 font-bold"
        >
          Close Methodology Dossier
        </button>
      </div>
    </Modal>
  );
}
