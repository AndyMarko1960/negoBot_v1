"use client";

import { useState } from "react";
import SectionCard from "@/components/form/SectionCard";
import { Field, SelectField } from "@/components/form/Field";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

type F = Record<string, string>;

export default function RehearsalForm({ projectId, initialData }: { projectId: string; initialData: F }) {
  const [f, setF] = useState<F>({
    phase_to_rehearse: "", who_plays_op: "", who_plays_us: "", who_observes: "",
    fb_us_well_1: "", fb_us_well_2: "", fb_us_well_3: "",
    fb_op_well_1: "", fb_op_well_2: "", fb_op_well_3: "",
    fb_obs_well_1: "", fb_obs_well_2: "", fb_obs_well_3: "",
    fb_us_diff_1: "", fb_us_diff_2: "", fb_us_diff_3: "",
    fb_op_diff_1: "", fb_op_diff_2: "", fb_op_diff_3: "",
    fb_obs_diff_1: "", fb_obs_diff_2: "", fb_obs_diff_3: "",
    ai_rehearsal_mode: "",
    learning: "", actions: "",
    ...initialData,
  });
  const { status, save, markDirty } = usePageSave(projectId, "rehearsal");

  function set(k: string, v: string) { setF((p) => ({ ...p, [k]: v })); markDirty(); }

  return (
    <div className="px-8 py-8 max-w-4xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Rehearsal — No Show = No Go</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Failing to prepare is preparing to fail. Gather your team, assign roles, play the OP as realistically
          as possible, and give feedback that is critical, constructive — but above all honest.
        </p>
      </div>

      <SectionCard title="Rehearsal Setup" color="default">
        <Field label="Which phase to rehearse?" guidance="Focus on the phase where you are least confident, or where the most is at stake." value={f.phase_to_rehearse} onChange={(v) => set("phase_to_rehearse", v)} />
        <Field label="Who plays the OP?" guidance="Name the person(s) who will roleplay the Other Side. Brief them well — they should play tough." value={f.who_plays_op} onChange={(v) => set("who_plays_op", v)} />
        <Field label="Who plays our side?" guidance="Name the person(s) playing us. These are the only people who receive development feedback." value={f.who_plays_us} onChange={(v) => set("who_plays_us", v)} />
        <Field label="Who observes?" guidance="Observer(s) watch without playing a role. Their feedback is often the most objective." value={f.who_observes} onChange={(v) => set("who_observes", v)} />
      </SectionCard>

      {/* Feedback — 3 things done well */}
      <SectionCard title="Feedback — 3 Things Done Well" subtitle="Our side receives feedback from all three perspectives" color="us">
        <div className="mb-4">
          <p className="text-[10px] font-semibold text-[#DC2626] mb-2">Our side player names 3 things done well</p>
          <Field label="1." value={f.fb_us_well_1} onChange={(v) => set("fb_us_well_1", v)} />
          <Field label="2." value={f.fb_us_well_2} onChange={(v) => set("fb_us_well_2", v)} />
          <Field label="3." value={f.fb_us_well_3} onChange={(v) => set("fb_us_well_3", v)} />
        </div>
        <div className="mb-4">
          <p className="text-[10px] font-semibold text-[#2563EB] mb-2">OP player names 3 things our side did well</p>
          <Field label="1." value={f.fb_op_well_1} onChange={(v) => set("fb_op_well_1", v)} />
          <Field label="2." value={f.fb_op_well_2} onChange={(v) => set("fb_op_well_2", v)} />
          <Field label="3." value={f.fb_op_well_3} onChange={(v) => set("fb_op_well_3", v)} />
        </div>
        <div>
          <p className="text-[10px] font-semibold text-[#6B7280] mb-2">Observer(s) name 3 things our side did well</p>
          <Field label="1." value={f.fb_obs_well_1} onChange={(v) => set("fb_obs_well_1", v)} />
          <Field label="2." value={f.fb_obs_well_2} onChange={(v) => set("fb_obs_well_2", v)} />
          <Field label="3." value={f.fb_obs_well_3} onChange={(v) => set("fb_obs_well_3", v)} />
        </div>
      </SectionCard>

      {/* Feedback — 3 things to do differently */}
      <SectionCard title="Feedback — 3 Things to Do Differently Next Time" color="us">
        <div className="mb-4">
          <p className="text-[10px] font-semibold text-[#DC2626] mb-2">Our side player names 3 things to change</p>
          <Field label="1." value={f.fb_us_diff_1} onChange={(v) => set("fb_us_diff_1", v)} />
          <Field label="2." value={f.fb_us_diff_2} onChange={(v) => set("fb_us_diff_2", v)} />
          <Field label="3." value={f.fb_us_diff_3} onChange={(v) => set("fb_us_diff_3", v)} />
        </div>
        <div className="mb-4">
          <p className="text-[10px] font-semibold text-[#2563EB] mb-2">OP player names 3 things our side should change</p>
          <Field label="1." value={f.fb_op_diff_1} onChange={(v) => set("fb_op_diff_1", v)} />
          <Field label="2." value={f.fb_op_diff_2} onChange={(v) => set("fb_op_diff_2", v)} />
          <Field label="3." value={f.fb_op_diff_3} onChange={(v) => set("fb_op_diff_3", v)} />
        </div>
        <div>
          <p className="text-[10px] font-semibold text-[#6B7280] mb-2">Observer(s) name 3 things to change</p>
          <Field label="1." value={f.fb_obs_diff_1} onChange={(v) => set("fb_obs_diff_1", v)} />
          <Field label="2." value={f.fb_obs_diff_2} onChange={(v) => set("fb_obs_diff_2", v)} />
          <Field label="3." value={f.fb_obs_diff_3} onChange={(v) => set("fb_obs_diff_3", v)} />
        </div>
      </SectionCard>

      <SectionCard title="AI-Driven Rehearsal" color="process">
        <SelectField
          label="Rehearsal mode"
          guidance="Choose the format for AI-assisted rehearsal. Audio and video will be available in a later phase."
          value={f.ai_rehearsal_mode}
          onChange={(v) => set("ai_rehearsal_mode", v)}
          options={[
            { value: "text", label: "In writing (available now)" },
            { value: "audio", label: "Microphone & speaker (coming in Phase F)" },
            { value: "video", label: "Video (coming in Phase F)" },
          ]}
          color="process"
        />
        <p className="text-[9px] text-[#9CA3AF] mt-1">AI rehearsal in writing will be enabled in Phase C.</p>
      </SectionCard>

      <SectionCard title="Learning & Actions" color="neutral">
        <Field label="Key learnings from this rehearsal" guidance="What did the rehearsal reveal about your preparation, your team, or the OP's likely approach?" value={f.learning} onChange={(v) => set("learning", v)} multiline rows={4} />
        <Field label="Actions before the next rehearsal or the live negotiation" guidance="What specific changes will you make to your preparation as a result of this rehearsal?" value={f.actions} onChange={(v) => set("actions", v)} multiline rows={3} />
      </SectionCard>

      <AIChallenge
        projectId={projectId}
        pageKey="rehearsal"
        pageTitle="Rehearsal"
        getPageData={() => f}
        question="What did the rehearsal reveal that your preparation had missed? What is the single most important change to make before the live negotiation?"
      />

      <SaveBar onSave={() => save(f)} status={status} />
    </div>
  );
}
