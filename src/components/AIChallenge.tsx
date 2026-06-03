"use client";

import { useState, useEffect, useRef } from "react";
import { BUILT_IN_PERSONAS, Persona } from "@/lib/personas";

// ── Persona avatars (emoji fallback until images uploaded) ───────────────────
const PERSONA_EMOJI: Record<string, string> = {
  sun_tzu: "⚔️",
  harvey_specter: "💼",
  sherlock_holmes: "🔍",
  socrates: "🏛️",
  angela_davis: "✊",
  hypatia: "📐",
};

// ── Types ─────────────────────────────────────────────────────────────────────
interface ChallengeRecord {
  id: string;
  companion_id: string;
  challenge_text: string;
  user_agree: string;
  user_comment: string;
  created_at: string;
}

interface CustomCompanion {
  id: string;
  name: string;
  title: string;
  description: string;
  quote: string;
}

interface AIChallengeProp {
  projectId: string;
  pageKey: string;
  pageTitle: string;
  getPageData: () => Record<string, string>;
  question: string;           // The seeding question shown above the companion selector
  showCommonGround?: boolean; // Show "Find common ground" button (Objectives, Step 1)
}

// ── Companion selector card ───────────────────────────────────────────────────
function CompanionCard({
  persona, selected, onSelect,
}: {
  persona: Persona & { emoji?: string };
  selected: boolean;
  onSelect: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      className={`border rounded-lg p-3 cursor-pointer transition-all ${
        selected
          ? "border-[#2563EB] bg-[#EFF6FF] shadow-sm"
          : "border-[#E5E7EB] hover:border-[#93C5FD] hover:bg-[#F9FAFB]"
      }`}
    >
      <div className="flex items-start gap-2" onClick={onSelect}>
        <span className="text-2xl mt-0.5">{persona.emoji ?? "🤖"}</span>
        <div className="flex-1 min-w-0">
          <p className={`text-[11px] font-semibold ${selected ? "text-[#2563EB]" : "text-[#111827]"}`}>
            {persona.name}
          </p>
          <p className="text-[9px] text-[#6B7280]">{persona.title}</p>
        </div>
        {selected && <span className="text-[#2563EB] text-[11px]">✓</span>}
      </div>

      {/* Expand button */}
      <button
        onClick={(e) => { e.stopPropagation(); setExpanded((v) => !v); }}
        className="text-[9px] text-[#9CA3AF] hover:text-[#6B7280] mt-1 ml-8"
      >
        {expanded ? "Hide profile ▲" : "View profile ▼"}
      </button>

      {expanded && (
        <div className="mt-2 ml-8 border-t border-[#E5E7EB] pt-2">
          <p className="text-[9px] text-[#374151] leading-relaxed mb-2">{persona.description}</p>
          <p className="text-[9px] italic text-[#6B7280]">&ldquo;{persona.quote}&rdquo;</p>
        </div>
      )}
    </div>
  );
}

// ── Challenge response display ────────────────────────────────────────────────
function ChallengeDisplay({
  challengeId, companionId, text, streaming, projectId,
  onResponseSaved, allPersonas,
}: {
  challengeId: string; companionId: string; text: string; streaming: boolean;
  projectId: string; onResponseSaved: () => void;
  allPersonas: Array<Persona & { emoji?: string }>;
}) {
  const [agree, setAgree] = useState<"agree" | "disagree" | "">("");
  const [comment, setComment] = useState("");
  const [saved, setSaved] = useState(false);
  const persona = allPersonas.find((p) => p.id === companionId);

  async function saveResponse() {
    await fetch(`/api/projects/${projectId}/challenge-response`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ challengeId, agree, comment }),
    });
    setSaved(true);
    onResponseSaved();
  }

  return (
    <div className="border border-[#E5E7EB] rounded-lg overflow-hidden mb-4">
      {/* Header */}
      <div className="bg-[#1E293B] px-4 py-2 flex items-center gap-2">
        <span className="text-lg">{persona?.emoji ?? "🤖"}</span>
        <div>
          <p className="text-[11px] font-semibold text-white">{persona?.name ?? companionId}</p>
          <p className="text-[9px] text-[#94A3B8]">{persona?.title}</p>
        </div>
        {streaming && (
          <span className="ml-auto text-[9px] text-[#60A5FA] animate-pulse">thinking…</span>
        )}
      </div>

      {/* Challenge text */}
      <div className="px-4 py-4 bg-[#F8FAFC]">
        <p className="text-[11px] text-[#1E293B] leading-relaxed whitespace-pre-wrap">{text}</p>
        {streaming && <span className="inline-block w-2 h-3 bg-[#2563EB] animate-pulse ml-0.5" />}
      </div>

      {/* Agree / disagree */}
      {!streaming && !saved && (
        <div className="px-4 py-3 bg-white border-t border-[#E5E7EB]">
          <p className="text-[10px] font-semibold text-[#374151] mb-2">Your response to this challenge:</p>
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => setAgree("agree")}
              className={`px-3 py-1.5 rounded text-[10px] font-semibold border transition-colors ${
                agree === "agree"
                  ? "bg-[#16A34A] text-white border-[#16A34A]"
                  : "border-[#D1D5DB] text-[#374151] hover:border-[#16A34A] hover:text-[#16A34A]"
              }`}
            >
              ✓ I agree — this is a real gap
            </button>
            <button
              onClick={() => setAgree("disagree")}
              className={`px-3 py-1.5 rounded text-[10px] font-semibold border transition-colors ${
                agree === "disagree"
                  ? "bg-[#DC2626] text-white border-[#DC2626]"
                  : "border-[#D1D5DB] text-[#374151] hover:border-[#DC2626] hover:text-[#DC2626]"
              }`}
            >
              ✗ I disagree — here is why
            </button>
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add your comment, rebuttal or action…"
            rows={3}
            className="w-full border border-[#D1D5DB] rounded px-3 py-2 text-[10px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] resize-none"
          />
          <button
            onClick={saveResponse}
            disabled={!agree}
            className="mt-2 bg-[#2563EB] text-white text-[10px] font-semibold px-4 py-1.5 rounded hover:bg-[#1D4ED8] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Save response
          </button>
        </div>
      )}

      {saved && (
        <div className="px-4 py-2 bg-white border-t border-[#E5E7EB]">
          <p className="text-[9px] text-[#16A34A] font-semibold">
            {agree === "agree" ? "✓ Acknowledged as a gap" : "✗ Disagreed"}{comment ? ` — ${comment}` : ""}
          </p>
        </div>
      )}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function AIChallenge({
  projectId, pageKey, pageTitle, getPageData, question, showCommonGround = false,
}: AIChallengeProp) {
  const [selectedId, setSelectedId] = useState<string>("sun_tzu");
  const [challenges, setChallenges] = useState<ChallengeRecord[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [streamingCompanion, setStreamingCompanion] = useState<string>("");
  const [customCompanions, setCustomCompanions] = useState<CustomCompanion[]>([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const streamRef = useRef<AbortController | null>(null);

  // Build full persona list (built-ins + customs)
  const allPersonas: Array<Persona & { emoji?: string }> = [
    ...BUILT_IN_PERSONAS.map((p) => ({ ...p, emoji: PERSONA_EMOJI[p.id] })),
    ...customCompanions.map((c) => ({
      id: c.id, name: c.name, title: c.title,
      description: c.description, quote: c.quote,
      promptPersonality: "", emoji: "🧠",
    })),
  ];

  // Load custom companions and history
  useEffect(() => {
    fetch(`/api/projects/${projectId}/companions`)
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data)) setCustomCompanions(data); })
      .catch(() => {});

    fetch(`/api/projects/${projectId}/challenge-response?page=${pageKey}`)
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data)) { setChallenges(data); setHistoryLoaded(true); } })
      .catch(() => { setHistoryLoaded(true); });
  }, [projectId, pageKey]);

  async function runChallenge(mode: "challenge" | "common_ground" = "challenge") {
    if (streaming) return;
    setStreaming(true);
    setStreamingText("");
    setStreamingId(null);
    setStreamingCompanion(mode === "common_ground" ? "neutral" : selectedId);

    const pageData = getPageData();
    streamRef.current = new AbortController();

    try {
      const res = await fetch(`/api/projects/${projectId}/challenge`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companionId: mode === "common_ground" ? "hypatia" : selectedId,
          pageKey, pageTitle, pageData, mode,
        }),
        signal: streamRef.current.signal,
      });

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const event = JSON.parse(line.slice(6));
            if (event.type === "id") setStreamingId(event.id);
            if (event.type === "text") setStreamingText((p) => p + event.text);
            if (event.type === "done") {
              // Refresh history
              const hist = await fetch(`/api/projects/${projectId}/challenge-response?page=${pageKey}`).then((r) => r.json());
              if (Array.isArray(hist)) setChallenges(hist);
              setStreaming(false);
              setStreamingText("");
              setStreamingId(null);
            }
          } catch {}
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== "AbortError") {
        setStreaming(false);
        setStreamingText("Failed to connect. Please try again.");
      }
    }
  }

  const recentChallenges = challenges.slice(0, 5);

  return (
    <div className="mt-8 border-t-2 border-[#1E293B] pt-6 mb-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <div className="w-7 h-7 rounded-full bg-[#1E293B] flex items-center justify-center text-[12px]">🤖</div>
        <h3 className="text-[13px] font-semibold text-[#111827]">AI Companion</h3>
      </div>
      <p className="text-[10px] text-[#6B7280] mb-4 max-w-2xl">{question}</p>

      {/* Companion selector */}
      <div className="mb-4">
        <p className="text-[10px] font-semibold text-[#374151] mb-2">Select your challenger:</p>
        <div className="grid grid-cols-3 gap-2">
          {allPersonas.map((p) => (
            <CompanionCard
              key={p.id} persona={p}
              selected={selectedId === p.id}
              onSelect={() => setSelectedId(p.id)}
            />
          ))}
          <div
            className="border border-dashed border-[#E5E7EB] rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer hover:border-[#2563EB] hover:bg-[#F9FAFB] transition-all"
            onClick={() => window.open(`/projects/${projectId}/companions`, "_blank")}
          >
            <span className="text-2xl mb-1">➕</span>
            <p className="text-[9px] text-[#9CA3AF] text-center">Create your own advisor</p>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => runChallenge("challenge")}
          disabled={streaming}
          className="bg-[#1E293B] text-white text-[11px] font-semibold px-5 py-2 rounded hover:bg-[#0F172A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {streaming && streamingCompanion !== "neutral" ? (
            <span className="animate-pulse">Challenging…</span>
          ) : (
            <>⚡ Challenge me</>
          )}
        </button>
        {showCommonGround && (
          <button
            onClick={() => runChallenge("common_ground")}
            disabled={streaming}
            className="border border-[#16A34A] text-[#16A34A] text-[11px] font-semibold px-5 py-2 rounded hover:bg-[#F0FDF4] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {streaming && streamingCompanion === "neutral" ? "Analysing…" : "🔎 Find common ground"}
          </button>
        )}
      </div>

      {/* Live streaming challenge */}
      {streaming && streamingText && (
        <ChallengeDisplay
          challengeId={streamingId ?? ""}
          companionId={streamingCompanion}
          text={streamingText}
          streaming={true}
          projectId={projectId}
          allPersonas={allPersonas}
          onResponseSaved={() => {}}
        />
      )}

      {/* Challenge history */}
      {historyLoaded && recentChallenges.length > 0 && (
        <div>
          <p className="text-[10px] font-semibold text-[#374151] mb-3">
            Previous challenges ({recentChallenges.length})
          </p>
          {recentChallenges.map((c) => (
            <div key={c.id} className="border border-[#E5E7EB] rounded-lg mb-3 overflow-hidden">
              <div className="bg-[#F1F5F9] px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span>{allPersonas.find((p) => p.id === c.companion_id)?.emoji ?? "🤖"}</span>
                  <p className="text-[10px] font-semibold text-[#374151]">
                    {allPersonas.find((p) => p.id === c.companion_id)?.name ?? c.companion_id}
                  </p>
                </div>
                <p className="text-[9px] text-[#9CA3AF]">{c.created_at.slice(0, 16).replace("T", " ")}</p>
              </div>
              <div className="px-4 py-3">
                <p className="text-[10px] text-[#374151] leading-relaxed whitespace-pre-wrap">{c.challenge_text}</p>
                {c.user_agree && (
                  <div className="mt-2 pt-2 border-t border-[#E5E7EB]">
                    <p className={`text-[9px] font-semibold ${c.user_agree === "agree" ? "text-[#16A34A]" : "text-[#DC2626]"}`}>
                      {c.user_agree === "agree" ? "✓ Acknowledged as a gap" : "✗ Disagreed"}
                      {c.user_comment ? ` — ${c.user_comment}` : ""}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
