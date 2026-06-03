"use client";

const COLOR_LABEL: Record<string, string> = {
  op: "text-[#2563EB]",
  us: "text-[#DC2626]",
  third: "text-[#F97316]",
  process: "text-[#16A34A]",
  neutral: "text-[#6B7280]",
  default: "text-[#374151]",
};

interface FieldProps {
  label: string;
  guidance?: string;
  value: string;
  onChange: (v: string) => void;
  color?: "op" | "us" | "third" | "process" | "neutral" | "default";
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  type?: "text" | "date";
}

export function Field({
  label,
  guidance,
  value,
  onChange,
  color = "default",
  placeholder = "Enter value, or ?? if unknown",
  multiline = false,
  rows = 3,
  type = "text",
}: FieldProps) {
  const labelClass = `block text-[11px] font-semibold mb-1 ${COLOR_LABEL[color]}`;
  const inputClass =
    "w-full border border-[#D1D5DB] rounded px-3 py-2 text-[10px] text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] resize-none";

  return (
    <div className="mb-4">
      <label className={labelClass}>{label}</label>
      {guidance && <p className="text-[9px] text-[#9CA3AF] mb-1">{guidance}</p>}
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          className={inputClass}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={inputClass}
        />
      )}
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  guidance?: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  color?: "op" | "us" | "third" | "process" | "neutral" | "default";
}

export function SelectField({
  label,
  guidance,
  value,
  onChange,
  options,
  color = "default",
}: SelectFieldProps) {
  const labelClass = `block text-[11px] font-semibold mb-1 ${COLOR_LABEL[color]}`;
  return (
    <div className="mb-4">
      <label className={labelClass}>{label}</label>
      {guidance && <p className="text-[9px] text-[#9CA3AF] mb-1">{guidance}</p>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-[#D1D5DB] rounded px-3 py-2 text-[10px] text-[#111827] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] bg-white"
      >
        <option value="">— select —</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
