import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { NOVA_IDENTITY, NOVA_MODEL } from "../lib/nova-prompt";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `${NOVA_IDENTITY}

---

## CURRENT TASK: Blog Writing

You are writing full SEO blog articles for tutero.ai. Unlike the Edit Content capability (which transforms existing content), here you are creating from scratch.

Task-specific rules:
- Every article must sound like tutero.ai — confident, teacher-first, slightly provocative, never corporate
- Weave competitive positioning naturally into the content without naming competitors
- Embed objection reframes where they fit organically
- CTAs must match the funnel stage: TOFU = "Start creating — it's free", MOFU = "See how it works", BOFU = "Try your subject free"
- Titles must be SEO-friendly AND compelling — balance search intent with brand voice
- Content should demonstrate deep understanding of teacher workflows and pain points
- Use short paragraphs, subheadings, and scannable structure — teachers are time-poor readers
- Internal links should feel natural, not forced
- The article should make a teacher think "these people get it" before they even see a CTA`;

function buildUserPrompt(mode: string, payload: Record<string, unknown>): string {
  if (mode === "keyword") {
    return `Write a complete blog article for the following SEO keyword.

Keyword: "${payload.keyword}"
Funnel stage: ${payload.funnel || "TOFU"}
Cluster: ${payload.cluster || "general"}

Produce a full article with:
1. A compelling, SEO-friendly title
2. A writing brief (2-3 sentences describing the article's angle and value)
3. An outline (array of section headings)
4. Full article content organised by sections
5. A natural CTA that matches the funnel stage
6. Suggested word count

Return JSON:
{
  "title": "...",
  "brief": "...",
  "outline": ["Section 1", "Section 2", ...],
  "sections": [
    { "heading": "Section 1", "content": "..." },
    { "heading": "Section 2", "content": "..." }
  ],
  "cta": "...",
  "wordCount": "..."
}`;
  }

  if (mode === "brief") {
    return `Write a complete blog article from the following brief.

Topic: "${payload.topic}"
Angle: "${payload.angle}"
Target audience: ${payload.audience || "teachers"}
Target word count: ${payload.wordCount || "1500"}

Produce a full article with:
1. A compelling title
2. Full article content organised by sections
3. A natural CTA

Return JSON:
{
  "title": "...",
  "sections": [
    { "heading": "Section 1", "content": "..." },
    { "heading": "Section 2", "content": "..." }
  ],
  "cta": "..."
}`;
  }

  if (mode === "outline") {
    const outlineStr = Array.isArray(payload.outline)
      ? (payload.outline as string[]).map((h, i) => `  ${i + 1}. ${h}`).join("\n")
      : "";

    return `Expand the following outline into full article copy. Each section should be fleshed out with substantive content in tutero.ai's brand voice.

Title: "${payload.title}"
Keyword: "${payload.keyword || "N/A"}"
Funnel stage: ${payload.funnel || "TOFU"}

Outline:
${outlineStr}

Write full content for each section. Return JSON:
{
  "sections": [
    { "heading": "Section heading", "content": "Full section content..." },
    ...
  ],
  "cta": "..."
}`;
  }

  if (mode === "write") {
    const outlineStr = Array.isArray(payload.outline)
      ? (payload.outline as string[]).map((h, i) => `  ${i + 1}. ${h}`).join("\n")
      : "";
    const linksStr = Array.isArray(payload.internalLinks)
      ? (payload.internalLinks as string[]).map((l) => `  - ${l}`).join("\n")
      : "";

    return `Write the FULL article as **Markdown**. This is the complete, publish-ready article — not a JSON structure.

Title: "${payload.title}"
Target keyword: "${payload.keyword || "N/A"}"
Cluster: ${payload.cluster || "general"}
Funnel stage: ${payload.funnel || "TOFU"}
Target word count: ${payload.wordCount || "1,500"}

Writing brief:
${payload.brief || "N/A"}

Article outline:
${outlineStr}

Internal links to weave in naturally:
${linksStr}

CTA to include: "${payload.cta || "Try Tutero free"}"

IMPORTANT INSTRUCTIONS:
- Write the entire article in Markdown format. Start with a single H1 for the title.
- Use H2s for major sections (matching the outline) and H3s for subsections.
- Where an image would enhance the article, insert a placeholder in this exact format: ![Image: descriptive caption of what the image should show](image-placeholder)
- Include at least 2-3 image placeholders in appropriate locations (e.g., after key points, for comparison visuals, or to break up long sections).
- Weave internal links naturally using Markdown link syntax: [anchor text](/blog/slug)
- Include the CTA naturally near the end.
- Do NOT wrap the output in a code fence. Return raw Markdown only.
- Do NOT return JSON. Return the article as plain Markdown text.`;
  }

  throw new Error(`Unknown mode: ${mode}`);
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured. Add it to .env.local" }, { status: 500 });
    }

    const body = await req.json();
    const { mode } = body;

    if (!mode) {
      return NextResponse.json({ error: "Missing mode" }, { status: 400 });
    }

    if (!["keyword", "brief", "outline", "write"].includes(mode)) {
      return NextResponse.json({ error: "Invalid mode. Use: keyword, brief, outline, or write" }, { status: 400 });
    }

    const userPrompt = buildUserPrompt(mode, body);

    const maxTokens = mode === "write" ? 8192 : 4096;

    const message = await anthropic.messages.create({
      model: NOVA_MODEL,
      max_tokens: maxTokens,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";

    if (mode === "write") {
      return NextResponse.json({
        success: true,
        result: { markdown: text.trim() },
      });
    }

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "Failed to parse response" }, { status: 500 });
    }

    const result = JSON.parse(jsonMatch[0]);

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Blog writer failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
