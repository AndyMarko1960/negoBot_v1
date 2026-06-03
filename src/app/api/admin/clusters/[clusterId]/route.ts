import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { deleteCluster, logAction, initSchema } from "@/lib/db";
import { randomUUID } from "crypto";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ clusterId: string }> }
) {
  try {
    await initSchema();
    const userId = await requireAdmin();
    const { clusterId } = await params;
    await deleteCluster(clusterId);
    await logAction({ id: randomUUID(), userId, action: "delete_cluster", clusterId, details: clusterId });
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
