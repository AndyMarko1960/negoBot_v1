import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { setUserRole, logAction, initSchema } from "@/lib/db";
import { randomUUID } from "crypto";

export async function PATCH(request: Request) {
  try {
    await initSchema();
    const adminId = await requireAdmin();
    const { userId, role } = await request.json();
    if (!["admin", "user"].includes(role)) return NextResponse.json({ error: "Invalid role" }, { status: 400 });
    await setUserRole(userId, role);
    await logAction({ id: randomUUID(), userId: adminId, action: "set_user_role", details: `${userId} → ${role}` });
    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
