"use client";

interface SaveBarProps {
  onSave: () => void;
  status: "idle" | "saving" | "saved" | "error";
}

export default function SaveBar({ onSave, status }: SaveBarProps) {
  return (
    <div className="sticky bottom-0 bg-white border-t border-[#E5E7EB] px-8 py-3 flex items-center justify-between mt-8">
      <p className="text-[10px] text-[#9CA3AF]">
        {status === "saved" && "✓ Saved"}
        {status === "saving" && "Saving…"}
        {status === "error" && "⚠ Save failed — try again"}
        {status === "idle" && "Unsaved changes"}
      </p>
      <button
        onClick={onSave}
        disabled={status === "saving"}
        className="bg-[#2563EB] text-white text-[11px] font-semibold px-5 py-2 rounded hover:bg-[#1D4ED8] transition-colors disabled:opacity-50"
      >
        {status === "saving" ? "Saving…" : "Save page"}
      </button>
    </div>
  );
}
