"use client";

import { useState } from "react";
import SectionCard from "@/components/form/SectionCard";
import { Field } from "@/components/form/Field";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

type F = Record<string, string>;

export default function Step3Form({ projectId, initialData }: { projectId: string; initialData: F }) {
  const [f, setF] = useState<F>({
    time_duration: "", time_hurry: "", time_op_advantage: "", time_us_advantage: "",
    place_location: "", place_op_impose: "", place_challenge: "", place_common_ground: "",
    mood_op_influence: "", mood_response: "", mood_common_ground: "",
    climate_comment: "",
    ...initialData,
  });
  const { status, save, markDirty } = usePageSave(projectId, "step_3_climate");

  function set(k: string, v: string) { setF((p) => ({ ...p, [k]: v })); markDirty(); }

  return (
    <div className="px-8 py-8 max-w-4xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Step 3 — Control Climate</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Use Time, Place and Mood to support your style choices. The climate is where you gain or lose
          advantage before a single word is negotiated.
        </p>
      </div>

      <SectionCard title="Time" color="process">
        <Field label="Duration and timing considerations" guidance="Consider: duration of the overall negotiation, duration of specific events, start date, start time, deadlines." value={f.time_duration} onChange={(v) => set("time_duration", v)} multiline rows={3} color="process" />
        <Field label="Is one party more in a hurry? How do you know? Why?" guidance="Urgency gives power to the other side. Identify whose deadline is tighter and why." value={f.time_hurry} onChange={(v) => set("time_hurry", v)} multiline rows={3} />
        <Field label="How can the OP use Time to gain advantage?" guidance="What time pressure can the OP create, exploit or manufacture?" value={f.time_op_advantage} onChange={(v) => set("time_op_advantage", v)} multiline rows={3} color="op" />
        <Field label="What Time parameter can we use to gain advantage?" guidance="What time pressure can we create, delay or control to strengthen our position?" value={f.time_us_advantage} onChange={(v) => set("time_us_advantage", v)} multiline rows={3} color="us" />
      </SectionCard>

      <SectionCard title="Place" color="process">
        <Field label="Location and room considerations" guidance="Geographical location, room quality, table organisation, seating, face-to-face vs virtual, platform, camera on/off." value={f.place_location} onChange={(v) => set("place_location", v)} multiline rows={3} color="process" />
        <Field label="Will the OP suggest or impose a Place? What? Why?" guidance="Hosting gives power. What will the OP propose, impose or resist?" value={f.place_op_impose} onChange={(v) => set("place_op_impose", v)} multiline rows={3} color="op" />
        <Field label="How could we challenge their Place choice? What would it bring?" guidance="What would happen if we proposed an alternative venue, format or platform?" value={f.place_challenge} onChange={(v) => set("place_challenge", v)} multiline rows={3} color="us" />
        <Field label="How to build common ground using Place?" guidance="What Place choices could signal goodwill and create a positive atmosphere?" value={f.place_common_ground} onChange={(v) => set("place_common_ground", v)} multiline rows={2} />
      </SectionCard>

      <SectionCard title="Mood" color="process">
        <Field label="What will the OP do to influence Mood? At what point? Why?" guidance="Consider: emotional climate, vocabulary, body language, communication modes, off-record conversations." value={f.mood_op_influence} onChange={(v) => set("mood_op_influence", v)} multiline rows={4} color="op" />
        <Field label="How could we respond and stay consistent with our Style?" guidance="What is our emotional strategy? How do we manage our own mood and the room's atmosphere?" value={f.mood_response} onChange={(v) => set("mood_response", v)} multiline rows={3} color="us" />
        <Field label="How to build common ground using Mood?" guidance="What Mood signals or gestures could reduce tension and create collaborative space?" value={f.mood_common_ground} onChange={(v) => set("mood_common_ground", v)} multiline rows={2} />
      </SectionCard>

      <SectionCard title="Climate — Overall Assessment" color="neutral">
        <Field label="Do Time, Place and Mood support our Style choices? What adjustments are needed?" guidance="Step back and assess the full Climate picture. Is it aligned with Step 2's style choices?" value={f.climate_comment} onChange={(v) => set("climate_comment", v)} multiline rows={4} />
      </SectionCard>

      <AIChallenge
        projectId={projectId}
        pageKey="step_3_climate"
        pageTitle="Step 3 — Control Climate"
        getPageData={() => f}
        question="Where does your climate plan contradict your style choices? What would a Red 8 player do with Time and Place that a Blue 7 player would not — and which one are you?"
      />

      <SaveBar onSave={() => save(f)} status={status} />
    </div>
  );
}
