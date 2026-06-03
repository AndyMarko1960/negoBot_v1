import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getClusters, createCluster, logAction, initSchema } from "@/lib/db";
import { randomUUID } from "crypto";

export async function GET() {
  try {
    await initSchema();
    await requireAdmin();
    const clusters = await getClusters();
    return NextResponse.json(clusters);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 403 });
  }
}

export async function POST(request: Request) {
  try {
    await initSchema();
    const userId = await requireAdmin();
    const { name, description } = await request.json();
    if (!name?.trim()) return NextResponse.json({ error: "name required" }, { status: 400 });
    const id = randomUUID();
    await createCluster({ id, name: name.trim(), description: description ?? "", createdBy: userId });
    await logAction({ id: randomUUID(), userId, action: "create_cluster", details: name.trim() });
    return NextResponse.json({ id }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
