import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getClusterMembers, addClusterMember, removeClusterMember, initSchema } from "@/lib/db";
import { randomUUID } from "crypto";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ clusterId: string }> }
) {
  try {
    await initSchema();
    await requireAdmin();
    const { clusterId } = await params;
    const members = await getClusterMembers(clusterId);
    return NextResponse.json(members);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 403 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ clusterId: string }> }
) {
  try {
    await initSchema();
    const userId = await requireAdmin();
    const { clusterId } = await params;
    const { userId: memberId } = await request.json();
    await addClusterMember({ id: randomUUID(), clusterId, userId: memberId, addedBy: userId });
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ clusterId: string }> }
) {
  try {
    await initSchema();
    await requireAdmin();
    const { clusterId } = await params;
    const { userId } = await request.json();
    await removeClusterMember(clusterId, userId);
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
