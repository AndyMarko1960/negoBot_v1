"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SetupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [code, setCode] = useState(searchParams.get("code") ?? "");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/admin/setup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    });
    const data = await res.json();
    if (res.ok) {
      setStatus("success");
      setMessage("You are now an administrator.");
      setTimeout(() => router.push("/admin"), 1500);
    } else {
      setStatus("error");
      setMessage(data.error ?? "Invalid code.");
    }
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
      <div className="bg-white border border-[#E5E7EB] rounded-lg p-8 w-full max-w-sm">
        <h1 className="text-[14px] font-semibold text-[#111827] mb-1">Admin Setup</h1>
        <p className="text-[10px] text-[#6B7280] mb-5">
          Enter the administrator security code to gain admin access.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-[#374151] mb-1">
              Security code
            </label>
            <input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full border border-[#D1D5DB] rounded px-3 py-2 text-[11px] focus:outline-none focus:border-[#2563EB]"
              placeholder="Enter code"
              autoFocus
            />
          </div>
          {message && (
            <p className={`text-[10px] ${status === "success" ? "text-[#16A34A]" : "text-[#DC2626]"}`}>
              {message}
            </p>
          )}
          <button
            type="submit"
            disabled={status === "loading" || !code}
            className="w-full bg-[#2563EB] text-white text-[11px] font-semibold py-2 rounded hover:bg-[#1D4ED8] disabled:opacity-50"
          >
            {status === "loading" ? "Verifying…" : "Confirm"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminSetupPage() {
  return (
    <Suspense>
      <SetupForm />
    </Suspense>
  );
}
