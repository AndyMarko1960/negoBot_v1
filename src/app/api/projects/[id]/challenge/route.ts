import { NextResponse } from "next/server";
import { anthropic, buildChallengeSystemPrompt, buildCommonGroundSystemPrompt, CHALLENGE_MODEL, MAX_CHALLENGE_TOKENS } from "@/lib/anthropic";
import { getPersonaById, BUILT_IN_PERSONAS } from "@/lib/personas";
import { getProject, getCustomCompanions, saveChallengeRecord, initSchema } from "@/lib/db";
import { randomUUID } from "crypto";

export const runtime = "nodejs";

function formatPageData(pageData: Record<string, string>): string {
  const lines: string[] = [];
  for (const [key, value] of Object.entries(pageData)) {
    if (!value || value.trim() === "") continue;
    const label = key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    // Truncate very long values
    const val = value.length > 500 ? value.slice(0, 500) + "…" : value;
    lines.push(`${label}: ${val}`);
  }
  return lines.length > 0 ? lines.join("\n") : "(No data entered yet on this page)";
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initSchema();
    const { id: projectId } = await params;
    const { companionId, pageKey, pageTitle, pageData, mode } = await request.json();

    // Load project name
    const project = await getProject(projectId);
    const projectName = (project?.name as string) ?? "this project";

    // Resolve persona — built-in or custom
    let systemPrompt: string;
    const builtIn = getPersonaById(companionId);

    if (builtIn) {
      systemPrompt = mode === "common_ground"
        ? buildCommonGroundSystemPrompt(pageTitle, projectName)
        : buildChallengeSystemPrompt(builtIn.promptPersonality, pageTitle, projectName);
    } else {
      // Look up custom companion
      const customs = await getCustomCompanions(projectId);
      const custom = customs.find((c) => c.id === companionId);
      if (!custom) return NextResponse.json({ error: "Companion not found" }, { status: 404 });
      systemPrompt = buildChallengeSystemPrompt(
        custom.prompt_personality as string,
        pageTitle,
        projectName
      );
    }

    const userMessage = `Here is the negotiation preparation for the "${pageTitle}" page:\n\n${formatPageData(pageData)}`;

    // Stream the response
    const stream = await anthropic.messages.stream({
      model: CHALLENGE_MODEL,
      max_tokens: MAX_CHALLENGE_TOKENS,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    });

    // Collect full text for saving to DB
    let fullText = "";
    const challengeId = randomUUID();

    const readable = new ReadableStream({
      async start(controller) {
        // Send challenge ID first so client can reference it
        controller.enqueue(
          new TextEncoder().encode(`data: ${JSON.stringify({ type: "id", id: challengeId })}\n\n`)
        );

        for await (const chunk of stream) {
          if (
            chunk.type === "content_block_delta" &&
            chunk.delta.type === "text_delta"
          ) {
            const text = chunk.delta.text;
            fullText += text;
            controller.enqueue(
              new TextEncoder().encode(
                `data: ${JSON.stringify({ type: "text", text })}\n\n`
              )
            );
          }
        }

        // Save to DB after completion
        await saveChallengeRecord({
          id: challengeId,
          projectId,
          pageKey,
          companionId,
          challengeText: fullText,
        });

        controller.enqueue(
          new TextEncoder().encode(`data: ${JSON.stringify({ type: "done" })}\n\n`)
        );
        controller.close();
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Challenge failed" }, { status: 500 });
  }
}
