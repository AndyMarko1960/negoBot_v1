import { NextResponse } from "next/server";
import { getCustomCompanions, saveCustomCompanion, deleteCustomCompanion, initSchema } from "@/lib/db";
import { randomUUID } from "crypto";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await initSchema();
  const { id } = await params;
  const companions = await getCustomCompanions(id);
  return NextResponse.json(companions);
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await initSchema();
  const { id: projectId } = await params;
  const { name, title, description, quote, promptPersonality } = await request.json();

  if (!name || !promptPersonality) {
    return NextResponse.json({ error: "name and promptPersonality required" }, { status: 400 });
  }

  const companionId = randomUUID();
  await saveCustomCompanion({
    id: companionId, projectId, name, title: title ?? "",
    description: description ?? "", quote: quote ?? "",
    promptPersonality,
  });

  return NextResponse.json({ id: companionId }, { status: 201 });
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await initSchema();
  const { companionId } = await request.json();
  await deleteCustomCompanion(companionId);
  return NextResponse.json({ ok: true });
}
