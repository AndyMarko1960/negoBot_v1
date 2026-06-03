import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getAllProjectData, createProjectVersion, getProjectVersions, logAction, initSchema } from "@/lib/db";
import { randomUUID } from "crypto";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initSchema();
    const { id } = await params;
    const versions = await getProjectVersions(id);
    return NextResponse.json(versions);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initSchema();
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });

    const { id: projectId } = await params;
    const { label } = await request.json();

    // Snapshot all project data
    const allData = await getAllProjectData(projectId);
    const snapshot = JSON.stringify(allData);

    const versionId = randomUUID();
    const versionNumber = await createProjectVersion({
      id: versionId, projectId, label: label ?? "", snapshot, createdBy: userId,
    });

    await logAction({
      id: randomUUID(), userId, action: "create_version",
      projectId, details: `Version ${versionNumber}: ${label ?? ""}`,
    });

    return NextResponse.json({ id: versionId, versionNumber }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
