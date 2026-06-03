"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

interface Member { user_id: string; email: string; name: string; created_at: string; }

export default function MembersPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [members, setMembers] = useState<Member[]>([]);
  const [email, setEmail] = useState("");
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { loadMembers(); }, [projectId]);

  async function loadMembers() {
    const r = await fetch(`/api/projects/${projectId}/members`);
    const d = await r.json();
    if (Array.isArray(d)) setMembers(d);
  }

  async function addMember() {
    if (!email.trim()) return;
    setAdding(true); setError("");
    const r = await fetch(`/api/projects/${projectId}/members`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim() }),
    });
    const d = await r.json();
    if (r.ok) { setEmail(""); await loadMembers(); }
    else setError(d.error ?? "Failed to add member");
    setAdding(false);
  }

  async function removeMember(userId: string) {
    await fetch(`/api/projects/${projectId}/members`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });
    await loadMembers();
  }

  return (
    <div className="px-8 py-8 max-w-3xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Project Access</h1>
        <p className="text-[11px] text-[#6B7280] mt-1">
          Control who can access this project. Add people by their email address.
        </p>
      </div>

      {/* Add member */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg p-5 mb-5">
        <p className="text-[11px] font-semibold text-[#374151] mb-3">Add a team member</p>
        <div className="flex gap-3">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addMember()}
            placeholder="Email address"
            className="flex-1 border border-[#D1D5DB] rounded px-3 py-2 text-[10px] focus:outline-none focus:border-[#2563EB]"
          />
          <button onClick={addMember} disabled={adding || !email.trim()}
            className="bg-[#2563EB] text-white text-[10px] font-semibold px-4 py-2 rounded hover:bg-[#1D4ED8] disabled:opacity-50">
            {adding ? "Adding…" : "Add"}
          </button>
        </div>
        {error && <p className="text-[9px] text-[#DC2626] mt-2">{error}</p>}
        <p className="text-[9px] text-[#9CA3AF] mt-2">
          The person must have signed in at least once before they can be added.
        </p>
      </div>

      {/* Members list */}
      {members.length === 0 ? (
        <div className="border border-dashed border-[#E5E7EB] rounded-lg p-8 text-center">
          <p className="text-[10px] text-[#9CA3AF]">No members yet besides yourself.</p>
        </div>
      ) : (
        <div className="bg-white border border-[#E5E7EB] rounded-lg overflow-hidden">
          {members.map((m, i) => (
            <div key={m.user_id} className={`px-5 py-3 flex items-center justify-between ${i > 0 ? "border-t border-[#E5E7EB]" : ""}`}>
              <div>
                <p className="text-[11px] font-semibold text-[#111827]">{m.name || m.email}</p>
                {m.name && <p className="text-[9px] text-[#9CA3AF]">{m.email}</p>}
              </div>
              <button onClick={() => removeMember(m.user_id)} className="text-[9px] text-[#9CA3AF] hover:text-[#DC2626]">Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
