"use client";

import { useState } from "react";
import { Field, SelectField } from "@/components/form/Field";
import SectionCard from "@/components/form/SectionCard";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

const RELATIONSHIP_OPTIONS = [
  { value: "short_term", label: "Short-term opportunistic" },
  { value: "long_term", label: "Long-term strategic" },
  { value: "??", label: "??" },
];

const URGENCY_OPTIONS = [
  { value: "high", label: "High — deadline within days" },
  { value: "medium", label: "Medium — deadline within weeks" },
  { value: "low", label: "Low — deadline within months" },
  { value: "??", label: "??" },
];

const APPROACH_OPTIONS = [
  { value: "win_lose", label: "Win-Lose / Compete" },
  { value: "lose_win", label: "Lose-Win / Accommodate" },
  { value: "lose_lose", label: "Lose-Lose / Avoid" },
  { value: "win_win_compromise", label: "Win-Win / Compromise — share the pie" },
  { value: "win_win_collaborate", label: "WIN-WIN / Collaborate — enlarge the pie" },
  { value: "??", label: "??" },
];

type Fields = Record<string, string>;

export default function NegotiationIdForm({
  projectId,
  initialData,
}: {
  projectId: string;
  initialData: Fields;
}) {
  const [f, setF] = useState<Fields>({
    negotiation_title: "",
    other_side: "",
    third_parties: "",
    relationship_type: "",
    urgency_level: "",
    window_start: "",
    window_end: "",
    pre_neg_influencing: "",
    post_neg_compliance: "",
    process_approach: "",
    ...initialData,
  });

  const { status, save, markDirty } = usePageSave(projectId, "negotiation_id");

  function set(key: string, value: string) {
    setF((prev) => ({ ...prev, [key]: value }));
    markDirty();
  }

  return (
    <div className="px-8 py-8 max-w-4xl">
      {/* Page header */}
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Negotiation ID</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Identify and frame your negotiation. Define the other party, the timeline, the urgency,
          and the overall process approach before any preparation begins.
        </p>
      </div>

      {/* General identification */}
      <SectionCard title="Identification" color="default">
        <Field
          label="Negotiation title"
          guidance="A short name that clearly identifies this negotiation."
          value={f.negotiation_title}
          onChange={(v) => set("negotiation_title", v)}
        />
        <Field
          label="Other side (OP)"
          guidance="Name of the organisation or person on the other side. Use '??' if unknown."
          value={f.other_side}
          onChange={(v) => set("other_side", v)}
          color="op"
        />
        <Field
          label="Third parties"
          guidance="Any other parties involved or influencing this negotiation (agents, regulators, observers…). Use '??' if unknown."
          value={f.third_parties}
          onChange={(v) => set("third_parties", v)}
          color="third"
        />
      </SectionCard>

      {/* Relationship & urgency */}
      <SectionCard title="Relationship & Urgency" color="default">
        <SelectField
          label="Relationship type with the OP"
          guidance="How do you characterise your relationship with this counterpart?"
          value={f.relationship_type}
          onChange={(v) => set("relationship_type", v)}
          options={RELATIONSHIP_OPTIONS}
          color="op"
        />
        <SelectField
          label="Urgency level"
          guidance="How time-sensitive is this negotiation for your side?"
          value={f.urgency_level}
          onChange={(v) => set("urgency_level", v)}
          options={URGENCY_OPTIONS}
        />
      </SectionCard>

      {/* Timeline */}
      <SectionCard title="Negotiation Timeline" color="process">
        <div className="grid grid-cols-2 gap-4">
          <Field
            label="Negotiation window — Start"
            guidance="Date when the formal negotiation window opens."
            value={f.window_start}
            onChange={(v) => set("window_start", v)}
            type="date"
          />
          <Field
            label="Negotiation window — End"
            guidance="Date when the formal negotiation window closes."
            value={f.window_end}
            onChange={(v) => set("window_end", v)}
            type="date"
          />
        </div>
        <Field
          label="X–Y Time: Pre-negotiation influencing period"
          guidance="What is the window available for influencing the OP before the formal negotiation begins? What will you do in this period?"
          value={f.pre_neg_influencing}
          onChange={(v) => set("pre_neg_influencing", v)}
          multiline
          rows={2}
          color="process"
        />
        <Field
          label="Z–A Time: Post-negotiation compliance period"
          guidance="What is the period after the negotiation during which commitments must be implemented? What could go wrong?"
          value={f.post_neg_compliance}
          onChange={(v) => set("post_neg_compliance", v)}
          multiline
          rows={2}
          color="process"
        />
      </SectionCard>

      {/* Process approach */}
      <SectionCard title="Overall Process Approach" color="default">
        <SelectField
          label="Overall process approach"
          guidance="Choose the approach that best describes your intended strategy for this negotiation. This sets the tone for all subsequent preparation."
          value={f.process_approach}
          onChange={(v) => set("process_approach", v)}
          options={APPROACH_OPTIONS}
        />
        <div className="mt-2 text-[9px] text-[#6B7280] space-y-1">
          <p><span className="text-[#DC2626] font-semibold">Win-Lose / Compete:</span> You aim to maximise your gain at the OP's expense.</p>
          <p><span className="text-[#6B7280] font-semibold">Lose-Win / Accommodate:</span> You concede to preserve the relationship.</p>
          <p><span className="text-[#6B7280] font-semibold">Lose-Lose / Avoid:</span> No engagement — risk of deadlock.</p>
          <p><span className="text-[#2563EB] font-semibold">Win-Win / Compromise:</span> Split the existing value fairly.</p>
          <p><span className="text-[#2563EB] font-semibold">WIN-WIN / Collaborate:</span> Create new value together — the highest level.</p>
        </div>
      </SectionCard>

      <AIChallenge
        projectId={projectId}
        pageKey="negotiation_id"
        pageTitle="Negotiation ID"
        getPageData={() => f}
        question="What does your choice of overall process approach reveal about your assumptions regarding the OP's intentions? What if those assumptions are wrong?"
      />

      <SaveBar onSave={() => save(f)} status={status} />
    </div>
  );
}
