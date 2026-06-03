"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

interface Version {
  id: string; project_id: string; version_number: number;
  label: string; created_by: string; created_at: string;
}

export default function VersionsPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [versions, setVersions] = useState<Version[]>([]);
  const [label, setLabel] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { loadVersions(); }, [projectId]);

  async function loadVersions() {
    const r = await fetch(`/api/projects/${projectId}/versions`);
    const d = await r.json();
    if (Array.isArray(d)) setVersions(d);
  }

  async function saveVersion() {
    setSaving(true);
    const r = await fetch(`/api/projects/${projectId}/versions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label }),
    });
    if (r.ok) {
      setSaved(true);
      setLabel("");
      await loadVersions();
      setTimeout(() => setSaved(false), 3000);
    }
    setSaving(false);
  }

  return (
    <div className="px-8 py-8 max-w-3xl">
      <div className="mb-6 pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-[14px] font-semibold text-[#111827]">Version History</h1>
        <p className="text-[11px] text-[#6B7280] mt-1">
          Save a snapshot of the current state of this project at any milestone.
          All versions are kept permanently.
        </p>
      </div>

      {/* Save version */}
      <div className="bg-white border border-[#E5E7EB] rounded-lg p-5 mb-6">
        <p className="text-[11px] font-semibold text-[#374151] mb-3">Save current state as a version</p>
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label className="block text-[10px] font-semibold text-[#374151] mb-1">Version label (optional)</label>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. Before first meeting, After concession round…"
              className="w-full border border-[#D1D5DB] rounded px-3 py-2 text-[10px] focus:outline-none focus:border-[#2563EB]"
            />
          </div>
          <button
            onClick={saveVersion}
            disabled={saving}
            className="bg-[#2563EB] text-white text-[10px] font-semibold px-5 py-2 rounded hover:bg-[#1D4ED8] disabled:opacity-50 whitespace-nowrap"
          >
            {saving ? "Saving…" : "📸 Save version"}
          </button>
        </div>
        {saved && <p className="text-[9px] text-[#16A34A] mt-2">✓ Version saved</p>}
      </div>

      {/* Version list */}
      {versions.length === 0 ? (
        <div className="border border-dashed border-[#E5E7EB] rounded-lg p-8 text-center">
          <p className="text-[10px] text-[#9CA3AF]">No versions saved yet.</p>
          <p className="text-[9px] text-[#9CA3AF] mt-1">Save a version at each major milestone to keep a full history.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {versions.map((v) => (
            <div key={v.id} className="bg-white border border-[#E5E7EB] rounded-lg px-5 py-3 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-[#2563EB]">v{v.version_number}</span>
                  {v.label && <span className="text-[10px] font-semibold text-[#374151]">{v.label}</span>}
                </div>
                <p className="text-[9px] text-[#9CA3AF] mt-0.5">
                  {v.created_at.slice(0, 16).replace("T", " ")}
                </p>
              </div>
              <span className="text-[9px] text-[#9CA3AF]">Snapshot saved</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
