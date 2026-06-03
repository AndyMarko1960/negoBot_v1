"use client";

import { useState } from "react";
import SectionCard from "@/components/form/SectionCard";
import { Field, SelectField } from "@/components/form/Field";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

type F = Record<string, string>;

export default function PostAuditForm({ projectId, initialData }: { projectId: string; initialData: F }) {
  const [f, setF] = useState<F>({
    outcome: "", outcome_vs_aspiration: "", outcome_vs_realistic: "", outcome_vs_resistance: "",
    what_worked: "", what_didnt: "", biggest_surprise: "", op_key_move: "", our_key_move: "",
    style_assessment: "", climate_effectiveness: "", tactic_effectiveness: "",
    relationship_outcome: "", next_negotiation: "", key_lessons: "",
    ...initialData,
  });
  const { status, save, markDirty } = usePageSave(projectId, "post_audit");
  function set(k: string, v: string) { setF((p) => ({ ...p, [k]: v })); markDirty(); }

  return (
    <div className="px-8 py-8 max-w-4xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Post-Negotiation Audit</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Complete this after the negotiation. Be honest and rigorous — the purpose is learning,
          not justification. What happened, and what will you do differently next time?
        </p>
      </div>

      <SectionCard title="Outcome Assessment" color="default">
        <SelectField label="Overall outcome" guidance="How would you characterise the result?" value={f.outcome}
          onChange={(v) => set("outcome", v)}
          options={[
            { value: "excellent", label: "Excellent — exceeded our aspiration" },
            { value: "good", label: "Good — met our realistic target" },
            { value: "acceptable", label: "Acceptable — above our resistance point" },
            { value: "poor", label: "Poor — at or below our resistance point" },
            { value: "failed", label: "Failed — no agreement reached" },
            { value: "??", label: "??" },
          ]} />
        <Field label="Outcome vs aspiration" guidance="How does what we achieved compare to what we hoped for? Why the gap?" value={f.outcome_vs_aspiration} onChange={(v) => set("outcome_vs_aspiration", v)} multiline rows={2} />
        <Field label="Outcome vs realistic target" guidance="How does what we achieved compare to our realistic expectation?" value={f.outcome_vs_realistic} onChange={(v) => set("outcome_vs_realistic", v)} multiline rows={2} />
        <Field label="Outcome vs resistance point" guidance="How far above (or below) our walk-away point did we land?" value={f.outcome_vs_resistance} onChange={(v) => set("outcome_vs_resistance", v)} multiline rows={2} />
      </SectionCard>

      <SectionCard title="What Happened" color="default">
        <Field label="What worked well?" guidance="What did we do that contributed to the outcome? Be specific." value={f.what_worked} onChange={(v) => set("what_worked", v)} multiline rows={3} />
        <Field label="What did not work?" guidance="What held us back? What would we not do again?" value={f.what_didnt} onChange={(v) => set("what_didnt", v)} multiline rows={3} />
        <Field label="Biggest surprise" guidance="What happened that we did not anticipate? What did it reveal about our preparation?" value={f.biggest_surprise} onChange={(v) => set("biggest_surprise", v)} multiline rows={3} />
        <div className="grid grid-cols-2 gap-4">
          <Field label="OP's most effective move" guidance="What did the OP do that was most impactful — positively or negatively?" value={f.op_key_move} onChange={(v) => set("op_key_move", v)} multiline rows={3} color="op" />
          <Field label="Our most effective move" guidance="What did we do that had the greatest positive impact?" value={f.our_key_move} onChange={(v) => set("our_key_move", v)} multiline rows={3} color="us" />
        </div>
      </SectionCard>

      <SectionCard title="Process Assessment" color="neutral">
        <Field label="Style — did our style choice serve us well?" guidance="Looking back, was the Red/Blue style we chose appropriate? What would we change?" value={f.style_assessment} onChange={(v) => set("style_assessment", v)} multiline rows={3} />
        <Field label="Climate — how effective was our Time/Place/Mood management?" guidance="Did our climate preparation give us an advantage? What would we improve?" value={f.climate_effectiveness} onChange={(v) => set("climate_effectiveness", v)} multiline rows={3} />
        <Field label="Tactics — which tactics worked, which did not?" guidance="Review each tactic we used. What impact did it have? What would we do differently?" value={f.tactic_effectiveness} onChange={(v) => set("tactic_effectiveness", v)} multiline rows={3} />
      </SectionCard>

      <SectionCard title="Relationship & Future" color="process">
        <Field label="Relationship outcome" guidance="What is the state of the relationship with the OP after this negotiation? Better, worse, or unchanged?" value={f.relationship_outcome} onChange={(v) => set("relationship_outcome", v)} multiline rows={3} color="process" />
        <Field label="Implications for the next negotiation" guidance="What precedents were set? What will the OP expect from us next time?" value={f.next_negotiation} onChange={(v) => set("next_negotiation", v)} multiline rows={3} />
        <Field label="Key lessons for future negotiations" guidance="What are the 3–5 most important things you are taking away from this negotiation?" value={f.key_lessons} onChange={(v) => set("key_lessons", v)} multiline rows={4} />
      </SectionCard>

      <AIChallenge
        projectId={projectId}
        pageKey="post_audit"
        pageTitle="Post-Negotiation Audit"
        getPageData={() => f}
        question="Be honest: did you win what you could have won? What one thing, done differently, would have improved the outcome most — and why didn't you do it?"
      />

      <SaveBar onSave={() => save(f)} status={status} />
    </div>
  );
}
