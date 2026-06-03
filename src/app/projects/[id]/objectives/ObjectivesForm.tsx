"use client";

import { useState } from "react";
import SectionCard from "@/components/form/SectionCard";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

interface Objective {
  id: string;
  description: string;
  whose: string;
  op_aspiration: string; op_realistic: string; op_resistance: string; op_bae: string;
  us_aspiration: string; us_realistic: string; us_resistance: string; us_bae: string;
}

function emptyObjective(id: string): Objective {
  return {
    id, description: "", whose: "",
    op_aspiration: "", op_realistic: "", op_resistance: "", op_bae: "",
    us_aspiration: "", us_realistic: "", us_resistance: "", us_bae: "",
  };
}

const inputCls = "w-full border border-[#D1D5DB] rounded px-2 py-1.5 text-[10px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] resize-none";

function ObjectiveCard({
  obj, index, onChange, onRemove,
}: {
  obj: Objective; index: number;
  onChange: (u: Objective) => void; onRemove: () => void;
}) {
  const set = (k: keyof Objective, v: string) => onChange({ ...obj, [k]: v });

  const rangeRow = (
    opKey: keyof Objective, usKey: keyof Objective, label: string, opGuidance: string, usGuidance: string
  ) => (
    <tr>
      <td className="py-1.5 pr-3 text-[10px] font-semibold text-[#374151] whitespace-nowrap">{label}</td>
      <td className="py-1.5 pr-2">
        <textarea rows={2} className={inputCls} value={obj[opKey] as string} onChange={(e) => set(opKey, e.target.value)} placeholder={opGuidance} />
      </td>
      <td className="py-1.5">
        <textarea rows={2} className={inputCls} value={obj[usKey] as string} onChange={(e) => set(usKey, e.target.value)} placeholder={usGuidance} />
      </td>
    </tr>
  );

  return (
    <div className="border border-[#E5E7EB] rounded-lg p-4 mb-4">
      <div className="flex justify-between items-start mb-3">
        <p className="text-[11px] font-semibold text-[#111827]">Objective {index + 1}</p>
        <button onClick={onRemove} className="text-[9px] text-[#9CA3AF] hover:text-[#DC2626]">Remove</button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="block text-[10px] font-semibold text-[#374151] mb-1">Description</label>
          <textarea rows={2} className={inputCls} value={obj.description} onChange={(e) => set("description", e.target.value)} placeholder="What is this objective about?" />
        </div>
        <div>
          <label className="block text-[10px] font-semibold text-[#374151] mb-1">Whose objective?</label>
          <select className={inputCls + " bg-white"} value={obj.whose} onChange={(e) => set("whose", e.target.value)}>
            <option value="">— select —</option>
            <option value="theirs">Theirs (OP)</option>
            <option value="ours">Ours</option>
            <option value="shared">Shared</option>
            <option value="??">??</option>
          </select>
        </div>
      </div>

      {/* Range table */}
      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left text-[9px] text-[#9CA3AF] pb-2 w-28">Position</th>
            <th className="text-center text-[10px] font-semibold text-[#2563EB] pb-2">OP (estimate)</th>
            <th className="text-center text-[10px] font-semibold text-[#DC2626] pb-2">Our Side</th>
          </tr>
        </thead>
        <tbody>
          {rangeRow("op_aspiration", "us_aspiration", "Aspiration", "OP's best possible outcome — their dream", "Our best possible outcome — our dream")}
          {rangeRow("op_realistic", "us_realistic", "Realistic", "OP's fair and reasonable expectation", "Our fair and reasonable expectation")}
          {rangeRow("op_resistance", "us_resistance", "Resistance", "OP's walk-away point", "Our walk-away point")}
          {rangeRow("op_bae", "us_bae", "BAE", "OP's best alternative elsewhere", "Our best alternative elsewhere")}
        </tbody>
      </table>
    </div>
  );
}

function parseObjectives(raw: string): Objective[] {
  try {
    const p = JSON.parse(raw);
    if (Array.isArray(p)) return p;
  } catch {}
  return [emptyObjective(`obj-${Date.now()}-0`), emptyObjective(`obj-${Date.now()}-1`)];
}

export default function ObjectivesForm({
  projectId, initialData,
}: {
  projectId: string; initialData: Record<string, string>;
}) {
  const [objectives, setObjectives] = useState<Objective[]>(() => parseObjectives(initialData.objectives ?? ""));
  const [f, setF] = useState({
    op_rel_goal: initialData.op_rel_goal ?? "",
    us_rel_goal: initialData.us_rel_goal ?? "",
    short_term_goal: initialData.short_term_goal ?? "",
    long_term_goal: initialData.long_term_goal ?? "",
  });

  const { status, save, markDirty } = usePageSave(projectId, "objectives");

  function setF2(k: string, v: string) { setF((p) => ({ ...p, [k]: v })); markDirty(); }
  function updateObj(updated: Objective) {
    setObjectives((p) => p.map((o) => (o.id === updated.id ? updated : o)));
    markDirty();
  }
  function removeObj(id: string) { setObjectives((p) => p.filter((o) => o.id !== id)); markDirty(); }
  function addObj() { setObjectives((p) => [...p, emptyObjective(`obj-${Date.now()}`)]); markDirty(); }

  function handleSave() {
    save({ objectives: JSON.stringify(objectives), ...f });
  }

  return (
    <div className="px-8 py-8 max-w-5xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Objectives & Range</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Define what each side wants. For every objective, document the aspiration, realistic,
          resistance and BAE positions — <span className="text-[#2563EB] font-semibold">OP first</span>, then{" "}
          <span className="text-[#DC2626] font-semibold">our side</span>.
        </p>
      </div>

      {objectives.map((obj, i) => (
        <ObjectiveCard key={obj.id} obj={obj} index={i} onChange={updateObj} onRemove={() => removeObj(obj.id)} />
      ))}
      <button onClick={addObj} className="text-[10px] text-[#2563EB] hover:underline mb-6 block">+ Add objective</button>

      {/* Process & content outcomes */}
      <SectionCard title="Process Outcome — Relationship Goal" color="neutral">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-semibold text-[#2563EB] mb-1">OP's relationship goal</label>
            <textarea rows={3} className={inputCls} value={f.op_rel_goal} onChange={(e) => setF2("op_rel_goal", e.target.value)} placeholder="What kind of relationship does the OP want to have with us after this negotiation?" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-[#DC2626] mb-1">Our relationship goal</label>
            <textarea rows={3} className={inputCls} value={f.us_rel_goal} onChange={(e) => setF2("us_rel_goal", e.target.value)} placeholder="What kind of relationship do we want with the OP after this negotiation?" />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Content Outcome — Goals" color="neutral">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-semibold text-[#374151] mb-1">Short-term goal</label>
            <textarea rows={3} className={inputCls} value={f.short_term_goal} onChange={(e) => setF2("short_term_goal", e.target.value)} placeholder="What is the immediate outcome we need from this negotiation?" />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-[#374151] mb-1">Long-term goal</label>
            <textarea rows={3} className={inputCls} value={f.long_term_goal} onChange={(e) => setF2("long_term_goal", e.target.value)} placeholder="What is the long-term outcome we are building toward?" />
          </div>
        </div>
      </SectionCard>

      <AIChallenge
        projectId={projectId}
        pageKey="objectives"
        pageTitle="Objectives & Range"
        getPageData={() => ({ objectives: JSON.stringify(objectives), ...f })}
        question="Where are the ranges furthest apart? What common ground exists between the OP's and our positions that has not yet been exploited?"
        showCommonGround={true}
      />

      <SaveBar onSave={handleSave} status={status} />
    </div>
  );
}
