import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { getOrCreateUser } from "@/lib/auth";
import { getProjectsForUser, isAdmin, initSchema } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  await initSchema();
  const user = await getOrCreateUser();
  const userId = user?.id as string;
  const admin = userId ? await isAdmin(userId) : false;
  const projects = userId ? await getProjectsForUser(userId) : [];

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Top bar */}
      <header className="bg-white border-b border-[#E5E7EB] px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-[14px] font-semibold text-[#111827]">
            ENS Negotiation &amp; Influencing Companion
          </h1>
          <p className="text-[10px] text-[#6B7280]">Your negotiation projects</p>
        </div>
        <div className="flex items-center gap-4">
          {admin && (
            <Link href="/admin" className="text-[10px] text-[#6B7280] hover:text-[#111827] border border-[#E5E7EB] rounded px-3 py-1.5">
              ⚙ Admin
            </Link>
          )}
          <Link
            href="/projects/new"
            className="bg-[#2563EB] text-white text-[11px] font-semibold px-4 py-2 rounded hover:bg-[#1D4ED8] transition-colors"
          >
            + New project
          </Link>
          <UserButton afterSignOutUrl="/sign-in" />
        </div>
      </header>

      <main className="px-8 py-8 max-w-4xl">
        {projects.length === 0 ? (
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-12 text-center">
            <p className="text-[12px] text-[#6B7280]">No projects yet.</p>
            <p className="text-[11px] text-[#9CA3AF] mt-1">
              Create your first negotiation project to get started.
            </p>
            <Link
              href="/projects/new"
              className="inline-block mt-4 bg-[#2563EB] text-white text-[11px] font-semibold px-4 py-2 rounded hover:bg-[#1D4ED8] transition-colors"
            >
              + New project
            </Link>
          </div>
        ) : (
          <div className="grid gap-3">
            {projects.map((p) => (
              <Link
                key={p.id as string}
                href={`/projects/${p.id}/negotiation-id`}
                className="bg-white border border-[#E5E7EB] rounded-lg px-6 py-4 flex items-center justify-between hover:border-[#2563EB] hover:shadow-sm transition-all group"
              >
                <div>
                  <span className="text-[10px] text-[#6B7280]">#{p.number}</span>
                  <h2 className="text-[13px] font-semibold text-[#111827] group-hover:text-[#2563EB] transition-colors">
                    {p.name as string}
                  </h2>
                  <p className="text-[10px] text-[#9CA3AF] mt-0.5">
                    Depth {p.depth} · Created {(p.created_at as string).slice(0, 10)}
                  </p>
                </div>
                <span className="text-[#9CA3AF] group-hover:text-[#2563EB] transition-colors">→</span>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
