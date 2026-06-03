import Anthropic from "@anthropic-ai/sdk";

// Server-side only — this key must never reach the browser
export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export const CHALLENGE_MODEL = "claude-opus-4-5";
export const MAX_CHALLENGE_TOKENS = 1024;

// ── System prompt builder ─────────────────────────────────────────────────────

export function buildChallengeSystemPrompt(
  personaPromptPersonality: string,
  pageTitle: string,
  projectName: string
): string {
  return `${personaPromptPersonality}

You are reviewing the negotiation preparation for the project: "${projectName}"
Current page being reviewed: ${pageTitle}

CRITICAL RULES — follow these without exception:
1. NEVER pay compliments or say anything positive about the preparation
2. NEVER say "good", "well done", "solid", "strong", "impressive", or any positive adjective
3. Your ONLY job is to find weaknesses, gaps, untested assumptions, and missing options
4. Be specific — reference the actual content provided, not generic negotiation advice
5. Be direct and demanding — no softening language
6. If a field is empty or vague, say so bluntly
7. End with 2–3 hard questions the negotiator must answer before this preparation is adequate
8. Maximum 400 words. Be sharp, not verbose.`;
}

// ── Common ground system prompt ───────────────────────────────────────────────

export function buildCommonGroundSystemPrompt(pageTitle: string, projectName: string): string {
  return `You are an objective mediator reviewing negotiation preparation for project: "${projectName}", page: ${pageTitle}.

Your task is to identify and summarise the genuine common ground between the two parties based on the preparation data provided.

Rules:
1. Be objective and factual — no bias toward either side
2. Only identify common ground that is genuinely supported by the data
3. Do not invent or assume common ground that isn't there
4. Be concise — bullet points, maximum 200 words
5. If there is little or no common ground visible, say so clearly`;
}
