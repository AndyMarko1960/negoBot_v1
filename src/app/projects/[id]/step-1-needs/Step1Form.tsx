"use client";

import { useState } from "react";
import SectionCard from "@/components/form/SectionCard";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

interface StakeholderNeeds {
  id: string; name: string; surname: string; role: string; influence: string; position: string;
  stated_needs: string; hidden_needs: string;
}

function NeedsCard({ s, color, onChange }: {
  s: StakeholderNeeds; color: "op" | "us" | "third";
  onChange: (u: StakeholderNeeds) => void;
}) {
  const cls = "w-full border border-[#D1D5DB] rounded px-2 py-1.5 text-[10px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] resize-none";
  const lc = color === "op" ? "text-[#2563EB]" : color === "us" ? "text-[#DC2626]" : "text-[#F97316]";
  return (
    <div className="border border-[#E5E7EB] rounded-lg p-4 mb-3">
      <div className="flex gap-3 items-start mb-3">
        <p className={`text-[11px] font-semibold ${lc}`}>{`${s.name} ${s.surname}`.trim() || "—"}</p>
        <span className="text-[9px] text-[#9CA3AF]">{s.role} · {s.influence} · {s.position}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={`block text-[10px] font-semibold mb-1 ${lc}`}>Stated (organisational) needs</label>
          <textarea rows={4} className={cls} value={s.stated_needs} onChange={(e) => onChange({ ...s, stated_needs: e.target.value })} placeholder="What does this person openly say they need from this negotiation?" />
        </div>
        <div>
          <label className={`block text-[10px] font-semibold mb-1 ${lc}`}>Hidden (personal) needs</label>
          <textarea rows={4} className={cls} value={s.hidden_needs} onChange={(e) => onChange({ ...s, hidden_needs: e.target.value })} placeholder="What personal motives, fears or ambitions are driving this person beneath the surface?" />
        </div>
      </div>
    </div>
  );
}

function parseNeeds(raw: string, stakeholders: string): StakeholderNeeds[] {
  try {
    const saved = JSON.parse(raw);
    if (Array.isArray(saved) && saved.length) return saved;
  } catch {}
  try {
    const sh = JSON.parse(stakeholders);
    if (Array.isArray(sh)) return sh.map((s: Record<string, string>) => ({
      id: s.id, name: s.name ?? "", surname: s.surname ?? "",
      role: s.role ?? "", influence: s.influence ?? "", position: s.position ?? "",
      stated_needs: "", hidden_needs: "",
    }));
  } catch {}
  return [];
}

export default function Step1Form({ projectId, initialData, stakeholderData }: {
  projectId: string;
  initialData: Record<string, string>;
  stakeholderData: Record<string, string>;
}) {
  const [opNeeds, setOpNeeds] = useState<StakeholderNeeds[]>(() => parseNeeds(initialData.op_needs ?? "", stakeholderData.op_stakeholders ?? ""));
  const [usNeeds, setUsNeeds] = useState<StakeholderNeeds[]>(() => parseNeeds(initialData.us_needs ?? "", stakeholderData.us_stakeholders ?? ""));
  const [thirdNeeds, setThirdNeeds] = useState<StakeholderNeeds[]>(() => parseNeeds(initialData.third_needs ?? "", stakeholderData.third_stakeholders ?? ""));

  const { status, save, markDirty } = usePageSave(projectId, "step_1_needs");

  function update(setter: React.Dispatch<React.SetStateAction<StakeholderNeeds[]>>, updated: StakeholderNeeds) {
    setter((p) => p.map((s) => (s.id === updated.id ? updated : s)));
    markDirty();
  }

  function handleSave() {
    save({ op_needs: JSON.stringify(opNeeds), us_needs: JSON.stringify(usNeeds), third_needs: JSON.stringify(thirdNeeds) });
  }

  return (
    <div className="px-8 py-8 max-w-5xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Step 1 — Diagnose Needs</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Define the stated (organisational) and hidden (personal) needs of every stakeholder.
          OP first, then our side, then third parties. Go beyond positions to understand what people truly want.
        </p>
      </div>

      <SectionCard title="Other Side (OP) — Needs" color="op">
        {opNeeds.length === 0 ? <p className="text-[10px] text-[#9CA3AF]">No OP stakeholders yet — add them on the Stakeholders page first.</p>
          : opNeeds.map((s) => <NeedsCard key={s.id} s={s} color="op" onChange={(u) => update(setOpNeeds, u)} />)}
      </SectionCard>

      <SectionCard title="Our Side — Needs" color="us">
        {usNeeds.length === 0 ? <p className="text-[10px] text-[#9CA3AF]">No Our Side stakeholders yet — add them on the Stakeholders page first.</p>
          : usNeeds.map((s) => <NeedsCard key={s.id} s={s} color="us" onChange={(u) => update(setUsNeeds, u)} />)}
      </SectionCard>

      {thirdNeeds.length > 0 && (
        <SectionCard title="Third Parties — Needs" color="third">
          {thirdNeeds.map((s) => <NeedsCard key={s.id} s={s} color="third" onChange={(u) => update(setThirdNeeds, u)} />)}
        </SectionCard>
      )}

      <AIChallenge
        projectId={projectId}
        pageKey="step_1_needs"
        pageTitle="Step 1 — Diagnose Needs"
        getPageData={() => ({ op_needs: JSON.stringify(opNeeds), us_needs: JSON.stringify(usNeeds), third_needs: JSON.stringify(thirdNeeds) })}
        question="Where do the hidden needs of the OP conflict with their stated needs? What does this reveal about how we should frame our proposals?"
        showCommonGround={true}
      />

      <SaveBar onSave={handleSave} status={status} />
    </div>
  );
}
