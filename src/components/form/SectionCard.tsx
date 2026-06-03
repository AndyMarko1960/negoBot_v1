const COLOR_BG: Record<string, string> = {
  op: "bg-[#2563EB]",
  us: "bg-[#DC2626]",
  third: "bg-[#F97316]",
  process: "bg-[#16A34A]",
  neutral: "bg-[#6B7280]",
  default: "bg-[#374151]",
};

interface SectionCardProps {
  title: string;
  subtitle?: string;
  color?: "op" | "us" | "third" | "process" | "neutral" | "default";
  children: React.ReactNode;
  className?: string;
}

export default function SectionCard({
  title,
  subtitle,
  color = "default",
  children,
  className = "",
}: SectionCardProps) {
  return (
    <div className={`border border-[#E5E7EB] rounded-lg overflow-hidden mb-6 ${className}`}>
      <div className={`${COLOR_BG[color]} px-4 py-2`}>
        <h3 className="text-[11px] font-semibold text-white">{title}</h3>
        {subtitle && <p className="text-[9px] text-white/80 mt-0.5">{subtitle}</p>}
      </div>
      <div className="px-4 py-4 bg-white">{children}</div>
    </div>
  );
}
