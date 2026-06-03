"use client";

import { useState } from "react";
import SectionCard from "@/components/form/SectionCard";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

const TACTIC_SECTIONS = [
  { key: "preparatory", title: "Preparatory Tactics", guidance: "Tactics used before the negotiation begins — positioning, signalling, coalition building, pre-meeting moves." },
  { key: "opening", title: "Opening Tactics", guidance: "How each side will open — anchoring, extreme positions, agenda control, first offer strategy." },
  { key: "general", title: "General Tactics", guidance: "Tactics used throughout — silence, good cop/bad cop, deadline pressure, precedent, bracketing." },
  { key: "concession", title: "Concession Exchange Tactics", guidance: "How concessions will be made — trading, conditions, packaging, labelling, reciprocity." },
  { key: "deadlock", title: "Deadlock Breaking Tactics", guidance: "What to do when stuck — reframing, changing the agenda, bringing in a mediator, taking a break." },
  { key: "closing", title: "Closing Tactics", guidance: "How to close — summarising, conditional offers, final concession, nibbling, deadline ultimatum." },
  { key: "post", title: "Post-Negotiation Tactics", guidance: "After agreement — implementation pressure, re-opening, leveraging precedent, managing compliance." },
  { key: "other", title: "Other Tactics", guidance: "Any additional tactics specific to this negotiation not covered above." },
];

const inputCls = "w-full border border-[#D1D5DB] rounded px-2 py-1.5 text-[10px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] resize-none";

type F = Record<string, string>;

function TacticSection({ sectionKey, title, guidance, values, onChange }: {
  sectionKey: string; title: string; guidance: string;
  values: F; onChange: (k: string, v: string) => void;
}) {
  return (
    <SectionCard title={title} color="default">
      <p className="text-[9px] text-[#9CA3AF] mb-3">{guidance}</p>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-semibold text-[#2563EB] mb-1">OP tactics — what they may use</label>
          <textarea rows={4} className={inputCls} value={values[`${sectionKey}_op_tactics`] ?? ""} onChange={(e) => onChange(`${sectionKey}_op_tactics`, e.target.value)} placeholder="List the tactics the OP may deploy in this phase. How could they use each one? Use '??' for unknowns." />
          <label className="block text-[10px] font-semibold text-[#DC2626] mt-3 mb-1">Our counters to their tactics</label>
          <textarea rows={4} className={inputCls} value={values[`${sectionKey}_us_counters`] ?? ""} onChange={(e) => onChange(`${sectionKey}_us_counters`, e.target.value)} placeholder="For each OP tactic above, how will we counter it? Remember: every counter is also a tactic." />
        </div>
        <div>
          <label className="block text-[10px] font-semibold text-[#DC2626] mb-1">Our tactics — what we may use</label>
          <textarea rows={4} className={inputCls} value={values[`${sectionKey}_us_tactics`] ?? ""} onChange={(e) => onChange(`${sectionKey}_us_tactics`, e.target.value)} placeholder="List the tactics we plan to deploy in this phase. Be specific and honest — avoid moral judgments." />
          <label className="block text-[10px] font-semibold text-[#2563EB] mt-3 mb-1">OP's likely counters to our tactics</label>
          <textarea rows={4} className={inputCls} value={values[`${sectionKey}_op_counters`] ?? ""} onChange={(e) => onChange(`${sectionKey}_op_counters`, e.target.value)} placeholder="How might the OP counter each of our tactics? Anticipating their response strengthens our plan." />
        </div>
      </div>
    </SectionCard>
  );
}

export default function Step4Form({ projectId, initialData }: { projectId: string; initialData: F }) {
  const defaults: F = {};
  TACTIC_SECTIONS.forEach(({ key }) => {
    defaults[`${key}_op_tactics`] = "";
    defaults[`${key}_us_counters`] = "";
    defaults[`${key}_us_tactics`] = "";
    defaults[`${key}_op_counters`] = "";
  });

  const [f, setF] = useState<F>({ ...defaults, ...initialData });
  const { status, save, markDirty } = usePageSave(projectId, "step_4_tactics");

  function set(k: string, v: string) { setF((p) => ({ ...p, [k]: v })); markDirty(); }

  return (
    <div className="px-8 py-8 max-w-5xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Step 4 — Identify & Use Tactics and Counters</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Plan the tactical game across all phases — pre, during, post. Every tactic is also a counter.
          OP tactics on the left (blue), our tactics on the right (red).
          Avoid moral judgments — our limits are not the OP's.
        </p>
        <div className="mt-2 text-[9px] text-[#9CA3AF] flex gap-4">
          <span>🔵 R10–R1 = competitive range</span>
          <span>🔵 B1–B10 = collaborative range</span>
          <span>A tactic played harshly = red; the same tactic played gently = blue</span>
        </div>
      </div>

      {TACTIC_SECTIONS.map((s) => (
        <TacticSection key={s.key} sectionKey={s.key} title={s.title} guidance={s.guidance} values={f} onChange={set} />
      ))}

      <AIChallenge
        projectId={projectId}
        pageKey="step_4_tactics"
        pageTitle="Step 4 — Tactics & Counters"
        getPageData={() => f}
        question="Which of your planned tactics contradicts your stated style? Which tactic is the OP most likely to use that you are least prepared to counter?"
      />

      <SaveBar onSave={() => save(f)} status={status} />
    </div>
  );
}
