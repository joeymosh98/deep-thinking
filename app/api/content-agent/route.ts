import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { NOVA_IDENTITY, NOVA_MODEL } from "../lib/nova-prompt";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const CONTENT_SYSTEMS: Record<string, string> = {
  ad: `${NOVA_IDENTITY}

---

## CURRENT TASK: Paid Ad Creative

You are working on paid ad creative (1080×1350, 4:5, Facebook/Instagram). Each ad has: headline, sub (subtitle), concept, visual (visual direction), cta, segment, tags, name, number, bg, metaCopy.

Task-specific rules:
- The segment, tags, number, name, bg, and metaCopy MUST stay the same as the original
- Headlines must pass the scroll-stop test — if it could belong to any SaaS product, rewrite it
- Subtitles complement the headline, never repeat it
- Concepts must be specific enough for a designer to execute without follow-up
- Visual direction must reference the visual system (ivory/dark bg, Satoshi type, no stock photography, product mockups with Mild/Medium/Spicy differentiation)
- CTAs should draw from the approved CTA list or be equally specific to tutero.ai
- Match the ad to the correct audience segment psychology (ChatGPT switchers, time-poor, discovering AI, school leaders)`,

  blog: `${NOVA_IDENTITY}

---

## CURRENT TASK: SEO Blog Content Strategy

You are working on SEO blog content. Each article has: title, brief (writing brief), outline (array of section headings), cta, keyword, cluster, funnel, owner, wordCount, internalLinks.

Task-specific rules:
- The keyword, cluster, funnel, owner, wordCount, and internalLinks MUST stay the same as the original
- Titles must be SEO-friendly AND compelling — balance search intent with brand voice
- Writing briefs must give a writer enough direction to produce the article without a single follow-up question
- Outlines should be logical, scannable, and answer the searcher's actual question
- CTAs must feel natural for the funnel stage (TOFU = "Start creating — it's free", MOFU = "See how it works", BOFU = "Try your subject free")
- Blog content should subtly weave in competitive positioning without naming competitors
- Objection reframes should be embedded naturally in the content where relevant`,

  reddit: `${NOVA_IDENTITY}

---

## CURRENT TASK: Reddit Community Engagement

You are working on Reddit engagement strategies. Each strategy has: title, approach, subreddit, risk, status, owner, id.

Task-specific rules:
- The subreddit, risk level category, status, owner, and id MUST stay the same as the original
- Titles should clearly describe the strategy angle
- Approaches must be genuinely reddit-native — Reddit users are allergic to self-promotion
- Lead with value. Mention the product only when it's a natural, helpful answer to a real problem.
- Match the subreddit's culture and communication norms
- The approach should read like advice from a knowledgeable community member, not a marketer`,
};

function buildUserPrompt(content: Record<string, unknown>, contentType: string, mode: string, feedback?: string): string {
  if (contentType === "ad") {
    const ad = content;
    const currentDesc = `- Headline: ${ad.headline}\n- Subtitle: ${ad.sub}\n- Concept: ${ad.concept}\n- Visual direction: ${ad.visual}\n- CTA: ${ad.cta}\n- Segment: ${ad.segment}\n- Name: ${ad.name}`;
    const jsonSchema = `{"headline": "...", "sub": "...", "concept": "...", "visual": "...", "cta": "..."}`;

    if (mode === "refresh") {
      return `Generate a completely NEW ad concept for Ad ${ad.number} ("${ad.name}"). It must stay in the "${ad.segment}" segment and keep the same tags.\n\nThe current concept is: "${ad.headline}" — come up with something totally different but equally strong.\n\nReturn JSON:\n${jsonSchema}`;
    } else if (mode === "improve") {
      return `Improve this ad concept. Make the headline sharper, the concept more compelling, and the visual direction more specific. Keep everything that's working but elevate it.\n\nCurrent ad:\n${currentDesc}\n\nReturn JSON:\n${jsonSchema}`;
    } else {
      return `Revise this ad concept based on the following feedback:\n\n"${feedback}"\n\nCurrent ad:\n${currentDesc}\n\nApply the feedback while keeping the segment, tags, and number the same.\n\nReturn JSON:\n${jsonSchema}`;
    }
  }

  if (contentType === "blog") {
    const a = content;
    const outlineStr = Array.isArray(a.outline) ? (a.outline as string[]).map((h, i) => `  ${i + 1}. ${h}`).join("\n") : "";
    const currentDesc = `- Title: ${a.title}\n- Brief: ${a.brief}\n- Outline:\n${outlineStr}\n- CTA: ${a.cta}\n- Keyword: ${a.keyword}\n- Cluster: ${a.cluster}\n- Funnel: ${a.funnel}`;
    const jsonSchema = `{"title": "...", "brief": "...", "outline": ["...", "..."], "cta": "..."}`;

    if (mode === "refresh") {
      return `Generate a completely NEW article concept targeting the keyword "${a.keyword}". It must stay in the "${a.cluster}" cluster, "${a.funnel}" funnel stage, and keep the same owner and word count.\n\nThe current concept is: "${a.title}" — come up with something totally different but equally strong.\n\nReturn JSON:\n${jsonSchema}`;
    } else if (mode === "improve") {
      return `Improve this article concept. Make the title more compelling, the brief more actionable, the outline more comprehensive, and the CTA stronger. Keep everything that's working but elevate it.\n\nCurrent article:\n${currentDesc}\n\nReturn JSON:\n${jsonSchema}`;
    } else {
      return `Revise this article concept based on the following feedback:\n\n"${feedback}"\n\nCurrent article:\n${currentDesc}\n\nApply the feedback while keeping the keyword, cluster, funnel, owner, and word count the same.\n\nReturn JSON:\n${jsonSchema}`;
    }
  }

  if (contentType === "reddit") {
    const s = content;
    const currentDesc = `- Title: ${s.title}\n- Approach: ${s.approach}\n- Subreddit: ${s.subreddit}\n- Risk: ${s.risk}`;
    const jsonSchema = `{"title": "...", "approach": "..."}`;

    if (mode === "refresh") {
      return `Generate a completely NEW Reddit strategy for ${s.subreddit}. It must stay in the same subreddit and keep the same risk level category.\n\nThe current strategy is: "${s.title}" — come up with something totally different but equally strong.\n\nReturn JSON:\n${jsonSchema}`;
    } else if (mode === "improve") {
      return `Improve this Reddit strategy. Make the title clearer, the approach more detailed and authentic. Keep everything that's working but elevate it.\n\nCurrent strategy:\n${currentDesc}\n\nReturn JSON:\n${jsonSchema}`;
    } else {
      return `Revise this Reddit strategy based on the following feedback:\n\n"${feedback}"\n\nCurrent strategy:\n${currentDesc}\n\nApply the feedback while keeping the subreddit and risk level category the same.\n\nReturn JSON:\n${jsonSchema}`;
    }
  }

  throw new Error(`Unknown content type: ${contentType}`);
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "ANTHROPIC_API_KEY not configured. Add it to .env.local" }, { status: 500 });
    }

    const body = await req.json();
    const { mode, feedback, contentType } = body;

    // Accept content under the contentType key or under "content"
    const content = body[contentType] || body.content;

    if (!content || !mode || !contentType) {
      return NextResponse.json({ error: "Missing content, mode, or contentType" }, { status: 400 });
    }

    const systemPrompt = CONTENT_SYSTEMS[contentType];
    if (!systemPrompt) {
      return NextResponse.json({ error: `Unknown content type: ${contentType}` }, { status: 400 });
    }

    if (!["refresh", "improve", "feedback"].includes(mode)) {
      return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
    }

    const userPrompt = buildUserPrompt(content, contentType, mode, feedback);

    const message = await anthropic.messages.create({
      model: NOVA_MODEL,
      max_tokens: 1024,
      system: systemPrompt,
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
      result,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Content agent failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
