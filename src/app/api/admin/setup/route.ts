import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { upsertUser, setUserRole, logAction, initSchema } from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";
import { randomUUID } from "crypto";

export async function POST(request: Request) {
  try {
    await initSchema();
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });

    const { code } = await request.json();
    const adminCode = process.env.ADMIN_SECRET_CODE;

    if (!adminCode) return NextResponse.json({ error: "Admin code not configured" }, { status: 500 });
    if (code !== adminCode) return NextResponse.json({ error: "Invalid security code" }, { status: 403 });

    // Ensure user exists in DB
    const clerkUser = await currentUser();
    const email = clerkUser?.emailAddresses[0]?.emailAddress ?? "";
    const name = `${clerkUser?.firstName ?? ""} ${clerkUser?.lastName ?? ""}`.trim();
    await upsertUser({ id: userId, email, name });

    // Grant admin
    await setUserRole(userId, "admin");
    await logAction({ id: randomUUID(), userId, action: "admin_setup", details: "User granted admin role" });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
