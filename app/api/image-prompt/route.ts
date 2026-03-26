import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { IRIS_IDENTITY, IRIS_MODEL } from "../lib/iris-prompt";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const PLACEMENT_CONTEXTS: Record<string, string> = {
  ad: `You are writing a prompt for an ad image.

Placement rules:
- Aspect ratio: 4:5 (1080×1350) for Facebook/Instagram
- MUST leave space for text overlay — specify negative space or simple backgrounds in part of the frame (usually top or bottom third)
- The image must be scroll-stopping — realism IS the scroll-stopper. Real moments cut through AI noise.
- The image should feel like a candid moment captured during a real school day or study session
- No text, logos, or UI elements in the image`,

  social: `You are writing a prompt for a social media image.

Placement rules:
- Aspect ratio: 9:16 vertical for TikTok/Reels thumbnails, or 1:1 for Instagram feed
- More casual, behind-the-scenes energy
- Can be grainier, more snapshot-feeling — like someone pulled out their phone and took a quick pic
- Should feel authentic enough to blend into a social feed without looking like "content"
- No text, logos, or UI elements in the image`,

  blog: `You are writing a prompt for a blog article image.

Placement rules:
- Aspect ratio: 16:9 or 3:2 landscape
- Wider, more editorial feel
- Can be more atmospheric — a classroom scene, a study setup, detail shots of hands on a keyboard
- Should complement the article topic without being overly literal
- No text, logos, or UI elements in the image`,

  landing: `You are writing a prompt for a landing page image.

Placement rules:
- Aspect ratio depends on section — hero images are typically wider (16:9 or 21:9), section images vary
- Must work alongside text and UI elements — specify generous negative space on one side or soft background areas
- Should feel like a real moment captured, not a marketing setup
- Clean enough to work with text overlaid or adjacent, but not sterile
- No text, logos, or UI elements in the image`,
};

function buildUserPrompt(mode: string, payload: Record<string, unknown>): string {
  const domain = payload.domain || "tutero.ai";
  const market = payload.market || "AU";
  const audience = payload.audience || (domain === "tutero.ai" ? "teachers" : "parents");

  return `Write an image prompt for the following brief.

Domain: ${domain}
Market: ${market}
Audience: ${audience}
Placement: ${mode}
Scene/subject: "${payload.scene || payload.description || "not specified — use your judgement based on the domain and audience"}"
Mood: "${payload.mood || "authentic, natural"}"
${payload.composition ? `Composition notes: "${payload.composition}"` : ""}
${payload.context ? `Additional context: "${payload.context}"` : ""}

Produce a complete, ready-to-paste Nano Banana 2 prompt following your 5-part framework (camera anchor → subject/action → setting → lighting → technical modifiers). The prompt must produce an image that looks like a real photograph, not AI-generated content.

Return JSON:
{
  "prompt": "The complete, ready-to-paste Nano Banana 2 prompt",
  "description": "One-sentence description of what the image should look like",
  "orientation": "landscape|portrait|square",
  "aspectRatio": "e.g., 4:5, 16:9, 9:16, 1:1",
  "checkNotes": "What to inspect in the output before using (e.g., hands, faces, text artifacts)"
}`;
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

    if (!["ad", "social", "blog", "landing"].includes(mode)) {
      return NextResponse.json({ error: "Invalid mode. Use: ad, social, blog, or landing" }, { status: 400 });
    }

    const placementContext = PLACEMENT_CONTEXTS[mode];
    const systemPrompt = `${IRIS_IDENTITY}

---

## CURRENT TASK: Image Prompt for ${mode.charAt(0).toUpperCase() + mode.slice(1)} Placement

${placementContext}`;

    const userPrompt = buildUserPrompt(mode, body);

    const message = await anthropic.messages.create({
      model: IRIS_MODEL,
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "Failed to parse agent response" }, { status: 500 });
    }

    const result = JSON.parse(jsonMatch[0]);

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Image prompt agent failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
