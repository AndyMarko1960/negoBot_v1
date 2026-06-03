"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_PAGES = [
  { key: "negotiation-id",      label: "Negotiation ID" },
  { key: "negotiation-content", label: "Negotiation Content" },
  { key: "stakeholders",        label: "Stakeholders" },
  { key: "objectives",          label: "Objectives & Range" },
  { key: "step-1-needs",        label: "Step 1 — Diagnose Needs" },
  { key: "step-2-style",        label: "Step 2 — Choose Style" },
  { key: "step-3-climate",      label: "Step 3 — Control Climate" },
  { key: "step-4-tactics",      label: "Step 4 — Tactics & Counters" },
  { key: "step-5-phases",       label: "Step 5 — Manage Phases" },
  { key: "rehearsal",           label: "Rehearsal" },
  { key: "secret-strategy",     label: "ENS Secret Strategy" },
  { key: "post-audit",          label: "Post-Negotiation Audit" },
  { key: "contact",             label: "Contact" },
];

interface SidebarProps {
  projectId: string;
  projectName: string;
  projectNumber: string;
}

export default function Sidebar({ projectId, projectName, projectNumber }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-[#F9FAFB] border-r border-[#E5E7EB] flex flex-col">
      {/* Header */}
      <div className="px-4 py-5 border-b border-[#E5E7EB]">
        <Link href="/projects" className="text-[10px] text-[#6B7280] hover:text-[#111827] transition-colors">
          ← All projects
        </Link>
        <div className="mt-2">
          <p className="text-[10px] text-[#6B7280]">#{projectNumber}</p>
          <p className="text-[13px] font-semibold text-[#111827] leading-tight">{projectName}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {NAV_PAGES.map((page) => {
          const href = `/projects/${projectId}/${page.key}`;
          const active = pathname === href;
          return (
            <Link
              key={page.key}
              href={href}
              className={`block px-4 py-2 text-[11px] transition-colors ${
                active
                  ? "bg-[#EFF6FF] text-[#2563EB] font-semibold border-r-2 border-[#2563EB]"
                  : "text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827]"
              }`}
            >
              {page.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom links */}
      <div className="px-4 py-3 border-t border-[#E5E7EB] space-y-1">
        {[
          { href: `/projects/${projectId}/companions`, icon: "🤖", label: "AI Companions" },
          { href: `/projects/${projectId}/versions`,   icon: "📸", label: "Version history" },
          { href: `/projects/${projectId}/members`,    icon: "👥", label: "Project access" },
        ].map(({ href, icon, label }) => (
          <Link key={href} href={href}
            className={`flex items-center gap-2 text-[11px] py-1 transition-colors ${
              pathname === href ? "text-[#2563EB] font-semibold" : "text-[#6B7280] hover:text-[#111827]"
            }`}>
            <span>{icon}</span> {label}
          </Link>
        ))}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-[#E5E7EB]">
        <p className="text-[9px] text-[#9CA3AF]">ENS Negotiation Companion</p>
        <p className="text-[9px] text-[#9CA3AF]">Depth 3 — Full preparation</p>
      </div>
    </aside>
  );
}
