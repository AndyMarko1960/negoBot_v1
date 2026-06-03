"use client";

import { useState } from "react";
import SectionCard from "@/components/form/SectionCard";
import { Field } from "@/components/form/Field";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

type F = Record<string, string>;

export default function SecretStrategyForm({ projectId, initialData }: { projectId: string; initialData: F }) {
  const [f, setF] = useState<F>({ push_approach: "", secret_approach: "", proposed_strategy: "", ...initialData });
  const { status, save, markDirty } = usePageSave(projectId, "secret_strategy");

  function set(k: string, v: string) { setF((p) => ({ ...p, [k]: v })); markDirty(); }

  return (
    <div className="px-8 py-8 max-w-4xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">ENS Secret Strategy</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          The highest form of influence is invisible. People do not change their minds because you
          forced them — they change because they convinced themselves.
        </p>
      </div>

      {/* Concept */}
      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-5 mb-6">
        <p className="text-[11px] font-semibold text-[#111827] mb-3">The principle</p>
        <p className="text-[12px] font-semibold text-[#374151] italic mb-3">
          &ldquo;Those convinced against their will are of the same opinion still.&rdquo;
        </p>
        <p className="text-[10px] text-[#6B7280]">
          A Secret Strategy does not push — it creates conditions in which the other side arrives at
          your preferred outcome through their own reasoning. You are not manipulating them; you are
          making the right answer obvious to them, from their own perspective.
        </p>
      </div>

      {/* Push vs Secret Strategy */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <SectionCard title="Push Approaches (Red)" color="us">
          <ul className="text-[10px] text-[#374151] space-y-1 list-disc list-inside mb-3">
            <li>Arguing your position harder</li>
            <li>Repeating your demands more forcefully</li>
            <li>Presenting evidence they must accept</li>
            <li>Applying deadline pressure</li>
            <li>Escalating authority or consequences</li>
          </ul>
          <Field
            label="Push approaches you are tempted to use"
            guidance="Be honest. What push moves are you planning? Why? What is the risk?"
            value={f.push_approach}
            onChange={(v) => set("push_approach", v)}
            multiline rows={3} color="us"
          />
        </SectionCard>
        <SectionCard title="Secret Strategy Approaches (Blue)" color="op">
          <ul className="text-[10px] text-[#374151] space-y-1 list-disc list-inside mb-3">
            <li>Reframing from their perspective</li>
            <li>Asking questions that lead to insight</li>
            <li>Using stories and analogies</li>
            <li>Creating conditions for self-discovery</li>
            <li>Letting them suggest your preferred outcome</li>
          </ul>
          <Field
            label="Secret strategy approaches you could use"
            guidance="How could you create conditions for the OP to convince themselves? What questions, stories or reframes would work?"
            value={f.secret_approach}
            onChange={(v) => set("secret_approach", v)}
            multiline rows={3} color="op"
          />
        </SectionCard>
      </div>

      <SectionCard title="Your Proposed Secret Strategy" color="process">
        <Field
          label="Describe your Secret Strategy for this negotiation"
          guidance="What is the core insight you want the OP to arrive at? How will you create the conditions for them to get there themselves? Be specific and concrete."
          value={f.proposed_strategy}
          onChange={(v) => set("proposed_strategy", v)}
          multiline rows={6}
          color="process"
        />
      </SectionCard>

      <AIChallenge
        projectId={projectId}
        pageKey="secret_strategy"
        pageTitle="ENS Secret Strategy"
        getPageData={() => f}
        question="Is this truly a Secret Strategy — or is it still a push in disguise? What would the OP need to believe or feel for your strategy to work? Have you created those conditions?"
      />

      <SaveBar onSave={() => save(f)} status={status} />
    </div>
  );
}
