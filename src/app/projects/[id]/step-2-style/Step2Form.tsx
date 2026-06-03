"use client";

import { useState } from "react";
import SectionCard from "@/components/form/SectionCard";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

const STYLE_OPTIONS = [
  "Red 10","Red 9","Red 8","Red 7","Red 6","Red 5","Red 4","Red 3","Red 2","Red 1",
  "Blue 1","Blue 2","Blue 3","Blue 4","Blue 5","Blue 6","Blue 7","Blue 8","Blue 9","Blue 10",
  "Flexible","??",
];

const inputCls = "w-full border border-[#D1D5DB] rounded px-2 py-1.5 text-[10px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] resize-none";
const selectCls = inputCls + " bg-white";

function styleColor(val: string) {
  if (val.startsWith("Red")) return "#DC2626";
  if (val.startsWith("Blue")) return "#2563EB";
  return "#6B7280";
}

function StyleBox({ title, color, styleKey, whyKey, values, onChange }: {
  title: string; color: "op" | "us"; styleKey: string; whyKey: string;
  values: Record<string, string>; onChange: (k: string, v: string) => void;
}) {
  const lc = color === "op" ? "text-[#2563EB]" : "text-[#DC2626]";
  return (
    <div className={`border rounded-lg p-4 ${color === "op" ? "border-[#2563EB]/30" : "border-[#DC2626]/30"}`}>
      <p className={`text-[11px] font-semibold mb-3 ${lc}`}>{title}</p>
      <div className="mb-3">
        <label className={`block text-[10px] font-semibold mb-1 ${lc}`}>Likely chosen style</label>
        <select className={selectCls} value={values[styleKey] ?? ""} onChange={(e) => onChange(styleKey, e.target.value)}>
          <option value="">— select —</option>
          {STYLE_OPTIONS.map((o) => <option key={o} value={o} style={{ color: styleColor(o) }}>{o}</option>)}
        </select>
      </div>
      <div>
        <label className={`block text-[10px] font-semibold mb-1 ${lc}`}>Why this style?</label>
        <textarea rows={3} className={inputCls} value={values[whyKey] ?? ""} onChange={(e) => onChange(whyKey, e.target.value)} placeholder="What drives this style choice for this party?" />
      </div>
    </div>
  );
}

interface ObjectiveStyle { id: string; title: string; op_style: string; op_why: string; us_style: string; us_why: string; comment: string; }
function parseObjectiveStyles(raw: string, objectives: string): ObjectiveStyle[] {
  try { const p = JSON.parse(raw); if (Array.isArray(p) && p.length) return p; } catch {}
  try {
    const objs = JSON.parse(objectives);
    if (Array.isArray(objs)) return objs.map((o: Record<string, string>) => ({ id: o.id, title: o.description || `Objective`, op_style: "", op_why: "", us_style: "", us_why: "", comment: "" }));
  } catch {}
  return [];
}

export default function Step2Form({ projectId, initialData, objectivesData }: {
  projectId: string; initialData: Record<string, string>; objectivesData: Record<string, string>;
}) {
  const [f, setF] = useState({ op_hl_style: "", op_hl_why: "", us_hl_style: "", us_hl_why: "", reflexions: "", ...initialData });
  const [objStyles, setObjStyles] = useState<ObjectiveStyle[]>(() => parseObjectiveStyles(initialData.obj_styles ?? "", objectivesData.objectives ?? ""));
  const { status, save, markDirty } = usePageSave(projectId, "step_2_style");

  function set(k: string, v: string) { setF((p) => ({ ...p, [k]: v })); markDirty(); }
  function updateObjStyle(updated: ObjectiveStyle) {
    setObjStyles((p) => p.map((o) => (o.id === updated.id ? updated : o)));
    markDirty();
  }

  return (
    <div className="px-8 py-8 max-w-5xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Step 2 — Choose Style</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Decide on the negotiation style for each side — first at the high level, then per objective.
          The Red/Blue scale runs from Red 10 (very competitive) to Blue 10 (very collaborative).
        </p>
      </div>

      <SectionCard title="High-Level Negotiation Style" color="default">
        <div className="grid grid-cols-2 gap-4">
          <StyleBox title="Other Side (OP)" color="op" styleKey="op_hl_style" whyKey="op_hl_why" values={f} onChange={set} />
          <StyleBox title="Our Side" color="us" styleKey="us_hl_style" whyKey="us_hl_why" values={f} onChange={set} />
        </div>
      </SectionCard>

      {objStyles.length > 0 && (
        <SectionCard title="Style per Objective" color="default">
          {objStyles.map((obj) => (
            <div key={obj.id} className="border border-[#E5E7EB] rounded-lg p-4 mb-4">
              <p className="text-[11px] font-semibold text-[#374151] mb-3">{obj.title || "Objective"}</p>
              <div className="grid grid-cols-2 gap-4 mb-3">
                <StyleBox title="OP style for this objective" color="op" styleKey="op_style" whyKey="op_why"
                  values={{ op_style: obj.op_style, op_why: obj.op_why }}
                  onChange={(k, v) => updateObjStyle({ ...obj, [k]: v })} />
                <StyleBox title="Our style for this objective" color="us" styleKey="us_style" whyKey="us_why"
                  values={{ us_style: obj.us_style, us_why: obj.us_why }}
                  onChange={(k, v) => updateObjStyle({ ...obj, [k]: v })} />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-[#374151] mb-1">Comment on styles for this objective</label>
                <textarea rows={2} className={inputCls} value={obj.comment} onChange={(e) => updateObjStyle({ ...obj, comment: e.target.value })} placeholder="Any observations on the style choices for this specific objective…" />
              </div>
            </div>
          ))}
          {objStyles.length === 0 && <p className="text-[10px] text-[#9CA3AF]">Add objectives on the Objectives & Range page first.</p>}
        </SectionCard>
      )}

      <SectionCard title="Reflexions on the Style" color="process">
        <label className="block text-[10px] font-semibold text-[#16A34A] mb-1">Overall reflexions and questions on style choices</label>
        <textarea rows={5} className={inputCls} value={f.reflexions} onChange={(e) => set("reflexions", e.target.value)} placeholder="Looking at all the style choices above, what patterns do you notice? Where are the tensions? What would happen if the OP shifted style mid-negotiation?" />
      </SectionCard>

      <AIChallenge
        projectId={projectId}
        pageKey="step_2_style"
        pageTitle="Step 2 — Choose Style"
        getPageData={() => ({ ...f, obj_styles: JSON.stringify(objStyles) })}
        question="Are your style choices consistent with your process approach and your objectives? Where is the greatest risk of a style mismatch — and what is the consequence?"
      />

      <SaveBar onSave={() => save({ ...f, obj_styles: JSON.stringify(objStyles) })} status={status} />
    </div>
  );
}
