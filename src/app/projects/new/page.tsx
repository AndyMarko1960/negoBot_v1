"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewProjectPage() {
  const router = useRouter();
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!number.trim() || !name.trim()) {
      setError("Both fields are required.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number: number.trim(), name: name.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to create project");
      router.push(`/projects/${data.id}/negotiation-id`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col">
      <header className="bg-white border-b border-[#E5E7EB] px-8 py-4">
        <Link href="/projects" className="text-[10px] text-[#6B7280] hover:text-[#111827]">
          ← Back to projects
        </Link>
        <h1 className="text-[14px] font-semibold text-[#111827] mt-1">New project</h1>
      </header>

      <main className="flex-1 flex items-start justify-center px-8 py-12">
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-8 w-full max-w-md">
          <h2 className="text-[13px] font-semibold text-[#111827] mb-1">
            Create a negotiation project
          </h2>
          <p className="text-[11px] text-[#6B7280] mb-6">
            Give it a number and a name. You can change both later.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#374151] mb-1">
                Project number
              </label>
              <input
                type="text"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                placeholder="e.g. 2024-001"
                className="w-full border border-[#D1D5DB] rounded px-3 py-2 text-[11px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#374151] mb-1">
                Project name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Acme supplier renewal Q4"
                className="w-full border border-[#D1D5DB] rounded px-3 py-2 text-[11px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
              />
            </div>

            {error && (
              <p className="text-[10px] text-[#DC2626]">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-[#2563EB] text-white text-[11px] font-semibold px-4 py-2 rounded hover:bg-[#1D4ED8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? "Creating…" : "Create project →"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
