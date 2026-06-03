import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getAllUsers, initSchema } from "@/lib/db";

export async function GET() {
  try {
    await initSchema();
    await requireAdmin();
    const users = await getAllUsers();
    return NextResponse.json(users);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 403 });
  }
}
