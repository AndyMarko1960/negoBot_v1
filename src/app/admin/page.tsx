import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getAllUsers, getClusters, getProjects, getAuditLog, initSchema } from "@/lib/db";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await initSchema();

  let userId: string;
  try {
    userId = await requireAdmin();
  } catch {
    redirect("/admin/setup");
  }

  const [users, clusters, projects, auditLog] = await Promise.all([
    getAllUsers(),
    getClusters(),
    getProjects(),
    getAuditLog(20),
  ]);

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <header className="bg-white border-b border-[#E5E7EB] px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-[14px] font-semibold text-[#111827]">Admin Dashboard</h1>
          <p className="text-[10px] text-[#6B7280]">ENS Negotiation Companion — Administrator</p>
        </div>
        <Link href="/projects" className="text-[10px] text-[#6B7280] hover:text-[#111827]">← Back to projects</Link>
      </header>

      <main className="px-8 py-8 max-w-6xl">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Users", count: users.length, href: "/admin/users" },
            { label: "Clusters", count: clusters.length, href: "/admin/clusters" },
            { label: "Projects", count: projects.length, href: "/projects" },
          ].map((s) => (
            <Link key={s.label} href={s.href}
              className="bg-white border border-[#E5E7EB] rounded-lg p-5 hover:border-[#2563EB] hover:shadow-sm transition-all">
              <p className="text-[24px] font-bold text-[#111827]">{s.count}</p>
              <p className="text-[11px] text-[#6B7280]">{s.label}</p>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Quick actions */}
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-5">
            <h2 className="text-[12px] font-semibold text-[#111827] mb-4">Quick actions</h2>
            <div className="space-y-2">
              <Link href="/admin/clusters" className="flex items-center gap-2 text-[11px] text-[#2563EB] hover:underline">
                → Manage clusters
              </Link>
              <Link href="/admin/users" className="flex items-center gap-2 text-[11px] text-[#2563EB] hover:underline">
                → Manage users & roles
              </Link>
              <Link href="/projects" className="flex items-center gap-2 text-[11px] text-[#2563EB] hover:underline">
                → View all projects
              </Link>
            </div>
          </div>

          {/* Recent audit log */}
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-5">
            <h2 className="text-[12px] font-semibold text-[#111827] mb-4">Recent activity</h2>
            <div className="space-y-2">
              {auditLog.length === 0 && (
                <p className="text-[10px] text-[#9CA3AF]">No activity yet.</p>
              )}
              {auditLog.map((log) => (
                <div key={log.id as string} className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-[#374151]">
                      <span className="font-semibold">{(log.name || log.email) as string}</span>{" "}
                      {log.action as string}
                    </p>
                    {log.details && <p className="text-[9px] text-[#9CA3AF]">{log.details as string}</p>}
                  </div>
                  <p className="text-[9px] text-[#9CA3AF] whitespace-nowrap ml-2">
                    {(log.created_at as string).slice(0, 16).replace("T", " ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
