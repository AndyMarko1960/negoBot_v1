import { NextResponse } from "next/server";
import { createProject, initSchema } from "@/lib/db";
import { randomUUID } from "crypto";

export async function POST(request: Request) {
  try {
    await initSchema();
    const { number, name } = await request.json();

    if (!number?.trim() || !name?.trim()) {
      return NextResponse.json({ error: "number and name are required" }, { status: 400 });
    }

    const id = randomUUID();
    await createProject({ id, number: number.trim(), name: name.trim() });

    return NextResponse.json({ id }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
