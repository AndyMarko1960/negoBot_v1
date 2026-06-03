"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Cluster { id: string; name: string; description: string; created_at: string; }
interface ClusterMember { user_id: string; email: string; name: string; }
interface User { id: string; email: string; name: string; }

export default function AdminClustersPage() {
  const [clusters, setClusters] = useState<Cluster[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });
  const [saving, setSaving] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [members, setMembers] = useState<Record<string, ClusterMember[]>>({});
  const [addingUser, setAddingUser] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState("");

  useEffect(() => {
    fetch("/api/admin/clusters").then((r) => r.json()).then((d) => { if (Array.isArray(d)) setClusters(d); });
    fetch("/api/admin/users").then((r) => r.json()).then((d) => { if (Array.isArray(d)) setUsers(d); });
  }, []);

  async function loadMembers(clusterId: string) {
    const r = await fetch(`/api/admin/clusters/${clusterId}/members`);
    const d = await r.json();
    if (Array.isArray(d)) setMembers((p) => ({ ...p, [clusterId]: d }));
  }

  async function createCluster() {
    if (!form.name.trim()) return;
    setSaving(true);
    const r = await fetch("/api/admin/clusters", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const d = await r.json();
    if (r.ok) {
      setClusters((p) => [{ id: d.id, name: form.name, description: form.description, created_at: new Date().toISOString() }, ...p]);
      setCreating(false); setForm({ name: "", description: "" });
    }
    setSaving(false);
  }

  async function deleteCluster(id: string) {
    if (!confirm("Delete this cluster?")) return;
    await fetch(`/api/admin/clusters/${id}`, { method: "DELETE" });
    setClusters((p) => p.filter((c) => c.id !== id));
  }

  async function addMember(clusterId: string) {
    if (!selectedUser) return;
    await fetch(`/api/admin/clusters/${clusterId}/members`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: selectedUser }),
    });
    await loadMembers(clusterId);
    setAddingUser(null); setSelectedUser("");
  }

  async function removeMember(clusterId: string, userId: string) {
    await fetch(`/api/admin/clusters/${clusterId}/members`, {
      method: "DELETE", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });
    await loadMembers(clusterId);
  }

  const inputCls = "border border-[#D1D5DB] rounded px-3 py-2 text-[10px] focus:outline-none focus:border-[#2563EB]";

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <header className="bg-white border-b border-[#E5E7EB] px-8 py-4 flex items-center justify-between">
        <div>
          <Link href="/admin" className="text-[10px] text-[#6B7280] hover:text-[#111827]">← Admin</Link>
          <h1 className="text-[14px] font-semibold text-[#111827] mt-1">Clusters</h1>
        </div>
        <button onClick={() => setCreating(true)}
          className="bg-[#2563EB] text-white text-[10px] font-semibold px-4 py-2 rounded hover:bg-[#1D4ED8]">
          + New cluster
        </button>
      </header>

      <main className="px-8 py-6 max-w-4xl">
        {creating && (
          <div className="bg-white border border-[#2563EB] rounded-lg p-5 mb-5">
            <p className="text-[12px] font-semibold text-[#111827] mb-3">New cluster</p>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-[10px] font-semibold text-[#374151] mb-1">Name *</label>
                <input className={`${inputCls} w-full`} value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="e.g. EMEA Sales Team" />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-[#374151] mb-1">Description</label>
                <input className={`${inputCls} w-full`} value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} placeholder="Optional description" />
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={createCluster} disabled={saving || !form.name.trim()}
                className="bg-[#2563EB] text-white text-[10px] font-semibold px-4 py-1.5 rounded hover:bg-[#1D4ED8] disabled:opacity-50">
                {saving ? "Saving…" : "Create"}
              </button>
              <button onClick={() => setCreating(false)} className="text-[10px] text-[#6B7280] px-3 py-1.5 hover:text-[#111827]">Cancel</button>
            </div>
          </div>
        )}

        {clusters.length === 0 && !creating && (
          <div className="bg-white border border-dashed border-[#E5E7EB] rounded-lg p-10 text-center">
            <p className="text-[10px] text-[#9CA3AF]">No clusters yet. Create one to start organising projects.</p>
          </div>
        )}

        {clusters.map((c) => (
          <div key={c.id} className="bg-white border border-[#E5E7EB] rounded-lg mb-3 overflow-hidden">
            <div className="px-5 py-4 flex items-center justify-between cursor-pointer"
              onClick={() => { setExpandedId(expandedId === c.id ? null : c.id); if (expandedId !== c.id) loadMembers(c.id); }}>
              <div>
                <p className="text-[12px] font-semibold text-[#111827]">{c.name}</p>
                {c.description && <p className="text-[10px] text-[#6B7280]">{c.description}</p>}
              </div>
              <div className="flex items-center gap-3">
                <p className="text-[9px] text-[#9CA3AF]">{c.created_at.slice(0, 10)}</p>
                <span className="text-[#9CA3AF]">{expandedId === c.id ? "▲" : "▼"}</span>
              </div>
            </div>

            {expandedId === c.id && (
              <div className="border-t border-[#E5E7EB] px-5 py-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[10px] font-semibold text-[#374151]">Members</p>
                  <div className="flex gap-2 items-center">
                    {addingUser === c.id ? (
                      <>
                        <select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}
                          className={`${inputCls} text-[9px]`}>
                          <option value="">— select user —</option>
                          {users.filter((u) => !members[c.id]?.find((m) => m.user_id === u.id)).map((u) => (
                            <option key={u.id} value={u.id}>{u.email}</option>
                          ))}
                        </select>
                        <button onClick={() => addMember(c.id)} className="text-[9px] bg-[#2563EB] text-white px-2 py-1 rounded">Add</button>
                        <button onClick={() => { setAddingUser(null); setSelectedUser(""); }} className="text-[9px] text-[#9CA3AF]">Cancel</button>
                      </>
                    ) : (
                      <button onClick={() => setAddingUser(c.id)} className="text-[9px] text-[#2563EB] hover:underline">+ Add member</button>
                    )}
                  </div>
                </div>
                {(members[c.id] ?? []).length === 0 ? (
                  <p className="text-[9px] text-[#9CA3AF]">No members yet.</p>
                ) : (
                  <div className="space-y-1">
                    {(members[c.id] ?? []).map((m) => (
                      <div key={m.user_id} className="flex justify-between items-center">
                        <p className="text-[10px] text-[#374151]">{m.name || m.email}</p>
                        <button onClick={() => removeMember(c.id, m.user_id)} className="text-[9px] text-[#9CA3AF] hover:text-[#DC2626]">Remove</button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-4 pt-3 border-t border-[#E5E7EB]">
                  <button onClick={() => deleteCluster(c.id)} className="text-[9px] text-[#DC2626] hover:underline">Delete cluster</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </main>
    </div>
  );
}
