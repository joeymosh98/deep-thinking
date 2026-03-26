import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { IRIS_IDENTITY, IRIS_MODEL } from "../lib/iris-prompt";
import { generateWithNanaBanana } from "../lib/nano-banana";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

/* ─── Style contexts ─── */

const STYLE_CONTEXTS: Record<string, string> = {
  photorealistic: `Style: Photorealistic
Use your default 5-part framework (camera anchor → subject/action → setting → lighting → technical modifiers).
The image must look like a real photograph taken by a real person.`,

  "3d": `Style: 3D / Pixar-style
Write a prompt for a stylised 3D-rendered character or scene.
Lead with the 3D style anchor (e.g., "3D rendered Pixar-style"), then describe character features, clothing, expression, background, and lighting.
The image should look like a frame from an animated film — warm, expressive, clearly not photorealistic.`,

  illustrated: `Style: Illustrated / Flat
Write a prompt for a flat or vector-style illustration.
Specify the illustration style (flat vector, minimal line art, geometric, etc.), use a clean limited colour palette, and keep the composition simple and graphic.`,

  abstract: `Style: Abstract / Atmospheric
Write a prompt for an abstract or atmospheric visual — gradients, textures, light patterns, colour fields.
Focus on feeling and mood rather than specific subjects. Good for backgrounds and decorative imagery.`,
};

const PLACEMENT_CONTEXTS: Record<string, string> = {
  ad: `Placement: Ad creative (4:5, 1080×1350)
Leave space for text overlay. Scroll-stopping. No text/logos in image.`,

  social: `Placement: Social media (9:16 vertical or 1:1 square)
Casual, snapshot energy. Can be grainier. No text/logos in image.`,

  blog: `Placement: Blog article (16:9 or 3:2 landscape)
Editorial feel, atmospheric. Complements article content. No text/logos in image.`,

  landing: `Placement: Landing page
Works alongside text and UI. Generous negative space. No text/logos in image.`,

  avatar: `Placement: Avatar / headshot (1:1 square)
Tight framing, shoulders up. Consistent style for sets. Square crop.`,

  general: `Placement: General purpose
Use your judgement on orientation and composition based on the brief.`,
};

/* ─── Build Iris's user prompt ─── */

function buildIrisPrompt(body: Record<string, unknown>): string {
  const style = (body.style as string) || "photorealistic";
  const placement = (body.placement as string) || "general";
  const domain = body.domain || "tutero.ai";
  const market = body.market || "AU";
  const audience =
    body.audience || (domain === "tutero.ai" ? "teachers" : "parents");

  return `Write a Nano Banana 2 image generation prompt for the following brief.

${STYLE_CONTEXTS[style] || STYLE_CONTEXTS.photorealistic}
${PLACEMENT_CONTEXTS[placement] || PLACEMENT_CONTEXTS.general}

Domain: ${domain}
Market: ${market}
Audience: ${audience}
Scene/subject: "${body.scene || body.description || "not specified — use your judgement"}"
Mood: "${body.mood || "authentic, natural"}"
${body.composition ? `Composition notes: "${body.composition}"` : ""}
${body.context ? `Additional context: "${body.context}"` : ""}

Return JSON:
{
  "prompt": "The complete Nano Banana 2 prompt",
  "description": "One-sentence description of the expected image",
  "orientation": "landscape|portrait|square",
  "aspectRatio": "e.g., 4:5, 16:9, 1:1",
  "checkNotes": "What to inspect in the generated output"
}`;
}

/* ─── Route handler ─── */

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY not configured" },
        { status: 500 }
      );
    }
    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json(
        { error: "OPENROUTER_API_KEY not configured" },
        { status: 500 }
      );
    }

    const body = await req.json();

    const style = body.style || "photorealistic";
    if (!["photorealistic", "3d", "illustrated", "abstract"].includes(style)) {
      return NextResponse.json(
        {
          error:
            "Invalid style. Use: photorealistic, 3d, illustrated, or abstract",
        },
        { status: 400 }
      );
    }

    const placement = body.placement || "general";
    if (
      !["ad", "social", "blog", "landing", "avatar", "general"].includes(
        placement
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid placement. Use: ad, social, blog, landing, avatar, or general",
        },
        { status: 400 }
      );
    }

    // If a raw prompt is provided, skip Iris and go straight to Nano Banana 2
    if (body.rawPrompt) {
      const { imageBase64, mimeType } = await generateWithNanaBanana(
        body.rawPrompt
      );
      return NextResponse.json({
        success: true,
        result: {
          prompt: body.rawPrompt,
          image: `data:${mimeType};base64,${imageBase64}`,
          description: "Generated from raw prompt",
        },
      });
    }

    // Step 1: Iris writes the optimised prompt
    const systemPrompt = `${IRIS_IDENTITY}

---

## CURRENT TASK: Generate Image (${style} style, ${placement} placement)`;

    const userPrompt = buildIrisPrompt(body);

    const message = await anthropic.messages.create({
      model: IRIS_MODEL,
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json(
        { error: "Iris failed to produce a valid prompt" },
        { status: 500 }
      );
    }

    const irisResult = JSON.parse(jsonMatch[0]);

    // Step 2: Generate the image with Nano Banana 2
    const { imageBase64, mimeType } = await generateWithNanaBanana(
      irisResult.prompt
    );

    return NextResponse.json({
      success: true,
      result: {
        prompt: irisResult.prompt,
        description: irisResult.description,
        orientation: irisResult.orientation,
        aspectRatio: irisResult.aspectRatio,
        checkNotes: irisResult.checkNotes,
        image: `data:${mimeType};base64,${imageBase64}`,
      },
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Image generation failed:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
