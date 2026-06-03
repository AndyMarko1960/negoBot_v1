"use client";

import { useState } from "react";
import { Field, SelectField } from "@/components/form/Field";
import SectionCard from "@/components/form/SectionCard";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

type Fields = Record<string, string>;

export default function NegotiationContentForm({
  projectId,
  initialData,
}: {
  projectId: string;
  initialData: Fields;
}) {
  const [f, setF] = useState<Fields>({
    op_history: "", op_facts: "", op_issues: "", op_assumptions: "",
    us_history: "", us_facts: "", us_issues: "", us_assumptions: "",
    common_ground: "", team_solo: "",
    ...initialData,
  });

  const { status, save, markDirty } = usePageSave(projectId, "negotiation_content");

  function set(key: string, value: string) {
    setF((prev) => ({ ...prev, [key]: value }));
    markDirty();
  }

  return (
    <div className="px-8 py-8 max-w-5xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Negotiation Content</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Document the substance of the negotiation — history, facts, data, issues and assumptions.
          Always consider the OP's perspective first, then ours.
        </p>
      </div>

      {/* Two-column OP / US layout */}
      <div className="grid grid-cols-2 gap-4">
        {/* OP column */}
        <SectionCard title="Other Side (OP)" color="op">
          <Field
            label="Prior history and context"
            guidance="What is the OP's history with this type of negotiation? What context shapes their behaviour?"
            value={f.op_history}
            onChange={(v) => set("op_history", v)}
            multiline rows={4} color="op"
          />
          <Field
            label="Facts and data they will prepare"
            guidance="What facts, figures, benchmarks or evidence will the OP bring to the table?"
            value={f.op_facts}
            onChange={(v) => set("op_facts", v)}
            multiline rows={4} color="op"
          />
          <Field
            label="Issues they will raise"
            guidance="What topics, problems or objections are the OP likely to put on the table?"
            value={f.op_issues}
            onChange={(v) => set("op_issues", v)}
            multiline rows={4} color="op"
          />
          <Field
            label="Assumptions they will make"
            guidance="What assumptions is the OP likely to make about us, our position, our constraints, or our priorities?"
            value={f.op_assumptions}
            onChange={(v) => set("op_assumptions", v)}
            multiline rows={4} color="op"
          />
        </SectionCard>

        {/* US column */}
        <SectionCard title="Our Side" color="us">
          <Field
            label="Prior history and context"
            guidance="What is our history with this counterpart or this type of negotiation? What context do we bring?"
            value={f.us_history}
            onChange={(v) => set("us_history", v)}
            multiline rows={4} color="us"
          />
          <Field
            label="Facts and data we need"
            guidance="What facts, figures or data do we need to gather before or during the negotiation?"
            value={f.us_facts}
            onChange={(v) => set("us_facts", v)}
            multiline rows={4} color="us"
          />
          <Field
            label="Issues in order of importance"
            guidance="List our issues from most to least important. Being clear about priority helps us trade wisely."
            value={f.us_issues}
            onChange={(v) => set("us_issues", v)}
            multiline rows={4} color="us"
          />
          <Field
            label="Our assumptions and how to test them"
            guidance="What are we assuming about the OP? How will we test each assumption before or during the negotiation?"
            value={f.us_assumptions}
            onChange={(v) => set("us_assumptions", v)}
            multiline rows={4} color="us"
          />
        </SectionCard>
      </div>

      {/* Common ground */}
      <SectionCard title="Common Ground" color="neutral">
        <Field
          label="Common ground from previous dealings"
          guidance="What shared history, mutual interests or established trust exists from past interactions?"
          value={f.common_ground}
          onChange={(v) => set("common_ground", v)}
          multiline rows={3}
        />
        <SelectField
          label="Solo or team negotiation?"
          guidance="Will this be conducted by one person or a team? This affects preparation, role distribution and communication."
          value={f.team_solo}
          onChange={(v) => set("team_solo", v)}
          options={[
            { value: "solo", label: "Solo" },
            { value: "team", label: "Team" },
            { value: "??", label: "??" },
          ]}
        />
      </SectionCard>

      <AIChallenge
        projectId={projectId}
        pageKey="negotiation_content"
        pageTitle="Negotiation Content"
        getPageData={() => f}
        question="What is the most dangerous assumption the OP might make about us? How does it affect our preparation — and how will we correct or exploit it?"
      />

      <SaveBar onSave={() => save(f)} status={status} />
    </div>
  );
}
