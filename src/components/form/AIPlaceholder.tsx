interface AIPlaceholderProps {
  question: string;
}

export default function AIPlaceholder({ question }: AIPlaceholderProps) {
  return (
    <div className="mt-8 border-t border-[#E5E7EB] pt-6 mb-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-full bg-[#EFF6FF] flex items-center justify-center text-[10px]">
          🤖
        </div>
        <h3 className="text-[12px] font-semibold text-[#111827]">AI Companion — Page Question</h3>
      </div>
      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-4">
        <p className="text-[11px] font-semibold text-[#374151] mb-2">{question}</p>
        <p className="text-[10px] text-[#9CA3AF] italic">
          AI challenge and discussion available in Phase C. Save your page first.
        </p>
      </div>
    </div>
  );
}
