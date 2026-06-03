"use client";

import { useState } from "react";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

const PHASES = [
  {
    key: "introductory",
    title: "Introductory Phase",
    aka: "Opening",
    color: "#2563EB",
    processObjective: "Establish the framework for the negotiation: create rapport, set the agenda, agree on the process, and signal your style.",
    keyFocus: "First impressions, agenda control, rapport building, process agreement, signalling.",
    transition: "What process actions will move the negotiation from Introduction to Differentiation?",
  },
  {
    key: "differentiation",
    title: "Differentiation Phase",
    aka: "Exploration",
    color: "#DC2626",
    processObjective: "Surface and explore the differences between the parties: understand real interests, test assumptions, and identify the gap.",
    keyFocus: "Questioning, listening, interest exploration, testing assumptions, revealing the gap.",
    transition: "What will move the negotiation from Differentiation to Integration?",
  },
  {
    key: "integration",
    title: "Integration Phase",
    aka: "Solving",
    color: "#2563EB",
    processObjective: "Bridge the gap by building solutions: trade concessions, package deals, and create value where possible.",
    keyFocus: "Trading, packaging, conditional offers, creative problem-solving, building momentum.",
    transition: "What will move the negotiation from Integration to Settlement?",
  },
  {
    key: "settlement",
    title: "Settlement Phase",
    aka: "Closing",
    color: "#16A34A",
    processObjective: "Reach and lock in agreement: summarise, confirm, document, and protect the deal.",
    keyFocus: "Summarising, confirming, documenting, celebrating, protecting against reopening.",
    transition: "Keep in mind the long-term effect on the relationship.",
  },
  {
    key: "post_settlement",
    title: "Post-Settlement Phase",
    aka: "Implementation",
    color: "#16A34A",
    processObjective: "Ensure what was agreed is implemented: monitor, follow up, and maintain the relationship.",
    keyFocus: "Implementation monitoring, relationship maintenance, compliance management, lessons learned.",
    transition: "Keep in mind the long-term effect on the relationship.",
  },
];

const inputCls = "w-full border border-[#D1D5DB] rounded px-2 py-1.5 text-[10px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] resize-none";

type F = Record<string, string>;

export default function Step5Form({ projectId, initialData }: { projectId: string; initialData: F }) {
  const defaults: F = {};
  PHASES.forEach(({ key }) => { defaults[`${key}_op`] = ""; defaults[`${key}_us`] = ""; });

  const [f, setF] = useState<F>({ ...defaults, ...initialData });
  const { status, save, markDirty } = usePageSave(projectId, "step_5_phases");

  function set(k: string, v: string) { setF((p) => ({ ...p, [k]: v })); markDirty(); }

  return (
    <div className="px-8 py-8 max-w-5xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Step 5 — Manage Phases</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Skilled negotiators keep the negotiation phases in mind and pace accordingly.
          For each phase: plan how the OP will manage it, then how we will manage it.
        </p>
      </div>

      {PHASES.map((phase) => (
        <div key={phase.key} className="border border-[#E5E7EB] rounded-lg mb-5 overflow-hidden">
          {/* Phase header */}
          <div className="px-4 py-3" style={{ backgroundColor: phase.color }}>
            <p className="text-[12px] font-semibold text-white">{phase.title}</p>
            <p className="text-[9px] text-white/80">a.k.a. {phase.aka}</p>
          </div>

          <div className="px-4 py-4 bg-white">
            {/* Process objective + key focus */}
            <div className="mb-4 p-3 bg-[#F9FAFB] rounded border border-[#E5E7EB]">
              <p className="text-[10px] font-semibold text-[#374151] mb-1">Process Objective</p>
              <p className="text-[10px] text-[#6B7280]">{phase.processObjective}</p>
              <p className="text-[10px] font-semibold text-[#374151] mt-2 mb-1">Key Focus Points</p>
              <p className="text-[10px] text-[#6B7280]">{phase.keyFocus}</p>
            </div>

            {/* OP / US columns */}
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <label className="block text-[10px] font-semibold text-[#2563EB] mb-1">Other Side (OP) — how will they manage this phase?</label>
                <textarea rows={4} className={inputCls} value={f[`${phase.key}_op`]} onChange={(e) => set(`${phase.key}_op`, e.target.value)} placeholder="What will the OP do in this phase? What are their priorities, likely moves and tactics?" />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-[#DC2626] mb-1">Our Side — how will we manage this phase?</label>
                <textarea rows={4} className={inputCls} value={f[`${phase.key}_us`]} onChange={(e) => set(`${phase.key}_us`, e.target.value)} placeholder="What will we do in this phase? What are our priorities, planned moves and signals?" />
              </div>
            </div>

            {/* Transition note */}
            <div className="border-t border-[#E5E7EB] pt-3 mt-2">
              <p className="text-[9px] font-semibold text-[#16A34A] mb-0.5">Transition note</p>
              <p className="text-[9px] text-[#16A34A]">{phase.transition}</p>
            </div>
          </div>
        </div>
      ))}

      <AIChallenge
        projectId={projectId}
        pageKey="step_5_phases"
        pageTitle="Step 5 — Manage Phases"
        getPageData={() => f}
        question="Where is your phase plan weakest? Which phase are you least prepared for — and what would the OP do if they sensed that weakness?"
      />

      <SaveBar onSave={() => save(f)} status={status} />
    </div>
  );
}
