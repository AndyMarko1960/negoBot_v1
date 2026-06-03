import { NextResponse } from "next/server";
import { updateChallengeResponse, getChallengesForPage, initSchema } from "@/lib/db";

// PATCH — save user agree/disagree + comment on a challenge
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initSchema();
    const { challengeId, agree, comment } = await request.json();
    await updateChallengeResponse(challengeId, agree ?? "", comment ?? "");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to save response" }, { status: 500 });
  }
}

// GET — load challenge history for a page
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initSchema();
    const { id: projectId } = await params;
    const { searchParams } = new URL(request.url);
    const pageKey = searchParams.get("page");
    if (!pageKey) return NextResponse.json({ error: "page required" }, { status: 400 });
    const challenges = await getChallengesForPage(projectId, pageKey);
    return NextResponse.json(challenges);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to load history" }, { status: 500 });
  }
}
