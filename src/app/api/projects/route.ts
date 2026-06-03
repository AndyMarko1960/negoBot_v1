import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { createProject, addProjectMember, logAction, initSchema } from "@/lib/db";
import { randomUUID } from "crypto";

export async function POST(request: Request) {
  try {
    await initSchema();
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });

    const { number, name, clusterId } = await request.json();
    if (!number?.trim() || !name?.trim()) {
      return NextResponse.json({ error: "number and name are required" }, { status: 400 });
    }

    const id = randomUUID();
    await createProject({ id, number: number.trim(), name: name.trim(), clusterId, createdBy: userId });

    // Creator automatically gets access
    await addProjectMember({ id: randomUUID(), projectId: id, userId, addedBy: userId });

    await logAction({ id: randomUUID(), userId, action: "create_project", projectId: id, details: name.trim() });

    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
