import { notFound } from "next/navigation";
import { getProject, initSchema } from "@/lib/db";
import Sidebar from "@/components/Sidebar";

export const dynamic = "force-dynamic";

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  await initSchema();
  const { id } = await params;
  const project = await getProject(id);

  if (!project) notFound();

  return (
    <div className="flex min-h-screen">
      <Sidebar
        projectId={id}
        projectName={project.name as string}
        projectNumber={project.number as string}
      />
      <main className="flex-1 overflow-y-auto bg-white">
        {children}
      </main>
    </div>
  );
}
