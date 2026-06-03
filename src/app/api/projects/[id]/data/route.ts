import { NextResponse } from "next/server";
import { db, getPageData, upsertField, initSchema } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initSchema();
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const pageKey = searchParams.get("page");
    if (!pageKey) return NextResponse.json({ error: "page param required" }, { status: 400 });
    const data = await getPageData(id, pageKey);
    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initSchema();
    const { id } = await params;
    const { pageKey, fields } = await request.json();
    if (!pageKey || !fields) return NextResponse.json({ error: "pageKey and fields required" }, { status: 400 });

    // Upsert all fields in parallel
    await Promise.all(
      Object.entries(fields as Record<string, string>).map(([fieldKey, value]) =>
        upsertField(id, pageKey, fieldKey, value ?? "")
      )
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
