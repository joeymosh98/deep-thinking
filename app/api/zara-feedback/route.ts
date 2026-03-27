import { callEmployeeJson } from "../lib/call-employee";
import { requireApiKey } from "../lib/call-employee";
import { NextRequest, NextResponse } from "next/server";

type CarouselPage = {
  pageNumber: number;
  copy: string;
  visualDirection: string;
  cta: string;
};

type ZaraFeedbackResult = {
  title: string;
  copy: string;
  visualDirection: string;
  cta: string;
  caption: string;
  pages?: CarouselPage[];
};

const TASK = `Social Content Feedback Revision

You are receiving feedback on a social static or carousel that you previously created. The user is giving you direction to improve the content. Apply their feedback to revise the content.

Rules for revision:
- Apply the feedback to ALL relevant fields: copy, visual direction, CTA, and caption
- For carousels: revise any pages affected by the feedback. Return ALL pages (same count), even if some are unchanged
- The visual direction field describes the image/design — update it if the feedback relates to visuals, design, or imagery
- The caption is the social media post caption — update it if the tone, messaging, or angle changes
- Keep your platform psychology and anti-ad instincts active — even when revising, the content must feel feed-native
- Do NOT change the number of carousel pages
- Do NOT change structural metadata (id, platforms, format, dimensions, status, owner, tags, bg)`;

function buildUserPrompt(
  item: Record<string, unknown>,
  feedback: string,
): string {
  const isCarousel =
    item.format === "Carousel" &&
    Array.isArray(item.pages) &&
    item.pages.length > 0;

  let prompt = `Here is the current social ${isCarousel ? "carousel" : "static"}:

Title: ${item.title}
Platform: ${(item.platforms as string[])?.join(", ") || "Instagram"}
Format: ${item.format}
Background: ${item.bg}
Tags: ${(item.tags as string[])?.join(", ") || "none"}

Copy: ${item.copy}
Visual direction: ${item.visualDirection}
CTA: ${item.cta || "(none)"}
Caption: ${item.caption || "(none)"}`;

  if (isCarousel) {
    const pages = item.pages as CarouselPage[];
    prompt += `\n\nThis is a ${pages.length}-page carousel. Here are the pages:\n`;
    for (const page of pages) {
      prompt += `\nPage ${page.pageNumber}:
  Copy: ${page.copy}
  Visual direction: ${page.visualDirection}
  CTA: ${page.cta || "(none)"}`;
    }
  }

  prompt += `\n\n---\n\nUser feedback: "${feedback}"

Apply this feedback and return ONLY valid JSON (no explanatory text, no code fences).`;

  if (isCarousel) {
    const pages = item.pages as CarouselPage[];
    prompt += ` Schema:
{
  "title": "revised title",
  "copy": "revised overview copy",
  "visualDirection": "revised overview visual direction",
  "cta": "revised CTA (or empty string)",
  "caption": "revised caption",
  "pages": [
    ${pages.map((_, i) => `{ "pageNumber": ${i + 1}, "copy": "...", "visualDirection": "...", "cta": "..." }`).join(",\n    ")}
  ]
}`;
  } else {
    prompt += ` Schema:
{
  "title": "revised title",
  "copy": "revised copy",
  "visualDirection": "revised visual direction",
  "cta": "revised CTA (or empty string)",
  "caption": "revised caption"
}`;
  }

  return prompt;
}

export async function POST(req: NextRequest) {
  try {
    requireApiKey();
    const body = await req.json();
    const { static: item, feedback } = body as {
      static: Record<string, unknown>;
      feedback: string;
    };

    if (!item || !feedback?.trim()) {
      return NextResponse.json(
        { error: "Missing static data or feedback" },
        { status: 400 },
      );
    }

    const userPrompt = buildUserPrompt(item, feedback);

    const { data } = await callEmployeeJson<ZaraFeedbackResult>({
      employee: "zara",
      task: TASK,
      userPrompt,
      maxTokens: 4096,
      context: "zara-feedback",
    });

    return NextResponse.json({ success: true, result: data });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Zara feedback failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
