"use client";

import { useState, useEffect } from "react";
import { BUILT_IN_PERSONAS } from "@/lib/personas";
import { useParams } from "next/navigation";

const PERSONA_EMOJI: Record<string, string> = {
  sun_tzu: "⚔️", harvey_specter: "💼", sherlock_holmes: "🔍",
  socrates: "🏛️", angela_davis: "✊", hypatia: "📐",
};

const ADVISOR_QUESTIONS = [
  { key: "philosophy", label: "What is this advisor's core philosophy about negotiation?", placeholder: "e.g. 'Negotiation is a game of perception — whoever controls the narrative wins.'" },
  { key: "character", label: "How would you describe their character and personality?", placeholder: "e.g. 'Calm, analytical, never emotional, always three steps ahead.'" },
  { key: "behavior", label: "How do they behave in a negotiation room?", placeholder: "e.g. 'They listen more than they speak, ask precise questions, and never reveal their hand.'" },
  { key: "strategy", label: "What is their strategic approach?", placeholder: "e.g. 'They prepare exhaustively, map all stakeholders, and always have a Plan B and C.'" },
  { key: "approach", label: "What is their signature approach to challenging you?", placeholder: "e.g. 'They attack your assumptions relentlessly and force you to defend every position.'" },
];

interface CustomCompanion { id: string; name: string; title: string; description: string; quote: string; }

export default function CompanionsPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [customs, setCustoms] = useState<CustomCompanion[]>([]);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({
    name: "", title: "", philosophy: "", character: "", behavior: "", strategy: "", approach: "", quote: "",
  });

  useEffect(() => {
    fetch(`/api/projects/${projectId}/companions`)
      .then((r) => r.json())
      .then((d) => { if (Array.isArray(d)) setCustoms(d); });
  }, [projectId]);

  function set(k: string, v: string) { setForm((p) => ({ ...p, [k]: v })); }

  async function saveAdvisor() {
    if (!form.name.trim()) return;
    setSaving(true);

    const promptPersonality =
      `You are ${form.name}, ${form.title}. ` +
      `Your negotiation philosophy: ${form.philosophy} ` +
      `Your character: ${form.character} ` +
      `Your behaviour: ${form.behavior} ` +
      `Your strategy: ${form.strategy} ` +
      `Your approach to challenging: ${form.approach}`;

    const description =
      `${form.philosophy} ${form.character} ${form.behavior} ${form.strategy} ${form.approach}`.trim();

    const res = await fetch(`/api/projects/${projectId}/companions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, title: form.title, description, quote: form.quote, promptPersonality }),
    });
    const data = await res.json();
    if (res.ok) {
      setCustoms((p) => [...p, { id: data.id, name: form.name, title: form.title, description, quote: form.quote }]);
      setCreating(false);
      setForm({ name: "", title: "", philosophy: "", character: "", behavior: "", strategy: "", approach: "", quote: "" });
    }
    setSaving(false);
  }

  async function deleteAdvisor(id: string) {
    await fetch(`/api/projects/${projectId}/companions`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ companionId: id }),
    });
    setCustoms((p) => p.filter((c) => c.id !== id));
  }

  const inputCls = "w-full border border-[#D1D5DB] rounded px-3 py-2 text-[10px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] resize-none";

  return (
    <div className="px-8 py-8 max-w-4xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">AI Companions</h1>
        <p className="text-[11px] text-[#6B7280] mt-1 max-w-2xl">
          Six built-in advisors challenge your preparation from radically different perspectives.
          You can also create your own advisor with a custom philosophy and approach.
        </p>
      </div>

      {/* Built-in companions */}
      <h2 className="text-[12px] font-semibold text-[#111827] mb-3">Built-in Companions</h2>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {BUILT_IN_PERSONAS.map((p) => (
          <div key={p.id} className="border border-[#E5E7EB] rounded-lg p-4">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-3xl">{PERSONA_EMOJI[p.id]}</span>
              <div>
                <p className="text-[12px] font-semibold text-[#111827]">{p.name}</p>
                <p className="text-[10px] text-[#6B7280]">{p.title}</p>
              </div>
            </div>
            <p className="text-[10px] text-[#374151] leading-relaxed mb-3">{p.description}</p>
            <p className="text-[10px] italic text-[#6B7280] border-l-2 border-[#E5E7EB] pl-2">
              &ldquo;{p.quote}&rdquo;
            </p>
          </div>
        ))}
      </div>

      {/* Custom companions */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[12px] font-semibold text-[#111827]">Your Custom Advisors</h2>
        <button
          onClick={() => setCreating(true)}
          className="bg-[#2563EB] text-white text-[10px] font-semibold px-4 py-1.5 rounded hover:bg-[#1D4ED8] transition-colors"
        >
          + Create advisor
        </button>
      </div>

      {customs.length === 0 && !creating && (
        <div className="border border-dashed border-[#E5E7EB] rounded-lg p-8 text-center">
          <p className="text-[10px] text-[#9CA3AF]">No custom advisors yet.</p>
          <p className="text-[9px] text-[#9CA3AF] mt-1">Create an advisor that challenges you the way your toughest critic would.</p>
        </div>
      )}

      {customs.map((c) => (
        <div key={c.id} className="border border-[#E5E7EB] rounded-lg p-4 mb-3 flex justify-between">
          <div>
            <p className="text-[11px] font-semibold text-[#111827]">🧠 {c.name}</p>
            <p className="text-[10px] text-[#6B7280]">{c.title}</p>
            {c.quote && <p className="text-[10px] italic text-[#9CA3AF] mt-1">&ldquo;{c.quote}&rdquo;</p>}
          </div>
          <button onClick={() => deleteAdvisor(c.id)} className="text-[9px] text-[#9CA3AF] hover:text-[#DC2626] self-start">Remove</button>
        </div>
      ))}

      {/* Create form */}
      {creating && (
        <div className="border border-[#2563EB] rounded-lg p-5 mb-4">
          <p className="text-[12px] font-semibold text-[#111827] mb-4">Create your own advisor</p>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-[10px] font-semibold text-[#374151] mb-1">Advisor name *</label>
              <input className={inputCls} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. The Devil's Advocate" />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-[#374151] mb-1">Title</label>
              <input className={inputCls} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Radical Challenger" />
            </div>
          </div>

          {ADVISOR_QUESTIONS.map((q) => (
            <div key={q.key} className="mb-3">
              <label className="block text-[10px] font-semibold text-[#374151] mb-1">{q.label}</label>
              <textarea rows={2} className={inputCls} value={form[q.key]} onChange={(e) => set(q.key, e.target.value)} placeholder={q.placeholder} />
            </div>
          ))}

          <div className="mb-4">
            <label className="block text-[10px] font-semibold text-[#374151] mb-1">Signature quote (optional)</label>
            <input className={inputCls} value={form.quote} onChange={(e) => set("quote", e.target.value)} placeholder="A quote that captures this advisor's essence" />
          </div>

          <div className="flex gap-3">
            <button onClick={saveAdvisor} disabled={saving || !form.name.trim()}
              className="bg-[#2563EB] text-white text-[10px] font-semibold px-5 py-2 rounded hover:bg-[#1D4ED8] disabled:opacity-50">
              {saving ? "Saving…" : "Save advisor"}
            </button>
            <button onClick={() => setCreating(false)} className="text-[10px] text-[#6B7280] hover:text-[#111827] px-3 py-2">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
