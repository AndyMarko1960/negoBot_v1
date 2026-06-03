// Design tokens — single source of truth for all colours and typography
// Change here; it propagates everywhere.

export const colors = {
  op: '#2563EB',         // Other Party — blue
  us: '#DC2626',         // Our Side — red
  third: '#F97316',      // Third parties — orange
  process: '#16A34A',    // Transition / process notes — green
  neutral: '#6B7280',    // No relationship — grey
  background: '#FFFFFF', // Page background
  surface: '#F9FAFB',    // Sidebar / card background
  border: '#E5E7EB',     // Dividers
  text: '#111827',       // Body text
  textMuted: '#6B7280',  // Secondary text
} as const;

export const typography = {
  title: 'text-[14px] font-semibold',    // Arial 14 titles
  subtitle: 'text-[12px] font-semibold', // Arial 12 subtitles
  body: 'text-[10px]',                   // Arial 10 body
  input: 'text-[10px]',                  // Arial 10 user input
} as const;

// Tailwind-ready colour classes derived from the tokens above
export const colorClass = {
  op: 'text-[#2563EB]',
  opBg: 'bg-[#2563EB]',
  opBorder: 'border-[#2563EB]',
  us: 'text-[#DC2626]',
  usBg: 'bg-[#DC2626]',
  usBorder: 'border-[#DC2626]',
  third: 'text-[#F97316]',
  process: 'text-[#16A34A]',
  neutral: 'text-[#6B7280]',
} as const;
