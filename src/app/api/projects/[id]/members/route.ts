import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getProjectMembers, addProjectMember, removeProjectMember, db, logAction, initSchema } from "@/lib/db";
import { randomUUID } from "crypto";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initSchema();
    const { id: projectId } = await params;
    const members = await getProjectMembers(projectId);
    return NextResponse.json(members);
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
    const { email } = await request.json();

    // Look up user by email
    const r = await db.execute({ sql: `SELECT id FROM users WHERE email = ?`, args: [email] });
    if (r.rows.length === 0) return NextResponse.json({ error: "No account found for that email. They must sign in first." }, { status: 404 });

    const memberId = r.rows[0].id as string;
    await addProjectMember({ id: randomUUID(), projectId, userId: memberId, addedBy: userId });
    await logAction({ id: randomUUID(), userId, action: "add_project_member", projectId, details: email });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initSchema();
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });

    const { id: projectId } = await params;
    const { userId: memberUserId } = await request.json();
    await removeProjectMember(projectId, memberUserId);
    await logAction({ id: randomUUID(), userId, action: "remove_project_member", projectId, details: memberUserId });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
