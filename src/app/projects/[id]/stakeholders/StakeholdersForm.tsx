"use client";

import { useState } from "react";
import SectionCard from "@/components/form/SectionCard";
import SaveBar from "@/components/form/SaveBar";
import AIChallenge from "@/components/AIChallenge";
import { usePageSave } from "@/hooks/usePageSave";

// ── Constants ────────────────────────────────────────────────────────────────

const ROLE_OPTIONS = ["Lead negotiator", "Negotiator", "Subject matter expert", "Observer", "Other", "??"];
const INFLUENCE_OPTIONS = ["Decision maker", "High influence", "Low influence", "??"];
const POSITION_OPTIONS = ["Supports us", "Neutral", "Against us", "??"];
const DISC_OPTIONS = ["D", "DI", "I", "IS", "S", "SC", "C", "CD", "??"];
const STYLE_NUMS = Array.from({ length: 10 }, (_, i) => String(i + 1));
const RELATIONSHIP_OPTIONS = [
  { value: "excellent", label: "Excellent & loyal", color: "#2563EB" },
  { value: "professional", label: "Professional", color: "#F97316" },
  { value: "challenging", label: "Challenging", color: "#DC2626" },
  { value: "none", label: "No relationship", color: "#6B7280" },
  { value: "??", label: "??", color: "#6B7280" },
];

const positionColor = (pos: string) => {
  if (pos === "Supports us") return "text-[#2563EB]";
  if (pos === "Against us") return "text-[#DC2626]";
  return "text-[#374151]";
};

// ── Stakeholder type ─────────────────────────────────────────────────────────

interface Stakeholder {
  id: string;
  name: string; surname: string; title: string;
  at_table: string; role: string; influence: string;
  position: string; style_colour: string; style_num: string;
  style_flex_from: string; style_flex_to: string;
  disc: string; disc_notes: string; comments: string;
}

function emptyStakeholder(id: string): Stakeholder {
  return {
    id, name: "", surname: "", title: "",
    at_table: "table", role: "", influence: "", position: "",
    style_colour: "", style_num: "", style_flex_from: "", style_flex_to: "",
    disc: "", disc_notes: "", comments: "",
  };
}

// ── Single stakeholder card ───────────────────────────────────────────────────

function StakeholderCard({
  s, color, onChange, onRemove,
}: {
  s: Stakeholder;
  color: "op" | "us" | "third";
  onChange: (updated: Stakeholder) => void;
  onRemove: () => void;
}) {
  const set = (key: keyof Stakeholder, val: string) => onChange({ ...s, [key]: val });
  const labelCls = `text-[10px] font-semibold ${color === "op" ? "text-[#2563EB]" : color === "us" ? "text-[#DC2626]" : "text-[#F97316]"}`;
  const inputCls = "w-full border border-[#D1D5DB] rounded px-2 py-1 text-[10px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]";
  const selectCls = inputCls + " bg-white";

  return (
    <div className="border border-[#E5E7EB] rounded-lg p-4 mb-4 bg-[#FAFAFA]">
      <div className="flex justify-between items-start mb-3">
        <p className={`text-[11px] font-semibold ${color === "op" ? "text-[#2563EB]" : color === "us" ? "text-[#DC2626]" : "text-[#F97316]"}`}>
          {s.name || s.surname ? `${s.name} ${s.surname}`.trim() : "New stakeholder"}
        </p>
        <button onClick={onRemove} className="text-[9px] text-[#9CA3AF] hover:text-[#DC2626]">Remove</button>
      </div>

      {/* Identity */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div>
          <label className={labelCls}>First name</label>
          <input className={inputCls} value={s.name} onChange={(e) => set("name", e.target.value)} placeholder="??" />
        </div>
        <div>
          <label className={labelCls}>Surname</label>
          <input className={inputCls} value={s.surname} onChange={(e) => set("surname", e.target.value)} placeholder="??" />
        </div>
        <div>
          <label className={labelCls}>Position / Title</label>
          <input className={inputCls} value={s.title} onChange={(e) => set("title", e.target.value)} placeholder="??" />
        </div>
      </div>

      {/* Role & presence */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <label className={labelCls}>At the table or observing?</label>
          <select className={selectCls} value={s.at_table} onChange={(e) => set("at_table", e.target.value)}>
            <option value="table">At the table</option>
            <option value="observing">Observing</option>
            <option value="??">??</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>Role</label>
          <select className={selectCls} value={s.role} onChange={(e) => set("role", e.target.value)}>
            <option value="">— select —</option>
            {ROLE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>

      {/* Influence & position */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <label className={labelCls}>Influence</label>
          <select className={selectCls} value={s.influence} onChange={(e) => set("influence", e.target.value)}>
            <option value="">— select —</option>
            {INFLUENCE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Position toward us</label>
          <select className={selectCls} value={s.position} onChange={(e) => set("position", e.target.value)}>
            <option value="">— select —</option>
            {POSITION_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          {s.position && <p className={`text-[9px] mt-0.5 font-semibold ${positionColor(s.position)}`}>{s.position}</p>}
        </div>
      </div>

      {/* Style */}
      <div className="mb-3">
        <label className={labelCls}>Reflex style</label>
        <div className="grid grid-cols-2 gap-2 mt-1">
          <div>
            <p className="text-[9px] text-[#9CA3AF] mb-1">Colour (Red / Blue / ??)</p>
            <select className={selectCls} value={s.style_colour} onChange={(e) => set("style_colour", e.target.value)}>
              <option value="">—</option>
              <option value="Red">Red</option>
              <option value="Blue">Blue</option>
              <option value="??">??</option>
            </select>
          </div>
          <div>
            <p className="text-[9px] text-[#9CA3AF] mb-1">Intensity (1 to 10)</p>
            <select className={selectCls} value={s.style_num} onChange={(e) => set("style_num", e.target.value)}>
              <option value="">—</option>
              {STYLE_NUMS.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <div>
            <p className="text-[9px] text-[#9CA3AF] mb-1">Style flexibility — from</p>
            <input className={inputCls} value={s.style_flex_from} onChange={(e) => set("style_flex_from", e.target.value)} placeholder="e.g. R5" />
          </div>
          <div>
            <p className="text-[9px] text-[#9CA3AF] mb-1">Style flexibility — to</p>
            <input className={inputCls} value={s.style_flex_to} onChange={(e) => set("style_flex_to", e.target.value)} placeholder="e.g. B4" />
          </div>
        </div>
      </div>

      {/* DISCflow */}
      <div className="mb-3">
        <label className={labelCls}>DISCflow style</label>
        <div className="grid grid-cols-2 gap-2 mt-1">
          <div>
            <p className="text-[9px] text-[#9CA3AF] mb-1">Profile (or take quiz below)</p>
            <select className={selectCls} value={s.disc} onChange={(e) => set("disc", e.target.value)}>
              <option value="">— select —</option>
              {DISC_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <p className="text-[9px] text-[#9CA3AF] mb-1">Behaviour summary</p>
            <input className={inputCls} value={s.disc_notes} onChange={(e) => set("disc_notes", e.target.value)} placeholder="A few words…" />
          </div>
        </div>
      </div>

      {/* Comments */}
      <div>
        <label className={labelCls}>Comments</label>
        <textarea className={inputCls + " resize-none"} rows={2} value={s.comments} onChange={(e) => set("comments", e.target.value)} placeholder="Any additional notes on this person…" />
      </div>
    </div>
  );
}

// ── Relationship matrix ───────────────────────────────────────────────────────

function RelationshipMatrix({
  opStakeholders,
  usStakeholders,
  matrix,
  onChange,
}: {
  opStakeholders: Stakeholder[];
  usStakeholders: Stakeholder[];
  matrix: Record<string, string>;
  onChange: (key: string, val: string) => void;
}) {
  const relColor = (val: string) => {
    const opt = RELATIONSHIP_OPTIONS.find((o) => o.value === val);
    return opt?.color ?? "#6B7280";
  };

  if (opStakeholders.length === 0 || usStakeholders.length === 0) {
    return (
      <p className="text-[10px] text-[#9CA3AF] italic">
        Add at least one OP stakeholder and one Our Side stakeholder to build the matrix.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[9px]">
        <thead>
          <tr>
            <th className="border border-[#E5E7EB] p-2 bg-[#F9FAFB] text-left text-[#374151]">OP ↓ / Our side →</th>
            {usStakeholders.map((us) => (
              <th key={us.id} className="border border-[#E5E7EB] p-2 bg-[#FEF2F2] text-[#DC2626] text-center min-w-[100px]">
                {`${us.name} ${us.surname}`.trim() || "—"}<br />
                <span className="text-[8px] font-normal text-[#9CA3AF]">{us.title || ""}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {opStakeholders.map((op) => (
            <tr key={op.id}>
              <td className="border border-[#E5E7EB] p-2 bg-[#EFF6FF] text-[#2563EB] font-semibold">
                {`${op.name} ${op.surname}`.trim() || "—"}<br />
                <span className="text-[8px] font-normal text-[#9CA3AF]">{op.role || ""}</span>
              </td>
              {usStakeholders.map((us) => {
                const key = `${op.id}__${us.id}`;
                const val = matrix[key] ?? "";
                return (
                  <td key={us.id} className="border border-[#E5E7EB] p-1 text-center">
                    <select
                      value={val}
                      onChange={(e) => onChange(key, e.target.value)}
                      className="w-full border-0 rounded px-1 py-1 text-[9px] focus:outline-none focus:ring-1 focus:ring-[#2563EB] bg-white"
                      style={{ color: relColor(val) }}
                    >
                      <option value="">—</option>
                      {RELATIONSHIP_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value} style={{ color: o.color }}>{o.label}</option>
                      ))}
                    </select>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex gap-4 mt-2">
        {RELATIONSHIP_OPTIONS.filter(o => o.value !== "??").map((o) => (
          <span key={o.value} className="text-[9px]" style={{ color: o.color }}>■ {o.label}</span>
        ))}
      </div>
    </div>
  );
}

// ── Main form ─────────────────────────────────────────────────────────────────

function parseStakeholders(raw: string, count = 2): Stakeholder[] {
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {}
  return Array.from({ length: count }, (_, i) => emptyStakeholder(`new-${Date.now()}-${i}`));
}

export default function StakeholdersForm({
  projectId,
  initialData,
}: {
  projectId: string;
  initialData: Record<string, string>;
}) {
  const [opList, setOpList] = useState<Stakeholder[]>(() => parseStakeholders(initialData.op_stakeholders ?? "", 2));
  const [usList, setUsList] = useState<Stakeholder[]>(() => parseStakeholders(initialData.us_stakeholders ?? "", 2));
  const [thirdList, setThirdList] = useState<Stakeholder[]>(() => parseStakeholders(initialData.third_stakeholders ?? "", 0));
  const [matrix, setMatrix] = useState<Record<string, string>>(() => {
    try { return JSON.parse(initialData.relationship_matrix ?? "{}"); } catch { return {}; }
  });

  const { status, save, markDirty } = usePageSave(projectId, "stakeholders");

  function handleSave() {
    save({
      op_stakeholders: JSON.stringify(opList),
      us_stakeholders: JSON.stringify(usList),
      third_stakeholders: JSON.stringify(thirdList),
      relationship_matrix: JSON.stringify(matrix),
    });
  }

  function addStakeholder(setter: React.Dispatch<React.SetStateAction<Stakeholder[]>>) {
    setter((prev) => [...prev, emptyStakeholder(`new-${Date.now()}`)]);
    markDirty();
  }

  function updateStakeholder(
    setter: React.Dispatch<React.SetStateAction<Stakeholder[]>>,
    updated: Stakeholder
  ) {
    setter((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    markDirty();
  }

  function removeStakeholder(
    setter: React.Dispatch<React.SetStateAction<Stakeholder[]>>,
    id: string
  ) {
    setter((prev) => prev.filter((s) => s.id !== id));
    markDirty();
  }

  function updateMatrix(key: string, val: string) {
    setMatrix((prev) => ({ ...prev, [key]: val }));
    markDirty();
  }

  return (
    <div className="px-8 py-8 max-w-5xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Stakeholders</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Map everyone involved. Start with the OP, then our side, then third parties.
          Assess each person's role, influence, position, reflex style and DISCflow profile.
        </p>
      </div>

      {/* OP stakeholders */}
      <SectionCard title="Other Side (OP) Stakeholders" color="op">
        {opList.map((s) => (
          <StakeholderCard
            key={s.id} s={s} color="op"
            onChange={(u) => updateStakeholder(setOpList, u)}
            onRemove={() => removeStakeholder(setOpList, s.id)}
          />
        ))}
        <button onClick={() => addStakeholder(setOpList)} className="text-[10px] text-[#2563EB] hover:underline mt-1">+ Add OP stakeholder</button>
      </SectionCard>

      {/* US stakeholders */}
      <SectionCard title="Our Side Stakeholders" color="us">
        {usList.map((s) => (
          <StakeholderCard
            key={s.id} s={s} color="us"
            onChange={(u) => updateStakeholder(setUsList, u)}
            onRemove={() => removeStakeholder(setUsList, s.id)}
          />
        ))}
        <button onClick={() => addStakeholder(setUsList)} className="text-[10px] text-[#DC2626] hover:underline mt-1">+ Add Our Side stakeholder</button>
      </SectionCard>

      {/* Third party stakeholders */}
      <SectionCard title="Third Party Stakeholders" color="third">
        {thirdList.length === 0 && (
          <p className="text-[10px] text-[#9CA3AF] mb-3">No third party stakeholders yet.</p>
        )}
        {thirdList.map((s) => (
          <StakeholderCard
            key={s.id} s={s} color="third"
            onChange={(u) => updateStakeholder(setThirdList, u)}
            onRemove={() => removeStakeholder(setThirdList, s.id)}
          />
        ))}
        <button onClick={() => addStakeholder(setThirdList)} className="text-[10px] text-[#F97316] hover:underline mt-1">+ Add third party stakeholder</button>
      </SectionCard>

      {/* Relationship matrix */}
      <SectionCard title="Relationship Matrix" subtitle="OP stakeholders vs Our Side stakeholders" color="neutral">
        <RelationshipMatrix
          opStakeholders={opList}
          usStakeholders={usList}
          matrix={matrix}
          onChange={updateMatrix}
        />
      </SectionCard>

      <AIChallenge
        projectId={projectId}
        pageKey="stakeholders"
        pageTitle="Stakeholders"
        getPageData={() => ({ op_stakeholders: JSON.stringify(opList), us_stakeholders: JSON.stringify(usList), third_stakeholders: JSON.stringify(thirdList), relationship_matrix: JSON.stringify(matrix) })}
        question="Looking at the relationship matrix, where are the most critical relationship gaps? What is the risk if we fail to address them before the negotiation?"
      />

      <SaveBar onSave={handleSave} status={status} />
    </div>
  );
}
