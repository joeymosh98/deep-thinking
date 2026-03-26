import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { NOVA_IDENTITY, NOVA_MODEL } from "../lib/nova-prompt";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `${NOVA_IDENTITY}

---

## CURRENT TASK: Organic Social Video Concepts

You are working on short-form video concepts for TikTok, Instagram Reels, and YouTube Shorts.

Each video has: title, hook (first 2 seconds — must stop the scroll), desc (full production brief), goal, duration, platform, format, pillar, week.

Task-specific rules:
- The pillar, week, format, platform, and duration MUST stay the same as the original
- Hooks must pass the "would this stop MY thumb?" test
- Production briefs must be detailed enough that a producer can film without asking a single follow-up question
- Goals should tie back to a specific business outcome (sign-ups, follows, shares, brand awareness)`;

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured. Add it to .env.local" }, { status: 500 });
    }

    const { video, mode, feedback } = await req.json();

    if (!video || !mode) {
      return NextResponse.json({ error: "Missing video or mode" }, { status: 400 });
    }

    let userPrompt = "";

    if (mode === "refresh") {
      userPrompt = `Generate a completely NEW concept for video #${video.n}. It must stay in the "${video.pillar}" pillar, use "${video.format}" format, be "${video.duration}" long, target "${video.platform}", and remain in "${video.week}".

The current concept is: "${video.title}" — come up with something totally different but equally strong.

Return JSON:
{"title": "...", "hook": "...", "desc": "...", "goal": "..."}`;
    } else if (mode === "improve") {
      userPrompt = `Improve this video concept. Make the hook sharper, the brief more specific, and the goal clearer. Keep everything that's working but elevate it.

Current concept:
- Title: ${video.title}
- Hook: ${video.hook}
- Brief: ${video.desc}
- Goal: ${video.goal}
- Pillar: ${video.pillar}
- Format: ${video.format}
- Duration: ${video.duration}
- Platform: ${video.platform}
- Week: ${video.week}

Return JSON:
{"title": "...", "hook": "...", "desc": "...", "goal": "..."}`;
    } else if (mode === "feedback") {
      userPrompt = `Revise this video concept based on the following feedback:

"${feedback}"

Current concept:
- Title: ${video.title}
- Hook: ${video.hook}
- Brief: ${video.desc}
- Goal: ${video.goal}
- Pillar: ${video.pillar}
- Format: ${video.format}
- Duration: ${video.duration}
- Platform: ${video.platform}
- Week: ${video.week}

Apply the feedback while keeping the pillar, format, duration, platform, and week the same.

Return JSON:
{"title": "...", "hook": "...", "desc": "...", "goal": "..."}`;
    } else {
      return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
    }

    const message = await anthropic.messages.create({
      model: NOVA_MODEL,
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";

    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: "Failed to parse agent response" }, { status: 500 });
    }

    const result = JSON.parse(jsonMatch[0]);

    return NextResponse.json({
      success: true,
      video: {
        ...video,
        title: result.title,
        hook: result.hook,
        desc: result.desc,
        goal: result.goal,
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Concept agent failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
